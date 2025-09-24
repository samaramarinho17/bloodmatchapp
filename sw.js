const CACHE_NAME = 'bloodmatch-v3';
const urlsToCache = [
  '/app/',
  '/app/index.html',
  '/app/style.css',
  '/app/app.js',
  '../Logo atualizada.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});