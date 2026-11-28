const CACHE_NAME = 'extensao-cache-v3';
const URLS_TO_CACHE = [
  './',
  './index.html',
  './main.js',
  './manifest.webmanifest',
  './img/papelaria.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  'https://unpkg.com/vue@3/dist/vue.global.prod.js',
  'https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap'
];

// O Tailwind CDN não envia cabeçalho CORS, por isso o cache.addAll() falha com ele.
// Ele é guardado à parte em modo 'no-cors' (resposta opaca, aceita pelo cache.put).
const TAILWIND_URL = 'https://cdn.tailwindcss.com';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(URLS_TO_CACHE).then(() =>
        fetch(new Request(TAILWIND_URL, { mode: 'no-cors' }))
          .then((resp) => cache.put(TAILWIND_URL, resp))
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(k => (k !== CACHE_NAME ? caches.delete(k) : undefined)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(resp => {
        // Guarda os arquivos da fonte (Google Fonts) para funcionarem offline
        if (event.request.url.startsWith('https://fonts.gstatic.com/')) {
          const copia = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copia));
        }
        return resp;
      });
    })
  );
});
