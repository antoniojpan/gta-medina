// Datos y colisiones de las ruinas del molino de viento del cerro del Castillo.
// La torre ocupa la huella OSM 1320132839 (historic=tower), entre la Villa
// Vieja y la muralla exterior del Alcázar. El camino enlaza el final del
// Paseo de las Civilizaciones con el camino de servicio de los depósitos.
import {MOLINO_PATH} from './molinoRed.js'

const TAU=Math.PI*2
export const MOLINO={
 center:[267.06,-76.11],
 outer:3.62,
 wall:.92,
 segments:40,
 door:[19,20,21],
 path:MOLINO_PATH
}
export function molinoRadius(angle){
 return MOLINO.outer+.10*Math.sin(angle*3+.4)+.06*Math.sin(angle*5-.8)
}
const delta=TAU/MOLINO.segments
export const MOLINO_WALL=[]
for(let i=0;i<MOLINO.segments;i++){
 if(MOLINO.door.includes(i))continue
 const a0=i*delta,a1=(i+1)*delta,r0=molinoRadius(a0),r1=molinoRadius(a1)
 const ri0=r0-MOLINO.wall,ri1=r1-MOLINO.wall
 const [cx,cz]=MOLINO.center
 const at=(r,a)=>[cx+r*Math.cos(a),cz+r*Math.sin(a)]
 MOLINO_WALL.push({i,a0,a1,r0,r1,ri0,ri1,outer0:at(r0,a0),outer1:at(r1,a1),inner0:at(ri0,a0),inner1:at(ri1,a1)})
}

export function openMolinoPavement(openPavement){
 openPavement([MOLINO.path])
}

export function molinoCollision({poly}){
 for(const w of MOLINO_WALL)
  poly([w.outer0,w.outer1,w.inner1,w.inner0],.22,[],true,'Molino del cerro')
}
