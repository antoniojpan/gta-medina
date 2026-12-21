# GTA Medina Sidonia · Índice para continuar el proyecto

**Estado a 21 de diciembre de 2026 · Versión 0.39.0**

**Santiago el Mayor** · [Plazuela nivelada, muro y bancos](desarrollo/referencias/santiago-torreon-oeste-0.39.0.jpg) · [Portada sur y plazuela oeste, antes y después](desarrollo/referencias/santiago-0.38.0.html) · [Registro local y pasos para continuar](desarrollo/SANTIAGO.md)

**Cerro del Castillo** · [Registro local, referencias y pasos para continuar](desarrollo/CASTILLO.md)

El juego se llama *Medina Sidonia · La ruta de los cinco sellos*. Abre [Medina.html](Medina.html) con un navegador con WebGL 2. Funciona sin conexión. El jugador puede explorar el casco histórico a pie o en coche, recoger cinco sellos en cualquier orden, completar 40 misiones y reunir las 100 respuestas del álbum de Tridonia, vender espárragos y comprar alfajores. Puede activar un paseo guiado.

**Prioridad indicada por Antonio** — Mejorar la correspondencia con las calles reales de Medina Sidonia. Al corregir un cruce, contrasta su trazado, sus salidas y sus desniveles con una fuente identificable. Comprueba después que el jugador puede recorrerlo y que el mapa lo representa igual.

## 1. Por dónde empezar

1. Lee este índice y el [README de desarrollo](desarrollo/README.md). Localiza la zona afectada en [OpenStreetMap](https://www.openstreetmap.org/#map=18/36.4572/-5.9264).
2. Si retomas la versión 0.39.0, lee el [cuaderno de Santiago](desarrollo/SANTIAGO.md) y comprueba la última entrega en GitHub. Pulsa **M**, busca **Plazuela de Santiago** y activa el paseo automático. Sube por la rampa oeste o cruza el chaflán sur hacia la acera del patio; comprueba que el muro norte y los bancos impiden caer a la calle baja. Luego elige **Interior de Santiago** y entra por la Epístola. Contrasta con nuevas medidas el ancho del muro y de los bancos, la posición de los contenedores y el fondo del patio, la posición del coro y las capillas. En el [castillo](desarrollo/CASTILLO.md) sigue pendiente el perfil del lienzo oeste. Si cambias los ejes o las zonas pavimentadas, regenera `calzadas.json` según el README de desarrollo.
3. Usa **M** para buscar calles o tocar un destino en el plano, **G** para el paseo automático, **C** para cambiar de cámara y **R** para volver a la Alameda. Pulsa **J** para ver las misiones y **Acción** o **E** para conversar, recoger espárragos, entrar en un coche o bajar en parado. Se conduce con las flechas o WASD. La luz cambia automáticamente cada ciclo de diez minutos. Al recargar se conservan la posición, la orientación, la cámara y el coche activo; los sellos y el reloj se reinician. La mochila y las operaciones se conservan si el navegador acepta almacenamiento local.
4. Trabaja en las fuentes de `desarrollo/`. La compilación sobrescribe `Medina.html` e `index.html`. Conserva el funcionamiento autónomo del archivo y los créditos de los datos.

### Método para recrear una calle, una plaza o una fachada

1. **Recupera el estado local.** Revisa `git status --short`, la última entrada de la sección 4 y los pendientes de la sección 5. Comprueba los archivos nuevos sin seguimiento y los cambios locales antes de editar. El último commit puede corresponder a una versión anterior.
2. **Identifica el lugar desde dos puntos de vista.** Localiza las calles que confluyen y un elemento fijo reconocible en cada foto. Anota el enlace, la fecha de la imagen si se conoce y desde dónde se mira. Usa OSM para entender las conexiones, Catastro para los contornos y el MDT02 para las cotas. Distingue las correcciones de Antonio, lo visible en fotos y las dimensiones estimadas.
3. **Comprueba la orientación en planta.** En `barrio.json`, cada entrada de `houses` tiene la forma `[p, fac, floors, holes, id]`. La arista `i` une `p[i]` y `p[(i+1)%p.length]`. Compara el centro de esa arista con el centro de la plaza. X aumenta hacia el este y Z hacia el sur. Una fachada situada al este puede mirar al oeste. Comprueba también qué queda a cada lado al mirar desde la calle.
4. **Modela desde un punto fijo.** Para una fachada toma como origen el centro de la puerta o de la arista. En `frame(x,z,a,y)`, `u` recorre la fachada, `v` es la altura y `d` la distancia hacia fuera. Comprueba que un punto con `d` positivo cae en la calle. Usa `height` en la base de cada elemento apoyado en la pendiente. Para sustituir una fachada genérica conservando la huella, sigue el ejemplo de `custom` en `main.js` y `buildVictoria` en `victoria.js`.
5. **Verifica lo que se ve y lo que se puede recorrer.** Contrasta dos vistas del juego con las referencias, incluida la vista inversa desde la puerta. Comprueba el mapa, el acceso a pie y, donde proceda, la maniobra en coche. Al trasladar un objeto, prueba en `desarrollo/testtail` tanto la nueva colisión como el paso que queda libre. La rejilla peatonal y la detección de obstáculos de los coches son independientes.
6. **Deja constancia de lo comprobado.** Sigue la sección 4 para probar y compilar. Guarda las vistas útiles del juego en `desarrollo/referencias/` con lugar y versión. Anota las fuentes, los archivos y aristas afectados, las estimaciones pendientes y cómo repetir la visita. Las pruebas de Node sustituyen el renderizador. Las vistas históricas de Mesa/EGL se hicieron con herramientas temporales externas al repositorio. Para repetir la revisión visual con los archivos del proyecto, abre `Medina.html` en un navegador con WebGL 2.

**Ejemplo de control de orientación.** Busca «Iglesia de la Victoria» con **M** y activa **Paseo automático**. Acércate a la puerta y mira hacia la plaza. La [vista desde la iglesia](desarrollo/referencias/plaza-cruz-0.19.4.jpg) muestra la escalinata a la derecha, en el lado este (194, arista 11). El lado norte (187, arista 0) queda despejado.

## 2. Qué archivo tocar

| Si necesitas cambiar… | Abre… | Busca… |
|---|---|---|
| La zona importada o las etiquetas de OpenStreetMap | [importar_osm.py](desarrollo/importar_osm.py) | `extract`, proyección local y recorte |
| El trazado de una vía o su identificador | [centro.json](desarrollo/centro.json) | `ways`, nombre de calle, ID OSM y puntos `p`. Una nueva importación reemplaza este archivo |
| El recorte de edificios, sus patios y sus plantas | [importar_catastro.py](desarrollo/importar_catastro.py) y [edificios.json](desarrollo/edificios.json) | `local_plane`, `extract` y `parts`. La importación reemplaza el JSON |
| Anchuras, plazas, manzanas o límites | [barrio.py](desarrollo/barrio.py) | `widths`, `overrides`, `spaces`, `walk`, `align`, `shifts`, `reserved`, `pieces`, `bounds` |
| El resultado geométrico que consume el juego | [barrio.json](desarrollo/barrio.json) | `roads`, `paving`, `houses`, `plazas`, `monuments`, `walls`, `parks`, `trees`. Se regenera con Python |
| Las calzadas, las aceras y las rigolas | [calzadas.py](desarrollo/calzadas.py), [calzadas.js](desarrollo/calzadas.js) y [anillos.js](desarrollo/anillos.js) | `profile`, `special`, `buildStreets`, `kerbRise`. Sigue [el procedimiento de regeneración](desarrollo/README.md#calzadas-y-aceras). |
| El recorte de terreno | [importar_relieve.py](desarrollo/importar_relieve.py) y [relieve.json](desarrollo/relieve.json) | `extract`, `fit_streets`, malla y cota de referencia |
| Relieve, modelos, colisiones y cámara | [main.js](desarrollo/main.js) | `height`, `footHeight`, `groundMesh`, `streetMeshes`, `poly`, `block`, `free`, `solidGrid`, `frameLoop`. Los monumentos tienen bloques propios |
| Cerro del Castillo | [castillo.js](desarrollo/castillo.js), [fabricaCastillo.js](desarrollo/fabricaCastillo.js) y [cuaderno](desarrollo/CASTILLO.md) | `gradeCastle`, `fortifications`, `water`, `walkways`, `castleViews` y `stonework`. |
| Puerta de Belén y subida de Cilla | [belen.js](desarrollo/belen.js) y [main.js](desarrollo/main.js) | `belenPoint`, `buildBelen`, `belenPaving`, `gradeVictoria`, `walls[0][2]` y el tercer sello. |
| Santiago y su plazuela | [santiago.js](desarrollo/santiago.js), [fachadas](desarrollo/fachadasSantiago.js), [plazuela](desarrollo/plazuelaSantiago.js), [rasante](desarrollo/rasanteSantiago.js) y [main.js](desarrollo/main.js) | `santiagoRing`, `santiagoDestination`, `patioVisit`, `santiagoSquare`, `santiagoTower`, `santiagoParking`, `terrace`, `terraceFloor`, `gradeSantiago`, `terraceMeshes`, `square` y `frontage` |
| Interior y visitas de Santiago | [Cuaderno](desarrollo/SANTIAGO.md), [planta](desarrollo/plantaSantiago.js), [naves](desarrollo/interiorSantiago.js), [taller](desarrollo/tallerSantiago.js), [retablos](desarrollo/retablosSantiago.js) y [pintura](desarrollo/pinturaSantiago.js) | `santiagoVisits`, `santiagoFloor`, `excavateSantiago`, `interiorSantiago` y `santiago.update`. |
| Arco de la Pastora | [arco_pastora.py](desarrollo/arco_pastora.py), [pastora.js](desarrollo/pastora.js) y [main.js](desarrollo/main.js) | `buildPastora`, `arcoPastoraDestination`, `onArco`, `arcoMap`. Vías OSM 1049395484, 1320132838 y 188035973. |
| El Show, Fuente Salada y Álamos | [pastora.js](desarrollo/pastora.js), [alamo.js](desarrollo/alamo.js), [main.js](desarrollo/main.js) | `showDestination`, `fuenteDestination`, `saladaView`, `showFront`, `showPavement`, `saladaFloor`, `buildSalada`, `gradeAlamo`, `alamoFront`, `buildAlamo`. Vías 188035976 y 228365425. |
| Pabellón Barucio Caropo y ruta mínima | [ruta_pabellon.py](desarrollo/ruta_pabellon.py), [importar_osm.py](desarrollo/importar_osm.py), [importar_catastro.py](desarrollo/importar_catastro.py), [barrio.py](desarrollo/barrio.py), [importar_relieve.py](desarrollo/importar_relieve.py) y [main.js](desarrollo/main.js) | `ROUTE`, `PAVILION`, `ROUTE_WAY_IDS`, `corridor`, `pabellonDestination`. Buscar «Pabellón» con M. |
| Plaza y portada de la Iglesia Mayor | [plazaMayor.js](desarrollo/plazaMayor.js), [mayor.js](desarrollo/mayor.js) y [main.js](desarrollo/main.js) | `plazaPoint`, `buildSquare`, `tower`, `mayorFloor`, `mayorView` y `mayorMap`. Buscar «Portada» con M. |
| Subida a la Iglesia Mayor | [mayor.js](desarrollo/mayor.js) y [main.js](desarrollo/main.js) | `buildMayor`, `garden`, `atrio`, `subida` y `belenView`. |
| Vecino en patinete | [patinete.js](desarrollo/patinete.js) | `rostro`, `circuito`, `buildScooter` y `scooter.update`. |
| Alameda y Ayuntamiento | [alameda.js](desarrollo/alameda.js) y [main.js](desarrollo/main.js) | `plazaStone`, `townHall`, `promenade`, `frontage`. Revisa `plazaFronts` y los accesos `gaps` al cambiar la cartografía |
| Atahona entre Sidón y San Juan | [atahona.js](desarrollo/atahona.js), [main.js](desarrollo/main.js), [callejero.js](desarrollo/callejero.js) | `exchange`, `houses`, `umbrellas`, `underUmbrellas`. El comando `python3 desarrollo/situar_fotos.py` comprueba los GPS de FOTOS. |
| Calle Musulmanes hasta Calle Alcalá | [musulmanes.js](desarrollo/musulmanes.js), [main.js](desarrollo/main.js) y [callejero.js](desarrollo/callejero.js) | `musulmanesFront`, `musulmanesPaving`, `buildMusulmanes`, `musulmanesDestination`. Plataforma única, fachadas, rótulo y ampliación sur. |
| Arrieros y subida hacia las Caballerizas | [arrieros.js](desarrollo/arrieros.js), [main.js](desarrollo/main.js) y [sanjuan.js](desarrollo/sanjuan.js) | `stepPoint`, `flights`, `stairSurface`, `lowerGround`, `customFront` y `tiledSurface`. Buscar «Caballerizas» con M. |
| Calzada y aceras de San Juan | [sanjuan.js](desarrollo/sanjuan.js) y [main.js](desarrollo/main.js) | `sanJuanRings`, `buildSanJuan`, `kerb`, `wall`, `blue`. Las dos texturas del monasterio se generan aquí. |
| Plaza de Abastos y entrada de San Juan | [mercado.js](desarrollo/mercado.js) y [main.js](desarrollo/main.js) | `marketPoint`, `marketFloor`, `buildMarket`, `marketMap`, `marketDestination` y edificio 21 |
| Monasterio de San Cristóbal y Santa Rita | [monjas.js](desarrollo/monjas.js) y [main.js](desarrollo/main.js) | `monasteryRing`, `monasteryPoint`, `buildMonastery`, `monasteryDestination`, `onMonastery`, `monasteryMap` y `arrivalViews` |
| Iglesia de la Victoria y Plaza de la Cruz | [victoria.js](desarrollo/victoria.js) y [main.js](desarrollo/main.js) | `victoriaPoint`, `buildVictoria`, `cruzFronts`, `victoriaDestination`, `victoriaMap` y `onVictoria`. |
| Álbum, colecciones y preguntas de reserva | [TRIDONIA.md](desarrollo/TRIDONIA.md), [tridonia.js](desarrollo/tridonia.js), [preguntas.js](desarrollo/preguntas.js) | `series`, `order`, `page`, `episodes`, `score`. Revisa la reserva cuando se mejore un escenario. |
| Historias que nacen de preguntas | [historias.js](desarrollo/historias.js), [misiones.js](desarrollo/misiones.js) y [main.js](desarrollo/main.js) | `stories`, `questions`, `ask`, `inspect`, `advance`, `investigations`. Mantén los identificadores y el orden de las pistas para conservar el progreso. |
| Diálogos, misiones, monedero y guardado | [misiones.js](desarrollo/misiones.js), [main.js](desarrollo/main.js) y [page.html](desarrollo/page.html) | `MISSIONS`, `missionStore`, `updateMissions`, `inventory`, `savePose`, `restorePose`, `createJournal`, `action`, `nearby`, `harvest`, `travel`, `waiting`. El cuaderno se abre con J. |
| Escaparates, esparragueras y personajes de los recados | [recados3d.js](desarrollo/recados3d.js) y [misiones.js](desarrollo/misiones.js) | `shopFronts`, `buildErrands`, `patches`, `traders`. Al desplazar un local revisa también la posición de llegada y la orientación. |
| Plaza del Punto y estación Moeve | [punto.js](desarrollo/punto.js) | `puntoRoads`, `gradePunto`, `puntoPaving`, `buildPunto`, `puntoParking` y `puntoMap` |
| Coches, conducción y aparcamiento | [coches.js](desarrollo/coches.js) y [main.js](desarrollo/main.js) | `parking`, `vehicle`, `traffic`, `pavedArea`, `collision`, `drive`, `action`, `enterCar`, `leaveCar`, `refreshGrid` y `driveCamera` |
| Cielo, luces y sombras | [luz.js](desarrollo/luz.js) y [main.js](desarrollo/main.js) | `stages`, `daySeconds`, `nightSeconds`, `skyDome`, `bake`, `illuminate`, `lanternGlow` y `lightingRig.advance` |
| Búsqueda, perfil, puntero y flechas | [callejero.js](desarrollo/callejero.js) | `directory`, `searchBox`, `mapPoint`, `profile`, `createGuide`, `createPin` |
| Misión, recorrido y nombres de calles | [main.js](desarrollo/main.js) | `spawn`, `goals`, `plan`, `move`, `collect`, `streetName`, `labels`, `drawMap` |
| Interfaz, controles táctiles o créditos | [page.html](desarrollo/page.html) | Plantilla HTML y estilos. Conserva los marcadores `LICENSE_TEXT` y `GAME_SCRIPT` |
| Dependencias o compilación | [package.json](desarrollo/package.json) y [build.py](desarrollo/build.py) | Three.js 0.180.0 y esbuild 0.25.12 |
| Pruebas automáticas | [test.sh](desarrollo/test.sh), [testhead](desarrollo/testhead) y [testtail](desarrollo/testtail) | Montaje de la prueba, navegador simulado y comprobaciones, respectivamente |

## 3. Cómo encajan el plano y el juego

La versión 0.1 usaba calles dibujadas a mano. La 0.2 parte de un extracto de OpenStreetMap. El archivo XML original es externo y solo hace falta para repetir la importación. La 0.3 sustituye la subdivisión artificial de manzanas por partes de edificios del Catastro. La 0.7 incorpora el MDT02 del IGN. Los extractos locales son `centro.json`, `edificios.json` y `relieve.json`.

- **Edificios.** La Dirección General del Catastro aporta los contornos y el número de plantas por parte de edificio (INSPIRE BU 11023, agosto de 2026). La escena estima 3,25 m por planta y 35 cm de remate. Las fachadas son recreaciones. Los colores del mapa distinguen las plantas. Consulta las [fuentes y condiciones de uso](desarrollo/README.md#créditos).

- **Coordenadas.** El origen es el centroide de la Alameda, vía OSM `186301296`. En `centro.json`, `origin` guarda primero longitud y después latitud, aproximadamente `[-5.92781642, 36.45658441]`. Las parejas del juego son `[X,Z]` en metros. X crece al este, Z al sur e Y hacia arriba.
- **Alcance.** El plano jugable abarca X de −236 a 335 y Z de −302 a 322. La extensión noroeste se limita al barrio de Santiago. Se conserva la superficie conectada con la Alameda. Si falta una calle periférica, comprueba el recorte y si su conexión queda fuera del escenario.
- **Anchuras.** Se usa primero `width` de OSM, después `overrides` por identificador y finalmente `widths` por tipo. El generador ensancha el espacio junto al mercado de San Juan, recorta el pavimento contra los edificios y reserva 1,08 m a cada lado del eje para mantener el paso. Al ensanchar una calle, comprueba que no se abra un atajo a través de una manzana.
- **Suelo y movimiento.** `paving` contiene el contorno transitable y sus huecos. En JavaScript se importa como `streets`. Alimenta el pavimento, el mapa y la cuadrícula de paso de 0,5 m. Los edificios y otros obstáculos añaden colisiones. El planificador penaliza las pendientes fuertes y caminar junto a los bordes.
- **Elementos manuales.** Los modelos de los monumentos, los sellos, los rótulos del mapa y parte de la plaza de España tienen coordenadas explícitas. Si cambia el origen, revisa todas estas posiciones. Si amplías el escenario, revisa también `pavementMask`, `terrain` y la escala de `drawMap`.

### Discrepancias entre fuentes

En la 0.3 se ajustaron los ejes de San Francisco de Paula, Hércules, Bohórquez, Consolación y otras calles al hueco entre edificios. El tramo final sin salida de **Fermín Salvochea** se acortó unos 18 m porque el eje de OSM penetraba en un volumen de una planta. Es una interpretación pendiente de contraste sobre el terreno. El trazado OSM original se conserva en `centro.json`. Si se renuevan los datos, revisa `alignments`, `shifts` y `align` en `barrio.py` antes de reutilizar estos ajustes.

### Referencias para comprobar la orientación

| Lugar | ID OSM de referencia | Sello [X, Z] |
|---|---|---|
| Ayuntamiento | `186301300` | [18, 46] |
| La Alameda | `186301296` | [−7, −23] |
| Arco de Belén | `1047701573` | [130, −81.5] |
| Santa María | `186300262` | [161, −148] |
| Castillo | `186301308` | [271, 78] |

El jugador empieza en [2, 4]. Los sellos están en puntos accesibles. Para localizar el edificio usa su geometría OSM. Mantén abierto el pasadizo bajo el Ayuntamiento hacia la plaza de la Libertad (`289203475`) y el paso por el Arco de Belén en calle Cilla (`334246699`). El castillo queda al **sureste** de la Alameda y su sendero es `1320132830`.

## 4. Cómo reproducir y comprobar una versión

Ejecuta estos comandos desde la raíz con Node.js, npm, Bash y Python 3. Instala las dependencias la primera vez. Si solo cambias la interfaz o el código del juego, basta con probar y compilar.

```bash
cd desarrollo
npm install
npm test && npm run build
```

Para cambios cartográficos se necesita además Shapely 2.1. Desde `desarrollo/`, ejecuta `python3 barrio.py` antes de las pruebas. **Solo si vas a renovar los datos OSM**, ejecuta primero `python3 importar_osm.py /ruta/map.osm`. Para renovar los edificios ejecuta `python3 importar_catastro.py /ruta/A.ES.SDGC.BU.11023.zip` después de importar OSM y antes de generar el barrio. El [README](desarrollo/README.md) indica los límites de exportación y el enlace municipal. Compara los identificadores y el origen antes de sustituir la versión jugable.

Para renovar el relieve tras cambiar el origen, el trazado o las anchuras, sigue el [procedimiento de importación](desarrollo/README.md#mantenimiento) después de regenerar el barrio.

La compilación produce dos archivos idénticos en la raíz, `Medina.html` e `index.html`. Los archivos `game.js`, `test.js` y `verify.cjs` son intermediarios generados. El protocolo de coordinación entre agentes está en [AGENTS.md](AGENTS.md).

Las cifras y recuentos de las entradas siguientes corresponden a la versión de cada una; el estado vigente es la cabecera de este índice y la última entrada de esta sección.

### Verificación de la versión 0.3 · 16 de diciembre de 2026

La importación del Catastro, la generación del barrio, las pruebas automáticas y la compilación se ejecutaron con la versión 0.3.

- El extracto incluye **382 edificios**. Dos conservan modelos propios, el Ayuntamiento y Santa María. Los otros **380 edificios** generan 862 volúmenes del Catastro. Las Caballerizas y los depósitos añaden dos volúmenes de OSM.
- Se comprobó el área de las **864 cubiertas** generadas con sus 94 anillos interiores. La prueba compara el área de los triángulos del techo con la del polígono menos sus huecos.
- Se comprobaron **75 tramos y 23 991 muestras** de los ejes, excluida la franja exterior de 0,5 m. La misión se completó a 13, 20, 30, 60 y 120 fotogramas por segundo simulados.
- Se revisaron vistas con renderizado por software. La comprobación de materiales, luces y rendimiento en WebGL 2 sigue pendiente.

### Mejora visual 0.4 · 16 de diciembre de 2026

Revisión estética inspirada en una captura de Google Street View de **Calle Atahona** (panorama `CVE9TmeHyQoCShT79_JCig`, a la altura de los números 5 y 12; la captura es solo referencia local, no se guarda en el repositorio por derechos de autor). Cambios en `main.js` y `page.html`:

- **Fachadas encaladas**: paleta de blancos, textura procedural de yeso y zócalo gris claro; se eliminan los tonos beige y los marcos marrones.
- **Huecos y carpintería**: marcos blancos más finos, persianas enrollables con listones, ventanas con cristal y cruz blanca, rejas de hierro negro más finas en planta baja y en algunas puertas, puertas de madera oscura con paneles, tiradores y número de portal pintado.
- **Balcones y aleros**: balcones de losa blanca con barandilla negra y macetas ocasionales; cornisa blanca y alero de teja árabe con remates.
- **Detalles de calle**: faroles de pared, canalones y cables finos mediante `LineSegments`, tuberías y macetas en planta baja.
- **Suelo y luz**: pavimento de losas claras cálidas, cielo azul más limpio, menor niebla y luz ambiental más blanca para que las paredes encaladas no salgan grises.
- Se comprobaron capturas en navegador de Calle Atahona (primera persona) y de la Alameda/Plaza de España (tercera persona), además de `npm test && npm run build` (pruebas superadas). Queda pendiente revisar el rendimiento en móvil real y ampliar las referencias de Street View a otras calles.

### Cruce de San Juan con Atahona · 16 de diciembre de 2026 · versión 0.5.0

Contrastado con Street View en el propio cruce (panorámicas `qHjVXIFY3NUqzY4MXUgPUQ` en Atahona y `czEvF20lWmmo1rKg9IUXQw` en San Juan; capturas solo de referencia local) y con el callejero de Google Maps. El cruce real es una T: San Juan baja desde el norte, Atahona sale hacia el este y la esquina noreste tiene el rótulo **ATAHONA**; la calle se ensancha en una placita empedrada con árboles podados, bancos y farol. Cambios en `main.js`, `page.html` y `testtail`:

- **Pavimento propio del cruce**: losas de adoquín gris azulado con bandas de piedra clara, recortadas a la superficie transitable real, desde la placita por San Juan y el inicio de Atahona; tapas de registro metálicas.
- **Mobiliario de la placita**: tres árboles de copa redonda podada, tres bancos de madera con hierro, dos faroles, papelera y cableado aéreo cruzando la plaza.
- **Rótulo ATAHONA** de letras oscuras sobre la fachada norte del inicio de Atahona y zócalo gris oscuro en el edificio del lado sur (id catastral 158), como en la referencia.
- **Comprobación de paso**: nueva aserción en `testtail` que verifica que el cruce y el arranque de Atahona son transitables y que el nombre de calle se resuelve bien. `npm test && npm run build` superado y capturas en navegador desde San Juan (norte y sur) y Atahona (este y oeste). Queda pendiente el contraste sobre el terreno y el rendimiento en móvil real.

### Coordenadas visibles · 17 de diciembre de 2026 · versión 0.5.1

- El HUD muestra bajo la distancia la posición actual del jugador con **X, Y, Z** en metros del plano del juego, con un decimal: `X 2,0 · Y 0,0 · Z 4,0` (X al este, Y altura del suelo, Z al sur). Se actualiza con el HUD cada 100 ms y usa coma decimal.
- Cambios en `desarrollo/page.html` (capa `#coords` y estilos, también en móvil) y `desarrollo/main.js` (`hud`). Verificado con `npm test && npm run build` y captura en navegador.

### La Alameda: plaza peatonal y anillo rodado · 17 de diciembre de 2026 · versión 0.6.0

Contrastado con satélite de Google Maps y Street View en el lado oeste de la Alameda (panorámica `Z2Puj9c9PcHcY8mh5SciMQ`): la Alameda es una plataforma peatonal elevada, separada del anillo de tráfico rodado por un murete blanco con bancos de forja, con escalones y pasamanos en los accesos laterales, árboles podados en alcorques y coches aparcados alrededor. En el juego toda la zona compartía el mismo pavimento peatonal y los bancos estaban dentro. Cambios en `main.js`:

- **Anillo de circulación**: superficie de asfalto oscuro alrededor de la isla de La Alameda (`alamedaRoadRings`), recortada a la superficie transitable real entre la plaza y las fachadas.
- **Plaza peatonal**: pavimento propio de losas claras de piedra (`alamedaPlazaTex`) dentro del polígono de La Alameda.
- **Separación**: murete perimetral blanco con remate gris, bancos de forja adosados mirando al interior de la plaza y huecos de acceso amplios en los lados oeste, este, norte (junto al acceso peatonal de San Juan) y sur (dirección al Ayuntamiento); escalones y pasamanos metálicos en los accesos laterales.
- **Arbolado y coches**: alcorques cuadrados en los árboles de las dos filas; se retiran los bancos de madera interiores; siete coches aparcados en el anillo exterior (sin bloquear los ejes de calle que comprueban las pruebas).
- **Pruebas**: `npm test && npm run build` superado; capturas en navegador desde la plaza, desde el anillo oeste mirando al interior y desde el norte. Queda pendiente el contraste sobre el terreno y el rendimiento en móvil real.

### Calzada hasta el cañón del Ayuntamiento y detrás · 17 de diciembre de 2026 · versión 0.6.1

- La calzada asfaltada de La Alameda se prolonga por la plaza de España hasta el **pasadizo del Ayuntamiento** (way `289203475`, 3,7 m de ancho), cruza bajo los arcos y continúa por **Plaza de la Libertad** (`289203476`) y el bucle trasero (`1047714849`), además de **Calle Maripérez** (`228483554`) por detrás del edificio consistorial.
- Se regeneró la máscara `alamedaRoadRings` uniendo el anillo de la Alameda con el buffers de esas vías recortado a la superficie transitable: un único polígono con el hueco de la isla de La Alameda. `npm test && npm run build` superado y capturas en navegador desde la plaza de España, dentro del pasadizo y en Plaza de la Libertad. Queda pendiente el contraste sobre el terreno y el rendimiento en móvil real.

### Relieve del IGN · 17 de diciembre de 2026 · versión 0.7.0

- La [hoja 1069-II del IGN](https://centrodedescargas.cnig.es/CentroDescargas/detalleArchivo?sec=11275646) de 2020 cubre todo el escenario. El [recorte](desarrollo/README.md#relieve) usa el plano del Catastro, con Y = 0 en la Alameda y una altitud de referencia de 259,18 m. Los sellos del Arco de Belén, Santa María y el castillo quedan a unos 283,3, 297,0 y 330,4 m de altitud, respectivamente.
- El pavimento y el movimiento comparten los triángulos del terreno. El personaje apoya los pies en los peldaños y la cámara sigue el perfil continuo. La distancia de ruta incluye el desnivel. Se ajustaron los cimientos, las portadas, el mobiliario y el hueco del pasadizo del Ayuntamiento.
- Se ejecutaron `npm test` y `npm run build`. Se verificaron 131.072 triángulos, 354 peldaños, 864 cubiertas y 23.991 muestras de 75 tramos. Los rayos de prueba comprobaron 2,4 m libres sobre el eje del pasadizo y bajo el Arco de Belén. El paseo recogió los cinco sellos a 13, 20, 30, 60 y 120 fotogramas por segundo simulados.
- Se inspeccionaron vistas de la geometría por software, entre ellas la Alameda, el pasadizo, Atahona, Altamirano, el Arco de Belén, Santa María y el castillo. Quedan pendientes la revisión de esta versión en WebGL 2, el móvil y el contraste sobre el terreno.

### Callejero interactivo · 17 de diciembre de 2026 · versión 0.8.0

- **M** abre el buscador de 59 destinos, con los 50 nombres distintos de las vías de `barrio.json`, plazas, accesos y sellos. Se mantienen los datos de OSM, Catastro e IGN de la versión anterior. La selección por toque y la búsqueda se describen en el [README de desarrollo](desarrollo/README.md#callejero-interactivo).
- En `main.js`, `waypoint` identifica el destino libre, `goal` conserva el siguiente sello y `destination()` da prioridad al primero. La llegada se comprueba por distancia y proximidad en la red transitable. Si cambia el plano, mantén sincronizadas las coordenadas de dibujo y de toque mediante `mapView`.
- El perfil usa la misma ruta y las cotas del planificador. Las flechas opcionales se ajustan al relieve y a los peldaños. La marca roja indica el punto elegido. El planificador conserva las colisiones y recalcula el itinerario si se cambia de destino.
- `npm test` y `npm run build` superados. Se simularon los 59 trayectos desde la Alameda, la selección en un mapa con márgenes, el rechazo de un punto en el interior de Santa María, el desvío con sellos y la misión completa a cinco frecuencias. Se revisaron por software las flechas en ambas cámaras y los dibujos del mapa y del perfil. Queda por comprobar la interacción en WebGL 2 y móvil.

### La Alameda y el Ayuntamiento · 17 de diciembre de 2026 · versión 0.9.0

- [Comparativa desde dos posiciones](desarrollo/referencias/alameda-0.8-0.9.jpg). La columna izquierda corresponde a la 0.8 y la derecha a la 0.9. Las imágenes se generaron por software con la geometría y las texturas del juego, sin las sombras WebGL ni el HUD.
- El Ayuntamiento incorpora un pórtico de cinco arcos con profundidad, balconada corrida, ventanas, frontones, reloj y remate. El arco occidental conserva el paso a la plaza de la Libertad.
- La isla tiene losas claras, 19 árboles de copa podada, 24 tramos de banco con respaldo de forja, cuatro pilares, dos farolas de cuatro brazos y una fuente. El callejero y el minimapa dibujan las copas del modelo. El anillo tiene adoquines y pasos de peatones. Se han personalizado 12 frentes de fachada y despejado el lateral oeste de coches.
- [Referencias visuales y criterios de colocación](desarrollo/README.md#la-alameda). Las panorámicas de noviembre de 2024 sirven de referencia para modelar. Los rótulos, tamaños y posiciones son aproximados.
- Se ejecutaron `npm test` y `npm run build` y se comprobó que ambos HTML son idénticos. Las pruebas verifican los cuatro accesos de la Alameda, el pasadizo, 23 991 puntos de 75 tramos, 59 destinos y la misión a cinco frecuencias. Se revisaron seis vistas por software. Queda por comprobar en WebGL 2 el aspecto de las sombras, la transparencia de la forja y el rendimiento en móvil.

### Día, atardecer y noche · 17 de diciembre de 2026 · versión 0.10.0

- Esta versión usaba la tecla **L** y un botón bajo el minimapa. La versión 0.17.0 sustituyó ambos controles por el ciclo automático.
- [Comparativa desde dos posiciones de la Alameda](desarrollo/referencias/luz-0.10.jpg). De izquierda a derecha se ven el día, el atardecer y la noche. La segunda fila muestra la plaza desde la fuente, sin el sello de la Alameda. El cielo, la dirección del sol, la luna, las ventanas encendidas y la iluminación monumental son decisiones artísticas. No se han importado datos nuevos.
- [Implementación de la iluminación](desarrollo/README.md#iluminación). Revisa las luces del Ayuntamiento, el Arco de Belén y Santa María si cambian sus coordenadas. Comprueba los puntos de inserción de los shaders al actualizar Three.js.
- Se superaron `npm test` y `npm run build`. Los dos HTML son idénticos. Las pruebas incluyen cambios de luz durante los 59 recorridos, teclado y botón, conservación de sellos y comprobaciones del mapa de luz.
- Se probaron las escenas 3D de la Alameda, Atahona, el Arco de Belén y Santa María con el renderizador de Three.js sobre OpenGL ES por software (Mesa/EGL), con texturas de lienzo aproximadas y sin la interfaz HTML. Las vistas de referencia se generaron en ese entorno. Queda por probar el botón, la calidad de las sombras y el rendimiento en navegador y móvil.

### Coches conducibles · 17 de diciembre de 2026 · versión 0.11.0

- **Acción** o **E** permite ir al coche, subir y bajar en parado. Se puede conducir cualquiera de los cinco vehículos, aparcar y entrar en otro. Los controles incluyen pedales táctiles, marcha atrás, freno, velocímetro y dos cámaras. [Vista al atardecer](desarrollo/referencias/conduccion-0.11.jpg).
- [Conducción y colisiones](desarrollo/README.md#conducción). Se reutilizan las vías y el relieve del proyecto sin datos nuevos. Se mantiene la ruta peatonal del plano. El paseo automático solo funciona a pie.
- `npm test` y `npm run build` superados. Ambos HTML son idénticos. Las pruebas cubren los cinco coches, entrada manual y automática, frenada, marcha atrás, giro, colisiones, aparcamiento y reinicio, además de los 59 destinos y la misión a pie.
- Se revisaron las dos cámaras, la salida del coche y el alumbrado con Three.js y Mesa/EGL por software. La vista de referencia no incluye la interfaz HTML. Queda probar en móvil los pedales y el giro simultáneo, y revisar la cámara al maniobrar junto a toldos y en pasos cubiertos.

### Plaza de Abastos y sentido de los coches · 17 de diciembre de 2026 · versión 0.12.0

- Abre **M**, escribe **Abastos** o **mercado municipal** y elige **Paseo automático**. El recorrido entra desde San Juan. El patio es peatonal y se puede visitar sin alterar la ruta de los cinco sellos.
- [Vista de la fachada](desarrollo/referencias/san-juan-0.12.jpg) y [vista del patio](desarrollo/referencias/abastos-0.12.jpg) obtenidas con Three.js y Mesa/EGL por software. El juego incluye el acceso acristalado, las galerías con arcos, quince puestos, veladores, peatones y alumbrado. El interior es una interpretación de las fotografías. Queda por contrastar la distribución exacta de los puestos y las alturas.
- La referencia de la fachada es [Street View en San Juan](https://www.google.com/maps/@?api=1&map_action=pano&pano=7TgDP60lIg_mjwBL5w-PhQ&heading=282&pitch=6&fov=90). Para las galerías se consultaron [Guía de Cádiz](https://www.guiadecadiz.com/turismo-cultural-detalle/mercado-abastos) y [la fotografía del patio de Portal de Cádiz](https://www.portaldecadiz.com/provinciacadiz/116617-descubre-el-nuevo-mercado-gastronomico-de-medina-sidonia-en-la-historica-plaza-de-abastos). El juego genera la geometría y las texturas localmente.
- Se invirtió el sentido de los cinco coches de la Alameda. Los tres del lado este apuntan al norte y los dos de la cabecera hacia el oeste. El blanco queda paralelo a los otros dos para que pueda arrancar sin rozar la fachada.
- `npm test` comprueba la entrada libre, las colisiones del mobiliario, el paso de los peatones, los 60 destinos y la orientación y conducción de los cinco coches. Las pruebas visuales por software no cubren la interfaz táctil ni el rendimiento de un móvil real.

### Maniobras en la Alameda · 17 de diciembre de 2026 · versión 0.12.1

- Se redujeron un 10 % el largo y el ancho de los coches. Se ajustaron los ejes, las ruedas y la posición de los faros. Los coches conservan su orientación. Se acercaron los dos veladores del Bar Cádiz al centro del toldo para despejar el giro junto a Varos.
- El margen peatonal producía bloqueos en el murete oeste, por ejemplo en X = −20,75 y Z = −13,29. En `fits` se comprueban los límites del mapa, la calzada, los contornos reales, los demás coches y los peatones. La rejilla peatonal sigue controlando el paseo, la salida del vehículo y la ruta dibujada.
- La dirección se centra con más rapidez y se modera la velocidad en curvas cerradas. Ante un roce, `drive` prueba giros cortos con la misma comprobación geométrica. Un choque de frente detiene el vehículo. El indicador sugiere retroceder o avanzar.
- `npm test` reproduce la salida del coche blanco junto al rojo y 40 vueltas con pulsaciones simuladas, cinco coches, cuatro consignas de velocidad y dos frecuencias de actualización. Se revisó la vista exterior de día y de noche mediante Mesa/EGL. Queda probar el tacto de los controles en un móvil real.

### Barreras invisibles al conducir · 17 de diciembre de 2026 · versión 0.12.2

- Se reprodujeron paradas en la entrada de San Juan y en la explanada del Ayuntamiento. El coche podía estar sobre el pavimento visible y quedar fuera de la franja calculada a partir del eje de la calle. `traffic` comprueba ahora las mismas capas de pavimento que se dibujan. `collision` sustituye a `fits` e identifica el obstáculo en el indicador de conducción.
- La versión 0.12.2 permitía conducir por San Juan. La 0.19.3 corrige esa decisión por indicación de Antonio. El paseo elevado, el mercado y las escaleras se mantienen para peatones. El viandante de San Juan camina junto a la fachada este. Estas reglas solo se aplican al juego.
- [barrio.py](desarrollo/barrio.py) completa la franja de Basurto junto a la fachada norte. Se regeneró [barrio.json](desarrollo/barrio.json) y solo cambió `paving`. Las vías que alimentan el relieve se conservaron.
- Las pruebas incluyen las salidas desde la Alameda, el ensanche de San Juan, el Ayuntamiento, Basurto, 40 vueltas y 700 secuencias de dirección sin ruta prefijada. En las 682 paradas del ensayo se pudo retroceder al menos medio metro en un segundo. Se revisó la escena con Mesa/EGL. Las maniobras simuladas no reproducen todas las combinaciones de entrada y movimiento de peatones.

### Iglesia de la Victoria y Plaza de la Cruz · 17 de diciembre de 2026 · versión 0.13.0

- [La iglesia al atardecer](desarrollo/referencias/victoria-0.13.jpg), [la plazoleta desde la puerta](desarrollo/referencias/plaza-cruz-0.13.jpg) y [la iluminación nocturna](desarrollo/referencias/victoria-noche-0.13.jpg) son vistas del juego. En **M** busca **Iglesia de la Victoria** o toca la cruz del plano y elige **Paseo automático**.
- El edificio 172 conserva la huella y las colisiones de Catastro. Se han modelado las naves, la portada, la torre girada con campanas, el retablo cerámico y el chapitel. El interior queda cerrado. Frente a la iglesia se han añadido pavimento, seis naranjos, bolardos, un busto y dos fachadas singulares.
- Referencias exteriores de [Turismo de Medina Sidonia](https://turismomedinasidonia.es/arte-y-cultura/patrimonio-eclesiastico/iglesia-victoria), [Guía de Cádiz](https://www.guiadecadiz.com/es/turismo-cultural-detalle/iglesia-victoria-medina) y Street View de mayo de 2014 [junto a la portada](https://www.google.com/maps/@?api=1&map_action=pano&pano=iAMOvnzlGtzVMk6vq9TK2A&heading=248&pitch=2&fov=90) y [junto a la torre](https://www.google.com/maps/@?api=1&map_action=pano&pano=CX_kTyhjtkSsGd8kw1L3hw). Las texturas se generan localmente. Las alturas, la azulejería, el busto y el mobiliario son interpretaciones visuales. Conviene contrastar la distribución actual de la plaza con fotos recientes.
- `npm test` y `npm run build` superados. Los dos HTML son idénticos. Se comprobaron los 61 destinos, la selección en el plano, la llegada mirando a la iglesia, el acceso a pie y el espacio para el coche en San Juan y San Francisco de Paula. Se revisaron las dos cámaras y los tres ambientes con Three.js sobre Mesa/EGL en un entorno de prueba sin navegador. Queda probar el rendimiento y el encuadre en un móvil real.

### Escalinata de la Plaza de la Cruz · 18 de diciembre de 2026 · versión 0.13.1

- Antonio corrigió la ubicación de la escalinata. Se trasladaron los peldaños, las barandillas, el acceso acristalado y su colisión del lado norte (edificio 187) al este (arista 11 del 194). Se ajustó la altura al terreno y se movió un naranjo para despejar los peldaños. La iglesia conserva su geometría.
- [Vista desde la iglesia](desarrollo/referencias/plaza-cruz-0.13.1.jpg) y [vista de frente](desarrollo/referencias/escalinata-este-0.13.1.jpg) generadas con Three.js y Mesa/EGL. La vista de la plaza de la versión 0.13.0 muestra la ubicación anterior.
- La superficie peatonal se extiende hasta la fachada este y se refleja en el plano. Las pruebas verifican la posición de la escalinata, el paso libre al norte y la conexión peatonal de la franja añadida. Queda por contrastar el ancho exacto de la escalera y la posición del naranjo.

### Monjas de Abajo · 18 de diciembre de 2026 · versión 0.14.0

- [Fachada desde San Juan](desarrollo/referencias/monjas-0.14.jpg), [detalle de la portada](desarrollo/referencias/monjas-portada-0.14.jpg) e [iluminación nocturna](desarrollo/referencias/monjas-noche-0.14.jpg). Para repetir la visita busca «Monjas de Abajo» en **M** y elige **Paseo automático**. La torre queda a la izquierda al mirar la portada de frente y Hércules a la derecha.
- El edificio 19 queda al oeste de San Juan y al sur de Hércules. La arista 7 de su ala de una planta mide unos 27 m. Se mantienen los contornos de Catastro y se recrean el portón con clavos, el tímpano de azulejos, las rejas, el doble arco, el campanario y el retranqueo de la esquina. La visita es exterior. La pintura de la Virgen es un dibujo propio generado en el juego.
- Referencias de [Turismo de Medina Sidonia](https://www.turismomedinasidonia.es/arte-y-cultura/patrimonio-eclesiastico/convento-san-cristobal), [Eventic360](https://www.eventic360.com/convento-de-san-cristobal/) y Street View de mayo de 2014 [frente al portón](https://www.google.com/maps/@?api=1&map_action=pano&pano=7SmqjEk8kUMqiZPutNl1ag&heading=278&pitch=12&fov=90) y [desde el norte](https://www.google.com/maps/@?api=1&map_action=pano&pano=vdzkY4_20QxZgWfufPApNA&heading=179&pitch=28&fov=75). Queda contrastar con imágenes recientes las alturas, la posición exacta del portón y el arbolado.
- `npm test` y `npm run build` superados. Ambos HTML son idénticos. Se comprobaron los 62 destinos, los alias, la selección en el plano, la orientación al llegar, el paso peatonal por Hércules y el espacio para coches en San Juan. Se revisaron las dos cámaras, ambos sentidos de aproximación y los tres ambientes con Three.js y Mesa/EGL por software. Queda probar el encuadre en un navegador de móvil.

### Pavimento de toda San Juan · 18 de diciembre de 2026 · versión 0.15.0

- Vistas del juego [desde la Alameda hacia el mercado](desarrollo/referencias/san-juan-mercado-0.15.jpg), [desde Herrete hacia la Victoria](desarrollo/referencias/san-juan-victoria-0.15.jpg) y [desde el monasterio al atardecer](desarrollo/referencias/san-juan-atardecer-0.15.jpg).
- Se han extendido el adoquinado y las baldosas diagonales de las Monjas de Abajo a los 234 m de los tramos OSM [391412814](https://www.openstreetmap.org/way/391412814) y [1323816498](https://www.openstreetmap.org/way/1323816498) del recorte. El ensanche de la portada se conserva. Los anchos de acera y la extensión de las marcas azules se han estimado a partir de las fachadas de Catastro y del mobiliario del juego. Queda contrastarlos sobre el terreno.
- Al cambiar los bordillos, revisa el acceso al mercado y las bocacalles de Atahona, Hércules, San Francisco de Paula y Herrete. La capa antigua del cruce de Atahona queda por debajo de San Juan. La superficie dibujada sigue siendo transitable a pie. Desde la versión 0.19.3 la reserva peatonal excluye a los coches.
- Se revisaron 16 vistas con Three.js y Mesa/EGL. Las pruebas muestrean ambos tramos cada medio metro como máximo, comprueban el paso a pie y en coche y miden la altura de la calzada y de ambas aceras. Pasaron `npm test` y `npm run build`. Los dos HTML son idénticos. Falta la comprobación en móvil real.

### Conversaciones, macetas y alfajores · 18 de diciembre de 2026 · versión 0.16.0

- Abre [Misiones](desarrollo/referencias/misiones-0.16.jpg) con **J**. Se puede empezar sin terminar los sellos. El botón **Acción** y la tecla **E** comparten la detección de peatones, vendedores y plantas. El diario pausa la simulación.
- Hay ocho [esparragueras](desarrollo/referencias/esparragos-0.16.jpg) junto al camino del castillo. Seis tallos forman una [maceta atada a la mochila](desarrollo/referencias/maceta-0.16.jpg). Cada mata da un tallo hasta que [Lola](desarrollo/referencias/lola-0.16.jpg) compra la maceta en el patio del mercado por 6 €. Cada alfajor cuesta 2 €. Cantidades, precios, personajes y ubicaciones de las plantas son decisiones de juego.
- Los dos establecimientos son [Nuestra Señora de la Paz](desarrollo/referencias/la-paz-0.16.jpg), en [San Juan, 14](https://www.turismomedinasidonia.es/reposteria), y [Sobrina de las Trejas](desarrollo/referencias/trejas-0.16.jpg), en [Plaza de España, 3](https://lastrejas.com/contacto/). La venta se hace desde la calle. Las fachadas y posiciones de los portales son aproximadas. La versión 0.16.0 usaba la arista 9 de la parcela 158 (corregida en 0.17.0) y el antiguo toldo de alfajores de la arista 3 de la parcela 137. Queda verificar cada portal con panorámicas recientes.
- Se comprobó el HTML autónomo en Chromium con WebGL 2 por software, incluido el menú y el mapa. Se probaron las operaciones en una simulación con la interfaz de Chromium y se revisaron las escenas con Three.js y Mesa/EGL. Las pruebas cubren 65 destinos, las dos tiendas, la falta de saldo, el guardado y la segunda recolección. Queda probar controles y rendimiento en un móvil real.

### La Paz y ciclo automático de luz · 18 de diciembre de 2026 · versión 0.17.0

- [Nuestra Señora de la Paz desde San Juan](desarrollo/referencias/la-paz-0.17.jpg). Antonio indicó X ≈ −20,2 e Y ≈ 1,8. En San Juan la cota Y se alcanza en Z ≈ −145. Se ha colocado el escaparate en la acera este, en la arista 6 del edificio 170, entre Hércules y la Victoria. Z y la elección de fachada son estimaciones. El punto de llegada es (−20, −145), a distancia de conversación con Carmen. Se ha retirado el local anterior frente al mercado.
- Vistas desde la Alameda al [amanecer](desarrollo/referencias/amanecer-0.17.jpg), [mediodía](desarrollo/referencias/mediodia-0.17.jpg), [atardecer](desarrollo/referencias/puesta-sol-0.17.jpg) y [de noche](desarrollo/referencias/noche-0.17.jpg). La partida empieza a las 06:00. El día dura siete minutos, la noche tres. El indicador bajo el minimapa es informativo. El mapa, el diario, los diálogos y la pestaña oculta pausan la simulación.
- HTML autónomo en Chromium con WebGL 2 por software. Se adelantó el reloj de fotogramas para comprobar el indicador [de día](desarrollo/referencias/reloj-dia-0.17.jpg) y [de noche](desarrollo/referencias/reloj-noche-0.17.jpg).
- Las pruebas cubren la llegada y la compra en la nueva posición, los cambios de hora, las pausas, los faroles y la continuidad de la iluminación. Con la cámara fija y los peatones inmóviles se obtuvieron fotogramas idénticos al inicio y tras 600 segundos simulados en Mesa/EGL. Pasaron `npm test` y `npm run build`. Los HTML son idénticos.

### Arrieros y escalera hacia las Caballerizas del Duque · 18 de diciembre de 2026 · versión 0.18.0

- **Punto de observación.** En el tramo indicado por Antonio, X = 103,3 e Y ≈ 13,0 corresponden a Arrieros con Z ≈ 6,6. Y es la altura. Para repetir el encuadre en primera persona, mirar hacia X = 117, Z = 10 con `pitch = -0.27`. Comparar [antes](desarrollo/referencias/arrieros-antes-0.18.jpg) y [después](desarrollo/referencias/arrieros-escalera-0.18.jpg). El destino del mapa usa la celda transitable próxima (103,5, 6,5).
- **Referencias.** Vías OSM [188035967](https://www.openstreetmap.org/way/188035967), [228483556](https://www.openstreetmap.org/way/228483556) y [334240151](https://www.openstreetmap.org/way/334240151). Street View de noviembre de 2024 desde [Arrieros 11](https://www.google.com/maps/@?api=1&map_action=pano&pano=Gl2XhZt_Ymd1N_1MQNozAg&heading=78&pitch=10&fov=90), [Arrieros 12](https://www.google.com/maps/@?api=1&map_action=pano&pano=sKwtGxk4ttYEkpOxwYJrSg&heading=144&pitch=10&fov=75) y [Tartessos 28](https://www.google.com/maps/@?api=1&map_action=pano&pano=FAEcIqYoErlDawATjCCGlg&heading=275&pitch=-6&fov=90). Geometría y materiales propios. La pendiente del MDT02, las fachadas y el ancho disponible orientan la reconstrucción. Están por medir el número exacto de peldaños, los rellanos y las alturas.
- **Modelo.** Se ha retirado la escalera genérica del centro de la calzada. Se ajustan los vértices del terreno bajo la piedra al cargar el juego, sin alterar los archivos de origen. Se han rehecho el pasamanos, la protección superior, las aceras, los garajes, el mirador y los paños laterales de las parcelas locales 143, 262, 352 y 353. El edificio de las Caballerizas conserva su modelo anterior.
- **Vistas del juego.** [Llegada automática](desarrollo/referencias/arrieros-llegada-0.18.jpg), [vista lateral](desarrollo/referencias/arrieros-lateral-0.18.jpg), [norte](desarrollo/referencias/arrieros-norte-0.18.jpg), [sur](desarrollo/referencias/arrieros-sur-0.18.jpg), [bajada](desarrollo/referencias/arrieros-bajada-0.18.jpg), [desde Tartesos](desarrollo/referencias/arrieros-tartesos-0.18.jpg) y [noche](desarrollo/referencias/arrieros-noche-0.18.jpg).
- **Verificación.** `npm test` comprueba la búsqueda, la selección en el plano, la orientación al llegar, los 66 destinos, el límite para coches y cuatro recorridos separados del eje ±0,90 y ±1,25 m, muestreados cada 5 cm. Las vistas se renderizaron con Three.js y Mesa/EGL. `npm run build` generó ambos HTML idénticos. El navegador integrado no pudo conectar con el servidor local y bloqueó el protocolo de archivos. Queda comprobar la versión autónoma en navegador y en móvil, especialmente el giro de la cámara junto al pasamanos.

### Atahona a partir de dos fotografías de Antonio · 18 de diciembre de 2026 · versión 0.19.0

**Corrección posterior.** La posición de la segunda toma en esta versión queda sustituida por la de la 0.19.1.

- **Referencias locales.** `FOTOS/20261218_154441.jpg.jpeg` y `FOTOS/20261218_154507.jpg.jpeg`. El EXIF conserva la hora y las focales equivalentes de 13 y 23 mm. En ambas copias los hemisferios están vacíos y cada fracción de latitud y longitud vale 0/0. El [lector local](desarrollo/situar_fotos.py) comprueba estos casos y usa la proyección de `importar_osm.py` para coordenadas válidas. Las fotos originales y la persona de la segunda imagen quedan fuera del juego.
- **Localización estimada.** La primera toma mira desde el cruce de Sidón y Fermín Salvochea hacia San Juan. Al bajar, Telefónica queda a la izquierda y la casa de zócalo azul a la derecha. La segunda mira en el mismo sentido desde la parte baja, con el banco, el árbol y la farola de San Juan al fondo. La vía OSM `180537345` y las aristas de Catastro fijan la planta. Las medidas de huecos y las posiciones exactas del portal, las flores y los paraguas son aproximaciones.
- **Repetir los encuadres.** Busca «Telefónica» o «Paraguas» con M y usa el paseo automático y la primera persona. Para las vistas de comparación 4∶3 se usaron en [la esquina](desarrollo/referencias/atahona-telefonica-0.19.jpg) X = 45,62, Z = −96,92, yaw = −1,09, pitch = −0,125 y campo vertical de 82°. En [el portal](desarrollo/referencias/atahona-portal-0.19.jpg) X = 12,46, Z = −92,44, yaw = −0,961, pitch = 0,114 y campo vertical de 54°. El juego conserva su ángulo de visión habitual.
- **Geometría.** En `atahonaFront` se sustituyen 149 (aristas 2 y 3), 166 (7 a 10), 158 (10 y 2, según planta), 159 (3), 179 (6) y 20 (3). `tiledSurface` adapta adoquines y acera al relieve. Las 38 filas de tres paraguas comparten una geometría instanciada. El límite de cámara deja libre la circulación. El portal entornado es decorativo. Se ajustó el mobiliario de la placita al pie de la cuesta.
- **Historial del juego.** Esquina [antes](desarrollo/referencias/atahona-esquina-antes-0.19.jpg) y [después](desarrollo/referencias/atahona-esquina-0.19.jpg), bajada [antes](desarrollo/referencias/atahona-bajada-antes-0.19.jpg) y [después](desarrollo/referencias/atahona-bajada-0.19.jpg), [paraguas](desarrollo/referencias/atahona-paraguas-0.19.jpg), [subida](desarrollo/referencias/atahona-subida-0.19.jpg) y [noche](desarrollo/referencias/atahona-noche-0.19.jpg).
- **Pruebas.** Node simula 67 destinos y comprueba la búsqueda, los encuadres de llegada, las cámaras a pie y en coche, la superficie renderizada, el paso en ambos sentidos y los obstáculos de Sidón. Se verificaron las imágenes en Three.js con Mesa/EGL y la igualdad de los dos HTML compilados. Se comprobó el lector EXIF con ambas fotos y coordenadas de control. Quedan pendientes el navegador interactivo, el móvil y contrastar el portal con una posición GPS válida.

### Portón contiguo a Telefónica · 18 de diciembre de 2026 · versión 0.19.1

**Actualización en la versión 0.19.2.** Se conserva la parcela. Las posiciones de los huecos cambian para incluir los dos balcones indicados por Antonio.

Antonio confirmó que al bajar por Atahona, a la izquierda, el portón y la cochera siguen inmediatamente al muro de ladrillo de Telefónica. Esta indicación sustituye la estimación anterior basada en la perspectiva de la foto de las 15:45:07. En `atahona.js`, `brickEnd` es el vértice común (27,63, −92,38) de las parcelas locales 149 y 159. El portón y la cochera ocupan la arista 3 de la 159. Sus centros se estiman a 1,27 y 4,73 m de ese vértice. Se retiró el conjunto de la parcela 158 y se recolocaron la rejilla y la tapa de registro.

Buscar «Paraguas de Atahona» en M. El destino (30, −95,5) mira cuesta abajo. [Portón y cochera](desarrollo/referencias/atahona-portal-0.19.1.jpg) · [Sentido de subida](desarrollo/referencias/atahona-portal-subida-0.19.1.jpg) · [Llegada automática](desarrollo/referencias/atahona-paraguas-llegada-0.19.1.jpg). Vistas de Three.js en Mesa/EGL. Las pruebas verifican la posición de la aldaba y el vado, la selección en el plano y el recorrido automático. Pendiente la comprobación en navegador y móvil.

### Balcones entre Telefónica y el portón · 18 de diciembre de 2026 · versión 0.19.2

Al bajar hacia San Juan, Antonio sitúa dos balcones en el mismo eje vertical justo después del muro de ladrillo de Telefónica. Siguen el portón y la cochera. En `atahona.js` se usa la misma arista 3 de la parcela 159. Desde `brickEnd` los ejes quedan a 1,13 m, 3,42 m y 6,88 m, respectivamente. Son estimaciones, incluida la separación vertical de 3,48 m y el diseño de la forja. Se dejaron libres tres puestos de la fila de paraguas que ocultaba el balcón superior.

Buscar «Paraguas de Atahona» y mirar hacia arriba junto a la fachada. [Vista de los balcones](desarrollo/referencias/atahona-balcones-0.19.2.jpg) · [Llegada automática](desarrollo/referencias/atahona-llegada-0.19.2.jpg) · [Detalle superior](desarrollo/referencias/atahona-balcon-superior-0.19.2.jpg). Vistas de Three.js con Mesa/EGL. Las pruebas comprueban la alineación de los dos pasamanos, la aldaba, el vado y los 67 destinos. Pendiente comprobar la vista en navegador y móvil.

### San Juan peatonal · 19 de diciembre de 2026 · versión 0.19.3

Antonio confirmó que los coches no pueden circular por San Juan. Se aplica a ambos sentidos desde la cabecera de la Alameda hasta el límite norte del juego. En [sanjuan.js](desarrollo/sanjuan.js), `sanJuanPedestrian` sigue las fachadas. La reserva empieza en Z = −37,5 para conservar el giro y los aparcamientos de la Alameda. El indicador avisa al acercarse y permite identificar el motivo de la parada. Para ir al mercado, al monasterio o a la pastelería, aparca y continúa a pie.

Las pruebas recorren los dos ejes a pie y comprueban la exclusión de coches en ambas orientaciones, la entrada marcha atrás, la retirada tras el aviso y el paso por el anillo de la Alameda. Pasaron los 67 destinos, 40 vueltas y 700 secuencias de conducción. Los dos HTML se han recompilado y son idénticos.

### Teaser de prelanzamiento · revisión del 19 de diciembre de 2026 · versión 0.19.3

Se sustituyeron los planos de conducción entre los segundos 24,750 y 30,375. El coche recorre el lado este de la Alameda hacia el norte, desde el Ayuntamiento y junto a Sobrina de las Trejas. La secuencia termina antes de Basurto. Se conservaron el audio y los otros trece planos.

En `Promocion/` están el [teaser Full HD](Promocion/Medina-Sidonia-Teaser.mp4), la [copia ligera en 720p](Promocion/Medina-Sidonia-720p.mp4) y la [portada](Promocion/Medina-Sidonia-Portada.jpg). Son 45 segundos con 15 planos del juego, cámaras cinematográficas, interfaz oculta y música original. El cierre anuncia «Próximamente en tu navegador».

Para actualizarlo, descomprime las [fuentes del montaje](Promocion/Fuentes-teaser-0.19.3.zip) y lee `teaser/LEEME.md`. El renderizado temporal utiliza el motor del juego con EGL y recrea las texturas Canvas con Cairo. Algunos rótulos pueden variar respecto al navegador.

### Doctor Thebussem · 19 de diciembre de 2026 · versión 0.19.4

Por indicación de Antonio, el centro del pedestal está en X = −23,9 y Z = −123,9, en la esquina de San Juan con Hércules. En [sanjuan.js](desarrollo/sanjuan.js), `buildThebussem` calcula la altura con `height`. La orientación hacia San Juan es estimada. Se retiraron el modelo y su colisión de [victoria.js](desarrollo/victoria.js).

Se revisaron las vistas EGL [de frente](desarrollo/referencias/thebussem-0.19.4.jpg), [desde Hércules](desarrollo/referencias/thebussem-hercules-0.19.4.jpg) y [desde la Victoria](desarrollo/referencias/plaza-cruz-0.19.4.jpg). Las pruebas comprueban el paso libre en la plaza, la colisión del pedestal y el acceso por la esquina. La muestra peatonal `monasteryPoint(10,0)` cae en el margen de colisión del pedestal y se desplazó a `monasteryPoint(10,1)`.

### Farola de San Juan junto a Atahona · 19 de diciembre de 2026 · versión 0.19.5

Antonio señaló una farola en la calzada cerca de (−13,6, −98,9). En [main.js](desarrollo/main.js), la farola de (−13,1, −98,4) pasó a `monasteryPoint(-16.48,2.1)`, aproximadamente (−17,72, −98,40). Es una posición estimada en la acera, alineada con los naranjos. Se comprobó la colisión del poste, el paso junto a la fachada y la superficie bajo el foco. Vistas EGL [de día](desarrollo/referencias/farola-atahona-0.19.5.jpg) y [de noche](desarrollo/referencias/farola-atahona-noche-0.19.5.jpg).

### Puerta de Belén · 19 de diciembre de 2026 · versión 0.20.0

Antonio confirmó la [vista desde Arrieros](desarrollo/referencias/belen-aprobada-0.20.0.jpg) basada en `FOTOS/puerta-de-belen-.jpg`. En primera persona, X = 125,1 y Z = −75,8 dan una cota de suelo de 22,81 m y una cámara a 24,48 m. Para repetir el encuadre en 4:3 se usaron `yaw = PI - 0.185`, `pitch = -0.316` y los 63° verticales del juego. La foto carece de datos de focal. La posición, las proporciones y la vegetación son aproximadas. El rosetón de Santa María queda algo más alto y a la izquierda.

[Puerta de Belén](desarrollo/belen.js) sustituye la puerta anterior y los dos últimos tramos de la muralla. Conserva el tercer sello y añade el arco rebajado, el arco cegado, las jardineras, las yucas y el adoquinado de Cilla. La foto queda fuera de los HTML.

Pasaron `npm test` y `npm run build`. Se verificó el cruce en ambos sentidos a pie y en coche, la recogida del sello, los 67 destinos y la igualdad de los HTML. Se revisaron la [vista inversa](desarrollo/referencias/belen-salida-0.20.0.jpg) y la [vista nocturna](desarrollo/referencias/belen-noche-0.20.0.jpg) con Three.js y Mesa/EGL por software, sin interfaz ni sellos visibles.

### Adoquinado de Belén · 19 de diciembre de 2026 · versión 0.20.1

El adoquinado de Arrieros continúa por el cruce con Victoria, junto a las jardineras, y atraviesa el arco hasta la curva de Cilla y la bocacalle de Tintoreros. Los límites siguen las fachadas del Catastro y las piezas del juego. Las hileras giran con la calle y las cintas de piedra clara separan los cambios de dirección. Su ancho de 22 cm es una estimación visual. Se suavizó el relieve junto a las jardineras sin mover la cámara ni el umbral.

Las pruebas recorren el centro y ambos lados de los tres tramos y comprueban que los adoquines siguen el relieve. Se revisaron la [subida](desarrollo/referencias/belen-subida-0.20.1.jpg), la [bajada](desarrollo/referencias/belen-bajada-0.20.1.jpg) y la [curva](desarrollo/referencias/belen-curva-0.20.1.jpg) con Three.js y Mesa/EGL por software. Queda pendiente la comprobación en navegador y móvil.

### Iglesia Mayor, patinete y tráiler · 19 de diciembre de 2026 · versión 0.21.0

- [Vista de Belén](desarrollo/referencias/belen-mayor-0.21.0.jpg) y [subida de Cilla](desarrollo/referencias/cilla-mayor-0.21.0.jpg). La referencia es `FOTOS/images.jpeg`. Se estimaron los volúmenes del campanario, la fachada encalada, el rosetón y la disposición de los muretes ajardinados. Para repetir la vista busca «Vista de Belén» en el mapa y activa el paseo automático. En horizontal la cámara termina en primera persona en (128,5, −79), con `yaw = PI - .456` y `pitch = -.35`. El sello del arco conserva el punto de recogida.
- [Cruce en Atahona](desarrollo/referencias/patinete-0.21.0.jpg). El patinete recorre unos 403 m por San Juan, la Alameda, Basurto, Sidón y Atahona. Una vuelta sin bloqueos tarda unos 115 segundos. Se comprobó el circuito durante seis minutos de simulación y se añadieron pruebas de frenada y giro.
- [Tráiler Full HD](Promocion/Medina-Sidonia-Teaser.mp4), [720p](Promocion/Medina-Sidonia-720p.mp4) y [fuentes de la versión 0.21.0](Promocion/Fuentes-teaser-0.21.0.zip). El plano `run` empieza en 6,75 s y `arch` en 22,5 s. Se mantienen los 45 s a 24 fps, los créditos y la música, con un timbre y rodadura añadidos al cruce. La portada anterior se conserva.
- Pasaron `npm test` y `npm run build`, incluidos los 68 destinos, el acceso al atrio y las 40 vueltas en coche. Se revisaron las imágenes con Mesa/EGL por software y se decodificaron las dos películas completas. Queda pendiente comprobar la partida en navegador y móvil.

### Calle Musulmanes completa · 19 de diciembre de 2026 · versión 0.22.0

- [Bajada desde el destino](desarrollo/referencias/musulmanes-bajada-0.22.0.jpg), [subida](desarrollo/referencias/musulmanes-subida-0.22.0.jpg), [acceso por Arrieros](desarrollo/referencias/musulmanes-acceso-0.22.0.jpg) y [noche](desarrollo/referencias/musulmanes-noche-0.22.0.jpg). En **M** busca **Musulmanes** o toca el rótulo del plano. El destino es (109, 119), mirando cuesta abajo hacia (100, 88).
- [musulmanes.js](desarrollo/musulmanes.js) convierte las dos vías OSM (`186301305` y `370727136`) en una **plataforma única** de 2025-26: adoquín gris central, aceras de losas claras con cortes diagonales, bandas de encuentro y puntos metálicos, rejillas, tapas de registro, canalones, cables, plantas y faroles de pared. El corredor sigue el MDT02 y termina en el límite sur del juego (Z = 134).
- Se sustituyen las fachadas de 224 (2 plantas, aristas 0, 1, 2, 3 y 13; 1 planta, aristas 0 y 5), 223 (2 plantas, arista 2), 222 (2 plantas, arista 0), 258 (2 plantas, arista 4), 266 (2 plantas, arista 1; 3 plantas, aristas 0 y 3), 257 (aristas 1 y 2), 256 (arista 1) y 255 (arista 1). El 266 lleva zócalo de sillería, huecos altos y estrechos y el rótulo **MUSULMANES**. La otra parte de 223 no se modifica.
- Las referencias son las fotos de prensa de la reforma (Portal de Cádiz y Tuya Noticias, septiembre de 2025 y 2026; agosto de 2026), enlazadas en el [README de desarrollo](desarrollo/README.md#calle-musulmanes). No se guardan en el repositorio. Colores, despiece y huecos son estimaciones visuales. Queda pendiente el contraste sobre el terreno, en navegador WebGL 2 y en móvil.
- Pasaron `npm test` y `npm run build`. Las pruebas recorren los ejes cada 25 cm, comprueban las cotas de calzada (5,3 cm) y aceras (5,0 cm), el paso a pie y en coche, el rótulo, los faroles y las fachadas personalizadas; los 68 destinos incluyen la llegada a (109, 119). Las vistas se renderizaron con Three.js y Mesa/EGL por software.

### Última posición guardada · 19 de diciembre de 2026 · versión 0.22.1

- Al abrir de nuevo el juego se retoma la última postura: `x`, `z`, `yaw`, `pitch` y cámara (`first`). Si el jugador estaba al volante se restaura también el coche activo (`mode: 'drive'`, índice, posición y orientación). La clave de `localStorage` es `medina.ubicacion.1`.
- En [main.js](desarrollo/main.js), `savePose()` escribe cada segundo en `frameLoop`, al ocultar la pestaña y en `pagehide`/`beforeunload`. `restorePose()` se llama al arrancar y valida la postura con `free()`/`nearest()` a pie y con `inside()`/`collision()` en coche; si el almacenamiento falla o el dato es inválido se empieza en la Alameda. **R**, **Volver a la plaza** y **Reiniciar sellos** pasan por `spawn()` y guardan la posición inicial.
- Los sellos, el reloj y los peatones no se guardan; la mochila sigue en `medina.recados.1`. La ayuda de [page.html](desarrollo/page.html) lo indica.
- Pasaron `npm test` y `npm run build`. La prueba nueva cubre guardado y restauración a pie, dato corrupto, posición fuera del mapa y restauración del coche. Se comprobó además en Chromium con WebGL 2 por software: moverse, recargar y conservar las mismas coordenadas del HUD. Queda probar el ciclo de cierre real en móvil y con almacenamiento restringido.

### Calle Musulmanes hasta Calle Alcalá · 19 de diciembre de 2026 · versión 0.23.0

- **Cartografía ampliada.** El mapa jugable llega ahora a Z = 322 (antes 134). Se amplió el extracto de OpenStreetMap, el recorte del Catastro y el relieve del IGN: 94 vías, 61 nombres (79 destinos), 517 edificios catastrales, 1.094 volúmenes y 105 anillos interiores. Los identificadores de edificio antiguos (0 a 381) se conservan; los nuevos empiezan en 382. El nuevo relieve usa centro (120, 20) y semilado 304: malla de 369 × 369 nodos. Se actualizó `mapView` en [callejero.js](desarrollo/callejero.js) para encuadrar todo el plano y se añadieron rótulos de las calles nuevas.
- **Calle Musulmanes completa.** [musulmanes.js](desarrollo/musulmanes.js) prolonga la plataforma única desde el límite anterior hasta el cruce con **Calle Alcalá** en (223,31, 312,21), con adoquín central, aceras claras, bandas y puntos metálicos, rejillas, tapas, canalones, cables y faroles. El corredor une el entorno de 9 m del primer tramo con 6,4 m del segundo. Las fachadas del tramo sur (254 a 252, 517 a 513, 225, 506 a 500, 499, 445 y 518) se generan de forma determinista con puertas, ventanas, balcones, macetas y faroles a partir de la anchura y las plantas de cada arista.
- **Referencias.** Las del primer tramo siguen siendo las fotos de prensa de la reforma de 2025-26 enlazadas en el [README de desarrollo](desarrollo/README.md#calle-musulmanes-hasta-calle-alcalá). El tramo nuevo se apoya en OpenStreetMap, el Catastro y el MDT02. Vistas: [inicio del tramo sur](desarrollo/referencias/musulmanes-alcala-subida-0.23.0.jpg), [tramo medio](desarrollo/referencias/musulmanes-alcala-media-0.23.0.jpg) y [vuelta desde el cruce de Alcalá](desarrollo/referencias/musulmanes-alcala-cruce-0.23.0.jpg).
- **Pruebas.** Pasaron `npm test` y `npm run build`. Se comprobaron los 79 destinos a pie, los 94 tramos de calle, las cubiertas, el pavimento y el paso a pie y en coche por Musulmanes hasta Calle Alcalá, y la restauración de la última posición. Queda pendiente el contraste sobre el terreno del tramo nuevo y la prueba en móvil y WebGL 2.

### Paso rápido y Mayús para ir despacio · 19 de diciembre de 2026 · versión 0.23.1

- Por indicación de Antonio, la velocidad estándar a pie sube de 4,25 a **7 m/s** y **Mayús** deja de acelerar: ahora reduce la marcha a **3 m/s** para mirar con calma. El paseo automático sube de 5,8 a **8 m/s** para seguir siendo más rápido que caminar.
- Se actualizan las ayudas de [page.html](desarrollo/page.html) y de `setDrivingUI` en [main.js](desarrollo/main.js): «Mayús · Despacio». Una prueba nueva comprueba que el paso normal recorre más del doble que el lento en el mismo tiempo.
- Pasaron `npm test` y `npm run build`; ambos HTML son idénticos. Queda pendiente comprobar la sensación de velocidad en un móvil real.

### Portada de la Iglesia Mayor y plaza · 19 de diciembre de 2026 · versión 0.24.0

- **Referencias de Antonio.** `FOTOS/iglesiamayor.jpeg` muestra la portada desde (151,9, −161,7), con suelo a 38,03 m. `FOTOS/images.jpeg` muestra la fachada del rosetón desde Belén. El campanario se ha situado en el lado de la plaza, a la izquierda de la portada. Las alturas, la separación de los contrafuertes y las esculturas son estimaciones visuales. Se conservan el relieve, el contorno cartográfico y el sello de Santa María.
- **Cómo llegar.** En **M**, buscar **Portada** y elegir **Paseo automático**. Al llegar, `mayorView` coloca la cámara en primera persona en el punto de la foto, con `yaw = 1.34` y `pitch = -.414`. [Antes](desarrollo/referencias/mayor-plaza-0.23.1.jpg) · [Después](desarrollo/referencias/mayor-plaza-0.24.0.jpg) · [De noche](desarrollo/referencias/mayor-noche-0.24.0.jpg) · [Desde la puerta](desarrollo/referencias/mayor-reverse-0.24.0.jpg) · [Belén](desarrollo/referencias/mayor-belen-0.24.0.jpg) · [Cilla](desarrollo/referencias/mayor-cilla-0.24.0.jpg).
- [plazaMayor.js](desarrollo/plazaMayor.js) construye la portada, los ventanales y la crestería, el anexo, el rellano con reja, la escalinata principal y el paso lateral, el muro de piedra, la farola de cuatro brazos, los macetones y los bolardos. [mayor.js](desarrollo/mayor.js) comparte el campanario con ambas fachadas. [main.js](desarrollo/main.js) incorpora los cambios al mapa, las cotas de paso y el destino fotográfico.
- Pasaron `npm test` y `npm run build`, con ambos HTML idénticos. Se comprobaron los 80 destinos, los 94 tramos, los 13 escalones centrales, las colisiones y el paso en coche por el eje de la plaza (OSM `1047701572`). Vistas con Three.js y Mesa/EGL por software, texturas de lienzo aproximadas y sin la interfaz HTML. Pendientes el contraste sobre el terreno, la visita en navegador y la prueba en móvil.

### Cuaderno de misiones · 19 de diciembre de 2026 · versión 0.25.0

- **Cuadro informativo.** **J** o **Misiones** abre el cuaderno dentro del diario: cabecera con `X/3 misiones completadas`, barra de progreso, contador de disponibles y bloqueadas en el botón del HUD, tarjetas por misión con estado y detalle de objetivo, pista y recompensa. Las bloqueadas aparecen atenuadas e indican qué misión completar antes. Se reserva una tarjeta «Próximamente» y el cupo `MAX_OPEN_MISSIONS = 3`.
- **Tres misiones encadenadas.** 1) *El recado de Lola* (seis espárragos y venta de la maceta); 2) *El paseo del fotógrafo* (Vista de Belén y Portada de la Iglesia Mayor), que se desbloquea al completar la 1; 3) *La carta de Calle Alcalá* (Calle Musulmanes hasta el cruce con Calle Alcalá), que se desbloquea **solo** al completar la 2. El botón **Ir al objetivo** marca la ruta y activa el paseo automático.
- **Persistencia y extensibilidad.** `medina.misiones.1` guarda `completed` y `progress`; las misiones se declaran en `MISSIONS` (`misiones.js`) y el cuaderno se adapta a nuevas entradas. Se conservan los recados rápidos de espárragos, alfajores y tutorial de sellos, y los diálogos existentes.
- **Pruebas y capturas.** Pasaron `npm test` y `npm run build`; la prueba nueva cubre estado inicial, bloqueo de la 3 hasta completar la 2, avance por pasos, desbloqueo, persistencia y reinicio. Vistas: [cuaderno](desarrollo/referencias/misiones-0.25.0.jpg) y [detalle](desarrollo/referencias/misiones-detalle-0.25.0.jpg), comprobadas en Chromium con WebGL 2 por software; quedan pendientes móvil real y contraste de textos.

### Iglesia de Santiago y ampliación noroeste · 19 de diciembre de 2026 · versión 0.26.0

- **Cartografía.** Se regeneraron los cuatro extractos con OpenStreetMap, Catastro BU 11023 y MDT02 del IGN, hoja 1069-II. Se conservaron los 519 identificadores anteriores y se añadieron 129. Se ampliaron el encuadre y los rótulos del mapa y el firme peatonal de San Juan hasta Moritos.
- **Exterior.** [Fuentes y criterio de modelado](desarrollo/README.md#iglesia-de-santiago-el-mayor). El edificio 554 se sustituye por la nave, portada de piedra con relieve ecuestre, cruz con faroles, chaflán con rejas y óculos y torre con arcos abiertos y campanas. El interior queda cerrado.
- **Visita.** En **M**, buscar **Santiago** y elegir el paseo automático a la [portada](desarrollo/referencias/santiago-portada-0.26.0.jpg) o al [campanario desde Herrete](desarrollo/referencias/santiago-herrete-0.26.0.jpg). [Iluminación nocturna](desarrollo/referencias/santiago-faroles-0.26.0.jpg).
- **Pruebas.** Se ejecutaron `npm test` y `npm run build` y se compararon los dos HTML con `md5sum`. La batería cubre 44.323 muestras de 115 tramos, 98 destinos, los dos encuadres de llegada y las colisiones en torno al templo. Capturas con Three.js y Mesa/EGL. Quedan por contrastar las proporciones de la portada y la fachada de Jesús sobre el terreno, comprobar el rendimiento en móvil y verificar la publicación en Pages.

### Visita iglesias y Pabellón Barucio Caropo · 19 de diciembre de 2026 · versión 0.27.0

- **Misión 3 nueva.** *La carta de Calle Alcalá* se sustituye por **Visita iglesias** (`id: 'visita-iglesias'`, recompensa «Título: Peregrino de Medina.»): visitar en orden la **Iglesia de la Victoria**, la **Iglesia de Santiago** y la **Portada de la Iglesia Mayor**. Sigue bloqueada hasta completar *El paseo del fotógrafo* y conserva el progreso en `medina.misiones.1`. Cada paso usa los destinos ya existentes en el buscador y el botón **Ir al objetivo** lleva al primero. El texto de la recompensa de la misión 2 se actualizó para anunciar *Visita iglesias*.
- **Ruta mínima al pabellón.** [ruta_pabellon.py](desarrollo/ruta_pabellon.py) fija la ruta OSM de 810 m y 21 vías (Calle Álamo, Calle Salada, Plaza del Punto, Avenida del Mar, Plaza de la Carretilla, Calle Tahivilla, Calle Nuestra Señora de la Salud, Calle San Juan de Dios y Paseo de la Feria) y la huella `PAVILION` (vía OSM 456790792). El destino `pabellonDestination` queda en (−238,5, −1001,5). [importar_osm.py](desarrollo/importar_osm.py) filtra el corredor norte por `ROUTE_WAY_IDS`; [importar_catastro.py](desarrollo/importar_catastro.py) conserva los 648 identificadores anteriores y añade 80 edificios (648 a 727); [barrio.py](desarrollo/barrio.py) recorta las vías con márgenes de 0,75 m y amplía `bounds` a [−310, −1080, 335, 322]; [importar_relieve.py](desarrollo/importar_relieve.py) reencuadra el MDT02 en (16, −380) con semilado 702 (767 × 767 nodos). El pabellón es la parcela catastral 712, de una planta y unos 2.030 m².
- **Mapa y llegada.** `mapView` en [callejero.js](desarrollo/callejero.js) pasa a centro (12,5, −379) y escala mínima 672 × 1426. `main.js` añade el destino al buscador y al toque del plano (radio de 6 m), el encuadre de llegada hacia el pabellón, los rótulos «Pabellón», «Paseo de la Feria», «Avenida del Mar» y «Calle Salada», y recoloca la brújula y la barra de escala.
- **Cartografía resultante.** 194 vías en `centro.json` (173 anteriores intactas más 21 de la ruta), 728 edificios y 1.544 partes en `edificios.json`, 133 tramos y 85 nombres de vía en `barrio.json` (1.536 volúmenes catastrales, 152 anillos interiores) y 108 destinos en el callejero.
- **Pruebas.** Pasaron `npm test` y `npm run build`. La batería recorre 133 tramos con 48.781 muestras, 108 destinos (incluido el pabellón), 725 edificios y 1.538 cubiertas; comprueba el bloqueo de la misión 3 hasta completar la 2, el orden de las tres iglesias, la persistencia y el reinicio. Quedan pendientes el contraste visual en navegador y móvil real y las capturas de referencia de la nueva ruta.

### Arco de la Pastora · 19 de diciembre de 2026 · versión 0.28.0

- **Street View y fuentes.** Se revisaron panoramas de Google Street View en Plaza de la Pastora (panoids CJIZz2JrWST405eBIZe9EA, NcTwS5Lxh5ERX9K8MUNJaw, tRTXUFB0CiznpkSDrEu8aQ) y la planimetría de Antonio Almagro (Atlas de Arquitectura Almohade) para el doble arco de herradura apuntado, las impostas de mármol, el alfiz incompleto, la hornacina, el remate curvo con tres almenas piramidales y el parche de ladrillo.
- **Cartografía acotada.** [arco_pastora.py](desarrollo/arco_pastora.py) define el recorte y las 8 vías OSM del conjunto. Se añadieron 8 vías a `centro.json` (202 en total), 5 edificios del Catastro con IDs 728 a 732 (733 edificios y 1.552 partes en `edificios.json`) y 5 tramos en `barrio.json` (138 calles, 86 nombres, 110 destinos, 1.544 volúmenes, 152 anillos interiores). Los identificadores y geometrías anteriores se conservaron intactos.
- **Modelo y paso.** [pastora.js](desarrollo/pastora.js) construye la puerta con fachadas de sillería, bóveda de cañón, dovelas y jambas, impostas, alfiz, clave, hornacina, remate curvo y almenas, además del lienzo blanco almenado con portón y la Muralla de la Fuente Salada con ventana enrejada. Los peldaños desde Calle Salada, el paso bajo el arco y el acceso a la Plaza de la Pastora son transitables a pie; los pilares y muros tienen colisión. El destino `arcoPastoraDestination` queda en (−57,5, −389) mirando al arco; se añadió el rótulo del mapa y la selección al tocar el arco.
- **Pruebas.** Pasaron `npm test` y `npm run build`. La batería recorre 138 tramos y comprueba los 110 destinos, el paso por el arco y la plaza, las colisiones y la persistencia existente.

### La Pastora desde El Show y Calle Álamos · 19 de diciembre de 2026 · versión 0.29.0

- **Salada.** [Vista desde El Show](desarrollo/referencias/pastora-el-show-0.29.0.jpg), [muralla y caños](desarrollo/referencias/muralla-salada-0.29.0.jpg) y [vista inversa](desarrollo/referencias/pastora-plaza-0.29.0.jpg). Se rehizo la escalinata empedrada, la herradura con clave clara, el remate de tres almenas, el muro con rejería y el lienzo largo con escudo y pilones. Se corrigieron los volúmenes de las parcelas 726 y 727 en escena, en el mapa y en las colisiones. Los datos originales conservan todos los ID. El nuevo destino de El Show reproduce el encuadre desde la terraza.
- **Álamos.** [Primer tramo](desarrollo/referencias/alamos-jumesa-0.29.0.jpg) y [bajada a Salada](desarrollo/referencias/alamos-salada-0.29.0.jpg). Plataforma de adoquín gris hasta las fachadas, dos bandas oscuras, señalización, pasos, balcones, miradores, rejas, faroles y comercios. Se ajustó la acera oriental al eje vial. El callejero acepta el singular y el plural.
- **Fuentes para Salada.** [Ubicación de El Show y terraza](https://cadiz.cosasdecome.es/establecimiento/el-show/), [Fuente Salada de Turismo de Medina Sidonia](https://turismomedinasidonia.es/images/galerias/Patrimonio_etnografico/Fuentes_publicas/Fuente_Salada/fuente_salada1_boton.jpg), [subida al arco desde la fuente](https://www.fascinatingspain.com/media/fascinatingspain/images/2021/09/29/20210929152123297879.jpg) y [muralla desde la calle](https://www.diariodecadiz.es/2018/05/03/ocio/Imagen-Muralla-Fuente-Salada-Sidonia_1241885853_84158552_667x375.jpg).
- **Fuentes para Álamos.** Fotografías de la reapertura de 2024 en [Portal de Cádiz](https://www.portaldecadiz.com/provinciacadiz/112605-medina-sidonia-reabre-la-calle-alamos-al-transito-peatonal-en-su-primer-tramo) y [Diario de Cádiz](https://www.diariodecadiz.es/janda/consistorio-medina-reabre-trafico-calle_0_2002926620.html). Se tomó el primer tramo como referencia para el resto del firme. Las fachadas, el número de escalones y las posiciones del local y el mobiliario son aproximados.
- **Comprobaciones.** `npm test` comprueba 111 destinos y 138 tramos, el encuadre, los 36 apoyos de la escalera, los obstáculos y el tránsito en ambos sentidos por Salada y Álamo. `npm run build` y `md5sum` verifican los dos HTML. Vistas de Three.js con Mesa por software. Queda contrastar el encuadre sobre el terreno, probar en móvil físico y comprobar la publicación en GitHub Pages.

### Patinete entre la Pastora y la Alameda · 19 de diciembre de 2026 · versión 0.30.0

- **Personaje.** [Primer plano en Álamo](desarrollo/referencias/patinete-alamo-0.30.0.jpg). Se retiraron los mechones y el bigote volumétricos. La nueva malla de la cara lleva una textura punteada de barba y bigote de tres días.
- **Recorrido.** El patinete arranca [al pie del arco](desarrollo/referencias/patinete-pastora-0.30.0.jpg) y pasa por Salada, Álamo, Moritos y San Juan. Rodea la [Alameda](desarrollo/referencias/patinete-alameda-0.30.0.jpg), regresa por las mismas calles y gira en el rellano sin subir las escaleras. Son unos 1.006 m por vuelta, unos 4 min 36 s con el paso libre.
- **Fuentes.** Petición de Antonio y trazados de OpenStreetMap ya presentes en `barrio.json`. Se conservaron los datos cartográficos y los destinos.
- **Pruebas.** `npm test` comprueba la textura del rostro, el espacio libre cada 10 cm, dos vueltas consecutivas, frenada y giro. Una simulación adicional a 24 Hz con peatones en movimiento y coches aparcados completó cinco vueltas. Compilación con `npm run build` y comparación de los dos HTML con `md5sum`. Vistas de Three.js con Mesa por software. Pendiente comprobar la publicación en GitHub Pages y la apariencia del vello en móvil.

### Arco de la Pastora desde Salada · 20 de diciembre de 2026 · versión 0.31.0

- **Referencias.** Antonio aportó cinco imágenes en `FOTOS/`. Las fotos `arcopastora1.jpeg`, `arcopastora2.jpeg` y `arcopastora3.jpeg` muestran la [puerta y la casa](desarrollo/referencias/pastora-salada-0.31.0.jpg), la [fuente](desarrollo/referencias/pastora-fuente-0.31.0.jpg) y el [giro de los escalones](desarrollo/referencias/pastora-escalinata-0.31.0.jpg). Las fotos `arcopastora4.jpeg` y `arcopastora5.jpeg` muestran [las mesas](desarrollo/referencias/pastora-mesas-0.31.0.jpg) y el [desnivel de la terraza](desarrollo/referencias/pastora-terraza-0.31.0.jpg). Se conservaron los originales fuera del juego.
- **Modelo.** Se estrechó el vano, se rehizo la bóveda con dovelas radiales y se ajustaron las almenas, el paño enrejado y la casa blanca de Salada. El empedrado gira hasta la fachada. Se separó el tramo que sube desde El Show al rellano de los caños. Las proporciones y el recuento de 24 y 5 peldaños son estimaciones visuales.
- **Pruebas.** `npm test` comprueba la altura y la malla de los peldaños por el centro y en los dos cambios de dirección, la subida inferior, el paso a la plaza, 111 destinos y dos vueltas del patinete. `npm run build` y `md5sum` comprueban la generación de los dos HTML idénticos. Vistas de Three.js con Mesa por software y texturas de lienzo aproximadas. Queda probar en móvil físico y comprobar la publicación en GitHub Pages.

### Plaza del Punto y gasolinera Moeve · 20 de diciembre de 2026 · versión 0.32.0

- **Fuentes.** Fotos de Antonio `FOTOS/rotondaelpunto.jpg` y `FOTOS/moeve.jpg`. La primera se tomó en 36°27′39,4″ N, 5°55′44,8″ O. [OpenStreetMap](https://www.openstreetmap.org/#map=19/36.4608/-5.92921) aporta los nueve arcos, cuatro accesos, el monumento 10574981643 y la estación 839474229, con tienda 228365429 y cubierta 228365428. Se usó el extracto local de la ampliación norte. [Otra referencia del togado](https://kirandulasok-a-costa-del-sol-rol.hu/wp-content/uploads/2022/05/18-05-14-Medina-Sidonia.pdf#page=2). Street View no se pudo abrir.
- **Cambios.** [Vista anterior](desarrollo/referencias/punto-antes-0.32.0.jpg) y [nueva vista](desarrollo/referencias/punto-foto-0.32.0.jpg) desde las coordenadas de Antonio. Gradas de piedra, cuatro columnas y togado, [Moeve](desarrollo/referencias/punto-moeve-0.32.0.jpg), rampas, fachadas, palmeras, cruces peatonales y tres coches. El plano y las colisiones comparten el nuevo contorno. Los 21 tramos complementarios se cargan al iniciar sin regenerar la cartografía. La altura de la fuente, los frentes y el mobiliario son estimaciones visuales.
- **Verificación.** `npm test` comprueba 159 tramos, 114 destinos, 8 coches y el carril de la estación. Se simulan dos vueltas por combinación de 4, 7 y 10 m/s con 30 y 60 imágenes por segundo. `npm run build` y `md5sum` comprueban los dos HTML. Vistas de Three.js con Mesa por software. Pendiente contrastar las caras no visibles en las fotos con panorámicas y probar en móvil físico.

### El Show de Tapas frente al torreón de la Fuente Salada · 20 de diciembre de 2026 · versión 0.32.1

- **Referencias.** Antonio aportó `FOTOS/showtapas.png`, captura de Street View de noviembre de 2024 tomada hacia El Punto. La ubicación se contrastó con [El Show](https://www.openstreetmap.org/node/4793996021), el [paso peatonal](https://www.openstreetmap.org/node/10574981652), la vía 228365425, la muralla 188035973 y las parcelas del Catastro. La estación mantiene el aspecto actual de `moeve.jpg`. Los originales quedan fuera del juego.
- **Modelo.** [Antes](desarrollo/referencias/show-antes-0.32.1.jpg) y [después](desarrollo/referencias/show-salada-0.32.1.jpg) con idéntica cámara, 49° verticales y 76 cm sobre la vista a pie. En `alamo.js` se sustituye el bar de la parcela 674 por una vivienda y se modelan las carpinterías, veladores y farol en las aristas 680/0 y 679/6. En `pastora.js` las [seis mesas](desarrollo/referencias/show-mesas-0.32.1.jpg) pasan al otro lado de Salada, junto al torreón. Se añaden aceras, bordillos, adoquines y paso de peatones. Se corrige la altura del muro y se retira de `punto.js` el volumen que lo atravesaba.
- **Visita.** En el mapa, «Salada hacia El Punto» reproduce la [bajada](desarrollo/referencias/show-juego-0.32.1.jpg). «El Show de Tapas» mira a la [fachada](desarrollo/referencias/show-fachada-0.32.1.jpg). «Fuente Salada» mantiene la vista hacia la puerta. [Vista hacia el arco](desarrollo/referencias/show-arco-0.32.1.jpg).
- **Verificación.** `npm test` comprueba los 116 destinos, las mesas y veladores, el espacio libre en la ubicación anterior, la continuidad del paso y los apoyos sobre las losas, además de los dos sentidos de Salada. `npm run build` y `md5sum` para los dos HTML. Vistas con Three.js y Mesa. Pendiente medir el ancho exacto del local y el desnivel de la terraza, y comprobar en móvil físico.

### Doce historias que empiezan al preguntar · 20 de diciembre de 2026 · versión 0.33.0

- **Encargo y fuentes.** Antonio pidió que las preguntas dieran lugar a muchas misiones. Los diálogos son de ficción y utilizan los comerciantes, las calles y los elementos ya modelados en el juego. No ha cambiado la cartografía.
- **Partida.** Seis historias nacen al preguntar a viandantes y seis en los tres comercios. Hay 13 intervenciones con comerciantes y 14 investigaciones en los 27 pasos. El cuaderno guarda rumores aunque las tres plazas estén ocupadas y permite dejar una historia para después. Solo ofrece la ruta a la pista actual de una misión aceptada. Las tres misiones anteriores siguen disponibles en orden.
- **Comprobación.** `npm test` simula los diálogos, las rutas de las doce historias, la selección de dos pistas en El Punto, el guardado, los errores y los reintentos. `npm run build` y `md5sum` verifican los dos HTML idénticos. [Diálogo con Carmen y primera pista en San Juan](desarrollo/referencias/san-juan-preguntas-0.33.0.html), vistas estáticas obtenidas del diario con Node. Chromium local no pudo inicializarse en el entorno de pruebas. Queda probar el flujo completo en WebGL 2 y en móvil físico.

### Álbum de Tridonia y progreso en las conversaciones · 20 de diciembre de 2026 · versión 0.34.0

- **Fuentes.** 100 adaptaciones del banco local de Antonio `antiguo tridonia/TrivialMedina.xlsx`, hoja `TrivialMedina.csv`. El [inventario](desarrollo/TRIDONIA.md) enlaza cada misión con sus filas y agrupa las otras 291 por escenario o motivo de revisión. Se conservan las claves del juego original. No se ha hecho una revisión historiográfica independiente. El Excel, las imágenes y las listas de colaboradores se mantienen fuera del repositorio.
- **Partida.** 25 misiones nuevas agrupadas en seis colecciones y un desenlace. Cada encargo enlaza dos paradas, con pistas opcionales, respuestas persistentes y repaso. Hay 40 misiones en total. El cuaderno separa pendientes y completadas, muestra rangos, contactos y el álbum. Los bocadillos del mundo distinguen conversaciones nuevas y pistas activas. Se han añadido seis colores de camiseta, gorra de oro y traje de gala. Sin cambios de cartografía.
- **Pruebas.** `npm test` comprueba las rutas anteriores, 50 paradas del álbum, 100 preguntas con fallo y reintento, ocultación de capítulos bloqueados, guardado, vestuario, 40/40 e inventario completo. `npm run build` y `md5sum` verifican los HTML idénticos. [Vistas de la Alameda y el álbum](desarrollo/referencias/alameda-tridonia-0.34.0.html) generadas con los estados del diario en Node. Queda contrastar el tamaño de las señales y la legibilidad del álbum en WebGL 2 y móvil físico.

### Calzadas y aceras de toda la red · 20 de diciembre de 2026 · versión 0.35.0

- **Fuentes.** Ejes de OpenStreetMap, huellas del Catastro en `barrio.json`, ramales de `punto.js`, relieve MDT02 y escenas ya modeladas. No se han regenerado los extractos originales ni cambiado sus identificadores. Se estiman los materiales y anchuras sin documentar.
- **Cambios.** Pavimentos recortados por fachada y pendiente, plataformas peatonales enrasadas, bordillos, rigolas y rejillas. Se cierran 546 huecos entre calles y fachadas. Pies y ruedas se apoyan sobre las aceras. [Varos antes](desarrollo/referencias/varos-antes-0.34.0.jpg) y [después](desarrollo/referencias/varos-0.35.0.jpg). [Vistas y procedimiento](desarrollo/README.md#calzadas-y-aceras).
- **Pruebas.** `python3 calzadas.py` valida la cobertura de los 159 tramos. `npm test` comprueba 50.472 puntos, 390.540 triángulos de pavimento, los 116 destinos, la conducción y las 40 misiones. `npm run build` y `md5sum` comprueban los dos HTML idénticos. Vistas de día y noche en Mesa. Queda por contrastar con fotografías cada sección estimada y medir el rendimiento en móvil físico.

### Ruinas y visita del Cerro del Castillo · 20 de diciembre de 2026 · versión 0.36.0

- **Fuentes.** [Turismo de Medina Sidonia](https://turismomedinasidonia.es/arte-y-cultura/patrimonio-historico/castillo), sus fotografías, la descripción del castellum de Montañés y Loza, el anuncio de reparación de 2024, el MDT02 y la geometría de OpenStreetMap ya incluida. El [cuaderno de trabajo](desarrollo/CASTILLO.md) recoge los enlaces y las estimaciones. Se mantienen los identificadores originales.
- **Modelo.** [Antes](desarrollo/referencias/castillo-acceso-antes-0.35.0.jpg) y [después](desarrollo/referencias/castillo-acceso-0.36.0.jpg) desde el mismo acceso. [Planta](desarrollo/referencias/castillo-planta-0.36.0.jpg) y [vista elevada](desarrollo/referencias/castillo-conjunto-0.36.0.jpg). El foso se integra en el terreno. Se distinguen sillería, tapial y mampostería, dos series de depósitos, aljibes, torres huecas, hornacina y vegetación. La entrada norte queda abierta.
- **Visita.** Las pasarelas siguen el camino existente y añaden un ramal al mirador. Cinco atriles y cinco [destinos](desarrollo/README.md#cerro-del-castillo) con encuadre en primera persona. El mapa y el minimapa muestran el recinto, los depósitos y el recorrido. Se conservan el quinto sello, las ocho esparragueras y los guardados.
- **Validación.** `npm test` supera 50.472 puntos de 159 tramos, los 121 destinos, 1.110 celdas y 36 triángulos de pasarela, el foso, las colisiones, las matas, la conducción y las 40 misiones. `npm run build` y `md5sum` dan dos HTML idénticos. Comprobación visual en Mesa a 1280 × 720. Pendiente cotejar las medidas interiores, el trazado superior y el estado de la torre oeste con fotos fechadas después de las obras, además de probar en móvil físico.

### Santiago el Mayor, exterior y visita interior · 21 de diciembre de 2026 · versión 0.37.0

- **Referencias.** [Turismo municipal](https://turismomedinasidonia.es/arte-y-cultura/patrimonio-eclesiastico/santiago-el-mayor), [Hermandad del Nazareno](https://nazarenomedinasidonia.blogspot.com/p/parroquia-de-santiago-el-mayor.html) y [Guía de Cádiz](https://www.guiadecadiz.com/sites/default/files/cultura/La_Janda/Medina_Sidonia/IGLESIA_DE_SANTIAGO/iglesia-de-santiago-.jpg). El [registro](desarrollo/SANTIAGO.md) separa las referencias del trabajo de interpretación y conserva los encuadres reproducibles.
- **Exterior.** [Antes](desarrollo/referencias/santiago-portada-0.36.0.jpg) y [después](desarrollo/referencias/santiago-portada-0.37.0.jpg) desde el mismo punto. Actualizados el azulejo, los relieves, las hojas y sus herrajes, los faroles, las rejas de la sacristía, las tejas y el [campanario](desarrollo/referencias/santiago-torre-0.37.0.jpg).
- **Interior.** [Tres naves](desarrollo/referencias/santiago-nave-0.37.0.jpg), arcos apuntados, capiteles, [artesonado](desarrollo/referencias/santiago-artesonado-0.37.0.jpg), púlpito de hierro, bancos, sillería, pila, lámparas y capillas. Cinco peldaños hasta el [presbiterio](desarrollo/referencias/santiago-presbiterio-0.37.0.jpg), bóvedas, quince pinturas interpretadas y [camarín del Nazareno](desarrollo/referencias/santiago-nazareno-0.37.0.jpg). Acceso continuo a pie desde Torreón, sin cambiar los datos del relieve ni las calles. La torre y la sacristía conservan solo el exterior.
- **Visita.** Cuatro destinos interiores y dos exteriores. Buscar **Interior de Santiago**, **Retablo mayor**, **Púlpito** o **Nazareno**. Las hojas se abren desde ambos lados. Tocar el edificio mantiene el destino exterior. Las misiones y sus condiciones de descubrimiento se conservan.
- **Pruebas.** `npm test` supera el recorrido de 125 destinos, las 952 celdas interiores conectadas, las dos hojas, el acceso, las tres naves, las cinco gradas, las colisiones, 50.472 muestras de los 159 tramos, los coches y las 40 misiones. `npm run build` y `md5sum` dan dos HTML idénticos con MD5 `fe809b07349fc054daab496de63ae9c3`. Inspección 3D local con Three.js y Mesa/EGL. Pendientes el rendimiento en móvil real y el ajuste con medidas y vistas inversas, especialmente coro y capillas.

### Santiago, entrada por el sur y plazuela al oeste · 21 de diciembre de 2026 · versión 0.38.0

- **Referencia.** Antonio identificó la orientación correcta. En FOTOS, `santiago1.jpg` fija la esquina y los árboles, `santiago2.jpeg` y `santiago3.jpg` la portada y el patio y `santiago4.png` la vista desde el oeste por Torreón. Se mantienen privadas las cuatro referencias. [Cuaderno](desarrollo/SANTIAGO.md) y [comparativa de cinco encuadres](desarrollo/referencias/santiago-0.38.0.html).
- **Geometría.** El muro de [poniente](desarrollo/referencias/santiago-plazuela-0.38.0.jpg) cierra el acceso anterior. Cuatro ventanales con frontones ocres, cubierta transversal y postigo cerrado. En [Torreón](desarrollo/referencias/santiago-torreon-0.38.0.jpg) hay bancos, farolas, contenedores, alcorques y paso de peatones. El [patio](desarrollo/referencias/santiago-azulejo-0.38.0.jpg) tiene tapia calada, reja abierta y coníferas. La [portada sur](desarrollo/referencias/santiago-sur-0.38.0.jpg) reúne frontón partido, escudos, relieve ecuestre, batientes claveteados, azulejo y faroles. Se han añadido dos coches conducibles sin cambiar los índices de guardado y se ha alineado la luneta trasera con sus montantes.
- **Recorrido.** La iglesia y el patio quedan a −14,55 m, con recorte del suelo en dos rectángulos. La puerta abre desde ambos lados y conduce a la Epístola. En **M**, **Plazuela de Santiago** lleva al oeste, **Iglesia de Santiago** a la calle al sur, **Patio de Santiago** cruza la reja e **Interior de Santiago** entra hasta el pasillo central. El mapa y las misiones remiten al acceso sur. Se mantienen el Catastro y los ejes viales.
- **Pruebas.** Inspección local de las vistas diurnas y nocturnas de Three.js con Mesa/EGL. `npm test` supera 1.050 celdas comunicadas de Santiago, ruta de ida y vuelta por la reja, colocación del azulejo, giro de las hojas, continuidad del pavimento, 126 destinos, 50.472 muestras de los 159 tramos, diez coches y las 40 misiones. `npm run build` y `md5sum ../Medina.html ../index.html` dan dos archivos idénticos con MD5 `ffad368b9aa75e04213c5fcf3f3f15ad`.
- **Pendiente.** Confirmar con medidas el fondo del patio y las alturas. Revisar la vegetación actual, la disposición del crucifijo y la mesa en el coro y el encuadre en un móvil físico.

### Plazuela de Santiago nivelada, muro y bancos · 21 de diciembre de 2026 · versión 0.39.0

- **Referencias.** La vista local `FOTOS/santiago4.png` con la iglesia al fondo fija la calle baja a la izquierda y la fila de contenedores; `santiago1.jpg` enlaza la acera con la subida al patio. Vistas nuevas: [plazuela](desarrollo/referencias/santiago-plazuela-0.39.0.jpg), [Torreón](desarrollo/referencias/santiago-torreon-0.39.0.jpg), [llegada oeste](desarrollo/referencias/santiago-torreon-oeste-0.39.0.jpg), [muro](desarrollo/referencias/santiago-muro-0.39.0.jpg) y [esquina](desarrollo/referencias/santiago-esquina-0.39.0.jpg). [Cuaderno](desarrollo/SANTIAGO.md) con medidas y encuadres.
- **Plataforma y acerado.** [rasanteSantiago.js](desarrollo/rasanteSantiago.js) fija el llano a −15,95 m entre u = −15,05 y 0, la rampa oeste del 20,7 % y la huella que separa los dos ramales de Torreón. [calzadas.py](desarrollo/calzadas.py) regenera [calzadas.json](desarrollo/calzadas.json) descontando `footprint` y `santiagoRing` de la superficie común, sin el antiguo polígono de la plazuela, y conserva las aceras de enfrente y el cruce ante el patio.
- **Muro, bancos y mobiliario.** [plazuelaSantiago.js](desarrollo/plazuelaSantiago.js) construye la plataforma de losas partida en u = −15,05, el muro norte con zócalo de piedra, enfoscado de cal, albardilla y colisión, el borde de piedra sur y el chaflán, y el paso de peatones. Dos bancos de forja se apoyan en el borde norte (u = −12,72 y −6,19) mirando a la plazuela; el tercero permanece al sureste. Los dos coches de `santiagoParking` se recolocan en la calle sur (u = 3,70 y 20,50) fuera de la plataforma reservada y de los encuadres.
- **Pruebas.** `npm test` supera la plataforma nivelada y su rampa, el muro que impide el salto a la calle baja, la reserva de coches, el paso a la acera, las 1.050 celdas comunicadas de Santiago, los 126 destinos, los 50.472 puntos de los 159 tramos, los diez coches y las 40 misiones. `npm run build` y `md5sum ../Medina.html ../index.html` dan dos HTML idénticos con MD5 `99d19f4d5e3158f4a17ba4ba09c42cc9`. Vistas inspeccionadas en Chrome sin interfaz con SwiftShader.
- **Pendiente.** Contrastar con medidas el ancho real del muro y de los bancos, la posición de los contenedores y el remate del vértice oeste; probar el recorrido en un móvil físico y revisar el resto de vistas del interior con nuevas fotos.

## 5. Trabajo pendiente y continuidad

Orden sugerido para próximas sesiones, sujeto a las prioridades de Antonio.

1. **Revisión visual.** Probar el teclado táctil y la selección en el plano desde un móvil. Recorrer la Alameda, el pasadizo del Ayuntamiento, la subida por San Juan y Atahona, el Arco de Belén, Santa María y el acceso al castillo. Probar ambas cámaras y contrastar el mapa con lo que se ve al caminar.
2. **Correcciones locales.** Anotar cada discrepancia con calle, cruce, ID OSM, fuente y resultado esperado. Añadir a `testtail` un punto que deba permanecer abierto o cerrado cuando corresponda.
3. **Relieve.** Contrasta con fotografías o mediciones las pendientes transversales de Altamirano, las escaleras de Atahona y Cilla y la entrada de Santa María. Para corregir un tramo modifica el ajuste en el importador, regenera el recorte y revisa la continuidad del suelo.
4. **Fachadas.** Continuar el contraste con fotografías de referencia de cada calle (Atahona ya se tomó como modelo en la 0.4), y revisar comercios, rótulos y detalles singulares.
5. **Misiones futuras.** Al mejorar una zona consulta la [reserva de Tridonia](desarrollo/TRIDONIA.md#reserva-para-escenarios-nuevos) y registra las filas que se incorporen. El jugador debe descubrir el destino y la solución preguntando a los personajes o hallando pistas en el entorno. El cuaderno solo mostrará el encargo inicial y la investigación en curso; el marcador y «Ir al objetivo» aparecerán cuando se descubra la pista. Criterio completo en el [README de desarrollo](desarrollo/README.md#criterio-obligatorio-para-misiones-futuras-descubrimiento-por-el-jugador).

Al terminar una sesión que cambie el juego, actualiza este índice con la fecha, versión, cambios, fuentes nuevas, pruebas ejecutadas y siguiente comprobación pendiente. Distingue lo comprobado en navegador de lo simulado.

Obra derivada de MDT02-cob2 2015-2021 [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/) [scne.es](https://www.scne.es/). Recorte, reproyección y adaptación de la [hoja 1069-II del IGN](https://centrodedescargas.cnig.es/CentroDescargas/detalleArchivo?sec=11275646). Edificios adaptados de la [Dirección General del Catastro](https://www.catastro.hacienda.gob.es/webinspire/). Datos viarios © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright) bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Three.js se distribuye con su licencia MIT dentro del HTML.
