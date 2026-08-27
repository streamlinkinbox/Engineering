// AXIS Engineering Service Worker - Offline Support
const CACHE_NAME = 'axis-engineering-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/fonts/fonts.css',
  './assets/fonts/inter-latin-400-normal.woff2',
  './assets/fonts/inter-latin-600-normal.woff2',
  './css/styles.css',
  './js/icons.js',
  './js/simulations.js',
  './js/data/tracks.js',
  './js/data/electronics.js',
  './js/data/mechanisms.js',
  './js/data/aerodynamics.js',
  './js/data/electromagnetism.js',
  './js/data/waves_optics.js',
  './js/data/quantum.js',
  './js/data/math_notation.js',
  './js/data/statics_materials.js',
  './js/data/civil_engineering.js',
  './js/data/dynamics_vehicles.js',
  './js/app.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((k) => {
          if (k !== CACHE_NAME) return caches.delete(k);
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
