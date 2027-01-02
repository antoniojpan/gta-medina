# Niveles, desbloqueo de zonas y expansiones

**Estado a 2 de enero de 2027 · versión 0.82.0.** El juego 3D tiene implantados los **niveles 1 a 9**: La Alameda y alrededores, Calle San Juan e Iglesia de la Victoria, La Iglesia Mayor y el Arco de Belén, Convento de las Descalzas y Puerta del Sol, Iglesia de Santiago, El Castillo, Arco de la Pastora, El Caminillo e Iglesia de San Juan de Dios y el Instituto. Cada nivel se abre al completar las 5 preguntas del anterior. La **versión light** de depuración muestra los mismos 9 paquetes. Desde la 0.63.0 **cada nivel consta de 5 preguntas curadas** (45 en total) y la asignación vive en la columna `nivel` del libro maestro `preguntas.xlsx`, que alimenta tanto los niveles del 3D como los 9 niveles de `light.html`. El **modo desarrollador** (`?dev=1&nivel=N`) permite abrir cualquier nivel sin responder preguntas (sección propia más abajo). Al completar el nivel 9 se abre **todo el mapa** de Medina Sidonia (0.73.0) y se desbloquea el **nivel 10: Viaje al tiempo**, con entrada en el Arco de la Pastora / Fuente Salada y destino en la **Medina Sidonia de 1492** (finales del siglo XV), con todo el mapa también desbloqueado y caserío y calles de estilo medieval (0.75.0). Los códigos de nivel y las demás expansiones siguen siendo plan futuro. El patinete eléctrico del jugador está implantado desde el nivel 3 (0.70.0). En 0.79.1 el nivel 8 incorpora el **Parque El Caminillo** en su polígono OSM real junto al Arco de la Pastora y la Plaza del Punto, entre la Avenida del Mar y la Avenida de Pascual Cervera (corrige la ubicación provisional de la 0.79.0). En 0.79.2 la **Calle Muro** completa conecta la Plaza del Llanete con el Arco de la Pastora por dentro de la muralla, en 2027 y en 1492. En 0.79.3 la muralla solo muestra en 2027 los restos existentes (puertas conservadas y tres tramos cortos de Calle Muro), mientras que en 1492 se ve el perímetro completo con torres y las puertas de Jerez, Postiguillo y Carnicería construidas. En 0.80.0 la Calle Puerta de Jerez continúa hacia fuera y enlaza por Avenida de la Sierra, glorieta y Avenida de Andalucía con Avenida de Pascual Cervera y El Caminillo en ambos tiempos. En 0.81.0 se añaden casas aproximadas, muros y árboles de la Avenida de Andalucía y de la Calle Puerta de Jerez según Street View, ocultos los edificios modernos en 1492. En 0.82.0 se implanta la Torre de Doña Blanca junto a la Iglesia Mayor, visible en 2027 y 1492, y se ocultan en 1492 las casas actuales de la muralla, sustituidas por caserío de tapial.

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
| 8 | **El Caminillo** | 5 | **Implantado en 0.71.0.** Se abre al completar el nivel 7. Ruta por la Avenida del Mar hasta el Paseo de la Feria, Pabellón Barucio Caropo y El Caminillo. Incluye el **Parque El Caminillo** jugable junto al Arco de la Pastora y la Plaza del Punto, entre la Avenida del Mar y la Avenida de Pascual Cervera (0.79.1). |
| 9 | **Iglesia de San Juan de Dios y el Instituto** | 5 | **Implantado en 0.71.0.** Se abre al completar el nivel 8. Iglesia, instituto, pabellón oeste, anexo y plaza de San Juan de Dios. **Al completarlo se abre todo el mapa** (0.73.0). |
| 10 | **Viaje al tiempo · Medina Sidonia, 1492** | sin preguntas por ahora | **Implantado en 0.74.0 y 0.75.0.** Se desbloquea al completar el nivel 9, con **todo el mapa abierto también en 1492**. La entrada está en el **Arco de la Pastora / Fuente Salada**; al cruzarla se viaja a la Medina Sidonia de **1492**: caserío medieval de tapial, adobe y teja árabe sobre las mismas huellas, calles de tierra y empedrado viejo, sin casas actuales, coches, patín, Ayuntamiento ni Alameda moderna. Preguntas del nivel 10 por definir. Ver [Nivel 10: Viaje al tiempo](#nivel-10-viaje-al-tiempo--medina-sidonia-1492-implantación-0740-0750). |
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
  - **8 · El Caminillo:** cinco piezas (`polygons`) desde la Avenida del Mar hasta el Paseo de la Feria, el Pabellón Barucio Caropo y El Caminillo, unidas por una calle estrecha que rodea San Juan de Dios sin abrirlo, más el polígono del Parque del Caminillo entre la Avenida del Mar y la Avenida de Pascual Cervera; `327, 380, 247, 323, 287`.
  - **9 · Iglesia de San Juan de Dios y el Instituto:** `[[-385,-880],[-250,-880],[-250,-985],[-385,-985]]`; `306, 125, 361, 90, 78`.
- **Zonas múltiples:** [main.js](main.js) añade `levelRings(level)`, que reúne `polygon` y `polygons`; `applyZoneLevels()` rellena todas las piezas y el plano dibuja sus anillos. En el nivel 8 las piezas se solapan con las zonas anteriores o entre sí para que la ruta sea transitable.
- **Vecinos:** [misiones.js](misiones.js) sustituye `NIVEL1_ROLES` por `ROLE_OVERRIDES`; en el nivel 8 las preguntas y pistas usan a Fernando, Patricia y Cristina, vecinos del Pabellón y del Paseo de la Feria, para no depender de Rosa (San Juan de Dios, nivel 9).
- **Pruebas:** bloque `Niveles 4–9 (0.71.0)` en `testtail`: comprueba los nueve niveles, el cierre previo de cada zona, la apertura en cadena, el HUD, las 30 preguntas, lugares, vecinos y rutas simuladas hasta cada rol, destinos, guardado/restauración con nivel 4 y partida nueva.

## Todo el mapa abierto al completar el nivel 9 (0.73.0)

- **Regla:** al resolver las 5 preguntas del nivel 9 (45/45 y los nueve niveles completos), `allLevelsComplete()` activa `fullMapOpen=true` y `applyZoneLevels(ids,true)` llena toda la máscara `zonaGrid`: cualquier calle, plaza o camino transitable de la ciudad queda accesible a pie, en coche o en patín. Hasta ese momento la máscara sigue limitada a las zonas de los niveles desbloqueados.
- **Mapa y minimapa:** con `fullMapOpen` activo no se sombrean las zonas cerradas ni se dibuja el borde dorado de zona; se ve todo el callejero. Al guardar y restaurar una partida con el nivel 9 completo se recupera el mapa entero; una partida nueva vuelve a cerrar las zonas y deja solo La Alameda.
- **Aviso:** al responder la quinta pregunta del nivel 9 el cuaderno anuncia «Has terminado los 9 niveles disponibles y se ha abierto todo el mapa de Medina Sidonia. El siguiente nivel será un viaje al tiempo.» Las charlas de los vecinos y el cuaderno también recuerdan que todo el mapa queda abierto.
- **Pruebas:** el bloque `Mapa completo al completar el nivel 9 (0.73.0)` de `testtail` comprueba que con 4 aciertos del nivel 9 aún no se abre, que la quinta lo abre, que hay celdas transitables fuera de los nueve polígonos que pasan a ser libres, que un destino físico exterior se puede marcar, que el guardado lo conserva, que una partida nueva lo cierra y que la versión light anota el viaje al tiempo.

## Nivel 10: Viaje al tiempo · Medina Sidonia, 1492 (implantación 0.74.0–0.75.0)

**Estado:** nivel acordado con Antonio el 1 de enero de 2027. Primera versión jugable en la 0.74.0 con fecha 1728; el 2 de enero de 2027 Antonio pidió **todo el mapa desbloqueado en el nivel 10** y una **época anterior a 1728 con cambio drástico de estilo** (casas antiguas, calles de tierra, nada de ladrillo blanco actual). La 0.75.0 cambia el destino a **1492 (finales del siglo XV)** e implanta el caserío, las calles y la ocultación de la ciudad moderna.

**Idea.** Al completar el nivel 9 se abre todo el mapa y se desbloquea el nivel 10: un **viaje al tiempo** a la Medina Sidonia de 1492, cuando la ciudad vivía intramuros (con un pequeño arrabal en torno a la ermita de Santiago) y las casas eran de tapial, adobe y teja árabe. La entrada está en el **Arco de la Pastora / Fuente Salada** (se evaluaron también Puerta del Sol, Arco de Belén/Iglesia Mayor y Castillo/cisternas; se eligió el Arco de la Pastora por antigüedad, simbolismo y cercanía a la Fuente Salada).

**Por qué 1492 y no 1728.** 1728 reunía casi todos los monumentos actuales, pero la ciudad ya había desbordado la muralla en el siglo XVI y su caserío se parecía demasiado al de hoy (paredes blancas, calles pavimentadas, coches ocultos solo por encima). En 1492 la ciudad está aún intramuros y el contraste de estilo es total: casas bajas de tierra y teja, calles de tierra, sin Ayuntamiento, sin Alameda moderna, sin Plaza de Abastos, sin conventos del XVII ni fachadas blancas actuales. Además 1492 es fecha mayor (conquista de Granada, viaje de Colón; localmente mueren el II duque Enrique de Guzmán y Rodrigo Ponce de León).

### Estilo de las casas y calles en 1492 (investigación)

**Vivienda medieval andaluza y gaditana.**
- **Alturas y planta:** casas de **una o dos plantas**, organizadas en torno a un patio interior (zaguán → patio → estancias), con pocas ventanas al exterior y muros altos que buscan la intimidad; en las casas más humildes hay ventanucos pequeños sin postigos.
- **Materiales:** **tapial, adobe, ladrillo y piedra** (en Medina abunda la piedra local), con revoco, enlucido o agramilado y encalado parcial; no el ladrillo blanco homogéneo actual. La arquitectura popular gaditana usa barro, piedra y cal; el blanqueo se repite con el tiempo, pero en la Edad Media no todas las casas eran blancas.
- **Cubiertas:** armaduras de **madera** con **teja árabe** a una o dos aguas (o tejado a cuatro aguas), y terrados de tierra apisonada en algunas; sin los balcones, miradores y persianas de las casas modernas.
- **Composición de la fachada:** muro macizo con pocos huecos, puerta de madera pequeña y ventanas diminutas; el color dominante es el de la tierra (ocre, albero, marrón, gris piedra) con algún encalado apagado.

**Medina Sidonia en el siglo XV.**
- El paisaje cultural del IAPH señala que durante el siglo XV el pueblo **vivió intramuros con un pequeño arrabal en torno a la ermita de Santiago**; el urbanismo de la Villa Vieja (siglos XIV–XVI) conserva restos de viviendas y el trazado de una **calle empedrada**, frente a calles de tierra apisonada.
- El estudio de la vivienda sevillana de los siglos XV–XVI describe casas de una o dos plantas, predominio de **tapial y ladrillo** enlucido o agramilado, armaduras de madera y escasez de vanos al exterior; es el mismo modelo doméstico que llega a Medina.
- Las calles son **estrechas, irregulares y con fuertes pendientes**, de **tierra** en su mayoría y con tramos **empedrados**; no hay aceras modernas, asfalto, rejillas ni farolas de forja.

**Fuentes de la investigación:** [Paisaje de Interés Cultural de frontera de Medina Sidonia (IAPH)](https://repositorio.iaph.es/bitstream/11532/324504/6/Ficha_divulgativa_paisaje_interes_cultural_medina_sidonia.pdf), [estudio arqueológico de la muralla y contexto urbano](https://www.juntadeandalucia.es/cultura/tabula/bitstream/20.500.11947/26043/1/AAA_2013_398_oca%c3%b1aerdozain_victoria19_cadiz.pdf), [Villa Vieja (Turismo de Medina Sidonia)](https://turismomedinasidonia.es/arte-y-cultura/patrimonio-historico/villa-vieja), [representación artística y poder de los duques de Medina Sidonia (idUS)](https://idus.us.es/server/api/core/bitstreams/5ac4d208-c3a7-4833-bacc-b4d519eb41f8/content), [Urbanismo y arquitectura popular en Cádiz (UAM)](https://repositorio.uam.es/server/api/core/bitstreams/882fcd4c-b186-43e3-8127-542d4cdb889a/content), [Agua, tierra y vida. Arquitectura tradicional urbana (Diputación de Jaén)](https://www.dipujaen.es/export/files/dipujaen/cesjaen/XPremioInvestigacionCES.pdf), [La casa andalusí (Artigrama)](https://papiro.unizar.es/ojs/index.php/artigrama/article/view/7902) y [Las casas en Al-Ándalus (UPO)](https://www.upo.es/patio-colorado/2022/05/16/las-casas-en-al-andalus).

### Implantado en la 0.75.0

- **Todo el mapa desbloqueado:** en 1492 no se recorta la máscara; al estar el nivel 9 completo, `syncLevelZones()` mantiene `fullMapOpen=true` y los niveles 1–9 accesibles (también El Caminillo y San Juan de Dios). El plano permite marcar cualquier destino de la Medina de 1492.
- **Caserío antiguo (`oldHouseMesh`):** se oculta la malla de casas actuales (`houseMesh`) y sus detalles instanciados (balcones, persianas, puertas, cornisas, números…), y se construye de forma diferida `Casas de 1492` sobre las **mismas huellas** del Catastro: 1–2 plantas (altura 3,0–5,6 m), muros de **tapial/adobe/piedra** en tonos tierra con algún encalado apagado, **tejados a cuatro aguas de teja árabe** (planos con patio donde hay huecos), alero de madera oscuro, puerta de madera y ventanas pequeñas oscuras. Sin balcones, persianas ni fachadas blancas modernas.
- **Calles de tierra y empedrado:** las mallas de pavimento cambian de textura: la mayoría de calles, calzadas y la Alameda usan `oldMaps.dirt` (tierra ocre con rodadas y guijarros); plazas, aceras, losas y piedra usan `oldMaps.stone` (empedrado irregular); se ocultan las rejillas de desagüe y los cantos de acera modernos; el terreno se tiñe de seco.
- **Edificios y mobiliario moderno oculto:** `hideIn1492()` envuelve las construcciones que no existían en 1492 y marca sus piezas e hijos de escena para ocultarlos: Ayuntamiento (1673), Alameda y sus frentes modernos (XIX), Plaza de Abastos (1871), iglesia de la Victoria (1709), convento de San Cristóbal (1651), Descalzas (1687), San Juan de Dios, El Álamo, El Punto, Atahona, San Juan, Musulmanes, el Parque El Caminillo y escaparates. También se ocultan coches, patín, busto del Doctor Thebussem, rótulos de calle, números de portal y cables.
- **Atmósfera y HUD:** al entrar se fija la luz en las **17:00** (y se restaura la hora al volver), el canvas y el body reciben `viaje-1492` (filtro sepia), aparece `#timeTravelBadge` con «1492 · Medina Sidonia · Viaje al tiempo» y el HUD muestra `Nivel 10 · Viaje al tiempo · Medina Sidonia, 1492` con 1492 de contador. El portal del Arco de la Pastora lleva «1492»; el diálogo `journal.viajeTiempo(true)` se titula «Año 1492».
- **Guardado:** el snapshot guarda `viaje:true/false`; al restaurar una partida de 1492 se reconstruyen el caserío y las calles antiguas y el mapa completo; `newGame()` vuelve a 2027.
- **Modo desarrollador:** el botón **Viaje 1492** del panel `?dev=1` completa los niveles si hace falta, lleva al Arco de la Pastora y entra o sale de 1492.
- **Pruebas:** `Viaje al tiempo (nivel 10, 1492) (0.75.0)` en `testtail`: bloqueo previo, portal, acción, viaje, **mapa completo** también en 1492 (niveles 1, 7, 8 y 9 accesibles), diálogo, caserío antiguo visible y casas actuales ocultas, detalles modernos ocultos, calles con textura de tierra/empedrado, rejillas, rótulos, cables y números ocultos, coches y patín desactivados, guardado/restauración y vuelta a 2027 con restauración de las casas, texturas y objetos actuales.

### Implantado en la 0.76.0: Iglesia Mayor mudéjar y más limpieza

- **Iglesia Mayor de 1492:** `buildMayor()`, `buildSquare()` y `buildMayorInterior()` se envuelven con `hideIn1492()`: desaparecen la iglesia gótica actual, su torre barroca, el anexo, la plaza y el interior. `ensureOldIglesiaMesh()` construye de forma diferida la **Iglesia Mayor mudéjar de 1492** en el mismo eje (`x=196,z=-155,a=-0.755`): nave de 17 × 44 m y 9,5 m de muros de tapial y ladrillo, tejado de teja árabe a dos aguas, hastiales, contrafuertes, ventanas estrechas, portada con arco de medio punto y rosetón, y torre de ladrillo de 16,5 m con bandas claras, huecos oscuros y chapitel piramidal. Usa `oldHouseMat`, se muestra solo en 1492 y se oculta al volver a 2027.
- **Últimos restos modernos:** `hidePiece` envuelve árboles, setos, bancos, farolas, jardineras y señales de San Juan y de las calles; en 1492 quedan ocultos.
- **Modo desarrollador:** `window.__medinaDev` expone `teleport(x,z,yaw)`, `viaje()` y `estado()` solo con `?dev=1`.
- **Pruebas:** `testtail` comprueba `oldIglesiaMesh` visible en 1492, con geometría propia, y oculto al volver y al restaurar.
- **Vista:** [iglesia mudéjar de 1492](../desarrollo/referencias/iglesia-mudejar-1492-0.76.0.jpg).

### Implantado en la 0.77.0: campos y huertas fuera de la muralla

- **Solo casas dentro del recinto:** `CIRCUITO_1492=MURALLA_TRAZADO.circuito` y `ARRABAL_SANTIAGO_1492` (radio 55 m en torno a `-184.19,-254.81`) definen `enRecinto1492()`. `ensureOldHouseMesh()` descarta las huellas cuyo centroide queda fuera: quedan **del orden de 126 casas dentro del circuito y 66 en el arrabal**, frente a las 1.546 partes actuales; fuera de la muralla no hay ninguna casa. `oldHouseIds1492` guarda los IDs incluidos.
- **Campos:** `oldMaps.field` es una textura procedural de parcelas verdes y ocres que se aplica al terreno `land` en 1492 (repetición 16×16) y se retira al volver a 2027. La Alameda y los alrededores extramuros se ven como campos abiertos con caminos de tierra.
- **Pruebas:** `testtail` comprueba `enRecinto1492` (Iglesia Mayor dentro, Alameda y San Juan de Dios fuera, Santiago dentro), que una casa extramuros no está en `oldHouseIds1492` y una de dentro sí, y que el terreno usa `oldMaps.field` en 1492 y vuelve a `null` en 2027.
- **Vista:** [campos extramuros de 1492](referencias/campos-extramuros-1492-0.77.0.jpg).

### Implantado en la 0.82.0: Torre de Doña Blanca y casas de la muralla en 1492

- **Torre de Doña Blanca:** [torreBlancaDatos.js](torreBlancaDatos.js) define la torre medieval de planta cuadrada junto a la fachada sur de la Iglesia Mayor (centro 177,7, −128,3; giro −0,755; lado 6,7 m en la base y 5,9 m arriba; altura estimada 15,2 m), su colisión, el destino **Torre de Doña Blanca** (160, −143,5), `torreBlancaPick` y `torreBlancaMap`.
- **Paquete diferido `torre-blanca`:** [torreBlanca.js](torreBlanca.js) construye `Torre de Doña Blanca · torre` (mampostería con verdugadas de ladrillo, ataluzado, mechinales y remate plano) y `Torre de Doña Blanca · lápida y barandilla` (detalles actuales, `soloEn2027`). La torre se ve en 2027 y en 1492; la lápida y la barandilla solo en 2027, con `syncTorreBlanca()`.
- **Integración:** [main.js](main.js) añade colisión, paquete, destino, vista de llegada, clic y dibujo en el plano, etiqueta y precarga. El directorio pasa a **159 destinos**.
- **Casas de la muralla en 1492:** [muralla.js](muralla.js) marca `Casas de la muralla` con `soloEn2027`; `ensureOldHouseMesh()` en [main.js](main.js) incluye las huellas de `murallaCasas.json` dentro de `enRecinto1492()` y construye su versión de tapial de 1492. Así no quedan casas blancas actuales ni huecos en el casco antiguo.
- **Pruebas:** `testtail` comprueba la colisión de la torre, su destino transitable, la ausencia de la malla antes de `ensure()`, la marca de rendimiento, la visibilidad en 2027 y 1492, la ocultación de lápida y barandilla en 1492, la ocultación de `Casas de la muralla` en 1492, la presencia de las casas de la muralla en el caserío antiguo y la vuelta a 2027.
- **Vistas:** [Torre de Doña Blanca en 2027](referencias/torre-dona-blanca-2027-0.82.0.jpg), [Torre de Doña Blanca en 1492](referencias/torre-dona-blanca-1492-0.82.0.jpg) y [casas de la muralla en 1492](referencias/casas-muralla-1492-0.82.0.jpg).

### Implantado en la 0.81.0: casas de la Avenida de Andalucía y de la Calle Puerta de Jerez

- **Referencias:** enlaces de Google Maps de Antonio con GPS y Street View para Avenida de Andalucía (Av. de Andalucía 19; panorama en 36.4623881, −5.9285654) y Calle Puerta de Jerez (panorama en 36.4627042, −5.928057).
- **Datos y colisiones:** [casasJerezDatos.js](casasJerezDatos.js) reúne 14 casas aproximadas (8 en la Avenida de Andalucía, 5 en la Calle Puerta de Jerez y la casa dorada), 43 tramos de muro y 12 árboles; `casasJerezCollision` registra casas y muros al arrancar.
- **Visual diferido:** [callesJerez.js](callesJerez.js) añade al paquete `calles-jerez` las mallas `Casas de la Avenida de Andalucía y Calle Puerta de Jerez`, `Muros de las casas de Jerez` y `Árboles de las casas de Jerez`. En 2027 se ven; en 1492 casas y muros se ocultan con `soloEn2027`/`syncCallesJerez()`.
- **Pruebas:** `testtail` comprueba las mallas nuevas, la colisión de las casas y su visibilidad en 2027, ocultación en 1492 y vuelta.
- **Vistas:** [Avenida de Andalucía](referencias/casas-avenida-andalucia-0.81.0.jpg) y [Calle Puerta de Jerez](referencias/casas-puerta-jerez-0.81.0.jpg).

### Implantado en la 0.80.0: conexión exterior Puerta de Jerez – El Caminillo

- **Problema:** la Calle Puerta de Jerez se cortaba en z = −550 y no comunicaba con las calles que rodean El Caminillo.
- **Red exterior:** [callesJerezDatos.js](callesJerezDatos.js) define las calles OSM Calle Puerta de Jerez (desde la puerta), Avenida de la Sierra, glorieta y Avenida de Andalucía hasta Avenida de Pascual Cervera; el pavimento se abre al arrancar y la zona del nivel 8 incluye el anillo exterior. [rasanteJerez.js](rasanteJerez.js) suaviza el relieve con `gradeCallesJerez`. [callesJerez.js](callesJerez.js) es el paquete diferido `calles-jerez` que pinta el asfalto.
- **Enlaces con el parque:** las entradas este y oeste de [colisionParqueCaminillo.js](colisionParqueCaminillo.js) enlazan con Avenida de Pascual Cervera y Avenida del Mar; los caminos del parque prolongan hasta ambas calles.
- **Pruebas:** `testtail` recorre andando en 2027 y 1492 desde Puerta de Jerez por Calle Puerta de Jerez, Avenida de la Sierra, glorieta y Avenida de Andalucía hasta El Caminillo, y comprueba el paquete diferido y su marca `calles Jerez-Caminillo`.
- **Vista:** [Calle Puerta de Jerez exterior](referencias/conexion-jerez-caminillo-0.80.0.jpg).

### Implantado en la 0.79.3: muralla existente en 2027 y completa en 1492

- **Problema:** en 2027 se dibujaban todos los lienzos reconstruidos, las 15 torres aproximadas y restos de puertas destruidas; en Calle Muro se veía demasiada muralla y en 1492 desaparecía la Puerta del Sol con las Descalzas y las puertas desaparecidas solo tenían jambas.
- **2027:** se conservan las puertas existentes (Pastora/Fuente Salada, Belén y Sol) y solo tres tramos cortos reales en Calle Muro (`MURALLA_RESTOS` en [murallaDatos.js](murallaDatos.js)); los lienzos nuevos, torres y puertas de Jerez, Postiguillo y Carnicería quedan marcados `soloEn1492` y ocultos.
- **1492:** se muestran todos los lienzos nuevos, las 15 torres y las puertas de Jerez, Postiguillo y Carnicería completas con arco y almenas (`buildGates` en [muralla.js](muralla.js)); los restos de 2027 se ocultan (`soloEn2027`) y `syncMuralla1492()` conmuta ambas categorías. La Puerta del Sol y sus lienzos se marcan `visibleEn1492` para no ocultarse con el convento de las Descalzas.
- **Pruebas:** `testtail` comprueba la visibilidad en 2027 (solo restos reales y puertas existentes) y en 1492 (perímetro completo, torres, puertas construidas incluida Jerez y Puerta del Sol visible), además de la vuelta a 2027.
- **Vistas:** [Puerta de Jerez en 2027](referencias/muralla-jerez-presente-0.79.3.jpg), [Puerta de Jerez en 1492](referencias/muralla-jerez-1492-0.79.3.jpg) y [Calle Muro en 2027](referencias/muralla-muro-presente-0.79.3.jpg).

### Implantado en la 0.79.2: Calle Muro une Llanete y Arco de la Pastora por dentro de la muralla

- **Problema:** la ruta entre la **Plaza del Llanete** y el **Arco de la Pastora** existía pero salía fuera del recinto amurallado (494 de 508 puntos fuera de `CIRCUITO_1492`). [barrio.py](barrio.py) recortaba la calle OSM **Calle Muro** (`180537355`) y dejaba solo dos extremos sin pavimento interior.
- **Cambio:** [barrio.py](barrio.py) amplía `extent` con `box(-100,-430,60,-230)`; se regeneran [barrio.json](barrio.json) (Calle Muro completa de 21 puntos, 139 tramos) y [calzadas.json](calzadas.json) (160 tramos). [rasanteMuro.js](rasanteMuro.js) suaviza con `gradeMuro` la rasante de Calle Muro entre ambos extremos y [main.js](main.js) lo aplica al construir el relieve. La calle es interior en 2027 y 1492; en 1492 el postigo de la Puerta de la Carnicería marca el paso desde el Llanete.
- **Pruebas:** `testtail` añade el bloque Calle Muro: desde (26,−240), la ruta al Arco de la Pastora en 2027 y 1492 queda entera dentro del circuito, atraviesa Calle Muro y el paseo automático llega andando.
- **Vista:** [Calle Muro desde la Plaza del Llanete](referencias/calle-muro-llanete-pastora-0.79.2.jpg).

### Implantado en la 0.79.1: Parque El Caminillo en su ubicación real y calles que lo delimitan

- **Corrección de ubicación:** la 0.79.0 lo colocó por error junto al Paseo de la Feria; la 0.79.1 usa el polígono OSM 186300248 del **Parque del Caminillo**, de 0,67 ha y 18 vértices (bbox x −177,6..−87,1, z −657,4..−488,4; centro `(-125,75,-590,74)`), junto al Arco de la Pastora y la Plaza del Punto. Referencia visual: `antiguo tridonia/TRIDONIA/IMAGENES/Caminillo_reducido.jpg`.
- **Entradas y elementos:** tres entradas (sur en la Plaza del Punto, este en la Avenida de Pascual Cervera y oeste en la Avenida del Mar), murete perimetral con huecos, zona de arena y juegos con siete discos azules y aro verde, tres caminos, palmeras, árboles, arbustos, bancos blancos de forja, farolas, papeleras, tobogán, columpios y cartel.
- **Datos y colisiones:** [colisionParqueCaminillo.js](colisionParqueCaminillo.js) reúne polígono, huecos del muro, entradas, caminos, arena y mobiliario; `openParquePavement` abre el pavimento, `parqueCollision` registra muros y obstáculos, `parqueEntrancePoint` devuelve las entradas y `parqueContains` sirve para el plano. Centro, entradas, caminos y discos quedan libres.
- **Calles que lo delimitan:** [punto.js](punto.js) completa la **Avenida de Pascual Cervera** (OSM 1047518795) desde la Plaza del Punto hasta `(-80,07,-597,53)`, con calzada en `puntoPaving` y nombre en `puntoRoads`; la **Avenida del Mar** ya existía; el extremo sur queda en la Plaza del Punto / Calle de la Salada. Se retiran de la Plaza del Punto/Moeve los árboles, palmera, farola y barandilla que caían dentro del parque. [calzadas.json](calzadas.json) se regenera con `calzadas.py`.
- **Paquete diferido:** [parqueCaminillo.js](parqueCaminillo.js) construye nueve mallas (césped, arena, tres caminos, valla, muros, mobiliario y cartel), cargado con `loadPackage('parque-caminillo')` y oculto en 1492 con `hideIn1492()`.
- **Destino y plano:** [main.js](main.js) mueve **Parque El Caminillo** al centro real, ajusta la vista de llegada, la etiqueta y el clic del plano (con `parqueContains`), añade el rótulo de la Avenida de Pascual Cervera y dibuja el polígono del parque; 156 destinos. [nivelesDatos.js](nivelesDatos.js) amplía la zona del nivel 8 con el parque y su calle.
- **Pruebas:** `testtail` comprueba centro y tres entradas libres, Avenida del Mar y Avenida de Pascual Cervera libres y con su nombre en el callejero, muro/cartel/palmera/banco con colisión, caminos y discos libres, 9 mallas con sus nombres, marca `parque El Caminillo`, visible en 2027 y oculto en 1492.
- **Vistas:** [Parque El Caminillo desde la Plaza del Punto](referencias/parque-caminillo-0.79.1.jpg) y [zona de juegos y caminos](referencias/parque-caminillo-juegos-0.79.1.jpg).

### Implantado en la 0.78.0: Puerta de la Carnicería solo en 1492

- **Puerta de la Carnicería Vieja:** en la Plaza del Llanete de Herederos existió un postigo secundario de la muralla urbana, entre la plaza y Calle San Francisco de Paula (entre la Puerta de la Salada y el Arco de Belén), hoy desaparecido y sin restos visibles. [muralla.js](muralla.js) marca sus dos jambas aproximadas con `userData.soloEn1492=true`; `syncMuralla1492()` en [main.js](main.js) las muestra como ruina solo en 1492 y las oculta en 2027 (también al construir el paquete de muralla y al volver del viaje).
- **Pruebas:** `testtail` comprueba que en 2027 no se ven, que en 1492 sí y que se ocultan al volver.
- **Vista:** [plaza del Llanete en 2027](referencias/llanete-presente-0.78.0.jpg).

### Nota 0.78.1: el viaje no cambia la ubicación

- `devViajar()` ya no teletransporta al Arco de la Pastora: completa niveles si hace falta y llama a `viajarEnTiempo()`, que alterna 2027 ↔ 1492 sin cambiar `x`, `z`, `yaw` ni cámara. La acción del portal ya conservaba la posición. `testtail` comprueba que desde `x=2,z=4` ida y vuelta mantienen las coordenadas.

**Qué queda pendiente.** Las colisiones invisibles de las casas eliminadas extramuros (la rejilla física mantiene sus huellas), revisar Santiago en 1492, retirar las farolas sueltas de módulos no envueltos y definir las preguntas del nivel 10.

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

## Edificios emblemáticos pendientes (auditoría de 2 de enero de 2027)

Auditoría de los monumentos principales de Medina Sidonia (Turismo de Medina Sidonia, ExplicArte Sevilla, Wikipedia, IAPH, OSM y Catastro) frente a los modelos del juego. Queda como lista de trabajo para versiones futuras. La **Torre de Doña Blanca** se implantó en la 0.82.0; el resto sigue pendiente.

### Sin implementar o fuera del ámbito actual

- **Villa Vieja:** yacimiento arqueológico junto a la Torre de Doña Blanca y la Iglesia Mayor (OSM 186301297); conserva restos de viviendas del XVI, una calle empedrada, silos y aljibe. No tiene modelo ni visita; la zona está bloqueada como jardín. Se puede resolver junto a la Torre de Doña Blanca.
- **Ermita del Cristo de la Sangre:** antigua ermita y convento de San Cristóbal del siglo XV, en ruinas, al norte del pueblo (≈ X 46, Z −580), cerca del trazado de la muralla norte. No existe en el modelo.
- **Ermita de Santa Ana:** ermita del XVI muy deteriorada, sin cubiertas, en la vertiente oriental del cerro del Castillo (≈ X 388, Z −215), fuera del borde este del mapa actual.
- **Ermita de los Santos Mártires:** ermita visigoda del siglo VII, la más antigua de Andalucía, en las afueras sur (≈ X −353, Z +831), muy lejos de los límites jugables.
- **Monasterio del Cuervo**, **Castillo de Torrestrella**, **Iglesia de San Fermín**, **Parroquia de San Isidro Labrador**, **Molino de Trigo**, **puentes romanos** y la mayoría de **fuentes** (Fuente Chica, Azocarrem, Grande, Comendador, Naranjos, Canaleja): fuera del casco o de los límites actuales; solo la Fuente Salada tiene modelo propio.
- **Conjunto Arqueológico Romano / cloacas / calzada romana:** atractivo visitable del subsuelo; no está representado como recorrido ni museo.

### Representados como casa genérica (pendientes de modelo propio)

- **Caballerizas del Duque:** nave del siglo XVI de una planta, muros de mampostería, un arco de medio punto, cuatro ventanales y bóveda de cañón; hoy salón de actos y exposiciones. En el juego es la casa genérica `-1049395485`, añadida con 2 plantas en `barrio.py`.
- **Iglesia del Convento de San Agustín (Nuestra Señora de la Paz):** iglesia del XVII de una nave con cúpula y torre, parcialmente derrumbada en 2013 y destinada a Museo Arqueológico; en el juego es un bloque genérico de `murallaCasas.json` (clave `7791214TF3379S`).
- **Capilla del Hospital del Amor de Dios:** capilla de una nave reconstruida en 1796 junto al antiguo hospital; en el juego forma parte del bloque genérico `7891002TF3379S` de `murallaCasas.json`.
- **Teatro Municipal Miguel Mihura Álvarez (antiguo Teatro Thebussem):** teatro moderno que conserva el ábside de la iglesia franciscana; en el juego es la casa genérica 578 de `barrio.json`, sin destino ni rótulo.
- **Museo Etnográfico / palacete de los Enrile:** casa señorial del XVII–XVIII en Calle Altamirano; en el juego es la casa genérica 306, de una planta.

### Prioridad propuesta

1. **Caballerizas del Duque:** ya tienen destino y preguntas, y ahora parecen una casa de dos plantas.
2. **San Agustín y Capilla del Amor de Dios:** edificios históricos dentro del recinto, hoy bloques genéricos.
3. **Teatro Miguel Mihura y Museo Etnográfico:** arquitectura civil visitable en zonas abiertas.
4. **Villa Vieja:** completar el entorno arqueológico de la Torre de Doña Blanca.
5. **Ermita del Cristo de la Sangre:** ruina extramuros enlazable con la muralla norte.

## Decisiones pendientes antes de implementar

1. Delimitación exacta de las zonas de los niveles 4–9: **resuelta en la 0.71.0**. El nivel 8 usa varias piezas (`polygons`) unidas por el corredor de la Calle San Juan de Dios para no abrir San Juan de Dios antes del nivel 9.
2. Paquetes de 5 preguntas de los niveles 4–9: **resueltos**; se usan los paquetes curados del Excel y la versión light. En el nivel 8 los preguntones y pistas son Fernando, Patricia y Cristina para no depender de Rosa, que pertenece al nivel 9.
3. Cuota exacta de desbloqueo para los niveles 2–9: **resuelta**; se abre un nivel al resolver las 5 preguntas del anterior.
4. Diseño visual de las fronteras y avisos de los siguientes niveles: las zonas ya tienen sombreado, borde dorado y avisos de zona bloqueada; revisar en navegador la unión de las nueve zonas.
5. Pulido del patín eléctrico (modelo y animación al montar) y del joystick táctil en móvil físico.
6. Contenido y numeración de las expansiones: el viaje al tiempo es el nivel 10 (siguiente, no implementado) y las cloacas del castillo quedan para el 11 o posteriores.
7. Códigos de nivel: formato exacto, si al introducirlos las preguntas de niveles anteriores cuentan como resueltas o quedan pendientes, y si se aplican sobre partida nueva o sobre la partida en curso.
8. **Viaje al tiempo (nivel 10):** lugar exacto de la entrada al pasado (recomendado Arco de la Pastora/Fuente Salada; alternativas Puerta del Sol, Arco de Belén/Iglesia Mayor o Castillo/cisternas), época concreta, disparador, si la vuelta es por el mismo sitio y contenido del nivel. No implementar hasta que Antonio lo indique.
