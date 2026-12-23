// Planta interior de la Iglesia de la Victoria dentro del volumen exterior de
// victoria.js. u recorre la fachada y d entra hacia el altar en negativo.
import * as T from 'three'
const {cos,sin,abs,min,max,ceil}=Math

export const axis=Math.atan2(-7.87,-14.37),X=-6.985,Z=-173.105
export const C=cos(axis),S=sin(axis)
export const floor=3.45
export const point=(u,d=0)=>[X+C*u+S*d,Z-S*u+C*d]
export const local=(x,z)=>[C*(x-X)-S*(z-Z),S*(x-X)+C*(z-Z)]
export const rect=(u0,d0,u1,d1)=>[[u0,d0],[u1,d0],[u1,d1],[u0,d1]].map(([u,d])=>point(u,d))

export const inside={u0:-7.82,u1:7.82,d0:-26.72,d1:-0.22}
export const door={u:0,half:1.35,dOuter:1.15,dInner:-0.55,top:4.1,height:4.05}
export const sanctuary={dEdge:-22.9,steps:3,rise:.15,tread:.3}
export const platform=sanctuary.steps*sanctuary.rise
export const cross={d0:-24.0,d1:-16.4}
export const pierU=4.15,pierSize=.95,pierRows=[-2.2,-5.8,-9.4,-13.0,-16.4,-24.0]
export const bays=[[-2.2,-5.8],[-5.8,-9.4],[-9.4,-13.0],[-13.0,-16.4]]
export const pews={uIn:1.0,uOut:3.35,dFirst:-4.3,rows:11,step:1.05,depth:.48}
export const sideAltarD=[-4.0,-7.6,-11.2,-14.7]
export const sideAltars=sideAltarD.flatMap(d=>[-1,1].map(side=>({side,d,u:side*7.35,depthU:.9,widthD:2.35})))
export const chapels=[{side:-1,u:-6.05,d:-20.2,uWall:-7.72,name:'Capilla del Evangelio · Victoria'},
 {side:1,u:6.05,d:-20.2,uWall:7.72,name:'Capilla de la Epístola · Victoria'}]
export const pulpit={u:3.3,d:-16.85,r:.68}
export const font={u:-2.75,d:-1.7,r:.46}
export const benditera={u:2.1,d:-1.05,r:.28}
export const retablo={u:0,d:-26.35,widthU:7.2,widthD:1.05}
export const choir={u:0,d:-1.73,widthU:7.5,widthD:3.0,y:4.45}

export function victoriaFloor(x,z,feet=false){
 if(x< -22||x>16||z< -186||z> -140)return null
 const [u,d]=local(x,z)
 if(d>=door.dInner&&d<=door.dOuter&&abs(u)<=door.half)return floor
 if(u<inside.u0||u>inside.u1||d>inside.d1||d<inside.d0)return null
 if(d<cross.d0&&abs(u)>pierU)return null
 if(d<=sanctuary.dEdge&&abs(u)<=pierU){
  const raw=min(sanctuary.steps,max(0,(sanctuary.dEdge-d)/sanctuary.tread))
  const step=feet?ceil(raw):min(sanctuary.steps,raw+.5)
  return floor+sanctuary.rise*step
 }
 return floor
}

export function victoriaRoom(x,z){
 if(victoriaFloor(x,z)===null)return ''
 const [u,d]=local(x,z)
 if(d>inside.d1)return 'Portada de la Victoria'
 if(d<sanctuary.dEdge)return 'Capilla mayor · Victoria'
 if(d<cross.d1){
  if(u<-pierU)return 'Capilla del Evangelio · Victoria'
  if(u>pierU)return 'Capilla de la Epístola · Victoria'
  return 'Crucero · Victoria'
 }
 if(d>-2.8&&abs(u)<pierU)return 'Coro · Victoria'
 if(abs(u)>pierU)return u<0?'Nave del Evangelio · Victoria':'Nave de la Epístola · Victoria'
 return 'Nave central · Victoria'
}

const visit=(name,u,d,pitch,targetU=0,targetD=-26.4)=>{
 const pos=point(u,d),aim=point(targetU,targetD)
 return [[name,...pos],{aim,first:-pitch,third:-pitch/2,photo:()=>Math.atan2(aim[0]-pos[0],aim[1]-pos[1])}]
}
export const victoriaInteriorDestination=visit('Interior de la Iglesia de la Victoria',0,-5.2,.16,0,-26)
export const victoriaVisits=[
 victoriaInteriorDestination,
 visit('Retablo mayor de la Victoria',0,-17.2,.3,0,-26.4),
 visit('Cúpula de la Victoria',0,-17.0,.58,0,-20.2),
 visit('Púlpito de la Victoria',1.0,-16.2,.17,3.3,-16.85),
 visit('Capilla del Evangelio · Victoria',-4.6,-17.5,.18,-7.2,-20.2),
 visit('Coro alto de la Victoria',0,-6.4,.22,0,-1.2)
]

export const openRects=[
 [inside.u0,cross.d0,inside.u1,inside.d1],
 [-pierU,inside.d0,pierU,cross.d0],
 [-door.half,door.dInner,door.half,door.dOuter]
]

export function victoriaInteriorMap(c,line){
 c.save();c.translate(X,Z);c.rotate(-axis)
 const fill=(u,d,w,h,color)=>{c.fillStyle=color;line(rect(u,d,u+w,d+h));c.fill()}
 fill(inside.u0,cross.d0,inside.u1-inside.u0,inside.d1-cross.d0,'#ffefd0')
 fill(-pierU,inside.d0,pierU*2,cross.d0-inside.d0,'#ffefd0')
 fill(-door.half,inside.d1,door.half*2,door.dOuter-inside.d1,'#ffefd0')
 fill(-pierU,sanctuary.dEdge,pierU*2,cross.d0-sanctuary.dEdge,'#dbad73')
 for(const side of [-1,1]){
  fill(side>0?pierU:-inside.u1,inside.d1,inside.u1-pierU,inside.d1-cross.d1,'#e6d3b4')
  for(const d of pierRows)fill(side*pierU-.48,d-.48,.96,.96,'#834d33')
  fill(side>0?pews.uIn:-pews.uOut,pews.dFirst-pews.rows*pews.step,pews.uOut-pews.uIn,pews.rows*pews.step,'#c39a6e')
  for(const a of sideAltars)if(a.side===side)fill(side>0?6.9:-7.82,a.d-a.widthD/2,.9,a.widthD,'#b98a3f')
  for(const ch of chapels)if(ch.side===side)fill(side>0?6.6:-7.82,ch.d-1.25,1.22,2.5,'#b98a3f')
 }
 c.beginPath();c.arc(...point(0,-20.2),3.3,0,2*Math.PI);c.strokeStyle='#b98a3f';c.lineWidth=.22;c.stroke()
 fill(-retablo.widthU/2,-26.72,retablo.widthU,retablo.widthD,'#b98a3f')
 fill(pulpit.u-.55,pulpit.d-.55,1.1,1.1,'#4a3a31')
 fill(font.u-.42,font.d-.42,.84,.84,'#777')
 c.restore()
}

// Recorta el terreno y las calles bajo la iglesia y el túnel del portal.
export function excavateVictoria(meshes){
 cut(meshes,-8.2,8.2,-27.1,.3)
 cut(meshes,-door.half-.05,door.half+.05,.25,1.4)
}
function cut(meshes,u0,u1,d0,d1){
 const planes=[p=>p[0]-u0,p=>u1-p[0],p=>p[1]-d0,p=>d1-p[1]]
 for(const mesh of meshes){
  const g=mesh.geometry,p=g.attributes.position,ids=g.index?.array
  const n=ids?.length??p.count,attributes=Object.entries(g.attributes)
  const index=i=>ids?ids[i]:i
  const vertex=k=>[...local(p.getX(k),p.getZ(k)),...attributes.flatMap(([,a])=>
   Array.from(a.array.subarray(k*a.itemSize,(k+1)*a.itemSize)))]
  const extra=[],drop=[]
  for(let j=0;j<n;j+=3){
   const k=index(j)
   if(p.getX(k)< -25||p.getX(k)>20||p.getZ(k)< -190||p.getZ(k)> -135)continue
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
