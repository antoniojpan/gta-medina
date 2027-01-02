// Datos ligeros de la muralla urbana completa de Medina Sidonia.
// El trazado es aproximado: enlaza las puertas y los tramos documentados
// (Fuente Salada, Belén, Sol, Calle Muro y Calle Tintoreros) con las traseras
// de las casas y las calles del casco antiguo. Las calles nuevas proceden de
// OpenStreetMap y las casas que faltaban, del Catastro (INSPIRE BU 11023).
import trazado from './murallaTrazado.json'
import casas from './murallaCasas.json'
import red from './murallaRed.json'

export const MURALLA_TRAZADO=trazado
export const MURALLA_CASAS=casas
export const MURALLA_RED=red
export const MURALLA_ROADS=red.roads

// Puertas y postigos. Las tres puertas conservadas ya tienen modelo propio;
// aquí se añaden los restos aproximados de Jerez, el Postiguillo y la Carnicería.
export const puertaJerez=['Puerta de Jerez',-16.1,-532.9]
export const postiguillo=['Postiguillo',145.8,-398.7]
export const puertaCarniceria=['Puerta de la Carnicería',29.4,-231.6]
export const MURALLA_GATES=[
 {nombre:'Arco de la Salada',x:-65,z:-394,tipo:'existente',destino:null},
 {nombre:'Arco de Belén',x:130,z:-82,tipo:'existente',destino:null},
 {nombre:'Puerta del Sol',x:181.5,z:-338.5,tipo:'existente',destino:null},
 {nombre:'Puerta de Jerez',x:-17.4,z:-536.7,tipo:'restos',destino:puertaJerez},
 {nombre:'Postiguillo',x:149.4,z:-401.4,tipo:'postigo',destino:postiguillo},
 {nombre:'Puerta de la Carnicería',x:29.5,z:-238.9,tipo:'postigo',destino:puertaCarniceria}
]

// Torres desmochadas aproximadas sobre los tramos nuevos.
// [x, z, lado, altura, ángulo de la tangente en grados]
export const MURALLA_TORRES=[
 [-96.9,-456.5,4.4,4.6,52],[-54.2,-506.2,4.2,5.0,46],
 [18.5,-556.8,4.6,5.2,20],[74.8,-540.9,4.4,4.5,-50],[107.7,-484.5,4.2,4.8,-63],[130.9,-437.5,4.0,4.3,-65],
 [159.2,-384.4,3.6,3.8,-60],
 [224.9,-286.7,4.4,4.5,-81],[232.0,-217.8,4.2,4.8,-90],[231.6,-190.0,4.0,4.4,-92],
 [92.6,-185.1,4.4,4.6,118],[51.8,-233.0,4.0,4.0,165],
 [-15.9,-289.1,4.4,4.8,122],[-34.2,-330.3,4.2,4.4,117],[-50.2,-362.7,4.0,4.1,117]
]

// Restos que aún se ven hoy en el casco antiguo (2027). El resto de lienzos
// nuevos son reconstrucciones para 1492: en el presente están tapados por
// casas, embutidos en ellas o destruidos. En Calle Muro solo quedan algunos
// tramos cortos visibles; el resto del recorrido queda oculto.
export const MURALLA_RESTOS=[
 {nombre:'Calle Muro · tramo de la Pastora',altura:2.0,puntos:[[-63.75,-385.94],[-63.47,-384.04],[-54.78,-371.32]]},
 {nombre:'Calle Muro · tramo central',altura:1.4,puntos:[[-34.47,-330.74],[-31.04,-324.11]]},
 {nombre:'Calle Muro · tramo del Llanete',altura:1.2,puntos:[[22.8,-239.9],[20.9,-242.9],[19.5,-245.1]]}
]

export const MURALLA_LABELS=[
 ['Puerta de Jerez',-21,-539,-35],['Postiguillo',144,-405,30],['Carnicería',26,-242,-55],
 ['San Agustín',45,-409,48],['Correo',-5,-352,-65],['Resbala',-18,-437,42],
 ['Portería',72,-416,42],['Monjas Viejas',103,-431,-45],['Alonso Picazo',55,-334,-28],
 ['Ntra. Sra. de la Paz',119,-313,-40],['Desconsuelo',40,-457,-20],
 ['Cervantes',41,-291,-38],['Mateo de Guevara',8,-393,-48]
]

// Distancia aproximada a cualquier tramo del circuito para cargar el paquete
// visual solo cuando el jugador se acerca al casco antiguo.
const SEG=[]
for(const tr of trazado.tramos)for(let i=1;i<tr.puntos.length;i++)SEG.push([tr.puntos[i-1],tr.puntos[i]])
export function distanciaMuralla(x,z){
 let best=Infinity
 for(const [[ax,az],[bx,bz]] of SEG){
  const dx=bx-ax,dz=bz-az,d=dx*dx+dz*dz||1
  const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/d))
  const q=(ax+t*dx-x)**2+(az+t*dz-z)**2
  if(q<best)best=q
 }
 return Math.sqrt(best)
}

// Desplazamiento lateral de una polilínea, reutilizado por la colisión y por
// la geometría para que ambas coincidan.
export function desplazarPolilinea(puntos,mitad){
 const left=[],right=[]
 for(let i=0;i<puntos.length;i++){
  const [x,z]=puntos[i]
  let ax=0,az=0
  if(i>0){const [px,pz]=puntos[i-1],dx=x-px,dz=z-pz,L=Math.hypot(dx,dz)||1;ax+=dx/L;az+=dz/L}
  if(i<puntos.length-1){const [nx,nz]=puntos[i+1],dx=nx-x,dz=nz-z,L=Math.hypot(dx,dz)||1;ax+=dx/L;az+=dz/L}
  const L=Math.hypot(ax,az)||1,tx=ax/L,tz=az/L
  const nx=tz,nz=-tx
  left.push([x+nx*mitad,z+nz*mitad])
  right.push([x-nx*mitad,z-nz*mitad])
 }
 return {left,right}
}
