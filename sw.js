// Offline cache for the app shell. Bump VERSION after every change so the tablet updates.
const VERSION = 'v16';
const FILES = [
  "./",
  "fonts/caveat-cyrillic-500-normal.woff2",
  "fonts/caveat-cyrillic-600-normal.woff2",
  "fonts/caveat-latin-500-normal.woff2",
  "fonts/caveat-latin-600-normal.woff2",
  "fonts/caveat-latin-ext-500-normal.woff2",
  "fonts/caveat-latin-ext-600-normal.woff2",
  "fonts/lora-cyrillic-400-italic.woff2",
  "fonts/lora-cyrillic-400-normal.woff2",
  "fonts/lora-cyrillic-600-normal.woff2",
  "fonts/lora-latin-400-italic.woff2",
  "fonts/lora-latin-400-normal.woff2",
  "fonts/lora-latin-600-normal.woff2",
  "fonts/lora-latin-ext-400-italic.woff2",
  "fonts/lora-latin-ext-400-normal.woff2",
  "fonts/lora-latin-ext-600-normal.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "index.html",
  "js/app.js",
  "js/books.js",
  "js/chat.js",
  "js/exercises.js",
  "js/icons.js",
  "js/jana.js",
  "js/speech.js",
  "js/store.js",
  "js/tts.js",
  "lessons/index.js",
  "lessons/l01.js",
  "lessons/l02.js",
  "lessons/l03.js",
  "lessons/l04.js",
  "lessons/l05.js",
  "lessons/l06.js",
  "lessons/l07.js",
  "lessons/l08.js",
  "lessons/l09.js",
  "lessons/l10.js",
  "lessons/l11.js",
  "lessons/l12.js",
  "lessons/l13.js",
  "lessons/l14.js",
  "lessons/l15.js",
  "lessons/l16.js",
  "lessons/l17.js",
  "lessons/l18.js",
  "lessons/l19.js",
  "lessons/l20.js",
  "lessons/l21.js",
  "lessons/l22.js",
  "lessons/l23.js",
  "lessons/l24.js",
  "manifest.webmanifest",
  "style.css",
  "vendor/jszip.min.js",
  "vendor/speech-sdk.min.js",
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
