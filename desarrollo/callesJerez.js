// Paquete visual diferido de la conexión exterior entre la Puerta de Jerez y
// las calles que rodean El Caminillo (Calle Puerta de Jerez, Avenida de la
// Sierra, glorieta y Avenida de Andalucía hasta la Avenida de Pascual Cervera).
import * as T from 'three'
import {tiledSurface} from './sanjuan.js'
import {CALLES_JEREZ_PAVING} from './callesJerezDatos.js'

function asphaltTexture(paintTex){
 return paintTex(512,c=>{
  let seed=8811
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#5e5b57';c.fillRect(0,0,512,512)
  for(let i=0;i<180;i++){
   const x=r()*512,y=r()*512,w=18+r()*80,h=10+r()*28
   c.fillStyle=r()<.5?'#4f4d4a33':'#77736b33'
   c.beginPath();c.ellipse(x,y,w,h,r()*3,0,6.3);c.fill()
  }
  for(let i=0;i<3200;i++){
   c.fillStyle=r()<.5?'#2d2c2a55':'#b7b1a455'
   c.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)
  }
 },1)
}
export function buildCallesJerez({scene,height,spacing,paintTex}){
 const rings=CALLES_JEREZ_PAVING.map(r=>r.slice().reverse())
 const tex=asphaltTexture(paintTex)
 const m=tiledSurface({scene,height,spacing},rings,tex,.047,[0,0],[1,0])
 m.name='Pavimento · Calle Puerta de Jerez y conexión con El Caminillo'
 m.castShadow=false
 return {meshes:[m]}
}
