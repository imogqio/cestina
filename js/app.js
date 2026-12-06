import { h, renderStep, addPage } from './exercises.js';
import { icons } from './icons.js';
import { progress, settings } from './store.js';
import { LESSONS, loadLesson } from '../lessons/index.js';
import { mountChat, errorText } from './chat.js';
import { SCENARIOS, testKey, detectModel, activeModel } from './jana.js';
import { importPack, getManifest, clearBooks, pageList, storageInfo, BOOK_NAMES } from './books.js';
import { speak, stopSpeaking, hasCzechVoice, canListen } from './speech.js';

const view = document.getElementById('view');
const topTitle = document.getElementById('topTitle');
const backBtn = document.getElementById('backBtn');
backBtn.innerHTML = icons.back;
let cleanup = null;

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

// ---------- Section runner ----------
async function runSection(n, idx) {
  const L = await loadLesson(n);
  const S = L.sections[idx];
  if (!S) { location.hash = `#/lekce/${n}`; return; }
  const v = screen(S.title, 'home', `#/lekce/${n}`);
  progress.setLast(L.id, idx);
  const queue = S.steps.map(s => ({ s, retry: false }));
  let pos = 0, right = 0, graded = 0;
  const bar = h('i'); const prog = h('div', { class: 'progress' }, bar);
  const stage = h('div', { class: 'step' });
  v.append(prog, stage);

  async function show() {
    bar.style.width = `${(pos / queue.length) * 100}%`;
    stage.replaceChildren();
    if (cleanup) { cleanup(); cleanup = null; }
    if (pos >= queue.length) return finish();
    const { s, retry } = queue[pos];
    if (retry) stage.append(h('div', { class: 'hand', style: 'font-size:22px;color:var(--red)' }, 'Повторим ошибку'));
    const next = h('button', { class: 'btn primary', style: 'margin-top:18px', hidden: true, onclick: () => { pos++; show(); } }, 'Дальше');
    const api = {
      finish(ok) {
        if (ok !== null && !retry) { graded++; if (ok) right++; }
        if (ok === false && !retry) queue.push({ s, retry: true });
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

  function finish() {
    progress.saveSection(L.id, idx, { right, total: graded });
    const nextIdx = idx + 1 < L.sections.length ? idx + 1 : null;
    stage.append(
      h('div', { class: 'stamp g', style: 'font-size:40px;margin:10px 0 18px' }, 'Hotovo!'),
      graded ? h('p', {}, `Правильно с первого раза: ${right} из ${graded}.`) : null,
      S.outro ? h('p', { class: 'ru' }, S.outro) : null,
      h('div', { class: 'row', style: 'margin-top:12px' },
        nextIdx != null ? h('a', { class: 'btn primary', href: `#/lekce/${n}/${nextIdx}` }, 'Следующая часть') : null,
        h('a', { class: 'btn', href: `#/lekce/${n}` }, 'К уроку')));
  }
  show();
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
  v.append(status,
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
  const auto = h('input', { type: 'checkbox', checked: s.autoSpeak, onchange: () => settings.set({ autoSpeak: auto.checked }) });
  const rate = h('input', { type: 'range', min: '0.6', max: '1.2', step: '0.05', value: String(s.rate), oninput: () => settings.set({ rate: parseFloat(rate.value) }) });
  v.append(
    h('label', { class: 'row', style: 'gap:10px' }, auto, 'Оля читает свои ответы вслух'),
    h('div', { class: 'field' }, h('label', {}, 'Скорость речи'), rate),
    h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => speak('Dobrý den, jak se máte? Dnes se budeme učit česky.') }, 'Проверить голос')),
    h('p', { class: 'sub' }, hasCzechVoice() ? 'Чешский голос найден.' : 'Чешский голос не найден. В Android: Настройки → Синтез речи → Google → Установить голосовые данные → Čeština.'),
    h('p', { class: 'sub' }, canListen ? 'Распознавание речи доступно.' : 'Распознавание речи недоступно в этом браузере — открой приложение в Chrome.'));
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
