// Generado por desarrollo/build.py. Cachea el núcleo y los paquetes de contenido.
const CACHE = "medina-0.51.0-d5589edbcc";
const PRECACHE = ["./", "./index.html", "./juego/chunks/chunk-GNFYXBUQ.js", "./juego/chunks/chunk-I6MEZ7ZD.js", "./juego/chunks/chunk-NOC6WWRR.js", "./juego/chunks/chunk-UDMI7NZG.js", "./juego/chunks/interiorMayor-LTB46NUQ.js", "./juego/chunks/interiorSantiago-EAQOE254.js", "./juego/chunks/interiorVictoria-BBP7CDAP.js", "./juego/main.js", "./manifest.webmanifest", "./iconos/icono-192.png", "./iconos/icono-512.png"];
const scope = self.registration.scope;
const urls = PRECACHE.map(p => new URL(p, scope).href);
const indexURL = new URL('./index.html', scope).href;
self.addEventListener('install', event => {
 event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(urls)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
 event.waitUntil(caches.keys().then(keys => Promise.all(keys
  .filter(key => key !== CACHE && key.startsWith('medina-')).map(key => caches.delete(key))))
  .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
 const request = event.request;
 if (request.method !== 'GET') return;
 const url = new URL(request.url);
 if (url.origin !== self.location.origin) return;
 const scopeURL = new URL(scope);
 if (!url.pathname.startsWith(scopeURL.pathname)) return;
 if (request.mode === 'navigate') {
  if (url.pathname === scopeURL.pathname || url.pathname === scopeURL.pathname + 'index.html') {
   event.respondWith(caches.match(indexURL).then(hit => hit || fetch(request)));
  }
  return;
 }
 event.respondWith(caches.match(request).then(hit => hit || fetch(request).then(response => {
  if (response && response.ok) {
   const copy = response.clone();
   caches.open(CACHE).then(cache => cache.put(request, copy));
  }
  return response;
 })));
});
