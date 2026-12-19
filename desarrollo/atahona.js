import * as T from 'three'
import {tiledSurface} from './sanjuan.js'
import {lit,windowPane} from './luz.js'

const {sin,cos,hypot,PI,atan2,abs,min,max}=Math
const white=0xfffdf7,blue=0x46586b,iron=0x232429,wood=0x51362b,ochre=0xd39a39
// Vistas del 18 de diciembre. Las coordenadas de las cámaras son estimaciones
// por perspectiva. El teléfono no guardó las fracciones GPS en estas copias.
const sidon=[40.11,-94.86],salvochea=[38.72,-98.47],axis=atan2(1,5)
// Al bajar, la arista 2 de Telefónica (149) termina donde empieza
// la fachada de los dos balcones de la 159. Ambas fachadas comparten este vértice de Catastro.
const brickEnd=[27.63,-92.38],lowerStart=[14.82,-89.84],balconyOffset=1.13
const centre=x=>-88.82-.2*x
export const atahonaDestination=['Calle Atahona',45.5,-97]
export const umbrellaDestination=['Paraguas de Atahona',30,-95.5]
export function atahonaFront(id,floors,i){
 return id===149&&(i===2||i===3)||id===166&&i>=7&&i<=10||
  id===158&&(floors===2&&i===10||floors===3&&i===2)||
  id===159&&i===3||id===179&&i===6||id===20&&i===3
}
export function atahonaRoof(id,floors,top){
 if(id===149)return 13.41
 if(id===166&&floors===2)return 13.33
 if(id===158&&floors===2)return 8.96
 return top
}

// Ésta es una restricción de cámara. Bajo los paraguas se sigue circulando.
export function underUmbrellas(x,z,y,height){
 if(x<-5||x>42||abs(z-centre(x))>3.2)return y
 const margin=max(0,-2.5-x,x-38.9,abs(z-centre(x))-2)
 return min(y,height(x,z)+2.87+margin*2.7)
}

function umbrellas({scene,height,paintTex,box,piece,tube}){
 // Un patrón de tela y una sola geometría para las tres hileras.
 const fabric=paintTex(512,g=>{
  g.fillStyle='#b59470';g.fillRect(0,0,512,512)
  for(let j=0;j<8;j++){
   const a=j*PI/4
   g.fillStyle=['#997253','#c3a382','#af8d6a','#b99773'][j%4]
   g.beginPath();g.moveTo(256,256)
   for(let b of [a,a+PI/4])g.lineTo(256+250*cos(b),256+250*sin(b))
   g.closePath();g.fill()
  }
  for(let k=0;k<1100;k++){
   const x=(k*277.09)%512,y=256+252*sin(k*307),r=k%13===0?7:2.5
   g.fillStyle=k%3?'#fff5dccc':'#72553938'
   g.fillRect(x-r,y-1,r*2,2);g.fillRect(x-1,y-r,2,r*2)
  }
  for(let j=0;j<8;j++){
   const a=j*PI/4,b=a+PI/4
   g.strokeStyle='#5e4d3e';g.lineWidth=8
   g.beginPath();g.moveTo(256,256);g.lineTo(256+250*cos(a),256+250*sin(a))
   g.lineTo(256+250*cos(b),256+250*sin(b));g.stroke()
   g.lineWidth=3.4;g.strokeStyle='#ffeaca';g.stroke()
  }
 },1)
 const points=[],uv=[],faces=[]
 for(const [r,h] of [[0,0],[.345,-.071],[.514,-.164],[.605,-.258]]){
  for(let j=0;j<8;j++){
   const a=j*PI/4,t=r/.605*248/512
   points.push(r*cos(a),h,r*sin(a));uv.push(.5+t*cos(a),.5-t*sin(a))
  }
 }
 for(let i=0;i<24;i++){
  const j=i%8===7?i-7:i+1
  if(i>=8)faces.push(i,j,i+8)
  faces.push(j,j+8,i+8)
 }
 const canopy=new T.BufferGeometry()
 canopy.setAttribute('position',new T.Float32BufferAttribute(points,3))
 canopy.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 canopy.setIndex(faces);canopy.computeVertexNormals()
 const count=38,cloth=new T.InstancedMesh(canopy,new T.MeshLambertMaterial({map:fabric,side:T.DoubleSide,flatShading:true}),3*count)
 const hook=new T.TorusGeometry(.062,.011,5,10,PI),m=new T.Object3D()
 let index=0
 for(let i=0;i<count;i++){
  const x=-1.52+i*1.073,z=centre(x),y=height(x,z)+3.94+.055*cos(i*7)
  box(x,y+.054,z,4.3,.011,.011,iron,axis+PI/2)
  for(let j=-1;j<=1;j++){
   const u=x+j*sin(axis)*1.14,v=z+j*cos(axis)*1.14
   // Dejar libre el vuelo del balcón superior y su línea de visión.
   if(j===1&&abs(u-(brickEnd[0]-balconyOffset*cos(axis)))<1.38)continue
   const h=y-.1*(1-abs(j)),a=axis+PI/8+.047*sin(i*1.7+j)
   m.position.set(u,h,v);m.rotation.set(.067*cos(i+j),a,.078*sin(i-j));m.updateMatrix()
   cloth.setMatrixAt(index++,m.matrix)
   piece(tube,u,h-.31,v,.015,.98,.015,0x51402f)
   piece(tube,u,h-.164,v,.046,.09,.046,0x684d34)
   const b=i*4.29+j*1.1
   piece(hook,u+.062*cos(b),h-.793,v-.062*sin(b),1,1,1,0x604731,b,0,PI)
   piece(tube,u+.124*cos(b),h-.764,v-.124*sin(b),.023,.068,.023,0x604731)
  }
 }
 cloth.count=index
 cloth.castShadow=cloth.receiveShadow=true;cloth.computeBoundingSphere();scene.add(cloth)
 return cloth
}

// Vértices de Catastro y garganta estrecha entre las dos esquinas.
const road=[[-4.41,-89.7],[14.41,-93.53],salvochea,[37.33,-102.14],[41.89,-100.49],
 [43.85,-99.03],[49.27,-99.53],[49.3,-95.94],[46.92,-95.59],[49.22,-88.9],
 [44.34,-87.1],[41.96,-95.1],sidon,brickEnd,lowerStart,[3.63,-87.62],[-3.73,-86.07]]
const walk=[sidon,[41.96,-95.1],[44.34,-87.1],[42.52,-87.39]]
export const atahonaPaving=[road,walk]

function paving(ctx){
 const {paintTex,groundFrame,height,piece,tube}=ctx
 const blocks=paintTex(512,g=>{
  g.fillStyle='#625d57';g.fillRect(0,0,512,512)
  for(let i=0;i<40;i++)for(let j=-1;j<22;j++){
   const x=i*12.8,z=(j+i%2*.5)*512/21
   const l=56+5*cos(31*i+49*j)+2*cos(i*j)
   g.fillStyle='hsl(32, 6%, '+l+'%)';g.fillRect(x,z,11.8,23.2)
   g.fillStyle='#e6dec24a';g.fillRect(x,z,1.3,22)
  }
  for(let j=0;j<16;j++){
   g.fillStyle='#7e7870';g.fillRect(j*32,248,32,16)
   for(let z of [27,249,468]){
    g.fillStyle='#9f978b';g.fillRect(j*32,z,30.5,12)
   }
  }
  for(let i=0;i<16500;i++){
   g.fillStyle=i%2?'#ffffff30':'#29190823'
   g.fillRect(i*167.13%512,i*29.57%512,1.7,1.7)
  }
 },1)
 const tiles=paintTex(512,g=>{
  g.fillStyle='#e6d9c2';g.fillRect(0,0,512,512);g.translate(256,256);g.rotate(PI/4)
  const l=512/Math.sqrt(2)/5
  for(let i=-8;i<8;i++)for(let j=-8;j<8;j++){
   g.fillStyle='hsl(29, 17%, '+(68+3*sin(i*57+j*21))+'%)'
   g.fillRect(i*l,j*l,l-2,l-2)
  }
 },1)
 for(const [x,z,r] of [[40.98,-96.51,.335],[40.17,-97.27,.28],[23.54,-93.53,.297]]){
  const a=atan2(height(x+.27,z)-height(x-.27,z),.54)
  for(const [w,h,col] of [[r,.066,0x443d38],[r*.89,.076,0x716253],[r*.71,.083,0x554b41],[r*.32,.09,0x776a5c]])
   piece(tube,x,height(x,z)+h,z,w*2,.021,w*2,col,0,0,a)
  const f=groundFrame(x,z,axis,.22)
  for(let j=0;j<12;j++)f(r*.63*cos(j*PI/6),.102,r*.63*sin(j*PI/6),.032,.012,.033,0x302d28)
 }
 {
  const f=groundFrame(24.25,centre(24.25),axis,.24)
  f(0,.064,0,.39,.028,.38,0x756351);f(0,.082,0,.31,.017,.32,iron)
  for(let i=-4;i<=4;i++)f(.034*i,.091,0,.015,.005,.32,0x928979)
 }
 return [tiledSurface(ctx,[road],blocks,.054,[0,centre(0)+2],[cos(axis),-sin(axis)]),
  tiledSurface(ctx,[walk],tiles,.074,sidon,[.307,.952])]
}

// u crece hacia la derecha de quien mira la fachada desde la calle.
function face(ctx,[x,z],[X,Z],reverse=false){
 const a=atan2(z-Z,X-x)+(reverse?PI:0),c=cos(a),s=sin(a)
 const f=ctx.frame(x,z,a,0)
 f.point=(u,d=0)=>[x+c*u+s*d,z-s*u+c*d]
 f.floor=(u,d)=>ctx.height(...f.point(u,d))+.06
 f.angle=a
 f.disc=(u,y,d,r,t,col)=>{
  const [p,q]=f.point(u,d)
  ctx.piece(ctx.tube,p,y,q,r*2,t,r*2,col,a,PI/2)
 }
 f.panel=(u,y,d,w,h,map)=>{
  const [p,q]=f.point(u,d)
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map}))
  m.geometry.rotateY(a);m.geometry.translate(p,y,q);m.receiveShadow=true
  m.geometry.computeBoundingSphere();m.boundingSphere=m.geometry.boundingSphere
  ctx.scene.add(m);ctx.meshes.push(m)
 }
 return f
}

function exchange(ctx){
 const {paintTex,block,piece,tube}=ctx
 const front=face(ctx,sidon,[46.23,-75.89],true),side=face(ctx,sidon,brickEnd)
 const top=13.41
 for(const [f,w] of [[front,19.93],[side,12.72]]){
  const courses=paintTex(512,g=>{
   g.fillStyle='#99826c';g.fillRect(0,0,512,512)
   for(let j=0;j<40;j++)for(let i=-1;i<12;i++){
    const x=(i+j%2*.5)*512/12,y=j*12.8
    g.fillStyle='hsl(32, 32%, '+(76+3.3*sin(16*i+j*29))+'%)'
    g.fillRect(x,y,41.4,11.44)
    g.fillStyle='#f8e6d3';g.fillRect(x,y,41.3,1.08)
   }
  },1)
  courses.repeat.set(w/2.95,(top-5)/2.95)
  const u=f===front?-w/2:w/2
  f.panel(u,(top+5)/2,.012,w,top-5,courses)
  f(u,top-1,.026,w,.165,.053,white)
  f(u,top,.033,w+.075,.065,.132,0x645d50)
  for(let i=0;i<36;i++){
   const k=u+w*((i+.5)/36-.5)
   f(k,f.floor(k)-.142,.022,w/36+.006,1.38,.096,0xede8dc)
  }
  for(const k of (f===front?[-1.88]:[1.6,4.55,7.5,10.45])){
   const y=f===front?8.89:8.87-.138*k
   f(k,y+1.12,.071,1.21,2.38,.16,0x171719)
   for(let j=-4;j<=4;j++)f(k+.119*j,y+1.11,.16,.101,2.19,.051,0x2d2929)
   f(k,y+.12,.2,1.24,.088,.048,iron)
   f(k,y-.34,.247,1.59,.589,.558,ochre)
   f(k,y-.66,.171,1.33,.16,.37,0xad6e24)
   f(k,y+2.42,.23,1.65,.312,.6,ochre)
   f(k,y+2.622,.15,1.47,.125,.4,0xe6b45e)
   for(const i of [-1,1])f(k+.62*i,y+1.13,.14,.08,2.26,.265,0xe5cfb6)
  }
 }
 // Acceso en la calle Sidón y equipos de climatización en jaulas.
 front(-8.98,9.12,.108,5.05,3.54,.29,0x252326)
 for(let u of [-10.26,-7.65]){
  front(u,9.07,.282,2.02,3.29,.062,0x17191a)
  for(let j=-6;j<=6;j++)front(u+j*.14,9.05,.33,.026,3.13,.017,0x323331)
 }
 front(-8.95,9.03,.22,.46,3.75,.65,0xd7c3a8)
 front(-8.96,10.98,.49,5.35,.49,1.03,white)
 for(const u of [-5.47,-4.26]){
  front(u,11.57,.344,.919,.785,.61,0xe6e1d7)
  front.disc(u+.107,11.55,.66,.247,.038,0x3c4041)
  for(let i=0;i<4;i++)front(u+.107,11.55,.692,.476,.017,.024,0xb6b8ac,i*PI/4)
  front.disc(u+.107,11.55,.71,.055,.022,white)
  for(const j of [-1,1])for(let i=0;i<8;i++)front(u+j*.511,11.56,.092*i,.014,.87,.012,iron)
  for(const j of [-1,1]){
   front(u+j*.51,11.56,.74,.032,.911,.037,iron)
   front(u,11.56+j*.44,.38,1.04,.04,.793,iron)
   front(u+j*.469,10.863,.18,.04,.54,.035,iron,.33)
  }
  for(let j=-9;j<=9;j++)front(u+j*.051,11.56,.752,.009,.87,.012,iron)
  for(let j=-4;j<=4;j++)front(u,11.56+j*.09,.748,1,.009,.009,iron)
 }
 const plaque=paintTex(256,g=>{
  g.fillStyle='#25436b';g.fillRect(0,0,256,256);g.fillStyle='#9ebe41';g.fillRect(0,169,256,87)
  g.fillStyle='#ffffff';g.font='italic 43px serif';g.textAlign='center';g.fillText('Telefónica',128,103,236)
 },1)
 front.panel(-5.84,9.81,.1,.567,.65,plaque)
 front(-5.84,9.22,.066,.553,.286,.081,0x355d7d)
 for(const u of [-.64,-11.22])front(u,10.01,.106,.236,.21,.206,iron)
 // Dos cubos con ruedas y la boca de vidrio junto al chaflán.
 for(const u of [-5.14,-3.69]){
  const y=front.floor(u,.79)
  front(u,y+.61,.79,1.29,.88,.86,0x25272a)
  front(u,y+.934,1.222,1.32,.033,.031,0x434547)
  front(u,y+.653,1.223,.232,.123,.021,0x7d8480)
  front(u,y+.61,1.236,.195,.065,.016,iron)
  front(u,y+1.084,.79,1.38,.097,.94,0x16181c)
  front(u,y+1.15,.78,1.2,.078,.788,0x353639)
  for(const j of [-1,1]){
   front(u+j*.39,y+1.21,.783,.18,.065,.122,iron)
   for(const d of [.48,1.116])front.disc(u+j*.49,y+.087,d,.124,.092,iron)
  }
  block(...front.point(u,.79),1.31,.91,front.angle,'Contenedor')
 }
 front(-4.42,8.02,1.33,3.09,.042,.044,0x815e52)
 for(const u of [-5.96,-2.88])front(u,7.613,1.33,.046,.86,.046,0x815e52)
 const y=front.floor(-.96,.79)
 front(-.96,y+.591,.79,.866,1.182,.67,0x287362)
 const [x,z]=front.point(-.96,.79)
 piece(tube,x,y+1.157,z,.654,.872,.654,0x3d8d78,front.angle,0,PI/2)
 front.disc(-.96,y+1.113,1.135,.145,.038,0xe7d182)
 front.disc(-.96,y+1.113,1.165,.11,.038,iron)
 front(-.96,y+.543,1.134,.59,.64,.032,0xf0dfb8)
 const glassSign=paintTex(128,g=>{
  g.fillStyle='#ece1b7';g.fillRect(0,0,128,128)
  g.fillStyle='#265947';g.textAlign='center';g.font='bold 18px serif'
  g.fillText('SOLO',64,49);g.fillText('VIDRIO',64,71)
  g.fillRect(43,87,42,12)
 },1)
 front.panel(-.96,y+.543,1.156,.548,.597,glassSign)
 block(x,z,.87,.68,front.angle,'Vidrio')
}

export function buildAtahona(ctx){
 ctx.meshes=[...paving(ctx),umbrellas(ctx)]
 exchange(ctx)
 houses(ctx)
 return ctx.meshes
}
function houses(ctx){
 const {piece,ball}=ctx
 const pot=new T.CylinderGeometry(.5,.32,1,10)
 const handle=new T.TorusGeometry(.065,.012,6,14)
 function plant(f,u,y=f.floor(u)+2.05,col=0x9e5439){
  const [x,z]=f.point(u,.17)
  piece(pot,x,y,z,.238,.243,.238,col)
  piece(pot,x,y+.095,z,.263,.056,.263,col)
  for(let i=0;i<3;i++){
   const k=u+.128*(i-1),h=y+.399+.104*sin(i*3.96+u),a=f.angle+i*2.4
   f((u+k)/2,y+.232,.175,.017,.333,.017,0x40532c,(u-k)*3)
   const [px,pz]=f.point(k,.203)
   piece(ball,px,h-.11,pz,.193,.072,.097,i===1?0x354a27:0x233d24,a,.16,(i-1)*.52)
   for(let j=0;j<5;j++){
    const b=a+j*PI*2/5
    piece(ball,px+.057*cos(b),h,pz-.057*sin(b),.105,.025,.048,j%2?0xc01026:0xeb172f,b,.1,-.29+.21*cos(j+u))
   }
   piece(ball,px,h+.019,pz,.024,.021,.024,0xf8af31)
  }
 }
 function render(f,w,plinth,roof,tone=blue){
  // La cal cubre las paredes originales. El zócalo baja por tramos.
  const floor=min(f.floor(0),f.floor(w))-.42
  f(w/2,(roof+floor)/2,.001,w,roof-floor,.028,white)
  const n=Math.ceil(w/2.83)
  for(let i=0;i<n;i++){
   const u=w*(i+.5)/n
   f(u,f.floor(u)+plinth-.83,.023,w/n+.003,1.66,.044,tone)
  }
  f(w/2,roof-.135,.078,w+.012,.151,.183,0xeae5da)
  f(w/2,roof-.04,.142,w+.125,.11,.327,white)
  f(w/2,roof+.048,.124,w+.147,.082,.351,0xbbb2a4)
 }
 function grille(f,u,y,w,h,balcony=false){
  const d=balcony ? .408 : .182
  const n=Math.ceil(w/.116)
  for(let j=0;j<=n;j++)f(u+w*(j/n-.5),y,d,.024,h,.024,iron)
  for(const v of [-1,0,1])f(u,y+v*(h-.021)/2,d,w+.042,.029,.035,iron)
  for(const j of [-1,1])for(const v of [-1,1])f(u+j*w/2,y+v*(h-.021)/2,d/2,.029,.03,d,iron)
 }
 function window(f,u,y,w=1.03,h=1.49,shutter=false,arch=false){
  f(u,y,.041,w+.143,h+.14,.046,0xe1dbd1)
  f(u,y,.071,w,h,.032,windowPane(0x41403c,u,y))
  if(arch){
   f.disc(u,y+h/2,.055,w*.534,.027,0xe2ddd1)
   f.disc(u,y+h/2,.076,w*.492,.02,iron)
  }
  for(const i of [-1,0,1])f(u+i*(w-.036)/2,y,.102,.049,h,.046,shutter?white:0xbdb6a9)
  if(shutter){
   const n=Math.ceil(h/.054)
   for(let j=0;j<n;j++)f(u,y+h*((j+.5)/n-.5),.111,w,.045,.045,0xefece5)
   f(u,y,.142,.046,h,.032,white)
  }else grille(f,u,y,w+.027,h+.026)
  f(u,y-h/2-.046,.115,w+.159,.071,.26,0xded8cd)
 }
 function door(f,u,w,h,steps=false,arched=false){
  const y=f.floor(u)+(steps ? .289 : .028)
  f(u,y+h/2,.062,w+.354,h+.38,.122,white)
  f(u,y+h/2,.139,w+.092,h+.102,.049,steps?0x171719:0x251d1b)
  if(arched)f.disc(u,y+h,.129,w*.527,.086,wood)
  const n=2*Math.ceil(w/.204)
  for(let j=0;j<n;j++){
   const t=u+w*((j+.5)/n-.5)
   // Hoja derecha entornada. El hueco queda en sombra dentro de la huella.
   const open=steps&&j>=n/2
   f(t,y+(open?h-.376:h/2),.177,w/n-.006,open ? .752 : h,.045,j%3?wood:0x462e26)
   if(steps&&j%2)for(const v of (open?[h-.65,h-.139]:[.192,1.03,h-.87,h-.65,h-.139]))f.disc(t,y+v,.216,.019,.02,0xae9168)
  }
  if(steps){
   f(u,y+h-.75,.213,w,.085,.064,0x37221c)
   f(u+w*.43,y+(h-.77)/2,.172,w*.14,h-.77,.042,0x32221d)
   for(const j of [-1,1])f(u+j*(w/2+.102),y+h/2,.157,.128,h+.15,.165,white)
   f(u,y+h+.091,.142,w+.32,.123,.23,white)
   for(let j=0;j<2;j++){
    f(u,y-.081-.15*j,.206+.105*j,w+.23,.161,.46+j*.21,0xe6e1d8)
    f(u,y-.04-.15*j,.44+.21*j,w+.235,.017,.024,0xb7af9c)
   }
   f(u-w/2-.369,y+2.12,.071,.314,.144,.053,0xb6b0a5)
  }
  f.disc(u-w*.147,y+1.106,.227,.043,.044,0xb99c64)
  const [x,z]=f.point(u-w*.147,.265)
  piece(handle,x,y+1.051,z,1,1,1,0xad9265,f.angle)
 }
 function lamp(f,u){
  const y=f.floor(u)+2.81
  f(u,y+.216,.202,.04,.043,.429,iron)
  f(u,y,.361,.184,.302,.178,lit(0xffebbe,'sconce'))
  for(let j of [-1,1])f(u,y+j*.169,.361,.25,.055,.244,iron)
  for(let j of [-1,1])f(u+j*.092,y,.449,.018,.3,.018,iron)
 }
 function pipe(f,u,h){
  const y=f.floor(u)
  f(u,(h+y)/2,.121,.078,h-y,.078,0xcac9c2)
  f(u,y+.73,.13,.109,1.471,.116,blue)
  for(let v of [1.35,2.4,4.7])f(u,y+v,.131,.132,.045,.135,iron)
 }
 // Dos balcones en el mismo eje entre el muro de Telefónica y el portón.
 // Los dos pisos comparten carpintería y forja. El vuelo deja paso a pie de calle.
 function balcony(f,u,y){
  const w=1.54
  f(u,y-.104,.207,1.72,.126,.476,0xd3cbbc)
  f(u,y-.029,.235,1.79,.066,.542,white)
  f(u,y+1.065,.047,1.33,2.185,.08,0xcac1b2)
  f(u,y+1.057,.087,1.222,2.116,.053,0x443630)
  for(const sign of [-1,1]){
   const k=u+sign*.293
   f(k,y+1.061,.12,.559,2.045,.04,0xe9e1d3)
   f(k,y+1.238,.146,.463,1.552,.021,windowPane(0x43505a,k,y))
   for(const v of [.96,1.5])f(k,y+v,.161,.484,.033,.026,white)
   f(k,y+.25,.153,.44,.309,.031,0xcfc6b6)
   // Retornos laterales de la barandilla.
   for(const d of [.15,.28,.41])f(u+sign*w/2,y+.5,d,.028,1,.028,iron)
   for(const v of [.087,.91,1])f(u+sign*w/2,y+v,.212,.037,.036,.425,iron)
  }
  grille(f,u,y+.5,w,1,true)
  f(u,y+1,.408,w+.056,.043,.052,iron)
  for(const sign of [-1,1])for(const v of [.31,.69]){
   const [x,z]=f.point(u+sign*.115,.427)
   piece(handle,x,y+v,z,1.45,1.45,1.45,iron,f.angle)
  }
  f(u,y+2.202,.089,1.51,.086,.221,white)
 }

 const middle=face(ctx,brickEnd,lowerStart)
 render(middle,13.06,1.135,13.28)
 const bay=balconyOffset,portal=3.42,garage=portal+3.46,gy=middle.floor(garage)
 const sill=middle.floor(bay)+.73
 balcony(middle,bay,sill)
 balcony(middle,bay,sill+3.48)
 door(middle,portal,1.327,2.84,true)
 middle(garage,gy+1.41,.054,3.54,3.36,.1,white)
 middle(garage,gy+1.303,.123,3.1,3.16,.053,iron)
 for(let j=-15;j<=15;j++)middle(garage+.097*j,gy+1.235,.163,.09,2.954,.048,j%3?0x44332f:0x392c28)
 for(let j of [-1,1]){
  middle(garage+j*1.684,gy+1.69,.122,.302,2.483,.17,white)
  for(let k=0;k<4;k++)middle(garage+j*1.684,gy+.674+.563*k,.205,.317,.029,.038,0xd2cabb)
  middle.disc(garage+j*.063,gy+1.044,.224,.036,.035,0x9d8b63)
 }
 middle(garage,gy+2.2,.219,.306,.51,.021,0xfff4da)
 middle(garage,gy+2.029,.235,.275,.126,.023,0xdcae26)
 middle.disc(garage,gy+2.259,.244,.123,.014,0xbe2f29)
 middle.disc(garage,gy+2.259,.255,.087,.015,0x3c5173)
 middle(garage,gy+2.26,.27,.198,.025,.02,0xbd3020,-.8)
 window(middle,garage,gy+4.36,1.24,2.03,true)
 grille(middle,garage,gy+4.03,1.395,1.116,true)
 // Dos roscas de cal en los laterales del dintel de la cochera.
 for(const j of [-1,1]){
  middle.disc(garage+j*1.61,gy+3.038,.171,.296,.092,white)
  middle(garage+j*1.61,gy+2.945,.158,.58,.256,.127,white)
 }
 for(const u of [9.78,12.41])window(middle,u,middle.floor(u)+1.43,1.14,1.39,false,true)
 door(middle,11.1,1.04,2.52)
 for(const u of [portal,9.78,12.36])window(middle,u,9.76,1.04,1.57,true)
 for(const u of [2.15,portal+1.34,8.99,11.78])plant(middle,u)
 lamp(middle,10.45)

 const lower=face(ctx,lowerStart,[3.63,-87.62])
 render(lower,11.41,1.06,14.24)
 door(lower,4.64,1.26,2.69);door(lower,9.96,1.18,2.58)
 for(const u of [1.17,3.04,6.75,8.31])window(lower,u,lower.floor(u)+1.55)
 for(const u of [1.72,4.64,7.2,9.96])window(lower,u,7.81,1.08,1.73,true)
 for(const u of [.47,2.21,5.67,7.56,9.06,10.97])plant(lower,u)
 pipe(lower,3.86,14.1)
 const bottom=face(ctx,[3.63,-87.62],[-3.73,-86.07])
 render(bottom,7.52,.94,8.96,0x6a737a)
 window(bottom,1.23,bottom.floor(1.23)+1.43,1.2,1.44,false,true)
 door(bottom,3.25,1.076,2.43)
 window(bottom,5.38,bottom.floor(5.38)+1.54,1.11,1.26,false,true)
 for(let u of [.31,2.34,4.49,6.32])plant(bottom,u)
 for(let u of [1.34,3.41,5.51])window(bottom,u,6.273,1.09,1.47,true)
 lamp(bottom,4.24)
 // Enfrente, zócalo azul en la esquina de Fermín Salvochea y rejas bajas.
 const corner=face(ctx,salvochea,[37.33,-102.14])
 render(corner,3.924,1.23,13.33)
 window(corner,2.22,8.047,1.65,1.585)
 window(corner,1.91,10.93,1.47,1.65,true)
 pipe(corner,.14,13.24);plant(corner,.93,9.07,0x457ba0)
 const north=face(ctx,[14.41,-93.53],salvochea)
 render(north,24.81,1.155,13.33)
 for(const u of [1.33,6.57,9.15,14.05,16.37,20.98,23.285])window(north,u,north.floor(u)+1.46,1.112,1.751)
 for(const u of [4,11.83,18.55])door(north,u,1.32,2.667)
 for(let u=1.98;u<24;u+=3.54)window(north,u,11.239,1.086,1.478,true)
 for(const u of [2.67,5.239,7.97,10.63,13.022,15.224,17.598,19.667,22.106,24.215])plant(north,u)
 for(let u of [3.04,18.098])lamp(north,u)
 pipe(north,15.12,13.29)
 const right=face(ctx,[-4.41,-89.7],[14.41,-93.53])
 render(right,19.21,.95,10.89,0xbca789)
 right(17.63,2.93,.048,3.16,2.193,.02,blue)
 for(let u of [1.411,7.548,13.588])door(right,u,1.15,2.553)
 for(let u of [3.538,5.399,9.738,11.588,16.414,18.153])window(right,u,right.floor(u)+1.485,1.05,1.54)
 for(let u=1.738;u<19;u+=3.3)window(right,u,8.04,1.193,1.45,true)
 for(let u of [2.474,4.47,6.47,8.743,10.782,12.62,14.869,17.31])plant(right,u)
 pipe(right,15.5,10.845);lamp(right,12.216)
 // El fondo visible por el hueco de la calle, detrás del banco y el naranjo.
 const far=face(ctx,[-17.26,-83.86],[-19.54,-96.15])
 render(far,12.5,.276,8.43,0xc7c0b5)
 far(4.79,2.81,.062,7.417,3.17,.109,white)
 for(let u of [3.51,8.62]){
  far(u,2.65,.123,1.783,2.875,.048,0x777e81)
  for(let j=0;j<24;j++)far(u,1.35+j*.115,.182,1.707,.1,.047,0xb7b9b9)
 }
 far(1.54,3.025,.112,2.201,2.205,.11,iron)
 far(1.54,3.025,.181,2.068,2.073,.028,windowPane(0x849b98,5,3))
 far(1.54,4.346,.191,2.992,.201,.492,0x444645)
 for(let u of [2.108,5.426,8.664])window(far,u,6.699,1.429,1.479,true)
}
