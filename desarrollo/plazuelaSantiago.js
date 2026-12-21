// La plazuela se abre en triángulo entre los dos ramales de Torreón.
// El ramal bajo discurre por el norte y queda por debajo de la plataforma.
// El borde de los bancos sigue la arista norte; la fila de contenedores,
// el bordillo sur. La plataforma nivelada y su muro se apoyan en rasanteSantiago.
import * as T from 'three'
import {axis,point,rectangle} from './plantaSantiago.js'
import {terrace,footprint,top,level,landing,northEdge,southEdge,insideTerrace,terraceFloor} from './rasanteSantiago.js'
import {tiledSurface} from './sanjuan.js'
import {lit} from './luz.js'
const {cos,sin,PI,hypot,min,max,abs}=Math
const black=0x26272a,grey=0x555956,cream=0xf9f6ec,stone=0xc6b494
const both=[-1,1]
const world=ring=>ring.map(p=>point(...p))

// Se añaden al final del garaje para respetar los índices de partidas antiguas.
export const santiagoParking=[
 [...point(3.70,13.45),axis-PI/2,0xf4f3ec],
 [...point(20.50,13.80),axis-PI/2,0x354357]
]

// Triangulación exacta de la plataforma. Se parte en u = landing para que la
// rampa y el llano compartan arista y no haya escalones entre triángulos.
function clipU(ring,edge,keepGreater){
 const out=[]
 for(let i=0;i<ring.length;i++){
  const a=ring[i],b=ring[(i+1)%ring.length]
  const ina=keepGreater?a[0]>=edge:a[0]<=edge
  const inb=keepGreater?b[0]>=edge:b[0]<=edge
  if(ina)out.push(a)
  if(ina!==inb){
   const t=(edge-a[0])/(b[0]-a[0])
   out.push([edge,a[1]+(b[1]-a[1])*t])
  }
 }
 return out.filter((p,i)=>hypot(p[0]-out[(i+out.length-1)%out.length][0],p[1]-out[(i+out.length-1)%out.length][1])>1e-5)
}
function triangulate(ring){
 const contour=ring.map(([u,v])=>new T.Vector2(u,v))
 return T.ShapeUtils.triangulateShape(contour,[]).map(f=>f.map(i=>ring[i]))
}

// Pavimento de losas claras de la plazuela. Semilla propia para no alterar
// la variación determinista de fachadas y vegetación del resto del pueblo.
function pavingTex(paintTex){
 let seed=90217
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 return paintTex(512,c=>{
  c.fillStyle='#b7a78f';c.fillRect(0,0,512,512)
  const rows=9,cols=7,w=512/cols,h=512/rows
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const x=(i+(j%2)*.5)*w,y=j*h,l=74+rand()*10
   c.fillStyle=`hsl(${34+rand()*8} ${18+rand()*8}% ${l}%)`
   c.fillRect(x+1.3,y+1.3,w-2.6,h-2.6)
   c.fillStyle='#fff9e875';c.fillRect(x+1.8,y+1.8,w-3.6,1.4)
   c.fillStyle='#63523f38';c.fillRect(x+1.8,y+h-3.2,w-3.6,1.6)
   if(rand()<.28){c.fillStyle='#8b796033';c.fillRect(x+4,y+4,w*.44,h*.38)}
   if(rand()<.22){c.fillStyle='#f4ebd03d';c.fillRect(x+w*.52,y+h*.54,w*.36,h*.3)}
  }
  for(let i=0;i<9000;i++){
   c.fillStyle=rand()<.5?'#fff7e23a':'#5d4b351f'
   c.fillRect(rand()*512,rand()*512,1+rand()*1.5,.8+rand()*1.2)
  }
  for(let i=0;i<18;i++){
   const x=rand()*512,y=rand()*512,r=12+rand()*34
   c.fillStyle='#7c6a5320';c.beginPath();c.ellipse(x,y,r,r*.7,rand()*3,0,6.3);c.fill()
  }
 },1)
}

// Plataforma horizontal, muro de contención al norte y bordillo de cierre.
// El muro ocupa el borde norte; los bancos se apoyan delante, dentro del llano.
export function terraceMeshes(ctx){
 const {mesh,height,paintTex}=ctx
 const map=pavingTex(paintTex)
 const flat=clipU(terrace,landing,true),ramp=clipU(terrace,landing,false)
 const pos=[],uv=[]
 for(const ring of [flat,ramp])for(const face of triangulate(ring))for(const [u,v] of face){
  const [x,z]=point(u,v)
  pos.push(x,top(u),z);uv.push((u+31)/3.4,(v+3)/2.8)
 }
 const platform=mesh('Santiago · plataforma de la plazuela',pos,uv,map)
 if(platform)platform.material.color.setHex(0xfff1d8)

 // Muro norte. Se muestrea cada 1,35 m para seguir la rasante del terreno y
 // la pendiente de la rampa oeste. La cara exterior lleva zócalo de piedra y
 // enfoscado de cal; la albardilla y el resalte interior son de piedra clara.
 const wallV=[],wallUV=[],wallC=[]
 function quad(a,b,c,d,color){
  const rgb=new T.Color(color)
  for(const p of [a,b,c,a,c,d]){
   wallV.push(...p);wallC.push(rgb.r,rgb.g,rgb.b)
   wallUV.push((p[0]+p[2])*.21,p[1]*.21)
  }
 }
 const wallMap=paintTex(256,c=>{
  c.fillStyle='#f4f1e9';c.fillRect(0,0,256,256)
  for(let i=0;i<70;i++){
   const x=(i*97)%256,y=(i*151)%256,r=14+(i*31)%34
   c.fillStyle=i%2?'#ebe5d955':'#fffdf74d'
   c.beginPath();c.ellipse(x,y,r,r*(.45+(i%5)*.07),i*.9,0,6.3);c.fill()
  }
  for(let i=0;i<3200;i++){
   const x=(i*73)%256,y=(i*193)%256
   c.fillStyle=i%3?'#b9ac951c':'#ffffff40'
   c.fillRect(x,y,1+(i%2),1+(i%2))
  }
  c.strokeStyle='#b4a79124';c.lineWidth=1
  for(let y=40;y<256;y+=44){c.beginPath();c.moveTo(0,y);c.lineTo(256,y);c.stroke()}
 },1)
 const L=hypot(1,.404),nx=.404/L,nv=1/L,thick=.34,cap=.10
 const samples=[]
 for(let u=-21.74;u<0;u+=1.35)samples.push(u)
 samples.push(landing,0)
 samples.sort((a,b)=>a-b)
 const us=samples.filter((u,i)=>i===0||u-samples[i-1]>.05)
 const outer=(u,v=0)=>point(u,northEdge(u)+v)
 const innerPoint=(u,d)=>[u+nx*d,northEdge(u)+nv*d]
 const wallBottom=(u,v=0)=>{
  const [x,z]=outer(u,v)
  return height(x,z)-.24
 }
 for(let i=0;i<us.length-1;i++){
  const u0=us[i],u1=us[i+1]
  const t0=top(u0)+cap,t1=top(u1)+cap
  const b0=min(wallBottom(u0),t0-.06),b1=min(wallBottom(u1),t1-.06)
  const [ox0,oz0]=outer(u0),[ox1,oz1]=outer(u1)
  const g0=height(ox0,oz0),g1=height(ox1,oz1)
  const z0=min(t0-.08,g0+.42),z1=min(t1-.08,g1+.42)
  quad([ox0,b0,oz0],[ox1,b1,oz1],[ox1,z1,oz1],[ox0,z0,oz0],0xbcae99)
  quad([ox0,z0,oz0],[ox1,z1,oz1],[ox1,t1,oz1],[ox0,t0,oz0],0xf7f4ec)
  const [ix0,lz0]=innerPoint(u0,thick),[ix1,lz1]=innerPoint(u1,thick)
  const [wx0,wz0]=point(ix0,lz0),[wx1,wz1]=point(ix1,lz1)
  quad([ox0,t0,oz0],[ox1,t1,oz1],[wx1,t1,wz1],[wx0,t0,wz0],0xd8cbb3)
  const p0=top(u0),p1=top(u1)
  quad([wx0,p0,wz0],[wx1,p1,wz1],[wx1,t1,wz1],[wx0,t0,wz0],0xe7decd)
 }
 // Cierre del extremo occidental del muro.
 {
  const u=us[0],t=top(u)+cap,b=min(wallBottom(u),t-.06)
  const [ox,oz]=outer(u),[ix,iz]=innerPoint(u,thick),[wx,wz]=point(ix,iz)
  quad([ox,b,oz],[wx,b,wz],[wx,t,wz],[ox,t,oz],0xe9e3d5)
 }
 const wall=mesh('Santiago · muro de la plazuela',wallV,wallUV,wallMap,wallC)
 if(wall)wall.material.color.setHex(0xffffff)

 // Cierre de piedra del borde sur, el chaflán de paso a la acera del patio y
 // el vértice occidental. La arista norte ya queda cerrada por el muro.
 const skirtV=[],skirtUV=[],skirtC=[]
 function skirtQuad(p,q,r,s,color){
  const rgb=new T.Color(color)
  for(const v of [p,q,r,p,r,s]){skirtV.push(...v);skirtC.push(rgb.r,rgb.g,rgb.b);skirtUV.push(0,0)}
 }
 function north(u,v){return abs(v-northEdge(u))<1e-4}
 for(let i=0;i<terrace.length;i++){
  const a=terrace[i],b=terrace[(i+1)%terrace.length]
  if(north(a[0],a[1])&&north(b[0],b[1]))continue
  if(abs(a[0])<1e-4&&abs(b[0])<1e-4)continue
  const n=max(1,Math.ceil(hypot(b[0]-a[0],b[1]-a[1])/1.1))
  for(let k=0;k<n;k++){
   const u0=a[0]+(b[0]-a[0])*k/n,v0=a[1]+(b[1]-a[1])*k/n
   const u1=a[0]+(b[0]-a[0])*(k+1)/n,v1=a[1]+(b[1]-a[1])*(k+1)/n
   const [x0,z0]=point(u0,v0),[x1,z1]=point(u1,v1)
   const y0=top(u0),y1=top(u1)
   const b0=min(height(x0,z0)-.22,y0-.04),b1=min(height(x1,z1)-.22,y1-.04)
   skirtQuad([x0,b0,z0],[x1,b1,z1],[x1,y1,z1],[x0,y0,z0],k%2?0xc9bca5:0xd0c3ac)
  }
 }
 const skirt=mesh('Santiago · borde de la plazuela',skirtV,skirtUV,null,skirtC)
 if(skirt)skirt.material.color.setHex(0xffffff)

 // El muro impide cruzar el borde norte. La rampa oeste y el borde sur
 // conservan el paso peatonal.
 const strip=us.map(u=>[u,northEdge(u)]).concat(us.slice().reverse().map(u=>innerPoint(u,thick*.62)))
 ctx.poly(world(strip),.26,[],true,'Muro de la plazuela')
}

export function square(ctx){
 const {face,height,block,tube,ball,cone,lanes,groundFrame}=ctx
 lanes.reserve(footprint,'Plazuela de Santiago')
 function stand(x,z,a=0){
  const [wx,wz]=point(x,z)
  const y=terraceFloor(wx,wz)??height(wx,wz)+.045
  return face(x,z-8.15,a,y+.002)
 }
 function light(x,z){
  const f=stand(x,z,-PI/2)
  block(...point(x,z),.748,.746,axis,'Farola de Santiago')
  f(0,.381,0,.865,.934,.873,cream)
  for(const [y,w,h,c] of [[.91,.956,.127,stone],[1.04,.859,.141,stone],[1.23,.453,.34,black],
   [1.617,.341,.479,black],[3.32,.161,3.09,black],[4.824,.248,.322,black],[5.117,.122,.651,black]])
   f.shape(tube,0,y,0,w,h,w,c)
  for(const y of [1.386,1.874,2.025,4.274,4.463,4.872])f.shape(tube,0,y,0,.314,.062,.314,black)
  for(const i of both){
   f.line(0,4.417,.79*i,4.606,0,.073,.092,black)
   for(let j=0;j<13;j++){
    const t=j*.36+.6,q=t+.36
    f.line(i*(.466+.21*cos(t)),4.796+.251*sin(t),i*(.466+.21*cos(q)),4.796+.251*sin(q),0,.036,.042,black)
   }
  }
  for(const i of [-1,0,1]){
   const u=i*.801,y=i?5.136:5.786
   f(u,y,0,.264,.579,.264,lit(0xffe6a3,'lantern'))
   for(const a of both)for(const d of both)f(u+.144*a,y,.144*d,.034,.64,.034,black)
   for(const a of both)f(u,y+.313*a,0,.447,.072,.44,black)
   f.shape(cone,u,y+.467,0,.567,.263,.566,black)
   f.shape(ball,u,y+.638,0,.057,.091,.057,black)
   f.shape(tube,u,y-.43,0,.105,.231,.105,black)
  }
 }
 light(-17.51,7.77)
 light(4.21,20.59)
 function bench(x,z,yaw){
  const f=stand(x,z,yaw)
  block(...point(x,z),2.402,.594,axis+yaw,'Banco de forja')
  for(let k=-2;k<=2;k++)f(0,.487,k*.109,2.433,.061,.092,0x393a3b)
  for(let k=0;k<3;k++)f(0,.586+.196*k,-.234,2.456,.057,.071,black)
  for(let k=-8;k<=8;k++)for(const i of both)f(.137*k,.777,-.245,.033,.39,.042,grey,i*.656)
  for(const i of both){
   for(const d of both)f(1.043*i,.197,d*.203,.068,.59,.077,black)
   f(i*1.153,.733,-.24,.088,.662,.1,black)
   f(i*1.153,.606,.226,.083,.301,.076,black)
   f(i*1.153,.752,-.013,.079,.063,.563,black)
   f.shape(ball,i*1.152,1.096,-.237,.057,.066,.059,black)
  }
 }
 // Los bancos del borde norte quedan pegados al muro y miran a la plazuela.
 // Así marcan el salto a la calle baja sin invadir el paso central.
 const edgeBench=u=>bench(u,northEdge(u)+.68,.384)
 edgeBench(-12.72)
 edgeBench(-6.19)
 bench(-4.81,8.24,PI-.022)
 // Alcorques y copas de los árboles de la plazuela.
 for(const [x,z,r] of [[-14.86,6.11,1.62],[-9.41,3.94,1.47],[-3.97,1.67,1.25]]){
  const f=stand(x,z)
  block(...point(x,z),.63,.628,axis,'Árbol de Santiago')
  f(0,.061,0,1.193,.067,1.19,0x554d42)
  for(const k of both){
   f(.601*k,.092,0,.094,.1,1.31,stone)
   f(0,.092,.601*k,1.11,.1,.092,stone)
  }
  f.shape(tube,0,1.685,0,.22,3.517,.218,0x65503a)
  for(const k of both)f.line(0,2.02,k*.659,3.274,.027,.123,.119,0x65503a)
  for(let j=0;j<61;j++){
   const t=j*2.39996,u=(j+.5)/61,y=1-2*u,d=Math.sqrt(1-y*y),b=r*(.635+.181*cos(47*t))
   const w=.386*r*(1+.217*sin(11*t))
   const center=[b*d*cos(t),2.15+r+y*b*.832,b*d*sin(t)]
   f.shape(ball,...center,w,w*.857,w,
    [0x34472d,0x425134,0x505c36,0x415735,0x30442b][j%5])
   // Grupos pequeños en la periferia rompen la silueta de la copa.
   for(let q=0;q<7;q++){
    const a=4.2*j+2.4*q,h=.89*sin(j*9+q*7),m=w*Math.sqrt(1-h*h)
    const [u,v,z]=center,c=[0x4e5e37,0x5c6636,0x38492c,0x425732][(j+q)%4]
    const patch=(k,l)=>f.point(u+(m+k)*cos(a)-l*sin(a),v+h*w*.81+k*.61,z+(m+k)*sin(a)+l*cos(a))
    ctx.quad(patch(-.081,-.19),patch(.09,-.097),patch(.125,.09),patch(-.073,.161),c)
   }
  }
 }
 // Horquillas, señal de dirección prohibida y batería de contenedores.
 for(const [x,z] of [[-15.98,7.65],[-9.02,8.85]]){
  block(...point(x,z),.89,.115,axis,'Aparcabicis')
  const f=stand(x,z)
  for(const t of both)f.shape(tube,.361*t,.352,0,.052,.864,.053,grey)
  for(let k=0;k<10;k++){
   const t=k*PI/10,a=t+PI/10
   f.line(.36*cos(t),.745+.19*sin(t),.36*cos(a),.745+.19*sin(a),0,.054,.054,grey)
  }
 }
 const stop=stand(-18.665,7.526,-PI/2)
 stop.shape(tube,0,1.186,0,.072,2.53,.074,grey)
 stop.disc(0,2.181,.05,.631,.63,cream)
 stop.disc(0,2.181,.08,.596,.596,0xbd352f)
 stop(0,2.181,.119,.444,.087,.033,cream)
 block(...point(-18.665,7.526),.1,.1,axis,'Señal de Torreón')
 const bins=[[-17.18,9.91],[-14.976,10.282],[-13.124,10.642],[-11.536,10.893],[-9.924,11.148]]
 bins.forEach(([x,z],i)=>{
  const w=i===0?1.848:i===1?2.104:1.482
  const a=-.167,f=stand(x,z,a),c=[0x287150,0x34579a,0xb49b58,0xb29b6f,0xa89b81][i]
  block(...point(x,z),w,1.357,axis+a,'Contenedor')
  if(!i){
   f(0,.692,0,1.8,1.337,1.432,c)
   f.shape(ball,0,1.146,0,.976,.791,.779,c)
   f(0,.069,0,1.946,.118,1.551,c)
   f.disc(-.072,1.31,.753,.335,.327,grey)
   f.disc(-.072,1.31,.786,.265,.255,black)
   f(-.074,.744,.73,.496,.603,.024,0xb4be95)
   f(-.076,.78,.751,.106,.257,.038,0x257342)
   return
  }
  const h=i===1?1.52:1.19
  f(0,.109,0,w-.048,.249,1.19,black)
  f(0,h/2+.102,0,w-.091,h-.22,1.238,i===1?0x9ca49a:c)
  f(0,h-.154,0,w,.245,1.368,c)
  f(0,h+.016,0,w+.022,.109,1.36,i===1?grey:0x888981)
  for(const k of both){
   f(k*.374*w,.619,.636,.051,.741,.057,0x858375)
   f(k*.481*w,h-.147,0,.113,.133,.361,black)
  }
  f(0,h-.14,.697,.582,.088,.06,black)
  f(0,.792,.636,.368,.221,.044,cream)
 })
}

// Plataforma, muro y bancos. El resto del viario y las aceras procede de
// calzadas.json; aquí solo queda el paso de peatones sobre el asfalto.
export function frontage(ctx){
 terraceMeshes(ctx)
 const origin=point(0),uv=[cos(axis),-sin(axis)]
 const stripes=Array.from({length:6},(_,j)=>rectangle(-5.814,12.4+j*.81,2.48,.404))
 const m=tiledSurface(ctx,[stripes],null,.068,origin,uv)
 m.material.color.setHex(0xf3edda);m.name='Paso de peatones de Santiago'
 return [m]
}
