// Cada pista se lee al preguntar o al resolver el paso anterior.
// Los tres grupos de viandantes se repiten para que no haya que perseguir a uno.
const ask=(person,hint,action)=>({type:'ask',person,hint,action})
const inspect=(place,hint,text,options,correct,retry)=>({type:'inspect',place,hint,text,options,correct,retry})
export const stories=[
 {
  id:'cometa',source:0,title:'La cometa de papel',question:'¿Por qué miras tanto al cielo?',
  summary:'A mi sobrina se le escapó una cometa hecha con un plano de Medina. El hilo iba dejando un rastro de papelitos.',
  steps:[
   ask('Carmen','Carmen encontró uno en la puerta de su pastelería. Pregúntale qué ponía.','¿Guardaste el papel de la cometa?'),
   inspect('Paraguas de Atahona','¡Mira, tiene un dibujo de los paraguas de Atahona! El hilo debe de haberse enganchado allí.',
    'Un hilo azul atraviesa la calle por encima de tu cabeza. Para soltar la cometa tienes que contar las hileras de paraguas. ¿Cuántas hay?',
    ['Dos','Tres','Cuatro'],1,'Mira hacia arriba y cuenta las filas a lo ancho de la calle. Puedes cerrar y volver a mirar.')
  ],ending:'Sueltas el tercer nudo y la cometa baja dando vueltas. En el reverso del plano pone «Si me pierdo, mira arriba».',reward:'Cometa de Medina'
 },
 {
  id:'eco',source:0,title:'El eco de la cuesta',question:'¿Dónde ensaya la comparsa?',
  summary:'Este año ensayamos sin instrumentos. Buscamos un sitio donde los pasos marquen el compás.',
  steps:[
   inspect('Escalera de las Caballerizas del Duque','Prueba en la escalera de las Caballerizas del Duque. Queremos que dos filas suban separadas sin perder el ritmo.',
    'Mira la subida. ¿Qué les servirá de guía a los dos grupos?',
    ['El pasamanos central','La hilera de árboles','Un muro entre los tramos'],0,'Fíjate en lo que recorre el centro de la subida.'),
   ask('Rafael','Hay sitio a ambos lados del pasamanos. Rafael lleva la lista de voces. Avísale del reparto.','¿Y si subimos cantando a ambos lados del pasamanos?')
  ],ending:'«¡Hecho! Las voces graves a la izquierda y las agudas a la derecha. Tú marcas la entrada».',reward:'Primer compás'
 },
 {
  id:'mantel',source:1,title:'La mesa de siempre',question:'¿Para quién es ese mantel bordado?',
  summary:'Mis padres vuelven a Medina por sus bodas de oro. Quiero ponerles la mesa donde se conocieron. En la foto solo se ve piedra detrás.',
  steps:[
   ask('Lola','Lola sale de fondo en la foto. Pregúntale dónde fue la merienda.','¿Reconoces a la pareja del mantel bordado?'),
   inspect('El Show de Tapas','¡Si les llevé yo las naranjas! Fue en El Show de Tapas. Busca las mesas que tienen la muralla a la espalda.',
    'Estás frente al bar. ¿Dónde extiendes el mantel de la foto?',
    ['Junto a la puerta del local','En mitad del paso de peatones','Al otro lado de la calle, junto al torreón'],2,'Busca la terraza de varias mesas. Detrás tiene que verse piedra.')
  ],ending:'El bordado encaja justo en la mesa. Al sentarse, los dos sacan del bolsillo la misma foto.',reward:'Foto de las bodas de oro'
 },
 {
  id:'postal',source:1,title:'Una postal sin firma',question:'¿Qué le falta a esa postal?',
  summary:'Mi abuelo dibujó dos vistas de Medina en una sola postal. Se ha borrado casi toda la tinta, pero quedan las siluetas.',
  steps:[
   inspect('Vista de Belén · Iglesia Mayor','La primera es la vista de Belén. Mira a través del arco y comprueba qué edificio asoma al fondo.',
    'El arco enmarca la subida. ¿Qué dibujas al fondo de la postal?',
    ['La Iglesia Mayor','La gasolinera','La Plaza de Abastos'],0,'Levanta la vista por encima de las casas blancas.'),
   inspect('Plaza del Punto','Al perfilar la torre aparece otra inscripción. «En la Plaza del Punto, dibuja al que nunca se marea».',
    'Los coches dan vueltas alrededor de la fuente. ¿Quién se queda quieto en el centro?',
    ['Un jinete','Un hombre con toga','Un músico'],1,'Mira la figura que se alza entre las columnas.')
  ],ending:'Al juntar los dibujos, los dos perfiles forman una M. Así firmaba el abuelo Manuel.',reward:'Postal de dos caras'
 },
 {
  id:'llaves',source:2,title:'Las llaves del horno',question:'¿De quién es ese llavero sin llaves?',
  summary:'Rafael me ha dejado el aro de su llavero. La llave del horno se soltó durante el reparto y ya va siendo hora de amasar.',
  steps:[
   ask('Rafael','Pregúntale a Rafael por su última parada antes de volver a la tienda.','¿Cuándo notaste que faltaba la llave del horno?'),
   inspect('Fuente Salada','Me agaché en la Fuente Salada para atarme el zapato. Oí un tintineo que bajaba peldaño a peldaño.',
    'Entre las piedras hay una llave con harina en los dientes y otra con una etiqueta de coche. ¿Cuál recoges?',
    ['La que lleva la etiqueta','La que tiene harina'],1,'La llave del horno se usa entre masa y masa.'),
   ask('Rafael','La llave aún huele a anís. Llévasela a Rafael antes de que se le pase la masa.','¿Probamos esta llave en el horno?')
  ],ending:'«¡Gira! Quédate con el primer rosco, que sin ti hoy no se enciende el horno».',reward:'Rosco de la primera hornada'
 },
 {
  id:'capitan',source:2,title:'El dorsal perdido',question:'¿Por qué falta un jugador en la foto?',
  summary:'El capitán llegó sin camiseta al partido. En la bolsa del equipo había tres dorsales y una nota del entrenador.',
  steps:[
   inspect('Pabellón Barucio Caropo','Dejaron la bolsa en el pabellón Barucio Caropo. Busca la nota para saber qué dorsal tenía reservado.',
    'La nota dice «El dorsal del capitán tiene dos cifras. Suman nueve y la segunda es el doble de la primera». ¿Qué camiseta sacas de la bolsa?',
    ['La del 36','La del 63','La del 48'],0,'Piensa en tres partes iguales. La primera cifra vale una parte y la segunda vale dos.')
  ],ending:'El capitán llega a tiempo para repetir la foto. Esta vez guarda una copia para ti.',reward:'Foto del equipo'
 },
 {
  id:'cesto',source:'Lola',title:'El cesto que volvió vacío',question:'¿Quién te devuelve los cestos vacíos?',
  summary:'Cada jueves me devuelven un cesto sin fruta y con un verso dentro. Hoy solo venía la primera mitad.',
  steps:[
   ask('Carmen','La letra es de Carmen. Pregúntale por el verso que empieza «Por donde bajan los pasos…».','¿Cómo sigue el verso del cesto?'),
   inspect('Calle Musulmanes','«…corre un río sin agua». Lo escribí mirando la calle Musulmanes cuesta abajo. Mira el suelo y busca el río.',
    'Las aceras claras bordean una franja. ¿Con qué se ha hecho el río del poema?',
    ['Con flores rojas','Con azulejos blancos','Con adoquines gris azulado'],2,'Mira el pavimento del centro, entre las dos bandas claras.'),
   ask('Lola','Ya puedes contarle a Lola qué río baja por la calle sin mojar a nadie.','¿Has visto alguna vez un río de adoquines?')
  ],ending:'«¡Conque era Carmen! Mañana le mando el cesto lleno de naranjas y el primer verso de mi respuesta».',reward:'Copla del cesto'
 },
 {
  id:'reloj',source:'Lola',title:'Una hora de más',question:'¿Por qué tienes dos horas de reparto?',
  summary:'Un cliente me ha mandado dos horas distintas para la misma entrega. Me juró que corregiría una al oír las campanas.',
  steps:[
   inspect('Campanario de Santiago','Acércate al campanario de Santiago. El cliente dejó allí un papel doblado con la hora buena.',
    'El papel dice «La primera campanada es a las ocho. La fruta, un cuarto de hora después». ¿Qué apuntas?',
    ['Las ocho y media','Las ocho y cuarto','Las ocho menos cuarto'],1,'Un cuarto de hora son quince minutos.'),
   ask('Lola','Apunta las ocho y cuarto y corrige con Lola la hoja de reparto.','¿Tachamos las otras horas y dejamos las ocho y cuarto?')
  ],ending:'«Menos mal. Con el otro horario me veía repartiendo sandías de madrugada».',reward:'Campanilla del reparto'
 },
 {
  id:'sello',source:'Carmen',title:'La carta de anís',question:'¿Por qué huele a anís esa carta?',
  summary:'Alguien me ha enviado una receta sin cantidades. En vez de firma lleva una huella de azúcar.',
  steps:[
   ask('Rafael','Rafael usa ese mismo papel para envolver. Pregúntale si conoce la receta.','¿Es tuya la carta que huele a anís?'),
   ask('Lola','¡La escribimos de niños! Yo puse dos partes de almendra. Lola se ocupaba de la miel.','¿Cuánta miel llevaba la receta de la carta?'),
   inspect('Ayuntamiento','Una parte de miel. Guardamos el molde en el Ayuntamiento para el concurso de dulces. Hay dos moldes, elige el de nuestra mezcla.',
    'En la tapa hay dos dibujos. Cada casilla representa una parte. ¿Cuál corresponde a la receta de Rafael y Lola?',
    ['Dos de almendra y una de miel','Una de almendra y dos de miel'],0,'Repasa las pistas de los dos comerciantes en el cuaderno.'),
   ask('Carmen','Con el molde de tres casillas ya puedes devolverle a Carmen la receta completa.','¿Probamos con el doble de almendra que de miel?')
  ],ending:'«¡Es la receta de la pandilla! La huella es mía. Debí de mandar la carta hace treinta años».',reward:'Molde de la pandilla'
 },
 {
  id:'farol',source:'Carmen',title:'Teatro de sombras',question:'¿Qué haces recortando cartón?',
  summary:'Esta noche hay teatro de sombras. Me falta el decorado para que se reconozca la entrada al pueblo.',
  steps:[
   inspect('Arco de la Pastora','Toma como modelo el Arco de la Pastora. La protagonista tiene que poder cruzar de un lado al otro.',
    'Apoyas el cartón en la rodilla. ¿Qué forma recortas para que la silueta pueda pasar?',
    ['Una pared sin huecos','Un arco abierto hasta el suelo','Una ventana alta'],1,'Imagina la figura caminando a ras del suelo.'),
   ask('Carmen','El recorte está listo. Lleva la plantilla a Carmen para el ensayo.','¿Encendemos el farol detrás de la plantilla?')
  ],ending:'«¡Mira quién cruza primero!» La sombra de un vecino en patinete atraviesa el arco a toda velocidad.',reward:'Entrada de primera fila'
 },
 {
  id:'cinta',source:'Rafael',title:'El color de la verbena',question:'¿Por qué hay lazos atados a las cajas?',
  summary:'Dos peñas me han pedido dulces para la verbena. Una quiere seis cajas y la otra cuatro. He perdido la lista con los colores.',
  steps:[
   ask('Lola','Lola preparó la fruta para las dos peñas. Pregúntale quién pidió más.','¿Qué peña hizo el pedido grande?'),
   inspect('La Alameda','Los del lazo verde pidieron dos cajas más que los del rojo. En la Alameda esperan las diez cajas.',
    'Tienes seis cajas en un montón y cuatro en el otro. ¿Cómo atas los lazos?',
    ['Seis rojos y cuatro verdes','Cinco de cada color','Seis verdes y cuatro rojos'],2,'El montón verde debe tener dos cajas más.')
  ],ending:'Las dos peñas se llevan su pedido y te dejan elegir el primer pasodoble de la noche.',reward:'Lazo de la verbena'
 },
 {
  id:'retrato',source:'Rafael',title:'Cuatro columnas',question:'¿A quién estás dibujando en la servilleta?',
  summary:'Quiero regalarle a mi hermana un dibujo de su primera tarde al volante. Solo recuerda una rotonda y cuatro columnas.',
  steps:[
   inspect('Plaza del Punto','Ve a la Plaza del Punto. Detrás de la fuente paró a repostar. Averigua qué nombre poner hoy en el dibujo.',
    'La servilleta tiene un rótulo antiguo tachado. Mira la estación junto a la rotonda. ¿Cómo se llama ahora?',
    ['Moeve','Cepsa','Repsol'],0,'Fíjate en el nombre de la estación del otro lado de la rotonda.'),
   inspect('Gasolinera Moeve','Al lado del rótulo de Moeve falta un detalle. Acércate a la estación para terminar el dibujo.',
    '¿Bajo qué estructura se detuvo el coche mientras repostaba?',
    ['Un arco de piedra','Una marquesina'],1,'Mira la cubierta que protege los surtidores.')
  ],ending:'Dibujas un coche diminuto bajo la marquesina. La conductora lleva las dos manos en el volante y una sonrisa de oreja a oreja.',reward:'Servilleta ilustrada'
 }
]
