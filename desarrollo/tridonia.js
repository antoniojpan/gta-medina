import {preguntas} from './preguntas.js'

// Cada folio reúne dos parejas de preguntas. El segundo lugar solo se revela
// al acertar las dos primeras. Los comerciantes pueden hacer de testigos.
export const series=[
 {id:'miel',title:'La libreta de Lola',color:'#f9ba4e',dye:'Miel',symbol:'M5 10 12 6l7 4v8l-7 4-7-4z M12 6V2 M5 10l-3-2 M19 10l3-2 M8 12l4-2 4 2v4l-4 2-4-2z'},
 {id:'plaza',title:'El archivo de la plaza',color:'#63cfcd',dye:'Turquesa',symbol:'M2 21h20 M4 21V9h16v12 M2 9l10-6 10 6 M8 21v-7a4 4 0 0 1 8 0v7 M12 6v1'},
 {id:'llave',title:'Las llaves de la muralla',color:'#eb966a',dye:'Terracota',symbol:'M9 13a5 5 0 1 1 3-3L22 20l-3 2-2-2 1-2-2-2-2 1z M7 7h1'},
 {id:'luz',title:'La noche de las campanas',color:'#c6a9ff',dye:'Lavanda',symbol:'M3 18h18l-3-5V9a6 6 0 0 0-12 0v4z M10 21h4 M12 2V1 M9 10V9q0-3 3-3'},
 {id:'asido',title:'La partida de Asido',color:'#92cc8c',dye:'Oliva',symbol:'M3 3h18v18H3z M9 3v18 M15 3v18 M3 9h18 M3 15h18 M5 6h2 M17 18h2 M11 12h2'},
 {id:'tinta',title:'Cartas sin remite',color:'#7eb9fa',dye:'Añil',symbol:'M2 5h20v14H2z M2 5l10 9L22 5 M2 19l7-8 M22 19l-7-8'},
 {id:'balcon',title:'El último pliego',color:'#ffdc76',dye:'Oro',symbol:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z'}
]
// El orden visual no determina los requisitos ni los identificadores guardados.
// Cada tomo enumera sus propios capítulos. El desenlace pertenece al primer álbum.
const order={
 miel:['papel','copla','jueves','piti'],
 plaza:['esquinas','piso','padron','privilegio'],
 llave:['boveda','espiga','brujula','muro'],
 luz:['planta','marmol','partituras','ventanas'],
 asido:['cerro','delfin','losas','foro'],
 tinta:['telon','lacrado','seudonimo','reparto'],
 balcon:['fin']
}
const files=[]
// Identificador, quién ofrece el encargo, conversación, dos escenas, recuerdo y desenlace.
function page(id,source,title,question,summary,a,b,reward,ending){
 files.push({id,source,title,question,summary,scenes:[a,b],reward,ending})
}
const hall='Ayuntamiento',square='La Alameda',market='Plaza de Abastos',mayor='Portada de la Iglesia Mayor',
 belen='Arco de Belén',pastora='Arco de la Pastora',stairs='Escalera de las Caballerizas del Duque',
 plaza='Plaza de la Iglesia Mayor',santiago='Iglesia de Santiago',tower='Campanario de Santiago',
 salada='Fuente Salada',arch='Pasadizo del Ayuntamiento',castle='El castillo'

page('papel','Lola','Papel de estraza','¿Por qué guardas esos envoltorios?',
 'Mi abuela apuntaba las recetas en papeles de tienda. Quiero imprimir su libreta, pero me faltan los títulos.',
 ['Rafael','Rafael todavía usa aquel papel. Pregúntale por el primer dulce.',300,338],
 ['Carmen','Rafael reconoce el pliegue. Carmen tiene la otra mitad del papel, la del tarro negro.',335,374],
 'La primera receta','Carmen pega las dos mitades con una gota de miel. Bajo la mancha aparece la letra de la abuela.')
page('copla',1,'Una copla en la balanza','¿Cómo se canta una lista de la compra?',
 'Hay un verso en el reverso de la receta. Los vendedores cantaban cada producto y la gente contestaba a coro.',
 ['Lola','Lola sabe el arranque de la copla. Pídele que te dé el tono.',375,377],
 [market,'Desde el centro del mercado contesta el último puesto. Completa la rima del pregón.',376,351],
 'El pregón del mercado','«¡Trampuchero, frutero!» Hasta Lola se ríe. El estribillo habla de dos mercados que nunca coincidieron.')
page('jueves','Carmen','Los dos mercados','¿Puede haber dos mercados en la misma canción?',
 'En un verso se compra bajo techo y en el otro a la sombra de una iglesia. Ayúdame a ponerlos en orden.',
 [market,'Empieza por la Plaza de Abastos. Busca la fecha de la entrada y el nombre de la antigua huerta.',64,278],
 [plaza,'El verso más antiguo lleva hasta la plaza de la Iglesia Mayor. Consulta allí la ficha del mercado de Alfonso X.',99,272],
 'El calendario del jueves','Al doblar el calendario se transparenta el programa de una fiesta. Alguien ha tachado el lugar de reunión.')
page('piti','Lola','El menú de Carnaval','¿Qué servimos al terminar el pasacalles?',
 'La última hoja es un menú para los músicos. Hay dos direcciones y una sola mesa reservada.',
 [square,'Lleva los dos programas a la Alameda. Compara los nombres de la plaza y las fechas.',19,326],
 ['Rafael','Rafael guardó una entrada entre los programas. Pídele el nombre de la asociación y del teatro.',200,315],
 'La libreta encuadernada','Los músicos estrenan la copla mientras Lola reparte dulces. Tu nombre queda en la primera página, junto al de la abuela.')

page('esquinas',0,'La plaza de dos caras','¿Por qué la misma casa tiene dos direcciones?',
 'El archivero quiere ordenar unas fotos del Ayuntamiento. Una muestra los balcones y otra una plaza que no reconoce.',
 [hall,'Ve al Ayuntamiento y orienta la foto de la fachada. Averigua qué queda a su espalda.',320,390],
 [square,'En la Alameda hay un plano con una piedra de molino dibujada. Úsalo para fechar la segunda foto.',23,321],
 'Plano de la Muela','Las dos fotos se tomaron desde lados opuestos del mismo edificio. En el sobre queda un dibujo al que le falta un piso.')
page('piso','Rafael','El piso fantasma','¿Por qué a este dibujo le falta una planta?',
 'Un aprendiz dibujó la casa consistorial dos veces. El segundo dibujo es más alto y el maestro lo dio por bueno.',
 [arch,'En el pasadizo del Ayuntamiento, despliega el primer plano y lee la firma del maestro.',27,83],
 [hall,'Sal a la fachada del Ayuntamiento. Compara el piso de arriba con el segundo plano y revisa el uso de la sala.',89,371],
 'La tercera planta','El aprendiz tenía razón. Los planos eran de épocas distintas. Una cifra al dorso parece el número de un legajo.')
page('padron','Carmen','La cuenta del copista','¿Qué es ese número escrito a lápiz?',
 'El copista dejó una suma a medias. Si no cuadra, una caja de documentos se quedará fuera del catálogo.',
 [hall,'Empieza por el Ayuntamiento. Identifica el archivo y la antigüedad de su colección.',105,67],
 ['Lola','Lola conoce la letra del copista. Llévale los subtotales del padrón de 1747.',96,97],
 'La última línea del padrón','Cuadra hasta el último vecino. En el fondo de la caja aparece una cinta para sujetar un privilegio real.')
page('privilegio',0,'El pliego del rey','¿Qué documento merece una cinta de seda?',
 'La exposición abre mañana. Alguien mezcló el título de ciudad con dos reconocimientos posteriores.',
 ['Rafael','Rafael encontró la fecha y la inicial de un rey en el pliego. Pregúntale por la firma.',77,108],
 [hall,'Ya puedes ordenar las dos distinciones restantes en la fachada del Ayuntamiento.',275,196],
 'La cinta del archivo','La cinta vuelve al privilegio y se abren las puertas de la exposición. El archivero te entrega la primera copia del catálogo.')

page('boveda',1,'La llave de agua','¿Qué abre una llave cubierta de sal?',
 'Un manojo de llaves apareció envuelto en un plano de la muralla. Cada llave lleva una palabra grabada.',
 [salada,'Busca en la Fuente Salada una palabra que también sirviera de nombre a una puerta.',28,127],
 [pastora,'Sube al Arco de la Pastora. Compara el dibujo de la bóveda y la figura que vigila la entrada.',84,367],
 'Llave de la Salada','El dibujo encaja en el arco. De otra llave cuelga una espiga seca.')
page('espiga',2,'La espiga de hierro','¿Qué pinta una espiga en una llave?',
 'Los dientes de la segunda llave tienen forma de granos. Bajo el óxido se adivina una estrella.',
 [belen,'Ve al Arco de Belén. Identifica la imagen de la puerta y su nombre anterior.',365,95],
 ['Calle Cilla','En la calle Cilla, compara la espiga con dos nombres de calle del viejo callejero.',13,52],
 'Llave del granero','En la funda del granero hay un disco con tres ranuras. Una tiene grabado un sol.')
page('brujula','Carmen','Una brújula de latón','¿Por qué esta brújula solo marca el amanecer?',
 'El disco gira sobre el plano de las puertas. Para fijarlo hacen falta una orientación y el nombre de una reina.',
 ['Calle Levante','Gira el disco en la calle Levante. Lee las tres puertas y busca dónde amanece.',358,366],
 ['Calle Torreón','La aguja señala la calle Torreón. Allí puedes leer la ficha de Doña Blanca y contar las entradas del mapa antiguo.',164,30],
 'El disco orientado','Con el disco en posición, dos muescas vacías señalan las entradas que se perdieron.')
page('muro',1,'Las dos muescas','¿Y si faltan dos puertas en el dibujo?',
 'Las llaves que sobran no tienen cerradura. Quiero colocarlas sobre el plano antes de enmarcarlo.',
 ['Plaza del Llanete de los Herederos','En el Llanete de los Herederos, coteja los nombres de las puertas desaparecidas.',187,42],
 ['Calle Muro','Sigue el trazo hasta la calle Muro. Busca el origen de los nombres del muro y de la plaza vecina.',257,268],
 'El llavero de la muralla','Colocas las llaves en las dos muescas. Al cerrar el marco, el plano muestra tanto las puertas que quedan como las ausentes.')

page('planta','Carmen','El dibujo de la corona','¿Para qué quieres una iglesia de papel?',
 'El coro prepara una maqueta iluminada para su concierto. La pieza central es una corona recortada.',
 [plaza,'Desde la plaza de la Iglesia Mayor, identifica el templo que va a llevar la corona.',34,173],
 [mayor,'Ante la portada de la Iglesia Mayor, despliega la plantilla y averigua qué contorno recortar.',178,94],
 'La nave de papel','Al levantar los muros, la luz dibuja una cruz en la mesa. Quedan tres huecos en la fachada.')
page('marmol',0,'Tres nichos vacíos','¿Quién falta en la fachada de la maqueta?',
 'Las figuras de la portada venían en una caja sin etiquetas. Han mezclado las de fuera con una talla del interior.',
 [mayor,'Acércate a la portada de la Iglesia Mayor con la ficha del escultor. Separa las figuras de mármol.',93,281],
 ['Vista de Belén · Iglesia Mayor','Desde la vista de Belén se distingue la torre. Termina las etiquetas pendientes del inventario.',161,103],
 'La fachada de mármol','Las tres figuras encajan. Un músico deja dos partituras de épocas distintas junto a la maqueta.')
page('partituras',2,'Música a dos voces','¿Para qué coro es cada partitura?',
 'Una partitura lleva un dibujo de un convento y la otra el perfil de una iglesia. Hay que devolverlas antes del ensayo.',
 ['Monasterio de San Cristóbal y Santa Rita','Busca el monasterio de San Cristóbal y Santa Rita. Identifica el nombre popular y el estilo del edificio.',245,154],
 [santiago,'La otra partitura corresponde a la iglesia de Santiago. Lee la fecha y el estilo de su ficha.',234,266],
 'El dúo recuperado','Las dos melodías entran juntas. Al final del pentagrama alguien dibujó una ventana encendida.')
page('ventanas','Carmen','Una luz por ventana','¿Cuándo encendemos la maqueta?',
 'Los músicos quieren dedicar el concierto a quienes iluminaron sus casas una noche de diciembre.',
 [tower,'Empieza en el campanario de Santiago y completa los nombres de la dedicatoria.',323,352],
 ['Carmen','Carmen ha encontrado el programa de aquella noche. Pregúntale por la fecha y el gesto de los vecinos.',139,140],
 'El farol del coro','La maqueta se ilumina desde dentro. Con el último acorde, las ventanas de papel proyectan todo el pueblo en la pared.')

page('cerro',2,'La ficha de barro','¿Has visto una ficha de juego con cara de mujer?',
 'Un grupo de chavales quiere reconstruir una partida romana. Solo tienen una ficha de barro y el dibujo de un cerro.',
 [castle,'Sube al castillo. Identifica el cerro y cuenta las capas del dibujo arqueológico.',2,244],
 ['Calle Romanos','En la calle Romanos, compara la ficha con el catálogo de retratos y fortalezas.',241,111],
 'Ficha de Livia','Livia será la primera jugadora. En el reverso de su ficha se adivina la cola de un animal.')
page('delfin','Rafael','La moneda que nada','¿Por qué hay una aleta en esta moneda?',
 'Para elegir quién empieza, los niños quieren lanzar una réplica de una moneda. Falta grabar una de las caras.',
 ['Calle Fenicios','Ve a la calle Fenicios. En el calco hay un nombre romano y un animal marino de otra época.',38,130],
 ['Calle Sidón','Un segundo calco en la calle Sidón permite separar la ficha de la moneda de la de la ciudad.',131,291],
 'El delfín de cobre','Sale delfín. Ahora hace falta un tablero. En el borde de la mesa se lee «Álamo».')
page('losas',1,'Una partida en la calle','¿Se puede jugar sobre una calzada?',
 'Hay unas casillas grabadas en la copia de una losa. Para completar el tablero hay que averiguar de dónde salió.',
 ['Calle Álamo','Busca la calle Álamo. Abre la ficha del hallazgo que se hizo bajo la calle.',128,289],
 ['Calle de la Salada','Lleva el dibujo a la calle de la Salada. Allí está la segunda hoja con la escala y el nombre latino.',242,114],
 'Tablero de piedra','Las dos hojas forman el tablero. Una línea azul cruza por debajo de las casillas y desemboca en la última prueba.')
page('foro',2,'El río bajo el tablero','¿Por dónde corre esa línea azul?',
 'La última jugada va desde una galería hasta el foro. El jugador que acierte el recorrido podrá guardar el tablero.',
 [pastora,'Usa el dibujo de la bóveda de la Pastora para reconocer la galería subterránea de la ficha.',355,198],
 [square,'Sigue la línea del tablero hasta la Alameda. Completa la cronología y busca el foro en el plano de Tridonia.',39,85],
 'El tablero de Asido','La ficha cruza la última casilla. Los chicos te nombran árbitro y dejan que otro grupo empiece una partida.')

page('telon','Rafael','Una entrada para caballos','¿Por qué hay una herradura en la entrada del teatro?',
 'Ha llegado una carta sin remite con dos entradas. El escenario tiene olor a paja y el telón lleva una corona.',
 [stairs,'Busca la escalera de las Caballerizas del Duque. Compara el nombre y la fecha con la entrada.',33,235],
 ['Calle Comedias','En la calle Comedias, lee los dos programas y averigua qué se hacía en el edificio.',12,364],
 'La entrada de patio','En el patio hay un sobre lacrado. El escudo es de la misma casa que figura en la entrada.')
page('lacrado',0,'La carta de los Guzmanes','¿A qué generación va dirigida la carta?',
 'El sobre nombra a un duque, pero el secretario mezcló al primero con el séptimo. Hay que separar los documentos.',
 ['Calle Ducado de Medina-Sidonia','En la calle Ducado de Medina-Sidonia, identifica al primer titular y la fecha de la concesión.',118,269],
 ['Plazuela de las Descalzas','En la plazuela de las Descalzas, lee el segundo sello y la orden de embarque.',169,353],
 'El lacre ducal','El duque correcto recibe su papel en la obra. El narrador ha firmado con un nombre de médico.')
page('seudonimo','Lola','El médico que escribía','¿Es de verdad médico el autor del guion?',
 'Un escritor ha enviado un libreto a nombre de un doctor. El cartero solo reconoce el nombre antiguo de la calle.',
 ['Calle Doctor Thebussem','En la calle Doctor Thebussem, descifra la firma del escritor y la dirección que sustituyó a Tapia.',203,349],
 ['Calle San Juan','En San Juan, consulta la ficha de la Gacetilla Notarial para reconstruir el ambiente de la obra.',215,216],
 'La pluma del doctor','Ya conoces el nombre que irá en el programa. Queda una bolsa de cartas que nadie ha sabido repartir.')
page('reparto','Rafael','El último reparto','¿Qué hacemos con las cartas sin entregar?',
 'La bolsa contiene cuatro direcciones antiguas. Si las desciframos, todos los invitados llegarán al estreno.',
 ['Calle Misericordia','En la calle Misericordia, abre los sobres con una cama y una picota dibujadas.',152,263],
 ['Calle Cuna','Pasa a la calle Cuna. Las dos cartas restantes llevan un ojo y unos barrotes en lugar de sellos.',175,46],
 'La cartera del estreno','El patio se llena. Cuando cae el telón, los actores te lanzan desde el escenario una última carta de agradecimiento.')

page('fin','Lola','La firma que faltaba','¿Por qué han dejado una página en blanco?',
 'Seis historias, seis firmas y un hueco. Los vecinos quieren que escribas el título de la portada que han preparado entre todos.',
 [hall,'Al pie del Ayuntamiento encontrarás los hilos para la cubierta y la primera palabra del título.',312,339],
 [castle,'Sube al castillo con la cubierta. Desde arriba podrás completar la dedicatoria mirando hacia la bahía.',328,346],
 'Cronista de Medina','Abres el libro. Están la receta de Lola, la plaza, las llaves, el farol, el tablero y las cartas. En el hueco, con seis letras distintas, han escrito «Gracias por preguntar». La gorra de oro es tuya.')

// La fila conserva la relación con el original, incluso si se reordena el álbum.
export const episodes=files.map(f=>{
 const book=series.find(b=>order[b.id].includes(f.id))
 const chain=order[book.id],index=chain.indexOf(f.id)
 const requires=f.id==='fin'?['miel','plaza','llave','luz','asido','tinta'].map(key=>order[key].at(-1)):
  index?[chain[index-1]]:[]
 const steps=f.scenes.flatMap(([where,lead,...rows])=>rows.map((row,k)=>{
  const [text,options,correct,retry]=preguntas[row]
  const person=['Lola','Rafael','Carmen'].includes(where)?where:null
  const hint=k?'Queda otra pregunta en esta misma ficha.':lead
  return {type:person?'ask':'inspect',person,place:person?null:where,action:'¿Me ayudas con «'+f.title+'»?',row,hint,text,options,correct,retry}
 }))
 return {...f,steps,book,after:requires,chapter:index+1}
})
export const folios=series.map(book=>order[book.id].map(id=>episodes.find(m=>m.id===id)))
export const answered=(store,m)=>store.has(m.id)?m.steps.length:store.progress(m.id)
export const totalCards=episodes.reduce((n,m)=>n+m.steps.length,0)
export const score=store=>episodes.reduce((n,m)=>n+answered(store,m),0)
export const emblem=book=>'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="'+book.color+'" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+book.symbol+'"/></svg>'
