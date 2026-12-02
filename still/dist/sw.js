/**
 * Still — Offline-first Service Worker for the modular app shell.
 */

const CACHE_NAME = 'still-v6';

const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './icon.svg',
  './manifest.webmanifest',
  './css/tokens.css',
  './css/base.css',
  './css/layout.css',
  './css/components.css',
  './css/floorplan.css',
  './css/responsive.css',
  './js/main.js',
  './js/data.js',
  './js/state.js',
  './js/icons.js',
  './js/time.js',
  './js/components/floorplan.js',
  './js/components/harmonyRing.js',
  './js/components/portrait.js',
  './js/components/routineList.js',
  './js/components/timeCard.js',
  './js/components/modal.js',
  './js/components/toast.js',
  './js/views/home.js',
  './js/views/routine.js',
  './js/views/units.js',
  './js/views/settings.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (new URL(event.request.url).origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
