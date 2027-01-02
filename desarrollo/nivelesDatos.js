// Niveles 1–9: la máscara de celdas abre la unión de sus zonas y cada nivel
// aporta su paquete de 5 preguntas curadas. La versión 0.71.0 implanta los
// niveles 4–9, que se abren en cadena al completar el nivel anterior.
import {PREGUNTAS_POR_NIVEL} from './nivelesPreguntas.js'
export const NIVEL_1={
 id:1,
 nombre:'La Alameda',
 zona:'La Alameda y alrededores',
 // Zona transitable del nivel 1: Alameda, Plaza de España y Ayuntamiento,
 // Plaza de la Libertad y Plaza de Abastos, con sus calles de enlace.
 polygon:[[-48,-82],[40,-82],[40,95],[-48,95]],
 // Punto de inicio y teletransporte del modo desarrollador (?dev=1&nivel=N).
 inicio:[2,4],
 lugares:['La Alameda','Ayuntamiento','Plaza de Abastos'],
 // Paquete de 5 preguntas curadas del nivel 1. Los IDs y su orden salen de la
 // columna «nivel» de preguntas.xlsx (generada a nivelesPreguntas.js): son
 // preguntas locales, autónomas y sin ambigüedad, pensadas para que las
 // pregunte un vecino y otro cercano pueda dar la pista.
 preguntas:[...PREGUNTAS_POR_NIVEL[1]],
 pista:'Resuelve preguntas del nivel 1 para abrir el siguiente nivel.'
}
export const NIVEL_2={
 id:2,
 nombre:'Calle San Juan e Iglesia de la Victoria',
 zona:'Calle San Juan e Iglesia de la Victoria',
 // Zona del nivel 2: corredor de Calle San Juan, Monasterio de San Cristóbal
 // y Santa Rita, Plaza de la Cruz, Iglesia de la Victoria y tramo oeste de
 // Calle Victoria. Se abre al completar las 5 preguntas del nivel 1 y linda
 // con la zona 1 en z = -82.
 polygon:[[-45,-200],[85,-200],[85,-82],[-45,-82]],
 inicio:[-14.4,-102.5],
 lugares:['Calle San Juan','Iglesia de la Victoria','Monasterio de San Cristóbal y Santa Rita'],
 preguntas:[...PREGUNTAS_POR_NIVEL[2]],
 novedades:[
  'Nueva zona transitable: Calle San Juan, Monasterio, Plaza de la Cruz e Iglesia de la Victoria',
  'Dr. Thebussem en Calle San Juan: consulta al busto para obtener la respuesta exacta de una pregunta abierta (se recarga cada 1 km)'
 ],
 pista:'Resuelve preguntas del nivel 2 para abrir el siguiente nivel.'
}
export const NIVEL_3={
 id:3,
 nombre:'La Iglesia Mayor y el Arco de Belén',
 zona:'La Iglesia Mayor y el Arco de Belén',
 // Zona del nivel 3: corredor de Calle Victoria desde el borde este de la
 // zona 2 (x = 85), Arco de Belén, Calle Cilla, Plaza de la Iglesia Mayor y
 // entorno de Santa María la Coronada. Se abre al completar el nivel 2.
 polygon:[[85,-150],[120,-190],[200,-180],[200,-95],[150,-60],[105,-60],[100,-80],[85,-95]],
 inicio:[151.9,-161.7],
 lugares:['Portada de la Iglesia Mayor','Arco de Belén'],
 preguntas:[...PREGUNTAS_POR_NIVEL[3]],
 novedades:[
  'Nueva zona transitable: Arco de Belén, Calle Cilla y Plaza de la Iglesia Mayor',
  'Entorno de Santa María la Coronada y su interior visitable',
  'Patinete eléctrico: actívalo con el botón Patín o la tecla P; se desactiva al entrar en un edificio'
 ],
 pista:'Resuelve preguntas del nivel 3 para abrir el siguiente nivel.'
}
export const NIVEL_4={
 id:4,
 nombre:'Convento de las Descalzas y Puerta del Sol',
 zona:'Convento de las Descalzas y Puerta del Sol',
 // Zona 4: Plazuela de las Descalzas, convento de las Monjas de Arriba,
 // corredor de Calle Alarcón, Puerta del Sol y plazoleta de la muralla.
 polygon:[[110,-175],[230,-175],[230,-360],[110,-360]],
 inicio:[166,-250],
 lugares:['Plazuela de las Descalzas','Convento de las Descalzas · Monjas de Arriba','Puerta del Sol'],
 preguntas:[...PREGUNTAS_POR_NIVEL[4]],
 novedades:[
  'Nueva zona transitable: Plazuela de las Descalzas, Convento de las Monjas de Arriba, Calle Alarcón y Puerta del Sol',
  'Nuevos rincones: el convento de Jesús, María y José y la plazoleta de la Puerta del Sol'
 ],
 pista:'Resuelve preguntas del nivel 4 para abrir el siguiente nivel.'
}
export const NIVEL_5={
 id:5,
 nombre:'Iglesia de Santiago',
 zona:'Iglesia de Santiago',
 // Zona 5: plazuela, atrio, iglesia, patio y campanario de Santiago el Mayor,
 // enlazada con Calle San Juan y Calle Herrete.
 polygon:[[-250,-195],[-25,-195],[-25,-315],[-250,-315]],
 inicio:[-184.19,-254.81],
 lugares:['Iglesia de Santiago','Plazuela de Santiago','Patio de Santiago','Campanario de Santiago'],
 preguntas:[...PREGUNTAS_POR_NIVEL[5]],
 novedades:[
  'Nueva zona transitable: Plazuela, iglesia, patio y campanario de Santiago el Mayor',
  'Puedes recorrer Calle Herrete, Calle Moritos y la plazuela hasta la portada de Santiago'
 ],
 pista:'Resuelve preguntas del nivel 5 para abrir el siguiente nivel.'
}
export const NIVEL_6={
 id:6,
 nombre:'El Castillo',
 zona:'El Castillo',
 // Zona 6: cerro del Castillo, fortificaciones, cisternas, muralla oeste,
 // molino de viento y calles de acceso desde la zona 3.
 polygon:[[88,-185],[335,-185],[335,140],[88,140]],
 inicio:[271,78],
 lugares:['El castillo','Molino del cerro del Castillo'],
 preguntas:[...PREGUNTAS_POR_NIVEL[6]],
 novedades:[
  'Nueva zona transitable: el Cerro del Castillo, sus fortificaciones, cisternas y el molino de viento',
  'Puedes subir al castillo y rodearlo por el foso, el mirador y la muralla oeste'
 ],
 pista:'Resuelve preguntas del nivel 6 para abrir el siguiente nivel.'
}
export const NIVEL_7={
 id:7,
 nombre:'Arco de la Pastora',
 zona:'Arco de la Pastora',
 // Zona 7: Calle Álamo desde el sur de Santiago, Arco de la Pastora, Fuente
 // Salada, El Show de Tapas, Calle Salada y Plaza del Punto.
 polygon:[[-170,-305],[-25,-305],[-25,-525],[-170,-525]],
 inicio:[-57.5,-389],
 lugares:['Arco de la Pastora','Fuente Salada','Plaza del Punto','El Show de Tapas'],
 preguntas:[...PREGUNTAS_POR_NIVEL[7]],
 novedades:[
  'Nueva zona transitable: Arco de la Pastora, Fuente Salada, Calle Álamo, El Show de Tapas y Plaza del Punto'
 ],
 pista:'Resuelve preguntas del nivel 7 para abrir el siguiente nivel.'
}
export const NIVEL_8={
 id:8,
 nombre:'El Caminillo',
 zona:'El Caminillo',
 // Zona 8: ruta larga desde la Plaza del Punto por la Avenida del Mar hasta
 // el Paseo de la Feria y el Pabellón Barucio Caropo. La zona se compone de
 // varias piezas unidas por una calle estrecha que rodea San Juan de Dios sin
 // abrir su conjunto, reservado al nivel 9.
 polygons:[
  [[-250,-480],[-100,-480],[-100,-700],[-250,-700]],
  [[-250,-650],[-190,-650],[-190,-865],[-250,-865]],
  [[-229.2,-839],[-231.5,-841.7],[-244.8,-861.2],[-251.3,-870.9],[-268.1,-896.3],[-269.7,-900.4],[-274.6,-922.6],[-277.5,-933.1],[-281.5,-947.4],[-285.7,-958],[-287.4,-961],[-286.2,-966.1],[-283.5,-967.9],[-281.4,-973.1],[-291.8,-976.9],[-292.5,-974.3],[-296.2,-970.9],[-298.4,-960.6],[-295.9,-953.8],[-291.9,-944],[-288.1,-930.1],[-285.2,-920],[-280.3,-897.6],[-277.5,-890.5],[-260.5,-864.9],[-254,-855],[-240.5,-835.3],[-237.4,-831.8]],
  [[-300,-968],[-150,-968],[-150,-1060],[-300,-1060]],
  [[-186,-480],[-75,-480],[-75,-665],[-186,-665]],
  [[-110,-480],[45,-480],[45,-830],[-110,-830]]
 ],
 inicio:[-238.5,-1001.5],
 lugares:['Pabellón Barucio Caropo','Parque El Caminillo','Paseo de la Feria'],
 preguntas:[...PREGUNTAS_POR_NIVEL[8]],
 novedades:[
  'Nueva zona transitable: Avenida del Mar, Paseo de la Feria, Pabellón Barucio Caropo y El Caminillo',
  'Parque El Caminillo en su ubicación real, junto al Arco de la Pastora y la Plaza del Punto, entre la Avenida del Mar y la Avenida de Pascual Cervera'
 ],
 pista:'Resuelve preguntas del nivel 8 para abrir el siguiente nivel.'
}
export const NIVEL_9={
 id:9,
 nombre:'Iglesia de San Juan de Dios y el Instituto',
 zona:'Iglesia de San Juan de Dios y el Instituto',
 // Zona 9: conjunto de San Juan de Dios, su iglesia, instituto, pabellón
 // oeste, anexo y plaza, al final de Calle San Juan de Dios.
 polygon:[[-385,-880],[-250,-880],[-250,-985],[-385,-985]],
 inicio:[-288,-912],
 lugares:['San Juan de Dios','Iglesia de San Juan de Dios','Instituto San Juan de Dios'],
 preguntas:[...PREGUNTAS_POR_NIVEL[9]],
 novedades:[
  'Nueva zona transitable: San Juan de Dios, su iglesia, el instituto y la plaza'
 ],
 pista:'Has completado todos los niveles disponibles.'
}
export const NIVELES=[NIVEL_1,NIVEL_2,NIVEL_3,NIVEL_4,NIVEL_5,NIVEL_6,NIVEL_7,NIVEL_8,NIVEL_9]
export const NIVEL_ACTUAL=1
export function enPoligono(ring,x,z){
 let inside=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [ax,az]=ring[i],[bx,bz]=ring[j]
  if((az>z)!==(bz>z)&&x<ax+(bx-ax)*(z-az)/(bz-az))inside=!inside
 }
 return inside
}
export function enNivel1(x,z){return enPoligono(NIVEL_1.polygon,x,z)}
export function enNivel2(x,z){return enPoligono(NIVEL_2.polygon,x,z)}
// Área de cada nivel (para las máscaras de celdas y el plano).
export function enZonaNivel1(x,z){return enNivel1(x,z)}
export function enZonaNivel2(x,z){return enNivel2(x,z)}
// Niveles desbloqueados según las preguntas completadas: el nivel 1 siempre;
// un nivel siguiente se abre cuando todas las preguntas de los anteriores
// están resueltas.
export function nivelesDesbloqueados(completadas=[]){
 const done=new Set(completadas),out=[]
 for(let i=0;i<NIVELES.length;i++){
  const previo= i===0 || NIVELES[i-1].preguntas.every(id=>done.has(id))
  if(!previo)break
  out.push(NIVELES[i].id)
 }
 return out
}
// Nivel activo: el primero desbloqueado que aún no está completo; si todos
// están completos, el último.
export function nivelActual(completadas=[]){
 const done=new Set(completadas)
 for(const nivel of NIVELES)if(!nivel.preguntas.every(id=>done.has(id)))return nivel
 return NIVELES[NIVELES.length-1]
}
