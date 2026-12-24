// Novedades del proyecto. Para añadir una entrada nueva, copia un objeto
// al principio de la lista: la web la destacará automáticamente.
window.MEDINA_NEWS = [
  {
    version: "0.59.0",
    date: "2026-12-24",
    tag: "Preguntas",
    title: "Revisión completa de las 390 preguntas",
    summary: "Se termina la revisión de la base del juego: todas las preguntas tienen enunciado completo, opciones o palabras clave, respuestas naturales aceptadas y pistas coherentes. El validador rechaza las opciones incorrectas aunque se parezcan mucho a la correcta.",
    bullets: [
      "Todas las respuestas largas de dificultad 2–4 llevan sus opciones originales incrustadas o variantes claras",
      "Corregidos fechas, siglos, abreviaturas, erratas, preguntas con imagen sin contexto y ambigüedades",
      "El validador rechaza opciones incorrectas cercanas («Siglo XIX» frente a «Siglo XX», años vecinos) y acepta variantes sin artículo, preposición o «siglo/año»",
      "Añadida la lista de opciones incorrectas originales a cada pregunta para blindar la respuesta"
    ]
  },
  {
    version: "0.58.0",
    date: "2026-12-24",
    tag: "Preguntas",
    title: "Primera tanda de preguntas revisadas",
    summary: "Se han corregido los 16 bloqueantes detectados en la revisión completa, se han mejorado todas las preguntas del nivel 1 y las de dificultad 1, y el validador acepta respuestas naturales sin la preposición o el artículo inicial. Las pistas generadas ya no dependen de recuentos imposibles.",
    bullets: [
      "Fechas legibles, fuera «Ambas son correctas» sin opciones y corregidas las erratas y respuestas canónicas rechazadas",
      "Preguntas del nivel 1 y de dificultad 1 con opciones y respuestas cortas: 320 acepta «Plaza de España», 335 acepta «árabe»…",
      "El validador acepta «Plaza de España» por «En la Plaza de España», «1898» por «En 1898» y variantes equivalentes",
      "Pistas y segundas pistas recalculadas sin contar preposiciones ni abreviaturas de forma engañosa"
    ]
  },
  {
    version: "0.57.2",
    date: "2026-12-24",
    tag: "Mapa",
    title: "Las zonas cerradas, en negro en el minimapa",
    summary: "El mapa circular de la esquina superior derecha ya no difumina las zonas cerradas: todo lo que queda fuera de La Alameda y alrededores se ve en negro opaco, con el borde dorado de la zona accesible. El plano grande mantiene el sombreado para seguir leyendo el callejero.",
    bullets: [
      "En el minimapa superior derecho, la parte no accesible del mundo se pinta en negro",
      "El borde dorado delimita la zona abierta del nivel 1",
      "El plano grande conserva el sombreado tenue y el resto de la interfaz no cambia"
    ]
  },
  {
    version: "0.57.1",
    date: "2026-12-24",
    tag: "Preguntas",
    title: "La Alameda y sus álamos, sin respuestas imposibles",
    summary: "La pregunta 321 ya no exige una frase larga y exacta: ahora plantea las opciones y acepta cualquier respuesta que mencione los álamos. Las pistas también se han reescrito para no indicar un número de palabras y letras que no ayudaba.",
    bullets: [
      "¿Por qué recibe La Alameda ese nombre? ahora ofrece las tres explicaciones posibles",
      "Se acepta «álamos», «Por los álamos» o cualquier frase que nombre los álamos que la rodean",
      "Las pistas descartan el alcalde y la persona llamada Alameda y señalan a los árboles"
    ]
  },
  {
    version: "0.57.0",
    date: "2026-12-24",
    tag: "Niveles",
    title: "Nivel 1: La Alameda y alrededores",
    summary: "El juego arranca en el nivel 1. Solo está abierta la zona de La Alameda, Plaza de España-Ayuntamiento y Plaza de Abastos, con un paquete de 10 preguntas de dificultad 1 situadas dentro de ella. El resto de la ciudad y de las preguntas queda bloqueado hasta los próximos niveles.",
    bullets: [
      "Zona 1 transitable: La Alameda, Plaza de España con el Ayuntamiento, Plaza de la Libertad y Plaza de Abastos",
      "10 preguntas fáciles del nivel 1, con preguntones y pistas dentro de la zona; las demás quedan bloqueadas",
      "El HUD y el cuaderno muestran Nivel 1 · La Alameda y X/10; el mapa sombrea las zonas cerradas"
    ]
  },
  {
    version: "0.56.1",
    date: "2026-12-24",
    tag: "San Juan de Dios",
    title: "San Juan de Dios ajustado a la foto",
    summary: "Corregidos los detalles que no cuadraban con la vista real: la fachada del instituto ya no tiene recortes, la torre pierde los sillares de esquina, el acerado tiene su escalón amarillo y la plaza suma tres árboles junto a la calzada, el arbolito en jardinera y el banco con alumnos sentados.",
    bullets: [
      "Instituto con fachada continua, sin el recorte antiguo del catastro",
      "Acera con recorte y línea amarilla; tres árboles en hilera junto al bordillo",
      "Banco con alumnos sentados, jardinera y torre encalada sin sillares"
    ]
  },
  {
    version: "0.56.0",
    date: "2026-12-24",
    tag: "San Juan de Dios",
    title: "San Juan de Dios como se ve desde la calle",
    summary: "La iglesia y el instituto se han ajustado a la vista real desde Calle San Juan de Dios: cubierta a cuatro aguas, torre encalada con sillares y campanario de ladrillo y azulejos, chapitel cerámico, árboles y farol en la plaza. El HUD muestra ahora X e Y en el suelo y Z como altitud.",
    bullets: [
      "Iglesia más fiel: cubierta a cuatro aguas, torre encalada, campanario y chapitel cerámico",
      "Árboles y farol doble en la plaza; instituto con ventanas y contraventanas más discretas",
      "Coordenadas visibles: X e Y son la proyección en el suelo y Z la altitud relativa"
    ]
  },
  {
    version: "0.55.0",
    date: "2026-12-23",
    tag: "San Juan de Dios",
    title: "San Juan de Dios y su iglesia, en 3D",
    summary: "El antiguo convento-hospital, hoy IES San Juan de Dios, y la iglesia de San Juan de Dios ya se levantan en el extremo noroeste, con plaza transitable desde Calle San Juan de Dios. Rosa te espera allí para preguntarte por el instituto.",
    bullets: [
      "Exteriores aproximados del instituto, los anexos y la iglesia, con torre de ladrillo y azulejos",
      "Plaza y apeadero transitables; el paquete visual se carga bajo demanda",
      "Rosa se traslada a San Juan de Dios y la pregunta 306 ya no revela el nombre"
    ]
  },
  {
    version: "0.54.2",
    date: "2026-12-23",
    tag: "Preguntas",
    title: "El instituto San Juan de Dios, sin depender de la foto",
    summary: "La pregunta de Rosa ya no dice «¿Qué lugar es este?»: ahora pregunta por el instituto que ocupa el antiguo convento-hospital de San Juan de Dios.",
    bullets: [
      "La pregunta 306 se entiende sin la fotografía original",
      "Se aceptan «Instituto San Juan», «Instituto San Juan de Dios» e «IES San Juan de Dios»",
      "Rosa sigue preguntándola desde la Alameda"
    ]
  },
  {
    version: "0.54.1",
    date: "2026-12-23",
    tag: "Preguntas",
    title: "La Fuente Salada, sin confusión con la rotonda",
    summary: "Miriam pregunta ahora por la Fuente Salada desde la propia fuente y las preguntas 305 y 330 explican que nace al pie de la muralla, junto al Arco de la Pastora.",
    bullets: [
      "Miriam se traslada de la rotonda del Punto a la Fuente Salada",
      "Las preguntas 305 y 330 ya no dicen «esta fuente» ni «la fuente de la imagen»",
      "Se aceptan «Fuente Salada», «La Fuente Salada» y «Fuente de la Salada»"
    ]
  },
  {
    version: "0.54.0",
    date: "2026-12-23",
    tag: "Castillo",
    title: "El molino del cerro del Castillo y Ana",
    summary: "Las ruinas del molino de viento ya se levantan en 3D en lo alto del cerro, junto al camino de subida, y Ana te espera allí para preguntarte qué era.",
    bullets: [
      "Torre cilíndrica de mampostería con corona rota, portillo al oeste, mechinales y cascotes",
      "Camino y rellano transitables entre el Paseo de las Civilizaciones y los depósitos",
      "Ana está junto al molino y sigue siendo quien pregunta por él"
    ]
  },
  {
    version: "0.53.1",
    date: "2026-12-23",
    tag: "Preguntas",
    title: "Preguntas más claras y cada lugar en su sitio",
    summary: "La pregunta de Ana sobre el molino del cerro del Castillo ya se entiende sin la foto, y las Caballerizas del Duque apuntan al edificio en lugar de a una escalera.",
    bullets: [
      "La pregunta 304 pregunta por la torre cilíndrica que se conserva en lo alto del cerro del Castillo",
      "Las Caballerizas del Duque son un destino propio, en el edificio, con su rótulo en el plano",
      "La escalera de la calle Arrieros se llama «Escalera de Arrieros» y ya no se confunde con las Caballerizas"
    ]
  },
  {
    version: "0.53.0",
    date: "2026-12-23",
    tag: "Patrimonio",
    title: "La muralla completa y las casas que faltaban",
    summary: "El casco antiguo se completa con la cerca medieval aproximada y las casas del Catastro que aún no estaban modeladas al norte de la Alameda.",
    bullets: [
      "Circuito completo de la muralla: Fuente Salada, Puerta de Jerez, el Postiguillo, Puerta del Sol, la iglesia Mayor, Belén, Tintoreros y Calle Muro",
      "96 casas del Catastro y doce calles nuevas del barrio de Santa María, con pavimento y paso practicable",
      "Restos aproximados de Puerta de Jerez, el Postiguillo y la Puerta de la Carnicería, con torres desmochadas"
    ]
  },
  {
    version: "0.52.2",
    date: "2026-12-23",
    tag: "Web",
    title: "La web se actualiza al momento",
    summary: "Los estilos, textos y novedades de la web de promoción se cargan con versión propia para evitar que el navegador muestre contenidos antiguos.",
    bullets: [
      "Recursos de la web versionados para refrescar la caché",
      "El service worker del juego deja de cachear la web de promoción",
      "Contenidos siempre al día al recargar"
    ]
  },
  {
    version: "0.52.1",
    date: "2026-12-23",
    tag: "Web",
    title: "Una galería más cuidada y textos para el jugador",
    summary: "La web de promoción estrena una galería más seleccionada y textos centrados en el reto y en los secretos por descubrir.",
    bullets: [
      "Galería sin imágenes provisionales ni pies de foto que no encajaban",
      "Portada, reto y hoja de ruta escritos pensando en quien va a jugar",
      "Nuevos secretos futuribles: viajar al pasado, el castillo y las cloacas romanas"
    ]
  },
  {
    version: "0.52.0",
    date: "2026-12-23",
    tag: "Reto",
    title: "¿Podrás descubrir todos sus secretos?",
    summary: "Descubre Medina estrena un nuevo reto: 390 preguntas para demostrar cuánto sabes del pueblo, con tres interiores visitables y una web renovada.",
    bullets: [
      "Un reto de 390 preguntas con tres activas, pistas y cuaderno",
      "Tres interiores visitables: Santa María, Santiago y la Victoria",
      "Bienvenida y web centradas en el reto y en los próximos secretos"
    ]
  },
  {
    version: "0.47.0",
    date: "2026-12-22",
    tag: "Marca",
    title: "«Un paseo jugable», nuevo subtítulo del proyecto",
    summary: "El proyecto estrena nuevo subtítulo: Medina Sidonia · Un paseo jugable. El cambio llega al juego, a la web, a los documentos, a la portada y al tráiler.",
    bullets: [
      "Nuevo subtítulo en la pantalla de inicio y el título del juego",
      "Portada y cierre del tráiler con «Un paseo jugable»",
      "Web de promoción y documentación actualizadas"
    ]
  },
  {
    version: "0.46.0",
    date: "2026-12-22",
    tag: "Web",
    title: "Nueva web de promoción del proyecto",
    summary: "El proyecto estrena una web propia para contar qué es Medina Sidonia · Un paseo jugable y comunicar sus novedades. Todavía no enlaza al juego: será el punto de encuentro hasta el lanzamiento.",
    bullets: [
      "Diseño adaptable a móvil, tableta y escritorio, sin dependencias externas",
      "Novedades, galería de rincones recreados y tráiler en un solo lugar",
      "Ficha técnica y hoja de ruta para seguir el desarrollo"
    ]
  },
  {
    version: "0.45.0",
    date: "2026-12-22",
    tag: "Juego",
    title: "Guardado persistente, ranuras y enlaces de partida",
    summary: "Ya no hay que empezar de cero: el juego guarda solo la partida principal y permite llevarla a otro navegador o dispositivo.",
    bullets: [
      "Pantalla de inicio con Continuar, Nueva partida y Cargar partida",
      "Cuatro ranuras, copias .json y códigos o enlaces MEDINA1…",
      "Aviso visible de guardado y migración de las partidas anteriores"
    ]
  },
  {
    version: "0.44.0",
    date: "2026-12-22",
    tag: "Mundo",
    title: "La Puerta del Sol y su plazoleta, remodeladas",
    summary: "Nueva recreación de la Puerta del Sol a partir de una fotografía histórica, con su arco de mampostería, el remate escalonado, la plazoleta empedrada en abanico y el tramo de muralla.",
    bullets: [
      "Arco de medio punto con dovelas, clave y jambas de sillería",
      "Dos escaleras transitables: la ancha frente a la casa encalada y la estrecha pegada al lienzo",
      "Línea amarilla, bolardos, jardineras, faroles y palmeras tras la muralla"
    ]
  },
  {
    version: "0.43.0",
    date: "2026-12-21",
    tag: "Mundo",
    title: "Convento de las Descalzas y Calle Alarcón",
    summary: "El convento de Jesús, María y José se ve ya por fuera con sus dos fachadas encaladas, los diez cañones apoyados en la pared y la cúpula ochavada sobre la cubierta.",
    bullets: [
      "Plazuela de las Descalzas pavimentada y amueblada",
      "Corredor peatonal por Calle Alarcón hasta la Puerta del Sol",
      "Nueva casa 801 recortada para encajar con la plazoleta"
    ]
  },
  {
    version: "0.40.0",
    date: "2026-12-21",
    tag: "Juego",
    title: "Descubre Medina: 390 preguntas originales",
    summary: "Las 390 preguntas jugables de TrivialMedina se convierten en misiones de respuesta corta. Los vecinos preguntan, dan pistas y conversan sin romper la cuarta pared.",
    bullets: [
      "Tres preguntas activas a la vez y cuaderno con tecla J",
      "Pistas de otros vecinos y respuestas con tolerancia de tildes y erratas",
      "57 viandantes con nombres, saludos y curiosidades locales"
    ]
  },
  {
    version: "0.39.0",
    date: "2026-12-21",
    tag: "Mundo",
    title: "Plazuela de Santiago nivelada, muro y bancos",
    summary: "La plazuela de poniente de Santiago el Mayor gana una plataforma de losas nivelada, muro de piedra, bancos y accesos desde Torreón y la calle baja.",
    bullets: [
      "Nuevos encuadres para la iglesia, el patio y el campanario",
      "Tres naves visitables y capilla del Nazareno",
      "Pavimento exterior adaptado al relieve del casco histórico"
    ]
  },
  {
    version: "0.36.0",
    date: "2026-12-20",
    tag: "Mundo",
    title: "El Cerro del Castillo, visitable",
    summary: "El castillo de Medina Sidonia se abre al paseo con pasarelas, foso, cisternas romanas y las torres del recinto amurallado.",
    bullets: [
      "Vista al foso, las cisternas y la muralla oeste",
      "Mirador del Cerro y pasarela de acceso",
      "Mirador del Cerro y pasarela de acceso al recinto"
    ]
  }
];
