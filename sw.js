// Service worker: primero la red (siempre la última versión) y, si no hay conexión, la copia guardada.
const CACHE = 'sosiego-v10';
const FILES = ['./', './index.html', './manifest.json', './icon.svg', './assets/earth.jpg', './assets/earth_maps.jpg', './assets/moon.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.url.includes('/assets/video/')) return; // los vídeos van directos a la red (peticiones por rangos)
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res && res.ok){ const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request).then(hit => hit || caches.match('./index.html'))));
});
