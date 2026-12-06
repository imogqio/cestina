import { h } from './exercises.js';
import { icons } from './icons.js';
import { speak, listenLong, canListen, stopSpeaking } from './speech.js';
import { lastTts } from './tts.js';
import { janaReply, janaSummary } from './jana.js';
import { settings, mistakes } from './store.js';

// Renders a conversation with Jana into `el`. scenario: {title, prompt, start}
export function mountChat(el, scenario, { onEnd } = {}) {
  const history = [];
  let destroyed = false;
  const log = h('div', { class: 'chat' });
  const typing = h('div', { class: 'typing', hidden: true }, 'Оля пишет…');
  const inp = h('textarea', { class: 'textin chat-in', rows: '1', lang: 'cs', placeholder: 'Ответь по-чешски…', autocomplete: 'off', spellcheck: 'false' });
  const grow = () => { inp.style.height = 'auto'; inp.style.height = Math.min(inp.scrollHeight, 180) + 'px'; sendBtn.classList.toggle('ready', !!inp.value.trim()); };
  const sendBtn = h('button', { class: 'icon-btn big send', 'aria-label': 'Отправить', html: icons.send, onclick: () => send(inp.value) });
  const mic = h('button', { class: 'icon-btn big', 'aria-label': 'Говорить', html: icons.mic, onclick: startRec });
  const cancelBtn = h('button', { class: 'icon-btn big', 'aria-label': 'Отменить запись', html: icons.x, hidden: true, onclick: cancelRec });
  const doneBtn = h('button', { class: 'icon-btn big done', 'aria-label': 'Готово', html: icons.check, hidden: true, onclick: doneRec });
  const recHint = h('div', { class: 'rec-hint', hidden: true }, h('span', { class: 'dot' }), 'Слушаю… Говори спокойно, паузы не страшны. ✓ — готово, ✕ — отменить.');
  if (!canListen) mic.hidden = true;
  inp.addEventListener('input', grow);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(inp.value); } });
  const endBtn = h('button', { class: 'btn', onclick: finish }, 'Закончить и разобрать ошибки');
  const composer = h('div', { class: 'composer' }, mic, cancelBtn, inp, sendBtn, doneBtn);
  const composerWrap = h('div', { class: 'composer-wrap' }, recHint, composer);
  el.append(log, typing, composerWrap, h('div', { class: 'row', style: 'margin-top:12px' }, endBtn));

  if (!settings.get().apiKey) {
    composerWrap.hidden = true; endBtn.hidden = true;
    el.prepend(h('div', { class: 'card' },
      h('p', {}, 'Чтобы говорить с Олей, нужен бесплатный ключ Gemini. Его один раз вводят в настройках.'),
      h('a', { class: 'btn primary', href: '#/nastaveni' }, 'Открыть настройки')));
    return { destroy() {} };
  }

  addJana({ reply: scenario.start, translation: '' });

  function addJana(r) {
    history.push({ role: 'jana', text: r.reply });
    const tr = h('div', { class: 'tr', hidden: true }, r.translation || '');
    const b = h('div', { class: 'bubble jana' },
      h('div', { class: 'who' }, 'Оля'),
      h('div', { class: 'cz' }, r.reply),
      tr,
      h('div', { class: 'tools' },
        h('button', { class: 'icon-btn', 'aria-label': 'Прослушать', html: icons.speaker, onclick: () => speak(r.reply, { purpose: 'jana' }) }),
        h('button', { class: 'icon-btn', 'aria-label': 'Медленно', html: icons.slow, onclick: () => speak(r.reply, { slow: true, purpose: 'jana' }) }),
        r.translation ? h('button', { class: 'btn small', onclick: () => { tr.hidden = !tr.hidden; } }, 'перевод') : null));
    log.append(b);
    b.scrollIntoView({ behavior: 'smooth', block: 'end' });
    if (settings.get().autoSpeak && !destroyed) speak(r.reply, { purpose: 'jana' }).then(voiceNote);
  }

  // Tells once per conversation why the tablet voice is playing instead of the live one.
  let noted = false;
  function voiceNote() {
    const st = settings.get();
    if (noted || destroyed || st.voiceMode === 'device' || !lastTts || lastTts.ok) return;
    noted = true;
    const why = lastTts.daily
      ? 'бесплатный лимит живого голоса у Google на сегодня закончился (около 10 фраз в день). Завтра заработает снова.'
      : lastTts.status === 401 ? 'Azure не принял ключ — проверь его в настройках.'
      : lastTts.status === 429 ? 'лимит живого голоса, попробую снова через минуту.'
      : lastTts.status === 'timeout' ? 'сервис озвучки слишком долго отвечал.'
      : 'живой голос сейчас недоступен.';
    log.append(h('div', { class: 'sub', style: 'align-self:center' }, 'Сейчас звучит голос планшета: ' + why));
  }

  function addMe(text) {
    const b = h('div', { class: 'bubble me' }, h('div', { class: 'cz' }, text));
    log.append(b);
    return b;
  }

  let busy = false;
  async function send(text) {
    text = (text || '').trim();
    if (!text || busy) return;
    busy = true; inp.value = ''; grow(); sendBtn.disabled = true;
    const mine = addMe(text);
    history.push({ role: 'me', text });
    typing.hidden = false;
    typing.scrollIntoView({ behavior: 'smooth', block: 'end' });
    try {
      const r = await janaReply(scenario.prompt, history);
      if (r.correction && r.correction.trim() && norm(r.correction) !== norm(text)) {
        mistakes.addChat(text, r.correction.trim(), r.explanation || '', scenario.title);
        mine.append(h('div', { class: 'corr' },
          h('div', { class: 'pen' }, 'Лучше: ', r.correction),
          r.explanation ? h('div', { class: 'why' }, r.explanation) : null,
          h('div', { class: 'tools' }, h('button', { class: 'icon-btn', 'aria-label': 'Прослушать', html: icons.speaker, onclick: () => speak(r.correction, { purpose: 'jana' }) }))));
      }
      addJana(r);
    } catch (e) {
      history.pop(); // let her resend
      log.append(h('div', { class: 'err' }, errorText(e)));
      inp.value = text; grow();
    } finally {
      busy = false; sendBtn.disabled = false; typing.hidden = true;
    }
  }

  let rec = null, before = '';
  function recMode(on) {
    mic.hidden = on || !canListen; sendBtn.hidden = on;
    cancelBtn.hidden = !on; doneBtn.hidden = !on; recHint.hidden = !on;
    inp.readOnly = on;
  }
  function startRec() {
    if (rec || busy) return;
    stopSpeaking();
    before = inp.value.trim();
    recMode(true);
    rec = listenLong({
      onText: t => { inp.value = (before + ' ' + t).trim(); grow(); },
      onError: e => {
        rec = null; recMode(false);
        log.append(h('div', { class: 'err' }, e.message === 'not-allowed' ? 'Нет доступа к микрофону — разреши его в настройках браузера.' : 'Не получилось услышать — попробуй ещё раз или напиши.'));
      },
    });
  }
  async function doneRec() {
    if (!rec) return;
    const r = rec; rec = null;
    doneBtn.disabled = true;
    const t = await r.done();
    doneBtn.disabled = false;
    inp.value = (before + ' ' + t).trim(); grow();
    recMode(false);
  }
  function cancelRec() {
    if (!rec) return;
    rec.cancel(); rec = null;
    inp.value = before; grow();
    recMode(false);
  }

  async function finish() {
    if (history.filter(x => x.role === 'me').length < 2) {
      log.append(h('div', { class: 'err' }, 'Поговори ещё хотя бы пару реплик — тогда будет что разобрать.'));
      return;
    }
    stopSpeaking();
    cancelRec(); composerWrap.hidden = true; endBtn.disabled = true; endBtn.textContent = 'Оля готовит разбор…';
    try {
      const text = await janaSummary(scenario.prompt, history);
      endBtn.remove();
      el.append(h('div', { class: 'card' },
        h('div', { class: 'hand', style: 'font-size:26px;color:var(--red)' }, 'Разбор — перепиши главное в тетрадь ✎'),
        h('div', { class: 'summary' }, text)));
      onEnd && onEnd();
    } catch (e) {
      composerWrap.hidden = false; endBtn.disabled = false; endBtn.textContent = 'Закончить и разобрать ошибки';
      log.append(h('div', { class: 'err' }, errorText(e)));
    }
  }

  return { destroy() { destroyed = true; stopSpeaking(); rec && rec.cancel(); } };
}

function norm(s) { return s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim(); }

export function errorText(e) {
  const t = errorMain(e);
  const code = e.status && e.status !== 'timeout' ? ` [${e.status}${e.model ? ', ' + e.model : ''}]` : '';
  return t + code;
}
function errorMain(e) {
  if (e.message === 'no-key') return 'Нет ключа Gemini — добавь его в настройках.';
  if (e.status === 'timeout') return 'Gemini не ответил за 30 секунд. Проверь интернет и попробуй ещё раз; если повторяется — в настройках нажми «Найти модель автоматически».';
  if (e.status === 503 || e.status === 500) return 'Серверы Gemini сейчас перегружены (это у Google, не у тебя). Подожди минуту и отправь ещё раз.';
  if (e.status === 429) return 'Лимит бесплатных запросов на минуту/день исчерпан. Подожди минутку и попробуй снова.';
  if (e.status === 400 || e.status === 403) return 'Ключ не подходит: ' + e.message;
  if (!navigator.onLine || e.message === 'Failed to fetch') return 'Нет связи с Gemini — проверь интернет (для разговора с Олей он нужен).';
  return 'Не удалось связаться с Олей: ' + e.message;
}
