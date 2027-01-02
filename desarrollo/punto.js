import * as T from 'three'
import {tiledSurface} from './sanjuan.js'
import {lit} from './luz.js'
const {sin,cos,hypot,PI,min,max,atan2}=Math
// OpenStreetMap · complemento local al corredor del pabellón. No repetir
// los tres arcos del cuadrante oriental que ya se cargan desde barrio.json.
export const puntoRoads=[
 {id:1443085670,name:'Plaza del Punto',kind:'tertiary',width:7,p:[[-121.7,-478.77],[-123.83,-479.21],[-126.01,-479.25]]},
 {id:1443085679,name:'Plaza del Punto',kind:'tertiary',width:7,p:[[-126.01,-479.25],[-128.02,-478.91],[-129.95,-478.22],[-131.73,-477.2],[-133.29,-475.89]]},
 {id:1443085669,name:'Plaza del Punto',kind:'tertiary',width:7,p:[[-133.29,-475.89],[-134.68,-474.22],[-135.29,-473.09],[-135.72,-472.31],[-136.38,-470.23],[-136.64,-468.08]]},
 {id:1443085674,name:'Plaza del Punto',kind:'tertiary',width:7,p:[[-136.64,-468.08],[-136.39,-465.42],[-135.53,-462.89],[-134.1,-460.62],[-132.19,-458.75]]},
 {id:1443085673,name:'Plaza del Punto',kind:'tertiary',width:7,p:[[-132.19,-458.75],[-130.91,-457.88]]},
 {id:1443085680,name:'Plaza del Punto',kind:'tertiary',width:7,p:[[-130.91,-457.88],[-127.3,-456.53],[-124.36,-456.46],[-123.44,-456.44],[-119.78,-457.63],[-116.7,-459.95]]},
 {id:53905611,name:'Calle de la Salada',kind:'tertiary',width:4,p:[[-130.91,-457.88],[-128.02,-451.48],[-122.81,-443.09]]},
 {id:1134246938,name:'Calle de la Salada',kind:'tertiary',width:4,p:[[-122.81,-443.09],[-120.16,-439.8],[-115.11,-435.24]]},
 {id:365536183,name:'Avenida del Mar',kind:'tertiary',width:4,p:[[-127.26,-498.63],[-128.61,-496.48],[-128.66,-493.24],[-128.77,-489.14],[-129.05,-487.35],[-129.66,-483.51],[-131.51,-479.92]]},
 {id:1443085676,name:'Avenida del Mar',kind:'tertiary',width:4,p:[[-131.51,-479.92],[-133.29,-475.89]]},
 {id:173946758,name:'Avenida de Pascual Cervera',kind:'tertiary',width:4,p:[[-113.7,-469.47],[-111.64,-478.11],[-110.41,-482.34],[-110.71,-485.59]]},
 {id:365536153,name:'Avenida de Pascual Cervera',kind:'tertiary',width:4,p:[[-110.71,-485.59],[-113.79,-481.04],[-116.86,-478.57],[-118.9,-477.47]]},
 {id:1047518795,name:'Avenida de Pascual Cervera',kind:'tertiary',width:7,p:[[-110.71,-485.59],[-109.38,-490.49],[-84.3,-582.09],[-82.93,-587.05],[-80.07,-597.53]]},
 {id:365536174,name:'Calle Balcón de la Bahía',kind:'tertiary',width:4,p:[[-145.74,-452.21],[-142.39,-453.99],[-140.52,-454.99],[-136.46,-456.94],[-132.19,-458.75]]},
 {id:1047518796,name:'Calle Balcón de la Bahía',kind:'tertiary',width:4,p:[[-136.64,-468.08],[-142.03,-458.64]]},
 {id:1443085675,name:'Calle Balcón de la Bahía',kind:'tertiary',width:4,p:[[-142.03,-458.64],[-144.02,-455.2],[-145.74,-452.21]]},
 {id:1047518799,name:'Calle Balcón de la Bahía',kind:'tertiary',width:7,p:[[-161.8,-431.65],[-155.86,-439.25],[-145.74,-452.21]]},
 {id:1443085677,name:'',kind:'service',width:4,p:[[-131.51,-479.92],[-136.04,-481.64]]},
 {id:1443085678,name:'',kind:'service',width:4,p:[[-136.04,-481.64],[-138.98,-481.2],[-140.52,-479.26]]},
 {id:1134320526,name:'',kind:'service',width:4,p:[[-140.52,-479.26],[-145.34,-469.04]]},
 {id:1134320527,name:'',kind:'service',width:4,p:[[-145.34,-469.04],[-145.51,-467.49],[-144.08,-465.13]]},
]
const X=-125.2,Z=-467.85,R=7.95
export const puntoView=['Plaza del Punto',-116.06,-483.82]
export const moeveView=['Gasolinera Moeve',-124,-483]
const polar=(a,r)=>[X+sin(a)*r,Z+cos(a)*r]
const circle=r=>Array.from({length:96},(_,i)=>polar(i*PI/48,r))
const island=circle(R),shop=[[-144.05,-483.54],[-149.65,-485.63],[-155.29,-474.6],[-151.46,-469.59],[-150.66,-471.63],[-145.67,-481.02]]
const roof=[[-145.67,-481.02],[-135.62,-476.29],[-140.64,-466.89],[-150.66,-471.63]]
// Un único contorno para que el asfalto no se solape en las bifurcaciones.
export const puntoPaving=[[-166.0,-434.0],[-159.0,-427.0],[-144.01,-448.99],[-137.97,-453.0],[-135.99,-452.96],[-135.0,-450.0],[-129.0,-440.0],[-122.0,-432.0],[-112.0,-432.0],[-109.0,-435.0],[-113.0,-439.03],[-113.0,-448.99],[-112.0,-456.99],[-109.0,-463.0],[-108.0,-471.0],[-106.0,-478.0],[-105.0,-490.0],[-99.0,-512.0],[-99.67,-512.15],[-99.74,-512.27],[-76.65,-596.6],[-83.49,-598.46],[-106.68,-513.8],[-106.79,-513.73],[-108.0,-514.0],[-114.01,-490.99],[-116.99,-486.02],[-120.01,-485.03],[-122.0,-488.02],[-123.0,-500.0],[-132.0,-500.0],[-132.0,-488.02],[-134.98,-485.03],[-140.0,-486.0],[-150.0,-487.0],[-156.0,-474.0],[-150.0,-465.99],[-149.0,-459.01],[-149.0,-455.01]]
// Frentes estimados en la foto. Coordenadas del centro de la fachada.
const houses=[[-133.45,-446.65,2.12,9,1],[-128.93,-439.25,2.12,8.5,1],[-124.4,-431.85,2.12,9,2],
 [-137.7,-448.1,-2.26,6,1],[-142.7,-442.1,-2.26,9.9,1],[-149,-434.3,-2.26,10.1,1],
 [-117.3,-427.25,2.84,8,2],[-143,-425.3,2.9,14,2],[-95,-459,-1.34,14,2],[-92,-476,-1.34,21,2]]
export const puntoParking=[[-129.8,-447.4,-2.93,0xad302c],[-126.95,-442.1,.98,0xb3c6c5],[-146.4,-461.7,.76,0xe5e5dd]]
const medians=[
 [[-121,-447],[-125,-453],[-125,-454],[-121,-454],[-120.6,-453]],
 [[-140,-458],[-138,-461.7],[-136.5,-459.7]],
 [[-127.25,-488],[-126,-482],[-128.2,-482]],
 [[-115,-477.2],[-113.4,-479],[-114,-476.2]]
]
const walk=[[-109,-463],[-108,-471],[-106,-478],[-105,-490],[-99,-512],[-96,-512],[-102,-489],[-103,-475],[-106,-461],[-110,-451],[-111,-441],[-113,-441],[-113,-449],[-112,-457]]
export const puntoWalk=[walk,...medians]
// Mantener el plano de los surtidores y la ligera caída hacia Balcón de la Bahía.
// Fundir con el MDT original en los cuatro extremos y detrás de la tienda.
export function gradePunto(set,height,step){
 const sat=t=>min(1,max(0,t))
 for(let z=-520;z<=-424;z+=step)for(let x=-170;x<=-94;x+=step){
  const west=sat((-x-135)/9),south=sat((z+464)/10)
  const plane=-11.94+.041*(x-X)+.032*(z-Z)
  const level=plane+west*(-12.83+.01*(z+474)-plane)
  const edge=min(sat((x+159+south*11)/8),sat((-x-97+max(0,-z-478)*.22)/9),
    sat((-z-431-max(0,x+123)*.25)/12),sat((z+517)/15))
  const blend=edge*sat((max(24,16+south*23)-(x-X))/6)
  if(blend>0){
   const h=height(x,z),target=level+south*(min(0,x+144)*.072+max(0,z+454)*.025)
   set(x,z,h+(target-h)*blend)
  }
 }
}
export function puntoMap(c){
 const fill=(ring,col)=>{
  c.beginPath();c.moveTo(...ring[0]);for(const p of ring.slice(1))c.lineTo(...p)
  c.closePath();c.fillStyle=col;c.fill()
 }
 for(const [x,z,b,w] of houses)fill([[-w/2,0],[w/2,0],[w/2,-6.8],[-w/2,-6.8]].map(([u,d])=>[x+cos(b)*u+sin(b)*d,z-sin(b)*u+cos(b)*d]),'#dfc3a6')
 fill(shop,'#c7a781');fill(roof,'#4eafc7')
 for(const p of medians)fill(p,'#c6c2ab')
 fill(island,'#ad845c');fill(circle(6.7),'#f4dfb9');fill(circle(3.2),'#9d876f')
}
export function buildPunto(ctx){
 const {scene,height,piece,frame,box,ball,tube,poly,block,lanes,paintTex}=ctx
 const meshes=[]
 function add(name,g,opts,cast=true){
  g.computeBoundingSphere()
  const m=new T.Mesh(g,new T.MeshLambertMaterial(opts))
  m.name=name;m.castShadow=cast;m.receiveShadow=true;m.boundingSphere=g.boundingSphere
  scene.add(m);meshes.push(m)
 }
 let seed=36576
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function grain(base,n){
  return paintTex(512,c=>{
   c.fillStyle=base;c.fillRect(0,0,512,512)
   for(let i=0;i<n;i++){
    c.fillStyle=i%2?'#ffffff24':'#1c100f37'
    c.fillRect(random()*512,random()*512,1+random()*2,1.8)
   }
  },1)
 }
 const pave=(name,rings,texture,lift)=>{
  const m=tiledSurface(ctx,rings,texture,lift,(i,x,z)=>[x/5,z/5])
  m.name=name;meshes.push(m)
 }
 pave('Calzada del Punto',[puntoPaving],grain('#57585d',37000),.026)
 pave('Aceras del Punto',puntoWalk,grain('#c2b6a4',18000),.077)
 for(const p of puntoWalk)lanes.reserve(p,'Acera')
 const stripes=[]
 function stripe(x,z,a,w,d){
  stripes.push([[-1,-1],[-1,1],[1,1],[1,-1]].map(([u,v])=>[x+cos(a)*u*w/2+sin(a)*v*d/2,z-sin(a)*u*w/2+cos(a)*v*d/2]))
 }
 for(const [x,z,a,w] of [[-143.1,-454.7,-.66,9],[-109.4,-490.5,-.267,8],[-127.35,-495,0,8],[-118.2,-441,.35,8]])
  for(let i=-4;i<=4;i++)stripe(x+i*cos(a)*w/9,z-i*sin(a)*w/9,a,.46,3)
 for(let i=0;i<96;i++){
  const a=i*PI/48,b=(i+1)*PI/48
  stripes.push([polar(a,8.12),polar(b,8.12),polar(b,8.26),polar(a,8.26)])
 }
 for(const [x,z,a] of [[-117.8,-454.4,-.17],[-129.7,-483.4,-.33],[-136.8,-456.8,2],[-116.8,-479,-.86]])
  for(let i=-2;i<=2;i++)stripe(x+i*.82*cos(a),z-i*.82*sin(a),a,.53,.28)
 pave('Pasos de peatones y línea de la glorieta',stripes,grain('#eeeade',9000),.043)
 const limestone=grain('#fff7eb',31000),ashlar=0xd4b68c,cap=0xf0d6aa,shadow=0xab8964
 const base=height(X,Z)
 poly(island,.36,[],true,'Fuente del Punto');lanes.reserve(island,'Fuente del Punto')
 // Sillares radiales, con junta retranqueada. El bordillo sigue la pendiente
 // mientras que las cuatro gradas progresan hacia una plataforma horizontal.
 const points=[],colors=[],uv=[]
 function quad(a,b,c,d,col,scale=1){
  const color=new T.Color(col).multiplyScalar(scale)
  for(const [x,y,z] of [a,b,c,a,c,d]){
   points.push(x,y,z);colors.push(color.r,color.g,color.b);uv.push((x+y*.6)/2,(z+y*.75)/2)
  }
 }
 function course(r,inner,low,high,n,k,col){
  const at=(a,d,t)=>{
   const [x,z]=polar(a,d)
   return [x,base+t+(height(x,z)-base)*max(0,1-t/1.1),z]
  }
  for(let j=0;j<n;j++){
   const a=(j+k*.5)*2*PI/n,b=a+2*PI/n,m=.007/r,s=.84+.22*random()
   quad(at(a,r,low),at(b,r,low),at(b,r,high),at(a,r,high),shadow,.77)
   quad(at(a+m,r+.012,low),at(b-m,r+.012,low),at(b-m,r+.012,high-.012),at(a+m,r+.012,high-.012),col,s)
   quad(at(a,r+.02,high),at(b,r+.02,high),at(b,inner,high),at(a,inner,high),col,s)
  }
 }
 course(R,7.36,-.09,.135,96,0,0xcac0ad)
 course(7.43,6.97,.09,.38,96,1,0xbda78a)
 course(7.04,6.52,.32,.67,96,0,0xc9ae88)
 course(6.6,6.05,.61,.955,96,1,0xcdb393)
 course(6.13,0,.91,1.19,96,0,0xe0c6a4)
 const g=new T.BufferGeometry()
 for(const [name,arr,size] of [['position',points,3],['color',colors,3],['uv',uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(arr,size))
 g.computeVertexNormals()
 add('Fuente del Punto',g,{map:limestone,vertexColors:true,side:T.DoubleSide})
 const a=2.83,local=(u,d)=>[X+u*cos(a)+d*sin(a),Z-u*sin(a)+d*cos(a)]
 const column=new T.LatheGeometry([[0,0],[.4,0],[.4,.07],[.35,.105],[.33,.16],[.27,.2],[.257,.26],
  [.246,3.55],[.248,3.61],[.28,3.64],[.28,3.69],[.267,3.71],[.31,3.79],[.35,3.84],[.38,3.86],[.38,3.93],[0,3.93]].map(p=>new T.Vector2(...p)),32)
 const center=frame(X,Z,a,base)
 for(const [y,w,h,col] of [[1.49,4.65,.61,ashlar],[1.84,2.1,.14,shadow],[1.96,2,.13,cap],[2.98,1.73,1.96,ashlar],[3.99,1.9,.12,shadow],[4.09,2.05,.12,cap],[4.18,2.12,.07,ashlar]])center(0,y,0,w,h,w,col)
 for(let j=0;j<4;j++){
  const b=a+j*PI/2,f=frame(X,Z,b,base)
  for(let k=0;k<4;k++){
   f(0,1.265+.158*k,3.83-.425*k,3.86,.159,.46,0xe7dcd0)
   f(0,1.332+.158*k,4.05-.425*k,3.88,.038,.06,0xfff1de)
  }
  for(const s of [-1,1]){
   f(s*2.08,1.49,3.32,.32,.61,1.46,ashlar)
   f(s*2.08,1.82,3.32,.39,.09,1.51,cap)
   f(s*.63,2.98,.901,.22,1.95,.15,cap)
   for(let n=-1;n<=1;n++)f(s*.63+n*.052,2.98,.98,.014,1.79,.02,shadow)
  }
  f(0,2.98,.88,1.03,1.81,.04,shadow);f(0,2.96,.908,.92,1.64,.04,ashlar)
  f(0,3.12,.94,.46,.54,.055,0xc0a37b)
  f(0,3.44,.95,.56,.11,.08,cap)
  for(let i=-1;i<=1;i++)f(.135*i,3.14,.977,.092,.29,.04,cap)
  const [x,z]=local(j<2?2.36:-2.36,j%2?2.36:-2.36),plinth=frame(x,z,a,base)
  for(const [y,w,h,c] of [[1.55,1.29,.74,ashlar],[1.97,1.4,.12,shadow],[2.06,1.27,.08,cap],[2.15,1.12,.12,ashlar],[6.18,.92,.11,ashlar],[6.27,1.03,.095,cap],[6.34,1.09,.055,shadow]])plinth(0,y,0,w,h,w,c)
  piece(column,x,base+2.21,z,1,1,1,0xf1dfc4,a)
  for(let k=0;k<4;k++)piece(tube,x,base+2.87+k*.85,z,.542-k*.005,.017,.542-k*.005,0xb59e81)
 }
 // Togado acéfalo. Secciones elípticas con pliegues verticales en el bajo
 // y oblicuos en el pecho. El manto cae sobre el hombro izquierdo.
 const toga=new T.BufferGeometry(),pos=[],faces=[]
 const profile=[[0,.38,.26,-.04],[.18,.37,.245,-.03],[.55,.355,.235,0],[.85,.405,.265,.045],
  [1,.41,.29,.035],[1.23,.365,.255,.02],[1.55,.438,.28,.01],[1.73,.411,.236,0],[1.8,.29,.19,-.02],[1.82,.15,.13,0],[1.81,0,0,0]]
 for(let j=0;j<=84;j++){
  const h=1.81*j/84,k=profile.findIndex(p=>p[0]>=h),l=profile[max(0,k-1)],r=profile[k]
  const lerp=i=>l[i]+(r[i]-l[i])*(h-l[0])/(r[0]-l[0]||1)
  for(let i=0;i<64;i++){
   const t=i*PI/32,edge=sin(t),front=max(0,cos(t)),top=min(1,max(0,(h-.51)*2))*front
   const drape=.032*sin(14*t+h*3+sin(t*4+h*4))*(1-top)+top*.045*sin(37*(h-.29*edge*edge-.18*edge))
   const [x,z]=local(lerp(3)+(lerp(1)+drape)*edge,(lerp(2)+drape)*cos(t))
   pos.push(x,base+4.21+h,z)
   const m=j*64+i,n=j*64+(i+1)%64
   if(j)faces.push(m-64,n-64,m,m,n-64,n)
  }
 }
 for(let i=0;i<64;i++)faces.push(84*64+i,84*64+(i+1)%64,pos.length/3)
 pos.push(X,base+6.01,Z)
 toga.setAttribute('position',new T.Float32BufferAttribute(pos,3));toga.setIndex(faces);toga.computeVertexNormals()
 add('Togado del Punto',toga,{color:0xe9e3d6,side:T.DoubleSide})
 // Borde grueso de la toga, del hombro al costado opuesto.
 for(let k=0;k<3;k++){
  const path=[]
  for(let i=0;i<=18;i++){
   const t=i/18,u=-.345+.69*t,[x,z]=local(u,.135+.184*sin(t*PI)+.013*k)
   path.push(new T.Vector3(x,base+5.57-.37*sin(PI*t)+.39*t-.115*k,z))
  }
  add('Pliegue del manto',new T.TubeGeometry(new T.CatmullRomCurve3(path),24,.044,6,false),{color:0xfaf2df})
 }
 const marble=new T.SphereGeometry(1,16,12)
 for(const [u,h,d,w,t,b,c] of [[.36,5.25,.04,.155,.69,.198,0xe6dece],[-.35,5.65,.03,.13,.3,.155,0xded7c7],[.045,5.99,0,.142,.077,.139,0xbfb8ab]]){
  const [x,z]=local(u,d);piece(marble,x,base+h,z,w,t,b,c,a)
 }
 // Marquesina OSM 228365428. La calle de servicio cruza entre el
 // mostrador y la isleta de los surtidores, paralela al escaparate.
 const sx=-143.14,sz=-473.96,angle=1.116,sy=height(sx,sz)
 const station=frame(sx,sz,angle,sy)
 const at=(u,d)=>[sx+u*cos(angle)+d*sin(angle),sz-u*sin(angle)+d*cos(angle)]
 const white=0xfcfcf8,blue=0x0075bb,navy=0x104462,steel=0x91a3a6,yellow=0xffc526
 poly(shop,.35,[],true,'Tienda Moeve')
 const shopGeo=new T.ExtrudeGeometry(new T.Shape(shop.map(([x,z])=>new T.Vector2(x,-z))),{depth:7.15,bevelEnabled:false})
 shopGeo.rotateX(-PI/2);shopGeo.translate(0,sy-3,0)
 add('Tienda Moeve',shopGeo,{color:0xe5ded2})
 station(0,4.59,0,10.76,.8,11.18,white)
 station(0,4.15,0,10.64,.12,11.06,0xcacdd0)
 station(0,4.065,0,10.55,.06,10.93,white)
 station(0,4.015,-5.56,11.4,.15,.38,0xc5c3ba)
 station(0,3.39,-5.44,11.45,.95,.35,white)
 station(0,1.42,-5.36,10.7,2.88,.18,navy)
 for(let i=-5;i<=5;i++){
  station(i,1.52,-5.23,.94,2.66,.08,i===0?0x173546:0x507987)
  if(i)station(i,1.3,-5.173,.95,.12,.02,0x56afc3)
  if(i===2||i===-3){
   station(i,1.5,-5.15,.82,1.23,.06,0x059ac6)
   for(let j=0;j<4;j++)station(i,1.85-.15*j,-5.1,.6-j*.08,.05,.02,white)
  }
 }
 for(let i of [-5.36,5.36,-1.57,1.57])station(i,1.47,-5.15,.26,2.97,.5,white)
 station(0,2.77,-5.19,9.98,.096,.21,lit(0xecfcff,'shop'))
 station(0,.15,-4.75,11,.3,1.02,0xb8b8b8)
 station(0,.225,-4.22,11,.13,.05,yellow)
 // Rótulos vectoriales en relieve con el trazo abierto de la m y la e.
 function logo(u,v,d,rot,scale){
  const [x,z]=at(u,d),letter=frame(x,z,rot,sy+v)
  const line=(x1,y1,x2,y2)=>{
   letter((x1+x2)*scale/2,(y1+y2)*scale/2,0,(hypot(x2-x1,y2-y1)+.019)*scale,.095*scale,.049,blue,atan2(y2-y1,x2-x1))
  }
  const arc=(cx,cy,r,start,end)=>{
   const p=t=>[cx+r*cos(t),cy+r*sin(t)]
   for(let i=0;i<16;i++)line(...p(start+(end-start)*i/16),...p(start+(end-start)*(i+1)/16))
  }
  for(const x of [-1.57,-1.29]){arc(x+.14,.105,.14,0,PI);line(x,.105,x,-.245)}
  line(-1.01,.105,-1.01,-.245)
  arc(-.64,0,.247,0,2*PI)
  for(const x of [-.018,1.26]){arc(x,0,.247,0,PI*1.79);line(x-.24,0,x+.247,0)}
  line(.34,.245,.585,-.245);line(.585,-.245,.84,.245)
 }
 logo(0,4.58,5.62,angle,1.04);logo(-5.41,4.58,0,angle-PI/2,1.04)
 logo(5.41,4.58,0,angle+PI/2,1.04);logo(0,3.39,-5.235,angle,.59)
 for(let i of [-1,1]){
  const u=i*3.1,pump=(x,y,d,...args)=>station(x,y,d+2.35,...args)
  pump(u,.103,.08,4.36,.23,1.21,yellow)
  pump(u,.206,.08,4.34,.08,1.17,0xacb0ae)
  pump(u,2.13,0,.66,4.15,.65,white);pump(u,.58,0,.76,.9,.72,blue)
  block(...at(u,2.43),4.36,1.18,angle,'Surtidores Moeve')
  for(const j of [-1,1]){
   const p=u+1.23*j
   pump(p,.76,.06,.98,1.02,.58,blue);pump(p,1.56,.06,.99,.67,.59,white)
   pump(p,1.99,.06,1.08,.24,.68,0x009ac7)
   station(p,3.988,2.68*j,1.55,.052,.48,lit(0xe6faff,'shop'))
   for(const s of [-1,1]){
    pump(p,1.59,.377*s,.53,.26,.045,0x112f40)
    pump(p,1.64,.401*s,.41,.087,.015,0x9beae2)
    for(const k of [-1,1]){
     pump(p+k*.38,.96,.405*s,.048,1.02,.06,0x202c36)
     pump(p+k*.38,1.32,.44*s,.11,.34,.07,k<0?0x36b881:yellow,.21*k)
    }
   }
  }
 }
 for(const i of [-1,1]){
  station(i*5.96,.79,-3.82,.84,1.68,2.26,0x42545b)
  block(...at(i*5.96,-3.82),.84,2.26,angle,'Expositor')
  for(let j=0;j<5;j++){
   station(i*5.96,.24+j*.32,-3.82,.92,.05,2.31,steel)
   for(let k=0;k<4;k++)station(i*5.96,.4+j*.32,-4.6+k*.5,.85,.25,.38,j%2?navy:blue)
  }
 }
 // Casas encaladas del lado de Salada, en la cuña entre las dos calles.
 const iron=0x293637,cream=0xfffaeb
 // Bordillos con tramos cortos que siguen la triangulación del firme.
 for(const path of puntoWalk){
  for(let i=0;i<path.length;i++){
   const [x,z]=path[i],[u,v]=path[(i+1)%path.length]
   const b=atan2(z-v,u-x),len=hypot(u-x,v-z),n=Math.ceil(len/.87)
   for(let j=0;j<n;j++){
    const t=(j+.5)/n,px=x+t*(u-x),pz=z+t*(v-z),r=.5/n
    const rise=height(px+r*(u-x),pz+r*(v-z))-height(px-r*(u-x),pz-r*(v-z))
    box(px,height(px,pz)+.048,pz,hypot(len/n,rise)-.009,.12,.19,0xccc6b7,b,0,atan2(rise,len/n))
   }
  }
 }
 for(const [x,z] of [[-111.98,-450],[-111.76,-452],[-111.38,-454],[-110.86,-456],[-110.05,-458],[-109.28,-460]]){
  piece(tube,x,height(x,z)+.4,z,.15,.78,.15,iron)
  piece(tube,x,height(x,z)+.69,z,.16,.053,.16,steel)
  block(x,z,.15,.15,0,'Bolardo')
 }
 for(const [x,z,b,w,floors] of houses){
  const y=height(x,z),front=frame(x,z,b,y),h=3.12*floors+.66
  front(0,h/2-2,-3.4,w,h+4,6.8,cream)
  front(0,.01,0,w,1.08,.1,0x948572)
  front(0,h-.23,.03,w+.1,.18,.23,white)
  front(0,h+.25,-.1,w,.58,.21,0xf5ebd7)
  front(0,h+.57,-.09,w+.05,.08,.28,0xb6a189)
  front(w*.31,h+.67,-2.5,1.05,1.4,.91,white)
  front(w*.31,h+1.39,-2.5,1.24,.13,1.02,0xc0ad98)
  const n=Math.floor(w/2.5)
  for(let i=0;i<n;i++)for(let level=0;level<floors;level++){
   const u=w*((i+.5)/n-.5),door=i===0||level,top=2.55+level*3.12
   const bottom=level?level*3.12+.09:door?-.45:1.04
   front(u,(bottom+top)/2,.068,1.27,top-bottom,.13,0xe0d5c3)
   front(u,(bottom+top)/2,.145,1.06,top-bottom-.1,.042,i===0&&!level?0x554331:0x374b50)
   front(u,top+.035,.1,1.45,.11,.26,white)
   if(i%3===1&&level)front(u,top-.46,.18,.99,.82,.018,lit(0xa6a498,'home'))
   front(u,top-.5,.19,1.04,.045,.045,0x979e99)
   front(u,(bottom+top)/2,.19,.04,top-bottom,.04,0xd1c2af)
   if(!door||level){
    const d=level?.57:.25
    front(u,bottom,.22,1.5,.115,d+.28,0xbfb8ab)
    front(u,bottom+1,d,1.42,.06,.05,iron)
    for(let k=-5;k<=5;k++)front(u+k*.128,bottom+.5,d,.026,1,.028,iron)
    for(let k of [-1,1])front(u+k*.64,bottom+1,d/2,.045,.05,d,iron)
   }
  }
  block(x-sin(b)*3.4,z-cos(b)*3.4,w,6.8,b,'Fachada')
 }
 // Rampas superpuestas sobre el muro encalado al este de la calzada.
 function rail(x1,z1,x2,z2,y1,y2,wall=false){
  const len=hypot(x2-x1,z2-z1),slope=atan2(y2-y1,len),b=atan2(z1-z2,x2-x1)
  const f=frame((x1+x2)/2,(z1+z2)/2,b,(y1+y2)/2),L=hypot(len,y2-y1)
  if(wall){
   f(0,-2.95,0,L+.08,5.9,.26,white,slope)
   f(0,0,0,L+.13,.13,.36,0xd0c3b0,slope)
   block((x1+x2)/2,(z1+z2)/2,len,.27,b,'Muro de la rampa')
  }
  const n=Math.ceil(len/1.53)
  for(let j=0;j<=n;j++)f((j/n-.5)*len,.53+(j/n-.5)*(y2-y1),.01,.052,1.06,.052,steel)
  for(let v of [.39,.73,1.05])f(0,v,0,L,.046,.054,steel,slope)
 }
 rail(-103,-476,-106.5,-461,-10,-8.55,true)
 rail(-106.5,-461,-110,-451,-8.55,-7.2,true)
 rail(-110,-451,-111,-441,-7.2,-6.2,true)
 rail(-102.2,-476,-106.3,-459,-5.85,-7.66,true)
 rail(-106.3,-459,-109.4,-450,-7.66,-6.9,true)
 rail(-101.5,-476,-105.55,-459,-5.41,-3.5,true)
 rail(-105.55,-459,-108.35,-450,-3.5,-2.4,true)
 for(const [x,z,u,v] of [[-148.8,-465.7,-149,-457],[-149,-457,-154,-449],[-154,-449,-165.8,-434],[-149.9,-486.9,-134,-486]]){
  rail(x,z,u,v,height(x,z)+.1,height(u,v)+.1)
  block((x+u)/2,(z+v)/2,hypot(x-u,z-v),.12,atan2(z-v,u-x),'Barandilla')
 }
 for(const [x,z] of [[-112,-447],[-109,-458],[-106.7,-469],[-104.5,-483],[-132,-450.4],[-126.4,-440],[-123,-485.5]]){
  ctx.lamp(x,z);block(x,z,.25,.25,0,'Farola')
 }
 for(const [x,z] of [[-147,-460],[-136.5,-485.4],[-133.1,-493],[-155,-445]]){
  const y=height(x,z)
  piece(tube,x,y+3.45,z,.115,7,.115,steel)
  for(const s of [-1,1]){
   box(x+s*.88,y+6.6,z,1.8,.065,.09,steel,0,0,.12*s)
   piece(ball,x+s*1.83,y+6.63,z,.39,.117,.19,lit(0xfff6d2,'lantern'))
  }
  block(x,z,.2,.2,0,'Farola')
 }
 for(let [x,z] of [[-100,-472],[-101,-466],[-102,-455],[-101,-484],[-98,-495],
  [-158,-476],[-153,-465],[-154,-459],[-158,-456],[-161,-451],[-144,-490],[-150,-492],[-163,-463],[-163,-487],[-168,-470]]){
  ctx.tree(x,z,.84+random()*.59)
 }
 // Palmeras junto a la bajada de Balcón de la Bahía.
 for(const [x,z,h] of [[-158,-447,5.1],[-162,-443,4.8],[-144,-445,4.7],[-150,-437,3.8],[-155,-431,4.35]]){
  const y=height(x,z)
  block(x,z,.52,.52,0,'Palmera')
  piece(tube,x,y+h/2,z,.49,h,.49,0x786045)
  for(let i=0;i<h*5;i++)piece(tube,x,y+i*.2,z,.54,.056,.54,0x99744a)
  for(let k=0;k<23;k++){
   const b=k*2.4,w=.42+random()*.25,c=[0x47601f,0x8c9738,0x5f7826,0x718538][k%4],tilt=k%4*.32
   let d=0,v=0
   for(let j=0;j<4;j++){
    const t=-.78+tilt+j*.43,r=d+.32*cos(t)
    piece(ball,x+sin(b)*r,y+h+v-.32*sin(t),z+cos(b)*r,w*(1-j*.16)*.61,.083,.46,c,b,t)
    d+=.61*cos(t);v-=.61*sin(t)
   }
  }
 }
 for(const [x,z,b] of [[-145.8,-456.2,-.63],[-106.2,-489,2.88],[-112.9,-443,2.92]]){
  const y=height(x,z),f=frame(x,z,b,y)
  piece(tube,x,y+1.38,z,.073,2.76,.073,steel)
  block(x,z,.1,.1,0,'Señal')
  f(0,2.63,0,.73,.73,.049,white);f(0,2.63,.036,.68,.68,.041,0x1762a1)
  for(let i=0;i<16;i++)f(0,2.39+i*.031,.067,.57-i*.036,.034,.021,white)
  f(0,2.56,.092,.055,.16,.026,iron,.12)
  for(let i of [-1,1])f(.05*i,2.45,.092,.045,.16,.025,iron,i*.51)
  f(0,2.69,.092,.067,.067,.025,iron)
 }
 for(const [x,z] of [[-120.2,-479.8],[-131,-456.4],[-113.4,-465.2],[-135,-475.3]]){
  const y=height(x,z)
  piece(tube,x,y+.035,z,.66,.027,.66,0x333635)
  piece(tube,x,y+.054,z,.55,.013,.55,0x4c4a46)
 }
 return meshes
}
