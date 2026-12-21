# Medina Sidonia · La ruta de los cinco sellos

Abre **Medina.html** en la carpeta superior con un navegador con WebGL 2. El juego funciona sin conexión. Pulsa **M** para ver el callejero y **G** para seguir la ruta. Al recargar se retoman la posición, la orientación, la cámara, el coche si ibas conduciendo, la hora del día, los sellos, la mochila, el recorrido acumulado en kilómetros y todo el progreso de las preguntas. El [índice del proyecto](../INDICE.md) recoge las decisiones y comprobaciones pendientes.

## Descubre Medina: preguntas y conversaciones

El cuaderno (**J**) reúne **390 preguntas originales de TrivialMedina** convertidas en misiones de respuesta corta. La fuente original es `antiguo tridonia/TrivialMedina.xlsx` (391 filas; la 246 es un duplicado exacto de la 36 y se conserva sin modificar en el libro). [importar_tridonia.py](importar_tridonia.py) extrae el libro a [tridonia_original.json](tridonia_original.json) y [preparar_preguntas.py](preparar_preguntas.py) genera [preguntas.js](preguntas.js). Consulta [TRIDONIA.md](TRIDONIA.md) para el detalle de la conversión, las respuestas compuestas y las 20 preguntas con lugar 3D.

Hay **tres preguntas activas como máximo**. Cada pregunta tiene asignados de forma determinista un vecino que la pregunta y otro distinto que da la pista. Los vecinos con un `?` dorado ofrecen preguntas disponibles (aún no escuchadas); al hablar con ellos se activa la pregunta. Los que llevan un `!` verde dan pistas de una pregunta activa. Las pistas descartan las dos opciones incorrectas originales y añaden una ayuda de letra o cifra; hay una segunda pista más concreta.

Para responder se abre la pregunta en el cuaderno y se escribe con el teclado. `comprobarRespuesta` normaliza mayúsculas, tildes, signos, artículos iniciales y números escritos en cifra o palabra; tolera errores leves según longitud y acepta las respuestas compuestas con las partes en cualquier orden. Al acertar se completa la pregunta y se libera una nueva. Las disponibles no muestran su enunciado hasta hablar con su vecino. El contador visible es `completadas/390` y el cuaderno separa activas, disponibles, completadas y pendientes.

Se conservan dos tutoriales en [misiones.js](misiones.js): **El recado de Lola** (espárragos y maceta) y **El paseo del fotógrafo** (visitar Belén y la Portada). Los antiguos álbumes, historias y encargos inventados se eliminaron. La mochila de espárragos y alfajores sigue en `medina.recados.1`; las preguntas y tutoriales en `medina.descubre.1`; el estado completo de la partida en `medina.estado.2`.

`updateMissions` atiende las visitas de los tutoriales. `main.js` coloca 57 viandantes a partir de [ciudadanos.js](ciudadanos.js), con 55 nombres reutilizados entre las 390 preguntas como interlocutores y pistas, y busca un hueco libre cercano a cada punto de paso. Todos los vecinos son interactivos aunque no tengan un papel activo: `createJournal` usa la hora del juego para el saludo, frases cotidianas y una curiosidad local sobre un tema o lugar que aparecerá más adelante, siempre sin mencionar juegos ni preguntas. `testtail` comprueba las 390 preguntas, el normalizador, las tres activas, el reparto y reutilización de papeles, las charlas, las pistas, los tutoriales, los viandantes, el cuaderno y la restauración completa del estado.

### Criterio obligatorio para misiones futuras: descubrimiento por el jugador

Las misiones nuevas no deben entregar el destino ni la solución desde el cuaderno. El jugador tiene que **descubrir dónde ir preguntando o hallando pistas**:

- El cuaderno muestra al principio solo el encargo o rumor inicial, con un objetivo abierto del tipo «Pregunta por el barrio» o «Sigue la pista», nunca la calle, coordenada o solución completa.
- Las pistas se obtienen **hablando con vecinos y comerciantes** (`E`/`Acción`), leyendo notas, placas, rótulos o carteles, observando el entorno o explorando el mapa. Deben ser comprensibles dentro del juego, sin exigir conocimiento externo.
- El destino concreto, el marcador y el botón **Ir al objetivo** solo se activan cuando el jugador ha descubierto la pista correspondiente. Antes de eso el cuaderno debe limitarse a describir la investigación en curso.
- Las pistas descubiertas se guardan en el progreso de la misión (`medina.misiones.1` o la clave que corresponda) para no repetir conversaciones ni perder avances al recargar.
- Una visita, entrega o interacción no debe completar una misión antes de que su objetivo haya sido descubierto; primero se descubre, después se actúa.
- Se mantiene el límite de una a tres misiones abiertas a la vez y no se desvelan detalles de misiones bloqueadas.
- Las tres misiones originales pueden conservar su ayuda directa; este criterio es obligatorio para las misiones que se añadan a partir de ahora.

**E** o **Acción** detecta plantas, comerciantes y viandantes en un radio de unos dos metros y comprueba la línea de visión. En ausencia de esas interacciones se conserva el acercamiento al coche. El paseo **G** se detiene en cada objetivo y la recogida o la transacción requiere una acción del jugador. La venta renueva las plantas. No se exigen sellos para comerciar.

- [misiones.js](misiones.js) define `bunch` (6 espárragos), `sale` (6 €) y `price` (2 €). Al ajustar estas cifras, revisa las pistas de los vecinos, las pruebas y las partidas guardadas. Se debe poder reunir una maceta con las ocho plantas disponibles.
- `inventory()` guarda en `medina.recados.1` las plantas recogidas, las macetas vendidas y los alfajores comprados. El saldo se deduce de los dos últimos contadores. El almacenamiento depende del origen y del navegador. Los dos HTML abiertos mediante file:// pueden tener partidas independientes. En **M → Controles, reinicio y créditos** se puede vaciar la mochila previa confirmación.
- En `patches` y `traders`, `place` es el punto de llegada de la ruta sobre la rejilla y `x,z` es la posición visual. Al moverlos verifica que el jugador puede interactuar al llegar y que el punto sigue conectado a la Alameda. [recados3d.js](recados3d.js) dibuja los escaparates, comerciantes, plantas y la maceta en la mochila. En `main.js`, `waiting` mantiene el aviso de interacción hasta actuar o alejarse.
- En el mapa, los rombos verdes identifican las plantas visibles y los de color granate los tres comerciantes. Busca «alfajores» para ver ambas tiendas o «Lola» para localizar a la compradora.

La corrección de Antonio para Nuestra Señora de la Paz corresponde a X ≈ −20,2 e Y ≈ 1,8. En esta parte de San Juan el relieve da esa altura en Z ≈ −145. El punto de llegada se redondea a (−20, −145) en la rejilla. El escaparate se proyecta sobre la arista 6 del edificio 170, en la acera de los pares. Se puede hablar con Carmen desde las coordenadas de referencia.

## Última posición guardada

En [main.js](main.js), `savePose()` y `restorePose()` usan la clave `medina.ubicacion.1` de `localStorage`. Se guardan `x`, `z`, `yaw`, `pitch` y `first` (primera o tercera persona). Si el jugador va en coche se guarda además `mode: 'drive'`, el índice del coche y su posición y orientación. La escritura se hace cada segundo en `frameLoop`, al ocultar la pestaña y en `pagehide`/`beforeunload`; los errores de almacenamiento se ignoran.

Al arrancar, `restorePose()` comprueba que los números sean finitos y que la postura siga siendo válida: para caminar usa `free()` (o `nearest()` si la celda quedó ocupada) y para el coche comprueba `inside()` y `collision()` contra el pavimento y los demás coches. Si la copia está dañada o ya no cabe, se descarta y se empieza en la Alameda. **R**, **Volver a la plaza** y **Reiniciar sellos** llaman a `spawn()` y guardan la posición inicial. Los sellos, el reloj y los peatones no se guardan; la mochila sigue en `medina.recados.1`.

## Callejero interactivo

Pulsa **M** o toca el minimapa. Escribe parte de un nombre, con o sin tildes, y elige una sugerencia. También puedes tocar una calle del plano. El mapa muestra el recorrido, la subida y la bajada acumuladas y el perfil de altitud. Su escala vertical cambia en cada trayecto. Para probarlo desde el inicio, busca «castillo» y elige **El castillo**. El juego calcula unos 603 m de recorrido hasta el sello.

**Ir a pie** deja el movimiento en tus manos. **Paseo automático** sigue la ruta hasta el destino elegido. Las flechas sobre el suelo se pueden desactivar. Los sellos recogidos durante el desvío cuentan. Al llegar, el paseo se detiene y el mapa vuelve a señalar el siguiente sello pendiente. Puedes cancelar el desvío antes con **Volver a la ruta de los sellos**.

El buscador elige un punto transitable cerca del centro del tramo más largo de cada calle. El toque en el mapa busca paso hasta 8 m alrededor, con preferencia por el interior de la calle. Los cinco sellos tienen prioridad en un radio de 6 m. Si no hay paso cercano, se conserva la selección anterior. Las rutas y los desniveles son estimaciones dentro del escenario.

## Cerro del Castillo

En **M**, busca **castillo** y selecciona una de las cinco vistas. **Paseo automático** termina en primera persona. Para recorrerlo a mano, entra por el norte, sigue los giros de la pasarela y toma el ramal tras el quinto sello para subir a las cisternas y al mirador. Si sigues por la parte baja llegarás a la muralla oeste y a las torres del sur.

| Destino | X | Z | Qué buscar |
|---|---:|---:|---|
| [Foso del castillo](referencias/castillo-foso-0.36.0.jpg) | 264 | 44,5 | Corte en V y sillares marcados |
| [Cisternas y aljibes del castillo](referencias/castillo-cisternas-0.36.0.jpg) | 276 | 79,5 | Tabiques, mortero y tapial |
| [Mirador del Cerro del Castillo](referencias/castillo-mirador-0.36.0.jpg) | 282,5 | 55 | Recodo de entrada y caserío |
| [Muralla oeste del castillo](referencias/castillo-oeste-0.36.0.jpg) | 273,5 | 93,5 | Hornacina con arco y lienzo roto |
| [Torres del castillo](referencias/castillo-torres-0.36.0.jpg) | 289,5 | 110 | Torre hueca y sillería del recinto romano |

[Cuaderno del castillo](CASTILLO.md) con fuentes, medidas de referencia, límites, capturas y pasos para retomar la escena. El MDT02 y la huella de OpenStreetMap fijan el emplazamiento. Las coronas, los restos interiores, los paneles y la conexión superior son estimaciones visuales y adaptaciones para la visita. El aspecto final del tramo afectado por las lluvias de 2024 deberá contrastarse con fotografías actuales.

El módulo [castillo.js](castillo.js) define el vaciado local del terreno, las construcciones, los dos mapas y la visita. [fabricaCastillo.js](fabricaCastillo.js) genera las mallas y texturas. Cambiar solo el volumen no modifica los ejes de `barrio.json`. Si se modifica el camino, aplicar el procedimiento de cartografía de este documento. Mantener el acceso a las ocho esparragueras y al sello de **El castillo**, en (271, 78).

## Puerta de Belén

En [belen.js](belen.js), `belenPoint(u,d)` sitúa las piezas respecto al centro del paso (130,25, −81,90). El eje de la muralla pasa por `walls[0][2]` y el sentido positivo de `d` apunta hacia Arrieros. Si se regenera el trazado hay que revisar ese vértice, la orientación y los dos segmentos que omite el bucle de murallas en `main.js`. Los 2,55 m entre jambas y la flecha de 0,56 m son estimaciones visuales. Las pruebas en `testtail` recorren Cilla en ambos sentidos y comprueban las colisiones y el sello.

Los cinco polígonos de `belenPaving` comparten aristas y sirven también para los mapas y las zonas de paso. El primero prolonga la textura de [arrieros.js](arrieros.js) con el mismo origen, eje y escala. Los demás orientan las hileras según Victoria y la curva de Cilla. Al mover las jardineras, modifica `planters` y revisa el ajuste local de pendientes en `gradeVictoria`. El pavimento y las cintas se recortan por los mismos triángulos del terreno mediante `tiledSurface` en [sanjuan.js](sanjuan.js).

## Iglesia Mayor, plaza y subida por Belén

[mayor.js](mayor.js) recrea la fachada de Santa María y las terrazas de Cilla a partir de `FOTOS/images.jpeg`. La foto sirve para el encuadre y las proporciones. La altura de la torre, el detalle de la portada y los bancales son estimaciones visuales. El origen de la nave sigue en (196, −155). La plaza frente a la puerta se puede recorrer a pie. El encuadre `belenView` se alcanza desde el buscador con «Vista de Belén». El sello baja en primera persona al acercarse para que se vea el rosetón.

[plazaMayor.js](plazaMayor.js) reproduce la otra fachada a partir de `FOTOS/iglesiamayor.jpeg`. Busca «Portada» en **M** y elige **Paseo automático**. La posición de Antonio es (151,9, −161,7), con cota de suelo 38,03 m. En horizontal se usaron 63° verticales, `yaw = 1.34` y `pitch = -.414`. La última celda de la ruta es (152, −161,5). Al llegar se recupera el punto de la foto sin redondear. La altura de la torre y las dimensiones de los huecos, las tallas, las escaleras y el mobiliario se estimaron visualmente.

En `plazaPoint(s,d)`, `s` avanza por la fachada hacia Belén y `d` hacia la plaza. La variable `tower` sitúa el único campanario que comparten ambas vistas. Al cambiarlo contrasta el rosetón desde Belén y la visibilidad de la puerta desde la plaza. `mayorFloor` y `buildSquare` comparten las cotas del rellano y los escalones. `mayorMap` dibuja la torre, el anexo, el muro, la portada y la escalera. Los coches deben poder seguir el eje OSM `1047701572`. El sello de Santa María sigue en (161, −148).

## Vecino del patinete

[patinete.js](patinete.js) construye el vehículo y el personaje. La función `rostro` crea la mandíbula y dibuja el vello corto directamente sobre la textura de la piel. La semilla fija mantiene el mismo aspecto al recargar la partida.

El metro cero de `scooter.start` está en el rellano de la Fuente Salada (−80,56, −408,70). La vía pasa por Salada, Álamo, Moritos y San Juan, rodea la Alameda y vuelve a la fuente. `circuito` usa las vías 228365425, 188035976, 1323816498 y 391412814 de [barrio.json](barrio.json) y enlaza las dos bocacalles por Moritos. El circuito mide unos 1.006 m y tarda unos 276 s sin obstáculos. `frameLoop` actualiza el movimiento, incluso lejos de cámara. Ante un bloqueo prolongado, el conductor frena y da la vuelta.

Las pruebas recorren el trazado cada 10 cm, comprueban la holgura lateral, excluyen la escalinata y los coches, simulan dos vueltas consecutivas a 24 fotogramas por segundo y verifican el frenado y el giro. Las vistas de referencia se tomaron en los metros [2](referencias/patinete-pastora-0.30.0.jpg), [55](referencias/patinete-alamo-0.30.0.jpg) y [465](referencias/patinete-alameda-0.30.0.jpg).

## Geografía actual (versión 0.40.0)

Las calles, las escaleras, varias plazas y las murallas proceden de [OpenStreetMap](https://www.openstreetmap.org/#map=17/36.4572/-5.9264). El origen es el centroide de la Alameda. X crece hacia el este y Z hacia el sur, en metros. Las calles del perímetro terminan en el límite del juego.

La zona jugable une el recorte anterior (X de −94 a 335, Z de −260 a 322), la ampliación de Santiago (X de −236 a −30, Z de −302 a 20), el corredor mínimo hasta el Pabellón Barucio Caropo (hasta Z = −1080) y el entorno del Arco de la Pastora. Los límites declarados son X de −310 a 335 y Z de −1080 a 322. Conserva la red conectada con la Alameda, el enlace de Musulmanes con Alcalá y el paso del arco entre Calle Salada y la Plaza de la Pastora. Hay 159 tramos, 88 nombres de vía y 128 destinos. De los 733 edificios del Catastro (1.552 partes), 728 generan volúmenes automáticos. Ayuntamiento, Santa María y Santiago tienen modelos propios y la fuente sustituye el volumen 727. El modelo del Punto sustituye el volumen 683. La escena verifica 1.544 cubiertas, incluidas las auxiliares, y 152 anillos interiores.

Las plantas y el número de pisos proceden del conjunto de edificios INSPIRE BU del Catastro. El archivo municipal incluye partes de edificio con distinto número de plantas sobre rasante. El juego conserva ese detalle y los huecos interiores. El mapa usa tonos más oscuros para las partes con más plantas. Los monumentos tienen modelos propios. Las Caballerizas del Duque y los depósitos conservan sus contornos de OpenStreetMap con alturas estimadas.

Se asignan 3,25 m por planta más un remate de 35 cm, con cubierta horizontal sobre la cota más alta del contorno. Las fachadas, los huecos de ventanas y puertas, las cubiertas y el mobiliario son recreaciones. La franja peatonal se calcula a partir de las anchuras de referencia y se recorta contra las fachadas. El paseo usa una cuadrícula de medio metro. La distancia indicada suma las longitudes de los tramos en tres dimensiones.

## Calzadas y aceras

[calzadas.py](calzadas.py) deriva [calzadas.json](calzadas.json) del pavimento y las fachadas de `barrio.json`, los ramales del Punto y los polígonos de cada escena. Los 159 ejes suman 9,856 km en planta. Las zonas de San Juan, Arrieros, Belén, Santiago, Santa María, Salada, Álamo, El Punto, Atahona, Musulmanes y la Alameda conservan sus tratamientos locales. Para añadir una escena, exporta su contorno y añádelo a `special` en el generador. [anillos.js](anillos.js) comparte el anillo de la Alameda y el cruce de Atahona con el plano y el tráfico.

**Criterios de modelado**

- Los anchos importados incluyen las aceras. En `profile` se asigna adoquín al casco, asfalto a los accesos y varias calles exteriores, losas a los pasos y albero a los caminos. Las vías peatonales y de coexistencia llevan adoquines con márgenes enrasados. Los acabados, medidas y sumideros genéricos son estimaciones visuales. Para corregir una calle con una foto, usa el ID de la vía y contrasta sus extremos, porque un ID puede estar recortado en varios tramos.
- La sección rodada parte de márgenes de 82 o 89 cm. Se ajusta independientemente a cada lado según el espacio disponible, reservando un paso central de 2,46 m donde cabe. Su unión precede al trazado de los bordillos para dejar libres los cruces. Se excluyen del acerado elevado los accesos peatonales y las escaleras. El cierre de huecos estrechos respeta las plantas edificadas. Los 546 remates forman parte de la malla, los mapas y las zonas de paso.
- [calzadas.js](calzadas.js) usa `tiledSurface` para recortar las superficies por las celdas y diagonales del MDT02. Cada paño de hasta 20 m orienta sus juntas con el segmento más cercano. La calzada queda a 45 mm sobre el terreno y la acera a 99 mm. La rigola mide 23,5 cm de ancho y el bordillo 15,5 cm. El desnivel de 54 mm se aplica a los pies y a las ruedas mediante `kerbRise`. La cámara y el perfil de la ruta usan la pendiente continua. Las aceras genéricas se pueden pisar con el coche. Las reservas peatonales anteriores siguen vigentes.
- Se han sustituido cinco máscaras de toda la ladera por geometría acotada al pavimento. El render de comparación de Varos pasó de 6.621.179 a 2.149.801 triángulos enviados en esa vista. Este recuento no mide la velocidad de fotogramas de un teléfono.

**Reproducción.** Con las dependencias de Node instaladas y Shapely 2.1, ejecuta `python3 calzadas.py` desde esta carpeta cuando cambien los contornos, los ejes o las fachadas. El generador comprueba la cobertura de cada eje y que el acerado elevado no lo cruce. Para jugar y compilar basta el JSON incluido. Ejecuta `npm test && npm run build && md5sum ../Medina.html ../index.html`. Las pruebas comparan la altura de los triángulos con el terreno y lanzan rayos sobre los márgenes de las calles de control.

**Vistas de control** en primera persona, renderizadas con Mesa sin interfaz. Las coordenadas son X y Z en metros. El giro está en radianes desde +Z hacia +X.

| Vista | X | Z | Giro |
|---|---:|---:|---:|
| Varos [antes](referencias/varos-antes-0.34.0.jpg), [ahora](referencias/varos-0.35.0.jpg) y [de noche](referencias/varos-noche-0.35.0.jpg) | −60 | −87 | 0,45 |
| [La Loba hacia Hércules](referencias/la-loba-hercules-0.35.0.jpg), cámara elevada 2,4 m | −78 | −128 | 0,47 |
| [Hércules](referencias/hercules-0.35.0.jpg) | −34 | −126,14 | −1,39 |
| [Avenida del Mar](referencias/avenida-del-mar-0.35.0.jpg) | −155 | −584,6 | 0,51 |
| [Tartesos](referencias/tartesos-0.35.0.jpg) | 199 | 161,4 | 0,49 |

## Iglesia de Santiago el Mayor

[El modelo](santiago.js) conserva el eje del edificio 554 del Catastro, el chaflán a Ortega y los pasos por Jesús y Herrete. Véase la [vía OSM 334252086](https://www.openstreetmap.org/way/334252086). La corrección de Antonio y las cuatro fotografías locales fijan la portada en el sur y la plazuela en el oeste. Las medidas del patio y las alturas son aproximadas. El [cuaderno de continuidad](SANTIAGO.md) reúne la correspondencia con las fotos y los encuadres de la [comparativa interactiva](referencias/santiago-0.38.0.html).

[La planta](plantaSantiago.js) usa u hacia el altar y v hacia el sur. El origen local es el punto medio del testero oeste. La esquina suroeste de la nave, (0, 8,15) en planta, está en X = −199,08 y Z = −263,53. El eje del paso está en u = 14,42. La reja queda en v = 11,30 y el muro en v = 8,15. El acceso desemboca en la nave de la Epístola. Los mapas dibujan el paso, los árboles, los pilares, los bancos y la cabecera. Tocar el edificio marca la portada. La plazuela, el patio y el campanario admiten selección independiente.

| Destino en M | X, Z | Giro e inclinación en radianes |
|---|---|---|
| [Plazuela de Santiago](referencias/santiago-plazuela-0.39.0.jpg) | −209,8319, −262,0312 | 2,23267 y −0,328 |
| [Iglesia de Santiago](referencias/santiago-sur-0.38.0.jpg) | −184,1874, −254,8149 | −2,9314 y −0,209 |
| [Patio de Santiago](referencias/santiago-patio-0.38.0.jpg) | −184,5881, −261,8549 | −3,10459 y −0,135 |
| [Campanario de Santiago](referencias/santiago-ortega-0.37.0.jpg) | −151,5, −254,6 | −2,23 y −0,336 |
| [Nave central de Santiago](referencias/santiago-nave-0.38.0.jpg) | −194,9845, −271,8372 | 1,6078 y −0,175 |
| [Retablo mayor de Santiago](referencias/santiago-retablo-0.37.0.jpg) | −175,5978, −272,5548 | 1,6078 y −0,32 |
| [Capilla del Nazareno · Santiago](referencias/santiago-nazareno-0.37.0.jpg) | −172,6563, −278,2475 | 1,6078 y −0,21 |
| [Púlpito de Santiago](referencias/santiago-pulpito-0.37.0.jpg) | −181,1440, −272,3495 | 2,3136 y −0,187 |

[Fachadas y patio](fachadasSantiago.js) contiene las ventanas, las cubiertas, el frente de piedra, el azulejo y la celosía. [Plazuela](plazuelaSantiago.js) sitúa bancos, árboles, farolas, contenedores y dos vehículos, y construye la plataforma de losas, el muro norte y el borde de piedra. [Rasante](rasanteSantiago.js) fija la plataforma horizontal a −15,95 m desde u = −15,05 hasta u = 0, la rampa oeste del 20,7 %, la huella de la plazuela y la calzada de los dos ramales. El polígono `santiagoRing` reserva la iglesia y el patio para el peatón; `footprint` reserva la plataforma a los coches. En [calzadas.py](calzadas.py) la plazuela deja de ser una plaza pavimentada genérica: se descuenta `footprint` de la superficie común y se conservan las aceras de enfrente y el paso de peatones.

Las vistas de la 0.39.0 son la [plazuela](referencias/santiago-plazuela-0.39.0.jpg), [Torreón](referencias/santiago-torreon-0.39.0.jpg), la [llegada oeste con contenedores](referencias/santiago-torreon-oeste-0.39.0.jpg), el [muro sobre la calle baja](referencias/santiago-muro-0.39.0.jpg) y la [esquina hacia la portada](referencias/santiago-esquina-0.39.0.jpg). Los encuadres y las comprobaciones se detallan en el [cuaderno de Santiago](SANTIAGO.md).

El paseo termina en primera persona. Las [puertas](referencias/santiago-patio-0.38.0.jpg) se abren al acercarse desde ambos lados. El jugador puede seguir junto al azulejo hacia los árboles, recorrer las tres naves y volver a la calle por el mismo vano. La sacristía y la torre solo se contemplan desde el exterior. Se mantiene la clave «Iglesia de Santiago» que utilizan las misiones.

La rasante exterior sigue el MDT02 con `tiledSurface`, salvo la plataforma de la plazuela, que usa `terraceFloor` y una malla propia partida en u = −15,05. `gradeSantiago` ajusta las muestras de 2 m bajo el relleno y el carril alto sin tocar la vaguada del ramal norte. Al cargar, `excavateSantiago` corta el terreno y las teselas bajo la nave y el patio. El recorte conserva la textura exterior y respeta los ejes viales, el MDT original y los archivos cartográficos. `surface` interpola las gradas para la cámara y `footHeight` sitúa los pies en las huellas. El muro norte bloquea el paso peatonal hacia la calle baja; la rampa oeste y el chaflán sur enlazan con la acera del patio. `santiago.update` regula puertas, visibilidad e iluminación. La capa 1 del suelo exterior se oculta en el interior con las hojas cerradas. Las [luces de la portada](referencias/santiago-sur-noche-0.38.0.jpg) y la iluminación interior siguen el ciclo diurno.

Se consultaron [Turismo de Medina Sidonia](https://turismomedinasidonia.es/arte-y-cultura/patrimonio-eclesiastico/santiago-el-mayor) y la [Hermandad del Nazareno](https://nazarenomedinasidonia.blogspot.com/p/parroquia-de-santiago-el-mayor.html) para la portada y las cubiertas. Para el chaflán, las rejas, las cornisas y el campanario se usaron las fotos de [Guía de Cádiz](https://www.guiadecadiz.com/sites/default/files/cultura/La_Janda/Medina_Sidonia/IGLESIA_DE_SANTIAGO/iglesia-de-santiago-.jpg) y [Wikiloc](https://es.wikiloc.com/rutas-senderismo/la-janda-medina-sidonia-ermitas-iglesias-y-conventos-77268345). Las cruces y el retablo se basan en [Encontrado en mi desván, I](https://encontradoenmidesvan.blogspot.com/2020/11/74-cruces-en-medina-sidonia-i.html) y [III](https://encontradoenmidesvan.blogspot.com/2020/11/76-cruces-en-medina-sidonia-y-iii.html). No se distribuyen las fotos. Las alturas, la cara de Jesús y los motivos escultóricos son aproximaciones. El mobiliario de la plazuela sigue la vista local desde Torreón. La planta, el número de tramos y bancos, la colocación del mobiliario, el azulejo y los lienzos son aproximaciones. El juego genera las imágenes y texturas localmente.

## Pabellón Barucio Caropo y ruta mínima

[ruta_pabellon.py](ruta_pabellon.py) centraliza la ruta mínima desde el borde norte de la ampliación de Santiago hasta el pabellón, los 21 identificadores OSM de `ROUTE_WAY_IDS` y la huella `PAVILION` (vía OSM 456790792). El recorrido sigue Calle Álamo, Calle Salada, Plaza del Punto, Avenida del Mar, Plaza de la Carretilla, Calle Tahivilla, Calle Nuestra Señora de la Salud, Calle San Juan de Dios y Paseo de la Feria: 810 m y 83 vértices.

[importar_osm.py](importar_osm.py) solo admite en el corredor norte las vías de `ROUTE_WAY_IDS`, para no arrastrar calles laterales. [importar_catastro.py](importar_catastro.py) amplía su área con `corridor()` conservando las geometrías anteriores y asigna a los 80 edificios nuevos los identificadores 648 a 727. [barrio.py](barrio.py) recorta las vías con un margen de 0,75 m para que los extremos queden dentro del pavimento y declara los límites X de −310 a 335 y Z de −1080 a 322. El corredor usa un buffer de 16 m en torno a la ruta y de 18 m en torno al pabellón. [importar_relieve.py](importar_relieve.py) reencuadra el MDT02 en el centro (16, −380) con semilado 702: 767 × 767 nodos, con 703 × 703 nodos interiores a 2 m entre X = −686 y 718 y Z = −1082 y 322.

El pabellón se representa con la parcela 712 del Catastro (1 planta, unos 2.030 m², que se solapa en un 95 % con la huella de OSM). El destino `pabellonDestination` está en (−238,5, −1001,5), sobre Paseo de la Feria, y la llegada mira hacia el centro de la parcela (−224,5, −1037). En **M**, buscar «Pabellón Barucio Caropo» y elegir **Paseo automático**; tocar el plano a menos de 6 m del destino también lo selecciona. El mapa se reencuadra con `mapView` en [callejero.js](callejero.js) (centro (12,5, −379) y escala mínima de 672 × 1426) y añade los rótulos «Pabellón», «Paseo de la Feria», «Avenida del Mar» y «Calle Salada». La brújula y la barra de escala se recolocaron en la esquina inferior derecha.

## Plaza del Punto y Moeve

En **M**, busca **Plaza del Punto**, **Rotonda** o **Togado**. El paseo lleva a la [vista desde Pascual Cervera](referencias/punto-foto-0.32.0.jpg), en X = −116,06 y Z = −483,82. La llegada en primera persona conserva las coordenadas de la foto de Antonio y mira hacia el pedestal. El campo visual del juego varía con la pantalla. **Gasolinera Moeve** sitúa la cámara en (−124, −483) mirando al [lado de la tienda](referencias/punto-moeve-0.32.0.jpg).

[punto.js](punto.js) completa el corredor anterior con 21 tramos del extracto de OpenStreetMap, proyectados con el origen de la Alameda. El anillo tiene nueve arcos, tres ya presentes en `barrio.json`. La tienda y la cubierta usan las vías 228365429 y 228365428. Las prolongaciones de Pascual Cervera y Balcón de la Bahía están recortadas. El acceso a los surtidores enlaza con la avenida del Mar. La parcela 683 se conserva en los datos originales y se omite al montar la escena porque su volumen automático invadía el anillo. Antes de ampliar la importación, comprueba los identificadores de `puntoRoads` para evitar repetir vías.

`gradePunto` suaviza el MDT02 bajo el asfalto y los surtidores. `puntoPaving` sirve a la malla, los dos mapas, la marcha y la conducción. La isleta central bloquea ambos modos y las aceras admiten peatones. La posición de los coches, las casas, la vegetación, las rampas y el mobiliario es aproximada. La estación permite el paso sin servicio de repostaje. Las referencias muestran la llegada por [Salada](referencias/punto-salada-0.32.0.jpg), [avenida del Mar](referencias/punto-mar-0.32.0.jpg) y [Balcón de la Bahía](referencias/punto-balcon-0.32.0.jpg), los [surtidores](referencias/punto-surtidores-0.32.0.jpg) y la [iluminación nocturna](referencias/punto-noche-0.32.0.jpg).

## Arco de la Pastora

[arco_pastora.py](arco_pastora.py) acota el conjunto en OpenStreetMap (vías 1049395484, 1320132838, 188035973 y accesos) y añade su recorte a los cuatro importadores. [pastora.js](pastora.js) modela la puerta califal de doble arco de herradura con bóveda de cañón, dovelas, impostas de mármol, hornacina de la Divina Pastora, coronación con tres almenas piramidales, el lienzo blanco almenado con portón y el tramo de Muralla de la Fuente Salada con ventana enrejada. Los peldaños desde Calle Salada y el paso hasta la Plaza de la Pastora son transitables a pie; los coches no acceden a la escalera. En **M**, buscar «Arco de la Pastora» o «Plaza de la Pastora» y elegir **Paseo automático**. El destino queda frente a la fachada, en (−57,5, −389), mirando al arco. Se consultaron para el modelado las fotos de Street View de Plaza de la Pastora y la planimetría de Antonio Almagro en el Atlas de Arquitectura Almohade. Las proporciones y los detalles escultóricos son aproximaciones.

### Desde El Show y Calle Álamos

La referencia de Salada es `FOTOS/showtapas.png`, una captura de noviembre de 2024 facilitada por Antonio. **Salada hacia El Punto** lleva a (−91,5, −409,5), mirando hacia la [gasolinera Moeve](referencias/show-juego-0.32.1.jpg). **El Show de Tapas** lleva a (−99, −427), mirando a la [fachada](referencias/show-fachada-0.32.1.jpg). **Fuente Salada** conserva el punto (−89, −414) y mira al arco.

En [alamo.js](alamo.js), `showFront` sigue las aristas 0 de la parcela 680 y 6 de la 679. La 674 vuelve a ser una vivienda. En [pastora.js](pastora.js), `saladaPoint(s,t)` sitúa el origen en el paso de peatones de OSM 10574981652. El eje s apunta hacia Álamos y t hacia la muralla. `showPavement` reproduce la curva de la calzada y las aceras. `terraceLevel` fija las cotas comunes a las mesas, las losas y el apoyo del jugador. Se retiró de [punto.js](punto.js) la casa estimada que atravesaba el torreón. Se mantienen los identificadores y las huellas importadas. Se estiman el reparto de los huecos, los rótulos, el desnivel de la terraza y las posiciones del mobiliario.

Las cinco fotos de Antonio, de `FOTOS/arcopastora1.jpeg` a `FOTOS/arcopastora5.jpeg`, sirvieron de referencia para la [fachada desde Salada](referencias/pastora-salada-0.31.0.jpg), los [pilones](referencias/pastora-fuente-0.31.0.jpg), la [vista elevada de la escalera](referencias/pastora-escalinata-0.31.0.jpg), el estilo de las [mesas](referencias/show-mesas-0.32.1.jpg) y el desnivel de la [terraza](referencias/show-arco-0.32.1.jpg). El destino del arco conserva la [vista desde la plaza](referencias/pastora-plaza-0.31.0.jpg).

En [pastora.js](pastora.js), `pastoraHouses` retranquea el volumen de la parcela 726 para encajar la reja y la casa encalada. En la 727 se representan la terraza y los pilones. Se conservan los datos importados. `gradePastora` ajusta la cota del terreno bajo ambos tramos. Hay cinco peldaños claros hasta el rellano y 24 de empedrado hasta el arco. Cada borde de la escalinata principal tiene tres segmentos definidos por `contour`. Si se modifica su trazado, hay que actualizar la inversa `progress` y comprobar los apoyos en `testtail`. A partir de esa posición, `saladaFloor` calcula la pendiente continua de la cámara y la altura del peldaño para el pie. La escalinata sustituye los escalones automáticos de la vía 1049395483. El paso bajo la puerta conserva la vía 1320132837.

En [alamo.js](alamo.js) la vía 188035976 define las franjas de piedra, las marcas y los pasos. `gradeAlamo` limita la pendiente transversal en la acera este. `alamoFront` selecciona las fachadas, incluidas las de JUMESA y El Show, y `alamoRoof` toma como referencia la cota de la calle. «Calle Álamos» y «Calle Álamo» llevan al mismo destino (−67, −331), [mirando hacia Salada](referencias/alamos-salada-0.29.0.jpg). La [vista desde el primer tramo](referencias/alamos-jumesa-0.29.0.jpg) está tomada en (−50, −290).

Las cotas, el número de peldaños, la ubicación precisa del mobiliario y la distribución de los huecos de fachada son estimaciones visuales. Los enlaces a las fotos anteriores de Salada y Álamo están en la entrada 0.29.0 del [índice](../INDICE.md). Las vistas de referencia se generaron con Three.js y Mesa por software, con texturas de lienzo aproximadas. El juego sigue funcionando sin conexión.

## La Alameda

Se consultaron panorámicas de Google Street View de noviembre de 2024 del [Ayuntamiento](https://www.google.com/maps/@?api=1&map_action=pano&pano=whUzDEyRHRWtyl1BPkS9PA&heading=140&pitch=0&fov=75), [extremo norte](https://www.google.com/maps/@?api=1&map_action=pano&pano=UqlVY2Z_bm-AJoan5O8HfA&heading=159&pitch=0&fov=75), [lado oeste](https://www.google.com/maps/@?api=1&map_action=pano&pano=Z2Puj9c9PcHcY8mh5SciMQ&heading=140&pitch=0&fov=75) y [lado este](https://www.google.com/maps/@?api=1&map_action=pano&pano=gfZh17wYKCbg82049nND0w&heading=330&pitch=0&fov=75). El juego genera las texturas y los modelos localmente. Funciona sin descargar imágenes ni consultar Google Maps. Los comercios y el mobiliario son recreaciones aproximadas.

En `main.js`, el perímetro de la isla OSM `186301296` se divide en tramos con cuatro accesos. En `alameda.js`, `promenade` reparte los árboles y bancos dentro de esos tramos y comparte la geometría de las copas entre todos los árboles. El plano dibuja esas mismas posiciones. Las líneas de árboles de `barrio.json` quedan como referencia. Las semillas fijas de `main.js` conservan la distribución previa de los detalles en el resto del pueblo.

Los identificadores de `plazaFronts` corresponden al recorte actual del Catastro. Al renovarlo, revisa las orientaciones y comprueba que los miradores, toldos, mesas y bolardos de `frontage` siguen alineados con sus fachadas. En `townHall` el eje local positivo de la fachada apunta al oeste. Mantén despejado el último arco y comprueba el pasadizo de la vía `289203475`.

## Plaza de Abastos

[mercado.js](mercado.js) sustituye la manzana genérica del mercado. Al actualizar Catastro, comprueba el identificador local 21 y el orden de los 14 vértices. Los vértices 6 a 9 delimitan el zaguán. La orientación del eje local sigue la línea entre sus dos esquinas exteriores. En `marketPoint(u,d)`, `u` aumenta hacia Atahona y `d` hacia San Juan. El centro del patio está en (0, −13,85) en estas coordenadas.

La cota de `marketFloor` sigue una rampa desde la verja hasta el pavimento interior. `surface` la incorpora al movimiento, la cámara y las rutas sin modificar la malla del MDT02. La rejilla solo se abre dentro del patio y el corredor de entrada. Los pilares, las mesas y el mobiliario exterior se añaden antes de guardar `groundGrid`. Al cambiar las dimensiones, revisa el contorno `marketPatio`, los obstáculos y los recorridos de los dos peatones en `main.js`.

Usa **M** y busca **mercado** o **Abastos** para probar el recorrido. Con **C** puedes comprobar el rótulo desde la calle y la cubierta desde el patio. Las [referencias de la versión 0.12](../INDICE.md) documentan la interpretación del interior.

## Calle Musulmanes hasta Calle Alcalá

Usa **M**, busca **Musulmanes** y elige **Paseo automático**. El destino es (109, 119), en el primer tramo; al llegar la cámara mira cuesta abajo hacia el cruce de Arrieros, con `yaw` hacia (100, 88). Pulsa **C** para recorrerla en primera persona y sigue el paseo por **Calle Visigodos**, **Calle Cartaginenses** y el tramo final hasta el cruce con **Calle Alcalá** en (223,31, 312,21). El mapa muestra el rótulo «Musulmanes» y las calles nuevas del sur.

[musulmanes.js](musulmanes.js) sustituye las fachadas genéricas y el pavimento de las dos vías OSM de la calle (`186301305` y `370727136`). La reforma municipal de 2025-26 transformó la calle en **plataforma única**: el pavimento central de adoquín gris azulado se separa de las aceras claras mediante bandas de encuentro y puntos metálicos, con rejillas y tapas de registro. La calzada y las aceras siguen el MDT02 con `tiledSurface` y quedan a 5,3 y 5,0 cm del terreno. El corredor es la unión de un entorno de 9 m del primer tramo y 6,4 m del segundo, recortado contra las huellas del Catastro, dividido por un eje central de 2,15 m. Los anillos están en `musulmanesPaving`; si se regenera `barrio.json`, revisa que sigan coincidiendo con las fachadas y que no se abran huecos en los cruces de Arrieros, Visigodos, Cartaginenses y Alcalá.

`musulmanesFront(id,floors,i,p,fac)` selecciona las aristas singulares del primer tramo: 224 (2 plantas, aristas 0, 1, 2, 3 y 13; 1 planta, aristas 0 y 5), 223 (2 plantas, arista 2), 222 (2 plantas, arista 0), 258 (2 plantas, arista 4), 266 (2 plantas, arista 1; 3 plantas, aristas 0 y 3), 257 (aristas 1 y 2), 256 (arista 1) y 255 (arista 1). La otra parte de 223 y las aristas interiores no se tocan. Las casas blancas llevan zócalos de mampostería, huecos con reja o persiana, balcones, canalones, aparatos de aire acondicionado, macetas y faroles de pared. El edificio 266 tiene zócalo de sillería y huecos altos y estrechos, con el rótulo **MUSULMANES** en la arista 1 de la parte de dos plantas. Los aleros y alturas conservan el cálculo del Catastro de `main.js`.

El tramo desde Z = 128 hasta Calle Alcalá usa fachadas automáticas deterministas para todas las aristas de fachada situadas a menos de 5,1 m del eje de Musulmanes: 254, 253, 252, 517 a 513, 225, 506 a 500, 499, 445 y 518. Cada una reparte puertas, ventanas, balcones, faroles, canalones y macetas según su ancho, sus plantas y la parcela. Las referencias del primer tramo son las fotografías de prensa de la reforma: [Portal de Cádiz, 12 de septiembre de 2026](https://www.portaldecadiz.com/provinciacadiz/169944-la-calle-musulmanes-reabre-al-trafico-en-medina-sidonia-tras-casi-un-ano-de-obras), [Tuya Noticias, 11 de septiembre de 2026](https://tuyanoticias.com/medina-sidonia-reabre-la-calle-musulmanes-tras-su-renovacion-integral/), [Portal de Cádiz, 24 de septiembre de 2025](https://www.portaldecadiz.com/provinciacadiz/140010-la-calle-musulmanes-de-medina-sidonia-cambiara-por-completo-con-las-obras-de-octubre) y [Tuya Noticias, 17 de agosto de 2026](https://tuyanoticias.com/la-calle-musulmanes-entra-en-la-recta-final-de-su-renovacion-integral/). Las fotos no se guardan en el repositorio. El segundo tramo se apoya en OpenStreetMap y el Catastro. Los colores, el despiece de adoquines, la altura de zócalos y los huecos son estimaciones visuales. Quedan pendientes el contraste sobre el terreno y la prueba en móvil y WebGL 2.

Vistas del juego: [bajada desde el destino](referencias/musulmanes-bajada-0.22.0.jpg), [subida](referencias/musulmanes-subida-0.22.0.jpg), [acceso por el cruce de Arrieros](referencias/musulmanes-acceso-0.22.0.jpg), [noche](referencias/musulmanes-noche-0.22.0.jpg), [inicio del tramo sur](referencias/musulmanes-alcala-subida-0.23.0.jpg), [tramo medio](referencias/musulmanes-alcala-media-0.23.0.jpg) y [vuelta desde el cruce de Alcalá](referencias/musulmanes-alcala-cruce-0.23.0.jpg).

## Atahona desde Sidón hasta San Juan

Abre el mapa con **M** y busca «Telefónica» para llegar a **Calle Atahona** o «Paraguas» para ver los dos balcones superpuestos entre el muro de ladrillo de Telefónica y el portón. Después del portón está la cochera, en dirección a San Juan. El paseo automático se orienta hacia San Juan. Pulsa **C** para verlo en primera persona. Las tres hileras de paraguas y las flores de Pascua recrean el aspecto de diciembre de 2026 y permanecen todo el año en esta versión.

El modelo está en `atahona.js`. Las fotos del 18 de diciembre tenían los campos GPS vacíos. Antonio confirmó que ambos balcones están en la misma fachada que el portón, inmediatamente después de Telefónica. Las cámaras se estiman por perspectiva. Desde `desarrollo/`, `python3 situar_fotos.py` lee las fotos de `../FOTOS/` con Pillow, descarta las coordenadas inválidas y convierte las posiciones válidas a X y Z. Comprueba visualmente la orientación y la acera antes de ubicar objetos. La cámara puede estar a varios metros del edificio fotografiado. Las fotos quedan fuera del HTML.

## Arrieros y escalera de las Caballerizas del Duque

Busca «Caballerizas» en el mapa y elige **Paseo automático**. El personaje se detiene en Arrieros mirando hacia la subida. Pulsa **C** para verla en primera persona. Puedes subir a ambos lados del pasamanos y continuar hasta la calle Tartesos.

En `arrieros.js` la distancia `s` sigue la escalera hacia el este. El desplazamiento `d` es positivo hacia la derecha al subir. `stepPoint(s,d)` sitúa las piezas y las pruebas. `flights` fija el número de peldaños, la huella y la prolongación del último escalón de cada tramo. Los 58 peldaños y las cotas son estimaciones visuales. `stairSurface` guía la cámara y las rutas sobre un perfil continuo. `footHeight` apoya al personaje en los bloques horizontales.

La intervención se limita al tramo de Arrieros y al enlace superior. Si cambian las parcelas de Catastro, comprueba los frentes 143, 262, 352 y 353 en `customFront`, `roofLevel` y `facades`. Mantén la exclusión de la vía OSM `228483556` en los generadores de escaleras y mapa de `main.js`. Las aceras comparten con San Juan la función `tiledSurface` para recortar las losas contra el terreno.

## Pavimento de San Juan

[sanjuan.js](sanjuan.js) traza seis tramos de acera de sur a norte. En cada uno, `wall` sigue las fachadas y `kerb` sigue el bordillo. Los índices de `blue` marcan los segmentos con franja azul, empezando en cero. Si añades vértices, revisa esos índices. Entre tramos se deja paso a las calles laterales. El acceso al mercado se ajusta a `marketPoint`, el ensanche del monasterio a `monasteryFront` y la plazoleta a `cruzPavement`.

Las dos mallas comparten una trama de 4 m orientada según la fachada del monasterio. Cada triángulo se corta en las líneas y diagonales del MDT02 de 2 m para seguir la pendiente. La calzada queda a 4,6 cm del terreno y las aceras a 6,5 cm. Al cambiar el recorte, revisa la alineación de la rejilla, los extremos de la calle y las pruebas de `checkSanJuan` en `testtail`. Los bordillos son visuales y se pueden cruzar.

## Monjas de Abajo en San Juan

En **M** busca «Monjas de Abajo», «San Cristóbal», «Santa Rita» o «agustinas». También puedes tocar la cruz o el nombre del monasterio en el plano. El paseo se detiene en San Juan. El acceso a la iglesia está cerrado.

[monjas.js](monjas.js) obtiene la orientación de la arista 7 de la parte de una planta del edificio 19 que linda con Hércules. En `monasteryPoint(u,d)` la puerta está en el origen, a 8,55 m de la esquina según la estimación visual. El eje `u` apunta hacia Hércules y `d` cruza San Juan. Los vértices 7 y 8 deben seguir en [−23,13, −122,93] y [−19,54, −96,15] tras una importación o habrá que volver a ajustar el modelo.

En `main.js` se conservan las colisiones de Catastro y se sustituyen los alzados de las aristas 4 a 7 de esa parte. La acera y los adoquines siguen la cota del terreno y mantienen el paso a pie. La farola y los árboles tienen huellas propias. Revisa `arrivalViews` para el encuadre del paseo, `matches` en `callejero.js` para los alias y `bake` en `luz.js` para el alumbrado.

## Iglesia de la Victoria y Plaza de la Cruz

Usa **M**, busca **Iglesia de la Victoria** y elige **Paseo automático**. También puedes tocar la iglesia en el plano. El destino queda al fondo de la plazoleta para encuadrar la fachada y la torre. La puerta permanece cerrada. La búsqueda de **Plaza de la Cruz** mantiene el destino independiente en el centro de la plaza.

En [victoria.js](victoria.js), `victoriaPoint(u,d)` sitúa el origen en la puerta. El eje `u` apunta hacia la torre y `d` hacia la plazoleta. La torre sigue su propia alineación. Las losas y los adoquines reutilizan los triángulos del MDT02. Los obstáculos corresponden a los troncos, bolardos y escalinata. El busto del Doctor Thebussem y su pedestal se sitúan en San Juan con Hércules mediante `buildThebussem` en [sanjuan.js](sanjuan.js). Las copas y la textura del suelo no restringen la circulación.

Al renovar Catastro, comprueba los vértices 0 a 3 y 4 a 8 del cuerpo de una planta del edificio 172. La oficina con escalinata ocupa la arista 11 del edificio 194, en el lado este. La casa de la cruz ocupa la arista 5 del 40. El edificio 187, al norte, queda sin escalinata. El contorno de las losas se comparte entre el plano, la textura y la rejilla peatonal. En `main.js`, `custom` omite los detalles genéricos de esos alzados, conserva las colisiones originales y mantiene la secuencia aleatoria del barrio. Comprueba con `npm test` las dos calles junto a los bolardos.

## Convento de las Descalzas y Puerta del Sol

En **M** busca «Plazuela de las Descalzas», «Convento de las Descalzas», «Monjas de Arriba» o «Puerta del Sol». El paseo automático deja la cámara en la plazuela, ante el convento, o en Calle Alarcón camino de la puerta. También puedes tocar la plazuela, el convento o la puerta en el plano. El interior del convento no se visita.

[descalzas.js](descalzas.js) reúne todo el modelo exterior: fachadas superpuestas en las aristas 22 a 24 (suroeste) y 20 (noroeste) de la huella 372 del Catastro, diez cañones con cureña y ruedas, la cúpula ochavada sobre la cubierta, el pavimento de la plazuela y de Calle Alarcón, bancos, farola, árboles, la Puerta del Sol con su arco y las dos murallas que parten de ella. La casa 801 añade al norte de la plazuela el edificio de OSM 334242002 recortado para no solapar con las huellas antiguas. El convento y la puerta usan geometría de OpenStreetMap (vías 1049395487, 334244002, 1047701560 y murallas 1320132834/1320132835) adaptada al plano local.

`openPavement` se llama por separado para la plazuela, cada acera y el corredor: pasar polígonos solapados en una sola llamada invierte el relleno par-impar y cerraría el paso. Los cañones llevan una colisión pequeña con `poly(..., .1, ..., true, ...)` en vez de `block` para no cortar el eje peatonal de Calle Plateros. La casa 372 se marca como `custom` en `main.js` para sustituir sus alzados genéricos; su altura de cubierta se pasa a `buildDescalzas` como `descalzasTop` para que la fachada y la cúpula apoyen en la cota real del bloque.

Las pruebas de `testtail` comprueban los diez cañones con colisión, los objetos de la plazuela, la cúpula, el corredor, el paso de las murallas, los tres destinos nuevos y los 128 destinos del directorio. Si cambia el Catastro, revisa las aristas 20 y 22–24 de la parcela 372 y las coordenadas de `fachadaSW` y `fachadaNO`. La altura del cimborrio y las fachadas son estimaciones visuales; el terreno y las calles conservan los datos del proyecto.

## Iluminación

[luz.js](luz.js) define un ciclo de 600 segundos de juego activo. Desde las 06:00 hasta las 20:00 transcurren 420 segundos y la noche dura los 180 restantes. El indicador bajo el minimapa muestra la hora y la fase. El mapa, las conversaciones, el diario y la pestaña oculta pausan el ciclo. Al recargar se vuelve al amanecer. Volver a la Alameda conserva la hora.

- Ajusta `daySeconds`, `nightSeconds` y los intervalos de `stages` en conjunto. `frameLoop` entrega a `lightingRig.advance` los segundos entre fotogramas antes de aplicar el límite de 80 ms al movimiento.
- El cielo, la niebla y las luces interpolan cuatro paletas. El sol y la luna describen arcos artísticos independientes. El cambio de astro que proyecta sombra se hace con intensidad directa nula. Las estrellas, los faros, los escaparates y los faroles aparecen y se atenúan progresivamente.
- `lit` marca los cristales de los faroles, apliques, escaparates y ventanas. `piece` los agrupa por tipo en cajas instanciadas. `windowPane` elige interiores encendidos a partir de las coordenadas, sin alterar la semilla del escenario.
- `bake` prepara al arrancar una textura RGBA de 1024 × 1024 (4 MiB) con el alcance del alumbrado y la cota del terreno. `illuminate` la consulta en coordenadas del mundo sobre materiales Lambert. La luz local se atenúa con la distancia y con la altura. Es una aproximación que puede atravesar muros delgados. Solo la luz direccional proyecta sombras.
- `lanternGlow` agrupa los halos en una sola llamada de dibujo y los oculta de día. La luz se actualiza en cada fotograma. El mapa de sombras se recalcula cada cuarto de segundo y cuando el jugador se aleja más de 23 m de la referencia anterior.
- Al cambiar de versión de Three.js, revisa `project_vertex` y `opaque_fragment` en el material Lambert. Comprueba en WebGL 2 el cambio de ambiente con el mapa cerrado y el funcionamiento del buscador al escribir la letra L.

## Conducción

Los cinco coches del anillo de la Alameda están en `parking` en [coches.js](coches.js). Siguen los tres de la Plaza del Punto en `puntoParking` y los dos de Santiago en `santiagoParking`. Conservar el orden de los diez coches para respetar los índices de las partidas guardadas. La orientación se mide en radianes desde +Z hacia +X. `vehicle` coloca el coche en el relieve y `drive` aplica aceleración, frenada y dirección con subpasos de hasta 1/120 s. El límite de juego es 11 m/s hacia delante y 4,25 m/s hacia atrás. La cámara de capó se activa con C y también cuando no cabe la cámara exterior.

- **Maniobras.** La carrocería ocupa unos 3,46 × 1,50 m. El centro del coche debe permanecer en suelo pavimentado y dentro del mapa. Los bordes fijos y las huellas orientadas de otros coches se comprueban con cada avance. Evita usar `free` para el coche porque la rejilla peatonal redondea las posiciones y añade margen de paso. Si la rejilla tapa el centro del vehículo, `updatePath` busca una celda cercana para iniciar la ruta a pie.
- **Roces.** Si se bloquea el giro, se prueba un avance recto y pequeñas correcciones de dirección a velocidad reducida. Todas pasan por `collision`. Si ninguna cabe, `blocked` guarda el sentido del último impacto y `blockedBy` identifica el obstáculo en pantalla hasta el siguiente desplazamiento. El volante sigue respondiendo en parado.
- **Acción o E.** En `main.js`, `boarding` guarda un destino temporal si no hay ningún coche al alcance. Se elige el acceso libre más cercano en línea recta y se llega por el grafo peatonal. Acción, las flechas o abrir el mapa cancelan el acercamiento. `driving` apunta al vehículo activo. El marcador y los sellos son independientes.
- **Circulación.** `traffic` usa los polígonos que dibujan calles, plazas, adoquines de la Alameda y el cruce de San Juan con Atahona. `pavedArea` aplica la regla par-impar en cada capa y se admite la unión de las capas. Al añadir pavimentos accesibles en coche, incluye sus anillos en `traffic`. Las ampliaciones exclusivamente peatonales, como la franja este de la Plaza de la Cruz, se añaden con `openPavement` y se dibujan en el plano. Los ejes de OSM y sus anchuras aproximadas dejaban huecos al maniobrar. San Juan queda reservada al paseo en ambos sentidos mediante `lanes.reserve(sanJuanPedestrian, sanJuanLimit)`. La reserva toma los frentes de fachada y empieza en Z = −37,5, detrás de los aparcamientos del anillo de la Alameda. Abarca los dos tramos de San Juan y sus aceras. El indicador de conducción anticipa el límite según la velocidad y el sentido de marcha. La plataforma elevada, el mercado y los peldaños también son peatonales. La línea verde y el perfil son peatonales. Las demás restricciones de circulación y sentidos únicos no se importan automáticamente.
- **Aparcamiento.** `groundGrid` conserva la geometría fija. `refreshGrid` añade las huellas de los coches aparcados y vuelve a comprobar la conexión con la Alameda. `leaveCar` busca espacio libre y evita dejar inaccesibles destinos del directorio, sellos o la marca elegida. R devuelve coches y jugador al inicio y conserva los sellos. Recargar reinicia la partida.
- **Luz.** `headlights` en [luz.js](luz.js) orienta el haz delantero con el coche al atardecer y de noche. Las luces de freno y marcha atrás se controlan en el modelo.

## Relieve

El terreno procede del MDT02 del IGN, segunda cobertura, hoja 1069-II de 2020. La altitud aproximada del origen es 259,18 m. El juego conserva Y = 0 en ese punto y muestra también la altitud estimada. El sello del castillo está unos 71,2 m más alto. Las cotas corresponden a los puntos del juego.

El importador reutiliza la proyección local del Catastro. Suaviza el terreno con un filtro gaussiano de 1,5 m de desviación típica y lo remuestrea en el plano local. En las calles estima el perfil longitudinal a partir de sus ejes, atenúa la inclinación transversal y funde el resultado con el terreno circundante. Las escaleras, los bordillos, los pasos cubiertos y las entradas son aproximaciones que requieren contraste local.

La malla tiene 767 × 767 nodos, con 703 × 703 nodos interiores a 2 m entre X = −686 y 718 y Z = −1082 y 322, más 32 muestras de margen por lado con un paso de 8 m. El campo `cm` contiene las alturas relativas en centímetros, por filas de norte a sur, en enteros de 16 bits con signo y orden little-endian codificados en Base64. La resolución de almacenamiento es independiente de la precisión topográfica.

## Mantenimiento

En esta carpeta instala las dependencias con `npm install`. Antes de editar en equipo o con otro agente, consulta el protocolo de [AGENTS.md](../AGENTS.md). Para modificar el juego usa `main.js`, `castillo.js`, `fabricaCastillo.js`, `punto.js`, `santiago.js`, `fachadasSantiago.js`, `plazuelaSantiago.js`, `plantaSantiago.js`, `interiorSantiago.js`, `tallerSantiago.js`, `retablosSantiago.js`, `pinturaSantiago.js`, `ruta_pabellon.py`, `arco_pastora.py`, `pastora.js`, `belen.js`, `mayor.js`, `plazaMayor.js`, `patinete.js`, `musulmanes.js`, `preguntas.js`, `misiones.js`, `ciudadanos.js`, `preparar_preguntas.py`, `importar_tridonia.py`, `recados3d.js`, `coches.js`, `mercado.js`, `arrieros.js`, `atahona.js`, `sanjuan.js`, `monjas.js`, `descalzas.js`, `victoria.js`, `alameda.js`, `luz.js`, `callejero.js` y `page.html`. Ejecuta `npm test && npm run build` para verificar los recorridos y regenerar el HTML. Las pruebas sustituyen el renderizador, comprueban las cubiertas y los pasos y simulan la misión a cinco frecuencias de imagen. También prueban el buscador y el recorrido hasta los 128 destinos del directorio.

Para modificar la cartografía se necesita Python 3 con Shapely 2.1. Los extractos de calles, edificios y relieve se conservan en el proyecto. El GeoTIFF solo hace falta al repetir la importación del terreno.

1. `centro.json` contiene las vías de OpenStreetMap. Solo para renovarlo, exporta la zona (oeste −5.930500, sur 36.451500, este −5.919500, norte 36.460070) ampliada con la franja norte hasta el pabellón y ejecuta `python3 importar_osm.py /ruta/map.osm`. Revisa los identificadores y coordenadas de las correcciones manuales de `barrio.py`. En el corredor norte solo se importan las vías de `ROUTE_WAY_IDS` definidas en `ruta_pabellon.py`.
2. `edificios.json` contiene el recorte local del Catastro. Para renovarlo descarga [Medina Sidonia, código 11023](https://www.catastro.hacienda.gob.es/INSPIRE/Buildings/11/11023-MEDINA%20SIDONIA/A.ES.SDGC.BU.11023.zip) y ejecuta `python3 importar_catastro.py /ruta/A.ES.SDGC.BU.11023.zip`. Repite este paso si cambia el origen de la Alameda. El importador lee solo `buildingpart.gml`, descarta partes con cero plantas sobre rasante y agrupa las restantes por edificio y número de plantas. Transforma EPSG:25830 al plano local y recorta la zona con margen. Conserva los 648 identificadores anteriores (0 a 647) y asigna los nuevos a partir de 648; la ampliación actual hasta el pabellón añade 80 edificios (648 a 727).
3. Ejecuta `python3 barrio.py` para regenerar `barrio.json`. En `houses` cada registro contiene el anillo exterior, los índices de lados con fachada, las plantas, los anillos interiores y el identificador local. Los identificadores negativos corresponden a vías de OpenStreetMap. El polígono `paving` alimenta el pavimento, las colisiones y el mapa.
4. Si cambian el origen o los ejes o anchuras de las calles, regenera `relieve.json` después de `barrio.json`. Descarga la [hoja 1069-II del IGN](https://centrodedescargas.cnig.es/CentroDescargas/detalleArchivo?sec=11275646) y usa Python 3.11 o posterior con NumPy, SciPy, Pillow y Shapely 2.1. Ejecuta `python3 importar_relieve.py /ruta/MDT02-ETRS89-HU30-1069-2-COB2.tif`. El importador guarda el nombre y la suma SHA-256 del GeoTIFF. Conserva el original fuera del repositorio.
5. Regenera el pavimento con `python3 calzadas.py` según [Calzadas y aceras](#calzadas-y-aceras).
6. Ejecuta pruebas y compilación. Verifica también en el navegador los dos pasos cubiertos y las calles estrechas. Si los edificios o las vías cambian, contrasta de nuevo el extremo de Fermín Salvochea, las escaleras de Atahona y el frente del mercado en San Juan.

## Créditos

- Datos viarios y elementos urbanos © [colaboradores de OpenStreetMap](https://www.openstreetmap.org/copyright), bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
- Datos originales de edificios © Dirección General del Catastro, Ministerio de Hacienda, autora y titular. [Servicios INSPIRE](https://www.catastro.hacienda.gob.es/webinspire/), conjunto BU de Medina Sidonia, edición del catálogo de 21 de agosto de 2026. [Condiciones de uso](https://www.catastro.hacienda.gob.es/webinspire/documentos/Licencia.pdf). El juego incorpora una adaptación para la escena 3D. El ZIP original queda fuera del proyecto.
- Obra derivada de MDT02-cob2 2015-2021 [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/) [scne.es](https://www.scne.es/). Recorte, reproyección y adaptación de la [hoja 1069-II del IGN](https://centrodedescargas.cnig.es/CentroDescargas/detalleArchivo?sec=11275646).
- Referencia histórica en la [guía de La Janda](https://www.turismodelajanda.es/images/GUIAS/Guia_PASEATE.pdf). Three.js se incluye bajo licencia MIT en el HTML.
