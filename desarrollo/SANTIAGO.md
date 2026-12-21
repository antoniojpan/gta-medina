# Santiago el Mayor · Cuaderno de continuidad

## Plazuela y acerado · 21 de diciembre de 2026 · 0.39.0

Base publicada `d535641f`. Antonio precisa que el pavimento se mantiene horizontal y que los bancos delimitan el salto hacia la otra calle. En `FOTOS/santiago4.png`, con la vista dirigida a la iglesia, la calle baja queda a la izquierda. La vista de esquina de `santiago1.jpg` permite enlazar la acera con la subida al patio. El polígono OSM de la plazuela, por sí solo, cubría también las calzadas y producía cortes diagonales en el encuentro con el pavimento local; se conserva para la cartografía y deja de usarse como superficie de pavimento.

**Terminado en local.** `rasanteSantiago.js` fija la plataforma a −15,95 m entre u = −15,05 y u = 0, con rampa oeste del 20,7 % hasta el vértice de los contenedores, y delimita la calzada de los dos ramales y el cruce ante el patio. `calzadas.py` descuenta de la superficie genérica la iglesia (`santiagoRing`) y la plataforma (`footprint`), deja fuera el antiguo polígono de la plazuela y conserva las aceras de enfrente; `calzadas.json` queda regenerado. `plazuelaSantiago.js` construye la plataforma de losas partida en u = −15,05, el muro de contención norte con zócalo de piedra, enfoscado de cal y albardilla, el cierre de piedra del borde sur, el chaflán hacia la acera del patio y el paso de peatones. Dos bancos de forja se apoyan en el borde norte mirando a la plazuela y delimitan la caída a la calle baja; el tercero permanece al sureste. Los coches de `santiagoParking` se han recolocado en la calle sur (u = 3,70 y 20,50) para no invadir la plataforma reservada ni tapar los encuadres de referencia. El muro bloquea el cruce peatonal por el norte y la plataforma queda reservada a los coches; la rampa oeste y el chaflán sur mantienen el paso a pie hacia la reja.

| Vista 0.39.0 | X | Z | Giro | Inclinación | Campo | Tiempo |
|---|---:|---:|---:|---:|---:|---:|
| [Plazuela de Santiago](referencias/santiago-plazuela-0.39.0.jpg) | −209,83192 | −262,03124 | 2,23267 | −0,328 | 63 | 244 |
| [Torreón](referencias/santiago-torreon-0.39.0.jpg) | −221,40296 | −257,52013 | 1,86 | −0,115 | 63 | 224 |
| [Torreón oeste](referencias/santiago-torreon-oeste-0.39.0.jpg) | −217,814 | −255,982 | 2,2405 | −0,12 | 63 | 244 |
| [Muro sobre la calle baja](referencias/santiago-muro-0.39.0.jpg) | −208,357 | −270,842 | −0,7484 | −0,05 | 63 | 244 |
| [Esquina hacia la portada](referencias/santiago-esquina-0.39.0.jpg) | −207,88786 | −253,84756 | 2,172 | −0,294 | 63 | 176 |

**Comprobaciones.** Desde `desarrollo/` se ejecutó `npm test && npm run build && md5sum ../Medina.html ../index.html`. Los dos HTML son idénticos con MD5 `99d19f4d5e3158f4a17ba4ba09c42cc9`. Superadas las pruebas nuevas de plataforma nivelada, rampa oeste, muro, reserva de coches y paso a la acera, además de las 1.050 celdas comunicadas de Santiago, los 126 destinos, los 50.472 puntos de los 159 tramos, los diez coches y las 40 misiones. Las cinco vistas se inspeccionaron en Chrome sin interfaz con SwiftShader a distintos momentos del ciclo diurno. Queda pendiente contrastar con medidas el ancho real del muro y de los bancos, la posición de los contenedores y la prueba en un móvil físico.

## Rectificación del exterior · 21 de diciembre de 2026 · 0.38.0

Base publicada `f1af9020` (0.37.0). La indicación de Antonio y las cuatro imágenes sustituyen la interpretación de la entrada de la versión anterior. Los registros y fotos de 0.37.0 que siguen son históricos. Originales en FOTOS, de uso local, sin copiar al juego ni subirlos al repositorio.

- `santiago1.jpg` muestra la esquina suroeste, los cuatro huecos de poniente con pilastras, el murete a dos caras, las coníferas y la pendiente hacia la sacristía.
- `santiago2.jpeg` y `santiago3.jpg` muestran desde el sur la reja, el patio, el azulejo con dos faroles, las hojas claveteadas y el frontón partido junto al resalte de levante.
- `santiago4.png` muestra la aproximación por Torreón desde el oeste, con bancos, farola, árboles y contenedores en la plazuela. La entrada practicable queda al doblar la esquina, al sur.

El origen de la planta es el punto medio del muro oeste. La coordenada u crece hacia el altar, v hacia el sur. Conservar los ejes públicos de Torreón, Plazuela, Padre Rivas y Jesús. Mantener el patio libre para el peatón y comprobar tanto la ruta hacia la nave como el regreso a la plazuela. La escala del patio y las alturas se deducen de las fotos y del terreno del juego.

### Estado para reanudar

Versión 0.38.0 terminada en local. Si se interrumpe la entrega, comprobar el objeto Git de index.html en main y el crédito de [Pages](https://antoniojpan.github.io/gta-medina/). El objeto de ambos HTML es `3a1f7205b4e9527bd958193ef317dc6f726614aa`. Si ya coincide, evitar una segunda entrega. El índice local .git sigue siendo de solo lectura y puede mostrar cambios de versiones antiguas.

1. Abrir **M** y elegir **Plazuela de Santiago**. El muro occidental tiene cuatro ventanales altos y un postigo cerrado. Al girar a la derecha se ve la subida por el lado sur. Elegir **Iglesia de Santiago** para la vista de calle, **Patio de Santiago** para cruzar la reja o **Interior de Santiago** para seguir a la nave. La cámara apunta al altar cuando llega a la nave central.
2. En [plantaSantiago.js](plantaSantiago.js) el testero es u = 0. El paso sur está en u = 14,42 con un vano de 2,54 m, la tapia en v = 11,30 y la fachada en v = 8,15. La cota del templo y del patio pasa a −14,55 m. Conservar los dos cortes del terreno. La calle, en pendiente, queda fuera. La malla de coches reserva también el patio.
3. [fachadasSantiago.js](fachadasSantiago.js) contiene el cuerpo transversal, las cubiertas, el frente oeste, la portada, las losas y la vegetación del patio. [plazuelaSantiago.js](plazuelaSantiago.js) contiene el mobiliario y el paso de peatones. [santiago.js](santiago.js) integra ambos módulos con la torre y la sacristía. La secuencia de vehículos en main.js conserva los ocho índices originales y añade los dos coches de la tapia. La luneta trasera en coches.js sigue el ángulo de los montantes.
4. [interiorSantiago.js](interiorSantiago.js) gira cada hoja sobre su jamba al pasar de 6,4 a 2,8 m del umbral. El pavimento exterior se mantiene visible mientras estén abiertas. El crucifijo y la mesa que coincidían con el nuevo vano pasan al coro en [retablosSantiago.js](retablosSantiago.js). Esta ubicación es una interpretación pendiente de contraste. Al entrar se gira a la derecha para ver el altar.
5. [Comparativa deslizable](referencias/santiago-0.38.0.html) con cinco pares tomados desde los mismos puntos. Once vistas de la 0.38.0 con Three.js y Mesa/EGL. Las texturas de lienzo se aproximaron con Cairo. En la tabla las coordenadas son del juego, la inclinación es la interna, el campo es vertical en grados y el tiempo se expresa en segundos del ciclo de 600. Sin altura añadida.

| Vista | X | Z | Giro | Inclinación | Campo | Tiempo |
|---|---:|---:|---:|---:|---:|---:|
| [sur](referencias/santiago-sur-0.38.0.jpg) | -184,18742 | -254,81493 | -2,9314 | -0,209 | 63 | 201 |
| [plazuela](referencias/santiago-plazuela-0.38.0.jpg) | -209,83192 | -262,03124 | 2,23267 | -0,328 | 63 | 244 |
| [torreon](referencias/santiago-torreon-0.38.0.jpg) | -221,40296 | -257,52013 | 1,86 | -0,115 | 70 | 224 |
| [patio](referencias/santiago-patio-0.38.0.jpg) | -184,58812 | -261,85493 | -3,10459 | -0,135 | 63 | 186 |
| [salida](referencias/santiago-salida-0.38.0.jpg) | -184,7753 | -266,91147 | 0,037 | 0,094 | 63 | 178 |
| [sur-noche](referencias/santiago-sur-noche-0.38.0.jpg) | -184,18742 | -254,81493 | -2,9314 | -0,209 | 63 | 482 |
| [nave](referencias/santiago-nave-0.38.0.jpg) | -194,98449 | -271,83718 | 1,6078 | -0,175 | 63 | 222 |
| [coro](referencias/santiago-coro-0.38.0.jpg) | -185,09127 | -272,2034 | -1,5338 | -0,224 | 63 | 221 |
| [azulejo](referencias/santiago-azulejo-0.38.0.jpg) | -190,81396 | -262,08679 | 1,871 | -0,123 | 63 | 213 |
| [esquina](referencias/santiago-esquina-0.38.0.jpg) | -207,88786 | -253,84756 | 2,172 | -0,294 | 54 | 176 |
| [oblicua](referencias/santiago-oblicua-0.38.0.jpg) | -187,84823 | -255,58004 | 2,874 | -0,21 | 61 | 178 |

### Comprobaciones y límites

Desde desarrollo se ejecutó `npm test && npm run build && md5sum ../Medina.html ../index.html`. MD5 común `ffad368b9aa75e04213c5fcf3f3f15ad`. Se comprobaron 1.050 celdas comunicadas de la iglesia y el patio, el cierre oeste, el recorrido de ida y vuelta entre la plaza y la nave, la identificación de la capilla, el paso lateral junto a la reja, la apertura, las losas y los cinco peldaños. Superadas las pruebas de 126 destinos, 50.472 puntos de 159 tramos, diez coches y las 40 misiones. La campaña conserva objetivos y guardados.

Pendiente de contrastar con mediciones el fondo del patio, la altura de la nave, la ubicación exacta de las coníferas y la pared del coro. Probar también el recorrido en un móvil físico. Las cuatro imágenes representan ángulos y momentos distintos. La vegetación sigue la primera y el mobiliario urbano la cuarta. Los vehículos y los relieves son modelos del juego.

## Historial de la 0.37.0 · Disposición anterior

Las notas siguientes registran la entrega previa. La orientación, los accesos, las cotas y las posiciones del exterior que figuran aquí quedaron sustituidos en la 0.38.0.

20 de diciembre de 2026. Partida en la versión 0.36.0, publicada en 44c9b3f8069bd0e615fa82f69ec7aa8b968e3d7a. El índice local de Git está atrasado y es de solo lectura. Comprobar la rama main real antes de publicar y evitar incluir los cambios de entregas anteriores.

## Fuentes y alcance

- [Turismo de Medina Sidonia, Santiago el Mayor](https://turismomedinasidonia.es/arte-y-cultura/patrimonio-eclesiastico/santiago-el-mayor). Arquitectura, portada, artesonado, presbiterio y galería fotográfica.
- [Hermandad del Nazareno, parroquia](https://nazarenomedinasidonia.blogspot.com/p/parroquia-de-santiago-el-mayor.html). Capillas, naves, imágenes, retablos y mobiliario. Contrastar las atribuciones si se añaden textos de visita.
- [Guía de Cádiz, exterior](https://www.guiadecadiz.com/sites/default/files/cultura/La_Janda/Medina_Sidonia/IGLESIA_DE_SANTIAGO/iglesia-de-santiago-.jpg). Ver las otras referencias en README.md.
- Conservar el perímetro cartográfico. En santiago.js el eje u avanza desde la puerta al testero, v = d + 8.15 es positivo hacia la nave de la Epístola. Las cotas del terreno pasan de unos −16.5 m a −12.8 m. El suelo del templo requiere resolver esa diferencia sin variar las rasantes de las calles.

## Registro de trabajo

1. Base comprobada. Guardadas las vistas previas de la portada y del chaflán. La iglesia anterior era maciza y el anillo completo impedía entrar. El acceso original al mapa y las misiones existentes deben seguir funcionando.
2. En preparación, una visita a pie por la puerta, arquerías y carpintería mudéjares, capillas, retablo y actualización del exterior. Las medidas y la pintura de los cuadros serán una interpretación, sin incorporar fotos ajenas al juego.
3. Ya están en disco la planta y la integración del movimiento. El recorte de las superficies se hace al construir la escena y conserva las UV y cotas de los triángulos exteriores. La única entrada prevista atraviesa la portada. Las visitas se definen en plantaSantiago.js. Falta integrar y comprobar el interior.
4. Estructura y visita en interiorSantiago.js. Los batientes giran entre 8,65 m y 4,35 m de la puerta. La luz y la geometría de mobiliario se agrupan en tallerSantiago.js. Puntos de comparación en la [vista general](https://turismomedinasidonia.es/media/widgetkit/iglesiasantiago4-a3f9e13894dd9bbe42ab942c4016e822.jpg), el [presbiterio](https://turismomedinasidonia.es/media/widgetkit/iglesiasantiago2-c4705b4dcb29edf36b71581497d36c4f.jpg), el [camarín](https://turismomedinasidonia.es/media/widgetkit/IMG_1158-baf8ba4c13fb812bd7c427fc930181c6.jpg) y la [torre](https://turismomedinasidonia.es/media/widgetkit/DSC_0297-1c0bb841cb50d592ab6dc486f139e2a5.JPG) de la galería municipal. En curso los retablos y la revisión de la carpintería y el exterior.
5. Comprobación inicial del 20 de diciembre. Las imágenes de las tres naves, el presbiterio, el camarín y la puerta abierta se inspeccionaron con Three.js y Mesa/EGL. Los ensayos de navegación dieron 952 celdas comunicadas y 125 destinos. Corregidos el recorte de la acera, la cámara del púlpito y la unión de la sacristía con la bóveda. Se modelaron los herrajes, los relieves y el azulejo, los remates y molduras de las rejas, las tejas, las campanas y la veleta.
6. Reanudado el 21 de diciembre. La versión anterior sigue en main, sin entregas parciales. Último ajuste de iluminación, imaginería, visibilidad del terreno y validación de la entrega.
7. Completadas la pintura y la talla. Los retablos combinan molduras, policromía, fondos y pequeñas escenas originales. El trío del camarín sigue la disposición de la foto municipal. En las vistas generales se aprecian los dos pasillos de bancos, las lámparas y la escalera curva del púlpito. Las búsquedas «interior de Santiago» y «capilla sacramental» permiten descubrir la visita sin conocer los nombres exactos del directorio.

## Qué se puede recorrer en la 0.37.0

En **M** selecciona **Nave central de Santiago** y pulsa **Paseo automático**. La ruta llega desde la calle, sin teletransporte a otro escenario. Al acercarse se abren las dos hojas. La nave de la izquierda lleva al Nazareno y la de la derecha a la Inmaculada. El pasillo junto al púlpito desemboca en los cinco escalones del presbiterio. Se puede subir hasta la mesa del altar. Para salir se vuelve a la portada o se toca la iglesia en el plano. El campanario y la sacristía se contemplan desde la calle.

## Dónde retocar cada parte

| Archivo | Responsabilidad |
|---|---|
| [plantaSantiago.js](plantaSantiago.js) | Transformaciones, visitas, plano, nombres de lugar, damero a −16,095 m, pisada de escalones y corte del terreno. |
| [santiago.js](santiago.js) | Envolvente del edificio 554, molduras, portada, exteriores, capilla, cubierta y chaflán. Define también el corredor de acceso y la barrera de muros. |
| [interiorSantiago.js](interiorSantiago.js) | Hojas, altura de la nave, arcos por tramos, cubierta, bóvedas, escalera del púlpito, bancos, presbiterio y límites de paso. |
| [tallerSantiago.js](tallerSantiago.js) | Construcción de lotes de geometría, tonos por orientación, desgaste y mármol. Las piezas se calculan una sola vez. |
| [pinturaSantiago.js](pinturaSantiago.js) | Atlas de escenas y azulejo generados con Canvas. El juego abre sin conexión. |
| [retablosSantiago.js](retablosSantiago.js) | Retablo mayor, camarín y laterales, imágenes, cortinajes, mesa y ajuar, coro, pila y lámparas. |
| [main.js](main.js) y [callejero.js](callejero.js) | Relieve, pasos, reserva peatonal, activación por proximidad, capa de suelo exterior, mapa, encuadres y búsquedas. |

En la planta, el eje de entrada queda en v = 0. Los apoyos se separan a ambos lados hasta v = ±3,55. La primera grada está en u = 26,30. Cada peldaño mide 0,34 de huella y 0,19 de contrahuella. Se interpola la altura de la cámara mientras los pies se apoyan a la cota de cada huella. Los vehículos quedan fuera de todo el anillo. Cambiar las dimensiones exige comprobar conjuntamente las colisiones, el vano de los batientes, las alturas, el plano y las llegadas.

Al pasar de 9,2 m hacia la cabecera se desactiva para la cámara la capa 1 del terreno y los pavimentos exteriores. Solo se usa cuando las hojas ya están cerradas. Para comprobar intersecciones contra el suelo desde un Raycaster hay que incluir esa capa. En la vista de presbiterio, la prueba con Mesa pasó de unos 2,22 millones de triángulos antes del ajuste a 635.750 con el modelo terminado. No es una medición de fotogramas por segundo en el portátil.

## Vistas reproducibles

Primera persona, 16∶9. Giro e inclinación interna de cámara en radianes, campo visual vertical en grados, tiempo en segundos del ciclo de 600 s y altura adicional en metros. Las capturas son de la propia escena Three.js con Mesa/EGL. Las texturas de lienzo están aproximadas con Cairo. La vista de torre eleva la cámara para revisar las campanas. Las vistas de [portada](referencias/santiago-portada-0.36.0.jpg) y [Ortega](referencias/santiago-ortega-0.36.0.jpg) de la versión anterior tienen el mismo encuadre que las nuevas.

| Vista | X | Z | Giro | Inclinación | Campo | Tiempo | Altura extra |
|---|---:|---:|---:|---:|---:|---:|---:|
| [portada](referencias/santiago-portada-0.37.0.jpg) | -210,5 | -273,3 | 1,46 | -0,34 | 63 | 315 | 0 |
| [ortega](referencias/santiago-ortega-0.37.0.jpg) | -151,5 | -254,6 | -2,23 | -0,336 | 63 | 119 | 0 |
| [torre](referencias/santiago-torre-0.37.0.jpg) | -151,5 | -254,6 | -2,37 | -0,428 | 48 | 119 | 5 |
| [azulejo](referencias/santiago-azulejo-0.37.0.jpg) | -203,41935 | -276,67848 | 1,6078 | -0,275 | 63 | 222 | 0 |
| [entrada](referencias/santiago-entrada-0.37.0.jpg) | -204,43654 | -271,44727 | 1,6078 | -0,241 | 63 | 222 | 0 |
| [nave](referencias/santiago-nave-0.37.0.jpg) | -194,98449 | -271,83718 | 1,6078 | -0,175 | 63 | 222 | 0 |
| [presbiterio](referencias/santiago-presbiterio-0.37.0.jpg) | -184,39175 | -272,2293 | 1,6078 | -0,18 | 63 | 222 | 0 |
| [retablo](referencias/santiago-retablo-0.37.0.jpg) | -175,59777 | -272,55482 | 1,6078 | -0,32 | 63 | 222 | 0 |
| [nazareno](referencias/santiago-nazareno-0.37.0.jpg) | -172,65634 | -278,24753 | 1,6078 | -0,21 | 63 | 222 | 0 |
| [pulpito](referencias/santiago-pulpito-0.37.0.jpg) | -181,14397 | -272,34952 | 2,31363 | -0,187 | 63 | 222 | 0 |
| [coro](referencias/santiago-coro-0.37.0.jpg) | -185,39106 | -272,1923 | -1,5338 | -0,245 | 63 | 222 | 0 |
| [noche](referencias/santiago-noche-0.37.0.jpg) | -185,09127 | -272,2034 | 1,608 | -0,28 | 63 | 530 | 0 |
| [inmaculada](referencias/santiago-inmaculada-0.37.0.jpg) | -173,19582 | -267,13997 | 1,6078 | -0,216 | 63 | 222 | 0 |
| [artesonado](referencias/santiago-artesonado-0.37.0.jpg) | -191,98655 | -271,94816 | 1,6078 | -0,512 | 63 | 222 | 0 |
| [pila](referencias/santiago-pila-0.37.0.jpg) | -193,26631 | -276,78413 | -1,842 | 0,165 | 63 | 222 | 0 |
| [faroles](referencias/santiago-faroles-0.37.0.jpg) | -210,5 | -273,3 | 1,46 | -0,34 | 63 | 510 | 0 |

## Criterios para la siguiente sesión

- El esquema de naves, bóvedas, escalones, artesonado y repertorio se basa en los textos locales. Los encuadres permiten contrastar las columnas, la forja, los paños del retablo, las tres tallas y la cubierta y remate de la torre. La distribución de los quince lienzos en doce laterales y tres en el banco es una interpretación del recuento documental y de la foto frontal.
- Fotografiar hacia la puerta desde el altar y cada lateral en sentido inverso. Afinar número y separación de tramos, luces, bancos y anchos, situación de la pila y del coro, extremos de ambas naves, objetos y orden de las capillas. No hay un plano medido del interior. El azulejo, los lienzos y las figuras son versiones estilizadas. La apertura por proximidad es una decisión jugable.
- Probar entrada, giro de cámara, vuelta al pueblo y rendimiento en un móvil real. Si se hace visitable la sacristía, recortar antes la pared trasera y respetar las cotas de Ortega y la torre.
- Quedan intactas las 40 misiones y la [reserva de Tridonia](TRIDONIA.md#reserva-para-escenarios-nuevos). Las fichas 234, 266 y 323 ya se usan. Para un futuro encargo de interior, revisar las 19 candidatas de «Mayor, Santiago y devociones» y comprobar cada atribución. Hacer que el jugador descubra la pista antes de activar la visita y la pregunta.

## Cierre local · 21 de diciembre de 2026

Versión 0.37.0 terminada. Desde desarrollo se ejecutó `npm test && npm run build && md5sum ../Medina.html ../index.html`. Pasan 952 celdas conectadas en Santiago, los cuatro paseos interiores, los 125 destinos del directorio, 50.472 muestras de 159 tramos, los vehículos, el guardado y las 40 misiones. Los dos HTML tienen MD5 `fe809b07349fc054daab496de63ae9c3` y objeto Git `41549a64f7637632b480652f53ef1de610fbbed3`. Se guardaron dos vistas anteriores y dieciséis del resultado. Para comprobar si ya se entregó, cotejar el objeto de index.html de main y la versión de los créditos en [Pages](https://antoniojpan.github.io/gta-medina/). Si coinciden, no duplicar la entrega.
