import { settings } from './store.js';

const API = 'https://generativelanguage.googleapis.com/v1beta';

const BASE_PROMPT = `Jsi Olga, přátelská Češka kolem čtyřiceti let z Pardubic. Mluvíš s ženou, která pochází z Ukrajiny, žije v Česku tři roky, česky skoro všemu rozumí, ale mluvení jí dělá potíže a dělá gramatické chyby (pády, koncovky, rod, minulý čas, kondicionál). Chce mluvit lépe, aby mohla dostat kvalifikovanější práci. Její rodný jazyk je ruština/ukrajinština.

Tvoje úloha:
- Mluv POUZE česky, spisovně, ale přirozeně. Krátce: 1–3 věty. Slovní zásoba a gramatika na úrovni A2–B1.
- Vždy polož jednu otázku nebo dej podnět, aby musela odpovědět a mluvit co nejvíc.
- Buď vlídná a trpělivá. Když neví, pomoz jí jednodušší otázkou nebo nabídni slovo.
- Drž se scénáře. Nevystupuj ze své role.
- Její text často pochází z rozpoznávání řeči v telefonu. Neopravuj chyby, které jsou zjevně chybou rozpoznávání (chybějící interpunkce, velká písmena, chybějící diakritika, homofony).
- Když napíše rusky nebo ukrajinsky (nebo se zeptá, jak se něco řekne), napiš jí do "correction" českou verzi a pokračuj v rozhovoru česky.

Ke každé její zprávě vrať JSON:
- "reply": tvoje odpověď česky (pokračování rozhovoru),
- "translation": překlad tvé odpovědi do ruštiny,
- "correction": pokud v její poslední zprávě byla skutečná gramatická nebo slovní chyba, celá opravená česká věta; jinak prázdný řetězec "",
- "explanation": pokud je oprava, krátké vysvětlení RUSKY (max 2 věty, jednoduše, např. "после «v» нужен 6-й падеж: v kanceláři"); jinak "".
Neopravuj drobnosti, které rodilý mluvčí běžně říká. Neopravuj styl, pokud je věta správně.`;

const SCHEMA = {
  type: 'OBJECT',
  properties: {
    reply: { type: 'STRING' },
    translation: { type: 'STRING' },
    correction: { type: 'STRING' },
    explanation: { type: 'STRING' },
  },
  required: ['reply', 'translation', 'correction', 'explanation'],
};

export const SCENARIOS = [
  { id: 'pohovor', title: 'Собеседование', sub: 'Оля — менеджер по персоналу. Ты пришла на интервью.',
    prompt: 'Scénář: pracovní pohovor. Ty jsi personalistka firmy v Pardubicích, která hledá administrativní pracovnici (recepce, práce s počítačem, komunikace se zákazníky). Ona je uchazečka. Ptej se na typické otázky: zkušenosti, vzdělání, jazyky, proč chce u vás pracovat, silné a slabé stránky, kdy může nastoupit, představa o platu, plný nebo částečný úvazek. Buď profesionální, vykej.',
    start: 'Dobrý den, posaďte se, prosím. Jsem Olga Nováková z personálního oddělení. Můžete mi na začátek říct něco o sobě?' },
  { id: 'kolega', title: 'С коллегой', sub: 'Обычный разговор на работе: перерыв, планы, задачи.',
    prompt: 'Scénář: jste kolegyně v práci, máte přestávku na kávu. Tykáte si. Mluvte o práci, o víkendu, o plánech, o tom, co je v práci nového, o šéfovi a poradě.',
    start: 'Ahoj! Dáš si se mnou kafe? Jak se máš, jak ses měla o víkendu?' },
  { id: 'sef', title: 'С начальницей', sub: 'Оля — твоя начальница. Обсуждаете задачи и отпуск.',
    prompt: 'Scénář: ty jsi vedoucí oddělení, ona je tvoje zaměstnankyně. Vykáte si. Chceš probrat úkoly na tento týden, ona by si chtěla vzít dovolenou a možná se zeptat na školení. Buď věcná, ale milá.',
    start: 'Dobrý den, pojďte dál. Chtěla jsem s vámi probrat úkoly na tento týden. Jak to vypadá s tou objednávkou pro zákazníka?' },
  { id: 'lekar', title: 'У врача', sub: 'Записаться и объяснить, что болит.',
    prompt: 'Scénář: ty jsi zdravotní sestra na recepci u praktického lékaře a pak lékařka. Ona přišla, protože se necítí dobře. Ptej se na příznaky, jak dlouho to trvá, jestli bere léky, jestli potřebuje neschopenku pro zaměstnavatele. Vykej.',
    start: 'Dobrý den, jste objednaná? Co vás k nám přivádí?' },
  { id: 'urad', title: 'На úřadě', sub: 'Окошко в учреждении: документы, бланки.',
    prompt: 'Scénář: ty jsi úřednice na úřadě (např. úřad práce nebo pojišťovna). Ona potřebuje něco vyřídit. Ptej se, co potřebuje, na jméno, adresu, dokumenty, vysvětli, jaký formulář vyplnit. Vykej, mluv zřetelně a jednoduše.',
    start: 'Dobrý den, prosím, co potřebujete vyřídit?' },
  { id: 'volne', title: 'Просто поболтать', sub: 'О семье, хобби, Чехии — о чём хочется.',
    prompt: 'Scénář: volný rozhovor dvou známých. Tykáte si. Ptej se na její život, rodinu, koníčky, co se jí líbí v Česku, co vaří, kam ráda jezdí.',
    start: 'Ahoj, ráda tě vidím! Co je u tebe nového?' },
];

function headers() {
  const key = settings.get().apiKey;
  if (!key) throw new Error('no-key');
  return { 'Content-Type': 'application/json', 'x-goog-api-key': key };
}

async function timedFetch(url, opts, ms = 30000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } catch (e) {
    if (e.name === 'AbortError') { const err = new Error('timeout'); err.status = 'timeout'; throw err; }
    throw e;
  } finally { clearTimeout(t); }
}

async function call(model, body) {
  const r = await timedFetch(`${API}/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST', headers: headers(), body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const msg = data?.error?.message || r.statusText;
    const e = new Error(msg); e.status = r.status; e.model = model; throw e;
  }
  const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
  return text;
}

// Lists Flash models available for this key, best first.
async function listFlashModels() {
  const r = await timedFetch(`${API}/models?pageSize=200`, { headers: headers() }, 20000);
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data?.error?.message || r.statusText);
  const names = (data.models || [])
    .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
    .map(m => m.name.replace(/^models\//, ''))
    .filter(n => /flash/.test(n) && !/(image|tts|audio|live|embed|vision|exp|thinking|8b)/.test(n));
  const score = n => {
    const v = parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/) || [])[1] || 0);
    return v * 10 - (/lite/.test(n) ? 3 : 0) - (/preview/.test(n) ? 1 : 0) + (/latest/.test(n) ? 0.5 : 0);
  };
  return names.sort((a, b) => score(b) - score(a));
}

// Finds a working Flash model for this key.
export async function detectModel() {
  const names = await listFlashModels();
  if (names.includes('gemini-flash-latest')) return 'gemini-flash-latest';
  if (!names.length) throw new Error('Не нашла подходящую модель Flash для этого ключа.');
  return names[0];
}

const sleep = ms => new Promise(r => setTimeout(r, ms));
const busy = e => e.status === 503 || e.status === 500 || e.status === 502 || e.status === 504 || e.status === 'timeout'
  || (e.status === 429 && /overload|high demand|unavailable|resource/i.test(e.message));
let sessionModel = null; // a backup model used while the main one is overloaded

// Backup order: other model generations first (a different server pool), "lite" models last.
function backups(all, current) {
  const fam = n => (n.match(/gemini-(\d+(?:\.\d+)?)/) || [])[1] || n;
  const out = [], seen = new Set([fam(current) + (/lite/.test(current) ? 'L' : '')]);
  for (const lite of [false, true]) {
    for (const n of all) {
      if (n === current || /lite/.test(n) !== lite) continue;
      const k = fam(n) + (lite ? 'L' : '');
      if (seen.has(k)) continue;
      seen.add(k); out.push(n);
    }
  }
  return out.slice(0, 4);
}

async function callWithFallback(body) {
  const s = settings.get();
  const model = sessionModel || s.model;
  let lastErr;
  try {
    return await call(model, body);
  } catch (e) {
    if (e.status === 404 || (e.status === 400 && /model/i.test(e.message))) {
      const m = await detectModel();
      settings.set({ model: m });
      return await call(m, body);
    }
    if (!busy(e)) throw e;
    lastErr = e;
  }
  // Overloaded: first try other models right away, then retry the main one with pauses.
  let others = [];
  try { others = backups(await listFlashModels(), model); } catch {}
  for (const m of others) {
    try {
      const out = await call(m, body);
      sessionModel = m;
      return out;
    } catch (e) {
      if (!busy(e) && e.status !== 404 && e.status !== 400) throw e;
      lastErr = e;
    }
  }
  for (const pause of [2000, 4000]) {
    await sleep(pause);
    try { return await call(model, body); } catch (e) { if (!busy(e)) throw e; lastErr = e; }
  }
  throw lastErr;
}

function parseJSON(text) {
  try { return JSON.parse(text); } catch {}
  const m = text.match(/\{[\s\S]*\}/);
  if (m) { try { return JSON.parse(m[0]); } catch {} }
  return { reply: text, translation: '', correction: '', explanation: '' };
}

// history: [{role:'jana'|'me', text}]
export async function janaReply(scenarioPrompt, history) {
  const contents = history.map(h => h.role === 'me'
    ? { role: 'user', parts: [{ text: h.text }] }
    : { role: 'model', parts: [{ text: JSON.stringify({ reply: h.text, translation: '', correction: '', explanation: '' }) }] });
  // Gemini expects the conversation to start with a user turn.
  if (contents.length && contents[0].role === 'model') {
    contents.unshift({ role: 'user', parts: [{ text: '(Začni rozhovor.)' }] });
  }
  const body = {
    systemInstruction: { parts: [{ text: BASE_PROMPT + '\n\n' + scenarioPrompt }] },
    contents,
    generationConfig: { temperature: 0.8, responseMimeType: 'application/json', responseSchema: SCHEMA },
  };
  return parseJSON(await callWithFallback(body));
}

export async function janaSummary(scenarioPrompt, history) {
  const transcript = history.map(h => (h.role === 'me' ? 'Studentka: ' : 'Olga: ') + h.text).join('\n');
  const body = {
    systemInstruction: { parts: [{ text: 'Jsi laskavá učitelka češtiny. Píšeš rusky pro studentku z Ukrajiny (úroveň A2).' }] },
    contents: [{ role: 'user', parts: [{ text:
`Вот разговор студентки с Олей (${scenarioPrompt.slice(0, 120)}…):

${transcript}

Напиши по-русски короткий разбор для тетради, простым текстом без markdown-разметки:
1) Что получилось хорошо (1–2 предложения).
2) Главные ошибки: до 4 пунктов в формате «как сказала → как правильно — почему».
3) 5 полезных чешских фраз по этой теме, которые стоит выписать в тетрадь, с переводом.
Будь доброй и конкретной.` }] }],
    generationConfig: { temperature: 0.5 },
  };
  return (await callWithFallback(body)).replace(/\*\*/g, '').replace(/^#+\s*/gm, '');
}

export async function testKey() {
  const body = { contents: [{ role: 'user', parts: [{ text: 'Odpověz jedním slovem: Ahoj' }] }] };
  return callWithFallback(body);
}

export function activeModel() { return sessionModel || settings.get().model; }
