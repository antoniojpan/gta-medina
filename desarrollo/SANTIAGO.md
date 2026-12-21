# Santiago el Mayor · Cuaderno de continuidad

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
