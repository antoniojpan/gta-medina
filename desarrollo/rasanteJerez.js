// Rasante de la conexión exterior Jerez–Caminillo. El MDT tiene lomas y
// escalones bajo Calle Puerta de Jerez, la glorieta y la Avenida de Andalucía;
// se sustituyen por una pendiente continua entre las cotas de los enlaces de
// Puerta de Jerez y Avenida de Pascual Cervera, con transición lateral.
import {CALLES_JEREZ_ROADS} from './callesJerezDatos.js'
const byId=id=>CALLES_JEREZ_ROADS.find(r=>r.id===id).p
const chain=[
 ...byId(173948110),
 ...byId(228478379).slice(1),
 ...byId(173948117).slice(1),
 ...byId(228365422).slice().reverse().slice(1)
]
const segs=[]
let total=0
for(let i=1;i<chain.length;i++){
 const [ax,az]=chain[i-1],[bx,bz]=chain[i]
 const dx=bx-ax,dz=bz-az,L=Math.hypot(dx,dz)
 if(L>.001){segs.push({ax,az,dx,dz,L,s0:total});total+=L}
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
export function gradeCallesJerez(adjust,height,spacing){
 const [ax,az]=chain[0],[bx,bz]=chain[chain.length-1]
 const h0=height(ax,az),h1=height(bx,bz)
 const xs=chain.map(p=>p[0]),zs=chain.map(p=>p[1])
 const minX=Math.min(...xs)-9,maxX=Math.max(...xs)+9,minZ=Math.min(...zs)-9,maxZ=Math.max(...zs)+9
 for(let x=Math.ceil(minX/spacing)*spacing;x<=maxX;x+=spacing){
  for(let z=Math.ceil(minZ/spacing)*spacing;z<=maxZ;z+=spacing){
   const [d,s]=nearest(x,z)
   if(d>8)continue
   const target=h0+(h1-h0)*s/total
   const blend=d<=4?1:Math.max(0,1-(d-4)/4)
   const h=height(x,z)
   adjust(x,z,h+(target-h)*blend)
  }
 }
}
