import * as T from 'three'
import {tiledSurface} from './sanjuan.js'
import plan from './calzadas.json'

const {cos,sin,hypot,min,max,floor}=Math
const road=.045,walk=.099
// Las losas usan la misma malla que el suelo. Consulta local para apoyar
// los pies y los neumáticos sin introducir escalones en la cámara o el GPS.
export const infill=plan.infill
const blocks=new Map()
const cell=(x,z)=>floor(x/20)+100*floor(z/20)
for(const [,ring] of plan.acera){
 const x=min(...ring.map(p=>p[0])),z=min(...ring.map(p=>p[1])),key=cell(x,z)
 if(!blocks.has(key))blocks.set(key,[])
 blocks.get(key).push(ring)
}
export function kerbRise(x,z){
 const rings=blocks.get(cell(x,z))
 if(rings)for(const ring of rings){
  let inside=false,[u,v]=ring.at(-1)
  for(const [a,b] of ring){
   if((b>z)!==(v>z)&&x<a+(u-a)*(z-b)/(v-b))inside=!inside
   u=a;v=b
  }
  if(inside)return walk-road
 }
 return 0
}

function materials(paintTex){
 // Semilla propia, independiente del orden de creación de las fachadas.
 let seed=38193
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function grain(g,n){
  for(let i=0;i<n;i++){
   g.fillStyle=rand()<.49?'#372c222b':'#fffaf132'
   g.fillRect(rand()*512,rand()*512,.6+rand()*1.7,.7+rand()*1.4)
  }
 }
 function paving(n,m,palette,base,joint,slab=false){
  return paintTex(512,g=>{
   g.fillStyle=base;g.fillRect(0,0,512,512)
   let w=512/n,h=512/m
   for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const x=(i+(slab?0:j%2*.5))*w,y=j*h,c=palette[floor(rand()*palette.length)]
    for(let u of x+w>512.01?[x,x-512]:[x]){
     g.fillStyle=c;g.fillRect(u+.55,y+.55,w-joint,h-joint)
     g.fillStyle='#fffcde46';g.fillRect(u+.55,y+.55,w-joint,1.3)
     g.fillRect(u+.55,y+1,1,h-joint-1)
     g.fillStyle='#392d263f';g.fillRect(u+1,y+h-joint-.8,w-joint-1,1.35)
     if(!slab){
      g.fillStyle='#3b342c38';g.fillRect(u+w-joint-1,y+1,1.5,h-joint)
      g.fillRect(u,y,1+rand()*3,1+rand()*2)
     }
    }
   }
   grain(g,27000)
  },1)
 }
 function gravel(color){
  return paintTex(512,g=>{
   g.fillStyle=color;g.fillRect(0,0,512,512)
   for(let i=0;i<580;i++){
    const x=rand()*512,y=rand()*512,r=rand()*31+1
    g.fillStyle=rand()<.5?'#15100e0a':'#d7cdbb0a'
    for(let u of [x,x<256?x+512:x-512])for(let v of [y,y<256?y+512:y-512]){
     g.beginPath();g.ellipse(u,v,r,r*.75,0,0,Math.PI*2);g.fill()
    }
   }
   grain(g,76000)
  },1)
 }
 function band(isKerb){
  return paintTex(512,g=>{
   g.fillStyle=isKerb?'#776e62':'#433e37';g.fillRect(0,0,512,512)
   const w=isKerb?128:64
   for(let x=0;x<512;x+=w){
    g.fillStyle=isKerb?['#c4baaa','#c9bfaf','#beb7a8','#d0c6b8'][x/w]:(rand()<.5?'#84817c':'#797671')
    g.fillRect(x+1,0,w-2,512)
    g.fillStyle='#fffbec50';g.fillRect(x+1,0,1.5,512)
   }
   grain(g,19000)
   // v=0 da a la arista del bordillo. Sombras de contacto en la rigola.
   g.fillStyle=isKerb?'#fff9e887':'#241f1a4d';g.fillRect(0,464,512,48)
   g.fillStyle='#2d261f54';g.fillRect(0,0,512,23)
   if(!isKerb){g.fillStyle='#15130f36';g.fillRect(0,354,512,110)}
  },1)
 }
 return {
  piedra:paving(17,29,['#888581','#98948c','#928f89','#999792','#888783','#817f7c'],'#625f5a',1.45),
  compartida:paving(16,26,['#a99f91','#afa69a','#bcb1a1','#9d968b','#a8a195'],'#776f64',1.5),
  acera:paving(12,12,['#c8bfb0','#d3c9b9','#d1c6b7','#cfc6ba','#c8c0b5'],'#978e83',1.55,true),
  losa:paving(8,12,['#c6bbaa','#cbbfae','#c1b6a8','#d0c5b6'],'#897e71',1.6,true),
  asfalto:gravel('#605f60'),albero:gravel('#b59566'),bordillo:band(true),rigola:band(false)
 }
}

// Ingletes acotados en los cambios de dirección. La normal izquierda
// apunta al acerado, incluida la cara interior de una manzana.
function margins(){
 const bands=[],drains=[]
 for(const line of plan.edges){
  const closed=hypot(line[0][0]-line.at(-1)[0],line[0][1]-line.at(-1)[1])<.001
  let s=0
  const dirs=line.slice(1).map(([x,z],i)=>{
   const [u,v]=line[i],l=hypot(x-u,z-v)
   return [(x-u)/l,(z-v)/l,l]
  })
  const corners=line.map(([x,z],i)=>{
   const [a,b]=dirs[i-1]??(closed?dirs.at(-1):dirs[0])
   const [c,d]=dirs[i]??(closed?dirs[0]:dirs.at(-1))
   const k=1/max(.62,1+a*c+b*d)
   return w=>[x-w*(b+d)*k,z+w*(a+c)*k]
  })
  dirs.forEach(([a,b,l],i)=>{
   const [x,z]=line[i],u=corners[i],v=corners[i+1]
   if(l>.005)bands.push({a,b,x,z,s,ring:w=>[u(0),v(0),v(w),u(w)]})
   // Rejillas en piezas rectas, lejos de las esquinas.
   for(let t=13+24*Math.ceil((s-13)/24)-s;t<l-.75;t+=24){
    if(t<.75)continue
    const at=(d,w)=>[x+(t+d)*a+b*w,z+(t+d)*b-a*w]
    drains.push({a,b,x:x+t*a,z:z+t*b,ring:[at(-.28,.018),at(.28,.018),at(.28,.22),at(-.28,.22)]})
   }
   s+=l
  })
 }
 return {bands,drains}
}

// Dividir también las caras verticales por las diagonales del relieve.
function skirts({scene,height,spacing}){
 const pos=[]
 for(const line of plan.walls)for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[u,v]=line[i],dx=u-x,dz=v-z,ts=[0,1]
  for(const [a,b] of [[x,u],[z,v],[x+z,u+v]]){
   for(let j=floor(min(a,b)/spacing)+1;j*spacing<max(a,b);j++)ts.push((j*spacing-a)/(b-a))
  }
  ts.sort((a,b)=>a-b)
  let p
  for(const t of ts){
   const X=x+dx*t,Z=z+dz*t,Y=height(X,Z),q=[[X,Y-.082,Z],[X,Y+walk+.004,Z]]
   if(p)pos.push(...p[0],...p[1],...q[0],...q[0],...p[1],...q[1])
   p=q
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.computeVertexNormals();g.computeBoundingSphere()
 const m=new T.Mesh(g,new T.MeshLambertMaterial({color:0x81786b,side:T.DoubleSide}))
 m.name='Cantos de acera';m.receiveShadow=true;m.boundingSphere=g.boundingSphere;scene.add(m)
 return m
}

export function buildStreets(ctx,existing){
 const maps={...existing,...materials(ctx.paintTex)}
 const parts=[skirts(ctx)]
 function tile(name,data,lift,uv){
  if(!data.length)return
  const m=tiledSurface(ctx,data.map(d=>d.ring),maps[name],lift,(i,x,z)=>uv(data[i],x,z))
  m.name='Pavimento · '+name
  if(name==='fondo')m.material.color.setHex(0xfff0da)
  if(name==='plaza')m.material.color.setHex(0xfff4e3)
  parts.push(m)
 }
 for(const [name,lift] of Object.entries({fondo:.009,plaza:.034,paseo:.042,anillo:.04,cruce:.022,
    asfalto:road,piedra:road,compartida:road,losa:road,acera:walk,albero:road})){
  const data=plan[name].map(([angle,ring])=>({a:cos(angle),b:sin(angle),ring}))
  const uv=existing[name]?(_,x,z)=>[x/5,-z/5]:({a,b},x,z)=>[(x*b-z*a)/4,(x*a+z*b)/4]
  tile(name,data,lift,uv)
 }
 const {bands,drains}=margins()
 for(const [name,w,y] of [['bordillo',.155,walk+.004],['rigola',-.235,road+.005]]){
  tile(name,bands.map(d=>({...d,ring:d.ring(w)})),y,({a,b,x,z,s},u,v)=>
   [(s+(u-x)*a+(v-z)*b)/3.2,.006+.988*((v-z)*a-(u-x)*b)/w])
 }
 maps.rejilla=ctx.paintTex(256,g=>{
  g.fillStyle='#373635';g.fillRect(0,0,256,256)
  g.fillStyle='#6b6660';g.fillRect(4,8,248,240)
  for(let i=12;i<244;i+=17)for(const j of [24,139]){
   g.fillStyle='#252424';g.fillRect(i,j,10,92)
   g.fillStyle='#948b7f';g.fillRect(i+10,j,1.5,92)
  }
 },1)
 tile('rejilla',drains,road+.009,({a,b,x,z},u,v)=>[.5+((u-x)*a+(v-z)*b)/.56,((u-x)*b-(v-z)*a-.018)/.202])
 return parts
}
