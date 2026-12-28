# GTA Medina Sidonia · Instrucciones para agentes

Este archivo es el protocolo común para cualquier agente (OpenCode, Codex/ChatGPT, Claude…). El objetivo es que dos sesiones no se pisen ni dejen estados contradictorios.

## Antes de editar

1. Lee [INDICE.md](INDICE.md) y [desarrollo/README.md](desarrollo/README.md). El estado vigente es la cabecera de `INDICE.md` y la **última** entrada de su sección 4; las cifras de entradas anteriores son históricas de cada versión.
2. Ejecuta `git status --short` y `git log --oneline -3`. Si hay cambios sin confirmar de otra sesión, no los borres ni los sobrescribas: intégralos o pregunta a Antonio antes de continuar.
3. Sincroniza con `git pull --ff-only origin main` (o `git pull --rebase origin main`) antes de empezar.

## Reglas de trabajo

- Edita las **fuentes** de `desarrollo/`. No edites a mano `Medina.html`, `index.html`, `light.html`, `juego/`, `sw.js` ni `manifest.webmanifest`: se generan con `npm run build`. `Medina.html` es la versión autónoma offline (un solo archivo) e `index.html` es la entrada modular/PWA que carga `juego/main.js`, los chunks de `juego/chunks/` y el service worker; ya no son archivos idénticos. `light.html` es la versión light de depuración (solo preguntas y desbloqueos, sin 3D) y se genera desde `lightPage.html`, `lightMain.js` y `nivelesLight.js`; no la enlaces desde el juego ni desde la web promocional y conserva `noindex`.
- **Preguntas:** la fuente editable es `desarrollo/preguntas.xlsx` (hoja «preguntas»; instrucciones en la hoja «instrucciones»). La columna `nivel` agrupa las filas en bloques (niveles 1–9 con 5 preguntas curadas cada uno y «Sin asignar») y alimenta tanto el nivel 1 del 3D como los 9 paquetes de la versión light: `preparar_preguntas.py` genera `preguntas.js` y `nivelesPreguntas.js` (`PREGUNTAS_POR_NIVEL`), que importan `nivelesDatos.js` y `nivelesLight.js`. No edites a mano `desarrollo/preguntas.js` ni `desarrollo/nivelesPreguntas.js`: se generan con `python3 preparar_preguntas.py`, paso ya incluido en `npm test` y `npm run build`. El libro antiguo `antiguo tridonia/TrivialMedina.xlsx` se conserva intacto.
- No uses `git reset --hard`, `git checkout --`, `git clean` ni descartes archivos modificados o sin seguimiento que no sean tuyos.
- No toques `FOTOS/`, `node_modules/`, `__pycache__/`, `game.js`, `test.js` ni `verify.cjs`; están ignorados o son temporales.
- Cambia de versión en `desarrollo/package.json`, `desarrollo/package-lock.json` y el crédito de `desarrollo/page.html`. Actualiza `README.md`, `desarrollo/README.md` e `INDICE.md` en la misma sesión.
- Si regeneras cartografía (`centro.json`, `edificios.json`, `barrio.json` o `relieve.json`), conserva los IDs locales existentes y actualiza `mapView`, rótulos y pruebas. Sigue el procedimiento de `desarrollo/README.md`.
- Antes de dar por cerrado un cambio ejecuta, desde `desarrollo/`:

  ```bash
  npm test && npm run build && ls -lh ../Medina.html ../index.html ../light.html ../sw.js && find ../juego -type f
  ```

- Añade a `desarrollo/testtail` una comprobación del comportamiento nuevo cuando sea posible y guarda vistas en `desarrollo/referencias/` con lugar y versión.
- **Misiones futuras:** el jugador debe descubrir el destino y la solución preguntando a personajes o hallando pistas en el entorno; no se auto-revelan destinos ni se auto-completan objetivos antes de descubrirlos. Respeta el criterio detallado en `desarrollo/README.md#criterio-obligatorio-para-misiones-futuras-descubrimiento-por-el-jugador`.
- **Mensajes de arranque:** cuando se implemente una novedad interesante (mecánica, zona, monumento, vehículo, interior, expansión, logro o mejora visible), añádela a `START_FEATURES` en `desarrollo/main.js` con una frase breve y clara; si todavía no está disponible, empieza por «Muy pronto…». Actualiza la prueba de pantalla inicial (`testtail`) para que siga comprobando que la frase pertenece a la lista. Así la pantalla de inicio enseña el juego y anima a desbloquear niveles.
- **Mensajes de desbloqueo:** al desbloquear un nivel o una característica nueva (zona, ayuda como el Doctor Thebussem, patín, etc.) debe salir un mensaje visible indicándolo. Los niveles declaran sus novedades en `novedades` (`nivelesDatos.js`) y el diálogo de fin de nivel se titula «¡Nivel N desbloqueado!»; para avisos puntuales de características usa `unlockNotice(texto)` en `main.js` y añade la prueba correspondiente en `testtail`.
- **Rendimiento y carga por paquetes (obligatorio desde la 0.49.0; paquetes desde la 0.50.0):** toda ampliación nueva (interior, barrio, monumento, mobiliario pesado o escena) debe ser un **paquete de contenido** con carga diferida: no se construye ni se importa en el arranque. Registra al inicio solo lo ligero que necesiten la rejilla, `lanes`, el relieve o `surface` (colisiones, pavimento, cotas) y expón una función `ensure…()`/`update()` que cargue el paquete con `registeredPackage`/`loadPackage` de `paquetes.js` (`import()` dinámico) y construya la geometría al acercarse el jugador o en una precarga escalonada tras la pantalla inicial. En `Medina.html` el import dinámico queda incrustado; en `index.html` se sirve como chunk de `juego/chunks/` y el service worker lo precachea. Las pruebas registran el paquete de forma síncrona en `testhead`. Las colisiones de la parte diferida se registran siempre al arrancar (como `colisionMayor.js` y `colisionSantiago.js`) y la construcción visual no debe duplicarlas. Mide con `perf.js` (`measure`/`mark`, `?perf=1`, `window.__medinaPerf`), respeta el presupuesto de `npm test` (`listo` antes de 6,5 s en Node) y añade pruebas que comprueben que lo diferido no existe antes de `ensure` y que el arranque sigue dentro de presupuesto. Evita bucles O(filas × polígonos) en rejillas, reutiliza lotes/instancias y documenta el antes/después en `desarrollo/README.md` e `INDICE.md`. Si una ampliación supera el presupuesto, primero se optimiza o se trocea; no se publica empeorando el arranque sin justificarlo.
- Registra una entrada fechada en la sección 4 de `INDICE.md` con cambios, fuentes, pruebas ejecutadas y comprobación pendiente.

## Publicación

- Antonio autoriza publicar en `antoniojpan/gta-medina`, rama `main`, los cambios terminados y probados de cada encargo. Hazlo al terminar, sin esperar otra petición. Al retomar el proyecto, comprueba primero si queda una entrega pendiente y si ya llegó al remoto para evitar duplicados.
- Haz commits pequeños y con el mensaje de versión (`Versión X.Y.Z: resumen`). No mezcles trabajo ajeno sin confirmarlo.
- Publica con `git push origin main`; GitHub Pages sirve `index.html` en https://antoniojpan.github.io/gta-medina/. Si el push se rechaza, integra primero el remoto con `git pull --rebase origin main` y vuelve a probar; no uses `--force`.
- Si la terminal carece de red o `.git` es de solo lectura, utiliza el conector de GitHub cuando esté disponible. Comprueba la base de `main`, conserva los cambios remotos y publica juntos los archivos de cada entrega, incluidos Medina.html, index.html, juego/, sw.js, manifest.webmanifest, iconos/ y las referencias. Evita publicar versiones parciales.
- Verifica que el commit está en `main` y comprueba la versión en la URL tras el despliegue. Al responder, indica el commit remoto y el estado de Pages. Si algo falla, especifica qué queda pendiente, conserva los cambios y reintenta la publicación al recuperar el acceso.
