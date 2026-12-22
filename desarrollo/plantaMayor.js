// Planta interior de Santa María la Coronada dentro del volumen exterior de
// mayor.js. u atraviesa el templo (Evangelio en -u, Epístola en +u); v avanza
// hacia los pies (+v) y -v hacia el altar. X crece al este y Z al sur.
import * as T from 'three'
const {cos,sin,abs,min,max,ceil,hypot,atan2}=Math

export const axis=-.755
export const X=196,Z=-155
export const C=cos(axis),S=sin(axis)
export const floor=40.65
export const point=(u,v=0)=>[X+C*u+S*v,Z-S*u+C*v]
export const local=(x,z)=>[C*(x-X)-S*(z-Z),S*(x-X)+C*(z-Z)]
export const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(([u,v])=>point(u,v))

// Límites interiores y elementos principales.
export const inside={u0:-10.85,u1:10.85,v0:-27.85,v1:27.85}
export const rows=[-11,-4.4,1.95,8.3,14.5,18.8]
export const pierU=4.45,pierW=.92
export const door={v:11.4,r:1.68,spring:4.12,height:5.8,uInner:-10.85,uOuter:-12.86}
export const coro={v:18.8,end:27.85,u:4.1,floor:3.3}
export const pews={uIn:1.35,uOut:3.55,v0:-3.2,v1:16.6,rows:23}
export const presb={u:4.45,v0:-27.85,v1:-11,stepStart:-12,steps:6,rise:.16,tread:.34}
export const platform=presb.steps*presb.rise

// Suelo interior, peldaños del presbiterio y umbral del portal.
export function mayorInsideFloor(x,z,feet=false){
 if(x<160||x>228||z< -190||z> -118)return null
 const [u,v]=local(x,z)
 // Túnel de entrada desde la portada de la plaza.
 if(v>=door.v-door.r&&v<=door.v+door.r&&u>=door.uOuter&&u<=inside.u0)return floor
 if(u<inside.u0||u>inside.u1||v<inside.v0||v>inside.v1)return null
 if(v<=presb.stepStart&&abs(u)<=presb.u){
  const raw=min(presb.steps,max(0,(presb.stepStart-v)/presb.tread))
  const step=feet?ceil(raw):min(presb.steps,raw+.5)
  return floor+presb.rise*step
 }
 return floor
}

export function mayorRoom(x,z){
 if(mayorInsideFloor(x,z)===null)return ''
 const [u,v]=local(x,z)
 if(u<inside.u0)return 'Portada de la Iglesia Mayor'
 if(v<presb.v1&&abs(u)<presb.u)return 'Capilla mayor · Santa María'
 if(v<presb.v1)return u<0?'Nave del Evangelio · Santa María':'Nave de la Epístola · Santa María'
 if(v< -4.4&&abs(u)<presb.u)return 'Crucero · Santa María'
 if(v>=coro.v&&abs(u)<presb.u)return 'Coro · Santa María'
 if(abs(u)<presb.u)return 'Nave central · Santa María'
 return u<0?'Nave del Evangelio · Santa María':'Nave de la Epístola · Santa María'
}

// Encuadres interiores. El blanco define el giro; la inclinación se indica
// con la altura de la mirada, como en Santiago.
const visit=(name,u,v,pitch,targetU,targetV)=>{
 const pos=point(u,v),aim=point(targetU,targetV)
 return [[name,...pos],{aim,first:-pitch,third:-pitch/2,photo:()=>atan2(aim[0]-pos[0],aim[1]-pos[1])}]
}
export const mayorInteriorDestination=visit('Interior de la Iglesia Mayor',0,5.2,.16,0,-27.4)
export const mayorVisits=[
 mayorInteriorDestination,
 visit('Retablo mayor de Santa María',0,-6.6,.34,0,-27.2),
 visit('Coro y órgano de Santa María',0,12.1,.18,0,27.4),
 visit('Púlpito de Santa María',1.5,-5.6,.12,-3.45,-4.1),
 visit('Puerta del claustro',-6.15,2.15,.12,-10.85,-1.2)
]

// Rectángulos de colisión de los muros, con el vano del portal abierto.
export const wallRects=[
 [-11.55,-28.4,-10.85,door.v-door.r],
 [-11.55,door.v+door.r,-10.85,28.35],
 [10.85,-28.4,11.55,28.35],
 [-11.55,-28.4,11.55,-27.85],
 [-11.55,27.85,11.55,28.35]
]
export const openRects=[
 [inside.u0,inside.v0,inside.u1,inside.v1],
 [door.uOuter,door.v-door.r,inside.u0,door.v+door.r]
]
// Huella exterior para reservar el coche.
export const mayorFootprint=rect(-11.5,-28.5,11.5,28.5)

export function mayorInteriorMap(c,line){
 c.save()
 c.translate(X,Z);c.rotate(-axis)
 const fill=(u,v,w,d,color)=>{c.fillStyle=color;line(rect(u,v,u+w,v+d));c.fill()}
 fill(inside.u0,inside.v0,inside.u1-inside.u0,inside.v1-inside.v0,'#ffefd0')
 fill(-presb.u,presb.v0,presb.u*2,presb.stepStart-presb.v0,'#dbad73')
 fill(-3.6,24.0,7.2,3.85,'#8b5a3b')
 // Bancos, pedestales, coro y retablo.
 fill(-pews.uOut,pews.v0,pews.uOut*2,pews.v1-pews.v0,'#d3ac84')
 fill(-pews.uOut,pews.v0,.18,pews.v1-pews.v0,'#ffefd0')
 for(const i of [-1,1]){
  for(const v of rows)fill(i*pierU-.46,v-.46,.92,.92,'#834d33')
  fill(i*(pews.uOut+.12),pews.v0,.06,pews.v1-pews.v0,'#7c5136')
 }
 fill(-pews.uIn,pews.v0,pews.uIn*2,pews.v1-pews.v0,'#ffefd0')
 fill(-3.5,-27.55,7,.55,'#b98a3f')
 fill(-coro.u,coro.v,coro.u*2,coro.end-coro.v,'#8b5a3b')
 fill(-coro.u,coro.v,coro.u*2,.22,'#4f2f20')
 for(const [u,v,w,d] of [[-10.85,-6.6,.55,3.8],[-10.85,4.6,.55,1.8],[-10.85,16.3,.55,3.0],[10.85,-7.2,.55,4.4],[10.85,.4,.55,4.6],[10.85,7.9,.55,3.8],[10.85,15.8,.55,3.5]])
  fill(u,v,w,d,'#c9a568')
 for(const [u,v] of [[-3.55,-5.0],[-3.6,-4.4]])fill(u,v,.9,.9,'#4a3a31')
 c.restore()
}

// Recorta el MDT y las teselas de calle dentro de la iglesia y del túnel de
// entrada. Se conservan las UV y los vértices del exterior.
export function excavateMayor(meshes){
 cut(meshes,-11.45,11.45,-28.4,28.35)
 cut(meshes,-13,-11.45,door.v-door.r-.1,door.v+door.r+.1)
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
   const k=index(j)
   if(p.getX(k)<160||p.getX(k)>228||p.getZ(k)< -190||p.getZ(k)> -118)continue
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
