// Datos del sistema de niveles. La versión 0.57.0 implanta el nivel 1
// (La Alameda y su entorno inmediato: Plaza de España-Ayuntamiento y
// Plaza de Abastos). Los niveles 2..9 y las expansiones quedan definidos en
// NIVELES.md y se añadirán en versiones posteriores.
export const NIVEL_1={
 id:1,
 nombre:'La Alameda',
 zona:'La Alameda y alrededores',
 // Zona transitable del nivel 1: Alameda, Plaza de España y Ayuntamiento,
 // Plaza de la Libertad y Plaza de Abastos, con sus calles de enlace.
 // El resto de la ciudad queda cerrado hasta que existan los niveles siguientes.
 polygon:[[-48,-82],[40,-82],[40,95],[-48,95]],
 lugares:['La Alameda','Ayuntamiento','Plaza de Abastos'],
 // Paquete de 10 preguntas del nivel 1, ordenado por el orden original de
 // TrivialMedina. Todas son de dificultad 1 (las más fáciles) y su lugar
 // está dentro de la zona 1. Se han descartado las de dificultad 1 cuya
 // respuesta remite a zonas futuras (El Caminillo, Puerta del Sol) o cuyo
 // enunciado depende de una foto.
 preguntas:[311,320,321,335,338,345,360,371,372,390],
 pista:'Resuelve preguntas del nivel 1 para abrir el siguiente nivel.'
}
export const NIVELES=[NIVEL_1]
export const NIVEL_ACTUAL=1
export function enNivel1(x,z){
 const r=NIVEL_1.polygon
 let inside=false
 for(let i=0,j=r.length-1;i<r.length;j=i++){
  const [ax,az]=r[i],[bx,bz]=r[j]
  if((az>z)!==(bz>z)&&x<ax+(bx-ax)*(z-az)/(bz-az))inside=!inside
 }
 return inside
}
// Área del nivel 1 (para la máscara de celdas y el plano).
export function enZonaNivel1(x,z){return enNivel1(x,z)}
