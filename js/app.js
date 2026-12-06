import { h, renderStep, addPage } from './exercises.js';
import { icons } from './icons.js';
import { progress, settings, mistakes } from './store.js';
import { LESSONS, loadLesson } from '../lessons/index.js';
import { mountChat, errorText } from './chat.js';
import { SCENARIOS, testKey, detectModel, activeModel } from './jana.js';
import { importPack, getManifest, clearBooks, pageList, storageInfo, BOOK_NAMES } from './books.js';
import { speak, speakDevice, stopSpeaking, hasCzechVoice, canListen } from './speech.js';
import { VOICES, testGeminiVoice, listAzureVoices } from './tts.js';

const view = document.getElementById('view');
const topTitle = document.getElementById('topTitle');
const backBtn = document.getElementById('backBtn');
backBtn.innerHTML = icons.back;
let cleanup = null;
// append() that skips empty parts (plain DOM append would print "null").
const put = (el, ...kids) => el.append(...kids.flat().filter(k => k != null && k !== false));

function screen(title, tab, back) {
  if (cleanup) { cleanup(); cleanup = null; }
  stopSpeaking();
  view.replaceChildren();
  topTitle.textContent = title;
  backBtn.hidden = !back;
  backBtn.onclick = () => { location.hash = back; };
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
  window.scrollTo(0, 0);
  return view;
}

const KIND_ICON = { words: icons.words, rule: icons.rule, practice: icons.pen, book: icons.book, chat: icons.chat, speak: icons.mic };

// ---------- Home ----------
async function home() {
  const v = screen('Čeština krok za krokem', 'home');
  v.append(h('h1', {}, 'Ahoj!'), h('p', { class: 'sub' }, 'Учебник «Česky krok za krokem 1» — уроки, задания и разговоры с Олей.'));
  const last = progress.all().last;
  if (last) {
    const n = parseInt(last.lessonId.slice(1), 10);
    const L = LESSONS[n - 1];
    v.append(h('div', { class: 'continue' },
      h('div', { style: 'flex:1' }, h('div', { class: 'sub' }, 'Продолжить'), h('div', {}, `Урок ${n}. ${L.cz}`)),
      h('a', { class: 'btn primary', href: `#/lekce/${n}` }, 'Открыть')));
  }
  const nm = mistakes.active().length;
  if (nm) {
    v.append(h('div', { class: 'continue' },
      h('div', { style: 'flex:1' }, h('div', { class: 'sub' }, 'Ошибки на повторение'), h('div', {}, `${nm} шт.`)),
      h('a', { class: 'btn', href: '#/chyby/opakovat' }, 'Повторить')));
  }
  for (const level of ['A1', 'A2']) {
    v.append(h('h2', {}, 'Уровень ', level));
    const ul = h('ul', { class: 'toc' });
    for (const L of LESSONS.filter(x => x.level === level)) {
      if (L.ready) {
        let mark = '';
        try {
          const full = await loadLesson(L.n);
          const d = progress.lessonDone(full);
          mark = d === full.sections.length ? '✓ hotovo' : d ? `${d}/${full.sections.length}` : '';
        } catch {}
        ul.append(h('li', {}, h('a', { href: `#/lekce/${L.n}` },
          h('span', { class: 'num' }, L.n), h('span', { class: 't' }, L.cz, h('small', {}, L.ru)), h('span', { class: 'mark' }, mark))));
      } else {
        ul.append(h('li', {}, h('span', { class: 'soon' },
          h('span', { class: 'num' }, L.n), h('span', { class: 't' }, L.cz, h('small', {}, L.ru + ' — скоро')))));
      }
    }
    v.append(ul);
  }
}

// ---------- Lesson overview ----------
async function lesson(n) {
  const L = await loadLesson(n);
  const v = screen(`Lekce ${n}`, 'home', '#/');
  v.append(h('div', { class: 'sub' }, `Урок ${n} · ${L.level} · учебник стр. ${L.pages[0]}–${L.pages[1]}`));
  v.append(h('h1', {}, L.cz), h('p', { class: 'ru' }, L.ru));
  if (L.intro) v.append(h('p', {}, L.intro));
  const ul = h('ul', { class: 'sections' });
  L.sections.forEach((s, i) => {
    const p = progress.section(L.id, i);
    ul.append(h('li', { onclick: () => { location.hash = `#/lekce/${n}/${i}`; } },
      h('span', { class: 'kind', html: KIND_ICON[s.kind] || icons.pen }),
      h('span', { class: 't' }, s.title, h('small', {}, s.sub || `${s.steps.length} заданий`)),
      h('span', { class: 'done' }, p ? (p.total ? `✓ ${p.right}/${p.total}` : '✓') : '')));
  });
  v.append(ul);
}

// ---------- Step runner (lessons and mistake review) ----------
// items: [{ s: step, meta }]. onResult(item, ok) is called once per graded first try.
function runSteps(v, items, { onResult, onFinish, retryWrong = true }) {
  const queue = items.map(it => ({ ...it, retry: false }));
  let pos = 0, right = 0, graded = 0;
  const bar = h('i'); const prog = h('div', { class: 'progress' }, bar);
  const stage = h('div', { class: 'step' });
  v.append(prog, stage);

  async function show() {
    stopSpeaking();
    bar.style.width = `${(pos / queue.length) * 100}%`;
    stage.replaceChildren();
    if (cleanup) { cleanup(); cleanup = null; }
    if (pos >= queue.length) return onFinish({ right, graded }, stage);
    const item = queue[pos];
    const { s, retry } = item;
    if (retry) stage.append(h('div', { class: 'hand', style: 'font-size:22px;color:var(--red)' }, 'Повторим ошибку'));
    if (item.label) stage.append(h('div', { class: 'sub', style: 'margin-bottom:6px' }, item.label));
    const next = h('button', { class: 'btn primary', style: 'margin-top:18px', hidden: true, onclick: () => { pos++; show(); } }, 'Дальше');
    let answered = false;
    const api = {
      finish(ok) {
        if (!answered) {
          answered = true;
          if (ok !== null && !retry) { graded++; if (ok) right++; onResult && onResult(item, ok); }
          if (ok === false && !retry && retryWrong) queue.push({ ...item, retry: true });
        }
        next.hidden = false;
        if (s.type !== 'chat') setTimeout(() => next.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
      },
      setCleanup(fn) { cleanup = fn; },
    };
    const body = h('div');
    stage.append(body, next);
    if (s.type === 'chat') renderChatStep(s, body, api);
    else await renderStep(s, body, api);
  }
  show();
}

async function runSection(n, idx) {
  const L = await loadLesson(n);
  const S = L.sections[idx];
  if (!S) { location.hash = `#/lekce/${n}`; return; }
  const v = screen(S.title, 'home', `#/lekce/${n}`);
  progress.setLast(L.id, idx);
  runSteps(v, S.steps.map((s, i) => ({ s, id: `${L.id}:${idx}:${i}` })), {
    onResult(item, ok) { if (ok === false) mistakes.addStep(item.id, n, item.s); },
    onFinish({ right, graded }, stage) {
      progress.saveSection(L.id, idx, { right, total: graded });
      const nextIdx = idx + 1 < L.sections.length ? idx + 1 : null;
      put(stage,
        h('div', { class: 'stamp g', style: 'font-size:40px;margin:10px 0 18px' }, 'Hotovo!'),
        graded ? h('p', {}, `Правильно с первого раза: ${right} из ${graded}.`) : null,
        graded > right ? h('p', { class: 'ru' }, 'Ошибки сохранены в разделе «Ошибки» — повтори их позже.') : null,
        S.outro ? h('p', { class: 'ru' }, S.outro) : null,
        h('div', { class: 'row', style: 'margin-top:12px' },
          nextIdx != null ? h('a', { class: 'btn primary', href: `#/lekce/${n}/${nextIdx}` }, 'Следующая часть') : null,
          h('a', { class: 'btn', href: `#/lekce/${n}` }, 'К уроку')));
    },
  });
}

// ---------- Mistakes ----------
function mistakeText(m) {
  if (m.kind === 'chat') return m.correct;
  const st = m.step;
  if (st.type === 'choice' || st.type === 'listen') return st.cz && /_{2,}/.test(st.cz) ? st.cz.replace(/_{2,}/, st.answer) : `${st.ru || st.cz} → ${st.answer}`;
  if (st.type === 'order') return st.answer;
  if (st.type === 'type') return st.cz && /_{2,}/.test(st.cz) ? st.cz.replace(/_{2,}/, st.answers[0]) : st.answers[0];
  if (st.type === 'match') return st.pairs.map(p => p.join(' — ')).join(' · ');
  return st.cz || '';
}

// A review step for a mistake from a conversation: build the correct sentence again.
function chatReviewStep(m) {
  const words = m.correct.split(/\s+/);
  if (words.length >= 2 && words.length <= 14) {
    return { type: 'order', ru: `Ты сказала: «${m.said}». Собери правильно:`, answer: m.correct, explain: m.explain };
  }
  return { type: 'speak', ru: `Ты сказала: «${m.said}». Скажи правильно:`, cz: m.correct, explain: m.explain };
}

function mistakesScreen() {
  const v = screen('Мои ошибки', 'chyby');
  const act = mistakes.active();
  const learned = mistakes.all().filter(m => m.learned).length;
  v.append(h('h1', {}, 'Мои ошибки'),
    h('p', {}, 'Сюда попадают задания, где ты ошиблась, и исправления Оли. Повторяй их: когда ответишь правильно, ошибка считается выученной.'));
  if (!act.length) {
    v.append(h('div', { class: 'card' }, h('p', { class: 'hand', style: 'font-size:26px;color:var(--green);margin:0' },
      learned ? `Все ошибки выучены (${learned}) ✓` : 'Пока ошибок нет. Они появятся, когда будешь проходить уроки и говорить с Олей.')));
    return;
  }
  v.append(h('div', { class: 'row', style: 'margin:10px 0 6px' },
    h('a', { class: 'btn primary', href: '#/chyby/opakovat' }, `Повторить ошибки (${Math.min(act.length, 15)})`),
    learned ? h('span', { class: 'sub' }, `Уже выучено: ${learned}`) : null));

  const chat = act.filter(m => m.kind === 'chat').reverse();
  const steps = act.filter(m => m.kind === 'step').reverse();
  const item = (m) => {
    const correct = mistakeText(m);
    return h('li', {},
      h('button', { class: 'icon-btn', 'aria-label': 'Прослушать', html: icons.speaker, onclick: () => speak(m.kind === 'step' && /→/.test(correct) && !/_{2,}/.test(m.step.cz || '') && m.step.answer ? m.step.answer : correct.split(' · ')[0]) }),
      h('div', { class: 'w' },
        m.kind === 'chat' ? h('div', { class: 'muted', style: 'text-decoration:line-through;text-decoration-color:var(--red)' }, m.said) : null,
        h('span', { class: 'cz' }, correct),
        m.kind === 'step' && m.step.ru && m.step.cz ? h('small', {}, m.step.ru) : null,
        (m.explain || m.step?.explain) ? h('small', {}, m.explain || m.step.explain) : null,
        h('small', { class: 'sub' }, (m.kind === 'chat' ? `Разговор: ${m.scenario || 'Оля'}` : `Урок ${m.lessonN}`) + (m.count > 1 ? ` · ошибалась ${m.count} раза` : ''))),
      h('button', { class: 'btn small ghost', onclick: () => { mistakes.learned(m.id); mistakesScreen(); } }, 'Знаю'));
  };
  if (chat.length) { v.append(h('h2', {}, 'Из разговоров с Олей')); v.append(h('ul', { class: 'vocab' }, chat.map(item))); }
  if (steps.length) { v.append(h('h2', {}, 'Из уроков')); v.append(h('ul', { class: 'vocab' }, steps.map(item))); }
  v.append(h('p', { class: 'hand', style: 'font-size:24px;color:var(--red)' }, 'Самые частые ошибки выпиши в тетрадь на отдельную страницу ✎'));
}

function reviewMistakes() {
  const act = mistakes.active();
  if (!act.length) { location.hash = '#/chyby'; return; }
  const v = screen('Повторяем ошибки', 'chyby', '#/chyby');
  const pick = act.sort((a, b) => (b.count || 1) - (a.count || 1) || (a.date < b.date ? -1 : 1)).slice(0, 15)
    .sort(() => Math.random() - 0.5);
  runSteps(v, pick.map(m => ({ s: m.kind === 'chat' ? chatReviewStep(m) : m.step, id: m.id,
    label: m.kind === 'chat' ? `Из разговора: ${m.scenario || 'Оля'}` : `Из урока ${m.lessonN}` })), {
    retryWrong: false,
    onResult(item, ok) { if (ok) mistakes.learned(item.id); else mistakes.all().find(x => x.id === item.id) && bump(item.id); },
    onFinish({ right, graded }, stage) {
      put(stage,
        h('div', { class: 'stamp g', style: 'font-size:40px;margin:10px 0 18px' }, 'Hotovo!'),
        h('p', {}, `Выучено сейчас: ${right} из ${graded}.`),
        h('div', { class: 'row' }, h('a', { class: 'btn primary', href: '#/chyby' }, 'К ошибкам')));
    },
  });
}
function bump(id) {
  const list = mistakes.all(); const m = list.find(x => x.id === id);
  if (m) { m.count = (m.count || 1) + 1; m.date = new Date().toISOString(); localStorage.setItem('cz.mistakes.v1', JSON.stringify(list)); }
}

function renderChatStep(step, el, api) {
  const sc = typeof step.scenario === 'string' ? SCENARIOS.find(x => x.id === step.scenario) : step.scenario;
  el.append(h('h2', {}, 'Разговор с Олей: ', sc.title));
  if (step.goal) el.append(h('div', { class: 'task-card', html: step.goal }));
  const box = h('div');
  el.append(box);
  const chat = mountChat(box, sc, { onEnd: () => api.finish(null) });
  api.setCleanup(() => chat.destroy());
  el.append(h('button', { class: 'btn ghost', onclick: () => api.finish(null) }, 'Пропустить разговор'));
}

// ---------- Jana ----------
function janaHome() {
  const v = screen('Разговор с Олей', 'jana');
  v.append(h('h1', {}, 'Оля'), h('p', {}, 'Оля говорит только по-чешски и мягко исправляет ошибки. Отвечай голосом (кнопка с микрофоном) или пиши. Нажми «перевод», если что-то непонятно.'));
  const grid = h('div', { class: 'scen' });
  SCENARIOS.forEach(s => grid.append(h('button', { onclick: () => { location.hash = `#/jana/${s.id}`; } }, h('b', {}, s.title), h('span', {}, s.sub))));
  v.append(grid);
}
function janaChat(id) {
  const sc = SCENARIOS.find(x => x.id === id);
  if (!sc) { location.hash = '#/jana'; return; }
  const v = screen(sc.title, 'jana', '#/jana');
  const chat = mountChat(v, sc);
  cleanup = () => chat.destroy();
}

// ---------- Books ----------
async function books(book = 'tb', page) {
  const v = screen('Книги', 'kniha');
  const m = await getManifest();
  if (!m) {
    v.append(h('p', {}, 'Книги ещё не загружены на этот планшет.'), h('a', { class: 'btn primary', href: '#/nastaveni' }, 'Загрузить книги'));
    return;
  }
  const list = await pageList(book);
  page = page && list.includes(page) ? page : list.find(p => /^\d+$/.test(p) && +p >= 1) || list[0];
  const i = list.indexOf(page);
  v.append(h('div', { class: 'row' },
    ...Object.keys(BOOK_NAMES).map(b => h('a', { class: 'btn small' + (b === book ? ' primary' : ''), href: `#/kniha/${b}` }, BOOK_NAMES[b]))));
  const inp = h('input', { class: 'textin', style: 'width:120px;font-size:20px', inputmode: 'numeric', value: page });
  const go = () => { if (list.includes(inp.value.trim())) location.hash = `#/kniha/${book}/${inp.value.trim()}`; else inp.style.color = 'var(--red)'; };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  v.append(h('div', { class: 'row', style: 'margin:16px 0' },
    h('a', { class: 'btn small', href: i > 0 ? `#/kniha/${book}/${list[i - 1]}` : null }, '← Назад'),
    h('span', { class: 'sub' }, 'стр.'), inp, h('button', { class: 'btn small', onclick: go }, 'Открыть'),
    h('a', { class: 'btn small', href: i < list.length - 1 ? `#/kniha/${book}/${list[i + 1]}` : null }, 'Вперёд →')));
  await addPage(v, book, page);
}

// ---------- Settings ----------
async function settingsScreen() {
  const v = screen('Настройки', 'nastaveni');
  const s = settings.get();

  v.append(h('h2', {}, '1. Книги'));
  const m = await getManifest();
  const st = await storageInfo();
  const status = h('p', {}, m ? `Загружено: ${Object.keys(m.books).map(b => BOOK_NAMES[b] + ' (' + Object.keys(m.books[b].pages).length + ' стр.)').join(', ')}.` : 'Книги не загружены.');
  const file = h('input', { type: 'file', accept: '.zip,application/zip', hidden: true });
  const barI = h('i'); const bar = h('div', { class: 'bar', hidden: true }, barI);
  const msg = h('div');
  file.addEventListener('change', async () => {
    if (!file.files[0]) return;
    bar.hidden = false; msg.replaceChildren(h('span', { class: 'sub' }, 'Загружаю… не закрывай приложение.'));
    try {
      const mf = await importPack(file.files[0], p => { barI.style.width = (p * 100).toFixed(0) + '%'; });
      msg.replaceChildren(h('span', { class: 'ok-t' }, 'Готово! Книги сохранены на планшете.'));
      status.textContent = `Загружено: ${Object.keys(mf.books).map(b => BOOK_NAMES[b]).join(', ')}.`;
    } catch (e) {
      msg.replaceChildren(h('span', { class: 'err' }, 'Не получилось: ' + e.message));
    }
  });
  put(v, status,
    h('p', { class: 'sub' }, 'Файл kniha-balicek.zip хранится только на этом планшете и не выкладывается в интернет.'),
    h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: () => file.click() }, m ? 'Загрузить заново' : 'Выбрать файл с книгами'),
      m ? h('button', { class: 'btn ghost', onclick: async () => { await clearBooks(); settingsScreen(); } }, 'Удалить книги') : null),
    file, bar, msg,
    st ? h('p', { class: 'sub' }, `Занято на планшете: ${(st.usage / 1e6).toFixed(0)} МБ`) : null);

  v.append(h('h2', {}, '2. Оля (Gemini)'));
  v.append(h('p', {}, 'Бесплатный ключ: зайди на aistudio.google.com со своим Google-аккаунтом → «Get API key» → «Create API key», скопируй и вставь сюда.'));
  const key = h('input', { type: 'password', value: s.apiKey, autocomplete: 'off', placeholder: 'AIza…' });
  const model = h('input', { type: 'text', value: s.model });
  const keyMsg = h('div');
  v.append(h('div', { class: 'field' }, h('label', {}, 'Ключ API'), key),
    h('div', { class: 'field' }, h('label', {}, 'Модель (обычно трогать не нужно)'), model),
    h('div', { class: 'row' },
      h('button', { class: 'btn primary', onclick: async () => {
        settings.set({ apiKey: key.value.trim(), model: model.value.trim() || 'gemini-flash-latest' });
        keyMsg.replaceChildren(h('span', { class: 'sub' }, 'Проверяю…'));
        try { await testKey(); model.value = settings.get().model; keyMsg.replaceChildren(h('span', { class: 'ok-t' }, 'Работает! Модель: ' + activeModel())); }
        catch (e) { keyMsg.replaceChildren(h('span', { class: 'err' }, errorText(e))); }
      } }, 'Сохранить и проверить'),
      h('button', { class: 'btn', onclick: async () => {
        settings.set({ apiKey: key.value.trim() });
        try { const mm = await detectModel(); model.value = mm; settings.set({ model: mm }); keyMsg.replaceChildren(h('span', { class: 'ok-t' }, 'Выбрана модель ' + mm)); }
        catch (e) { keyMsg.replaceChildren(h('span', { class: 'err' }, errorText(e))); }
      } }, 'Найти модель автоматически')),
    keyMsg,
    h('p', { class: 'sub', style: 'margin-top:10px' }, 'На бесплатном тарифе Google может использовать разговоры для улучшения своих моделей, поэтому личные данные Оле лучше не рассказывать.'));

  v.append(h('h2', {}, '3. Голос'));
  const sample = 'Dobrý den, jak se máte? Já jsem Olga a dnes si spolu budeme povídat česky.';
  const voiceStatus = h('div', { style: 'margin:8px 0' });
  const cardStyle = (on) => on ? 'border-width:2.5px;border-color:var(--ink)' : null;

  // Gemini voices
  const gemRow = h('div', { class: 'scen' });
  const drawGem = () => {
    const cur = settings.get();
    gemRow.replaceChildren(...VOICES.map(vc => h('button', {
      style: cardStyle(cur.geminiVoice === vc.id),
      onclick: () => { settings.set({ geminiVoice: vc.id, voiceMode: 'gemini' }); modeSel(); drawGem(); checkVoice(); },
    }, h('b', {}, vc.id + (cur.geminiVoice === vc.id ? ' ✓' : '')), h('span', {}, vc.ru))));
  };
  const gemBox = h('div', {}, h('p', { class: 'sub' }, 'Бесплатно у Google всего около 10 фраз в день. Нажми на голос, чтобы послушать и выбрать.'), gemRow);

  // Azure voices
  const azKey = h('input', { type: 'password', value: s.azureKey, autocomplete: 'off', placeholder: 'ключ KEY 1 из Azure' });
  const azRegion = h('input', { type: 'text', value: s.azureRegion, autocomplete: 'off', placeholder: 'westeurope' });
  const azRow = h('div', { class: 'scen' });
  const azMsg = h('div');
  let azVoices = null;
  const drawAz = () => {
    const cur = settings.get();
    if (!azVoices) { azRow.replaceChildren(); return; }
    azRow.replaceChildren(...azVoices.map(vc => h('button', {
      style: cardStyle(cur.azureVoice === vc.id),
      onclick: () => { settings.set({ azureVoice: vc.id, voiceMode: 'azure' }); modeSel(); drawAz(); checkVoice(); },
    }, h('b', {}, vc.name + (cur.azureVoice === vc.id ? ' ✓' : '')),
       h('span', {}, (vc.gender === 'Female' ? 'женский' : 'мужской') + (vc.cz ? ' · чешский' : ' · многоязычный')))));
  };
  const loadAz = async () => {
    settings.set({ azureKey: azKey.value.trim(), azureRegion: azRegion.value.trim() || 'westeurope', voiceMode: 'azure' });
    modeSel();
    azMsg.replaceChildren(h('span', { class: 'sub' }, 'Загружаю голоса из Azure…'));
    try {
      azVoices = await listAzureVoices(settings.get().azureKey, settings.get().azureRegion);
      azMsg.replaceChildren(h('span', { class: 'ok-t' }, `Подключено! Голосов: ${azVoices.length}. Нажми на голос, чтобы послушать и выбрать.`));
      drawAz();
    } catch (e) {
      azMsg.replaceChildren(h('span', { class: 'err' }, `Не получилось подключить Azure: ${e.message}${e.status ? ' [' + e.status + ']' : ''}. Проверь ключ и регион.`));
    }
  };
  const azBox = h('div', {},
    h('p', { class: 'sub' }, 'Бесплатно 500 000 символов в месяц — хватает на тысячи ответов Оли. Ключ и регион берутся в Azure → твой ресурс Speech → «Keys and Endpoint».'),
    h('div', { class: 'field' }, h('label', {}, 'Ключ (KEY 1)'), azKey),
    h('div', { class: 'field' }, h('label', {}, 'Регион (Location/Region), например westeurope'), azRegion),
    h('button', { class: 'btn primary', onclick: loadAz }, 'Сохранить и загрузить голоса'),
    azMsg, azRow);

  async function checkVoice() {
    const st = settings.get();
    const live = (st.voiceMode === 'gemini' && st.apiKey) || (st.voiceMode === 'azure' && st.azureKey);
    if (!live) {
      voiceStatus.replaceChildren(h('span', { class: 'sub' }, 'Играет голос планшета.'));
      speakDevice(sample); return;
    }
    const who = st.voiceMode === 'azure' ? 'Azure' : 'Google';
    const vname = st.voiceMode === 'azure' ? st.azureVoice : st.geminiVoice;
    voiceStatus.replaceChildren(h('span', { class: 'sub' }, `Запрашиваю голос ${vname} у ${who}…`));
    const r = await testGeminiVoice(sample);
    if (r && r.ok) {
      voiceStatus.replaceChildren(h('span', { class: 'ok-t' }, `Играет живой голос ${vname}` + (r.cached ? ' (из памяти планшета)' : '') + (r.model && r.model !== vname ? ` · ${r.model}` : '')));
      return;
    }
    const why = !r ? '' : r.daily ? 'Дневной бесплатный лимит живого голоса закончился: на бесплатном ключе Google даёт около 10 фраз в день. Завтра заработает снова.'
      : r.status === 401 ? 'Azure не принял ключ: проверь ключ и регион.'
      : r.status === 429 ? `Лимит ${who}. Подожди минуту — уже озвученные фразы играют из памяти.`
      : r.status === 'timeout' ? `${who} слишком долго отвечает. Попробуй ещё раз.`
      : r.status === 503 ? `Серверы ${who} сейчас перегружены. Попробуй позже.`
      : r.status === 'no-model' ? 'Для этого ключа Google не даёт моделей озвучки.'
      : `Ошибка ${who}.`;
    voiceStatus.replaceChildren(h('div', { class: 'err' }, 'Живой голос не сработал, поэтому играет голос планшета. ' + why));
    if (r && r.error) voiceStatus.append(h('div', { class: 'sub' }, `[${r.status}${r.model ? ', ' + r.model : ''}] ${String(r.error).slice(0, 220)}`));
    speakDevice(sample);
  }
  const scopeJ = h('input', { type: 'radio', name: 'vs', checked: s.voiceScope !== 'all', onchange: () => settings.set({ voiceScope: 'jana' }) });
  const scopeA = h('input', { type: 'radio', name: 'vs', checked: s.voiceScope === 'all', onchange: () => settings.set({ voiceScope: 'all' }) });
  const modeA = h('input', { type: 'radio', name: 'vm', onchange: () => { settings.set({ voiceMode: 'azure' }); modeSel(); } });
  const modeG = h('input', { type: 'radio', name: 'vm', onchange: () => { settings.set({ voiceMode: 'gemini' }); modeSel(); } });
  const modeD = h('input', { type: 'radio', name: 'vm', onchange: () => { settings.set({ voiceMode: 'device' }); modeSel(); } });
  const scopeBox = h('div', {},
    h('label', { class: 'row', style: 'gap:10px;margin-top:10px' }, scopeJ, 'Живой голос только у Оли'),
    h('label', { class: 'row', style: 'gap:10px' }, scopeA, 'Живой голос везде, и в уроках'));
  const modeSel = () => {
    const m = settings.get().voiceMode;
    modeA.checked = m === 'azure'; modeG.checked = m === 'gemini'; modeD.checked = m !== 'azure' && m !== 'gemini';
    azBox.hidden = m !== 'azure'; gemBox.hidden = m !== 'gemini'; scopeBox.hidden = m === 'device';
  };
  const auto = h('input', { type: 'checkbox', checked: s.autoSpeak, onchange: () => settings.set({ autoSpeak: auto.checked }) });
  const rate = h('input', { type: 'range', min: '0.6', max: '1.2', step: '0.05', value: String(s.rate), oninput: () => settings.set({ rate: parseFloat(rate.value) }) });
  const liveOpen = settings.get().voiceMode !== 'device';
  put(v,
    h('label', { class: 'row', style: 'gap:10px' }, auto, 'Оля читает свои ответы вслух'),
    h('div', { class: 'field' }, h('label', {}, 'Скорость голоса'), rate),
    h('div', { class: 'row' }, h('button', { class: 'btn', onclick: checkVoice }, 'Проверить голос')),
    voiceStatus,
    h('details', { class: 'card', open: liveOpen || null },
      h('summary', { style: 'cursor:pointer;font-family:var(--sans);font-size:16px' }, 'Живые голоса (дополнительно, нужен ключ)'),
      h('div', { style: 'margin-top:10px' },
        h('label', { class: 'row', style: 'gap:10px' }, modeD, 'Голос планшета (по умолчанию, без интернета)'),
        h('label', { class: 'row', style: 'gap:10px' }, modeA, 'Живой голос Microsoft Azure'),
        h('label', { class: 'row', style: 'gap:10px' }, modeG, 'Живой голос Gemini (бесплатно ~10 фраз в день)'),
        azBox, gemBox, scopeBox,
        h('p', { class: 'sub' }, 'Если лимит закончится или пропадёт интернет, приложение само переключится на голос планшета.'))),
    h('p', { class: 'sub' }, hasCzechVoice() ? 'Чешский голос планшета найден.' : 'Чешский голос планшета не найден. В Android: Настройки → Синтез речи → Google → Установить голосовые данные → Čeština.'),
    h('p', { class: 'sub' }, canListen ? 'Распознавание речи доступно.' : 'Распознавание речи недоступно в этом браузере — открой приложение в Chrome.'));
  modeSel(); drawGem();
  if (s.azureKey) listAzureVoices(s.azureKey, s.azureRegion).then(vs => { azVoices = vs; drawAz(); }).catch(() => {});

  v.append(h('h2', {}, '4. Прогресс'));
  const resetMsg = h('div');
  const resetBox = h('div', { class: 'row' });
  const askReset = () => {
    resetBox.replaceChildren(
      h('span', {}, 'Удалить все пройденные части и ошибки? Книги и ключ останутся.'),
      h('button', { class: 'btn primary', style: 'background:var(--red);border-color:var(--red)', onclick: () => {
        localStorage.removeItem('cz.progress.v1');
        localStorage.removeItem('cz.mistakes.v1');
        resetBox.replaceChildren(resetBtn);
        resetMsg.replaceChildren(h('span', { class: 'ok-t' }, 'Прогресс удалён. Можно начинать сначала.'));
      } }, 'Да, удалить'),
      h('button', { class: 'btn', onclick: () => resetBox.replaceChildren(resetBtn) }, 'Отмена'));
  };
  const resetBtn = h('button', { class: 'btn', onclick: askReset }, 'Удалить весь прогресс');
  resetBox.append(resetBtn);
  v.append(h('p', { class: 'sub' }, 'Сбрасывает галочки у уроков, «Продолжить» и список ошибок.'), resetBox, resetMsg);
}

// ---------- Router ----------
async function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  try {
    if (!parts.length) return await home();
    if (parts[0] === 'lekce' && parts[2] != null) return await runSection(+parts[1], +parts[2]);
    if (parts[0] === 'lekce') return await lesson(+parts[1]);
    if (parts[0] === 'jana' && parts[1]) return janaChat(parts[1]);
    if (parts[0] === 'jana') return janaHome();
    if (parts[0] === 'kniha') return await books(parts[1] || 'tb', parts[2]);
    if (parts[0] === 'chyby' && parts[1] === 'opakovat') return reviewMistakes();
    if (parts[0] === 'chyby') return mistakesScreen();
    if (parts[0] === 'nastaveni') return await settingsScreen();
    return await home();
  } catch (e) {
    console.error(e);
    const v = screen('Ошибка', 'home', '#/');
    v.append(h('p', { class: 'err' }, 'Что-то пошло не так: ' + e.message));
  }
}
window.addEventListener('hashchange', route);
route();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
