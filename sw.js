const CACHE_NAME = 'pouchdb-pwa-v1';
const urlsToCache = [
  '/index.html',
  '/styles.css',
  '/app.js',
  '/main.js',
  '/manifest.json',
];

// Instalación del Service Worker
self.addEventListener('install', (event) => {
  console.log('SW: Instalando...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('SW: Cache abierto');
        return cache.addAll(urlsToCache);
      })
      .catch((error) => {
        console.error('SW: Error al cachear:', error);
      })
  );
});

// Activación del Service Worker
self.addEventListener('activate', (event) => {
  console.log('SW: Activando...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('SW: Eliminando cache antiguo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Interceptar peticiones
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          console.log('SW: Sirviendo desde cache:', event.request.url);
          return response;
        }
        console.log('SW: Fetch desde red:', event.request.url);
        return fetch(event.request);
      })
      .catch((error) => {
        console.error('SW: Error en fetch:', error);
      })
  );
});