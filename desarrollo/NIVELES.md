# Niveles, desbloqueo de zonas y expansiones

**Plan acordado con Antonio el 24 de diciembre de 2026. Estado: nivel 1 implantado en la versión 0.57.0 (24 de diciembre de 2026), con la pregunta 321 reformulada en la 0.57.1 y una versión light de depuración en la 0.60.0 (25 de diciembre de 2026).** Los niveles 2–9, los códigos de nivel, el patinete eléctrico, el joystick táctil y las expansiones siguen documentados como plan futuro; la versión light usa paquetes borrador para poder depurar preguntas y desbloqueos sin recorrer la ciudad. Hasta la 0.56.1 el plan estaba solo documentado; este cuaderno fija la dirección del juego y recoge lo ya implantado.

## Idea general

El juego se organizará en **niveles consecutivos**. Cada nivel tendrá dos componentes:

1. **Una zona del pueblo** a la que se podrá acceder. Al empezar solo estará abierta la zona del nivel 1; el personaje no podrá salir de las zonas desbloqueadas.
2. **Un paquete de preguntas**, con unos **10 huecos** por nivel. No es obligatorio que las 10 preguntas estén ocupadas desde el primer momento: las vacantes quedan reservadas para ir creciendo con preguntas nuevas o reasignadas. Cada nivel debe tener, al menos, las preguntas suficientes para poder avanzar.

Al resolver preguntas de un nivel se desbloqueará el siguiente nivel: se abrirá su zona y aparecerán sus preguntas. Las preguntas de un lugar pertenecen al nivel de su zona: por ejemplo, no se podrá preguntar por el Instituto San Juan de Dios hasta que se abra el nivel 9, ni por el castillo antes del nivel 6.

## Lista de niveles

El orden acordado es el siguiente. Los nombres de zona son los del plan; la delimitación exacta de cada zona y el reparto de las 390 preguntas actuales entre los paquetes se cerrarán al implementarlo.

| Nivel | Zona desbloqueada | Preguntas | Notas |
|---:|---|---:|---|
| 1 | **La Alameda y alrededores** | paquete de 10 | **Implantado en 0.57.0.** Zona inicial: La Alameda, Plaza de España/Ayuntamiento, Plaza de la Libertad y Plaza de Abastos. Único acceso al empezar. |
| 2 | **Calle San Juan e Iglesia de la Victoria** | paquete de 10 | Se abre al avanzar el nivel 1. |
| 3 | **La Iglesia Mayor, incluyendo el Arco de Belén** | paquete de 10 | Incluye el entorno de la Iglesia Mayor y Belén. |
| 4 | **Convento de las Descalzas y Puerta del Sol** | paquete de 10 | La Puerta del Sol queda en este nivel, no en el 7. |
| 5 | **Iglesia de Santiago** | paquete de 10 | **Desbloquea el uso del patinete eléctrico**, porque el mapa ya es grande y hay que recorrer más distancia. |
| 6 | **El Castillo** | paquete de 10 | Acceso al cerro y al castillo. |
| 7 | **Arco de la Pastora** | paquete de 10 | El nivel 7 es el Arco de la Pastora; la Puerta del Sol pertenece al nivel 4. |
| 8 | **El Caminillo** | paquete de 10 | Zona pendiente de delimitar en el mapa (el nombre aparece en preguntas sobre el Parque El Caminillo y el Caminillo alto). |
| 9 | **Iglesia de San Juan de Dios y el Instituto** | paquete de 10 | La pregunta 306 de Rosa y las preguntas del conjunto solo estarán disponibles con esta zona abierta. |
| 10 y siguientes | **Expansión: viaje al pasado** | expansión | Reestructurará el mundo para ver cómo eran antiguamente las casas, con la muralla antigua completa y los cambios históricos que se definan. |
| 11 y siguientes | **Expansión: cuevas y cloacas del castillo** | expansión | Submundo dentro del castillo a través de las cloacas romanas o una excavación; se definirá cuando se implementen esas piezas. |

Los niveles 10 y 11 son ejemplos de **expansiones posteriores**; su numeración y contenido exacto quedan abiertos. La idea es que el juego pueda seguir creciendo por niveles: primero la ciudad actual y después capas históricas o subterráneas. Habrá que documentar cada expansión nueva con su zona, su paquete de preguntas y sus reglas de acceso.

## Paquetes de preguntas por nivel

- **Tamaño base: 10 huecos de pregunta por nivel.** Las preguntas existentes (390 en TrivialMedina) se irán clasificando y asignando a niveles; las que sobren podrán ampliar paquetes, crear niveles adicionales o quedar como reserva. Las preguntas nuevas podrán ocupar huecos libres.
- **Huecos reservados:** un nivel puede empezar con menos de 10 preguntas ocupadas. El hueco vacío no bloquea el juego; simplemente queda disponible para crecer más adelante. Al implementar, cada nivel debe tener al menos las preguntas necesarias para poder resolver su cuota y pasar al siguiente.
- **Preguntas de un nivel:** una pregunta pertenece al nivel de su lugar/zona. No se muestra ni se puede preguntar si su nivel no está abierto. Las respuestas, pistas y preguntones asociados también deben estar en zonas ya abiertas.
- **Ritmo de revelado y cuota de desbloqueo:** en el nivel 1 (0.57.0) se ha fijado el criterio propuesto por el estudio técnico: se revelan las `3 + resueltasEnEseNivel` primeras preguntas del paquete (empezando con 3 disponibles, como antes) y el nivel se considera completado al resolver las **10 preguntas**. Entonces se muestra el aviso de nivel completado; el nivel 2 y su código de nivel aún no existen en esta versión. Para los niveles siguientes queda por decidir si se abre el siguiente al resolver 10 preguntas o al llegar a la décima pregunta revelada.


## Nivel 1 implantado en la 0.57.0: La Alameda y alrededores

### Zona y bloqueo

- **Datos del nivel:** [nivelesDatos.js](nivelesDatos.js) define `NIVEL_1` con `id: 1`, nombre **La Alameda**, zona **La Alameda y alrededores**, los lugares del paquete (`La Alameda`, `Ayuntamiento`, `Plaza de Abastos`) y el polígono rectangular `[[-48,-82],[40,-82],[40,95],[-48,95]]`. Incluye La Alameda, Plaza de España/Ayuntamiento, Plaza de la Libertad y Plaza de Abastos con sus calles de enlace; deja fuera Calle San Juan alta, Victoria, Santiago, castillo, San Juan de Dios, etc.
- **Máscara de zona:** [main.js](main.js) construye una sola vez `zonaGrid` sobre la rejilla de medio metro (`fillZone(NIVEL_1.polygon)`), independiente de la rejilla física. `inZone(x,z)` consulta la máscara; `rawFree(x,z)` es la comprobación física de siempre; `free(x,z) = rawFree(x,z) && inZone(x,z)`. El entorno (árboles, farolas) y la colocación de vecinos (`walkerSpot`) usan `rawFree` para que la ciudad siga existiendo y los viandantes no desaparezcan por estar en zona cerrada.
- **A pie, rutas, coche y guardado:** `refreshGrid()` limita el relleno conexo a `zonaGrid`; `plan()` y `nearest()` solo buscan celdas abiertas de la zona; `snapDestination()`, `travel()`, `selectPlace()` y el toque en el mapa rechazan destinos de zonas cerradas con un aviso; `collision()` recibe `inZone` para los coches y `drive()` se detiene en el borde mostrando «Zona bloqueada». Al intentar cruzar a pie el borde aparece el aviso «Zona bloqueada · Nivel 1: La Alameda y alrededores».
- **Partidas antiguas:** `applyPose()` rechaza poses fuera del mapa, recoloca las poses guardadas en zona cerrada en el hueco abierto más cercano (o en el punto de partida `(2,4)` si no hay ninguno cerca) y una pose en coche fuera de zona cae a pie dentro del nivel. Los marcadores antiguos de zonas cerradas se descartan al cargar.
- **Interfaz y mapa:** el HUD añade la línea **Nivel 1 · La Alameda** y muestra el progreso `X / 10`; el botón del cuaderno muestra `X/10`; el cuaderno trabaja con la información del nivel (`levelInfo()`, `levelQuestions()`, `levelPosition()`). El minimapa superior derecho pinta en negro opaco todo lo que queda fuera de la zona abierta, con el borde dorado del límite; el plano grande sombrea la ciudad cerrada para poder seguir leyendo el callejero y también marca el borde dorado (0.57.2).

### Paquete de 10 preguntas

Todas son de **dificultad 1** (la más baja del banco), están en el orden original de TrivialMedina y su lugar/casa está dentro del polígono de la zona 1. Se descartaron preguntas de dificultad 1 cuya respuesta remite a zonas futuras (`El Caminillo`, `Puerta del Sol`) o cuyo enunciado, fecha u opciones era problemático (por ejemplo, la 381 y la 326, con la respuesta «Ambas son correctas»). El paquete se cerró en 10; otras preguntas de dificultad 1 de la zona (325 y 344) quedan como reserva para futuras revisiones o ampliaciones.

| ID | Orden | Lugar | Pregunta | Respuesta | Pregunta / pista |
|---:|---:|---|---|---|---|
| 311 | 14 | Ayuntamiento | ¿Qué significa la inscripción que hay en la fachada del Ayuntamiento? | La Muy Noble y Muy Leal Ciudad de Medina Sidonia | Celia / Luis |
| 320 | 23 | Ayuntamiento | ¿Dónde se encuentra el ayuntamiento de Medina Sidonia: en la calle San Juan, en la Plaza de España o en ninguna de las dos? | Plaza de España | Paco / José |
| 321 | 24 | La Alameda | ¿Por qué recibe La Alameda ese nombre: por los álamos que la rodean, por el alcalde Miguel Alameda o por Jesús Alameda? | Por los álamos | Andrés / Inés |
| 335 | 38 | Plaza de Abastos | ¿De qué cultura es típico el alfajor: romana, árabe o cristiana? | árabe | Tomás / Lucía |
| 338 | 41 | Plaza de Abastos | ¿Cuál es el ingrediente principal del alfajor? | Miel | Lucía / Antonia |
| 345 | 48 | Plaza de Abastos | ¿Cuál es el término municipal más grande de la provincia de Cádiz: Jerez de la Frontera, Arcos de la Frontera o Medina Sidonia? | Jerez de la Frontera | María / Tomás |
| 360 | 63 | La Alameda | ¿Hacia qué imagen había gran devoción en Medina Sidonia: la Virgen de la Salud, la Virgen de la Paz o el Nazareno? | Virgen de la Salud | Antonia / Paco |
| 371 | 74 | Ayuntamiento | ¿En qué siglo se empezó a usar el actual edificio del ayuntamiento? | Siglo XVIII | Luis / Celia |
| 372 | 75 | La Alameda | ¿Qué árboles se plantaron alrededor de la alameda de Medina Sidonia de 1837? | álamos | Inés / Andrés |
| 390 | 93 | Ayuntamiento | ¿Cómo se llama la plaza situada detrás del Ayuntamiento: Plaza de la Libertad, Plaza de España o Plaza del Cristo? | Plaza de la Libertad | José / María |

- **Pregunta 321 (reformulada en la 0.57.1):** la respuesta canónica larga («Por la presencia de álamos rodeando la plaza») resultaba imposible de descubrir por las múltiples formas de explicarla y por unas pistas que exigían 8 palabras y 37 letras. Ahora el enunciado plantea las tres opciones (álamos, alcalde Miguel Alameda o Jesús Alameda), la respuesta canónica es **«Por los álamos»** y el validador acepta cualquier respuesta que mencione **álamos** (con o sin tilde, con o sin artículo, rodeando la plaza, alrededor de la plaza, etc.). Las pistas descartan las explicaciones por personas y señalan a los árboles. Se rechazan las respuestas que solo dicen «Alameda».
- **Pregunta 371 (reformulada en la 0.61.1):** pasa a preguntar «¿En qué siglo se empezó a usar el actual edificio del ayuntamiento?», con respuesta canónica «Siglo XVIII» (acepta «XVIII», «En el siglo XVIII», «Siglo 18» o «18»); se rechazan los siglos XVII, XIX y XX. Las pistas sitúan la construcción en 1673 y el uso en el siglo XVIII.
- **Revisión de la 0.58.0:** además de la 321, en el nivel 1 se han incrustado opciones y aceptado variantes naturales en 320, 335, 345, 360, 371 y 390; 311 y 371 usan palabras clave y pistas sin recuentos imposibles. La 320 acepta «Plaza de España», «La Plaza de España», «En la Plaza de España» y «Plaza España», rechaza la calle San Juan y «ninguna», y conserva Ayuntamiento y coordenadas `(18,46)`. La 335 acepta cualquier respuesta que contenga «árabe». El detalle de la primera tanda está en [REVISION_PREGUNTAS.md](REVISION_PREGUNTAS.md).
- **Revelado:** al empezar hay 3 preguntas disponibles (`311, 320, 321`); cada acierto revela la siguiente del paquete (`3 + resueltasDelNivel`). Las preguntas fuera del paquete no se pueden activar, completar ni responder; tampoco aparecen en las curiosidades de los vecinos.
- **Preguntones y pistas:** `NIVEL1_ROLES` en [misiones.js](misiones.js) asigna los 10 vecinos de la zona (Celia, Luis, Paco, José, Andrés, Inés, Tomás, Lucía, María y Antonia) como preguntones o pistas; todos quedan dentro de la zona, son alcanzables y su paseo no sale de ella. Se conservan los overrides históricos 304 Ana, 305 Miriam y 306 Rosa para el banco global, aunque sus preguntas están bloqueadas hasta que existan sus niveles.
- **Al completar las 10:** el cuaderno muestra «¡Nivel 1 completado! Los siguientes niveles se añadirán en próximas versiones». No se abre ninguna zona nueva ni se genera código todavía.

### Pruebas de la 0.57.0

La batería de `testtail` mantiene las pruebas heredadas de todo el mapa abriendo temporalmente la máscara y, al final, la restaura para comprobar el nivel 1: paquete exacto de 10 preguntas de dificultad 1 dentro de la zona, revelado secuencial y bloqueo de las demás; polígono y pavimento físico cerrado fuera; vecinos y rutas dentro; destinos, buscador y mapa rechazan zonas cerradas con aviso; bloqueo a pie y en coche en el borde; aviso en el HUD; migración de poses antiguas; y HUD/cuaderno con `Nivel 1 · La Alameda` y `X/10`. El resto de la batería sigue cubriendo el mapa físico completo. Vistas de la versión en Chrome sin interfaz con SwiftShader: [Nivel 1 en La Alameda](referencias/nivel-1-alameda-0.57.0.jpg) y [mapa con la zona abierta y el resto sombreado](referencias/nivel-1-mapa-0.57.0.jpg).

## Versión light de depuración (0.60.0)

[light.html](../light.html) es una página HTML autónoma, solo de texto y sin WebGL, para depurar las preguntas y la progresión sin tener que ir andando por el mapa. No está enlazada desde el juego ni desde la web promocional, lleva `noindex` y guarda su progreso en `localStorage` (`medina.light.1`), separado de las partidas del juego.

- **Qué muestra:** al abrirse, solo está abierto el nivel 1 con sus 10 preguntas visibles a la vez (no hay revelado de 3 en 3). Cada pregunta tiene formulario de respuesta, se marca como completada al acertar y usa el mismo validador `comprobarRespuesta()` del juego. Al completar las 10, aparece una celebración («¡Bien! Ya puedes ver el nivel 2») y se abre el paquete del nivel siguiente. Las preguntas completadas quedan señaladas en verde con su respuesta canónica.
- **Desbloqueos por estado:** el panel de estado separa lo abierto ahora (mapas/zonas y habilidades), lo bloqueado con el nivel en que se abre y lo futuro. El coche figura como habilidad base del nivel 1; el **patinete eléctrico** se desbloquea al llegar al **nivel 5**; la **máquina de teletransporte** se muestra como idea futura sin nivel asignado. Cada nivel indica qué desbloquea al llegar, y si un nivel solo aporta una habilidad se marca como **«Solo habilidad»** (`soloHabilidad` en `estadoLight()`).
- **Paquetes:** el nivel 1 reutiliza el `NIVEL_1` oficial. Los niveles 2–9 son un **borrador de depuración** (10 preguntas cada uno, sin repetir; comprobado que las 90 canónicas pasan el validador). No modifican `main.js` ni el paquete oficial del nivel 1; el reparto definitivo de los niveles 2–9 sigue siendo la decisión pendiente 2. El libro maestro [`preguntas.xlsx`](preguntas.xlsx) ordena sus filas en bloques por nivel (1–9 en el mismo orden de estos paquetes y las 300 preguntas aún sin nivel en «Sin asignar»).
- **Utilidades de depuración:** cada pregunta despliega su solución y datos (canónica, respuestas aceptadas, opciones descartadas, pistas, lugar, coordenadas, dificultad y orden original) y permite rellenar la canónica o desmarcarla. Las opciones de depuración permiten saltar a un nivel (marca los anteriores como completados), marcar todo como completado y reiniciar el progreso.

| Nivel | Zona / mapa | Desbloquea al llegar | Paquete borrador (IDs) |
|---:|---|---|---|
| 1 | La Alameda y alrededores | Zona inicial y coche (base) | **Oficial:** 311, 320, 321, 335, 338, 345, 360, 371, 372, 390 |
| 2 | Calle San Juan e Iglesia de la Victoria | Zona de San Juan y la Victoria | 331, 349, 326, 344, 259, 277, 254, 240, 80, 236 |
| 3 | La Iglesia Mayor y el Arco de Belén | Zona de la Iglesia Mayor y Belén | 303, 307, 309, 359, 365, 370, 373, 391, 264, 281 |
| 4 | Convento de las Descalzas y Puerta del Sol | Zona de las Descalzas y Puerta del Sol | 47, 104, 162, 179, 184, 197, 255, 366, 378, 188 (temático: ninguna pregunta tiene lugar propio allí) |
| 5 | Iglesia de Santiago | Zona de Santiago y **patinete eléctrico** | 308, 310, 329, 347, 348, 257, 266, 234, 238, 106 |
| 6 | El Castillo | Zona del castillo y el molino | 304, 313, 324, 355, 357, 379, 384, 241, 244, 292 |
| 7 | Arco de la Pastora | Zona de la Pastora, Fuente Salada y Punto | 314, 341, 367, 368, 386, 389, 305, 268, 300, 336 |
| 8 | El Caminillo | Zona del Caminillo (sin delimitar) | 327, 363, 380, 383, 385, 323, 377, 247, 251, 287 |
| 9 | Iglesia de San Juan de Dios y el Instituto | Zona de San Juan de Dios | 306, 318, 361, 362, 369, 35, 78, 90, 124, 125 |
| — | Máquina de teletransporte | Idea futura, sin nivel asignado | — |

Los datos viven en [nivelesLight.js](nivelesLight.js) (`NIVELES_LIGHT`, `DESBLOQUEOS_FUTUROS`, `estadoLight()`); el nivel se abre cuando el anterior está completo (todas sus preguntas acertadas). Para añadir un nivel de solo habilidad basta declarar `desbloqueos` con entradas `{tipo:'habilidad', ...}` y sin `zona`; para añadir un desbloqueo futuro, a `DESBLOQUEOS_FUTUROS`. El detalle de compilación y pruebas está en [README.md](README.md#versión-light-de-depuración-0600).

## Códigos de nivel (continuación tipo juego antiguo)

Además del guardado normal, cada vez que se supera un nivel el juego **entregará un código de nivel**. La idea es la de los juegos antiguos sin guardado: el código permite continuar la partida en el nivel que ya se había alcanzado.

- **Al superar un nivel**, se mostrará el código correspondiente al nivel desbloqueado (por ejemplo, al superar el nivel 1 se entrega el código para continuar en el nivel 2), y quedará también accesible en el cuaderno o en el mapa para poder anotarlo o copiarlo.
- **Al iniciar partida**, la pantalla de inicio ofrecerá una opción para **introducir un código de nivel** y continuar desde ahí, sin tener que repetir los niveles anteriores.
- **Qué desbloquea:** el código abre directamente el nivel indicado y las zonas de los niveles anteriores, y coloca al jugador en el punto inicial de la zona de ese nivel con su paquete de preguntas disponible. El código es un atajo de desbloqueo, no una copia completa de la partida; las partidas guardadas y las copias `MEDINA1…` existentes siguen existiendo aparte.
- **Depuración:** los códigos de nivel sirven también para probar zonas y niveles concretos sin recorrer toda la progresión. Se podrán generar códigos válidos de cualquier nivel para pruebas y depuración.
- **Formato y validación:** tendrá un formato propio y reconocible, distinto de los códigos de partida completos (`MEDINA1…`), con una comprobación o suma de control para detectar errores al teclear. Un código inválido se rechazará con un aviso, sin romper la partida en curso. Debe funcionar sin conexión y sin servidor.
- **Pruebas:** habrá que comprobar que cada nivel entrega su código, que al introducirlo se abre la zona y el nivel correctos, que un código corrupto se rechaza y que los códigos de partida completos anteriores siguen funcionando.

## Bloqueo de zonas y preguntas: arquitectura prevista

El estudio de la versión 0.56.1 dejó comprobado que el orden actual de preguntas no es geográfico y que el reparto actual de preguntones/pistas cruza zonas (por ejemplo, Ana en el Molino para preguntas del Castillo, o Rosa en San Juan de Dios para preguntas del Pabellón). El plan técnico es:

- **Zonas:** cada nivel define una o varias zonas del mapa (polígonos o máscara de celdas) y un orden de apertura. La zona del nivel 1 es la única abierta al empezar.
- **Preguntas y vecinos:** las preguntas y los paquetes se asignan por nivel/zona; preguntones y pistas de una pregunta deben estar en zonas ya abiertas (preferentemente en la misma zona, con repliegue a zonas anteriores). Se conservan los overrides previstos (Ana 304, Miriam 305, Rosa 306) siempre que su zona esté abierta.
- **Movimiento a pie, coche y rutas:** el bloqueo debe aplicarse en `free()`, `refreshGrid()`, `plan()`, `nearest()`, `snapDestination()`, `travel()`, `selectPlace()`, en la colisión de coches (`collision()` / `lanes`) y en `applyPose()`. Los vecinos se colocan con la rejilla física, sin desaparecer por estar en zona cerrada.
- **Mapa, buscador y cuaderno:** los destinos de zona cerrada no se pueden marcar como ruta; el mapa puede mostrar las zonas cerradas sombreadas, con candado o aviso de cuántas preguntas faltan. El cuaderno muestra el progreso del nivel actual.
- **Charlas y filtraciones:** las curiosidades de los vecinos no deben revelar preguntas ni lugares de zonas cerradas; el reparto de conversaciones y marcadores se limita a las zonas abiertas.
- **Guardado y compatibilidad:** las zonas abiertas se derivarán de las preguntas completadas. Las partidas antiguas con preguntas de varias zonas o pose en zona cerrada se migrarán sin romperse (se abrirán las zonas acreditadas y, si hace falta, se recolocará la pose o el coche en zona válida).
- **Rendimiento y pruebas:** la máscara de zonas se construye una vez, las aperturas actualizan la rejilla y la ruta sin trabajo por fotograma, y las pruebas cubrirán bloqueo a pie/en coche, rutas, preguntas y pistas en zona abierta, desbloqueo de cada nivel, migración de guardados y presupuesto de arranque.

## Patinete eléctrico y controles

- **Desbloqueo:** el patinete eléctrico del jugador se desbloquea al llegar al **nivel 5 (Iglesia de Santiago)**, o en el nivel que se decida cuando el mapa resulte grande y haya que recorrer distancias. Antes de ese nivel no está disponible.
- **Sustitución del control actual:** el actual control de **caminar despacio** (`Mayús`/`Shift`, mostrado en las ayudas como «Despacio»; y su equivalente táctil si existe) se reemplazará por la acción de **montar/desmontar el patinete eléctrico** cuando esté desbloqueado.
- **Dispositivos táctiles:** el botón del patinete debe ser un **botón visual** en pantalla; no puede depender de una tecla o de un modificador de teclado. Tendrá estado visible/oculto según nivel y estado de montado.
- **Patinete del jugador:** será un vehículo controlable nuevo, distinto del `Vecino en patinete` ambiental que ya existe en `patinete.js`. Quedan por definir al implementarlo: velocidad, aceleración, frenado, colisiones, cámara, plegado/aparcado, interacción con zonas y guardado.
- **Joystick táctil:** en dispositivos táctiles, la actual **cruceta** de flechas (`#pad` con ↑←↓→) se sustituirá por una **especie de joystick virtual** para moverse y girar. Debe conservar la equivalencia con teclado/WASD, funcionar con multitáctil, tener zona muerta y no tapar los botones de Acción, cámara, paseo automático ni el nuevo botón del patinete.

## Expansiones futuras

Además de los niveles de la ciudad actual, el plan contempla **expansiones** que podrán añadir niveles, zonas, paquetes de preguntas y mecánicas nuevas:

- **Viaje al pasado:** reestructurar el mundo para mostrar cómo eran antiguamente las casas, la muralla antigua completa y los cambios históricos que se acuerden. Podrá ser el nivel 10 o posteriores.
- **Cuevas y cloacas del castillo:** acceder a cuevas dentro del castillo a través de las cloacas romanas o de una excavación, como submundo. Podrá ser el nivel 11 o posteriores.
- **Otras expansiones:** cualquier ampliación futura seguirá el mismo esquema de nivel/zona/paquete y se documentará en este archivo y en [INDICE.md](../INDICE.md).

## Decisiones pendientes antes de implementar

1. Delimitación exacta de las zonas de los niveles 2–9 sobre el mapa (y definición de **El Caminillo**). La zona 1 ya está delimitada e implantada.
2. Reparto de las 390 preguntas actuales en los paquetes de 10 y huecos reservados para los niveles 2–9; el paquete del nivel 1 ya está cerrado y la versión light usa un borrador para los demás.
3. Cuota exacta de desbloqueo para los niveles 2–9 y si al completar el nivel 1 debe abrirse ya el nivel 2 o esperar a que exista su contenido.
4. Diseño visual de las fronteras y avisos de los siguientes niveles (el nivel 1 ya tiene sombreado, borde dorado y avisos de zona bloqueada).
5. Detalles del patinete eléctrico del jugador y del joystick táctil.
6. Contenido y numeración de las expansiones de viaje al pasado y cloacas del castillo.
7. Códigos de nivel: formato exacto, si al introducirlos las preguntas de niveles anteriores cuentan como resueltas o quedan pendientes, y si se aplican sobre partida nueva o sobre la partida en curso.
