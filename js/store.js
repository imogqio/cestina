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
    return { apiKey: '', model: 'gemini-flash-latest', autoSpeak: true, rate: 0.9, ...read(KEY_S, {}) };
  },
  set(patch) { write(KEY_S, { ...settings.get(), ...patch }); },
};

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
