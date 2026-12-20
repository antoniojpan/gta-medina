# Cerro del Castillo de Medina Sidonia · Cuaderno de trabajo

20 de diciembre de 2026. Encargo de Antonio para la versión 0.36.0. Reproducir el conjunto visitable en ruinas con su restauración, respetando lo desaparecido. Conservar los progresos y el trazado de las misiones.

## Cómo retomar

Lee primero el último punto del [registro](#registro) y el protocolo de [AGENTS.md](../AGENTS.md). Trabaja desde las fuentes locales y compara con la rama remota antes de integrar. La base comprobada al comenzar es 0.35.0, commit [538f33c](https://github.com/antoniojpan/gta-medina/commit/538f33cac469adaf13e4d3b7bf52f0bbb8ef7524). Los dos HTML de partida tienen el mismo blob Git 34038b8b6b101914fa7d9ac343b3f55cb2e9612a. El historial local termina en 0.30.0 y el directorio .git es de solo lectura en esta sesión. El árbol de trabajo ya contenía entregas posteriores. No reemplazarlo por el HEAD local. Para publicar, verificar main y enviar únicamente los cambios del castillo sobre la base remota en un solo commit, con los dos HTML y las referencias.

## Evidencia y límites

- [Patrimonio Histórico municipal](https://turismomedinasidonia.es/arte-y-cultura/patrimonio-historico/castillo). Tres defensas superpuestas. Sillería de época romana, fragmentos de tapial islámico y mampostería con alambor de la fortificación ducal del XV. Se sabe que se entraba por el norte, pero la puerta se perdió. También desaparecieron los recrecidos almenados de 1925. No rehacerlos.
- [Montañés y Loza, Asido, IAPH](https://repositorio.iaph.es/bitstream/11532/362787/1/Asido_monta%C3%B1es_loza_ciudades_2022.pdf). Castellum de unos 60 × 40 m, contrafuertes en los costados largos, dos torres cuadrangulares salientes al sur. Foso en V parcialmente excavado al norte, sillares con E.
- [Consolidación urgente tras la DANA, noviembre de 2024](https://www.portaldecadiz.com/provinciacadiz/117169-comienza-la-restauracion-urgente-de-la-muralla-en-el-castillo-de-medina-sidonia-afectada-por-la-dana). Daños en el oeste. Falta un levantamiento posterior que permita precisar el remate reparado. Evitar inventar andamios o afirmar que sigue en obras.
- Fotos de Turismo examinadas como referencia visual, sin incrustarlas en el juego. [Lienzo abierto y hornacina](https://turismomedinasidonia.es/media/widgetkit/cerrodelcastillo2-927ab9f6bdb159d84b624232f5a2bccf.JPG), [torre hueca y giro de la pasarela](https://turismomedinasidonia.es/media/widgetkit/vistas-30242e6a5cabe516722b4a9176be8c5c.JPG), [barandillas de malla y mirador](https://turismomedinasidonia.es/media/widgetkit/visita-d517d60588c507f653e5a08e0f7ed0bb.JPG), [tabiques bajos y mortero de las cisternas](https://turismomedinasidonia.es/media/widgetkit/cisterna_1-2f010cba7b39489614e5a40be7dd0239.JPG) y [escarpes del foso](https://turismomedinasidonia.es/media/widgetkit/foso_1-eb1e9ea956ca7a197f07c617b89c557e.JPG). Piedra gris crema, coronas rotas, acero oscuro de postes finos, piso claro, vegetación baja en juntas y terraplenes.
- Las fuentes describen dos cisternas romanas de ocho y cinco depósitos, dos aljibes circulares al oeste y sur y otros dos rectangulares. Hay restos de la iglesia de Santiago en el exterior a la izquierda de la entrada. La disposición de detalle y la altura conservada de cada elemento requieren estimación.

## Referencia espacial y controles

- En barrio.json, monuments[3] es la huella OSM 186301308. walls[1] es el cierre exterior 1320132829, fuera del recinto principal. walls[2] corresponde al lienzo 1320132831 junto a la subida. Mantener walls[0] para Belén. No regenerar la cartografía.
- Marco local en metros, origen (254, 48.36), giro 15°. El eje u avanza al E-NE, v al S-SE. El MDT02 ya desciende en el foso y sitúa la plataforma alta en Y ≈ 74,5. El camino 1320132830 zigzaguea al norte y bordea la excavación por el oeste y el sur. Conservar sus 13 vértices, las ocho esparragueras y el quinto sello en (271, 78), Y ≈ 71,225.
- [Antes, desde la entrada](referencias/castillo-acceso-antes-0.35.0.jpg) en (258,8, 31,9), giro 0,26, inclinación 0,04 y campo de 73°. [Antes, desde el sello](referencias/castillo-sello-antes-0.35.0.jpg) en (271, 78), giro 1,45, inclinación 0,08 y campo de 68°. Ángulos de orientación en radianes.
- Antes de cerrar, desde desarrollo ejecutar `npm test && npm run build && md5sum ../Medina.html ../index.html`. Revisar en primera persona, tercera, mapa y paseo automático. Actualizar los dos README, INDICE, versiones, referencias, commit y despliegue.

## Vistas del juego

Referencias generadas en WebGL 2 con Mesa y la escena completa, a 1280 × 720 y sin la interfaz superpuesta. Coordenadas en metros, giro e inclinación en radianes del juego. El campo vertical se da en grados y el tiempo en segundos desde el amanecer. Las dos vistas elevadas son controles externos de la geometría. Las demás se pueden visitar a pie.

| Vista | X | Z | Giro | Inclinación | Campo | Tiempo | Elevación extra |
|---|---:|---:|---:|---:|---:|---:|---:|
| [acceso](referencias/castillo-acceso-0.36.0.jpg) | 258,8 | 31,9 | 0,26 | 0,04 | 73 | 310 | 0 |
| [sello](referencias/castillo-sello-0.36.0.jpg) | 271 | 78 | 1,45 | 0,08 | 68 | 214 | 0 |
| [cisternas](referencias/castillo-cisternas-0.36.0.jpg) | 276 | 79,5 | 0,04 | 0,27 | 63 | 124 | 0 |
| [mirador](referencias/castillo-mirador-0.36.0.jpg) | 282,5 | 55 | -1,51 | 0,195 | 63 | 96 | 0 |
| [foso](referencias/castillo-foso-0.36.0.jpg) | 264 | 44,5 | 1,64 | 0,24 | 63 | 285 | 0 |
| [oeste](referencias/castillo-oeste-0.36.0.jpg) | 273,5 | 93,5 | -0,96 | 0,16 | 63 | 135 | 0 |
| [torres](referencias/castillo-torres-0.36.0.jpg) | 289,5 | 110 | -2,36 | 0,18 | 63 | 93 | 0 |
| [panel](referencias/castillo-panel-0.36.0.jpg) | 257,8369 | 28,1379 | -1,2682 | 0,25 | 63 | 200 | 0 |
| [planta](referencias/castillo-planta-0.36.0.jpg) | 282,9964 | 56,1196 | 0,2618 | 1,32 | 63 | 111 | 76 |
| [conjunto](referencias/castillo-conjunto-0.36.0.jpg) | 293,3137 | 43,6235 | -0,4482 | 0,795 | 63 | 94 | 29 |

## Qué ajustar con las próximas fotos

1. Repetir las vistas de acceso, oeste y cisternas. Fotografiar las caras de las juntas y las reparaciones, con referencias de escala cuando sea posible.
2. En [castillo.js](castillo.js), retocar primero los perfiles de altura de `fortifications` y la alineación de `westArch`. Esas alturas se expresan respecto al origen de la Alameda. Ajustar los depósitos con `basins`, `tanks` y `wells`. Mantener la correspondencia de `gradeCastle` con los fondos.
3. En [fabricaCastillo.js](fabricaCastillo.js), los parámetros de `wall` controlan la anchura, los cambios de cota, el material, la inclinación del zócalo y el remate de consolidación. La textura y los volúmenes pequeños se construyen localmente con semillas propias.
4. Si cambia un giro, revisar el perfil del tablero en `walkways`, los soportes de `boards` y los encuadres de `castleViews`. El piso, la guía y la cámara comparten los triángulos. Las vallas cierran el paso y dejan al jugador recoger las matas contiguas. `plan` alimenta los dos mapas. La reserva para coches es independiente.
5. Conservar los dos HTML anteriores hasta comprobar la suite del código siguiente. En el repositorio remoto se conserva cada versión por su commit.

## Registro

1. Base remota contrastada, datos medidos y vistas de partida guardadas. Siguiente paso, módulo castillo.js, integración en main.js, controles de navegación y referencias nuevas. Los HTML iniciales siguen en 0.35.0.
2. Guardado fabricaCastillo.js. Contiene el sistema de coordenadas, seis materiales procedurales y mallas de lienzos con talud y perfiles de altura, piedras y morteros. Sintaxis comprobada. Pendiente aplicar las cotas al recinto, recorrido, enlace con el juego y validación visual.
3. Guardados los perfiles del recinto y los sondeos en castillo.js. Se conservan las huellas geográficas, con cotas locales estimadas para los lienzos y el arco rehundido occidental. Sintaxis comprobada. Siguiente paso, depósitos, pasarelas, suelo, integración y pruebas.
4. Guardados los depósitos, los dos aljibes circulares con reja, las pasarelas de visita y el ramal de subida al mirador. Los planos transitables usan los mismos triángulos que el tablero. Comprobar especialmente la boca del ramal, el acceso a cada mata y las cotas del primer depósito junto al giro. Falta integrar y validar.
5. Integración inicial guardada en main.js, castillo.js, fabricaCastillo.js y versiones. Los cuatro destinos están en el mapa y testtail espera 120 entradas. Falta probar, ajustar con vistas, añadir señalización y pruebas específicas, completar documentación y compilar para publicar. No dar por válidos los HTML hasta superar los controles.
6. Primera ejecución de npm test. Detectó un extremo de barandilla en la vía de servicio. Un barrido adicional localizó la esquina de la cisterna en el giro y el cierre justo sobre el último vértice. Ajustados el arranque, el rellano final y la primera serie de cámaras. En la primera revisión WebGL con Mesa las ocho matas son alcanzables y el ramal enlaza. Se aprecian coronas demasiado puntiagudas y poca irregularidad en piedra y terreno. En revisión.
7. Primera copia local jugable 0.36.0 compilada. npm test completo superado con los 120 destinos, 50.472 puntos, ocho matas, cinco sellos y las 40 misiones. El barrido del tablero cada 25 cm no detecta tierra que sobresalga. Quedan mejoras de detalle en piedra y vegetación, paneles, pruebas específicas y recompilar. No se ha publicado una versión parcial.
8. Segunda pasada visual guardada. La cubierta de piedra tiene un aparejo de lajas y ripios con cantos truncados. Se han rehecho la hornacina y las juntas de los tableros, la vegetación y el color del suelo. La versión compilada anterior sigue disponible mientras se revisan estos cambios.
9. Guardados los cinco paneles interpretativos con ilustraciones propias y nuevos encuadres de llegada. Revisar la lectura y la orientación desde el tablero, sobre todo en el panel central, y comprobar que ningún soporte interrumpe el paseo.
10. Añadido un quinto encuadre para el lienzo oeste. El directorio pasa a 121 destinos. Corregidos los soportes que tapaban letras en las placas, la posición del atril del foso y el borde de las cisternas. Los volúmenes principales del recinto se ven desde más lejos. Pendientes las pruebas con esta versión.
11. Guardadas las pruebas de la pasarela en testtail. Comprobados 1.110 puntos transitables a medio metro, los 36 triángulos del tablero, la cota del sello, las líneas de recogida, el foso, las colisiones y los paneles. Faltan cerrar el último detalle de piedra, generar vistas definitivas y repetir la suite y la compilación.
12. Suite completa de 121 destinos superada tras añadir los paneles. Última pasada de detalle en fuentes, con sillares biselados y E de cantero, cascotes al pie de los lienzos y tramos bajos de cimentación. Siguiente paso, revisar las vistas, verificar otra vez y compilar estos últimos cambios. La ubicación de la E y las cimentaciones es ilustrativa.
13. Se han guardado y compilado los cambios de las 121 llegadas. La inspección a 1280 × 720 ha revelado una marca de cantero invertida y dos superficies superpuestas en una jamba. Corregidas en fuentes junto con la rasante del trasdós del tapial y el detalle vegetal. Repetir compilación y capturas.

14. Copia local 0.36.0 terminada. Diez vistas nuevas y dos vistas anteriores en referencias. Se ha ejecutado la cadena completa de pruebas, compilación y comparación. Pasan los 159 tramos con 50.472 muestras, 121 destinos, cinco sellos, controles del castillo, conducción y 40 misiones. Los dos HTML tienen MD5 `230dcf0354499abdc7bae20bdb5df373`. El estado de la publicación debe comprobarse en [main](https://github.com/antoniojpan/gta-medina/commits/main/) antes de reintentar un envío. Si figura la versión 0.36.0 con esos HTML, no repetir la publicación. Quedan pendientes el contraste fotográfico de las estimaciones y la prueba en móvil físico.
