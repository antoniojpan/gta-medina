# Descubre Medina · preguntas originales de TrivialMedina

Guía del sistema de preguntas. Desde la versión 0.52.0 el juego se concentra **solo en las preguntas**: se retiraron los cinco sellos, los dos tutoriales (`El recado de Lola` y `El paseo del fotógrafo`) y los recados de espárragos, maceta, alfajores y monedero. Quedan el paseo, los vecinos, las 390 preguntas de Descubre Medina y sus pistas. Desde la versión 0.57.0 el juego arranca en el **nivel 1** con un paquete curado de **10 preguntas** de dificultad 1 dentro de La Alameda y alrededores; las demás quedan bloqueadas hasta que existan los niveles siguientes.

## De dónde salen las preguntas

**La fuente editable es el libro maestro [`preguntas.xlsx`](preguntas.xlsx), hoja «preguntas»**, con una fila por pregunta y columnas para el nivel, enunciado, respuesta canónica, respuestas aceptadas, descartes, pistas, dificultad, lugar, coordenadas e imagen. Las filas están agrupadas en bloques por la columna `nivel`: niveles 1–9 en el orden de sus paquetes y, al final, las preguntas «Sin asignar». Se edita con LibreOffice Calc o Excel y después se regenera `preguntas.js` con `python3 preparar_preguntas.py`; `npm test` y `npm run build` ya ejecutan ese paso antes de comprobar y compilar. El formato se explica en la hoja «instrucciones» del propio libro: alternativas separadas por `|` y palabras clave o respuestas compuestas entre corchetes con partes unidas por `+`, por ejemplo `[alameda] | [plaza+españa]`. El campo `orden` se calcula automáticamente ordenando por dificultad y luego por `id`. **No se edita `preguntas.js` a mano**: es generado y se sobrescribe.

El libro original se conserva sin modificar en `antiguo tridonia/TrivialMedina.xlsx` (391 filas de datos, fila 1 de cabecera) como fuente histórica; `importar_tridonia.py` puede extraerlo a `tridonia_original.json` con el número de fila de Excel como identificador. El libro maestro actual conserva esos identificadores y las 390 preguntas jugables con todas las correcciones:

- **390 preguntas jugables**: se descarta la fila 246, duplicado exacto de la 36. El original sigue teniendo las 391.
- **Sin opciones a la vista (0.61.0):** los enunciados no muestran alternativas. Las 180 preguntas que incrustaban las opciones originales se han reescrito para responderse de memoria, como las demás (por ejemplo, la 345 pregunta directamente por el término municipal más grande de Cádiz). Las opciones incorrectas originales se conservan en `descartes` para que el validador no las acepte.
- Las respuestas con varias partes se guardan como listas: deben aparecer todas, en cualquier orden.
- Cada pregunta conserva dificultad, lugar del juego y coordenadas. Las 20 preguntas con fotografía original se han llevado a lugares del modelo 3D (19 imágenes únicas; las filas 305 y 330 compartían URL). No se incrustan las fotos de Flickr: se usan solo como referencia local. En la versión 0.50.2 el enunciado de la fila 303 se corrigió a «¿Qué iglesia es esta?» porque en el juego se muestra el modelo 3D, no una foto; también se aceptan «Santa María la Coronada» y sus variantes.
- Cada pregunta recibe de forma determinista un vecino que la pregunta y otro distinto que da la pista. La pista descarta las dos opciones incorrectas originales y añade una ayuda de letra o número; hay una segunda pista más concreta.

## Cómo se juega

1. **Preguntas activas:** el cupo es de tres. Al hablar con un vecino que lleva un `?` dorado se escucha su pregunta y queda activa. Si ya hay tres, el vecino avisa y hay que responder o dejar una en espera desde el cuaderno.
2. **Pistas:** el `!` verde señala a quien puede dar una pista de una pregunta activa. El cuaderno indica su nombre y zona. Al hablar con esa persona se marca la pista recibida (hay dos niveles: descarte + inicial y una segunda ayuda).
3. **Responder:** pulsa `J` o abre el cuaderno, elige una pregunta activa y escribe la respuesta con el teclado. `Enter` envía. Se normalizan mayúsculas, tildes, signos, artículos iniciales y números escritos en cifra o palabra; se toleran errores leves según la longitud. En respuestas compuestas da igual el orden.
4. **Progreso:** en el nivel 1 cada acierto suma una completada, libera la siguiente pregunta del paquete y actualiza el contador `completadas/10`. El cuaderno separa activas, disponibles, completadas y pendientes. Las disponibles no muestran el enunciado hasta hablar con su vecino. Las preguntas fuera del paquete del nivel 1 no se muestran ni se pueden responder.
5. **Persistencia:** posición, orientación, cámara, coche, hora del ciclo, recorrido acumulado en kilómetros, preguntas activas/completadas y pistas se guardan en el formato v3 (`medina.partida.3.*`; el progreso de preguntas también en `medina.descubre.1`) y se retoman al volver. Las poses antiguas en zonas que aún no están abiertas se recolocan dentro del nivel 1. El HUD muestra el contador de kilómetros (`Recorrido · X,XX km`), que suma los desplazamientos a pie y en coche. El guardado se hace cada segundo y al ocultar o cerrar la página.

## Personajes

`ciudadanos.js` define 55 vecinos andadores repartidos por Medina (Alameda, San Juan, mercado, Belén, Mayor, Santiago, Victoria, Musulmanes, Pastora, Salada, Punto, castillo y pabellón) más los dos recorridos del mercado. `main.js` busca el hueco libre más cercano y reduce el radio si la ruta no cabe. Los comerciantes Lola, Carmen y Rafael siguen fijos en sus puestos. Los 55 nombres se reutilizan entre las 390 preguntas: cada vecino tiene varios papeles de interlocutor o pista. Si en un momento dado no tiene pregunta ni pista activa, sigue siendo interactivo: saluda según la hora del juego, cuenta una frase cotidiana y deja caer una curiosidad o duda local sobre un lugar o tema que aparecerá más adelante, sin mencionar juegos, preguntas ni respuestas; **Otra charla** rota el contenido.

## Comprobaciones y límites

`npm test` comprueba las 390 preguntas del banco, el paquete de nivel 1, el reparto de papeles, el normalizador de respuestas, las tres activas, la liberación de preguntas, las pistas, los 57 viandantes, el cuaderno, el bloqueo de la zona 1 y la restauración de todo el estado. Las vistas de la versión están en `referencias/descubre-*.jpg`. Las fotografías originales de Flickr no se distribuyen con el juego; si se quisieran mostrar directamente habría que confirmar su licencia o sustituirlas por capturas propias del modelo 3D.

## Créditos

Las preguntas proceden del proyecto original TrivialMedina de Antonio. Las imágenes referenciadas en el libro original tenían autores colaboradores (Julia Mesa, Teresa Gutierrez, María del Rocío Santiago Sánchez, Francisco Pérez Vélez, Trompiz Mota, Alejandro Martínez Gautier, Juana María Marchante García, Ahinoa Fernández, Paulina Morón Astorga, Pedro Aparicio Rivero, Rosa Llamas, Vero Alfonso Soler, Miriam Gutiérrez de la Flor, Daniel Acedo Castrillón y Lucía Espejo). No se han incluido en el repositorio.

## Niveles y zonas

El plan para organizar las preguntas en niveles consecutivos, con paquetes de diez preguntas, zonas bloqueadas hasta resolver cada nivel y códigos de nivel para continuar o depurar, está documentado en [NIVELES.md](NIVELES.md). **El nivel 1 está implantado desde la versión 0.57.0**: solo está abierta la zona de La Alameda y alrededores (polígono `[[-48,-82],[40,-82],[40,95],[-48,95]]`), con las 10 preguntas `[311,320,321,335,338,345,360,371,372,390]` de dificultad 1. El resto de niveles, los códigos de nivel, el patinete, el joystick táctil y las expansiones son plan futuro. La auditoría completa de las 390 preguntas de la base del juego, con los bloqueantes y propuestas de cambio, está en [REVISION_PREGUNTAS.md](REVISION_PREGUNTAS.md).
