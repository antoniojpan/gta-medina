# Tridonia en Medina Sidonia

Guía de desarrollo de la versión 0.34.0. Incluye los destinos y los requisitos de las historias. Para jugar sin conocerlos, consulta el [README del juego](../README.md).

## Cómo progresa una partida

El cuaderno conserva las tres misiones principales y doce historias independientes de la 0.33.0. El álbum suma seis colecciones de cuatro encargos y un desenlace. Hay 40 misiones en total. El tutorial de los cinco sellos queda aparte. Puedes empezar por cualquiera de las seis colecciones, sin dinero ni sellos, y alternarlas. Cada capítulo abre una nueva pregunta en una conversación. El álbum no acepta encargos que no se hayan oído.

1. Acércate a una persona con **?** dorado y pulsa **E**. La **T** señala una pregunta de Tridonia. El color verde y el **!** dan prioridad a conversaciones de una misión activa. El ajuste de las flechas en **M** oculta esas señales. Los comercios conservan su bocadillo normal.
2. Una respuesta abre un rumor y deja una pista. Puedes aceptarlo o seguir conversando. Si ya hay tres encargos abiertos, búscalo en **J → Para después**. La misión principal activa ocupa una plaza. Puedes pausar cualquiera de las historias sin perder respuestas.
3. En cada parada hay dos preguntas. A pie, pulsa **Investigar** o habla con el comerciante y elige la frase de la misión. **Leer una pista** es opcional. Al fallar aparece una ayuda, sin perder aciertos. La segunda pregunta se abre al acertar la primera. El siguiente lugar solo se conoce al acertar la segunda. El paseo automático se detiene al llegar. Viajar o pasar en coche no responde a las preguntas.
4. Cada acierto ocupa una casilla, incluso en historias pausadas. Los cuatro grupos de cuatro casillas de una colección representan sus cuatro encargos. El álbum permite releer lo resuelto, incluidas las respuestas, y sugiere un interlocutor para continuar. **¿A quién preguntar?** cuenta los temas nuevos de cada grupo sin desvelar las misiones futuras.
5. Cada colección terminada concede una insignia y una camiseta. Con las seis, vuelve a hablar con Lola. La pregunta 100 cierra el álbum y concede una gorra dorada que puedes cambiar por la roja. Con las 40 misiones, incluidas las antiguas, obtienes el traje de gala. Usa **J → Cambiar de ropa** y la cámara exterior para verlo.

Los rangos se calculan al completar 0, 1, 5, 10, 20, 30 y 40 misiones. Son Visitante, Callejero, Vecino, Guía de Medina, Memoria del barrio, Maestro de historias y Leyenda asidonense. No se pierde progreso por volver a la Alameda, reiniciar los sellos o vaciar la mochila.

## Inventario de misiones y preguntas

El banco local es `antiguo tridonia/TrivialMedina.xlsx`, hoja `TrivialMedina.csv`. La fila 1 es la cabecera y las filas 2 a 392 contienen 391 entradas. Los números de abajo son filas de Excel, no identificadores de misión. El libro y las fotos originales quedan fuera del repositorio. La selección usa 100 filas distintas. Los enunciados, los distractores y las ayudas están adaptados al juego. Se ha conservado la posición de la opción válida del banco, pasando de índices 1–3 a 0–2. Los relatos y sus objetos de papel son ficción narrada mediante el diálogo. Las fichas reflejan el criterio de Tridonia, sin una verificación histórica independiente. No implican que haya objetos físicos, salas interiores o rótulos nuevos en el modelo.

Los grupos corresponden al índice del peatón módulo tres. Inés comparte temas con Manuel, Rosario y José. Paco los comparte con Ana y Pepe. María los comparte con Juan y Rosa. Si cambian las rutas de los peatones, comprueba los nombres y los lugares que recomienda `contact`.

| Colección | Misión | Conversación inicial | Primera parada | Segunda parada | Filas de Tridonia |
|---|---|---|---|---|---|
| La libreta de Lola | Papel de estraza | Lola | Rafael | Carmen | 300, 338, 335, 374 |
| La libreta de Lola | Una copla en la balanza | Paco y grupo | Lola | Plaza de Abastos | 375, 377, 376, 351 |
| La libreta de Lola | Los dos mercados | Carmen | Plaza de Abastos | Plaza de la Iglesia Mayor | 64, 278, 99, 272 |
| La libreta de Lola | El menú de Carnaval | Lola | La Alameda | Rafael | 19, 326, 200, 315 |
| El archivo de la plaza | La plaza de dos caras | Inés y grupo | Ayuntamiento | La Alameda | 320, 390, 23, 321 |
| El archivo de la plaza | El piso fantasma | Rafael | Pasadizo del Ayuntamiento | Ayuntamiento | 27, 83, 89, 371 |
| El archivo de la plaza | La cuenta del copista | Carmen | Ayuntamiento | Lola | 105, 67, 96, 97 |
| El archivo de la plaza | El pliego del rey | Inés y grupo | Rafael | Ayuntamiento | 77, 108, 275, 196 |
| Las llaves de la muralla | La llave de agua | Paco y grupo | Fuente Salada | Arco de la Pastora | 28, 127, 84, 367 |
| Las llaves de la muralla | La espiga de hierro | María y grupo | Arco de Belén | Calle Cilla | 365, 95, 13, 52 |
| Las llaves de la muralla | Una brújula de latón | Carmen | Calle Levante | Calle Torreón | 358, 366, 164, 30 |
| Las llaves de la muralla | Las dos muescas | Paco y grupo | Plaza del Llanete de los Herederos | Calle Muro | 187, 42, 257, 268 |
| La noche de las campanas | El dibujo de la corona | Carmen | Plaza de la Iglesia Mayor | Portada de la Iglesia Mayor | 34, 173, 178, 94 |
| La noche de las campanas | Tres nichos vacíos | Inés y grupo | Portada de la Iglesia Mayor | Vista de Belén · Iglesia Mayor | 93, 281, 161, 103 |
| La noche de las campanas | Música a dos voces | María y grupo | Monasterio de San Cristóbal y Santa Rita | Iglesia de Santiago | 245, 154, 234, 266 |
| La noche de las campanas | Una luz por ventana | Carmen | Campanario de Santiago | Carmen | 323, 352, 139, 140 |
| La partida de Asido | La ficha de barro | María y grupo | El castillo | Calle Romanos | 2, 244, 241, 111 |
| La partida de Asido | La moneda que nada | Rafael | Calle Fenicios | Calle Sidón | 38, 130, 131, 291 |
| La partida de Asido | Una partida en la calle | Paco y grupo | Calle Álamo | Calle de la Salada | 128, 289, 242, 114 |
| La partida de Asido | El río bajo el tablero | María y grupo | Arco de la Pastora | La Alameda | 355, 198, 39, 85 |
| Cartas sin remite | Una entrada para caballos | Rafael | Escalera de las Caballerizas del Duque | Calle Comedias | 33, 235, 12, 364 |
| Cartas sin remite | La carta de los Guzmanes | Inés y grupo | Calle Ducado de Medina-Sidonia | Plazuela de las Descalzas | 118, 269, 169, 353 |
| Cartas sin remite | El médico que escribía | Lola | Calle Doctor Thebussem | Calle San Juan | 203, 349, 215, 216 |
| Cartas sin remite | El último reparto | Rafael | Calle Misericordia | Calle Cuna | 152, 263, 175, 46 |
| El último pliego | La firma que faltaba | Lola | Ayuntamiento | El castillo | 312, 339, 328, 346 |

## Reserva para escenarios nuevos

Las 291 filas restantes se asignan una sola vez a un bloque de trabajo. No todas son preguntas nuevas aprovechables. Hay variantes, posibles errores y datos que han cambiado desde el proyecto original. La columna de revisión indica qué haría posible usarlas o por qué conviene dejarlas fuera.

Las siguientes ampliaciones con mejor encaje serían la Victoria y San Juan de Dios, el Caminillo con el teatro y la biblioteca, y la Puerta del Sol con la torre de Doña Blanca. Antes de activar preguntas de reconocimiento, debe poder observarse el detalle necesario desde un punto accesible del juego.

| Escenario o tema | Cantidad | Filas pendientes | Qué comprobar |
|---|---:|---|---|
| San Juan de Dios y la Victoria | 20 | 7, 9, 35, 78, 79, 80, 81, 82, 90, 100, 102, 110, 124, 125, 229, 318, 361, 362, 363, 369 | Distinguir hospital, iglesia, convento e instituto. Comprobar cronología y traslados antes de enlazar las dos fachadas. |
| Ermita de los Santos Mártires | 10 | 8, 10, 72, 73, 74, 76, 86, 98, 109, 299 | Ampliar la zona y documentar el interior. Cotejar inscripción y fechas, en especial 72 y 76. |
| Conventos, hospitales y colegios | 18 | 41, 65, 104, 136, 137, 138, 162, 168, 179, 184, 197, 214, 230, 249, 256, 259, 270, 333 | Esperar portadas reconocibles. Distinguir escuelas, fundaciones, hospital y solar. Revisar la fecha de 136. |
| Mayor, Santiago y devociones | 19 | 5, 11, 17, 32, 37, 48, 56, 171, 209, 211, 224, 282, 302, 322, 337, 359, 360, 381, 387 | Separar exterior e interior. Revisar la conversión de fechas en 48 y 381, la ambigüedad de 37 y los recuentos. |
| Puertas, torreones y muralla | 15 | 29, 66, 106, 188, 190, 210, 227, 233, 255, 340, 341, 368, 370, 378, 389 | Priorizar Puerta del Sol y Doña Blanca. Contrastar orientaciones, dataciones e intersecciones con el plano y la obra construida. |
| Castillo, museo y arqueología | 20 | 20, 25, 69, 70, 71, 87, 116, 117, 129, 132, 143, 191, 231, 283, 284, 285, 286, 294, 354, 357 | Recrear las vitrinas o los restos antes de pedir observaciones. Verificar las atribuciones del banco, especialmente 70 y 357. |
| Archivo, reyes y casa ducal | 17 | 6, 18, 22, 36, 45, 57, 68, 75, 92, 133, 153, 174, 186, 199, 212, 258, 262 | Preparar documentos en el juego. Separar fases de ocupación y contrastar los usos de las Caballerizas antes de elegir distractores. |
| Mercado, Alameda y vida cotidiana | 9 | 31, 63, 91, 166, 193, 208, 295, 356, 372 | Contrastar los años de obra y los rótulos. Usar el vínculo entre el togado de la rotonda y el Ayuntamiento al completar su interior. |
| Callejero y oficios | 34 | 47, 50, 54, 59, 60, 61, 119, 155, 158, 165, 167, 170, 172, 177, 181, 183, 221, 222, 223, 225, 226, 228, 252, 254, 261, 267, 273, 298, 344, 347, 348, 388, 391, 392 | Modelar placas antiguas y actuales. Verificar trazados y topónimos. Comparar usos sucesivos de la Cabeza del Toro. |
| La Janda, paisaje y caminos | 25 | 21, 24, 43, 44, 49, 51, 53, 55, 58, 126, 163, 176, 180, 205, 243, 251, 313, 314, 324, 329, 336, 345, 350, 373, 379 | Esperar miradores y caminos identificables. Distinguir altitud municipal, casco, cerro y cotas de la malla. Revisar límites. |
| Agua y fuentes | 4 | 107, 160, 248, 271 | Crear la ruta de fuentes al modelar más pilas. Fechar red y suministro, evitar un recuento ambiguo. |
| Teatro, Caminillo y deporte | 8 | 4, 201, 247, 279, 317, 327, 332, 380 | Completar fachada del teatro, biblioteca y parque. Enlazar con el pabellón. Revisar aforo y fechas antes de usar. |
| Artistas, escritores y marinos | 18 | 14, 112, 123, 141, 142, 144, 145, 146, 147, 148, 149, 150, 156, 206, 217, 218, 219, 274 | Vincular cada biografía a un lugar o documento consultable. Normalizar las fechas del banco. |
| Historia contemporánea | 15 | 15, 101, 113, 120, 121, 122, 202, 207, 250, 265, 276, 277, 280, 342, 343 | Documentar los hechos y el contexto con fuentes históricas. Evitar preguntas de memoria sin una pista accesible. |
| Con fecha o datos cambiantes | 12 | 3, 26, 40, 151, 182, 192, 220, 301, 316, 319, 331, 334 | Reformular con año y fuente, o conservar fuera. No presentar cifras, cargos ni recuentos antiguos como actuales. |
| Sin uso previsto | 1 | 135 | Dato personal sin vínculo jugable. No trasladar la pregunta ni sus opciones al juego. |
| Con imagen | 20 | 189, 237, 238, 239, 240, 303, 304, 305, 306, 307, 308, 309, 310, 311, 330, 382, 383, 384, 385, 386 | Veinte filas con referencia gráfica. Sustituirla por un encuadre propio del escenario cuando el elemento sea reconocible. Revisar solapes entre 305 y 330, y entre 239 y 198. |
| Solapadas o variantes | 26 | 16, 62, 88, 115, 134, 157, 159, 185, 194, 195, 204, 213, 232, 236, 246, 253, 260, 264, 287, 288, 290, 292, 293, 296, 297, 325 | Comparar con la pregunta ya incluida o con otra de la reserva. Usar solo si plantea una acción o una prueba distinta. |

## Cómo ampliar el álbum

- **Elegir y comprobar.** Busca la zona en la reserva. Revisa las columnas A a H de las filas elegidas en el original local. Verifica fecha, grafía, opciones, respuesta y vigencia. Separa afirmaciones dudosas y preguntas que dependan de una foto. No publiques los ficheros originales ni datos personales de colaboradores. Si cambia la hoja, conserva las referencias a la versión de 2019.
- **Escribir.** En [preguntas.js](preguntas.js), usa la fila estable como clave y añade un enunciado, tres opciones distintas, un índice desde cero y una ayuda que permita resolver el enigma dentro del juego. En [tridonia.js](tridonia.js), cada llamada a `page` contiene ID, interlocutor, título, pregunta inicial, resumen, dos escenas, recuerdo y final. Cada escena incluye un nombre exacto de `places` o de un comerciante, una pista y dos filas. El comerciante usa `ask`, los lugares usan `inspect`. No desveles el segundo lugar en la primera pista.
- **Proteger partidas.** Mantén los ID y el orden de los pasos ya jugados. Cada secuencia de `order` determina los requisitos. Mantén el cierre `fin` asociado a las seis colecciones originales. Para una nueva tanda añade una serie con su símbolo y color, o una historia independiente en [historias.js](historias.js). Si amplías el álbum, revisa los textos y límites de seis colecciones, la lista de vestuario, el total inicial del HUD, los rangos y la conservación de recompensas anteriores. El total de preguntas jugables se calcula a partir de los pasos.
- **Persistencia.** [misiones.js](misiones.js) guarda `completed`, `progress`, `heard`, `active`, `outfit` y `gold` en `medina.misiones.1`. El valor de `progress` es el índice de la pregunta siguiente. `score` cuenta los pasos guardados y los de las misiones terminadas. No se guarda un segundo total. La ropa solo se restaura si se ha ganado. Si falta almacenamiento, todo funciona durante la sesión. Las partidas dependen del origen del navegador.
- **Interfaz.** En [main.js](main.js), `investigations` comprueba la distancia y la línea de visión, `missionTarget` rechaza lo que no está activo, `updateBubbles` actualiza las señales a menos de 18 m y `dress` actualiza el modelo. Los estilos de las tarjetas y el texto de ayuda están en [page.html](page.html).
- **Inventario y pruebas.** Mueve las filas de esta reserva a la tabla de misiones, ajusta las cantidades y verifica el reparto con `npm test`. La prueba usa los botones del diario y recorre las rutas con el renderizador sustituido. Al cambiar una parada, verifica además su encuadre y los controles en navegador. Una misión nueva no debe avanzar por llegar al punto antes de hablar o por visitar un destino en el orden equivocado.

[Cuaderno, álbum y diálogo de ejemplo](referencias/alameda-tridonia-0.34.0.html). Son vistas estáticas de los estados del diario. Los botones de la referencia no modifican partidas.
