# Revisión completa de las preguntas (390)

**Fecha:** 24 de diciembre de 2026 · **Base revisada:** `desarrollo/preguntas.js` (390 preguntas jugables generadas por `preparar_preguntas.py`). El libro original `antiguo tridonia/TrivialMedina.xlsx` no se ha tocado.

> **Actualización 0.61.0 (25 de diciembre de 2026).** Las propuestas de este informe que consistían en **incrustar las opciones en el enunciado** se han revertido: los 180 enunciados que mostraban opciones se han reescrito sin alternativas para que el jugador no pueda limitarse a probarlas. Se conservan las respuestas canónicas, variantes, pistas y `descartes`; las preguntas 214 y 326 ya no responden «Ambas son correctas», sino que piden las dos cosas. El texto vigente de cada pregunta está en `preguntas.js`; este documento queda como registro de la revisión de 0.58.0–0.59.0.

**Estado de implantación (versión 0.59.0).** Revisión de preguntas completada: se han implantado todas las correcciones de este informe. La **0.58.0** cerró los 16 bloqueantes, el nivel 1, la mayoría de dificultad 1, la regla de conectores iniciales y las pistas sin recuentos engañosos. La **0.59.0** completa el resto: las respuestas largas de dificultad 2–4 (con opciones originales incrustadas), fechas/siglos/abreviaturas, enunciados incompletos, erratas, preguntas con imagen sin contexto, ambigüedades 325/351, opciones incorrectas que se colaban por la tolerancia a errores (lista `descartes` y rechazo estricto) y preguntas con opciones donde la correcta no coincidía con la canónica. Todas las preguntas tienen enunciado completo, canónica aceptada, opciones incorrectas rechazadas y pistas coherentes. **Único punto que queda fuera de la revisión de preguntas:** la asignación geográfica automática de lugares (`asido`/fallbacks, apartado 7.4), que se revisará al definir las zonas de los niveles 2–9; no afecta al texto ni a la respuesta de las preguntas.

## Metodología

- Se cargaron las 390 preguntas de la base del juego y se compararon con las opciones originales extraídas del Excel (`id` = fila original).
- Se probó el validador real `comprobarRespuesta()` con la respuesta canónica, con las respuestas aceptadas, con variantes naturales (quitar artículo/preposición inicial, cambiar tildes, siglos, abreviaturas, fechas) y con las opciones correctas originales.
- Se revisaron las pistas (`pista` y `pista2`) contra la respuesta canónica y contra las respuestas realmente aceptadas.
- Se agrupan los problemas por tipo. Una misma pregunta puede aparecer en más de un apartado si tiene varios problemas.

## Resumen

- **390** preguntas revisadas.
- **16 bloqueantes** que impiden responder o inducen a error grave: `48, 56, 73, 92, 93, 101, 106, 136, 146, 148, 183, 214, 225, 272, 326, 381`.
- **107 preguntas** tienen una respuesta larga exacta (4+ palabras, sin lista de palabras clave y sin opciones incrustadas), además de las 16 bloqueantes: es el mismo patrón de la 321. De ellas **20 son de dificultad 1**.
- **26 preguntas** rechazan la respuesta natural al quitar la preposición o el artículo inicial (`En la Plaza de España` → `Plaza de España`, etc.).
- **23 enunciados incompletos** (además de los incluidos en el grupo de respuestas largas) empiezan en minúscula, terminan en «...» o en preposición.
- **42 preguntas** usan fechas, siglos, abreviaturas o formatos numéricos que conviene normalizar (`Sta. Mª`, `S.XVI`, `d.C`, `1.967`, `1/1/0800`, ISO `2019-01-24 00:00:00`…).
- **20 preguntas** provienen de filas con imagen original; varias contienen deícticos («esta foto», «esta estatua», «¿Dónde estamos?») y la fotografía no se muestra en el juego.
- **44 pistas** tienen un recuento de palabras/letras que no coincide con la respuesta canónica (la mayoría por abreviaturas, puntos o tildes; dos son contradictorias: 225 y 183).
- **24 preguntas** están asignadas al lugar `El castillo` por la palabra «asidonense» (el patrón `asido` de `preparar_preguntas.py`); son lugares sospechosos de estar mal asignados.
- **Ambigüedad detectada:** 325 y 351 tienen enunciados casi idénticos («Medina Sidonia es conocida por…») y respuestas incompatibles (`Alfajores` frente a `Su gastronomía`).
- **Caso analizado en detalle:** la **320** (nivel 1) rechaza «Plaza de España» y exige «En la Plaza de España» con pistas de 5 palabras/17 letras; ver el análisis completo en el apartado 2.1.

## 1. Bloqueantes y errores graves

| ID | Dif. | Pregunta actual | Respuesta actual | Problema | Propuesta concreta |
|---:|---:|---|---|---|---|
| 48 | 4 | La Virgen Ntra. Sra. De la Paz fue elegida patrona de la Ciudad en | 1/1/0800 | Fecha de Excel con formato `d/m/aaaa`; el enunciado pide el año y la pista pide 8 letras. | Preguntar «¿En qué año fue elegida la Virgen de la Paz patrona de la ciudad?»; opciones 648 / **800** / 874; respuesta canónica «800» y aceptar «año 800». |
| 56 | 4 | Pérez Vedelin fue arcipreste de de las iglesias de Medina Sidonia | En el siglo XX | Enunciado con «de de»; la respuesta exige el artículo y la pista pide 4 palabras. | Corregir a «Pérez Vedelin fue arcipreste de las iglesias de Medina Sidonia»; opciones siglo XVIII / XIX / **XX**; aceptar «siglo XX», «XX» y «En el siglo XX». |
| 73 | 4 | ¿Qué ponía en la inscripción de la ermita de Medina Sidonia? | Lepero re vonit sed sacru | Texto latino dudoso (probable errata de transcripción) y frase de 5 palabras; las opciones originales son tres frases latinas. | Confirmar la inscripción con la fuente; si se mantiene, incrustar las opciones originales y aceptar la frase correcta o una palabra clave distintiva («Lepero»). |
| 92 | 4 | ¿Qué órdenes militares acogió Medina Sidonia durante la época cristiana? | Orden de Santiago y Sta Mª | La respuesta canónica contiene `Sta Mª` y es rechazada por sus propias respuestas aceptadas, que exigen `santa maria`; la pista pide 6 palabras y 21 letras. | Canónica «Orden de Santiago y Santa María»; aceptar «Orden de Santiago y Sta Mª», «Santiago y Santa María», «Sta Mª»; actualizar pistas sin recuento exacto. |
| 93 | 4 | ¿Qué estatuas se encuentran en la portada principal de la Iglesia Mayor? | San Pedro,San Pablo y Sta Mª | Misma incoherencia que la 92: la canónica con `Sta Mª` no pasa el validador. | Aceptar las tres partes con «Sta Mª»/«Santa María» y corregir el texto «San Pedro, San Pablo y Sta Mª». |
| 101 | 4 | ¿En qué año entraron los franceses en Medina? | 2/5/1810 | La respuesta es una fecha de Excel; la pregunta pide el año y la pista exige 8 letras. | Respuesta canónica «1810»; aceptar «1810» y «año 1810». Si se quiere la fecha completa, confirmar día y mes con la fuente. |
| 106 | 4 | ¿Qué es el torreón de Doña Blanca? | Es una torre albartana | «albartana» es errata por «albarrana»; además exige 4 palabras exactas. | Corregir a «albarrana»; opciones «Es una torre albarrana» / «Es un convento» / «Es una escuela»; canónica «Una torre albarrana» y aceptar «torre albarrana», «albarrana». |
| 136 | 4 | ¿Cuándo se derrumbó la cúpula de la iglesia de San Agustín? | 2013-08-05 00:00:00 | Fecha ISO con hora; imposible de escribir para el jugador (la pista pide 18 letras). | Preguntar «¿Cuándo se derrumbó la cúpula de la iglesia de San Agustín?»; canónica «5 de agosto de 2013»; aceptar «5 de agosto de 2013», «5 de agosto», «agosto de 2013». |
| 146 | 4 | ¿En qué año nació el abuelo de Octavio Paz? | 9/29/1864 | Fecha de Excel en formato americano; la pregunta pide el año (9 letras en la pista). | Respuesta canónica «1864»; aceptar «1864» y «año 1864». |
| 148 | 4 | ¿Cuándo murió José Lozano Candón? | 7/23/1909 | Fecha de Excel en formato americano. | Canónica «23 de julio de 1909»; aceptar «23 de julio de 1909», «julio de 1909» y «1909». |
| 183 | 4 | ¿Dónde está hoy el edificio de la Cabeza del Toro (hotel Medina Sidonia), ¿qué había: escuelas y viviendas, una iglesia y hospital o un mercado de abastos? | había escuelas y viviendas | La canónica es rechazada por las respuestas aceptadas («Escuelas y viviendas»); las pistas piden 4 palabras empezando por H. | Fijar canónica «Escuelas y viviendas» y aceptar «escuelas y viviendas», «había escuelas y viviendas», «unas escuelas y viviendas»; regenerar pistas y corregir el doble `¿`. |
| 214 | 3 | ¿Qué ocupaba el lugar donde actualmente se encuentra el colegio "Nuestra Señora de la Paz" en el siglo XIV? | Ambas son correctas | La respuesta remite a opciones que no se muestran. | Incrustar opciones: «Una ermita», «Un hospital» o «ambas son correctas»; aceptar «Ambas son correctas», «Ambas», «Las dos». |
| 225 | 3 | ¿En el solar del actual hotel Medina Sidonia (Cabeza del Toro), ¿qué había antes: una iglesia y hospital, la antigua plaza de abastos o la carnicería vieja? | estaba la carnicería vieja | La canónica es rechazada por las respuestas aceptadas; las pistas dicen «empieza por E y 4 palabras» pero solo se aceptan «La carnicería vieja» / «Carnicería vieja». | Canónica «La carnicería vieja»; aceptar «La carnicería vieja», «Carnicería vieja», «estaba la carnicería vieja»; actualizar pistas y el doble `¿`. |
| 272 | 2 | ¿El mercado semanal otorgado por Alfonso X en 1268 se celebraba: ¿en la Plaza de la Iglesia Mayor, junto a la Puerta del Sol o en la calle Paseo del Mercado? | En la Plaza de la Iglesia Mayor | Doble signo de interrogación; la respuesta natural sin «En la» se rechaza y la pista pide 7 palabras. | Corregir a «El mercado semanal otorgado por Alfonso X en 1268 se celebraba: ¿en la Plaza de la Iglesia Mayor, junto a la Puerta del Sol o en la calle Paseo del Mercado?»; aceptar «Plaza de la Iglesia Mayor» y «En la Plaza de la Iglesia Mayor». |
| 326 | 1 | ¿Dónde se quema la Bruja Piti? | Ambas son correctas | La respuesta remite a opciones que no se muestran. | Incrustar opciones: «En la alameda», «En la Plaza de España» o «ambas son correctas»; aceptar «Ambas son correctas», «En ambas», «Ambas». |
| 381 | 1 | ¿Cuál es el dia de la patrona de Medina Sidonia? | 2019-01-24 00:00:00 | Fecha ISO con hora; «dia» sin tilde; la pista pide 18 letras. | Preguntar «¿Qué día se celebra la patrona de Medina Sidonia?»; canónica «24 de enero»; aceptar «24 de enero», «24 enero», «24 de enero de 2019». |

## 2. Mismo patrón que la 321: respuesta larga exacta sin opciones incrustadas

Son preguntas cuya respuesta canónica tiene 4 o más palabras, no usan lista de palabras clave y el enunciado no muestra las opciones originales. El arreglo estándar propuesto es el que se aplicó a la 321: **incrustar las tres opciones originales en el enunciado**, fijar una respuesta canónica clara y aceptar la opción correcta (y variantes naturales sin conector/artículo). En las explicativas conviene añadir además una respuesta corta por palabra clave (como «álamos» en la 321).

### 2.1. Dificultad 1 (prioridad para próximos niveles)

| ID | Pregunta | Respuesta actual | Opciones originales (correcta en negrita) | Propuesta |
|---:|---|---|---|---|
| 299 | ¿Cómo se llama la ermita que está situada a las afueras de Medina Sidonia? | Ermita de los Santos Mártires | **Ermita de los Santos Mártires** · Ermita de San Cristóbal · Ermita Santa Ana | Incrustar las opciones originales y aceptar la opción correcta. |
| 307 | ¿En qué iglesia encontramos esta estatua? | En la Iglesia Mayor | En la iglesia Victoria · **En la Iglesia Mayor** · En la Iglesia Drake | Incrustar las opciones originales y aceptar la opción correcta y la variante natural «Iglesia Mayor». |
| 318 | ¿Junto a qué iglesia se encuentra el instituto I.E.S San Juan de Dios? | San Juan de Dios | **San Juan de Dios** · Santiago · Iglesia Mayor | Incrustar las opciones originales y aceptar la opción correcta. |
| 320 | ¿Dónde se encuentra el ayuntamiento de Medina Sidonia? | En la Plaza de España | En la calle San Juan · **En la Plaza de España** · Ambas son incorrectas | Ver análisis detallado abajo: aceptar «Plaza de España» y variantes con `[['plaza','españa']]`; evitar pistas con recuento de palabras/letras. |
| 327 | ¿Dónde se encuentra la Biblioteca Pública Municipal? | En el Parque "El Caminillo" | **En el Parque "El Caminillo"** · En la Alameda · En la calle San Juan | Incrustar las opciones originales y aceptar la opción correcta y la variante natural «Parque "El Caminillo"». |
| 333 | ¿Qué colegio tiene el sobrenombre de "Las Monjas"? | Colegio Nuestra Señora de la Paz | Colegio Nuestra Señora del Rosario · Colegio Nuestra Señora del Pilar · **Colegio Nuestra Señora de la Paz** | Incrustar las opciones originales y aceptar la opción correcta. |
| 337 | ¿El número de muertes por la epidemia conocida como "La Peste" fue escaso en Medina Sidonia. ¿A quién o quiénes dieron las gracias los asidonenses? | A la Virgen de la Paz | Al Duque de Medina Sidonia · A los centros de salud · **A la Virgen de la Paz** | Incrustar las opciones originales y aceptar la opción correcta y la variante natural «Virgen de la Paz». |
| 340 | ¿Qué reina consorte de Castilla estuvo encerrada en una torre de Medina por orden de su esposo el rey Pedro I? | Doña Blanca de Borbón | Doña Urraca · **Doña Blanca de Borbón** · Juana la Loca | Incrustar las opciones originales y aceptar la opción correcta. |
| 341 | ¿Cuál de los arcos de la muralla es el más antiguo? | Arco de la Pastora | Puerta del Sol · Arco de Belén · **Arco de la Pastora** | Incrustar las opciones originales y aceptar la opción correcta. |
| 344 | ¿Qué barrio de Medina fue desalojado por movimientos de tierra? | Barrio de Santa Catalina | Barrio de Santiago · Barrio de San Juan de Dios · **Barrio de Santa Catalina** | Incrustar las opciones originales y aceptar la opción correcta. |
| 345 | ¿Cuál es el término municipal más grande de la provincia de Cádiz? | Jerez de la Frontera | **Jerez de la Frontera** · Arcos de la Frontera · Medina Sidonia | Incrustar las opciones originales y aceptar la opción correcta. |
| 346 | ¿Con qué sobrenombre es conocida la ciudad de Medina Sidonia? | Balcón de la Bahía | Cuna del Retinto · **Balcón de la Bahía** · Casa del Retinto | Incrustar las opciones originales y aceptar la opción correcta. |
| 350 | ¿Cómo se llama el cerro situado detrás del Ambulatorio? | Cerro de las Madres | Cerro el Castillo · **Cerro de las Madres** · Cerro del Toro | Incrustar las opciones originales y aceptar la opción correcta. |
| 359 | ¿Dónde se refleja el máximo exponente de la arquitectura religiosa? | Iglesia Sta Mª la Mayor la Coronada | En el ayuntamiento · En las caballerizas · **Iglesia Sta Mª la Mayor la Coronada** | Incrustar las opciones originales y aceptar la opción correcta. |
| 360 | ¿Hacia qué imagen había gran devoción en Medina Sidonia? | Virgen de la Salud | **Virgen de la Salud** · Virgen de la Paz · Nazareno | Incrustar las opciones originales y aceptar la opción correcta. |
| 366 | ¿Por qué la Puerta del Sol recibe este nombre? | porque está orientado hacia el este | porque da el sol de lleno · **porque está orientado hacia el este** · porque hay un sol dibujado en la cornisa | Incrustar las opciones originales y aceptar la opción correcta. |
| 368 | ¿Qué salió a la luz tras las obras en el Arco de la Pastora en 1990? | alcantarillado del siglo XVII | acueducto del siglo XVII · piedras preciosas del siglo XVII · **alcantarillado del siglo XVII** | Incrustar las opciones originales y aceptar la opción correcta. |
| 370 | ¿Dónde se situaba el antiguo Arco de Belén de Medina Sidonia? | en la casa contigua a éste | **en la casa contigua a éste** · cerca de la iglesia · en San Juan de Dios | Incrustar las opciones originales y aceptar la opción correcta y la variante natural «casa contigua a éste». |
| 382 | ¿Dónde estamos? | En las cloacas de Medina | En la alameda · En el patio del San Juan · **En las cloacas de Medina** | Incrustar las opciones originales y aceptar la opción correcta y la variante natural «cloacas de Medina». |
| 390 | ¿Cómo se llama la plaza situada detrás del Ayuntamiento? | Plaza de la Libertad | **Plaza de la Libertad** · Plaza de España · Plaza del Cristo | Incrustar las opciones originales y aceptar la opción correcta. |

#### Caso concreto analizado en partida: pregunta 320 (nivel 1)

**Experiencia de juego observada.** En el nivel 1, Paco (La Alameda) pregunta «¿Dónde se encuentra el ayuntamiento de Medina Sidonia?». José da la pista: «Descarta “En la calle San Juan” y “Ambas son incorrectas”. La respuesta empieza por “E” y tiene 5 palabras.». La segunda pista añade que empieza por E y tiene 17 letras.

**Diagnóstico.**

- La única respuesta aceptada es `En la Plaza de España` (`respuestas: ["En la Plaza de España"]`). El dato que el jugador quiere escribir, `Plaza de España`, se rechaza; también se rechazan `La Plaza de España`, `Plaza España` y `En la Plaza de España de Medina Sidonia`.
- Probado con el validador real: aceptan `En la Plaza de España`, `En la plaza de España` y `En plaza de España` (por la tolerancia a errores); rechazan `Plaza de España`, `La Plaza de España`, `Plaza España` y `Plaza de España, Medina Sidonia`.
- La pista menciona «Ambas son incorrectas», una opción original que no se muestra en el enunciado y que no tiene sentido para quien juega.
- Las pistas exigen **5 palabras y 17 letras**, lo que obliga a escribir la preposición y el artículo (`En la…`) aunque la respuesta informativa sea el nombre de la plaza. Es el mismo patrón que la 321: respuesta canónica larga, pistas basadas en el recuento y variantes naturales fuera.

**Propuesta de cambio.**

- Enunciado con opciones: «¿Dónde se encuentra el ayuntamiento de Medina Sidonia: en la calle San Juan, en la Plaza de España o en ninguna de las dos?».
- Respuesta canónica corta: `Plaza de España` (o mantener `En la Plaza de España` si se prefiere, pero aceptando las variantes).
- Validación con palabras clave: `respuestas: [["plaza", "españa"]]` —acepta `Plaza de España`, `La Plaza de España`, `En la Plaza de España`, `Plaza España`, `En la plaza de España`, etc., y rechaza `En la calle San Juan` y `Ambas son incorrectas`—. Como alternativa explícita: `["Plaza de España", "La Plaza de España", "En la Plaza de España", "Plaza España", "En plaza de España"]`.
- Pistas sin recuentos: pista 1: «Está en la plaza principal, junto al Ayuntamiento. Descarta la calle San Juan y las respuestas que dicen que ninguna es correcta.»; pista 2: «El nombre de la plaza empieza por “P” y termina por “España”.».
- Se mantienen el lugar `Ayuntamiento`, coordenadas `(18,46)`, dificultad 1, Paco como pregunton y José como pista.
- Añadir a `testtail` las variantes aceptadas y las rechazadas cuando se implante.

### 2.2. Dificultad 2–4

| ID | Dif. | Pregunta | Respuesta actual | Opciones originales (correcta en negrita) | Propuesta |
|---:|---:|---|---|---|---|
| 243 | 2 | ¿Junto a qué famoso puente se encuentra el puente de los 'tres ojos'? | Puente de la Hoya | Puente de la verdad · Puente de tirano · **Puente de la Hoya** | Incrustar opciones originales y aceptar la opción correcta. |
| 252 | 2 | La Calle Hoces pertenece al | Barrio de Santa María | Barrio de Santiago · **Barrio de Santa María** · En ningún barrio, no existe | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado. |
| 255 | 2 | El Palacio del Duque de Medina Sidonia estaba junto a | la Puerta del Sol | la calle Alcázar · **la Puerta del Sol** · al Llanete de Herederos | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado. |
| 256 | 2 | El Colegio Nuestra Señora de la Paz lo promueve | Josefa Pardo de Figueroa | los religiosos de San Agustín · el Duque de Medina Sidonia · **Josefa Pardo de Figueroa** | Incrustar opciones originales y aceptar la opción correcta. |
| 257 | 2 | La calle Muro debe su nombre | a la muralla medieval paralela | **a la muralla medieval paralela** · a los muros de la antigua iglesia · al muro de la cárcel que había allí | Incrustar opciones originales y aceptar la opción correcta y la variante sin conector «muralla medieval paralela». |
| 258 | 2 | El Duque de Medina Sidonia es también | Marqués de Villafranca del Bierzo | Señor de Moguer · **Marqués de Villafranca del Bierzo** · Conde de Villalba | Incrustar opciones originales y aceptar la opción correcta. |
| 259 | 2 | ¿Don Diego de Iparraguirre costeó con su dinero? | el convento de Jesús, María y José | el convento de San Cristóbal · **el convento de Jesús, María y José** · el hospital del Amor de Dios | Incrustar opciones originales y aceptar la opción correcta. |
| 264 | 2 | En la portada principal de la Iglesia Mayor hay estatuas de San Pedro y de San Pablo | talladas en mármol de carrara | talladas en granito · **talladas en mármol de carrara** · talladas en alabastro | Incrustar opciones originales y aceptar la opción correcta. |
| 265 | 2 | ¿La Casa del Pueblo o sede de la Agrupación Local Socialista estaba? | en la ermita de Santa Catalina | **en la ermita de Santa Catalina** · en las caballerizas del Duque · en las antiguas oficinas de telégrafos | Incrustar opciones originales y aceptar la opción correcta y la variante sin conector «ermita de Santa Catalina». |
| 269 | 2 | El Primer Duque de Medina Sidonia se llamaba | Juan Alonso Pérez de Guzmán | Gaspar Pérez de Guzmán · Alonso Pérez de Guzmán · **Juan Alonso Pérez de Guzmán** | Incrustar opciones originales y aceptar la opción correcta. |
| 271 | 2 | La traída del agua corriente a la ciudad se produjo | en el año 1.967 | en el año 1.943 · en el año 1.955 · **en el año 1.967** | Incrustar opciones originales y aceptar la opción correcta y la variante sin conector «año 1.967». |
| 274 | 2 | ¿Qué ilustre asidonense llegó en 1817 a Capitán general de la Armada? | Juan María Villavicencio de la Serna | **Juan María Villavicencio de la Serna** · Manuel Montes de Oca · Diego Butrón y Cortés | Incrustar opciones originales y aceptar la opción correcta. |
| 282 | 2 | ¿Qué célebre rey medieval trajo la importante virgen de alabastro sita en la Iglesia Mayor? | Alfonso X "El Sabio" | **Alfonso X "El Sabio"** · Fernando III "El Santo" · Felipe VI "El Revolucionario" | Incrustar opciones originales y aceptar la opción correcta. |
| 283 | 2 | ¿De qué época datan los primeros asentamientos en el municipio? | Edad del Bronce Final | Paleolitico · Época Romana · **Edad del Bronce Final** | Incrustar opciones originales y aceptar la opción correcta. |
| 289 | 2 | ¿Qué se ha encontrado en la calzada romana de Medina Sidonia? | Un par de tableros de juegos | **Un par de tableros de juegos** · Dientes de hoz · Oro | Incrustar opciones originales y aceptar la opción correcta. |
| 293 | 2 | ¿Dónde se situaba el foro de la ciudad de Medina Sidonia en época romana? | Plaza de la Muela | **Plaza de la Muela** · Caminillo · Ermita Stos. Pórticos | Incrustar opciones originales y aceptar la opción correcta. |
| 298 | 2 | ¿Por qué la calle cuesta de Maripérez se denomina así? | Maripérez fue un bienhechor seglar del siglo XVII | Maripérez fue la fundadora del convento Jesús, María y José · **Maripérez fue un bienhechor seglar del siglo XVII** · Maripérez fue un alcalde durante la II República | Incrustar opciones originales y aceptar la opción correcta. |
| 203 | 3 | Doctor Thebussem era el seudónimo de... | Mariano Pardo de Figueroa | Jesús Rivas de Figueroa · Pedro Pardo Bazán · **Mariano Pardo de Figueroa** | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado. |
| 204 | 3 | ¿Qué otro nombre recibió el "Arco de la Pastora"? | Puerta de la Salada | Arco de las Pasiones · **Puerta de la Salada** · Puerta de la Cultura | Incrustar opciones originales y aceptar la opción correcta. |
| 206 | 3 | ¿Qué asidonense fue miembro de la Real Academia de la Historia y la Lengua? | Mariano Pardo de Figueroa | Pascual Cervera · Guzmán el Bueno · **Mariano Pardo de Figueroa** | Incrustar opciones originales y aceptar la opción correcta. |
| 208 | 3 | ¿Qué nombres ha recibido la Plaza de España? | Plaza de la República | **Plaza de la República** · Plaza de Pentecostés · Plaza del Duque | Incrustar opciones originales y aceptar la opción correcta. |
| 213 | 3 | ¿Quién fue el primer duque de Medina Sidonia? | Don Juan de Guzmán III | Fernando III · **Don Juan de Guzmán III** · Alfonso X | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 216 | 3 | ¿Qué nos muestra la Gacetilla Notarial? | La vida en Medina Sidonia a finales del siglo XIX | La historia de Medina Sidonia · **La vida en Medina Sidonia a finales del siglo XIX** · La vida de la Gacetilla, un personaje muy importante en Medina Sidonia a finales del siglo XIX | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 219 | 3 | ¿Dónde nació Josefina, madre de Octavio Paz? | No se sabe dónde nació | En Medina Sidonia · En Tijuana · **No se sabe dónde nació** | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 221 | 3 | La calle Siñigo se llama así por | el vicario Francisco de Paula Siñigo | un destacado soldado asidonense · **el vicario Francisco de Paula Siñigo** · un alcaide y corregidor de la ciudad | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 222 | 3 | La calle San Antonio pertenece al | Barrio de Santa María | Barrio de Santiago · **Barrio de Santa María** · Barrio de San Juan de Dios | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado. |
| 223 | 3 | El Llanete de Herederos se llama así en recuerdo de | dos caballeros muertos en batalla | los herederos del Vicario Martinez · los herederos de la Cabeza del Toro · **dos caballeros muertos en batalla** | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 224 | 3 | ¿La Casa de los Niños Expósitos estaba en? | la Plaza de la Iglesia Mayor | la Calle Desconsuelo · la Calle Misericordia · **la Plaza de la Iglesia Mayor** | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 226 | 3 | La Calle Cervantes se llama así por | un destacado soldado asidonense | **un destacado soldado asidonense** · el vicario Francisco Cervantes · el autor de El Quijote | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado. |
| 230 | 3 | ¿Quién era Simi Cohen? | una mujer que se hizo monja en Medina | **una mujer que se hizo monja en Medina** · una mujer que se hizo monja en Gibraltar · una mujer que fue maestra en Medina | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 237 | 3 | ¿Dónde se encuentra este águila? | En la iglesia Mayor | **En la iglesia Mayor** · En el Ayuntamiento · En la iglesia San Juan | Incrustar opciones originales y aceptar la opción correcta y la variante sin conector «iglesia Mayor». |
| 238 | 3 | ¿Qué iglesia es esta? | La iglesia de Santiago | La iglesia Mayor · **La iglesia de Santiago** · La Iglesia Victoria | Incrustar opciones originales y aceptar la opción correcta. |
| 9 | 4 | ¿Dónde establecieron posteriormente la casa-hospital (antiguo San Juan de Dios)? | actual Iglesia de la Victoria | actual mercadona · **actual Iglesia de la Victoria** · actual cementerio | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 13 | 4 | La calle Cilla, antes de la Cilla, debe su nombre | A un almacén de granos | A Sor María de la Cilla · **A un almacén de granos** · A una piedra o roca grande | Incrustar opciones originales y aceptar la opción correcta y la variante sin conector «un almacén de granos»; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 22 | 4 | ¿Hay en Medina algún palacio ducal? | No, porque fue destruido | Sí, pero se transformó en ayuntamiento · **No, porque fue destruido** · No, sólo unas caballerizas | Incrustar opciones originales y aceptar la opción correcta. |
| 23 | 4 | ¿Qué otro nombre tuvo en el pasado la Alameda? | Plaza de la Muela | Plaza de Andalucía · Plaza del Duque · **Plaza de la Muela** | Incrustar opciones originales y aceptar la opción correcta. |
| 31 | 4 | ¿Dónde se situaba la antigua plaza de toros de la localidad? | Junto al centro de salud | En la alameda · **Junto al centro de salud** · En el prado de la feria | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 32 | 4 | ¿Qué ruta es destacada por las iglesias.los conventos,el Conjunto Arqueológico Romano y la Calzada Romana? | Ruta de los Monumentos | Ruta de los Patios · Ruta de las Exposiciones · **Ruta de los Monumentos** | Incrustar opciones originales y aceptar la opción correcta. |
| 36 | 4 | ¿Cuál es el ducado hereditario vigente más antiguo del Reino de España? | Ducado de Medina Sidonia | **Ducado de Medina Sidonia** · Ducado de Arjona · Ducado de Alba | Incrustar opciones originales y aceptar la opción correcta. |
| 37 | 4 | ¿Qué monumento es el que alberga más estilos artísticos? | Iglesia Sta. Mª la Mayor | Ermita Stos. Mártires · **Iglesia Sta. Mª la Mayor** · Ayuntamiento | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 42 | 4 | ¿Dónde estaba la antigua puerta de la Carnicería Vieja? | en el Llanete de Herederos | detrás de la Iglesia Mayor · en la calle San Agustín · **en el Llanete de Herederos** | Incrustar opciones originales y aceptar la opción correcta y la variante sin conector «Llanete de Herederos»; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 44 | 4 | La ciudad de Medina Sidonia tiene un desnivel sobre las llanuras cercanas | de poco más de doscientos metros | de poco más de cien metros · **de poco más de doscientos metros** · de poco más de trescientos metros | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 46 | 4 | La antigua calle de la Cárcel es hoy | La calle Vicario Martínez | **La calle Vicario Martínez** · La calle San Isidro · La calle Porvenir | Incrustar opciones originales y aceptar la opción correcta. |
| 49 | 4 | La mayor elevación de Medina Sidonia sobre el nivel del mar | es de 633 metros | es de 266 metros · es de 339 metros · **es de 633 metros** | Incrustar opciones originales y aceptar la opción correcta. |
| 50 | 4 | La Calle Bohórquez se llama así por D. Francisco Bohórquez | Alcalde de Medina Sidonia | Ganadero de Medina Sidonia · Sacerdote de la Iglesia Mayor · **Alcalde de Medina Sidonia** | Incrustar opciones originales y aceptar la opción correcta. |
| 52 | 4 | La calle Postiguillo debe su nombre | a una puerta abierta en la muralla | a Don Luis Pérez de Postiguillo · a la casa de los Postiguillos · **a una puerta abierta en la muralla** | Incrustar opciones originales y aceptar la opción correcta y la variante sin conector «una puerta abierta en la muralla»; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 57 | 4 | Alonso Pérez de Guzmán, el Bueno, defensor de Tarifa fue | Primer Señor de Sanlúcar | **Primer Señor de Sanlúcar** · Primer Conde de Tarifa · Primer Duque de Medina Sidonia | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado. |
| 60 | 4 | Joaquín María Enrile y Méndez de Sotomayor era | Sobrino del Vicario Martínez | Padrino del Vicario Martínez · Confesor del Vicario Martínez · **Sobrino del Vicario Martínez** | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado. |
| 61 | 4 | ¿Oficialmente la calle Ancha está en el barrio? | En ninguno, no existe | De los Cernícalos · De Santa María · **En ninguno, no existe** | Incrustar opciones originales y aceptar la opción correcta. |
| 79 | 4 | ¿Quién fue el fundador del hospital de Jesús (antiguo San Juan de Dios)? | padre Fray Juan Pecador | el Padre Agustino de la Vega · **padre Fray Juan Pecador** · Padre Fray Paco Bueno | Incrustar opciones originales y aceptar la opción correcta. |
| 81 | 4 | ¿Quién costea la remodelación del convento? | el canónigo de la Cat. De Cádiz | el papa de la época · **el canónigo de la Cat. De Cádiz** · una familia de nobles | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 95 | 4 | ¿La Puerta o Arco de Belén anteriormente fue conocida/o como? | Arco de los Gitanos | Puerta de los Cristianos · Arco de los Moros · **Arco de los Gitanos** | Incrustar opciones originales y aceptar la opción correcta. |
| 100 | 4 | ¿Qué médico titular del real hospital de San Juan de Dios encontramos en 1808 y 1809? | don José de Mena y Cela | don Manuel García · don Juan Candón y ordoñez · **don José de Mena y Cela** | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 102 | 4 | ¿Dónde se encontraba el hospital del Dulce nombre de Jesús? | en la iglesia Victoria | en la iglesia San Juan de Dios · en la iglesia Santiago · **en la iglesia Victoria** | Incrustar opciones originales y aceptar la opción correcta y la variante sin conector «iglesia Victoria». |
| 123 | 4 | ¿Quién fue Pascual Cervera Topete? | Un Almirante de la Armada Española | **Un Almirante de la Armada Española** · Un misionero muy reconocido · Un dictador del siglo XIX | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 126 | 4 | ¿Qué insecto es el más conocido en Medina Sidonia por sus plagas en sus huertos? (Prado de la Feria) | Procesionaria del Pinus Pinea | **Procesionaria del Pinus Pinea** · Saltamontes · Gorgojo de las palmeras | Incrustar opciones originales y aceptar la opción correcta. |
| 127 | 4 | ¿Cómo se llamaba antiguamente el Arco de la Pastora? | Puerta de la Salada | Arco de los Gitanos · **Puerta de la Salada** · Puerta del Mar | Incrustar opciones originales y aceptar la opción correcta. |
| 132 | 4 | ¿En qué época se acuñó la moneda del semis? | Alrededor del 50 a.C | Alrededor del 20 a.C · **Alrededor del 50 a.C** · Alrededor 100 d.C | Incrustar opciones originales y aceptar la opción correcta. |
| 138 | 4 | ¿Quién fundó el hospital de Santa María? | La madre del Duque Don Alonso Pérez de Guzmán | El Duque Don Alonso Pérez de Guzmán · La hermana del Duque Don Alonso Pérez de Guzmán · **La madre del Duque Don Alonso Pérez de Guzmán** | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 139 | 4 | ¿Cuándo se proclamó la Virgen de la Paz como patrona de Medina Sidonia? | El 4 de diciembre de 1802 | El 31 de diciembre de 1803 · El 2 de Noviembre de 1801 · **El 4 de diciembre de 1802** | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 151 | 4 | De entre los Municipios de la Comarca de La Janda Medina Sidonia es | el cuarto de más población | el segundo de más población · el  tercero de más población · **el cuarto de más población** | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 153 | 4 | El Ducado de Medina Sidonia estuvo en manos de los Pérez de Guzmán | hasta el año 1.779 | **hasta el año 1.779** · hasta el año 1.821 · hasta el año 1.936 | Incrustar opciones originales y aceptar la opción correcta. |
| 154 | 4 | El Convento de San Cristóbal y Santa Rita | es una obra barroca | es una obra mudéjar · es una obra gótico renacentista · **es una obra barroca** | Incrustar opciones originales y aceptar la opción correcta. |
| 156 | 4 | El asidonense Don Juan de Villavicencio fue | Regente del Reino de España | Prior del Convento de San Agustín · Obispo de la Diócesis de Cádiz · **Regente del  Reino de España** | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 158 | 4 | La calle Desconsuelo se llama así por | las beatas que iban a los entierros | Doña Consuelo López de Aguilar · el terremoto de 1.750 · **las beatas que iban a los entierros** | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 159 | 4 | La construcción del Arco de La Pastora o Puerta de la Salada se data | en el siglo X | en el siglo VIII · **en el siglo X** · en el siglo XII | Incrustar opciones originales y aceptar la opción correcta y la variante sin conector «siglo X». |
| 160 | 4 | El agua potable en Medina Sidonia procede de... | del embalse de los Hurones | **del embalse de los Hurones** · del embalse del Guadarranque · de los manantiales del Tempul | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 162 | 4 | La monjas agustinas recoletas son las del | convento de Jesús, María y José | **convento de Jesús, María y José** · hospital del Amor de Dios · colegio Nuestra Señora de la Paz | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 164 | 4 | El Torreón o Torre de Doña Blanca lleva este nombre en recuerdo de la esposa | del Rey Don Pedro I | **del Rey Don Pedro I** · del Rey Castellano Alfonso VI · del Duque D. Alonso Pérez de Guzmán | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 165 | 4 | La calle Mateo de Guevara debe su nombre a Mateo de Guevara que | era comisario de la Inquisición | era un rico hacendado asidonense · era un ilustre marino del siglo XVII · **era comisario de la Inquisición** | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 166 | 4 | Con 42 faroles empezó a funcionar el alumbrado público | en el año 1.799 | **en el año 1.799** · en el año 1.836 · en el año 1.852 | Incrustar opciones originales y aceptar la opción correcta y la variante sin conector «año 1.799». |
| 169 | 4 | El título nobiliario más antiguo del Duque de Medina Sidonia es el de | Señor de Sanlúcar de Barrameda | **Señor de Sanlúcar de Barrameda** · Conde de Niebla · Duque de Medina Sidonia | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 170 | 4 | La calle Alonso Picazo debe su nombre a Alonso Picazo que fue | Regidor del Concejo de la ciudad | Capitan General de la Armada · Presbítero del Amor de Dios · **Regidor del Concejo de la ciudad** | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 171 | 4 | La imagen más antigua de la Iglesia Mayor está en la puerta del claustro, | es una virgen realizada en alabastro | **es una virgen realizada en alabastro** · es una virgen tallada en granito · es una virgen tallada en mármol | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 172 | 4 | La calle Resbala es una calle | de más de trescientos años | **de más de trescientos años** · de menos de 50 años · que no existe oficialmente | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 174 | 4 | Las denominadas Caballerizas del Duque era propiedad | de la Casa Ducal de Medina Sidonia | del Obispado de Cádiz y Ceuta · **de la Casa Ducal de Medina Sidonia** · siempre han sido del Ayuntamiento | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 175 | 4 | La Calle Cuna antes formaba parte de | la Calle Ojo del Carnero | la Calle Rabo del Toro · **la Calle Ojo del Carnero** · la Calle Pata de Cabra | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 178 | 4 | La Iglesia Santa María la Mayor la Coronada se construyó | sobre la antigua mezquita | sobre las ruinas del Alcázar · **sobre la antigua mezquita** · sobre un antiguo cementerio | Incrustar opciones originales y aceptar la opción correcta. |
| 179 | 4 | ¿La antigua ermita de la Consolación existió en el solar que es hoy? | convento de Jesús, María y José | **convento de Jesús, María y José** · centro artesanal/oficina de turismo · aparcamiento hotel Medina Sidonia | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 181 | 4 | La Calle Consolación pertenece | al Barrio de Santa María | al Barrio de Santiago · **al Barrio de Santa María** · a ningún barrio, no existe | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 182 | 4 | ¿Cómo se llama el actual Duque de Medina Sidonia? | Leoncio Alonso González de Gregorio | **Leoncio Alonso González de Gregorio** · Francisco de Borja Álvarez de Toledo · Pedro de Alcántara Pérez de Guzmán | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 184 | 4 | ¿El hospital de la Misericordia existió en el solar que es hoy? | convento de Jesús, María y José | **convento de Jesús, María y José** · iglesia del Amor de Dios · aparcamiento junto Puerta del Sol | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 185 | 4 | El ducado de Medina Sidonia lo otorgó el rey Juan II de Castilla el | 17 de febrero de 1.445 | 20 de enero de 1.421 · **17 de febrero de 1.445** · 21 de marzo de 1.488 | Incrustar opciones originales y aceptar la opción correcta; completar el enunciado; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 187 | 4 | La Puerta de Jerez estaba junto | a la finca del Cristo de la Sangre | a la finca de El Santísimo · **a la finca del Cristo de la Sangre** · al Alcázar detrás de la Iglesia Mayor | Incrustar opciones originales y aceptar la opción correcta y la variante sin conector «finca del Cristo de la Sangre»; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 188 | 4 | El camino o carretera que pasa por delante de la Puerta del Sol | se llama avenida de la Sierra | se llama de Santa Ana · se llama calle Cartuja · **se llama avenida de la Sierra** | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |
| 189 | 4 | ¿Cuál fue la única obra impresa de Fray Gerónimo? | emporio de el orbe | **emporio de el orbe** · imperio de el orbe · la casa del duque | Incrustar opciones originales y aceptar la opción correcta. |
| 197 | 4 | ¿Qué templo religioso tiene decorada su cúpula con un fresco sobre la vida de San Agustín? | Convento de Jesús, María y José | Convento de San Cristobal · **Convento de Jesús, María y José** · Iglesia de Santiago | Incrustar opciones originales y aceptar la opción correcta; añadir respuesta corta por palabra clave si la opción es explicativa. |

## 3. Variantes naturales rechazadas por conector inicial

Todas exigen la preposición o el artículo inicial. La propuesta global es que `igualTexto`/`comprobarRespuesta` comparen también después de quitar conectores iniciales (`en la/el`, `a la/el`, `por la/el`, `de la/el`, `del`, `al`, `un/una`), con cuidado de no aceptar respuestas vacías. Como alternativa inmediata, añadir cada variante a `respuestas`.

| ID | Dif. | Respuesta canónica | Variante rechazada | Propuesta |
|---:|---:|---|---|---|
| 13 | 4 | A un almacén de granos | un almacén de granos | Ya incluida en el apartado 2 o 1 |
| 42 | 4 | en el Llanete de Herederos | Llanete de Herederos | Ya incluida en el apartado 2 o 1 |
| 52 | 4 | a una puerta abierta en la muralla | una puerta abierta en la muralla | Ya incluida en el apartado 2 o 1 |
| 56 | 4 | En el siglo XX | siglo XX | Ya incluida en el apartado 2 o 1 |
| 102 | 4 | en la iglesia Victoria | iglesia Victoria | Ya incluida en el apartado 2 o 1 |
| 120 | 4 | En 1934 | 1934 | Añadir a `respuestas` o arreglar con la regla global |
| 135 | 4 | En Argelia | Argelia | Añadir a `respuestas` o arreglar con la regla global |
| 137 | 4 | En 1552 | 1552 | Añadir a `respuestas` o arreglar con la regla global |
| 159 | 4 | en el siglo X | siglo X | Ya incluida en el apartado 2 o 1 |
| 166 | 4 | en el año 1.799 | año 1.799 | Ya incluida en el apartado 2 o 1 |
| 187 | 4 | a la finca del Cristo de la Sangre | finca del Cristo de la Sangre | Ya incluida en el apartado 2 o 1 |
| 202 | 3 | En 1898 | 1898 | Añadir a `respuestas` o arreglar con la regla global |
| 218 | 3 | En México | México | Añadir a `respuestas` o arreglar con la regla global |
| 237 | 3 | En la iglesia Mayor | iglesia Mayor | Ya incluida en el apartado 2 o 1 |
| 257 | 2 | a la muralla medieval paralela | muralla medieval paralela | Ya incluida en el apartado 2 o 1 |
| 265 | 2 | en la ermita de Santa Catalina | ermita de Santa Catalina | Ya incluida en el apartado 2 o 1 |
| 267 | 2 | a una calle | una calle | Añadir a `respuestas` o arreglar con la regla global |
| 271 | 2 | en el año 1.967 | año 1.967 | Ya incluida en el apartado 2 o 1 |
| 272 | 2 | En la Plaza de la Iglesia Mayor | Plaza de la Iglesia Mayor | Ya incluida en el apartado 2 o 1 |
| 307 | 1 | En la Iglesia Mayor | Iglesia Mayor | Ya incluida en el apartado 2 o 1 |
| 320 | 1 | En la Plaza de España | Plaza de España | Ya incluida en el apartado 2 o 1 |
| 327 | 1 | En el Parque "El Caminillo" | Parque "El Caminillo" | Ya incluida en el apartado 2 o 1 |
| 337 | 1 | A la Virgen de la Paz | Virgen de la Paz | Ya incluida en el apartado 2 o 1 |
| 370 | 1 | en la casa contigua a éste | casa contigua a éste | Ya incluida en el apartado 2 o 1 |
| 382 | 1 | En las cloacas de Medina | cloacas de Medina | Ya incluida en el apartado 2 o 1 |
| 383 | 1 | En el Caminillo | Caminillo | Añadir a `respuestas` o arreglar con la regla global |

## 4. Fechas, siglos, abreviaturas y formatos numéricos

| ID | Dif. | Pregunta | Respuesta actual | Formato detectado | Propuesta |
|---:|---:|---|---|---|---|
| 38 | 4 | ¿Cómo fue llamada la ciudad de Medina Sidonia en la época romana? | Assido-Caesarina | Grafía con guion | Aceptar «Assido-Caesarina», «Assido Caesarina», «Asido Caesarina». |
| 39 | 4 | ¿De qué siglo datan las cloacas romanas? | I d.C | Siglo con abreviatura | Aceptar «siglo I d.C.», «I d.C», «siglo I después de Cristo». |
| 63 | 4 | ¿A qué estilo constructivo pertenece el mercado de abastos? | Múdejar-plateresco | Grafía con guion | Aceptar «mudéjar-plateresco», «mudéjar plateresco». |
| 87 | 4 | ¿Sobre qué época será llamado el territorio de Medina Sidonia como Assidone? | 317 d.C | Año con abreviatura d.C. | Aceptar «317 d.C.», «año 317», «317». |
| 97 | 4 | ¿Cuantos vecinos cabezas de familia había en el año 1.747? | Eran 2.378 | Número con punto de millar y prefijo «Eran» | Preguntar «¿Cuántos vecinos cabezas de familia había en 1747?»; aceptar «2378» y «2.378». |
| 143 | 4 | ¿En qué siglo los fenicios perdieron la posesión de Medina Sidonia? | Siglo VI a.C | Siglo con abreviatura a.C. | Aceptar «siglo VI a.C.», «siglo VI antes de Cristo», «VI a.C.». |
| 167 | 4 | El nombre de la Calle Ducado de Medina Sidonia se acuerda en | el año 1.990 | Año con punto de millar + conector | Aceptar «1990», «año 1990», «el año 1990»; opciones 1512 / 1747 / **1990**. |
| 190 | 4 | ¿En qué siglo se construyó el Arco de Belén? | S.X-S.XIII | Abreviatura de siglo | Aceptar «siglos X-XIII», «siglo X al XIII», «S.X-S.XIII». |
| 234 | 3 | ¿A qué siglo pertenece la Iglesia Santiago el Mayor? | Principios S.XVI | Abreviatura de siglo | Aceptar «principios del siglo XVI», «principios del XVI», «S.XVI». |
| 235 | 3 | ¿En qué siglo se construyó las Caballerizas del Duque? | S.XVI | Abreviatura de siglo | Aceptar «siglo XVI», «XVI», «S.XVI»; corregir concordancia «se construyeron». |
| 253 | 2 | La Calzada Romana subterránea de la calle Álamo se descubrió en | el año 1.997 | Año con punto de millar + conector | Aceptar «1997», «año 1997», «el año 1997»; opciones 1971 / 1984 / **1997**. |
| 260 | 2 | ¿Las tropas francesas que ocuparon la ciudad lo hicieron? | entre 1.810 y 1.812 | Año con punto de millar | Aceptar «1810 y 1812», «entre 1810 y 1812»; opciones originales. |
| 297 | 2 | ¿Qué período ocuparon las tropas napoleónicas Medina Sidonia? | 1810-1812 | Rango con guion | Aceptar «1810-1812», «1810 a 1812», «entre 1810 y 1812». |
| 349 | 1 | ¿Cuál es el nombre actual de la calle "Tapia"? | Dr. Thebussem | Abreviatura Dr. | Aceptar «Dr. Thebussem», «Doctor Thebussem», «El Dr. Thebussem». |

## 5. Enunciados incompletos o con mala redacción

| ID | Dif. | Pregunta actual | Respuesta actual | Opciones originales (correcta en negrita) | Propuesta |
|---:|---:|---|---|---|---|
| 325 | 1 | Medina Sidonia es conocida por sus... | Alfajores | Tortas Pardas · **Alfajores** · Amarguillos | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 335 | 1 | El alfajor es un postre... | árabe | romano · **árabe** · cristiano | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 351 | 1 | Medina Sidonia es conocida por... | Su gastronomía | **Su gastronomía** · Sus ciudadanos · Su limpieza en las calles | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 373 | 1 | El clima característico de Medina Sidonia es el | mediterráneo | **mediterráneo** · atlántico · meridional | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 391 | 1 | La Calle Espíritu Santo empieza en la Calle Álamo y termina en... | La Calle Torreón | La Calle Caldereros · La Calzada · **La Calle Torreón** | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 392 | 1 | La Calle Cigarra une la Calle Rubiales con... | la Calle Vejer | **la Calle Vejer** · la Calle Alcalá · la Calle Benalup | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 250 | 2 | Tras la dictadura de Franco el primer Alcalde de la democracia fue | Julio Moreno Diez | Juan Sánchez Sánchez · **Julio Moreno Diez** · Agustín de la Flor Ramos | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 253 | 2 | La Calzada Romana subterránea de la calle Álamo se descubrió en | el año 1.997 | el año 1.971 · el año 1.984 · **el año 1.997** | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 268 | 2 | La Plaza de La Pastora se llama así por | Una imagen religiosa | **Una imagen religiosa** · Una pastora de la época musulmana · El Arco o Puerta de La Salada | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 286 | 2 | En el año 712 la ciudad fue conquistada por... | Musa Ibn Nusair | **Musa Ibn Nusair** · Mohamed VI · Cesar Augusto | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 220 | 3 | El actual Duque de Medina Sidonia trabaja como | profesor de Historia | abogado laboralista · **profesor de Historia** · no tiene una profesión reconocida | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 40 | 4 | El actual Duque de Medina Sidonia es el | Vigésimo segundo | **Vigésimo segundo** · Trigésimo cuarto · Cuadragésimo primero | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 43 | 4 | La superficie del término municipal de Medina Sidonia es cercana a los | 500 kilómetros cuadrados | 50 kilómetros cuadrados · 250 kilómetros cuadrados · **500 kilómetros cuadrados** | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 54 | 4 | La calle Hoces se llama así por | un personaje famoso | unos hoyos que allí existían · unas herramientas de labranza · **un personaje famoso** | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 59 | 4 | El Vicario Martínez nació en el | Siglo XVIII | **Siglo XVIII** · Siglo XIX · Siglo XX | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 96 | 4 | El padrón vecinal de 1.747 se hace a petición del... | Consejo de Castilla | **Consejo de Castilla** · Consejo de Ministros · Gobernador Civil | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 121 | 4 | Medina Sidonia fue ocupada por las tropas napoleónicas entre los años... | 1810 y 1812 | **1810 y 1812** · 1812 y 1815 · 1803 y 1806 | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 122 | 4 | La declaración del Cantón Independiente de Medina Sidonia ocurrió en... | 1873 | 1812.0 · **1873.0** · 1847.0 | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 152 | 4 | La calle Misericordia lleva este nombre por | Un antiguo hospital | **Un antiguo hospital** · Una monja de las Descalzas · La mujer de Iparraguirre | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 157 | 4 | De los ducados vigente más antiguos de España el de Medina Sidonia es | el más antiguo | **el más antiguo** · el segundo más antiguo · el tercero más antiguo | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 161 | 4 | La talla del Cristo del Perdón de 1679 de la Iglesia Mayor es obra de | Pedro Roldán | Antonio Muñoz Molina · **Pedro Roldán** · Antonio Castillo Lastrucci | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 167 | 4 | El nombre de la Calle Ducado de Medina Sidonia se acuerda en | el año 1.990 | el año 1.512 · el año 1.747 · **el año 1.990** | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |
| 176 | 4 | En extensión dentro de la provincia de Cádiz Medina Sidonia es el | tercero más grande | segundo más grande · **tercero más grande** · el cuarto más grande | Reformular como pregunta completa (y, si procede, incrustar las opciones originales). |

**Otras erratas de redacción detectadas (sin contar las anteriores):**

| ID | Enunciado actual | Problema | Propuesta |
|---:|---|---|---|
| 241 | ¿Con la llegada de los romanos a Medina Sidonia, ¿qué construcción se inicia? | Redacción/puntuación | Doble `¿`; dejar «¿Qué construcción se inicia con la llegada de los romanos a Medina Sidonia?» |
| 251 | ¿Entre Vejer de la Frontera, Barbate y Tarifa, ¿con cuál NO limita Medina Sidonia? | Redacción/puntuación | Doble `¿`; reescribir con una sola interrogación. |
| 278 | ¿En la Plaza de Abastos hay un rótulo con el año de su fundación, ¿cuál fue? | Redacción/puntuación | Doble `¿`; reescribir «¿Qué año figura en el rótulo de fundación de la Plaza de Abastos?» |
| 239 | ¿En que año fue descubierta las cloacas romanas de Medina Sidonia? | Redacción/puntuación | Corregir «En qué año se descubrieron las cloacas romanas de Medina Sidonia?». |
| 4 | ¿Entre «Puebla de Mujeres», «El día que nací yo» y «Las cosas del querer», ¿cuál NO se rodó en Medina Sidonia? | Redacción/puntuación | Doble `¿`; dejar una sola interrogación. |
| 19 | ¿La Feria de Medina es una de las más antiguas de España, ¿desde qué siglo se celebra? | Redacción/puntuación | Doble `¿`; reescribir «¿Desde qué siglo se celebra la Feria de Medina, una de las más antiguas de España?» |
| 21 | ¿De Badalejos, Yeguada y San José de Malcocinado, ¿cuál NO es una pedanía de Medina Sidonia? | Redacción/puntuación | Doble `¿`; reescribir con una sola interrogación. |
| 30 | ¿Del recinto amurallado de Medina se conservan tres puertas, ¿Cuantas llegó a tener? | Redacción/puntuación | Doble `¿` y «Cuantas» sin tilde; reescribir «¿Cuántas puertas llegó a tener el recinto amurallado de Medina?». |
| 32 | ¿Qué ruta es destacada por las iglesias.los conventos,el Conjunto Arqueológico Romano y la Calzada Romana? | Redacción/puntuación | Puntuación: «las iglesias, los conventos, el Conjunto…». |
| 35 | ¿Antes de ser un instituto, ¿qué era el IES San Juan de Dios? | Redacción/puntuación | Doble `¿`; reescribir «¿Qué era el IES San Juan de Dios antes de ser instituto?». |
| 55 | ¿Entre la Cañada Real de Algeciras, la Cañada de La Mesa y el Padrón de Maluza, ¿cuál es la vía pecuaria más importante de Medina Sidonia? | Redacción/puntuación | Doble `¿`; reescribir con una sola interrogación. |
| 180 | ¿Entre San José del Valle, Alcalá de los Gazules y Los Barrios, ¿con cuál NO limita Medina Sidonia? | Redacción/puntuación | Doble `¿`; reescribir con una sola interrogación. |
| 53 | ¿Entre Puerto Real, Conil de la Frontera y Vejer de la Frontera, ¿con cuál NO limita Medina Sidonia? | Redacción/puntuación | Doble `¿`; reescribir con una sola interrogación. |

## 6. Preguntas con imagen original: deícticos y fotos ausentes

El juego no muestra las fotografías originales de Flickr; las 20 preguntas con imagen se sitúan en el lugar 3D, pero varias conservan «esta foto», «esta estatua», «¿Dónde estamos?», etc. Estas son las que conviene reescribir para que se entiendan sin imagen:

| ID | Dif. | Pregunta actual | Respuesta actual | Propuesta |
|---:|---:|---|---|---|
| 237 | 3 | ¿Dónde se encuentra este águila? | En la iglesia Mayor | «¿En qué iglesia está el águila de la portada?» o aceptar «Iglesia Mayor» y «Portada de la Iglesia Mayor». |
| 238 | 3 | ¿Qué iglesia es esta? | La iglesia de Santiago | «¿Qué iglesia tiene el campanario y la torre que ves en Santiago?» o dejar claro el lugar en el enunciado; aceptar «Iglesia de Santiago». |
| 303 | 1 | ¿Qué iglesia es esta? | La Iglesia Mayor | Añadir contexto («¿Qué iglesia es la de la Plaza de la Iglesia Mayor?») o incrustar opciones; aceptar «Iglesia Mayor», «Santa María la Coronada». |
| 307 | 1 | ¿En qué iglesia encontramos esta estatua? | En la Iglesia Mayor | «¿En qué iglesia están las estatuas de la portada principal?»; aceptar «Iglesia Mayor» sin «En la». |
| 308 | 1 | ¿Qué monumento NO se ve en esta foto: el Arco de la Pastora, la Iglesia de Santiago o la Iglesia de la Victoria? | La Iglesia de Santiago | Quitar «en esta foto» y contextualizar: «¿Qué monumento NO pertenece a la Plaza de la Iglesia Mayor?» o similar, revisando la opción correcta. |
| 310 | 1 | ¿Dónde podemos encontrar esta imagen del Nazareno? | Iglesia Santiago Mayor | «¿En qué iglesia se encuentra la imagen del Nazareno?»; aceptar «Iglesia de Santiago», «Santiago». |
| 382 | 1 | ¿Dónde estamos? | En las cloacas de Medina | «¿Dónde se encuentran las cloacas romanas de Medina?»; aceptar «Cloacas de Medina» sin «En las». |
| 383 | 1 | ¿Dónde está este banco? | En el Caminillo | Reescribir con contexto («¿En qué parque está el banco de la imagen?» no sirve sin foto): «¿En qué lugar de Medina está el Caminillo?» o convertir en opciones. |
| 384 | 1 | ¿Desde dónde podemos ver estas vistas? | Desde el castillo | «¿Desde qué lugar se ven el castillo y el cerro?»; aceptar «El castillo», «Cerro del Castillo». |
| 385 | 1 | ¿Qué lugar se encuentra más cerca? | El Caminillo | Reescribir con las opciones originales y contexto: «¿Qué lugar está más cerca de La Alameda: La Alameda, El Caminillo o El castillo?» (revisar si la respuesta correcta sigue siendo El Caminillo). |
| 386 | 1 | ¿De qué época es este monumento? | Árabe | «¿De qué época es el Arco de la Pastora: romano, árabe o maya?»; aceptar «Árabe». |

Resto de preguntas con imagen: 304, 305, 306, 309, 311, 330 y 240 no dependen de la foto en su enunciado actual (304–306 y 330 ya se reformularon); 189 es una pregunta de historia sin deíctico.


## 7. Coherencia interna, ambigüedades, pistas y lugares

### 7.1. Respuesta canónica rechazada por el propio validador

- **92, 93**: la canónica contiene «Sta Mª» y las respuestas aceptadas exigen «santa maria»; añadir la abreviatura o cambiar la canónica.
- **183, 225**: la canónica es «había escuelas y viviendas» / «estaba la carnicería vieja», pero solo se aceptan formas más cortas; unificar canónica, respuestas y pistas.

### 7.2. Pistas que no coinciden con la respuesta

- **44 pistas** tienen recuentos de letras/palabras que no cuadran con la canónica, sobre todo por abreviaturas, tildes o puntuación. Ejemplos: 327 (dice 23 letras y son 21), 359 (29 frente a 28), 381 (18 frente a 14), 136, 48, 282, 92, 93, 37, 190.
- **225 y 183**: las pistas piden palabras/letras de la canónica original, pero las respuestas aceptadas son más cortas y empiezan por letra distinta. Es un bloqueante.
- Propuesta: generar las pistas a partir de la opción realmente aceptada o quitar el recuento exacto en preguntas con abreviaturas/nombres propios.

### 7.3. Preguntas casi duplicadas o ambiguas

- **325** («Medina Sidonia es conocida por sus…» → `Alfajores`) y **351** («Medina Sidonia es conocida por…» → `Su gastronomía`) admiten la misma respuesta intuitiva. Propuesta: reformular 325 como «¿Qué dulce típico es el más conocido de Medina Sidonia?» y 351 con las opciones «Su gastronomía / Sus ciudadanos / Su limpieza en las calles», o unificar criterios de aceptación.
- **303 y 238** comparten «¿Qué iglesia es esta?» con respuestas distintas; al no mostrarse foto, contextualizar ambas.
- Otras respuestas repetidas son legítimas (varias preguntas sobre el convento de Jesús, María y José, la Virgen de la Paz, etc.), pero conviene comprobar que ninguna pareja sea intercambiable.

### 7.4. Lugares sospechosos

- El patrón `asido` de `KEYWORDS` captura «asidonense(s)» y asigna **El castillo** a 24 preguntas que no hablan del castillo: `312, 334, 337, 352, 375, 382, 384, 388, 274, 280, 298, 206, 226, 228, 10, 14, 46, 71, 98, 112, 136, 140, 156, 172`. Propuesta: cambiar el patrón a `\basido\b` o revisar esos lugares.
- Asignaciones por fallback o respuesta a zonas aún no definidas: **359** (Pabellón Barucio Caropo → Iglesia Mayor), **341** (Pabellón → Arco de la Pastora), **48** (Plaza del Punto → Virgen de la Paz), **327/383/385** (respuesta El Caminillo; lugar Plaza de Abastos/La Alameda), **366** (Puerta del Sol en Plazuela de Santiago), **380** (Caminillo en Calle San Juan), **378** (Puerta del Sol en La Alameda).
- Conviene revisar también los lugares de las 95 preguntas de dificultad 1 antes de repartirlas en niveles.


## 8. Resto de preguntas

Quedan **211 preguntas** sin cambios propuestos en redacción o validación (respuesta corta o con opciones ya incrustadas y validador coherente; los lugares dudosos se listan aparte en 7.4). Lista de ids:

`16, 300, 301, 302, 312, 313, 314, 315, 316, 317, 319, 321, 322, 323, 324, 328, 329, 331, 332, 334, 336, 338, 339, 342, 343, 347, 348, 352, 353, 354, 355, 356, 357, 358, 361, 362, 363, 364, 365, 367, 369, 371, 372, 374, 375, 376, 377, 378, 379, 380, 387, 388, 389, 241, 242, 244, 245, 247, 248, 249, 251, 254, 261, 262, 263, 266, 270, 273, 275, 276, 277, 278, 279, 280, 281, 284, 285, 287, 288, 290, 291, 292, 294, 295, 296, 201, 205, 207, 209, 210, 211, 212, 215, 217, 227, 228, 229, 231, 232, 233, 236, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 14, 15, 17, 18, 19, 20, 21, 24, 25, 26, 27, 28, 29, 30, 33, 34, 35, 41, 45, 47, 51, 53, 55, 58, 62, 64, 65, 66, 67, 68, 69, 70, 71, 72, 74, 75, 76, 77, 78, 80, 82, 83, 84, 85, 86, 88, 89, 90, 91, 94, 98, 99, 103, 104, 105, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 124, 125, 128, 129, 130, 131, 133, 134, 140, 141, 142, 144, 145, 147, 149, 150, 155, 163, 168, 173, 177, 180, 186, 191, 192, 193, 194, 195, 196, 198, 199, 200`


## 9. Orden de trabajo recomendado

1. **Bloqueantes (16)** y ambigüedad 325/351: cambios concretos y pocos; dejarían la base coherente.
2. **Dificultad 1 (20 + bloqueantes d1)**: son las que entrarán antes en los próximos niveles y las más visibles para el jugador.
3. **Regla global de conectores iniciales** y normalización de fechas/siglos: resuelve muchas variantes de golpe.
4. **Preguntas 2–4 con respuesta larga exacta**: incrustar opciones originales o palabras clave; se puede hacer por lotes.
5. **Revisión de lugares** (`asido` y fallbacks) antes de asignar paquetes de niveles 2–9.
