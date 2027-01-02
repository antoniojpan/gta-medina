// Generado por desarrollo/build.py. Cachea el núcleo y los paquetes de contenido.
const CACHE = "medina-0.82.0-a636f4e86d";
const PRECACHE = ["./", "./index.html", "./juego/chunks/callesJerez-P3BPI5PM.js", "./juego/chunks/chunk-D4IIZDP2.js", "./juego/chunks/chunk-ESWP2TUI.js", "./juego/chunks/chunk-I4ZMXZST.js", "./juego/chunks/chunk-M4OU3KQR.js", "./juego/chunks/chunk-NCDDU4HG.js", "./juego/chunks/chunk-NQJMXBFH.js", "./juego/chunks/chunk-RSVC2XVX.js", "./juego/chunks/chunk-TBXR7XDU.js", "./juego/chunks/chunk-VVWPU5MH.js", "./juego/chunks/chunk-VZO4WTDU.js", "./juego/chunks/chunk-XABBSKPZ.js", "./juego/chunks/chunk-YJFP7VI4.js", "./juego/chunks/interiorMayor-BDQOYJSR.js", "./juego/chunks/interiorSantiago-H4B7DKCV.js", "./juego/chunks/interiorVictoria-UCGL4QVS.js", "./juego/chunks/molino-XG4FQRG4.js", "./juego/chunks/muralla-NL4HIQQQ.js", "./juego/chunks/parqueCaminillo-36YBDFMR.js", "./juego/chunks/sanJuanDios-F4PHTYMP.js", "./juego/chunks/torreBlanca-IMCTP6AF.js", "./juego/main.js", "./manifest.webmanifest", "./iconos/icono-192.png", "./iconos/icono-512.png"];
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
 // La web de promoción tiene sus propios assets versionados; no la cachear aquí.
 if (url.pathname.startsWith(scopeURL.pathname + 'promo/')) return;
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
