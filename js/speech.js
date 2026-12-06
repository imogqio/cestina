import { settings } from './store.js';

let voice = null;
function pickVoice() {
  if (!('speechSynthesis' in window)) return null;
  const vs = speechSynthesis.getVoices();
  voice = vs.find(v => v.lang === 'cs-CZ' && /google/i.test(v.name))
       || vs.find(v => v.lang === 'cs-CZ')
       || vs.find(v => v.lang && v.lang.toLowerCase().startsWith('cs')) || null;
  return voice;
}
if ('speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}

export function hasCzechVoice() { return !!(voice || pickVoice()); }

export function speak(text, { slow = false } = {}) {
  if (!('speechSynthesis' in window) || !text) return Promise.resolve();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/_+/g, ' … '));
  u.lang = 'cs-CZ';
  if (voice || pickVoice()) u.voice = voice;
  const base = settings.get().rate || 0.9;
  u.rate = slow ? Math.max(0.5, base - 0.35) : base;
  return new Promise(res => { u.onend = res; u.onerror = res; speechSynthesis.speak(u); });
}

export function stopSpeaking() { if ('speechSynthesis' in window) speechSynthesis.cancel(); }

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = !!SR;

// Listens once in Czech. onInterim(text) gets partial results.
export function listen({ onInterim } = {}) {
  if (!SR) return { promise: Promise.reject(new Error('no-sr')), stop() {} };
  stopSpeaking();
  const rec = new SR();
  rec.lang = 'cs-CZ';
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 1;
  let finalText = '';
  const promise = new Promise((resolve, reject) => {
    rec.onresult = (e) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript; else interim += r[0].transcript;
      }
      onInterim && onInterim((finalText + ' ' + interim).trim());
    };
    rec.onerror = (e) => reject(new Error(e.error || 'sr-error'));
    rec.onend = () => resolve(finalText.trim());
  });
  rec.start();
  return { promise, stop: () => { try { rec.stop(); } catch {} } };
}

// --- text comparison helpers ---
export function stripDiacritics(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '');
}
export function norm(s) {
  return s.toLowerCase().replace(/[.,!?;:„“"'«»()\-–—…]/g, ' ').replace(/\s+/g, ' ').trim();
}
function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}
export function similarity(a, b) {
  a = norm(a); b = norm(b);
  if (!a && !b) return 1;
  return 1 - lev(a, b) / Math.max(a.length, b.length);
}
