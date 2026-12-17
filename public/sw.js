const prefix = 'tea-china-';
const current = prefix + 'v25-mandarin-voice-1';
const files = ['/index.html','/manifest.webmanifest','/css/style.css',
  '/data/lessons.js','/data/vocabulary.js','/js/state.js','/js/quiz.js',
  '/js/app.js','/js/mock.js','/js/install.js','/icons/tea-180.png','/icons/tea-192.png','/icons/tea-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(current).then(cache =>
    cache.addAll(files.map(path => new Request(path, {cache:'reload'})))));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== current) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const path = url.pathname === '/' ? '/index.html' : url.pathname;
  if (!files.includes(path)) return;
  e.respondWith(caches.open(current).then(cache => cache.match(path))
    .then(hit => hit || fetch(e.request)));
});
