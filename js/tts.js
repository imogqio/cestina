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
let ttsModel = null;
async function pickModel(key) {
  if (ttsModel) return ttsModel;
  const r = await fetch(`${API}/models?pageSize=200`, { headers: { 'x-goog-api-key': key } });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(data?.error?.message || r.statusText), { status: r.status });
  const names = (data.models || []).map(m => m.name.replace(/^models\//, '')).filter(n => /tts/.test(n) && /flash/.test(n));
  const score = n => {
    const v = parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/) || [])[1] || 0);
    return v * 10 - (/preview/.test(n) ? 2 : 0) - (/lite/.test(n) ? 1 : 0);
  };
  names.sort((a, b) => score(b) - score(a));
  if (!names.length) throw new Error('no-tts-model');
  ttsModel = names[0];
  return ttsModel;
}

let coolUntil = 0; // after a limit error, use the tablet voice for a while
export const geminiVoiceAvailable = () => {
  const s = settings.get();
  return s.voiceMode === 'gemini' && !!s.apiKey && navigator.onLine && Date.now() > coolUntil;
};

function b64ToInt16(b64) {
  const bin = atob(b64);
  const buf = new ArrayBuffer(bin.length);
  const u8 = new Uint8Array(buf);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return new Int16Array(buf);
}

async function fetchAudio(text, slow, signal) {
  const s = settings.get();
  const voice = s.geminiVoice || 'Aoede';
  const key = `${voice}|${slow ? 's' : 'n'}|${text}`;
  const hit = await cacheGet(key);
  if (hit) return hit;
  const model = await pickModel(s.apiKey);
  const style = slow
    ? 'Přečti česky pomalu, zřetelně a s pauzami mezi slovy, jako učitelka češtiny:'
    : 'Přečti česky přirozeně, vlídně a v klidném tempu:';
  const r = await fetch(`${API}/models/${model}:generateContent`, {
    method: 'POST', signal,
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': s.apiKey },
    body: JSON.stringify({
      contents: [{ parts: [{ text: `${style} ${text}` }] }],
      generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } },
    }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    if (r.status === 404) ttsModel = null;
    throw Object.assign(new Error(data?.error?.message || r.statusText), { status: r.status });
  }
  const part = data?.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
  if (!part) throw new Error('no-audio');
  const rate = parseInt((part.inlineData.mimeType.match(/rate=(\d+)/) || [])[1] || '24000', 10);
  const out = { b64: part.inlineData.data, rate };
  cachePut(key, out);
  return out;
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
  const timer = setTimeout(() => ctrl.abort(), 15000);
  let audio;
  try {
    audio = await fetchAudio(text, slow, ctrl.signal);
  } catch (e) {
    if (e.status === 429 || e.status === 503) coolUntil = Date.now() + 60_000;
    if (e.name === 'AbortError' && !isCurrent()) return; // stopped on purpose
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
