from pathlib import Path
import hashlib, json, shutil, subprocess

root = Path('..').resolve()
page = Path('page.html').read_text()
license_text = Path('node_modules/three/LICENSE').read_text()
version = json.loads(Path('package.json').read_text())['version']

# 1) Versión autónoma: un solo HTML con todo incrustado (offline / file://).
subprocess.run(['node_modules/.bin/esbuild', 'main.js', '--bundle', '--minify', '--outfile=game.js'], check=True)
game = Path('game.js').read_text().replace('</script', '<\\/script')
standalone = page.replace('LICENSE_TEXT', license_text).replace('GAME_SCRIPT', game)
assert standalone.count('</script>') == 2
Path('../Medina.html').write_text(standalone)

# 2) Versión modular/PWA: núcleo + chunks de contenido servidos aparte.
outdir = root / 'juego'
shutil.rmtree(outdir, ignore_errors=True)
outdir.mkdir()
subprocess.run(['node_modules/.bin/esbuild', 'main.js', '--bundle', '--minify', '--format=esm',
 '--splitting', '--outdir=../juego', '--entry-names=[name]', '--chunk-names=chunks/[name]-[hash]',
 '--metafile=../juego/meta.json'], check=True)
meta = json.loads((outdir / 'meta.json').read_text())
(outdir / 'meta.json').unlink()
assets = sorted(str((Path.cwd() / p).resolve().relative_to(root)).replace('\\', '/') for p in meta['outputs'] if p.endswith('.js'))
if 'juego/main.js' not in assets:
 raise SystemExit('Falta juego/main.js en la compilación modular')
chunks = [a for a in assets if a.startswith('juego/chunks/')]
if not chunks:
 raise SystemExit('La compilación modular no generó chunks de contenido')

block = ('<!--\n' + license_text + '\n-->\n'
 '<script>window.__MEDINA_PWA__=true</script>\n'
 '<script type="module" src="./juego/main.js"></script>')
old = '<script>/* LICENSE_TEXT */\nGAME_SCRIPT\n</script>'
assert old in page
index = page.replace(old, block)
index = index.replace('<link rel="canonical" href="https://antoniojpan.github.io/gta-medina/">',
 '<link rel="canonical" href="https://antoniojpan.github.io/gta-medina/">\n'
 '<link rel="manifest" href="./manifest.webmanifest"><meta name="theme-color" content="#122b34">')
assert index.count('</script>') == 3
Path('../index.html').write_text(index)

# 3) Service worker: precachea el núcleo, todos los chunks y el manifiesto.
precache = ['./', './index.html'] + ['./' + a for a in assets] + [
 './manifest.webmanifest', './iconos/icono-192.png', './iconos/icono-512.png']
digest = hashlib.sha256()
for rel in ['index.html'] + assets + ['manifest.webmanifest']:
 digest.update((root / rel).read_bytes())
cache = 'medina-' + version + '-' + digest.hexdigest()[:10]
sw = f'''// Generado por desarrollo/build.py. Cachea el núcleo y los paquetes de contenido.
const CACHE = {json.dumps(cache)};
const PRECACHE = {json.dumps(precache)};
const scope = self.registration.scope;
const urls = PRECACHE.map(p => new URL(p, scope).href);
const indexURL = new URL('./index.html', scope).href;
self.addEventListener('install', event => {{
 event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(urls)).then(() => self.skipWaiting()));
}});
self.addEventListener('activate', event => {{
 event.waitUntil(caches.keys().then(keys => Promise.all(keys
  .filter(key => key !== CACHE && key.startsWith('medina-')).map(key => caches.delete(key))))
  .then(() => self.clients.claim()));
}});
self.addEventListener('fetch', event => {{
 const request = event.request;
 if (request.method !== 'GET') return;
 const url = new URL(request.url);
 if (url.origin !== self.location.origin) return;
 const scopeURL = new URL(scope);
 if (!url.pathname.startsWith(scopeURL.pathname)) return;
 // La web de promoción tiene sus propios assets versionados; no la cachear aquí.
 if (url.pathname.startsWith(scopeURL.pathname + 'promo/')) return;
 if (request.mode === 'navigate') {{
  if (url.pathname === scopeURL.pathname || url.pathname === scopeURL.pathname + 'index.html') {{
   event.respondWith(caches.match(indexURL).then(hit => hit || fetch(request)));
  }}
  return;
 }}
 event.respondWith(caches.match(request).then(hit => hit || fetch(request).then(response => {{
  if (response && response.ok) {{
   const copy = response.clone();
   caches.open(CACHE).then(cache => cache.put(request, copy));
  }}
  return response;
 }})));
}});
'''
Path('../sw.js').write_text(sw)
print(f'Medina.html {len(standalone)} bytes · index.html {len(index)} bytes · {len(chunks)} chunk(s) · caché {cache}')

# 4) Versión light de depuración: HTML autónomo solo de preguntas y desbloqueos.
# No es el juego 3D, no usa Three.js y no se precachea en sw.js.
subprocess.run(['node_modules/.bin/esbuild', 'lightMain.js', '--bundle', '--minify', '--format=iife', '--outfile=light.js'], check=True)
light_game = Path('light.js').read_text().replace('</script', '<\\/script')
light_page = Path('lightPage.html').read_text()
assert light_page.count('LIGHT_SCRIPT') == 1
light_standalone = light_page.replace('LIGHT_SCRIPT', light_game)
Path('../light.html').write_text(light_standalone)
print(f'light.html {len(light_standalone)} bytes')
