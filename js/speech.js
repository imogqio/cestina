import { settings } from './store.js';
import { speakGemini, stopGemini, geminiVoiceAvailable } from './tts.js';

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

// Every stop bumps the generation, so speech that was scheduled earlier
// (delayed, or waiting for an answer from Olya) never starts on a new screen.
let gen = 0;
export const speechGen = () => gen;

function deviceSpeak(text, slow, my) {
  if (!('speechSynthesis' in window)) return Promise.resolve();
  const busy = speechSynthesis.speaking || speechSynthesis.pending;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'cs-CZ';
  if (voice || pickVoice()) u.voice = voice;
  const base = settings.get().rate || 0.9;
  u.rate = slow ? Math.max(0.5, base - 0.35) : base;
  // Android Chrome sometimes ignores speak() right after cancel(), so wait a moment.
  return new Promise(res => {
    u.onend = res; u.onerror = res;
    const go = () => { if (my === gen) speechSynthesis.speak(u); else res(); };
    busy ? setTimeout(go, 120) : go();
  });
}

export function speak(text, { slow = false, delay = 0, onlyIfGen } = {}) {
  if (!text) return Promise.resolve();
  if (onlyIfGen != null && onlyIfGen !== gen) return Promise.resolve();
  const my = ++gen;
  stopGemini();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const clean = text.replace(/_+/g, ' … ');
  const run = async () => {
    if (my !== gen) return;
    if (geminiVoiceAvailable()) {
      try { await speakGemini(clean, { slow, isCurrent: () => my === gen }); return; }
      catch (e) { if (my !== gen) return; console.warn('Gemini voice failed, using tablet voice:', e.message); }
    }
    return deviceSpeak(clean, slow, my);
  };
  return delay ? new Promise(r => setTimeout(r, delay)).then(run) : run();
}

export function stopSpeaking() {
  gen++;
  stopGemini();
  const g = gen;
  if ('speechSynthesis' in window) { speechSynthesis.cancel(); setTimeout(() => { if (g === gen && speechSynthesis.speaking) speechSynthesis.cancel(); }, 150); }
}
// Leaving the app or switching tabs also stops speech.
document.addEventListener('visibilitychange', () => { if (document.hidden) stopSpeaking(); });
window.addEventListener('pagehide', stopSpeaking);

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
