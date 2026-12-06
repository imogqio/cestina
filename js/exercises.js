import { icons } from './icons.js';
import { speak, listen, canListen, similarity, norm, stripDiacritics } from './speech.js';
import { pageURL, getManifest, BOOK_NAMES } from './books.js';

export const h = (tag, attrs = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
};

export const speakBtn = (text, { slow = false, cls = 'icon-btn' } = {}) =>
  h('button', { class: cls, 'aria-label': slow ? 'Медленно' : 'Прослушать', html: slow ? icons.slow : icons.speaker,
    onclick: (e) => { e.stopPropagation(); speak(text, { slow }); } });

const PRAISE = ['Výborně!', 'Správně!', 'Skvělé!', 'Přesně tak!', 'Moc dobře!'];
const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// [[Czech text]] inside notes becomes Czech text with a listen button.
export function richText(html) {
  return html.replace(/\[\[(.+?)\]\]/g, (_, t) =>
    `<span class="cz">${t}</span> <button class="icon-btn" data-say="${t.replace(/<[^>]+>/g, '').replace(/"/g, '&quot;')}" aria-label="Прослушать">${icons.speaker}</button>`);
}
export function wireSay(root) {
  root.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => speak(b.dataset.say)));
}

function feedback(ok, { right, explain } = {}) {
  const box = h('div', { class: 'feedback ' + (ok ? 'ok' : 'bad') });
  if (ok) box.append(h('div', { class: 'stamp g' }, praise()));
  else if (right) box.append(h('div', { class: 'pen' }, 'Правильно: ', right));
  if (explain) box.append(h('div', { class: 'ru', html: richText(explain) }));
  wireSay(box);
  return box;
}

function sentenceWithBlank(cz, fill, state) {
  const parts = cz.split(/_{2,}/);
  const el = h('div', { class: 'sentence' });
  parts.forEach((p, i) => {
    el.append(p);
    if (i < parts.length - 1) el.append(h('span', { class: 'blank' + (state ? ' ' + state : '') }, fill || ' '));
  });
  return el;
}

const R = {};

R.note = (step, el, api) => {
  const box = h('div', { class: 'note', html: (step.title ? `<h2>${step.title}</h2>` : '') + richText(step.html) });
  wireSay(box);
  el.append(box);
  api.finish(null);
};

R.vocab = (step, el, api) => {
  if (step.title) el.append(h('h2', {}, step.title));
  if (step.ru) el.append(h('p', { class: 'prompt-ru' }, step.ru));
  const ul = h('ul', { class: 'vocab' });
  for (const [cz, ru] of step.items) {
    ul.append(h('li', {}, speakBtn(cz), h('div', { class: 'w' }, h('span', { class: 'cz' }, cz), h('small', {}, ru))));
  }
  el.append(ul);
  el.append(h('p', { class: 'hand', style: 'font-size:24px;color:var(--red)' }, 'Выпиши новые слова в тетрадь ✎'));
  api.finish(null);
};

R.choice = (step, el, api) => {
  el.append(h('div', { class: 'prompt-ru' }, step.ru || 'Выбери правильный вариант'));
  const hasBlank = /_{2,}/.test(step.cz || '');
  let sent = step.cz ? (hasBlank ? sentenceWithBlank(step.cz) : h('div', { class: 'sentence' }, step.cz)) : null;
  if (sent) { const row = h('div', { class: 'row', style: 'flex-wrap:nowrap;align-items:flex-start' }, sent, speakBtn(step.cz.replace(/_{2,}/, step.answer))); sent.style.flex = '1'; el.append(row); }
  const opts = h('div', { class: 'options' });
  const answer = step.answer;
  const buttons = (step.keepOrder ? step.options : shuffle(step.options)).map(o =>
    h('button', { class: 'opt', onclick: () => pick(o) }, o));
  opts.append(...buttons);
  el.append(opts);
  function pick(o) {
    const ok = o === answer;
    buttons.forEach(b => {
      b.disabled = true;
      if (b.textContent === answer) b.classList.add('ok');
      else if (b.textContent === o) b.classList.add('bad');
    });
    if (sent && hasBlank) { const nu = sentenceWithBlank(step.cz, answer, ok ? 'ok' : 'bad'); nu.style.flex = '1'; sent.replaceWith(nu); sent = nu; }
    el.append(feedback(ok, { right: ok ? null : answer, explain: step.explain }));
    if (step.cz) speak(step.cz.replace(/_{2,}/, answer));
    api.finish(ok);
  }
};

R.listen = (step, el, api) => {
  el.append(h('div', { class: 'prompt-ru' }, step.ru || 'Послушай и выбери'));
  el.append(h('div', { class: 'row', style: 'margin:8px 0 20px' },
    h('button', { class: 'btn', onclick: () => speak(step.cz) }, h('span', { html: icons.play }), 'Слушать'),
    h('button', { class: 'btn', onclick: () => speak(step.cz, { slow: true }) }, h('span', { html: icons.slow }), 'Медленно')));
  setTimeout(() => speak(step.cz), 300);
  const opts = h('div', { class: 'options' });
  const buttons = shuffle(step.options).map(o => h('button', { class: 'opt', onclick: () => pick(o) }, o));
  opts.append(...buttons); el.append(opts);
  function pick(o) {
    const ok = o === step.answer;
    buttons.forEach(b => { b.disabled = true; if (b.textContent === step.answer) b.classList.add('ok'); else if (b.textContent === o) b.classList.add('bad'); });
    el.append(h('div', { class: 'sentence', style: 'font-size:22px' }, step.cz));
    el.append(feedback(ok, { explain: step.explain }));
    api.finish(ok);
  }
};

R.order = (step, el, api) => {
  el.append(h('div', { class: 'prompt-ru' }, 'Собери фразу по-чешски:'));
  el.append(h('div', { class: 'sentence ru', style: 'font-size:22px' }, step.ru));
  const words = step.answer.split(/\s+/);
  const pool = shuffle([...words, ...(step.extra || [])]);
  const tray = h('div', { class: 'tray' });
  const poolEl = h('div', { class: 'pool' });
  const chosen = [];
  pool.forEach((w, i) => {
    const c = h('button', { class: 'chip', onclick: () => {
      if (c.classList.contains('used') || checked) return;
      c.classList.add('used');
      const t = h('button', { class: 'chip', onclick: () => {
        if (checked) return;
        t.remove(); c.classList.remove('used'); chosen.splice(chosen.indexOf(t), 1);
      } }, w);
      chosen.push(t); tray.append(t);
    } }, w);
    poolEl.append(c);
  });
  let checked = false;
  const check = h('button', { class: 'btn primary', onclick: () => {
    if (!chosen.length) return;
    checked = true; check.remove();
    const said = chosen.map(c => c.textContent).join(' ');
    const accepted = [step.answer, ...(step.alts || [])];
    const ok = accepted.some(a => norm(a) === norm(said));
    el.append(feedback(ok, { right: ok ? null : step.answer, explain: step.explain }));
    speak(step.answer);
    api.finish(ok);
  } }, 'Проверить');
  el.append(tray, poolEl, check);
};

R.match = (step, el, api) => {
  el.append(h('div', { class: 'prompt-ru' }, step.ru || 'Соедини пары'));
  const left = h('div', { class: 'col' }), right = h('div', { class: 'col' });
  const grid = h('div', { class: 'match' }, left, right);
  let sel = null, mistakes = 0, left_done = 0;
  const L = shuffle(step.pairs.map((p, i) => ({ t: p[0], i }))), Rr = shuffle(step.pairs.map((p, i) => ({ t: p[1], i })));
  const mk = (item, side) => {
    const b = h('button', { class: 'chip', onclick: () => {
      if (b.classList.contains('done')) return;
      if (side === 'l') speak(item.t);
      if (!sel || sel.side === side) {
        if (sel) sel.b.classList.remove('sel');
        sel = { b, item, side }; b.classList.add('sel'); return;
      }
      if (sel.item.i === item.i) {
        [sel.b, b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); });
        sel = null;
        if (++left_done === step.pairs.length) {
          const ok = mistakes <= 1;
          el.append(feedback(ok, { explain: mistakes ? `Ошибок: ${mistakes}` : null }));
          api.finish(ok);
        }
      } else {
        mistakes++;
        [sel.b, b].forEach(x => { x.classList.remove('sel', 'shake'); void x.offsetWidth; x.classList.add('shake'); });
        sel = null;
      }
    } }, item.t);
    return b;
  };
  L.forEach(x => left.append(mk(x, 'l')));
  Rr.forEach(x => right.append(mk(x, 'r')));
  el.append(grid);
};

R.type = (step, el, api) => {
  el.append(h('div', { class: 'prompt-ru' }, step.ru || 'Напиши ответ по-чешски'));
  if (step.cz) el.append(/_{2,}/.test(step.cz) ? sentenceWithBlank(step.cz) : h('div', { class: 'sentence' }, step.cz));
  const inp = h('input', { class: 'textin', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', lang: 'cs', placeholder: step.hint || '' });
  const err = h('div', { class: 'err' });
  const go = h('button', { class: 'btn primary', style: 'margin-top:16px', onclick: check }, 'Проверить');
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  inp.addEventListener('input', () => { err.textContent = ''; });
  el.append(inp, err, go);
  setTimeout(() => inp.focus(), 100);
  function check() {
    const v = inp.value.trim();
    if (!v) { err.textContent = 'Сначала напиши ответ'; return; }
    go.remove(); inp.disabled = true;
    const answers = step.answers;
    const exact = answers.some(a => norm(a) === norm(v));
    const loose = !exact && answers.some(a => stripDiacritics(norm(a)) === stripDiacritics(norm(v)));
    const ok = exact || loose;
    const fb = feedback(ok, { right: ok ? null : answers[0], explain: step.explain });
    if (loose) fb.prepend(h('div', { class: 'pen' }, 'Почти! Проверь háčky и čárky: ', answers[0]));
    el.append(fb);
    speak(answers[0]);
    api.finish(ok);
  }
};

R.speak = (step, el, api) => {
  const showCz = step.mode !== 'translate';
  el.append(h('div', { class: 'prompt-ru' }, step.ru || (showCz ? 'Прочитай вслух' : 'Скажи по-чешски')));
  if (showCz) el.append(h('div', { class: 'row' }, h('div', { class: 'sentence', style: 'flex:1' }, step.cz), speakBtn(step.cz), speakBtn(step.cz, { slow: true })));
  const heard = h('div', { class: 'sentence muted', style: 'font-size:22px;min-height:1.5em' });
  const answers = [step.cz, ...(step.alts || [])];
  let rec = null, finished = false;
  const mic = h('button', { class: 'icon-btn big', 'aria-label': 'Говорить', html: icons.mic, onclick: toggle });
  const skip = h('button', { class: 'btn ghost', onclick: () => done(null, true) }, 'Не могу сейчас говорить');
  el.append(h('div', { class: 'row', style: 'margin:10px 0' }, mic, h('span', { class: 'sub' }, canListen ? 'Нажми и говори' : 'Микрофон в этом браузере недоступен')), heard, skip);
  if (!canListen) mic.disabled = true;
  async function toggle() {
    if (finished) return;
    if (rec) { rec.stop(); return; }
    mic.classList.add('rec'); mic.innerHTML = icons.stop;
    rec = listen({ onInterim: t => { heard.textContent = t; } });
    try {
      const t = await rec.promise;
      heard.textContent = t || '…';
      if (t) {
        const best = Math.max(...answers.map(a => similarity(a, t)));
        if (best >= 0.75) done(true);
        else {
          el.querySelector('.try')?.remove();
          el.insertBefore(h('div', { class: 'feedback bad try' },
            h('div', { class: 'pen' }, 'Ещё разок!'),
            h('div', { class: 'ru' }, 'Я услышала другое. Попробуй медленнее и чётче.')), skip);
        }
      }
    } catch (e) {
      heard.textContent = e.message === 'not-allowed' ? 'Нет доступа к микрофону — разреши его в настройках браузера.' : 'Не получилось услышать, попробуй ещё.';
    } finally {
      rec = null; mic.classList.remove('rec'); mic.innerHTML = icons.mic;
    }
  }
  function done(ok, skipped) {
    if (finished) return; finished = true;
    el.querySelector('.try')?.remove(); skip.remove(); mic.disabled = true;
    if (!showCz || skipped) el.append(h('div', { class: 'row' }, h('div', { class: 'sentence', style: 'flex:1' }, step.cz), speakBtn(step.cz)));
    if (!skipped) el.append(feedback(true, { explain: step.explain }));
    else if (step.explain) el.append(h('div', { class: 'ru', html: richText(step.explain) }));
    api.finish(skipped ? null : ok);
  }
};

R.book = async (step, el, api) => {
  el.append(h('div', { class: 'task-card' },
    h('div', { class: 'hand', style: 'font-size:24px;color:var(--red)' }, '✎ Задание в тетрадь'),
    h('div', { html: richText(step.task) })));
  wireSay(el);
  const m = await getManifest();
  if (!m) {
    el.append(h('div', { class: 'card' },
      h('p', {}, `Страницы книги ещё не загружены на этот планшет. ${BOOK_NAMES[step.book]}, стр. ${step.pages.join(', ')}.`),
      h('a', { class: 'btn', href: '#/nastaveni' }, 'Загрузить книги')));
  } else {
    for (const p of step.pages) await addPage(el, step.book, p);
  }
  const doneBtn = h('button', { class: 'btn primary', onclick: async () => {
    doneBtn.remove();
    if (step.key && m) {
      el.append(h('h3', {}, 'Проверь себя по ключу'));
      for (const p of step.key.pages) await addPage(el, step.key.book, p);
    }
    api.finish(null);
  } }, step.key ? 'Готово, показать ответы' : 'Готово');
  el.append(doneBtn);
};

export async function addPage(el, book, page) {
  const url = await pageURL(book, page);
  el.append(h('div', { class: 'sub' }, `${BOOK_NAMES[book]}, стр. ${page}`));
  if (!url) { el.append(h('p', { class: 'err' }, 'Эта страница не найдена в загруженных книгах.')); return; }
  const wrap = h('div', { class: 'bookpage' }, h('img', { src: url, alt: `${BOOK_NAMES[book]}, страница ${page}`, loading: 'lazy' }));
  const zoom = h('button', { class: 'btn small', onclick: () => { wrap.classList.toggle('zoom'); zoom.lastChild.textContent = wrap.classList.contains('zoom') ? 'Уменьшить' : 'Увеличить'; } },
    h('span', { html: icons.zoom }), 'Увеличить');
  el.append(zoom, wrap);
}

export function renderStep(step, el, api) {
  const r = R[step.type];
  if (!r) { el.append(h('p', { class: 'err' }, 'Неизвестный тип задания: ' + step.type)); api.finish(null); return; }
  return r(step, el, api);
}
