# Niveles, desbloqueo de zonas y expansiones

**Plan acordado con Antonio el 24 de diciembre de 2026. Estado: documentado, sin implementar.** La versión publicada al documentar el plan es la 0.56.1 (`ff994c2`). Este cuaderno fija la dirección que seguirá el juego; no cambia todavía el comportamiento de la versión actual.

## Idea general

El juego se organizará en **niveles consecutivos**. Cada nivel tendrá dos componentes:

1. **Una zona del pueblo** a la que se podrá acceder. Al empezar solo estará abierta la zona del nivel 1; el personaje no podrá salir de las zonas desbloqueadas.
2. **Un paquete de preguntas**, con unos **10 huecos** por nivel. No es obligatorio que las 10 preguntas estén ocupadas desde el primer momento: las vacantes quedan reservadas para ir creciendo con preguntas nuevas o reasignadas. Cada nivel debe tener, al menos, las preguntas suficientes para poder avanzar.

Al resolver preguntas de un nivel se desbloqueará el siguiente nivel: se abrirá su zona y aparecerán sus preguntas. Las preguntas de un lugar pertenecen al nivel de su zona: por ejemplo, no se podrá preguntar por el Instituto San Juan de Dios hasta que se abra el nivel 9, ni por el castillo antes del nivel 6.

## Lista de niveles

El orden acordado es el siguiente. Los nombres de zona son los del plan; la delimitación exacta de cada zona y el reparto de las 390 preguntas actuales entre los paquetes se cerrarán al implementarlo.

| Nivel | Zona desbloqueada | Preguntas | Notas |
|---:|---|---:|---|
| 1 | **La Alameda** | paquete de 10 | Zona inicial; único acceso al empezar. |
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
- **Ritmo de revelado y cuota de desbloqueo (a fijar al programar):** el estudio técnico previo propone revelar dentro de cada nivel las `3 + resueltasEnEseNivel` primeras preguntas (empezando con 3 disponibles, como ahora) y abrir el siguiente nivel al resolver la cuota del nivel actual, por ejemplo **10 preguntas** (configurable: 5 o 10, o distinta por nivel). Habrá que decidir si la apertura ocurre al resolver 10 preguntas del nivel o al llegar a la décima pregunta revelada; se documentará la decisión antes de programar.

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

1. Delimitación exacta de las zonas de cada nivel sobre el mapa (y definición de **El Caminillo**).
2. Reparto de las 390 preguntas actuales en los paquetes de 10 y huecos reservados; longitud final de cada paquete.
3. Cuota exacta de desbloqueo (¿10 preguntas resueltas? ¿5 o 10? ¿al llegar a la pregunta 10 revelada?) y si el revelado dentro del nivel es secuencial o completo.
4. Diseño visual de fronteras, mapa de zonas bloqueadas y avisos al jugador.
5. Detalles del patinete eléctrico del jugador y del joystick táctil.
6. Contenido y numeración de las expansiones de viaje al pasado y cloacas del castillo.
7. Códigos de nivel: formato exacto, si al introducirlos las preguntas de niveles anteriores cuentan como resueltas o quedan pendientes, y si se aplican sobre partida nueva o sobre la partida en curso.
