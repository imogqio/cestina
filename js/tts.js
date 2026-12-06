// Natural voices through Gemini TTS (same API key). Audio is cached on the tablet,
// so repeated words and phrases don't use the free daily limit again.
import { settings } from './store.js';

const API = 'https://generativelanguage.googleapis.com/v1beta';

export const VOICES = [
  { id: 'Aoede', ru: 'Аэда — лёгкий, спокойный (ж)' },
  { id: 'Kore', ru: 'Кора — уверенный, чёткий (ж)' },
  { id: 'Leda', ru: 'Леда — молодой, мягкий (ж)' },
  { id: 'Sulafat', ru: 'Сулафат — тёплый (ж)' },
  { id: 'Despina', ru: 'Деспина — плавный (ж)' },
  { id: 'Zephyr', ru: 'Зефир — яркий (ж)' },
  { id: 'Charon', ru: 'Харон — спокойный (м)' },
  { id: 'Puck', ru: 'Пак — бодрый (м)' },
];

let ctx = null;
function audioCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  return ctx;
}
// Browsers only allow sound after a tap, so unlock audio on the first touch.
['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, () => {
  try { const c = audioCtx(); if (c.state === 'suspended') c.resume(); } catch {}
}, { capture: true }));

// ---- small IndexedDB cache ----
let dbp = null;
function db() {
  if (dbp) return dbp;
  dbp = new Promise((res, rej) => {
    const r = indexedDB.open('cz-tts', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('audio');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  return dbp;
}
async function cacheGet(k) {
  try { const d = await db(); return await new Promise(res => { const q = d.transaction('audio').objectStore('audio').get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); }
  catch { return null; }
}
async function cachePut(k, v) {
  try { const d = await db(); d.transaction('audio', 'readwrite').objectStore('audio').put(v, k); } catch {}
}
export async function clearTtsCache() {
  try { const d = await db(); await new Promise(res => { const t = d.transaction('audio', 'readwrite'); t.objectStore('audio').clear(); t.oncomplete = res; t.onerror = res; }); } catch {}
}

// ---- model choice ----
let ttsModels = null;
async function listModels(key) {
  if (ttsModels) return ttsModels;
  const r = await fetch(`${API}/models?pageSize=200`, { headers: { 'x-goog-api-key': key } });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data?.error?.message || r.statusText), { status: r.status });
  const names = (data.models || []).map(m => m.name.replace(/^models\//, '')).filter(n => /tts/.test(n) && !/pro/.test(n));
  const score = n => {
    const v = parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/) || [])[1] || 0);
    return v * 10 - (/preview/.test(n) ? 2 : 0) - (/lite/.test(n) ? 1 : 0);
  };
  names.sort((a, b) => score(b) - score(a));
  if (!names.length) throw Object.assign(new Error('Для этого ключа нет моделей озвучки'), { status: 'no-model' });
  ttsModels = names;
  return names;
}

// After a limit error, use the tablet voice for a while. A daily limit is remembered across restarts.
let coolUntil = 0;
const dailyCool = () => { try { return +localStorage.getItem('cz.tts.dailyUntil') || 0; } catch { return 0; } };
export let lastTts = null; // { ok, model, error, status, daily } — shown in Settings and chat
// purpose: 'jana' for Olya's replies, 'lesson' for everything else.
export const geminiVoiceAvailable = (purpose = 'lesson') => {
  const s = settings.get();
  if (s.voiceMode !== 'gemini' || !s.apiKey || !navigator.onLine) return false;
  if (purpose !== 'jana' && s.voiceScope === 'jana') return false;
  return Date.now() > coolUntil && Date.now() > dailyCool();
};
const isDaily = e => e.status === 429 && /per_?day|PerDay|RPD|daily/i.test(e.message || '');

function b64ToInt16(b64) {
  const bin = atob(b64);
  const buf = new ArrayBuffer(bin.length);
  const u8 = new Uint8Array(buf);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return new Int16Array(buf);
}

async function requestAudio(model, text, slow, voice, key, signal) {
  const style = slow
    ? 'Přečti česky pomalu, zřetelně a s pauzami mezi slovy, jako učitelka češtiny:'
    : 'Přečti česky přirozeně, vlídně a v klidném tempu:';
  const r = await fetch(`${API}/models/${model}:generateContent`, {
    method: 'POST', signal,
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `${style} ${text}` }] }],
      generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } },
    }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data?.error?.message || r.statusText), { status: r.status, model });
  const part = data?.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
  if (!part) throw Object.assign(new Error('модель не вернула звук'), { status: 'no-audio', model });
  const rate = parseInt((part.inlineData.mimeType.match(/rate=(\d+)/) || [])[1] || '24000', 10);
  return { b64: part.inlineData.data, rate, model };
}


async function fetchAudio(text, slow, signal) {
  const s = settings.get();
  const voice = s.geminiVoice || 'Aoede';
  const key = `${voice}|${slow ? 's' : 'n'}|${text}`;
  const hit = await cacheGet(key);
  if (hit) { lastTts = { ok: true, model: hit.model || '', cached: true }; return hit; }
  const models = await listModels(s.apiKey);
  let lastErr;
  for (const m of models.slice(0, 4)) {
    try {
      const out = await requestAudio(m, text, slow, voice, s.apiKey, signal);
      cachePut(key, out);
      lastTts = { ok: true, model: m };
      return out;
    } catch (e) {
      if (e.name === 'AbortError') throw e;
      lastErr = e;
      // Each model has its own free quota, so on a limit or refusal try the next one.
      if (e.status === 404 || e.status === 400 || e.status === 403 || e.status === 429 || e.status === 503 || e.status === 'no-audio') continue;
      break;
    }
  }
  throw lastErr;
}

let current = null; // { src, ctrl }
export function stopGemini() {
  if (!current) return;
  try { current.ctrl.abort(); } catch {}
  try { current.src && current.src.stop(); } catch {}
  current = null;
}

// Plays text with a Gemini voice. isCurrent() says whether this request is still wanted.
// Throws if Gemini can't be used, so the caller can fall back to the tablet voice.
export async function speakGemini(text, { slow = false, isCurrent = () => true } = {}) {
  stopGemini();
  const ctrl = new AbortController();
  const me = { ctrl, src: null };
  current = me;
  const timer = setTimeout(() => { me.timedOut = true; ctrl.abort(); }, 25000);
  let audio;
  try {
    audio = await fetchAudio(text, slow, ctrl.signal);
  } catch (e) {
    if (e.name === 'AbortError' && !me.timedOut) return; // stopped on purpose
    if (me.timedOut) { e = Object.assign(new Error('Google не ответил за 25 секунд'), { status: 'timeout' }); }
    const daily = isDaily(e);
    lastTts = { ok: false, status: e.status, model: e.model, error: e.message, daily };
    if (daily) { try { localStorage.setItem('cz.tts.dailyUntil', String(Date.now() + 3 * 3600_000)); } catch {} }
    else if (e.status === 429 || e.status === 503 || e.status === 'timeout') coolUntil = Date.now() + 20_000;
    throw e;
  } finally { clearTimeout(timer); }
  if (current !== me || !isCurrent()) return;
  const pcm = b64ToInt16(audio.b64);
  const c = audioCtx();
  if (c.state === 'suspended') { try { await c.resume(); } catch {} }
  const buf = c.createBuffer(1, pcm.length, audio.rate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < pcm.length; i++) ch[i] = pcm[i] / 32768;
  const src = c.createBufferSource();
  src.buffer = buf;
  src.connect(c.destination);
  me.src = src;
  await new Promise(res => { src.onended = res; src.start(); });
  if (current === me) current = null;
}

// For the Settings check: always tries Gemini (ignores the pause after errors) and reports what happened.
export async function testGeminiVoice(text) {
  coolUntil = 0;
  try { localStorage.removeItem('cz.tts.dailyUntil'); } catch {}
  lastTts = null;
  try { await speakGemini(text); return lastTts || { ok: true }; }
  catch (e) { return lastTts || { ok: false, status: e.status, error: e.message }; }
}
