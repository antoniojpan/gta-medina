# Niveles, desbloqueo de zonas y expansiones

**Estado a 1 de enero de 2027 · versión 0.74.0.** El juego 3D tiene implantados los **niveles 1 a 9**: La Alameda y alrededores, Calle San Juan e Iglesia de la Victoria, La Iglesia Mayor y el Arco de Belén, Convento de las Descalzas y Puerta del Sol, Iglesia de Santiago, El Castillo, Arco de la Pastora, El Caminillo e Iglesia de San Juan de Dios y el Instituto. Cada nivel se abre al completar las 5 preguntas del anterior. La **versión light** de depuración muestra los mismos 9 paquetes. Desde la 0.63.0 **cada nivel consta de 5 preguntas curadas** (45 en total) y la asignación vive en la columna `nivel` del libro maestro `preguntas.xlsx`, que alimenta tanto los niveles del 3D como los 9 niveles de `light.html`. El **modo desarrollador** (`?dev=1&nivel=N`) permite abrir cualquier nivel sin responder preguntas (sección propia más abajo). Al completar el nivel 9 se abre **todo el mapa** de Medina Sidonia (0.73.0) y se desbloquea el **nivel 10: Viaje al tiempo**, con entrada en el Arco de la Pastora / Fuente Salada y destino en la Medina Sidonia de **1728** (implantación inicial en la 0.74.0). Los códigos de nivel y las demás expansiones siguen siendo plan futuro. El patinete eléctrico del jugador está implantado desde el nivel 3 (0.70.0).

## Idea general

El juego se organiza en **niveles consecutivos**. Cada nivel tiene dos componentes:

1. **Una zona del pueblo** a la que se podrá acceder. Al empezar solo está abierta la zona del nivel 1; el personaje no puede salir de las zonas desbloqueadas.
2. **Un paquete de 5 preguntas curadas**, locales, autónomas y sin ambigüedad: las pregunta un vecino y otro vecino cercano puede dar la pista. No se usan preguntas que dependan de una fotografía, de opciones de trivial o de un contexto ausente.

Al resolver las preguntas de un nivel se desbloquea el siguiente: se abre su zona y aparecen sus preguntas. Las preguntas de un lugar pertenecen al nivel de su zona.

## Lista de niveles

| Nivel | Zona desbloqueada | Preguntas | Notas |
|---:|---|---:|---|
| 1 | **La Alameda y alrededores** | 5 | **Implantado en el 3D.** Zona inicial: La Alameda, Plaza de España/Ayuntamiento, Plaza de la Libertad y Plaza de Abastos. Único acceso al empezar. |
| 2 | **Calle San Juan e Iglesia de la Victoria** | 5 | **Implantado en 0.64.0.** Se abre al resolver las 5 preguntas del nivel 1. Incluye Calle San Juan, Monasterio de San Cristóbal y Santa Rita, Plaza de la Cruz, Iglesia de la Victoria y tramo oeste de Calle Victoria. |
| 3 | **La Iglesia Mayor, incluyendo el Arco de Belén** | 5 | **Implantado en 0.69.0.** Se abre al resolver las 5 preguntas del nivel 2. Incluye el corredor de Calle Victoria, Arco de Belén, Calle Cilla, Plaza de la Iglesia Mayor y el entorno/interior de Santa María la Coronada. **Desbloquea el patinete eléctrico** (0.70.0). |
| 4 | **Convento de las Descalzas y Puerta del Sol** | 5 | **Implantado en 0.71.0.** Se abre al completar el nivel 3. Incluye la Plazuela de las Descalzas, el Convento de las Monjas de Arriba, Calle Alarcón, la Puerta del Sol y su plazoleta. |
| 5 | **Iglesia de Santiago** | 5 | **Implantado en 0.71.0.** Se abre al completar el nivel 4. Plazuela, iglesia, patio y campanario de Santiago el Mayor, con Calle Herrete y Calle Moritos. |
| 6 | **El Castillo** | 5 | **Implantado en 0.71.0.** Se abre al completar el nivel 5. Cerro del Castillo, fortificaciones, cisternas, muralla oeste y molino de viento. |
| 7 | **Arco de la Pastora** | 5 | **Implantado en 0.71.0.** Se abre al completar el nivel 6. Arco de la Pastora, Fuente Salada, Calle Álamo, El Show de Tapas y Plaza del Punto. |
| 8 | **El Caminillo** | 5 | **Implantado en 0.71.0.** Se abre al completar el nivel 7. Ruta por la Avenida del Mar hasta el Paseo de la Feria, Pabellón Barucio Caropo y El Caminillo. |
| 9 | **Iglesia de San Juan de Dios y el Instituto** | 5 | **Implantado en 0.71.0.** Se abre al completar el nivel 8. Iglesia, instituto, pabellón oeste, anexo y plaza de San Juan de Dios. **Al completarlo se abre todo el mapa** (0.73.0). |
| 10 | **Viaje al tiempo · Medina Sidonia, 1728** | sin preguntas por ahora | **Implantación inicial en 0.74.0.** Se desbloquea al completar el nivel 9. La entrada está en el **Arco de la Pastora / Fuente Salada**; al cruzarla se viaja a la Medina Sidonia de **1728** (sin coches ni patín, mapa limitado a los niveles 1–7, atmósfera sepia y diálogo de época). Preguntas del nivel 10 por definir. Ver [Nivel 10: Viaje al tiempo](#nivel-10-viaje-al-tiempo-implantación-inicial-en-la-0740). |
| 11 y siguientes | **Expansión: cuevas y cloacas del castillo** | expansión | Submundo dentro del castillo a través de las cloacas romanas o una excavación; se definirá cuando se implementen esas piezas. |

El nivel 10 es el siguiente nivel acordado; el 11 es una expansión posterior sin numeración cerrada.

## Paquetes de preguntas por nivel

- **Tamaño: 5 preguntas por nivel.** Las 45 preguntas asignadas salen de la columna `nivel` de `preguntas.xlsx`; las otras 345 quedan en «Sin asignar» como reserva.
- **Fuente única:** `preparar_preguntas.py` valida la columna `nivel` y genera `preguntas.js` (banco completo) y `nivelesPreguntas.js` (`PREGUNTAS_POR_NIVEL`). `nivelesDatos.js` y `nivelesLight.js` importan esa tabla; cambiar un `nivel` en el Excel y regenerar cambia el paquete en el 3D y en la versión light.
- **Preguntas de un nivel:** una pregunta pertenece al nivel de su lugar/zona. No se muestra ni se puede preguntar si su nivel no está abierto. Las respuestas, pistas y preguntones asociados también deben estar en zonas ya abiertas.
- **Ritmo de revelado y cuota:** en el nivel 1 se revelan las `3 + resueltasEnEseNivel` primeras preguntas del paquete (3 al empezar, 4 tras el primer acierto y 5 tras el segundo) y el nivel se completa al resolver las **5**. Entonces se muestra el aviso de nivel completado.
- **Criterio de selección (0.63.0):** se eligen preguntas locales, naturales y sin ambigüedad, con respuesta corta o palabras clave que acepten variantes naturales. Se descartan las que dependen de una foto, de deícticos («este», «esta fuente», «la imagen»), de opciones de trivial, de trivia provincial ajena o de respuestas largas y confusas. Cada pregunta debe poder ser planteada por un vecino y resuelta con la pista de otro vecino cercano.

### Paquetes curados de la 0.63.0

| Nivel | Zona | IDs (orden del paquete) |
|---:|---|---|
| 1 | La Alameda y alrededores | **320, 321, 390, 325, 338** |
| 2 | Calle San Juan e Iglesia de la Victoria | 331, 349, 333, 245, 358 |
| 3 | La Iglesia Mayor y el Arco de Belén | 303, 264, 178, 365, 95 |
| 4 | Convento de las Descalzas y Puerta del Sol | 366, 47, 104, 162, 188 |
| 5 | Iglesia de Santiago | 310, 266, 329, 257, 106 |
| 6 | El Castillo | 304, 244, 241, 355, 39 |
| 7 | Arco de la Pastora | 341, 367, 386, 305, 336 |
| 8 | El Caminillo | 327, 380, 247, 323, 287 |
| 9 | Iglesia de San Juan de Dios y el Instituto | 306, 125, 361, 90, 78 |

## Nivel 1 implantado en el 3D: La Alameda y alrededores

### Zona y bloqueo

- **Datos del nivel:** [nivelesDatos.js](nivelesDatos.js) define `NIVEL_1` con `id: 1`, nombre **La Alameda**, zona **La Alameda y alrededores**, los lugares del paquete (`La Alameda`, `Ayuntamiento`, `Plaza de Abastos`), el polígono rectangular `[[-48,-82],[40,-82],[40,95],[-48,95]]` y `preguntas` tomadas de `PREGUNTAS_POR_NIVEL[1]`. Incluye La Alameda, Plaza de España/Ayuntamiento, Plaza de la Libertad y Plaza de Abastos con sus calles de enlace; deja fuera Calle San Juan alta, Victoria, Santiago, castillo, San Juan de Dios, etc.
- **Máscara de zona:** [main.js](main.js) construye una sola vez `zonaGrid` sobre la rejilla de medio metro (`fillZone(NIVEL_1.polygon)`), independiente de la rejilla física. `inZone(x,z)` consulta la máscara; `rawFree(x,z)` es la comprobación física de siempre; `free(x,z) = rawFree(x,z) && inZone(x,z)`. El entorno (árboles, farolas) y la colocación de vecinos (`walkerSpot`) usan `rawFree` para que la ciudad siga existiendo y los viandantes no desaparezcan por estar en zona cerrada.
- **A pie, rutas, coche y guardado:** `refreshGrid()` limita el relleno conexo a `zonaGrid`; `plan()` y `nearest()` solo buscan celdas abiertas de la zona; `snapDestination()`, `travel()`, `selectPlace()` y el toque en el mapa rechazan destinos de zonas cerradas con un aviso; `collision()` recibe `inZone` para los coches y `drive()` se detiene en el borde mostrando «Zona bloqueada». Al intentar cruzar a pie el borde aparece el aviso «Zona bloqueada · Nivel 1: La Alameda y alrededores».
- **Partidas antiguas:** `applyPose()` rechaza poses fuera del mapa, recoloca las poses guardadas en zona cerrada en el hueco abierto más cercano (o en el punto de partida `(2,4)` si no hay ninguno cerca) y una pose en coche fuera de zona cae a pie dentro del nivel.
- **Interfaz y mapa:** el HUD muestra **Nivel 1 · La Alameda** y el progreso `X / 5`; el botón del cuaderno muestra `X/5`; el cuaderno trabaja con `levelInfo()`, `levelQuestions()` y `levelPosition()`. El minimapa pinta en negro opaco todo lo que queda fuera de la zona abierta, con el borde dorado del límite; el plano grande sombrea la ciudad cerrada y también marca el borde dorado.

### Paquete oficial de 5 preguntas

| ID | Lugar | Pregunta | Respuesta canónica | Pregunta / pista |
|---:|---|---|---|---|
| 320 | Ayuntamiento | ¿Dónde se encuentra el ayuntamiento de Medina Sidonia? | Plaza de España | Paco / José |
| 321 | La Alameda | ¿Por qué recibe La Alameda ese nombre? | Por los álamos | Andrés / Inés |
| 390 | Ayuntamiento | ¿Cómo se llama la plaza situada detrás del Ayuntamiento? | Plaza de la Libertad | José / María |
| 325 | Ayuntamiento | ¿Qué dulce típico es el más conocido de Medina Sidonia? | Alfajores | Celia / Luis |
| 338 | Plaza de Abastos | ¿Cuál es el ingrediente principal del alfajor? | Miel | Lucía / Antonia |

- Todas son de dificultad 1, están dentro de la zona 1 y se responden con una palabra o expresión corta. 320 y 390 aceptan variantes con artículo o preposición; 321 acepta cualquier respuesta que mencione **álamos**; 325 acepta cualquier frase que contenga **alfajores**; 338 acepta **miel**.
- **Revelado:** al empezar hay 3 preguntas disponibles (`320, 321, 390`); cada acierto revela la siguiente del paquete (`3 + resueltasDelNivel`). Las preguntas fuera del paquete no se pueden activar, completar ni responder; tampoco aparecen en las curiosidades de los vecinos.
- **Preguntones y pistas:** `NIVEL1_ROLES` en [misiones.js](misiones.js) asigna los vecinos de la zona a las cinco preguntas; todos están dentro de la zona, son alcanzables y su paseo no sale de ella. Se conservan los overrides históricos 304 Ana, 305 Miriam y 306 Rosa para el banco global.
- **Al completar las 5:** el cuaderno muestra «¡Nivel 1 completado! Los siguientes niveles se añadirán en próximas versiones». No se abre ninguna zona nueva ni se genera código todavía.

## Nivel 2 implantado en la 0.64.0: Calle San Juan e Iglesia de la Victoria

### Zona y desbloqueo

- **Datos del nivel:** [nivelesDatos.js](nivelesDatos.js) define `NIVEL_2` con `id: 2`, nombre y zona **Calle San Juan e Iglesia de la Victoria**, lugares `Calle San Juan`, `Iglesia de la Victoria` y `Monasterio de San Cristóbal y Santa Rita`, polígono `[[-45,-200],[85,-200],[85,-82],[-45,-82]]` y `preguntas: PREGUNTAS_POR_NIVEL[2]` (`331, 349, 333, 245, 358`). `NIVELES=[NIVEL_1,NIVEL_2]`.
- **Límite y contenido:** la zona 2 linda con la zona 1 en `z = -82` y cubre el corredor de Calle San Juan, el Monasterio de San Cristóbal y Santa Rita, la Plaza de la Cruz, la Iglesia de la Victoria y el tramo oeste de Calle Victoria hasta x = 85, de modo que los vecinos de las preguntas del nivel 2 quedan dentro. Las zonas de los niveles 3–9 siguen cerradas.
- **Desbloqueo:** `nivelesDesbloqueados(completadas)` devuelve `[1]` mientras el nivel 1 no está completo y `[1,2]` al resolver sus 5 preguntas; `nivelActual(completadas)` devuelve el nivel activo (nivel 2 al completar el 1). [misiones.js](misiones.js) usa esas funciones en `missionStore()`: el paquete activo, el revelado `3 + resueltasDelNivel`, las disponibles y `futureQuestion` son los del nivel activo, y `unlockedLevels()` expone los niveles abiertos.
- **Máscara y mapa:** [main.js](main.js) rellena `zonaGrid` con `applyZoneLevels(ids)` a partir de los polígonos de los niveles abiertos y `syncLevelZones()` recalcula la máscara, `refreshGrid()`, `plan()` y `openLevelIds` cuando cambian los niveles desbloqueados. Se invoca al restaurar (`applySnapshot`), al empezar partida (`newGame`) y en el guardado del cuaderno tras responder o activar preguntas. El mapa y el minimapa pintan la unión de zonas abiertas y el borde dorado de cada una; los avisos de zona bloqueada listan las zonas abiertas.
- **Aviso y HUD:** al responder la quinta pregunta del nivel 1 desde el cuaderno se muestra «¡Nivel 1 completado! Se ha abierto el nivel 2: Calle San Juan e Iglesia de la Victoria (Calle San Juan e Iglesia de la Victoria). Habla con sus vecinos: ya tienes 3 preguntas disponibles.». El HUD y el cuaderno pasan a `Nivel 2 · Calle San Juan e Iglesia de la Victoria` con `0/5`; las charlas, rangos y mensajes de completado usan el nivel activo.
- **Guardado:** `saveSummaryLine()` calcula el nivel y el progreso con `nivelActual`; una partida guardada con el nivel 1 completo restaura el nivel 2 y su zona abierta; una partida nueva vuelve a cerrar la zona 2.

### Paquete oficial de 5 preguntas

| ID | Lugar | Pregunta | Respuesta canónica |
|---:|---|---|---|
| 331 | Iglesia de la Victoria | ¿Cuántos colegios hay en Medina Sidonia contando el de la pedanía de San José de Malcocinado? | 5 |
| 349 | Iglesia de la Victoria | ¿Cuál es el nombre actual de la calle «Tapia»? | Dr. Thebussem |
| 333 | Monasterio de San Cristóbal y Santa Rita | ¿Qué colegio tiene el sobrenombre de «Las Monjas»? | Colegio Nuestra Señora de la Paz |
| 245 | Monasterio de San Cristóbal y Santa Rita | ¿Cómo es conocido el convento de San Cristóbal y Santa Rita? | Monjas de abajo |
| 358 | Monasterio de San Cristóbal y Santa Rita | ¿Qué tres puertas históricas se conservan en Medina Sidonia? | Arco de la Pastora, Arco de Belén y Puerta del Sol |

## Nivel 3 implantado en la 0.69.0: La Iglesia Mayor y el Arco de Belén

- **Datos:** `NIVEL_3` en [nivelesDatos.js](nivelesDatos.js), con lugares `Portada de la Iglesia Mayor` y `Arco de Belén`, polígono `[[85,-150],[120,-190],[200,-180],[200,-95],[150,-60],[105,-60],[100,-80],[85,-95]]` y paquete `PREGUNTAS_POR_NIVEL[3]` (`303, 264, 178, 365, 95`). `NIVELES=[NIVEL_1,NIVEL_2,NIVEL_3]`. La zona 3 linda con la 2 en `x=85` a lo largo de Calle Victoria y cubre el corredor hasta el Arco de Belén, Calle Cilla, la Plaza de la Iglesia Mayor y Santa María la Coronada. `novedades`: nueva zona, entorno de Santa María la Coronada y su interior visitable.
- **Desbloqueo:** al completar el nivel 2, el diálogo se titula «¡Nivel 3 desbloqueado!» y enumera las novedades; el HUD pasa a `Nivel 3 · La Iglesia Mayor y el Arco de Belén` con `0/5` y 3 preguntas disponibles (`303, 264, 178`). La máscara, el mapa, el guardado y la partida nueva funcionan con las tres zonas; las zonas 4–9 siguen cerradas.
- **Pruebas:** bloque `Nivel 3 (0.69.0)` en `testtail`: cierre previo, apertura con la quinta respuesta del nivel 2 desde el cuaderno, HUD, puntos transitables, zonas 4–9 cerradas, lugares/vecinos/rutas, destinos, guardado/restauración, nivel 3 completo y partida nueva.

## Niveles 4–9 implantados en la 0.71.0

- **Datos:** `NIVEL_4` a `NIVEL_9` en [nivelesDatos.js](nivelesDatos.js), con `NIVELES` conteniendo los nueve niveles. Cada uno define `polygon` (salvo el nivel 8, que usa `polygons`) y su paquete `PREGUNTAS_POR_NIVEL[id]`.
  - **4 · Convento de las Descalzas y Puerta del Sol:** `[[110,-175],[230,-175],[230,-360],[110,-360]]`; `366, 47, 104, 162, 188`.
  - **5 · Iglesia de Santiago:** `[[-250,-195],[-25,-195],[-25,-315],[-250,-315]]`; `310, 266, 329, 257, 106`.
  - **6 · El Castillo:** `[[88,-185],[335,-185],[335,140],[88,140]]`; `304, 244, 241, 355, 39`.
  - **7 · Arco de la Pastora:** `[[-170,-305],[-25,-305],[-25,-525],[-170,-525]]`; `341, 367, 386, 305, 336`.
  - **8 · El Caminillo:** cuatro piezas (`polygons`) desde la Avenida del Mar hasta el Paseo de la Feria, el Pabellón Barucio Caropo y El Caminillo, unidas por una calle estrecha que rodea San Juan de Dios sin abrirlo; `327, 380, 247, 323, 287`.
  - **9 · Iglesia de San Juan de Dios y el Instituto:** `[[-385,-880],[-250,-880],[-250,-985],[-385,-985]]`; `306, 125, 361, 90, 78`.
- **Zonas múltiples:** [main.js](main.js) añade `levelRings(level)`, que reúne `polygon` y `polygons`; `applyZoneLevels()` rellena todas las piezas y el plano dibuja sus anillos. En el nivel 8 las piezas se solapan con las zonas anteriores o entre sí para que la ruta sea transitable.
- **Vecinos:** [misiones.js](misiones.js) sustituye `NIVEL1_ROLES` por `ROLE_OVERRIDES`; en el nivel 8 las preguntas y pistas usan a Fernando, Patricia y Cristina, vecinos del Pabellón y del Paseo de la Feria, para no depender de Rosa (San Juan de Dios, nivel 9).
- **Pruebas:** bloque `Niveles 4–9 (0.71.0)` en `testtail`: comprueba los nueve niveles, el cierre previo de cada zona, la apertura en cadena, el HUD, las 30 preguntas, lugares, vecinos y rutas simuladas hasta cada rol, destinos, guardado/restauración con nivel 4 y partida nueva.

## Todo el mapa abierto al completar el nivel 9 (0.73.0)

- **Regla:** al resolver las 5 preguntas del nivel 9 (45/45 y los nueve niveles completos), `allLevelsComplete()` activa `fullMapOpen=true` y `applyZoneLevels(ids,true)` llena toda la máscara `zonaGrid`: cualquier calle, plaza o camino transitable de la ciudad queda accesible a pie, en coche o en patín. Hasta ese momento la máscara sigue limitada a las zonas de los niveles desbloqueados.
- **Mapa y minimapa:** con `fullMapOpen` activo no se sombrean las zonas cerradas ni se dibuja el borde dorado de zona; se ve todo el callejero. Al guardar y restaurar una partida con el nivel 9 completo se recupera el mapa entero; una partida nueva vuelve a cerrar las zonas y deja solo La Alameda.
- **Aviso:** al responder la quinta pregunta del nivel 9 el cuaderno anuncia «Has terminado los 9 niveles disponibles y se ha abierto todo el mapa de Medina Sidonia. El siguiente nivel será un viaje al tiempo.» Las charlas de los vecinos y el cuaderno también recuerdan que todo el mapa queda abierto.
- **Pruebas:** el bloque `Mapa completo al completar el nivel 9 (0.73.0)` de `testtail` comprueba que con 4 aciertos del nivel 9 aún no se abre, que la quinta lo abre, que hay celdas transitables fuera de los nueve polígonos que pasan a ser libres, que un destino físico exterior se puede marcar, que el guardado lo conserva, que una partida nueva lo cierra y que la versión light anota el viaje al tiempo.

## Nivel 10: Viaje al tiempo (implantación inicial en la 0.74.0)

**Estado:** siguiente nivel acordado con Antonio el 1 de enero de 2027. **Implantación inicial en la 0.74.0**: ya se puede viajar a la Medina Sidonia de 1728 desde el Arco de la Pastora; la transformación completa del mundo de 1728 y sus preguntas quedan pendientes.

**Idea.** Al completar el nivel 9 se abre todo el mapa y se desbloquea el nivel 10: un **viaje al tiempo** a la época en la que Medina Sidonia se limitaba a la muralla y su interior. La entrada al pasado será un elemento interactivo en un monumento o lugar emblemático: pulsar un botón, accionar un mecanismo o entrar y tocar algo. El aspecto y la época exactos están por decidir.

**Dónde podría estar la entrada (candidatos).**

| Lugar | Por qué encaja | Disparador posible | Época natural |
|---|---|---|---|
| **Arco de la Pastora / Puerta de la Salada** (recomendado) | Es la puerta más antigua y emblemática (siglo X, andalusí), el tramo de muralla mejor conservado y el acceso noroccidental al recinto; el arco es literalmente una puerta al pasado y está junto a la Fuente Salada | Tocar la dovela central o una columna reutilizada del arco, o tocar el agua de la Fuente Salada; al cruzar el arco se transforma el mundo | Medina andalusí/califal (siglo X), con la mezquita en el solar de la Iglesia Mayor y el alcázar en el cerro |
| **Puerta del Sol** | Oriente y sol: símbolo del tiempo; puerta este del recinto, con plazoleta y escalera; la forma actual es del siglo XIX pero el paso es original | Tocar una clave o un reloj de sol en la puerta, o accionarlo al amanecer/atardecer | Transición desde el recinto medieval hacia la ciudad moderna |
| **Arco de Belén e Iglesia Mayor** | Entrada suroeste al corazón medieval (Plaza de la Iglesia Mayor: mezquita/iglesia, concejo, cárcel, mercado); la puerta islámica original está enmascarada tras una vivienda y el arco actual es de los siglos XVI–XVII | Tocar la hornacina de la Virgen de Belén o una columna antigua de Santa María la Coronada | Medina cristiana medieval / Ducado de Medina Sidonia (siglos XIII–XV) |
| **Castillo y cisternas romanas** | Origen y cota más alta de la ciudad; las cisternas y aljibes son un submundo ya modelado, muy misterioso | Bajar a la cisterna y tocar una piedra o el agua | Asido romana o la Medina primitiva de la fortaleza |
| Puerta de Jerez, Postiguillo y Puerta de la Carnicería | Restos de puertas desaparecidas, poco reconocibles | Segundo acceso o pistas ocultas | Cualquiera de las anteriores |

**Recomendación provisional:** **Arco de la Pastora (Puerta de la Salada)**, por antigüedad, simbolismo, conservación y por ser una puerta física al recinto amurallado. La Fuente Salada sirve además como pista visible (agua que nace al pie de la muralla) y permite un disparador tangible sin inventar un botón moderno. Si se prefiere una entrada vinculada al tiempo, la **Puerta del Sol** es la alternativa temática; si se prefiere el corazón cristiano medieval, **Arco de Belén + Iglesia Mayor**.

**Decisión de Antonio (1 de enero de 2027):** entrada en el **Arco de la Pastora / Fuente Salada** y fecha de destino **1728**. Se elige 1728 porque ya están construidos casi todos los monumentos (Iglesia Mayor completa y torre en 1623, Santiago, Caballerizas, Victoria en 1709, San Juan de Dios, San Cristóbal en 1651, Descalzas en 1692 y Ayuntamiento desde 1677) y es el año del nuevo plano de ampliación del Ayuntamiento (Juan Rodríguez Acedo). En 1728 todavía no existen la Plaza de Abastos (1871), la forma actual de la Puerta del Sol (siglo XIX) ni el paseo de la Alameda (siglo XIX); la ciudad ya tenía arrabales extramuros desde el siglo XVI, aunque el recinto amurallado seguía en pie.

### Época óptima para visitar (investigación, 1 de enero de 2027)

**Criterio:** que la ciudad siga encerrada en la muralla, que estén ya construidos el mayor número de monumentos posible y que la fecha sea significativa.

**Cronología de construcción (fuentes: Turismo de Medina Sidonia, BOE, tesis doctorales y estudios arqueológicos citados al final).**

| Monumento | Fecha clave |
|---|---|
| Muralla urbana y puertas (Salada/Pastora, Belén, Sol, Jerez y postigos) | Medieval islámica; bula de Nicolás V en 1453 y campaña del II duque para reparar murallas y castillo; el dibujo de Barrantes Maldonado (1541) muestra el recinto completo |
| Arco de la Pastora / Puerta de la Salada | Siglo X (califal) |
| Arco de Belén | Puerta original islámica; el hueco actual es de finales del siglo XVI o principios del XVII |
| Puerta del Sol | Original medieval; la forma actual es de la remodelación del siglo XIX |
| Castillo | *Castellum* romano (siglo I a. C.), alcázar islámico (siglo XI) y castillo medieval desde mediados del siglo XV por el II duque Enrique de Guzmán (bula de 1453), culminado en vida de este († 1492) |
| Iglesia Mayor de Santa María la Coronada | Sobre la mezquita; iglesia mudéjar desde finales del siglo XIV; el edificio gótico-plateresco actual se inicia en 1514/1518 y se termina en 1615; torre en 1623 |
| Iglesia de Santiago | Ermita/parroquia desde finales del siglo XIV; fábrica actual entre finales del XV y principios del XVI; reformas en 1636 y 1726 |
| Caballerizas del Duque | Siglo XVI |
| San Juan de Dios e Iglesia de la Victoria | Fundación en 1579 extramuros; permuta en 1650; templos actuales de finales del XVII (Victoria 1676–1709; San Juan de Dios reformado en la misma época) |
| Convento de San Cristóbal y Santa Rita (Monjas de Abajo) | Beaterío desde 1490 en la ermita extramuros de San Cristóbal; convento actual en el centro 1646–1651 |
| Convento de las Descalzas (Monjas de Arriba) | Fundado en 1687; obras entre 1688 y 1692 |
| Ayuntamiento | Obras desde 1673 (primer cabildo en 1677); ampliación 1728–1778; última planta en el siglo XIX |
| Plaza de Abastos | 1871 |

**Cuándo empieza a desbordar la muralla:** ya en la primera mitad del siglo XVI el vecindario había abierto postigos y formado arrabales a la salida de las puertas; los estudios urbanos sitúan la expansión extramuros a partir del siglo XVI. Por tanto, una ciudad «limitada a la muralla y su interior» obliga a quedarse, como máximo, en torno a 1500.

**Fechas significativas:** 1440 (señorío de la Casa de Guzmán), 1444–1445 (título de duque), 1453 (bula de Nicolás V para el castillo y las murallas), **25 de marzo de 1472** (Enrique IV otorga a Medina Sidonia el **título de Ciudad** en Badajoz), 14 de abril de 1472 (licencia para que el cabildo catedralicio de Cádiz resida en Medina), 27 de diciembre de 1473 (toma temporal de la villa por Rodrigo Ponce de León), 1492 (muerte del II duque Enrique de Guzmán y de su rival Rodrigo Ponce de León; fin de las guerras señoriales; año de 1492), 1515 (ordenanza para impedir que se sacara piedra de las murallas).

**Conclusión.**

- **Óptimo si se exige ciudad limitada a la muralla: 1492 (finales del siglo XV).** Es el último momento con la ciudad todavía intramuros y reúne ya la muralla y sus puertas, el castillo nuevo terminado en vida del II duque († 1492), la Iglesia Mayor mudéjar con su claustro, la iglesia de Santiago en su fábrica de transición y la Fuente Salada. Además 1492 es una fecha mayor (conquista de Granada, viaje de Colón) y localmente cierra la rivalidad entre Guzmanes y Ponce de León con la muerte de ambos señores.
- **Fecha local más significativa: 25 de marzo de 1472**, título de Ciudad (y cabildo catedralicio en abril). Tiene un monumento menos: el castillo ducal está en obras y el alcázar islámico, arruinado.
- **Si no se exige intramuros y se prioriza «máxima cantidad de monumentos»: 1709–1728.** Están todos los edificios actuales salvo la Plaza de Abastos (1871), pero la ciudad ya había desbordado la muralla desde el siglo XVI y las murallas se usaban como cantera, así que no cumple la premisa de la ciudad amurallada.

**Fuentes principales:** [Recinto amurallado](https://www.turismomedinasidonia.es/arte-y-cultura/patrimonio-historico/recinto-amurallado), [Iglesia Mayor](https://www.turismomedinasidonia.es/arte-y-cultura/patrimonio-eclesiastico/iglesia-santa-maria-mayor-la-coronada), [Santiago](https://turismomedinasidonia.es/arte-y-cultura/patrimonio-eclesiastico/santiago-el-mayor), [Victoria](https://turismomedinasidonia.es/arte-y-cultura/patrimonio-eclesiastico/iglesia-victoria), [San Cristóbal](https://www.turismomedinasidonia.es/arte-y-cultura/patrimonio-eclesiastico/convento-san-cristobal), [Descalzas](https://guiadigital.iaph.es/sys/productos/ClausurasCadiz/medinasidonia/jesusmariajose/conventoJesusMariaJoseFundacion.html), [Caballerizas](https://turismomedinasidonia.es/arte-y-cultura/patrimonio-historico/caballerizas), [Ayuntamiento](https://www.turismomedinasidonia.es/arte-y-cultura/patrimonio-historico/ayuntamiento), [Castillo](https://turismomedinasidonia.es/arte-y-cultura/patrimonio-historico/castillo), [BOE-A-2002-687](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2002-687), [Guzmán. La casa ducal de Medina Sidonia…](https://e-archivo.uc3m.es/rest/api/core/bitstreams/d64a6a83-ee9b-4338-9cf2-aebfc34c8f1d/content), [representación artística y poder de los duques…](https://idus.us.es/server/api/core/bitstreams/5ac4d208-c3a7-4833-bacc-b4d519eb41f8/content) y [estudio arqueológico de la muralla](https://www.juntadeandalucia.es/cultura/tabula/bitstream/20.500.11947/26043/1/AAA_2013_398_oca%c3%b1aerdozain_victoria19_cadiz.pdf).

### Implantado en la 0.74.0 (primera versión jugable)

- **Desbloqueo:** `viajeDesbloqueado()` es cierto al completar los nueve niveles (45/45). Al completarlo aparece un **portal** (sprite con «1728» sobre el arco) en el **Arco de la Pastora** y, junto a él, la acción cambia a **Viajar a 1728**.
- **Entrada:** `VIAJE_1728={x:-61.2,z:-392.2,r:8}` (Arco de la Pastora / Fuente Salada). Pulsar Acción (E) cerca del portal llama a `viajarEnTiempo()`; repetirlo en 1728 devuelve a 2027. La acción se muestra en el HUD como «Viajar a 1728» / «Volver a 2027».
- **Medina Sidonia en 1728:** `en1728` activa `applyViajeVisuals()`: se ocultan y desactivan los coches (no se puede conducir), el patín y el busto del Doctor Thebussem; el jugador queda a pie. La máscara de zonas se cierra a `NIVELES_1728=[1,2,3,4,5,6,7]` (Medina y alrededores; quedan fuera El Caminillo y San Juan de Dios, niveles 8–9). El canvas recibe el filtro sepia `#view.viaje-1728`, el cuerpo lleva la clase `viaje-1728`, aparece el distintivo `#timeTravelBadge` («1728 · Medina Sidonia · Viaje al tiempo») y el HUD muestra `Nivel 10 · Viaje al tiempo · Medina Sidonia, 1728` con 1728 como contador. El plano y el minimapa usan las zonas 1–7.
- **Diálogo de época:** al viajar se abre el diálogo `journal.viajeTiempo(true)` titulado «Año 1728», que resume los monumentos construidos y lo que aún no existe; al volver, «De vuelta en 2027».
- **Guardado:** el snapshot incluye `viaje:true/false`; `applySnapshot()` restaura 1728 si la partida lo guardó y el nivel 9 está completo, y `newGame()` lo cierra. Un guardado de 2027 con nivel 9 completo sigue abriendo todo el mapa.
- **Modo desarrollador:** el panel de `?dev=1` añade el botón **Viaje 1728**, que completa los niveles si hace falta, teletransporta al Arco de la Pastora y viaja a 1728 (o vuelve a 2027 si ya estás allí).
- **Pruebas:** el bloque `Viaje al tiempo (nivel 10, 1728) (0.74.0)` de `testtail` comprueba el bloqueo antes del nivel 9, el portal, la acción, el viaje, el mapa de 1728, los coches ocultos, el patín desactivado, el HUD/distintivo, el guardado/restauración en 1728, la vuelta a 2027 y la partida nueva.

**Qué queda pendiente.** La transformación completa del mundo de 1728: sustituir o retirar el mobiliario moderno (farolas, rótulos, coches ya ocultos), levantar la ciudad intramuros con casas y muralla de época, mostrar fuera de la muralla campos/huertas/arrabales y no los barrios modernos, y definir las preguntas del nivel 10. La primera versión ya permite viajar, guardar y volver.

## Versión light de depuración (0.71.0)

[light.html](../light.html) es una página HTML autónoma, solo de texto y sin WebGL, para depurar las preguntas y la progresión sin ir andando por el mapa. No está enlazada desde el juego ni desde la web promocional, lleva `noindex` y guarda su progreso en `localStorage` (`medina.light.1`), separado de las partidas del juego.

- **Qué muestra:** al abrirse, solo está abierto el nivel 1 con sus **5 preguntas** visibles a la vez (no hay revelado de 3 en 3). Cada pregunta tiene formulario de respuesta, se marca como completada al acertar y usa el mismo validador `comprobarRespuesta()` del juego. Al completar las 5, aparece una celebración («¡Bien! Ya puedes ver el nivel 2») y se abre el paquete del nivel siguiente. Las preguntas completadas quedan señaladas en verde con su respuesta canónica.
- **Desbloqueos por estado:** el panel de estado separa lo abierto ahora (mapas/zonas y habilidades), lo bloqueado con el nivel en que se abre y lo futuro. El coche figura como habilidad base del nivel 1; el **patinete eléctrico** se desbloquea al llegar al **nivel 3**; la **máquina de teletransporte** se muestra como idea futura sin nivel asignado. Cada nivel indica qué desbloquea al llegar, y si un nivel solo aporta una habilidad se marca como **«Solo habilidad»** (`soloHabilidad` en `estadoLight()`).
- **Paquetes:** los 9 niveles tienen 5 preguntas curadas cada uno (45 en total, sin repetir), tomadas de `PREGUNTAS_POR_NIVEL` (columna `nivel` de `preguntas.xlsx`). Todos usan los paquetes oficiales y están implantados como zonas del 3D (0.71.0). El libro maestro ordena sus filas en bloques por nivel (1–9 con 5 preguntas cada uno y 345 en «Sin asignar»).
- **Utilidades de depuración:** cada pregunta despliega su solución y datos (canónica, respuestas aceptadas, opciones descartadas, pistas, lugar, coordenadas, dificultad y orden original) y permite rellenar la canónica o desmarcarla. Las opciones de depuración permiten saltar a un nivel (marca los anteriores como completados), marcar todo como completado y reiniciar el progreso.

| Nivel | Zona / mapa | Desbloquea al llegar | Paquete curado (IDs) |
|---:|---|---|---|
| 1 | La Alameda y alrededores | Zona inicial y coche (base) | **Oficial:** 320, 321, 390, 325, 338 |
| 2 | Calle San Juan e Iglesia de la Victoria | Zona de San Juan y la Victoria (implantado en 0.64.0) | 331, 349, 333, 245, 358 |
| 3 | La Iglesia Mayor y el Arco de Belén | Zona de la Iglesia Mayor y Belén (implantado en 0.69.0) y **patinete eléctrico** | 303, 264, 178, 365, 95 |
| 4 | Convento de las Descalzas y Puerta del Sol | Zona de las Descalzas y Puerta del Sol | 366, 47, 104, 162, 188 |
| 5 | Iglesia de Santiago | Zona de Santiago | 310, 266, 329, 257, 106 |
| 6 | El Castillo | Zona del castillo y el molino | 304, 244, 241, 355, 39 |
| 7 | Arco de la Pastora | Zona de la Pastora, Fuente Salada y Punto | 341, 367, 386, 305, 336 |
| 8 | El Caminillo | Zona del Caminillo (sin delimitar) | 327, 380, 247, 323, 287 |
| 9 | Iglesia de San Juan de Dios y el Instituto | Zona de San Juan de Dios | 306, 125, 361, 90, 78 |
| — | Máquina de teletransporte | Idea futura, sin nivel asignado | — |

Los datos viven en [nivelesLight.js](nivelesLight.js) (`NIVELES_LIGHT`, `DESBLOQUEOS_FUTUROS`, `estadoLight()`) y en el generado `nivelesPreguntas.js`; el nivel se abre cuando el anterior está completo (todas sus preguntas acertadas). Para añadir un nivel de solo habilidad basta declarar `desbloqueos` con entradas `{tipo:'habilidad', ...}` y sin `zona`; para añadir un desbloqueo futuro, a `DESBLOQUEOS_FUTUROS`.

## Modo desarrollador y estrategia de depuración (0.72.0)

Para depurar sin repetir las 45 preguntas cada vez hay tres herramientas complementarias:

1. **Preguntas y validador: [light.html](../light.html).** Solo texto, sin 3D: muestra los 9 niveles, permite saltar de nivel (marca los anteriores como completados), completar todo, reiniciar y desplegar la solución y los datos de cada pregunta. Es la vía rápida para revisar enunciados, respuestas aceptadas, descartes y desbloqueos.
2. **Juego 3D: modo desarrollador (`?dev=1`).** Añade el parámetro a `Medina.html` o `index.html`:
   - `?dev=1&nivel=N` (N = 1–9): abre directamente el nivel N con los anteriores completados, las zonas abiertas hasta N, el paquete del nivel con 0/5 y sus 3 primeras preguntas reveladas, y teletransporta al jugador al punto `inicio` del nivel. Las zonas posteriores siguen cerradas.
   - `?dev=1` sin `nivel`: retoma la ranura de desarrollo o, si no existe, empieza en el nivel 1.
   - En la esquina inferior derecha aparece un **panel de depuración** plegable: selector de nivel, lista de las 5 preguntas del nivel actual con casilla para marcarlas o desmarcarlas (marcar revela la siguiente y, al marcar la quinta, abre el nivel siguiente), botones **Completar nivel**, **Abrir todos** y **Reiniciar**.
   - **Ranura separada:** el progreso de desarrollo se guarda en `medina.partida.3.dev` (`DEV_SLOT='dev'`), que no aparece en las ranuras del jugador ni toca la partida principal (`medina.partida.3.principal`). Sin `?dev=1` no existe panel ni atajo alguno.
   - Cada nivel define `inicio` en [nivelesDatos.js](nivelesDatos.js): punto dentro de su zona y transitable que usan el teletransporte y las pruebas.
3. **Pruebas automáticas: `npm test`.** El bloque `Modo desarrollador (?dev=1) (0.72.0)` de [testtail](testtail) comprueba la URL, los nueve `inicio`, el salto y teletransporte, el cierre de zonas posteriores, las operaciones del panel, la ranura dev y la restauración.

Al añadir un nivel nuevo: declara su `inicio` en `nivelesDatos.js`, añade su paquete a `preguntas.xlsx` (columna `nivel`) y ejecuta `npm test && npm run build`; después abre `?dev=1&nivel=N` para revisarlo en 3D sin jugar los anteriores.

## Códigos de nivel (continuación tipo juego antiguo)

Además del guardado normal, cada vez que se supera un nivel el juego **entregará un código de nivel**. La idea es la de los juegos antiguos sin guardado: el código permite continuar la partida en el nivel que ya se había alcanzado.

- **Al superar un nivel**, se mostrará el código correspondiente al nivel desbloqueado (por ejemplo, al superar el nivel 1 se entrega el código para continuar en el nivel 2), y quedará también accesible en el cuaderno o en el mapa para poder anotarlo o copiarlo.
- **Al iniciar partida**, la pantalla de inicio ofrecerá una opción para **introducir un código de nivel** y continuar desde ahí, sin tener que repetir los niveles anteriores.
- **Qué desbloquea:** el código abre directamente el nivel indicado y las zonas de los niveles anteriores, y coloca al jugador en el punto inicial de la zona de ese nivel con su paquete de preguntas disponible. El código es un atajo de desbloqueo, no una copia completa de la partida; las partidas guardadas y las copias `MEDINA1…` existentes siguen existiendo aparte.
- **Depuración:** los códigos de nivel sirven también para probar zonas y niveles concretos sin recorrer toda la progresión. Se podrán generar códigos válidos de cualquier nivel para pruebas y depuración.
- **Formato y validación:** tendrá un formato propio y reconocible, distinto de los códigos de partida completos (`MEDINA1…`), con una comprobación o suma de control para detectar errores al teclear. Un código inválido se rechazará con un aviso, sin romper la partida en curso. Debe funcionar sin conexión y sin servidor.
- **Pruebas:** habrá que comprobar que cada nivel entrega su código, que al introducirlo se abre la zona y el nivel correctos, que un código corrupto se rechaza y que los códigos de partida completos anteriores siguen funcionando.

## Bloqueo de zonas y preguntas: arquitectura prevista

- **Zonas:** cada nivel define una o varias zonas del mapa (polígonos o máscara de celdas) y un orden de apertura. La zona del nivel 1 es la única abierta al empezar.
- **Preguntas y vecinos:** las preguntas y los paquetes se asignan por nivel/zona; preguntones y pistas de una pregunta deben estar en zonas ya abiertas (preferentemente en la misma zona, con repliegue a zonas anteriores). Se conservan los overrides previstos (Ana 304, Miriam 305, Rosa 306) siempre que su zona esté abierta.
- **Movimiento a pie, coche y rutas:** el bloqueo debe aplicarse en `free()`, `refreshGrid()`, `plan()`, `nearest()`, `snapDestination()`, `travel()`, `selectPlace()`, en la colisión de coches (`collision()` / `lanes`) y en `applyPose()`. Los vecinos se colocan con la rejilla física, sin desaparecer por estar en zona cerrada.
- **Mapa, buscador y cuaderno:** los destinos de zona cerrada no se pueden marcar como ruta; el mapa puede mostrar las zonas cerradas sombreadas, con candado o aviso de cuántas preguntas faltan. El cuaderno muestra el progreso del nivel actual.
- **Charlas y filtraciones:** las curiosidades de los vecinos no deben revelar preguntas ni lugares de zonas cerradas; el reparto de conversaciones y marcadores se limita a las zonas abiertas.
- **Guardado y compatibilidad:** las zonas abiertas se derivarán de las preguntas completadas. Las partidas antiguas con preguntas de varias zonas o pose en zona cerrada se migrarán sin romperse (se abrirán las zonas acreditadas y, si hace falta, se recolocará la pose o el coche en zona válida).
- **Rendimiento y pruebas:** la máscara de zonas se construye una vez, las aperturas actualizan la rejilla y la ruta sin trabajo por fotograma, y las pruebas cubrirán bloqueo a pie/en coche, rutas, preguntas y pistas en zona abierta, desbloqueo de cada nivel, migración de guardados y presupuesto de arranque.

## Patinete eléctrico y controles (implantado en 0.70.0)

- **Desbloqueo:** el patinete eléctrico del jugador se desbloquea al llegar al **nivel 3 (La Iglesia Mayor y el Arco de Belén)** y sigue disponible en los niveles siguientes. Antes del nivel 3 el botón está oculto y la tecla P avisa de que se desbloquea en el nivel 3.
- **Activación:** botón táctil **Patín** (`#scooter`) en las herramientas, que pasa a **Bajar patín** cuando está activo; en escritorio se alterna con la tecla **P**. El HUD muestra `Patín eléctrico` y el personaje lleva un modelo de patinete visible.
- **Movimiento:** velocidad de paseo 11 m/s (frente a 7 a pie); el joystick táctil dosifica la velocidad. Usa el mismo movimiento, colisiones y zonas que a pie.
- **Edificios:** al entrar en Santa María, Santiago, Victoria o la Plaza de Abastos se desmonta automáticamente con aviso; dentro de un edificio no se puede activar. Entrar en un coche también desmonta el patín.
- **Guardado:** el estado `scooter` se guarda en el snapshot y se restaura validando nivel y edificio; una partida nueva lo desactiva.
- **Joystick táctil (implantado en 0.65.0):** la cruceta `#pad` se sustituyó por `#joystick` + `#stick`: base circular con knob en la esquina inferior izquierda, zona muerta de 0,12, velocidad proporcional al caminar y control de giro/aceleración al conducir, combinado con los pedales táctiles. No tapa Acción, cámara ni pedales. El botón de paseo automático se retiró en la misma versión.

## Expansiones futuras

- **Viaje al tiempo (nivel 10, siguiente):** ver [Nivel 10: Viaje al tiempo](#nivel-10-viaje-al-tiempo-plan-no-implementado). Reestructurará el mundo para mostrar la Medina intramuros de otra época, con la muralla completa y los cambios históricos que se acuerden.
- **Cuevas y cloacas del castillo:** acceder a cuevas dentro del castillo a través de las cloacas romanas o de una excavación, como submundo. Podrá ser el nivel 11 o posteriores.
- **Otras expansiones:** cualquier ampliación futura seguirá el mismo esquema de nivel/zona/paquete y se documentará en este archivo y en [INDICE.md](../INDICE.md).

## Decisiones pendientes antes de implementar

1. Delimitación exacta de las zonas de los niveles 4–9: **resuelta en la 0.71.0**. El nivel 8 usa varias piezas (`polygons`) unidas por el corredor de la Calle San Juan de Dios para no abrir San Juan de Dios antes del nivel 9.
2. Paquetes de 5 preguntas de los niveles 4–9: **resueltos**; se usan los paquetes curados del Excel y la versión light. En el nivel 8 los preguntones y pistas son Fernando, Patricia y Cristina para no depender de Rosa, que pertenece al nivel 9.
3. Cuota exacta de desbloqueo para los niveles 2–9: **resuelta**; se abre un nivel al resolver las 5 preguntas del anterior.
4. Diseño visual de las fronteras y avisos de los siguientes niveles: las zonas ya tienen sombreado, borde dorado y avisos de zona bloqueada; revisar en navegador la unión de las nueve zonas.
5. Pulido del patín eléctrico (modelo y animación al montar) y del joystick táctil en móvil físico.
6. Contenido y numeración de las expansiones: el viaje al tiempo es el nivel 10 (siguiente, no implementado) y las cloacas del castillo quedan para el 11 o posteriores.
7. Códigos de nivel: formato exacto, si al introducirlos las preguntas de niveles anteriores cuentan como resueltas o quedan pendientes, y si se aplican sobre partida nueva o sobre la partida en curso.
8. **Viaje al tiempo (nivel 10):** lugar exacto de la entrada al pasado (recomendado Arco de la Pastora/Fuente Salada; alternativas Puerta del Sol, Arco de Belén/Iglesia Mayor o Castillo/cisternas), época concreta, disparador, si la vuelta es por el mismo sitio y contenido del nivel. No implementar hasta que Antonio lo indique.
