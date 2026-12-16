# Medina Sidonia · La ruta de los cinco sellos

Abre **Medina.html** en la carpeta superior con un navegador con WebGL 2. El juego funciona sin conexión. Pulsa **M** para ver el callejero y **G** para seguir la ruta. Al recargar se reinicia la partida. El [índice del proyecto](../INDICE.md) recoge las decisiones y comprobaciones pendientes.

## Geografía de la versión 0.3

Las calles, las escaleras, varias plazas, las hileras de árboles de la Alameda y las murallas proceden de [OpenStreetMap](https://www.openstreetmap.org/#map=17/36.4572/-5.9264). El origen es el centroide de la Alameda. X crece hacia el este y Z hacia el sur, en metros. Las calles del perímetro terminan en el límite del juego.

Las plantas y el número de pisos proceden del conjunto de edificios INSPIRE BU del Catastro. El archivo municipal incluye partes de edificio con distinto número de plantas sobre rasante. El juego conserva ese detalle y los huecos interiores. El mapa usa tonos más oscuros para las partes con más plantas. Los monumentos tienen modelos propios. Las Caballerizas del Duque y los depósitos conservan sus contornos de OpenStreetMap con alturas estimadas.

El terreno es sintético. Se asignan 3,25 m por planta más un remate de 35 cm, con cubierta horizontal sobre la cota más alta del contorno. Las fachadas, los huecos de ventanas y puertas, las cubiertas y el mobiliario son recreaciones. La franja peatonal se calcula a partir de las anchuras de referencia y se recorta contra las fachadas. El paseo usa una cuadrícula de medio metro y las distancias son horizontales y aproximadas.

## Mantenimiento

En esta carpeta instala las dependencias con `npm install`. Para modificar el juego usa `main.js` y `page.html`. Ejecuta `npm test && npm run build` para verificar los recorridos y regenerar el HTML. Las pruebas sustituyen el renderizador, comprueban las cubiertas y los pasos y simulan la misión a cinco frecuencias de imagen.

Para modificar la cartografía se necesita Python 3 con Shapely 2.1. Los dos extractos locales bastan para reconstruir el juego sin descargar nada.

1. `centro.json` contiene las vías de OpenStreetMap. Solo para renovarlo, exporta la zona (oeste −5.930450, sur 36.454332, este −5.920472, norte 36.460070) y ejecuta `python3 importar_osm.py /ruta/map.osm`. Revisa los identificadores y coordenadas de las correcciones manuales de `barrio.py`.
2. `edificios.json` contiene el recorte local del Catastro. Para renovarlo descarga [Medina Sidonia, código 11023](https://www.catastro.hacienda.gob.es/INSPIRE/Buildings/11/11023-MEDINA%20SIDONIA/A.ES.SDGC.BU.11023.zip) y ejecuta `python3 importar_catastro.py /ruta/A.ES.SDGC.BU.11023.zip`. Repite este paso si cambia el origen de la Alameda. El importador lee solo `buildingpart.gml`, descarta partes con cero plantas sobre rasante y agrupa las restantes por edificio y número de plantas. Transforma EPSG:25830 al plano local y recorta la zona con margen. Los identificadores locales son correlativos y pueden cambiar entre importaciones.
3. Ejecuta `python3 barrio.py` para regenerar `barrio.json`. En `houses` cada registro contiene el anillo exterior, los índices de lados con fachada, las plantas, los anillos interiores y el identificador local. Los identificadores negativos corresponden a vías de OpenStreetMap. El polígono `paving` alimenta el pavimento, las colisiones y el mapa.
4. Ejecuta pruebas y compilación. Verifica también en el navegador los dos pasos cubiertos y las calles estrechas. Si los edificios o las vías cambian, contrasta de nuevo el extremo de Fermín Salvochea, las escaleras de Atahona y el frente del mercado en San Juan.

## Créditos

- Datos viarios y elementos urbanos © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
- Datos originales de edificios © Dirección General del Catastro, Ministerio de Hacienda, autora y titular. [Servicios INSPIRE](https://www.catastro.hacienda.gob.es/webinspire/), conjunto BU de Medina Sidonia, edición del catálogo de 21 de agosto de 2026. [Condiciones de uso](https://www.catastro.hacienda.gob.es/webinspire/documentos/Licencia.pdf). El juego incorpora una adaptación para la escena 3D. El ZIP original queda fuera del proyecto.
- Referencia histórica en la [guía de La Janda](https://www.turismodelajanda.es/images/GUIAS/Guia_PASEATE.pdf). Three.js se incluye bajo licencia MIT en el HTML.
