# GTA Medina Sidonia · Un paseo jugable

Juego 3D en el navegador (WebGL 2) por el casco histórico de Medina Sidonia: explora a pie o en coche, recoge los cinco sellos o activa el paseo guiado.

**Versión 0.56.0 · San Juan de Dios como se ve desde la calle y coordenadas X, Y en el suelo.** La iglesia se ha ajustado a la vista real desde `FOTOS/iglesiasanjuan.png` (X −275,1 · Y −901,9 · Z −22,5): cubierta a cuatro aguas sin gablete, torre encalada con sillares, campanario de ladrillo y azulejos con arcos y campanas, chapitel de cerámica y portada ocre; el instituto reduce ventanas y rótulo y la plaza incorpora dos árboles y un farol doble. El HUD muestra ahora **X e Y** como proyección en el suelo y **Z** como altitud relativa; la línea de altitud absoluta se mantiene debajo. **Versión 0.55.0 · San Juan de Dios y su iglesia, en 3D.** El antiguo convento-hospital (hoy IES San Juan de Dios) y la iglesia de San Juan de Dios ya tienen exteriores aproximados en su emplazamiento real del extremo noroeste, con plaza y apeadero transitables desde Calle San Juan de Dios. El paquete visual se carga bajo demanda (`sanJuanDios-*.js`) y las colisiones y el pavimento se registran al arrancar. **Rosa** se traslada a la plaza y sigue preguntando la 306, ahora sin revelar el nombre en el enunciado. **Versión 0.54.2 · Pregunta del instituto San Juan de Dios.** La pregunta 306 de Rosa ya no dice «¿Qué lugar es este?»: pregunta por el instituto de Medina Sidonia que ocupa el antiguo convento-hospital de San Juan de Dios y acepta «Instituto San Juan», «Instituto San Juan de Dios» e «IES San Juan de Dios». **Versión 0.54.1 · La Fuente Salada sin confusión.** Miriam ya no pregunta «¿Cómo se llama esta fuente?» desde la rotonda del Punto: se ha trasladado a la Fuente Salada y las preguntas 305 y 330 explican que es la fuente pública que nace al pie de la muralla de la Salada, junto al Arco de la Pastora. **Versión 0.54.0 · Ruinas del molino del cerro del Castillo y Ana.** Las ruinas del molino de viento ya tienen modelo 3D aproximado en su emplazamiento del cerro del Castillo (huella OSM 1320132839): torre cilíndrica de mampostería con corona rota, portillo al oeste, mechinales y cascotes, con camino y rellano transitables desde el Paseo de las Civilizaciones. **Ana** está junto al molino y sigue preguntando la 304, ahora con lugar **Molino del cerro del Castillo**. El paquete visual del molino se carga bajo demanda (`molino-*.js`). **Versión 0.53.1 · Pregunta del molino y Caballerizas del Duque.** La pregunta 304 de Ana ya no dice «¿Qué era este edificio?»: pregunta por la torre cilíndrica de mampostería que se conserva en lo alto del cerro del Castillo, que era un molino de viento. Las preguntas sobre las Caballerizas del Duque se sitúan en el edificio en sí (destino **Caballerizas del Duque** en Calle Comedias) y la escalera de la calle Arrieros pasa a llamarse **Escalera de Arrieros**. **Versión 0.53.0 · Muralla urbana completa y casas del Catastro**
[San Juan de Dios desde la calle](desarrollo/referencias/san-juan-dios-calle-0.56.0.jpg) · [Iglesia](desarrollo/referencias/san-juan-dios-iglesia-0.56.0.jpg) · [Instituto](desarrollo/referencias/san-juan-dios-instituto-0.56.0.jpg) · [Plaza](desarrollo/referencias/san-juan-dios-plaza-0.56.0.jpg)
[San Juan de Dios: plaza y torre](desarrollo/referencias/san-juan-dios-plaza-0.55.0.jpg) · [Iglesia](desarrollo/referencias/san-juan-dios-iglesia-0.55.0.jpg) · [Instituto](desarrollo/referencias/san-juan-dios-instituto-0.55.0.jpg) · [Mapa](desarrollo/referencias/san-juan-dios-mapa-0.55.0.jpg)

Explora Medina Sidonia y responde preguntas mientras recorres el terreno. Todos los vecinos hablan con naturalidad: además de preguntar y dar pistas, cuentan saludos y curiosidades del pueblo, y dejan caer alguna duda o historia local relacionada con preguntas futuras sin saber nada de juegos ni de preguntas. El HUD muestra el **contador de kilómetros recorridos** (a pie o en coche) y lo conserva al volver. **Versión 0.53.0:** la cerca medieval se completa de forma aproximada con un circuito continuo —Fuente Salada, Puerta de Jerez, el Postiguillo, Puerta del Sol, la iglesia Mayor, Belén, Tintoreros y Calle Muro—, con restos de las puertas desaparecidas, torres desmochadas y **96 casas nuevas del Catastro** (358 partes) y doce calles del barrio de Santa María que faltaban al norte de la Alameda. El paquete visual de la muralla se carga bajo demanda (`muralla-*.js`) y las colisiones y el pavimento se registran al arrancar. La versión 0.52.2 versiona los recursos de la web promocional. Hay 390 preguntas originales de TrivialMedina convertidas en misiones de respuesta corta: tres activas cada vez, pistas de otros vecinos y un contador de completadas y pendientes. Se conservan los dos tutoriales, los cinco sellos, los espárragos y los alfajores. La plazuela de Santiago mantiene su plataforma nivelada, muro y bancos. **Versión 0.45.0:** al abrir el juego aparece una pantalla de inicio con **Continuar**, **Nueva partida** y **Cargar partida**; la partida principal se guarda sola cada segundo, hay cuatro ranuras, copias `.json`, códigos comprimidos `MEDINA1…` y enlaces `#partida=…` para retomarla en otro dispositivo, y el HUD muestra cuándo se guardó. La posición, el coche, la hora del día, los sellos, la mochila, el recorrido y el progreso se retoman al volver.

[San Agustín y casas nuevas](desarrollo/referencias/muralla-san-agustin-0.53.0.jpg) · [Puerta de Jerez y torre](desarrollo/referencias/muralla-puerta-jerez-0.53.0.jpg) · [Muralla este](desarrollo/referencias/muralla-este-0.53.0.jpg) · [Mapa con la cerca completa](desarrollo/referencias/muralla-mapa-0.53.0.jpg)

![Pantalla de inicio con partida guardada](desarrollo/referencias/guardado-inicio-0.47.0.jpg)

[Partidas y ranuras](desarrollo/referencias/guardado-partidas-0.45.0.jpg) · [Enlace de partida recibido](desarrollo/referencias/guardado-enlace-0.45.0.jpg) · [Descubre Medina en la Alameda](desarrollo/referencias/descubre-medina-0.40.0.jpg)

[Cuaderno Descubre Medina](desarrollo/referencias/descubre-cuaderno-0.40.0.jpg) · [Pregunta y respuesta](desarrollo/referencias/descubre-pregunta-0.40.0.jpg) · [Plazuela de Santiago](desarrollo/referencias/santiago-plazuela-0.39.0.jpg) · [Cuaderno de Santiago](desarrollo/SANTIAGO.md)

**Iglesia Mayor · interior visitable.** La portada de la plaza abre sus hojas al acercarse y da paso a un túnel hasta las tres naves de Santa María la Coronada: pilares baquetonados, arcos ojivales, bóvedas de crucería, suelo de damero, bancos, púlpito de hierro, ángeles, capillas laterales con retablos, coro con sillería y órgano, y presbiterio con gradas, altar y retablo mayor plateresco. Pulsa **M**, busca **Interior de la Iglesia Mayor**, **Retablo mayor de Santa María**, **Coro y órgano de Santa María**, **Púlpito de Santa María** o **Puerta del claustro** y elige **Paseo automático**. [Nave](desarrollo/referencias/iglesia-mayor-nave-0.48.0.jpg) · [Retablo](desarrollo/referencias/iglesia-mayor-retablo-0.48.0.jpg) · [Coro y órgano](desarrollo/referencias/iglesia-mayor-coro-0.48.0.jpg) · [Claustro](desarrollo/referencias/iglesia-mayor-claustro-0.48.0.jpg) · [Portada](desarrollo/referencias/iglesia-mayor-portada-0.48.0.jpg)

**Versión 0.52.2 · Recursos de la web sin caché antigua.** Se versionan `styles.css`, `novedades.js` y `app.js` en la web de promoción y el service worker del juego deja de interceptar `/promo/`, para que al recargar no se sigan mostrando textos antiguos de novedades.

**Versión 0.52.1 · Ajustes de la web promocional.** Se retiran de la galería las imágenes de la Puerta del Sol y del convento de las Descalzas, todavía provisionales; se eliminan los pies de foto de las imágenes y los textos de la web dejan de hablar de decisiones internas del juego para dirigirse directamente a quien va a jugar.

**Versión 0.52.0 · Solo preguntas.** El juego se concentra en el reto de **Descubre Medina**: se eliminan los cinco sellos, los espárragos, la maceta, los alfajores, el monedero, la mochila y los tutoriales para dejar únicamente las 390 preguntas, las pistas y las conversaciones de los vecinos. La pantalla de bienvenida y la web de promoción se rediseñan en torno al reto: **¿Podrás descubrir todos sus secretos?** Se anuncia que las preguntas son solo la primera puerta y se dejan entrever los próximos secretos (viajar al pasado, entrar en el castillo, bajar a las cloacas romanas y otros por descubrir), sin presentarlos como funciones ya disponibles.

**Versión 0.51.0 · Interior de la Iglesia de la Victoria.** La iglesia de la Victoria abre ahora su interior: planta jesuítica de tres naves con pilares y arcos formeros, tribunas con balaustrada sobre las naves laterales, bóveda de cañón con arcos fajones, cúpula sobre pechinas en el crucero, coro alto a los pies, gradas y plataforma del presbiterio, retablo mayor sobredorado con la Virgen de la Victoria, San José con el Niño, San Antonio y San Fernando, capillas laterales con el Cristo de la Sangre y la Virgen de los Dolores en la capilla del Evangelio, púlpito de mármoles y jaspe, pilas y hojas de madera que se abren al acercarse. Se levanta como **paquete de contenido diferido** (`interiorVictoria-*.js`): las colisiones se registran al arrancar en `colisionVictoria.js` y la geometría se construye al acercarse o en la precarga posterior (≈59 ms). Busca **Interior de la Iglesia de la Victoria**, **Retablo mayor de la Victoria**, **Cúpula de la Victoria**, **Púlpito de la Victoria**, **Capilla del Evangelio** o **Coro alto de la Victoria** con **M** y elige **Paseo automático**.

**Versión 0.50.2 · Pregunta de la Iglesia Mayor.** Corregido el enunciado de la pregunta de la fila 303 de TrivialMedina: en el juego se ve el modelo 3D, no una fotografía, así que ahora dice «¿Qué iglesia es esta?». Se aceptan también «Santa María la Coronada» y sus variantes con artículo.

**Versión 0.50.1 · Ir a un vecino con pregunta.** Corregido el fallo por el que, al pulsar **Ir a la zona** o **Hablar con…** en el cuaderno, el paseo automático podía teletransportar al jugador a la Alameda. Los destinos de preguntas y pistas usan ahora la posición real donde está colocado cada vecino (no su punto de paso original, a veces dentro de una fachada o en una celda aislada), y cualquier destino bloqueado se recoloca al hueco libre más cercano. Si no existe ruta, el paseo se detiene con un aviso en lugar de reiniciar la posición.

**Versión 0.50.0 · Paquetes y PWA.** El juego se compila en dos formatos: `index.html` (GitHub Pages) carga el núcleo `juego/main.js` y descarga bajo demanda los chunks de `juego/chunks/` (interiores de Santa María y Santiago) con un service worker que precachea todo para funcionar sin conexión tras la primera visita; `Medina.html` sigue siendo el archivo único autónomo para abrir sin conexión o con `file://`. En ambos, los interiores se construyen al acercarse o en segundo plano y las colisiones ya están registradas.

**Versión 0.49.0 · Carga más ligera.** El arranque ya no construye los interiores de Santa María y Santiago: se crean bajo demanda al acercarse o en segundo plano tras la pantalla inicial, y sus colisiones siguen registradas desde el principio. También se han optimizado las rejillas de pavimento y obstáculos, el relieve y la plaza de la Victoria. Puedes añadir `?perf=1` a la URL para ver los tiempos de carga y consultar `window.__medinaPerf`. En `index.html`, el service worker cachea el núcleo, los chunks y el manifiesto para las siguientes visitas sin red.

Pulsa **M** y elige **Paseo automático** para recorrer las calles o seleccionar un destino. Busca a los vecinos que llevan un **?** dorado: te harán una pregunta. El **!** verde señala a quien puede darte una pista. Abre **J** para ver el cuaderno, escribe la respuesta con el teclado y pulsa **Enter**. Al acertar se libera una pregunta nueva.

**Web de promoción.** El proyecto tiene una web propia en [promo/index.html](promo/index.html), publicada en https://antoniojpan.github.io/gta-medina/promo/. Presenta el proyecto, sus características, una galería de rincones recreados, el tráiler, la hoja de ruta y las novedades del desarrollo. De momento **no enlaza al juego**; cuando se convierta en la web del producto, el juego pasará a una ruta propia como `/jugar/`. [Inicio](desarrollo/referencias/web-promo-0.47.0.jpg) · [Novedades](desarrollo/referencias/web-promo-novedades-0.47.0.jpg) · [Vista móvil](desarrollo/referencias/web-promo-movil-0.47.0.jpg)

**Convento de las Descalzas (Monjas de Arriba).** Pulsa **M**, busca **Plazuela de las Descalzas**, **Convento de las Descalzas** o **Puerta del Sol** y elige **Paseo automático**. El convento se ve solo por fuera, con sus dos fachadas y la colección de diez cañones antiguos apoyados contra la pared. La plazuela está pavimentada y amueblada, y **Calle Alarcón** enlaza el convento con la **Puerta del Sol**. La puerta se ha remodelado a partir de `FOTOS/puertasol.png`: lienzo de mampostería, arco de medio punto con dovelas y clave, jambas de sillería y remate escalonado sin almenas. A su derecha se abre la **plazoleta empedrada en abanico**, con la línea amarilla al pie del lienzo oeste, la escalera estrecha pegada a la muralla, la escalera ancha en abanico frente a la casa encalada, cuatro bolardos, dos jardineras y faroles. [Puerta y plazoleta](desarrollo/referencias/puerta-sol-0.44.0.jpg) · [Arco y murallas](desarrollo/referencias/puerta-sol-arco-0.44.0.jpg) · [Escalera y plazoleta](desarrollo/referencias/puerta-sol-escalera-0.44.0.jpg) · [Lienzo oeste](desarrollo/referencias/puerta-sol-muralla-0.44.0.jpg) · [Plazuela y fachada del convento](desarrollo/referencias/descalzas-plaza-0.43.0.jpg)

**Versión 0.36.0 · El Cerro del Castillo.** Pulsa **M**, busca **Cisternas** y elige **Paseo automático**. Desde la pasarela se ven los depósitos romanos, el tapial y el arco de la muralla oeste. También puedes buscar **Foso**, **Mirador del Cerro**, **Muralla oeste** o **Torres del castillo**. El quinto sello sigue junto al desvío de subida.

[Entrada antes](desarrollo/referencias/castillo-acceso-antes-0.35.0.jpg) · [Entrada ahora](desarrollo/referencias/castillo-acceso-0.36.0.jpg) · [Vista del conjunto](desarrollo/referencias/castillo-conjunto-0.36.0.jpg) · [Cisternas](desarrollo/referencias/castillo-cisternas-0.36.0.jpg) · [Fuentes y límites de la recreación](desarrollo/CASTILLO.md)

**Calzadas y aceras.** Pulsa **M** y busca **Varos** para ver el adoquinado y las rejillas junto al bordillo. Sigue por **Hércules** para recorrer una calle a un solo nivel o conduce por la **avenida del Mar** para ver cómo las aceras siguen la pendiente. Los materiales y anchos sin referencia fotográfica son aproximados.

[Varos antes](desarrollo/referencias/varos-antes-0.34.0.jpg) · [Varos ahora](desarrollo/referencias/varos-0.35.0.jpg) · [Cruce con La Loba](desarrollo/referencias/la-loba-hercules-0.35.0.jpg) · [Avenida del Mar](desarrollo/referencias/avenida-del-mar-0.35.0.jpg)

**Descubre Medina.** El juego usa las 390 preguntas jugables extraídas del `TrivialMedina.xlsx` original (la fila 246 es un duplicado exacto de la 36 y se conserva solo en el libro). Las preguntas con opciones se han reescrito para respuesta corta y las compuestas aceptan sus partes en cualquier orden. La guía de desarrollo está en [TRIDONIA.md](desarrollo/TRIDONIA.md).

- Acércate a un vecino con **?** dorado y pulsa **E** o **Hablar**: te hará una pregunta y quedará entre tus tres activas. Si ya tienes tres, responde alguna o déjala en espera desde el cuaderno.
- Abre **J** para ver activas, disponibles, completadas y pendientes. El contador muestra `completadas/390`. Las disponibles no desvelan el enunciado hasta hablar con su vecino.
- El **!** verde señala a quien puede dar una pista de una pregunta activa. Cada pista descarta dos opciones y añade una ayuda; hay una segunda pista más directa.
- Para responder, abre la pregunta y escribe la respuesta con el teclado. No importan mayúsculas, tildes, pequeños errores ni el orden de las partes en respuestas compuestas.
- Los 57 viandantes se reutilizan entre todas las preguntas: cada uno tiene asignadas varias como interlocutor o como pista. Aunque no tenga un papel activo en ese momento, siempre se puede hablar con él: saluda según la hora del juego, cuenta una frase cotidiana y deja caer una curiosidad o duda local relacionada con un lugar o tema que aparecerá más adelante, sin mencionar juegos, preguntas ni respuestas. El botón **Otra charla** varía el contenido.
- Las 20 preguntas que tenían fotografía original llevan al lugar del modelo 3D que las explica (Santiago, Iglesia Mayor, Victoria, Fuente Salada, castillo, Ayuntamiento, Arco de la Pastora, etc.).
- Los dos tutoriales son **El recado de Lola** (espárragos) y **El paseo del fotógrafo** (mapa). Los antiguos álbumes, historias y encargos inventados ya no existen.

Puedes jugar sin terminar los sellos. El mapa (**M**) permite ocultar las flechas y las señales de conversación. [Guía de desarrollo](desarrollo/TRIDONIA.md).

**Espárragos y alfajores**

1. Busca los rombos verdes junto al camino del castillo. Pulsa **Recoger** o **E** en cada mata. Sigue las flechas o pulsa **G** para caminar hasta la siguiente.
2. Con seis espárragos completas una maceta. Habla con Lola en la Plaza de Abastos y véndesela por 6 €.
3. Ve a Nuestra Señora de la Paz en San Juan o a Sobrina de las Trejas en la Plaza de España. Habla con la persona de la puerta para comprar alfajores a 2 € cada uno.

El dinero es ficticio. La mochila, las ventas y las compras se guardan en el navegador cuando está disponible el almacenamiento local. Al recargar, el juego retoma la última posición, orientación y cámara (también el coche si ibas conduciendo). En el mapa puedes reiniciar los sellos y vaciar la mochila por separado.

Pulsa **Acción** o **E** para subir a un coche cuando estés fuera del alcance de los personajes y las plantas. Si estás lejos, el personaje se acerca primero. Conduce con las flechas o WASD, mantén ↓ o S para frenar y retroceder y usa Espacio para detenerte. Con el coche parado, pulsa **Bajar** o **E**. La tecla **C** cambia entre la cámara exterior y la vista desde el capó.

El indicador identifica qué frena el coche. San Juan es peatonal en ambos sentidos. Para recorrerla, aparca y baja del coche. La plataforma de la Alameda, el mercado y las escaleras se recorren a pie.

Pulsa **M** para buscar una calle o marcar un punto en el plano. Puedes consultar el perfil del trayecto, seguir las flechas a pie o activar el paseo automático.

**El Show de Tapas.** Con **M** y **Paseo automático**, elige **Salada hacia El Punto** para ver el [bar a la izquierda y la terraza junto a la muralla](desarrollo/referencias/show-juego-0.32.1.jpg). El destino **El Show de Tapas** mira a la [fachada](desarrollo/referencias/show-fachada-0.32.1.jpg) desde el borde de la terraza. **Fuente Salada** conserva la vista hacia el arco.

**Plaza del Punto.** Pulsa **M**, busca **Rotonda** y elige **Paseo automático** para ver la [fuente y el togado](desarrollo/referencias/punto-foto-0.32.0.jpg) desde la avenida de Pascual Cervera. Busca **Moeve** para ver [la estación](desarrollo/referencias/punto-moeve-0.32.0.jpg) desde la avenida del Mar. Hay tres coches disponibles en la zona. Se puede rodear la plaza y pasar bajo la marquesina.

Desde [las mesas](desarrollo/referencias/show-mesas-0.32.1.jpg), sigue junto a la muralla y sube los cinco peldaños hasta la [Fuente Salada](desarrollo/referencias/pastora-fuente-0.31.0.jpg). La [escalinata del Arco de la Pastora](desarrollo/referencias/pastora-salada-0.31.0.jpg) gira hacia la casa blanca. Puedes subir por cualquiera de los lados y cruzar el arco hasta la plaza.

Busca **Álamo** o **Álamos** para recorrer la [calle adoquinada](desarrollo/referencias/alamos-jumesa-0.29.0.jpg) hacia Salada.

La versión 0.28.0 incorpora el **Arco de la Pastora** (Puerta de la Salada), con su doble arco de herradura, almenas y el paso escalonado entre Calle Salada y la Plaza de la Pastora. Búscalo en **M** como **Arco de la Pastora** o **Plaza de la Pastora**.

La versión 0.27.0 sustituye la misión 3 por **Visita iglesias**: visitar la iglesia de la Victoria, la iglesia de Santiago el Mayor y la portada de la Iglesia Mayor de Santa María la Coronada. Se desbloquea al completar **El paseo del fotógrafo**. El mapa incluye además el tramo mínimo de calles hasta el **Pabellón Barucio Caropo**; busca **Pabellón** en **M** y elige **Paseo automático**.

La versión 0.26.0 amplió el mapa por el noroeste. Se conservan sus encuadres históricos.

- La [antigua portada de la versión 0.26.0](desarrollo/referencias/santiago-portada-0.26.0.jpg) se representó por error en la plazuela. Se corrigió en la 0.38.0. [Vista nocturna](desarrollo/referencias/santiago-faroles-0.26.0.jpg).
- **Campanario de Santiago** te lleva a [la vista desde Herrete](desarrollo/referencias/santiago-herrete-0.26.0.jpg), junto a la esquina de Ortega.

Puedes rodear la iglesia a pie. El interior está cerrado.

Para ver la **portada de la Iglesia Mayor** desde la plaza, pulsa **M**, busca **Portada** y elige **Paseo automático**. La cámara se coloca en primera persona frente a la torre y la escalinata. Puedes subir los trece peldaños hasta la puerta, girarte para ver la plaza o entrar en la iglesia. [Vista de día](desarrollo/referencias/mayor-plaza-0.24.0.jpg) · [Vista de noche](desarrollo/referencias/mayor-noche-0.24.0.jpg)

Para ver la **Iglesia Mayor a través de la Puerta de Belén**, abre el mapa con **M**, busca **Vista de Belén** y elige **Paseo automático**. Al llegar, la cámara se coloca en primera persona. Avanza por Cilla para ver la fachada del rosetón.

En la **versión 0.30.0** el [vecino del patinete](desarrollo/referencias/patinete-alamo-0.30.0.jpg) lleva barba y bigote de tres días. Sale del [pie del Arco de la Pastora](desarrollo/referencias/patinete-pastora-0.30.0.jpg), recorre Salada, Álamo, Moritos y San Juan, rodea la [Alameda](desarrollo/referencias/patinete-alameda-0.30.0.jpg) y vuelve por las mismas calles. Si esperas en la entrada de San Juan desde la Alameda, lo verás llegar aproximadamente 1 minuto y 50 segundos después de empezar. Repite la vuelta cada 4 minutos y 36 segundos si tiene el paso libre.

La **calle Musulmanes** se ha recreado completa como plataforma única desde el cruce de Arrieros hasta su encuentro con **Calle Alcalá**, con pavimento de adoquín gris, aceras de losas claras, zócalos de sillería, faroles de pared y fachadas singulares. El mapa se ha ampliado hacia el sur e incluye las calles Visigodos, Cartaginenses, Alcalá, Vejer, Cigarra y otras. Busca **Musulmanes** en el mapa (tecla **M**) para llegar al tramo alto y verla cuesta abajo.

Para entrar en la **Plaza de Abastos**, busca **Abastos** en el mapa y elige **Paseo automático**. El acceso está en la calle San Juan. Pulsa **C** para ver el patio en primera persona.

Para visitar el **Monasterio de San Cristóbal y Santa Rita**, pulsa **M**, busca **Monjas de Abajo** y elige **Paseo automático**. El recorrido termina en San Juan, frente a la portada.

Para visitar la **iglesia de la Victoria**, busca **Iglesia de la Victoria** con **M** o toca la cruz del plano. Elige **Paseo automático** para llegar a la Plaza de la Cruz. Gira la cámara para ver el busto y los naranjos.

El reloj bajo el minimapa avanza automáticamente. Cada ciclo dura siete minutos de día y tres de noche. El reloj se pausa al abrir el mapa o un diálogo y al ocultar la pestaña.

**Jugar en línea:** https://antoniojpan.github.io/gta-medina/

El juego es un único archivo HTML autónomo (`index.html`, copia de `Medina.html`). Para continuar el proyecto, consulta el [índice del proyecto](INDICE.md) y el [README de desarrollo](desarrollo/README.md).

Más herramientas y juegos en [antoniojpan.github.io/tools](https://antoniojpan.github.io/tools/).

## Créditos

- Datos viarios y elementos urbanos © colaboradores de OpenStreetMap, bajo ODbL 1.0.
- Datos de edificios adaptados del Catastro INSPIRE (Dirección General del Catastro, Ministerio de Hacienda).
- Obra derivada de MDT02-cob2 2015-2021 [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/) [scne.es](https://www.scne.es/). Recorte, reproyección y adaptación de la [hoja 1069-II del IGN](https://centrodedescargas.cnig.es/CentroDescargas/detalleArchivo?sec=11275646).
- Three.js bajo licencia MIT.
