// Rasante de Calle Muro: une la Plaza del Llanete con el Arco de la Pastora
// por el interior del recinto amurallado. El MDT deja escalones y lomas bajo
// una calle estrecha de casco antiguo; se sustituyen por una pendiente suave
// entre las cotas de ambos extremos, con transición lateral hacia el terreno.
import {roads} from './barrio.json'
const muro=roads.filter(r=>r.id===180537355).sort((a,b)=>b.p.length-a.p.length)[0].p
const segs=[]
let total=0
for(let i=1;i<muro.length;i++){
 const [ax,az]=muro[i-1],[bx,bz]=muro[i]
 const dx=bx-ax,dz=bz-az,L=Math.hypot(dx,dz)
 if(L>.001){segs.push({ax,az,dx,dz,L,s0:total,ux:dx/L,uz:dz/L});total+=L}
}
function nearest(x,z){
 let best=Infinity,bs=0
 for(const g of segs){
  const t=Math.max(0,Math.min(1,((x-g.ax)*g.dx+(z-g.az)*g.dz)/(g.L*g.L)))
  const px=g.ax+t*g.dx,pz=g.az+t*g.dz,d=Math.hypot(x-px,z-pz)
  if(d<best){best=d;bs=g.s0+t*g.L}
 }
 return [best,bs]
}
export function gradeMuro(adjust,height,spacing){
 const [ax,az]=muro[0],[bx,bz]=muro[muro.length-1]
 const h0=height(ax,az),h1=height(bx,bz)
 const xs=muro.map(p=>p[0]),zs=muro.map(p=>p[1])
 const minX=Math.min(...xs)-9,maxX=Math.max(...xs)+9,minZ=Math.min(...zs)-9,maxZ=Math.max(...zs)+9
 for(let x=Math.ceil(minX/spacing)*spacing;x<=maxX;x+=spacing){
  for(let z=Math.ceil(minZ/spacing)*spacing;z<=maxZ;z+=spacing){
   const [d,s]=nearest(x,z)
   if(d>8)continue
   const target=h0+(h1-h0)*s/total
   const blend=d<=3.5?1:Math.max(0,1-(d-3.5)/4.5)
   const h=height(x,z)
   adjust(x,z,h+(target-h)*blend)
  }
 }
}
