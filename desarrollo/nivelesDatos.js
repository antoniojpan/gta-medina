// Datos del sistema de niveles. La versión 0.64.0 implanta el nivel 2
// (Calle San Juan e Iglesia de la Victoria), que se abre al resolver las
// 5 preguntas del nivel 1 (La Alameda y alrededores). Los niveles 3..9 y las
// expansiones quedan definidos en NIVELES.md y se añadirán en versiones
// posteriores.
import {PREGUNTAS_POR_NIVEL} from './nivelesPreguntas.js'
export const NIVEL_1={
 id:1,
 nombre:'La Alameda',
 zona:'La Alameda y alrededores',
 // Zona transitable del nivel 1: Alameda, Plaza de España y Ayuntamiento,
 // Plaza de la Libertad y Plaza de Abastos, con sus calles de enlace.
 polygon:[[-48,-82],[40,-82],[40,95],[-48,95]],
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
 lugares:['Portada de la Iglesia Mayor','Arco de Belén'],
 preguntas:[...PREGUNTAS_POR_NIVEL[3]],
 novedades:[
  'Nueva zona transitable: Arco de Belén, Calle Cilla y Plaza de la Iglesia Mayor',
  'Entorno de Santa María la Coronada y su interior visitable',
  'Patinete eléctrico: actívalo con el botón Patín o la tecla P; se desactiva al entrar en un edificio'
 ],
 pista:'Resuelve preguntas del nivel 3 para abrir el siguiente nivel.'
}
export const NIVELES=[NIVEL_1,NIVEL_2,NIVEL_3]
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
