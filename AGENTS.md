# GTA Medina Sidonia · Instrucciones para agentes

Este archivo es el protocolo común para cualquier agente (OpenCode, Codex/ChatGPT, Claude…). El objetivo es que dos sesiones no se pisen ni dejen estados contradictorios.

## Antes de editar

1. Lee [INDICE.md](INDICE.md) y [desarrollo/README.md](desarrollo/README.md). El estado vigente es la cabecera de `INDICE.md` y la **última** entrada de su sección 4; las cifras de entradas anteriores son históricas de cada versión.
2. Ejecuta `git status --short` y `git log --oneline -3`. Si hay cambios sin confirmar de otra sesión, no los borres ni los sobrescribas: intégralos o pregunta a Antonio antes de continuar.
3. Sincroniza con `git pull --ff-only origin main` (o `git pull --rebase origin main`) antes de empezar.

## Reglas de trabajo

- Edita las **fuentes** de `desarrollo/`. No edites a mano `Medina.html` ni `index.html`: se generan con `npm run build` y deben quedar idénticos.
- No uses `git reset --hard`, `git checkout --`, `git clean` ni descartes archivos modificados o sin seguimiento que no sean tuyos.
- No toques `FOTOS/`, `node_modules/`, `__pycache__/`, `game.js`, `test.js` ni `verify.cjs`; están ignorados o son temporales.
- Cambia de versión en `desarrollo/package.json`, `desarrollo/package-lock.json` y el crédito de `desarrollo/page.html`. Actualiza `README.md`, `desarrollo/README.md` e `INDICE.md` en la misma sesión.
- Si regeneras cartografía (`centro.json`, `edificios.json`, `barrio.json` o `relieve.json`), conserva los IDs locales existentes y actualiza `mapView`, rótulos y pruebas. Sigue el procedimiento de `desarrollo/README.md`.
- Antes de dar por cerrado un cambio ejecuta, desde `desarrollo/`:

  ```bash
  npm test && npm run build && md5sum ../Medina.html ../index.html
  ```

- Añade a `desarrollo/testtail` una comprobación del comportamiento nuevo cuando sea posible y guarda vistas en `desarrollo/referencias/` con lugar y versión.
- **Misiones futuras:** el jugador debe descubrir el destino y la solución preguntando a personajes o hallando pistas en el entorno; no se auto-revelan destinos ni se auto-completan objetivos antes de descubrirlos. Respeta el criterio detallado en `desarrollo/README.md#criterio-obligatorio-para-misiones-futuras-descubrimiento-por-el-jugador`.
- Registra una entrada fechada en la sección 4 de `INDICE.md` con cambios, fuentes, pruebas ejecutadas y comprobación pendiente.

## Publicación

- Antonio autoriza publicar en `antoniojpan/gta-medina`, rama `main`, los cambios terminados y probados de cada encargo. Hazlo al terminar, sin esperar otra petición. Al retomar el proyecto, comprueba primero si queda una entrega pendiente y si ya llegó al remoto para evitar duplicados.
- Haz commits pequeños y con el mensaje de versión (`Versión X.Y.Z: resumen`). No mezcles trabajo ajeno sin confirmarlo.
- Publica con `git push origin main`; GitHub Pages sirve `index.html` en https://antoniojpan.github.io/gta-medina/. Si el push se rechaza, integra primero el remoto con `git pull --rebase origin main` y vuelve a probar; no uses `--force`.
- Si la terminal carece de red o `.git` es de solo lectura, utiliza el conector de GitHub cuando esté disponible. Comprueba la base de `main`, conserva los cambios remotos y publica juntos los archivos de cada entrega, incluidos los dos HTML idénticos y las referencias. Evita publicar versiones parciales.
- Verifica que el commit está en `main` y comprueba la versión en la URL tras el despliegue. Al responder, indica el commit remoto y el estado de Pages. Si algo falla, especifica qué queda pendiente, conserva los cambios y reintenta la publicación al recuperar el acceso.
