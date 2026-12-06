// Progress and settings live in localStorage on the tablet.
const KEY_P = 'cz.progress.v1';
const KEY_S = 'cz.settings.v1';

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function write(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

export const settings = {
  get() {
    return { apiKey: '', model: 'gemini-flash-latest', autoSpeak: true, rate: 0.9, voiceMode: 'device', geminiVoice: 'Despina', voiceScope: 'jana', azureKey: '', azureRegion: 'westeurope', azureVoice: 'cs-CZ-VlastaNeural', ...read(KEY_S, {}) };
  },
  set(patch) { write(KEY_S, { ...settings.get(), ...patch }); },
};
// One-time switch back to the tablet voice (live voices stay available in Settings).
if (settings.get().voiceV !== 2) settings.set({ voiceMode: 'device', voiceV: 2 });

export const progress = {
  all() { return read(KEY_P, { lessons: {}, last: null }); },
  section(lessonId, idx) { return progress.all().lessons[lessonId]?.[idx] || null; },
  lessonDone(lesson) {
    const p = progress.all().lessons[lesson.id] || {};
    return lesson.sections.filter((_, i) => p[i]?.done).length;
  },
  saveSection(lessonId, idx, result) {
    const all = progress.all();
    all.lessons[lessonId] = all.lessons[lessonId] || {};
    all.lessons[lessonId][idx] = { done: true, ...result, date: new Date().toISOString() };
    write(KEY_P, all);
  },
  setLast(lessonId, idx) {
    const all = progress.all();
    all.last = { lessonId, idx };
    write(KEY_P, all);
  },
};

// Mistakes from lessons and from conversations with Olya, for later review.
const KEY_M = 'cz.mistakes.v1';
const normKey = (s) => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
export const mistakes = {
  all() { return read(KEY_M, []); },
  active() { return mistakes.all().filter(m => !m.learned); },
  _save(list) { write(KEY_M, list.slice(-400)); },
  _upsert(item) {
    const list = mistakes.all();
    const old = list.find(m => m.id === item.id);
    if (old) {
      Object.assign(old, item, { count: (old.count || 1) + 1, learned: false, date: new Date().toISOString() });
    } else {
      list.push({ ...item, count: 1, learned: false, date: new Date().toISOString() });
    }
    mistakes._save(list);
  },
  addStep(id, lessonN, step) { mistakes._upsert({ id, kind: 'step', lessonN, step }); },
  addChat(said, correct, explain, scenario) {
    mistakes._upsert({ id: 'chat:' + normKey(correct), kind: 'chat', said, correct, explain, scenario });
  },
  learned(id) {
    const list = mistakes.all();
    const m = list.find(x => x.id === id);
    if (m) { m.learned = true; m.learnedAt = new Date().toISOString(); mistakes._save(list); }
  },
  remove(id) { mistakes._save(mistakes.all().filter(m => m.id !== id)); },
};
