# Medina Sidonia · La ruta de los cinco sellos

Abre **Medina.html** en la carpeta superior con un navegador con WebGL 2. El juego funciona sin conexión. Pulsa **M** para ver el callejero y **G** para seguir la ruta. Al recargar se reinicia la partida. El [índice del proyecto](../INDICE.md) recoge las decisiones y comprobaciones pendientes.

## Callejero interactivo

Pulsa **M** o toca el minimapa. Escribe parte de un nombre, con o sin tildes, y elige una sugerencia. También puedes tocar una calle del plano. El mapa muestra el recorrido, la subida y la bajada acumuladas y el perfil de altitud. Su escala vertical cambia en cada trayecto. Para probarlo desde el inicio, busca «castillo» y elige **El castillo**. El juego calcula unos 603 m de recorrido hasta el sello.

**Ir a pie** deja el movimiento en tus manos. **Paseo automático** sigue la ruta hasta el destino elegido. Las flechas sobre el suelo se pueden desactivar. Los sellos recogidos durante el desvío cuentan. Al llegar, el paseo se detiene y el mapa vuelve a señalar el siguiente sello pendiente. Puedes cancelar el desvío antes con **Volver a la ruta de los sellos**.

El buscador elige un punto transitable cerca del centro del tramo más largo de cada calle. El toque en el mapa busca paso hasta 8 m alrededor, con preferencia por el interior de la calle. Los cinco sellos tienen prioridad en un radio de 6 m. Si no hay paso cercano, se conserva la selección anterior. Las rutas y los desniveles son estimaciones dentro del escenario.

## Geografía de la versión 0.12.2

Las calles, las escaleras, varias plazas y las murallas proceden de [OpenStreetMap](https://www.openstreetmap.org/#map=17/36.4572/-5.9264). El origen es el centroide de la Alameda. X crece hacia el este y Z hacia el sur, en metros. Las calles del perímetro terminan en el límite del juego.

Las plantas y el número de pisos proceden del conjunto de edificios INSPIRE BU del Catastro. El archivo municipal incluye partes de edificio con distinto número de plantas sobre rasante. El juego conserva ese detalle y los huecos interiores. El mapa usa tonos más oscuros para las partes con más plantas. Los monumentos tienen modelos propios. Las Caballerizas del Duque y los depósitos conservan sus contornos de OpenStreetMap con alturas estimadas.

Se asignan 3,25 m por planta más un remate de 35 cm, con cubierta horizontal sobre la cota más alta del contorno. Las fachadas, los huecos de ventanas y puertas, las cubiertas y el mobiliario son recreaciones. La franja peatonal se calcula a partir de las anchuras de referencia y se recorta contra las fachadas. El paseo usa una cuadrícula de medio metro. La distancia indicada suma las longitudes de los tramos en tres dimensiones.

## La Alameda

Se consultaron panorámicas de Google Street View de noviembre de 2024 del [Ayuntamiento](https://www.google.com/maps/@?api=1&map_action=pano&pano=whUzDEyRHRWtyl1BPkS9PA&heading=140&pitch=0&fov=75), [extremo norte](https://www.google.com/maps/@?api=1&map_action=pano&pano=UqlVY2Z_bm-AJoan5O8HfA&heading=159&pitch=0&fov=75), [lado oeste](https://www.google.com/maps/@?api=1&map_action=pano&pano=Z2Puj9c9PcHcY8mh5SciMQ&heading=140&pitch=0&fov=75) y [lado este](https://www.google.com/maps/@?api=1&map_action=pano&pano=gfZh17wYKCbg82049nND0w&heading=330&pitch=0&fov=75). El juego genera las texturas y los modelos localmente. Funciona sin descargar imágenes ni consultar Google Maps. Los comercios y el mobiliario son recreaciones aproximadas.

En `main.js`, el perímetro de la isla OSM `186301296` se divide en tramos con cuatro accesos. En `alameda.js`, `promenade` reparte los árboles y bancos dentro de esos tramos y comparte la geometría de las copas entre todos los árboles. El plano dibuja esas mismas posiciones. Las líneas de árboles de `barrio.json` quedan como referencia. Las semillas fijas de `main.js` conservan la distribución previa de los detalles en el resto del pueblo.

Los identificadores de `plazaFronts` corresponden al recorte actual del Catastro. Al renovarlo, revisa las orientaciones y comprueba que los miradores, toldos, mesas y bolardos de `frontage` siguen alineados con sus fachadas. En `townHall` el eje local positivo de la fachada apunta al oeste. Mantén despejado el último arco y comprueba el pasadizo de la vía `289203475`.

## Plaza de Abastos

[mercado.js](mercado.js) sustituye la manzana genérica del mercado. Al actualizar Catastro, comprueba el identificador local 21 y el orden de los 14 vértices. Los vértices 6 a 9 delimitan el zaguán. La orientación del eje local sigue la línea entre sus dos esquinas exteriores. En `marketPoint(u,d)`, `u` aumenta hacia Atahona y `d` hacia San Juan. El centro del patio está en (0, −13,85) en estas coordenadas.

La cota de `marketFloor` sigue una rampa desde la verja hasta el pavimento interior. `surface` la incorpora al movimiento, la cámara y las rutas sin modificar la malla del MDT02. La rejilla solo se abre dentro del patio y el corredor de entrada. Los pilares, las mesas y el mobiliario exterior se añaden antes de guardar `groundGrid`. Al cambiar las dimensiones, revisa el contorno `marketPatio`, los obstáculos y los recorridos de los dos peatones en `main.js`.

Usa **M** y busca **mercado** o **Abastos** para probar el recorrido. Con **C** puedes comprobar el rótulo desde la calle y la cubierta desde el patio. Las [referencias de la versión 0.12](../INDICE.md) documentan la interpretación del interior.

## Iluminación

El botón bajo el minimapa y **L** recorren los tres ambientes de [luz.js](luz.js). El cambio es manual. Cada ambiente modifica el cielo, la niebla, la luz hemisférica, la dirección de las sombras y la intensidad del alumbrado. El sol y la luna siguen direcciones artísticas fijas.

- `lit` marca los cristales de los faroles, apliques, escaparates y ventanas. `piece` los agrupa por tipo en cajas instanciadas. `windowPane` elige interiores encendidos a partir de las coordenadas, sin alterar la semilla del escenario.
- `bake` prepara al arrancar una textura RGBA de 1024 × 1024 (4 MiB) con el alcance del alumbrado y la cota del terreno. `illuminate` la consulta en coordenadas del mundo sobre materiales Lambert. La luz local se atenúa con la distancia y con la altura. Es una aproximación que puede atravesar muros delgados. Solo la luz direccional proyecta sombras.
- `lanternGlow` agrupa los halos en una sola llamada de dibujo y los oculta de día. Las sombras se actualizan al cambiar la iluminación y cuando el jugador se aleja más de 23 m de la referencia anterior.
- Al cambiar de versión de Three.js, revisa `project_vertex` y `opaque_fragment` en el material Lambert. Comprueba en WebGL 2 el cambio de ambiente con el mapa cerrado y el funcionamiento del buscador al escribir la letra L.

## Conducción

Los cinco coches del anillo de la Alameda están en `parking` en [coches.js](coches.js). La orientación se mide en radianes desde +Z hacia +X. `vehicle` coloca el coche en el relieve y `drive` aplica aceleración, frenada y dirección con subpasos de hasta 1/120 s. El límite de juego es 11 m/s hacia delante y 4,25 m/s hacia atrás. La cámara de capó se activa con C y también cuando no cabe la cámara exterior.

- **Maniobras.** La carrocería ocupa unos 3,46 × 1,50 m. El centro del coche debe permanecer en suelo pavimentado y dentro del mapa. Los bordes fijos y las huellas orientadas de otros coches se comprueban con cada avance. Evita usar `free` para el coche porque la rejilla peatonal redondea las posiciones y añade margen de paso. Si la rejilla tapa el centro del vehículo, `updatePath` busca una celda cercana para iniciar la ruta a pie.
- **Roces.** Si se bloquea el giro, se prueba un avance recto y pequeñas correcciones de dirección a velocidad reducida. Todas pasan por `collision`. Si ninguna cabe, `blocked` guarda el sentido del último impacto y `blockedBy` identifica el obstáculo en pantalla hasta el siguiente desplazamiento. El volante sigue respondiendo en parado.
- **Acción o E.** En `main.js`, `boarding` guarda un destino temporal si no hay ningún coche al alcance. Se elige el acceso libre más cercano en línea recta y se llega por el grafo peatonal. Acción, las flechas o abrir el mapa cancelan el acercamiento. `driving` apunta al vehículo activo. El marcador y los sellos son independientes.
- **Circulación.** `traffic` usa los polígonos que dibujan calles, plazas, adoquines de la Alameda y el cruce de San Juan con Atahona. `pavedArea` aplica la regla par-impar en cada capa y se admite la unión de las capas. Al añadir pavimentos, incluye sus anillos en `traffic`. Los ejes de OSM y sus anchuras aproximadas dejaban huecos al maniobrar. Las calles peatonales pavimentadas como San Juan son accesibles en el juego. La plataforma elevada, el mercado y los peldaños quedan reservados al paseo mediante `lanes.reserve`. La línea verde y el perfil son peatonales. El juego no comprueba sentidos únicos ni restricciones de tráfico reales.
- **Aparcamiento.** `groundGrid` conserva la geometría fija. `refreshGrid` añade las huellas de los coches aparcados y vuelve a comprobar la conexión con la Alameda. `leaveCar` busca espacio libre y evita dejar inaccesibles destinos del directorio, sellos o la marca elegida. R devuelve coches y jugador al inicio y conserva los sellos. Recargar reinicia la partida.
- **Luz.** `headlights` en [luz.js](luz.js) orienta el haz delantero con el coche al atardecer y de noche. Las luces de freno y marcha atrás se controlan en el modelo.

## Relieve

El terreno procede del MDT02 del IGN, segunda cobertura, hoja 1069-II de 2020. La altitud aproximada del origen es 259,18 m. El juego conserva Y = 0 en ese punto y muestra también la altitud estimada. El sello del castillo está unos 71,2 m más alto. Las cotas corresponden a los puntos del juego.

El importador reutiliza la proyección local del Catastro. Suaviza el terreno con un filtro gaussiano de 1,5 m de desviación típica y lo remuestrea en el plano local. En las calles estima el perfil longitudinal a partir de sus ejes, atenúa la inclinación transversal y funde el resultado con el terreno circundante. Las escaleras, los bordillos, los pasos cubiertos y las entradas son aproximaciones que requieren contraste local.

La malla tiene 257 × 257 nodos a 2 m entre X = −136 y 376 y Z = −320 y 192. En los márgenes se añaden 32 muestras por lado con un paso de 8 m. El campo `cm` contiene las alturas relativas en centímetros, por filas de norte a sur, en enteros de 16 bits con signo y orden little-endian codificados en Base64. La resolución de almacenamiento es independiente de la precisión topográfica.

## Mantenimiento

En esta carpeta instala las dependencias con `npm install`. Para modificar el juego usa `main.js`, `coches.js`, `mercado.js`, `alameda.js`, `luz.js`, `callejero.js` y `page.html`. Ejecuta `npm test && npm run build` para verificar los recorridos y regenerar el HTML. Las pruebas sustituyen el renderizador, comprueban las cubiertas y los pasos y simulan la misión a cinco frecuencias de imagen. También prueban el buscador y el recorrido hasta los 59 destinos del directorio.

Para modificar la cartografía se necesita Python 3 con Shapely 2.1. Los extractos de calles, edificios y relieve se conservan en el proyecto. El GeoTIFF solo hace falta al repetir la importación del terreno.

1. `centro.json` contiene las vías de OpenStreetMap. Solo para renovarlo, exporta la zona (oeste −5.930450, sur 36.454332, este −5.920472, norte 36.460070) y ejecuta `python3 importar_osm.py /ruta/map.osm`. Revisa los identificadores y coordenadas de las correcciones manuales de `barrio.py`.
2. `edificios.json` contiene el recorte local del Catastro. Para renovarlo descarga [Medina Sidonia, código 11023](https://www.catastro.hacienda.gob.es/INSPIRE/Buildings/11/11023-MEDINA%20SIDONIA/A.ES.SDGC.BU.11023.zip) y ejecuta `python3 importar_catastro.py /ruta/A.ES.SDGC.BU.11023.zip`. Repite este paso si cambia el origen de la Alameda. El importador lee solo `buildingpart.gml`, descarta partes con cero plantas sobre rasante y agrupa las restantes por edificio y número de plantas. Transforma EPSG:25830 al plano local y recorta la zona con margen. Los identificadores locales son correlativos y pueden cambiar entre importaciones.
3. Ejecuta `python3 barrio.py` para regenerar `barrio.json`. En `houses` cada registro contiene el anillo exterior, los índices de lados con fachada, las plantas, los anillos interiores y el identificador local. Los identificadores negativos corresponden a vías de OpenStreetMap. El polígono `paving` alimenta el pavimento, las colisiones y el mapa.
4. Si cambian el origen o los ejes o anchuras de las calles, regenera `relieve.json` después de `barrio.json`. Descarga la [hoja 1069-II del IGN](https://centrodedescargas.cnig.es/CentroDescargas/detalleArchivo?sec=11275646) y usa Python 3.11 o posterior con NumPy, SciPy, Pillow y Shapely 2.1. Ejecuta `python3 importar_relieve.py /ruta/MDT02-ETRS89-HU30-1069-2-COB2.tif`. El importador guarda el nombre y la suma SHA-256 del GeoTIFF. Conserva el original fuera del repositorio.
5. Ejecuta pruebas y compilación. Verifica también en el navegador los dos pasos cubiertos y las calles estrechas. Si los edificios o las vías cambian, contrasta de nuevo el extremo de Fermín Salvochea, las escaleras de Atahona y el frente del mercado en San Juan.

## Créditos

- Datos viarios y elementos urbanos © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
- Datos originales de edificios © Dirección General del Catastro, Ministerio de Hacienda, autora y titular. [Servicios INSPIRE](https://www.catastro.hacienda.gob.es/webinspire/), conjunto BU de Medina Sidonia, edición del catálogo de 21 de agosto de 2026. [Condiciones de uso](https://www.catastro.hacienda.gob.es/webinspire/documentos/Licencia.pdf). El juego incorpora una adaptación para la escena 3D. El ZIP original queda fuera del proyecto.
- Obra derivada de MDT02-cob2 2015-2021 [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/) [scne.es](https://www.scne.es/). Recorte, reproyección y adaptación de la [hoja 1069-II del IGN](https://centrodedescargas.cnig.es/CentroDescargas/detalleArchivo?sec=11275646).
- Referencia histórica en la [guía de La Janda](https://www.turismodelajanda.es/images/GUIAS/Guia_PASEATE.pdf). Three.js se incluye bajo licencia MIT en el HTML.
