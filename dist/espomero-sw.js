'use strict';
const root = self.registration.scope;
const cachePrefix = 'espomero-shell:' + root + ':';
const cacheName = cachePrefix + 'v2';
// Solo archivos públicos de la aplicación. Nunca se cachean APIs, lecturas ni resultados.
const paths = ['./', './index.html', './manifest.webmanifest', './instalar.js?v=2',
  './marca.css?v=tagoseed1', './modelo.js?v=cierretrat1', './analisis-r.js?v=2',
  './feedback.js?v=1', './app.js?v=cierretrat1', './intro.js?v=entrada2',
  './icono-192.png', './icono-512.png'];
const assets = new Set(paths.map(path => new URL(path, root).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(paths.map(path => new Request(new URL(path, root), {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const entry = new URL(url.pathname, url.origin).href;
  if (request.mode === 'navigate') {
    if (entry !== root && entry !== new URL('index.html', root).href) return;
    // No guardar respuestas de navegación con parámetros.
    event.respondWith(fetch(request).catch(() => caches.open(cacheName).then(cache => cache.match(root)).then(cached => cached || Response.error())));
    return;
  }
  if (!assets.has(url.href) || request.headers.has('Authorization')) return;
  event.respondWith(fetch(request).catch(() => caches.open(cacheName).then(cache => cache.match(request)).then(cached => cached || Response.error())));
});
