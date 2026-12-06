// Book pages are imported once on the tablet from a zip pack and kept in IndexedDB.
// They are never part of the hosted website.
const DB_NAME = 'cz-books';
let dbp = null;

function db() {
  if (dbp) return dbp;
  dbp = new Promise((res, rej) => {
    const r = indexedDB.open(DB_NAME, 1);
    r.onupgradeneeded = () => {
      r.result.createObjectStore('pages');
      r.result.createObjectStore('meta');
    };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  return dbp;
}
function tx(store, mode, fn) {
  return db().then(d => new Promise((res, rej) => {
    const t = d.transaction(store, mode);
    const out = fn(t.objectStore(store));
    t.oncomplete = () => res(out && 'result' in out ? out.result : out);
    t.onerror = () => rej(t.error);
    t.onabort = () => rej(t.error);
  }));
}

let manifestCache;
export async function getManifest() {
  if (manifestCache !== undefined) return manifestCache;
  try { manifestCache = (await tx('meta', 'readonly', s => s.get('manifest'))) || null; }
  catch { manifestCache = null; }
  return manifestCache;
}

export const BOOK_NAMES = { tb: 'Учебник', wb: 'Рабочая тетрадь 1', wb2: 'Рабочая тетрадь 2' };

export async function importPack(file, onProgress) {
  const zip = await JSZip.loadAsync(file);
  const mf = zip.file('manifest.json');
  if (!mf) throw new Error('В архиве нет manifest.json — это не тот файл.');
  const manifest = JSON.parse(await mf.async('string'));
  const files = Object.keys(zip.files).filter(n => /\.(webp|jpg|png)$/i.test(n));
  let done = 0;
  for (let i = 0; i < files.length; i += 10) {
    const batch = files.slice(i, i + 10);
    const blobs = await Promise.all(batch.map(async n => {
      const type = n.endsWith('.webp') ? 'image/webp' : n.endsWith('.png') ? 'image/png' : 'image/jpeg';
      return [n, new Blob([await zip.file(n).async('arraybuffer')], { type })];
    }));
    await tx('pages', 'readwrite', s => { blobs.forEach(([n, b]) => s.put(b, n)); });
    done += batch.length;
    onProgress && onProgress(done / files.length);
  }
  await tx('meta', 'readwrite', s => s.put(manifest, 'manifest'));
  manifestCache = manifest;
  return manifest;
}

export async function clearBooks() {
  await tx('pages', 'readwrite', s => s.clear());
  await tx('meta', 'readwrite', s => s.clear());
  manifestCache = null;
}

const urlCache = new Map();
// page = printed page number as shown in the book
export async function pageURL(book, page) {
  const m = await getManifest();
  if (!m) return null;
  const file = m.books?.[book]?.pages?.[String(page)];
  if (!file) return null;
  if (urlCache.has(file)) return urlCache.get(file);
  const blob = await tx('pages', 'readonly', s => s.get(file));
  if (!blob) return null;
  const url = URL.createObjectURL(blob);
  urlCache.set(file, url);
  return url;
}

export async function pageList(book) {
  const m = await getManifest();
  const pages = m?.books?.[book]?.pages || {};
  return Object.keys(pages).sort((a, b) => {
    const na = parseInt(a, 10), nb = parseInt(b, 10);
    if (isNaN(na) || isNaN(nb)) return a.localeCompare(b);
    return na - nb;
  });
}

export async function storageInfo() {
  if (navigator.storage?.persist) { try { await navigator.storage.persist(); } catch {} }
  if (!navigator.storage?.estimate) return null;
  return navigator.storage.estimate();
}
