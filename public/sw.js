const prefix = 'tea-china-';
const current = prefix + 'v25-app-status-bar-2';
const files = ['/index.html','/manifest.webmanifest','/css/style.css',
  '/fonts/PyeojinGothic-Regular.woff2','/fonts/PyeojinGothic-Bold.woff2',
  '/data/lessons.js','/data/vocabulary.js','/data/pronunciation.js','/js/state.js','/js/quiz.js',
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

async function servePronunciation(request, path) {
  const cache = await caches.open(current);
  let response = await cache.match(path);
  if (!response) {
    // Store the whole short clip even if the player initially requests two bytes.
    response = await fetch(path);
    if (!response.ok) return response;
    try { await cache.put(path, response.clone()); }
    catch { /* Playback still works if storage is full. */ }
  }

  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') ?? '');
  if (!range || (!range[1] && !range[2])) return response;
  const bytes = await response.arrayBuffer();
  const start = range[1] ? Number(range[1]) : Math.max(0, bytes.byteLength - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), bytes.byteLength - 1) : bytes.byteLength - 1;
  if (start > end) {
    return new Response(null, {status:416, headers:{'Content-Range':'bytes */' + bytes.byteLength}});
  }
  return new Response(bytes.slice(start, end + 1), {status:206, headers:{
    'Content-Type':'audio/mpeg',
    'Content-Range':'bytes ' + start + '-' + end + '/' + bytes.byteLength,
    'Content-Length':String(end - start + 1),
    'Accept-Ranges':'bytes'
  }});
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const path = url.pathname === '/' ? '/index.html' : url.pathname;
  if (/^\/audio\/\d{4}\.mp3$/.test(path)) {
    e.respondWith(servePronunciation(e.request, path));
    return;
  }
  if (!files.includes(path)) return;
  e.respondWith(caches.open(current).then(cache => cache.match(path))
    .then(hit => hit || fetch(e.request)));
});
