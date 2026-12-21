// Planta común para cámara, geometría, pasos, plano y guía. Coordenadas en
// metros desde el centro del muro oeste, u al altar y v hacia la Epístola.
import * as T from 'three'
const {cos,sin,abs}=Math
export const axis=.037,base=-14.55
export const gate=14.42,leaf=1.27,grille=1.62,patio=11.3
export const garden=[1.4,4.08,6.17]
const C=cos(axis),S=sin(axis),X=-199.08,Z=-263.53
export const point=(u,v=0)=>[X+C*u+S*(v-8.15),Z-S*u+C*(v-8.15)]
export const local=(x,z)=>[C*(x-X)-S*(z-Z),S*(x-X)+C*(z-Z)+8.15]
export const rectangle=(x,z,w,d)=>[[x,z],[x+w,z],[x+w,z+d],[x,z+d]].map(p=>point(...p))
const visit=(name,u,v,pitch,target=33,tv=v)=>{
 const pos=point(u,v),aim=point(target,tv)
 return [[name,...pos],{aim,first:-pitch,third:-pitch/2,photo:()=>Math.atan2(aim[0]-pos[0],aim[1]-pos[1])}]
}
export const [santiagoDestination,southView]=visit('Iglesia de Santiago',14.56,17.41,.209,12.94,8.15)
export const [santiagoSquare,squareView]=visit('Plazuela de Santiago',-10.8,9.25,.328,0,1.46)
export const patioVisit=visit('Patio de Santiago',gate,10.36,.135,gate,3)
const naveVisit=visit('Nave central de Santiago',4.4,0,.175)
const chapelVisit=visit('Capilla del Nazareno · Santiago',26.95,-5.58,.21,32,-5.58)
export const santiagoVisits=[
 patioVisit,naveVisit,
 visit('Retablo mayor de Santiago',23.8,0,.32),
 chapelVisit,
 visit('Púlpito de Santiago',18.25,0,.187,21.5,-2.77)
]
export const bays=[.62,5.87,11.12,16.37,21.62,26.87]
export const rowCenters=[6,7.15,8.3,9.45,10.6,11.75,14.4,15.55,16.7,17.85,19,20.15,21.3,22.45]
export const aisle=3.55,steps=26.3,rise=.19,tread=.34
export function santiagoFloor(x,z,feet=false){
 if(x< -202||x> -164||z< -282||z> -259)return null
 const [u,v]=local(x,z)
 if(u<0||u>33.95||v< -7.86)return null
 if(v>7.55){
  if(v>patio+.12||u>17.84)return null
  if(v<8.15&&abs(u-gate)>leaf)return null
  return base
 }
 const step=Math.min(5,Math.max(0,(u-steps)/tread+(feet?0:.5)))
 return base+(abs(v)<3.55?rise*(feet?Math.ceil(step):step):0)
}
export function santiagoRoom(x,z){
 if(santiagoFloor(x,z)===null)return ''
 const [u,v]=local(x,z)
 if(v>7.55)return patioVisit[0][0]
 if(u>26.4&&v< -aisle)return chapelVisit[0][0]
 if(u>26.4&&v>aisle)return 'Inmaculada · Santiago'
 if(u>26.4)return 'Capilla mayor · Santiago'
 if(v< -aisle)return 'Nave del Evangelio · Santiago'
 if(v>aisle)return 'Nave de la Epístola · Santiago'
 return naveVisit[0][0]
}
export function santiagoMap(c,line){
 function fill(x,z,w,d,color){c.fillStyle=color;line(rectangle(x,z,w,d));c.fill()}
 fill(.5,-7.55,32.74,15.1,'#ffefd0')
 fill(.24,8.15,17.35,patio-8.38,'#d7cdb5')
 fill(gate-leaf,7.48,2*leaf,patio-7.43,'#ffefd0')
 for(const u of garden)fill(u-.56,8.68,1.12,1.12,'#61754a')
 fill(26.4,-3.5,6.84,7,'#dbad73')
 for(let i of [-1,1]){
  for(let u of bays)fill(u-.48,i*aisle-.48,.96,.96,'#834d33')
  for(let u of rowCenters)fill(u-.32,1.02*i,.6,1.97*i,'#b38866')
  fill(27,i*aisle-.24,6.25,.48,'#834d33')
 }
}
// Se vacía el interior a unos centímetros de la cara EXTERIOR de los muros.
// Recortar el MDT y las aceras en planta conserva las cotas y las UV de cada
// triángulo que asoma por la calle. No se toca el muestreo de las vías.
export function excavateSantiago(meshes){
 cut(meshes,.21,34,-7.93,7.93)
 // La rampa de la calle subiría a través del azulejo y del umbral.
 cut(meshes,.12,17.92,7.91,patio)
}
function cut(meshes,u0,u1,v0,v1){
 const planes=[p=>p[0]-u0,p=>u1-p[0],p=>p[1]-v0,p=>v1-p[1]]
 for(const mesh of meshes){
  const g=mesh.geometry,p=g.attributes.position,ids=g.index?.array
  const n=ids?.length??p.count,attributes=Object.entries(g.attributes)
  const index=i=>ids?ids[i]:i
  const vertex=k=>[...local(p.getX(k),p.getZ(k)),...attributes.flatMap(([,a])=>
   Array.from(a.array.subarray(k*a.itemSize,(k+1)*a.itemSize)))]
  const extra=[],drop=[]
  for(let j=0;j<n;j+=3){
   // La malla de terreno y las teselas de calle están cortadas cada 2 m.
   const k=index(j)
   if(p.getX(k)< -203||p.getX(k)> -161||p.getZ(k)< -285||p.getZ(k)> -256)continue
   let shape=[vertex(k),vertex(index(j+1)),vertex(index(j+2))]
   if(planes.some(distance=>shape.every(v=>distance(v)<=0)))continue
   drop.push(j)
   for(const distance of planes){
    const outside=[],inside=[]
    let a=shape.at(-1),d=distance(a)
    for(const b of shape){
     const t=distance(b)
     if((d<0)!==(t<0)){
      const cut=a.map((v,k)=>v+(b[k]-v)*d/(d-t))
      outside.push(cut);inside.push(cut)
     }
     ;(t<0?outside:inside).push(b)
     a=b;d=t
    }
    for(let i=2;i<outside.length;i++)extra.push(outside[0],outside[i-1],outside[i])
    shape=inside
    if(!shape.length)break
   }
  }
  if(!drop.length)continue
  if(ids){
   const keep=new ids.constructor(n-3*drop.length+extra.length)
   let src=0,dst=0
   for(const start of [...drop,n]){
    keep.set(ids.subarray(src,start),dst);dst+=start-src;src=start+3
   }
   for(let j=0;j<extra.length;j++)keep[dst+j]=p.count+j
   g.setIndex(new T.BufferAttribute(keep,1))
  }
  let offset=2
  for(const [name,attr] of attributes){
   const w=attr.itemSize,buf=new Float32Array(w*(attr.count+extra.length-(ids?0:3*drop.length)))
   let src=0,dst=0
   for(const start of ids?[p.count]:[...drop,p.count]){
    buf.set(attr.array.subarray(src*w,start*w),dst);dst+=(start-src)*w;src=start+3
   }
   for(const v of extra)for(let k=0;k<w;k++)buf[dst++]=v[offset+k]
   g.setAttribute(name,new T.BufferAttribute(buf,w));offset+=w
  }
 }
}
