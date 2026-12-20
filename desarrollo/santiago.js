// Santiago el Mayor. Eje longitudinal de la parcela 554, de Torreón hacia Ortega.
// Alturas relativas al pie del chaflán. La portada queda unos 3,5 m más abajo.
import * as T from 'three'
import {lit} from './luz.js'
import {tiledSurface} from './sanjuan.js'
const {cos,sin,PI,hypot,atan2}=Math
const a=.037,X=-199.08,Z=-263.53,Y=-13,C=cos(a),S=sin(a)
const at=(u,d)=>[X+C*u+S*d,Z-S*u+C*d]
const wall=[[0,0],[17.84,0],[17.84,3.15],[36.3,3.15],[40,-.55],[40,-5.7],[38.35,-9.6],[38.35,-16.3],[0,-16.3]]
const apron=[[-218,-263],[-205,-279],[-197,-279],[-197,-266],[-179,-266],[-179,-258],[-200,-258],[-211,-257]]
const approach=[[-184,-260],[-162,-262],[-161,-284],[-156,-284],[-154.9,-264],[-147,-256],[-149,-252],[-164,-254],[-184,-254]]
const pavement=[[17.4,1.2],[17.4,4.12],[36.72,4.12],[40.84,-.16],[40.84,-5.7],[38,-6],[29,-2],[18,-2]]
export const santiagoPaving=[apron,approach,pavement.map(p=>at(...p))]
export const santiagoRing=wall.map(p=>at(...p))
export const santiagoDestination=['Iglesia de Santiago',-210.5,-273.3]
export const santiagoTower=['Campanario de Santiago',-151.5,-254.6]
export function onSantiago(x,z){
 let hit=false
 santiagoRing.forEach(([u,v],i)=>{
  const [p,q]=santiagoRing[(i+1)%santiagoRing.length]
  if((v>z)!=(q>z)&&x<u+(p-u)*(z-v)/(q-v))hit=!hit
 })
 return hit
}
const white=0xf9f8f3,grey=0xdedbd2,iron=0x232326,glass=0x312c29,clay=0x976247
const stone=0xb19d83,light=0xcab79a,dark=0x897761
const sides=[-1,1]
export function buildSantiago(ctx,pavers){
 const {scene,frame,piece,tube,ball,cone,height,paintTex,block,streetSign,topiary}=ctx
 const parts=[]
 // Each elevation has its own tangent and outward normal, including the 45º corner.
 function face(u,d,angle=0,base=Y){
  const [x,z]=at(u,d),b=a+angle,f=frame(x,z,b,base)
  f.point=(s,v,r)=>[x+cos(b)*s+sin(b)*r,base+v,z-sin(b)*s+cos(b)*r]
  f.shape=(g,s,v,r,w,h,l,c,roll=0)=>piece(g,...f.point(s,v,r),w,h,l,c,b,0,roll)
  f.disc=(s,v,r,w,h,c)=>piece(tube,...f.point(s,v,r),w,.045,h,c,b,PI/2)
  f.line=(s,v,t,y,r,w,l,c)=>f((s+t)/2,(y+v)/2,r,hypot(t-s,y-v)+.014,w,l,c,atan2(y-v,t-s))
  return f
 }
 const body=face(0,0)
 const vertices=[],uv=[],colors=[],roof=[],tiles=[]
 function quad(p,q,r,s,color){
  const rgb=new T.Color(color)
  for(const v of [p,q,r,p,r,s]){
   vertices.push(...v);colors.push(rgb.r,rgb.g,rgb.b);uv.push((v[0]+v[2])*.4,v[1]*.4)
  }
 }
 function mesh(name,v,t,map,cols){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(t,2))
  if(cols)g.setAttribute('color',new T.Float32BufferAttribute(cols,3))
  g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,new T.MeshLambertMaterial({side:T.DoubleSide,map,vertexColors:!!cols}))
  m.name=name;m.boundingSphere=g.boundingSphere;m.castShadow=m.receiveShadow=true
  scene.add(m);parts.push(m)
 }
 // Rows follow the eaves on every slope, with a matching ridge along each hip.
 function slope(p,q,r,s=r){
  const dx=q[0]-p[0],dz=q[2]-p[2],len=hypot(dx,dz)
  for(const [u,h,d] of [p,q,r,p,r,s]){
   roof.push(...body.point(u,h,d))
   tiles.push(((u-p[0])*dx+(d-p[2])*dz)/len/2,(h-p[1])/.92)
  }
 }
 function hip(p,q){
  const [x,h,z]=body.point(...p),[xx,hh,zz]=body.point(...q)
  piece(tube,(x+xx)/2,(h+hh)/2,(z+zz)/2,.23,hypot(xx-x,hh-h,zz-z),.23,clay,
   atan2(xx-x,zz-z),atan2(hypot(xx-x,zz-z),hh-h))
 }
 function lantern(f,s,y){
  f(s,y-.35,.1,.09,.78,.12,iron);f(s,y-.28,.34,.085,.07,.63,iron)
  f.shape(tube,s,y,.59,.31,.54,.31,lit(0xffdf9a,'sconce'))
  for(let k=0;k<6;k++)f(s+.153*cos(k*PI/3),y,.59+.153*sin(k*PI/3),.025,.55,.025,iron)
  f.shape(cone,s,y+.39,.59,.52,.26,.52,iron)
  for(const h of [-.27,.27])f.shape(tube,s,y+h,.59,.4,.06,.4,iron)
  f.shape(ball,s,y+.53,.59,.06,.08,.06,iron)
 }
 function cross(f,s,y,r,k,c){
  f(s,y,r,k*.16,k*1.35,k*.16,c);f(s,y+.29*k,r,k,.16*k,.163*k,c)
 }
 function bars(f,x,y,w,h,depth){
  f(x,y,.012,w+.19,h+.18,.05,grey)
  f(x,y,.052,w,h,.04,glass)
  for(const i of sides){
   f(x+i*w*.25,y,.077,w*.44,h-.1,.018,0x444043)
   f(x,y+i*h/2,depth/2,w+.15,.085,depth+.13,grey)
   for(let j=0;j<=2;j++)f(x+i*w/2,y,depth*j/2,.035,h,.035,iron)
   for(const k of [-.49,0,.49])f(x+i*w/2,y+k*h,depth/2,.035,.038,depth,iron)
  }
  for(let j=-4;j<=4;j++)f(x+j*w/8,y,depth,.028,h,.028,iron)
  for(const k of [-.49,-.18,.18,.49])f(x,y+h*k,depth,w+.055,.032,.035,iron)
 }
 // Nave y hastiales de cal, aleros con las bocas de las tejas en relieve.
 body(19.175,1.15,-8.15,38.35,10.3,16.3,white)
 const ridge=[[-.16,9.55,-8.15],[38.58,9.55,-8.15]]
 hip(...ridge)
 for(const i of sides){
  const d=-8.15+i*8.15
  slope([-.16,6.4,d+i*.29],[38.58,6.4,d+i*.29],ridge[1],ridge[0])
  for(const [h,w,c] of [[6.05,.14,grey],[6.21,.23,white],[6.34,.3,dark]])
   body(19.17,h,d,38.66,.135,w*2,c)
  for(let j=0;j<173;j++)piece(tube,...body.point(j*.224,6.415,d+i*.21),.155,.34,.155,j%3?clay:0xb78660,a,PI/2)
 }
 for(const u of [0,38.35]){
  const end=face(u,-8.15,u?PI/2:-PI/2)
  quad(...[[-8.15,6.3],[0,9.56],[8.15,6.3],[8.15,6.28]].map(([x,h])=>end.point(x,h,0)),white)
  for(const i of sides)end.line(0,9.49,8.34*i,6.3,0,.19,.38,white)
 }
 // Cuerpos laterales, óculos y cruz sobre pilastra de ladrillo hacia la plazuela.
 for(const i of sides){
  const side=i===1?body:face(38.35,-16.3,PI)
  for(const x of (i===1?[4.4,13.4]:[5,14,23,32])){
   bars(side,x,4.05,.91,1.45,.12)
   side(x,4.89,.1,1.26,.14,.27,grey)
  }
  for(const x of (i===1?[.4,8.9,17.4]:[.4,9.5,18.75,28,37.94])){
   side(x,1,0,.78,9.9,.35,white);side(x,5.93,0,.97,.18,.46,grey)
  }
 }
 for(let j=0;j<54;j++)body(8.9,-2.35+j*.115,.24,j%2?.71:.75,.109,.32,j%3?0xb37552:0xc08960)
 body(8.9,3.9,.24,1,.21,.53,stone);cross(body,8.9,4.75,.28,1.17,dark)
 body(23.27,.44,1.575,10.86,8.88,3.15,white)
 body(23.27,4.94,1.575,11,.16,3.42,grey)
 const south=face(17.84,3.15)
 for(const s of [1.73,5.35,8.97]){
  south.disc(s,3.48,.04,1.39,1.39,grey);south.disc(s,3.48,.08,1.04,1.04,s===8.97?glass:0xf5f2ea)
 }
 // Paramento de transición entre la base de la torre y la cabecera.
 const flank=face(40,-5.7,atan2(3.9,-1.65))
 flank(2.12,1.15,-.21,4.25,10.3,.42,white)
 flank(2.12,5.99,0,4.36,.16,.36,grey)
 bars(flank,2.1,3.68,.64,1.09,.1)
 for(const s of [.37,3.55,7.15,10.4]){
  south(s,5.26,-.21,.55,.84,.56,white)
  south(s,5.7,-.21,.69,.13,.69,grey)
  south.shape(ball,s,5.96,-.21,.16,.23,.16,stone)
  for(const k of sides)south.line(s,5.47,s+k*.65,5.04,-.2,.23,.37,white)
 }
 // Sacristía. Las dos cornisas giran con el chaflán hasta la calle Ortega.
 const corner=[[28.7,3.15],[36.3,3.15],[40,-.55],[40,-5.7],[28.7,-5.7]]
 const peak=[33.95,12.12,.15]
 function crest(f,x,y){
  f(x,y,.29,1.93,.085,.29,iron);f(x,y+.08,.29,1.95,.11,.31,white)
  for(const i of sides){
   const scroll=[[.94,.11],[.73,.37],[.56,.68],[.48,.69],[.45,.49],[.39,.39],[.29,.35],[.2,.39],[.15,.49],[.15,.68]]
   for(let j=1;j<scroll.length;j++){
    const [u,h]=scroll[j-1],[v,t]=scroll[j]
    const pts=[[u,.1],[v,.1],[v,t],[u,h]].map(([k,l])=>f.point(x+i*k,y+l,.34))
    quad(...pts,white)
    f.line(x+i*u,y+h,x+i*v,y+t,.36,.045,.112,iron)
   }
  }
  f(x,y+.39,.34,.28,.59,.11,white);f(x,y+.7,.34,.41,.075,.29,iron)
  f(x,y+.77,.34,.34,.09,.26,grey);f.shape(ball,x,y+.98,.15,.103,.155,.1,dark)
  f.shape(cone,x,y+1.15,.15,.12,.17,.12,iron)
 }
 for(let j=0;j<corner.length;j++){
  const [u,d]=corner[j],[p,q]=corner[(j+1)%corner.length],L=hypot(p-u,q-d)
  const f=face(u,d,atan2(d-q,p-u))
  f(L/2,3.35,-.2,L,12.3,.4,white)
  const e=[u+(u-34.05)*.055,9.54,d+(d+1.34)*.055]
  slope(e,[p+(p-34.05)*.055,9.54,q+(q+1.34)*.055],peak)
  hip(e,peak)
  for(const [h,l,w,c] of [[3.31,.1,.11,grey],[3.4,.05,.17,dark],[3.47,.07,.17,white],
   [6.8,.045,.11,iron],[6.91,.2,.17,white],[7.08,.14,.25,grey],[7.18,.065,.31,iron],
   [9.25,.13,.17,grey],[9.4,.16,.28,white],[9.51,.07,.3,clay]])
   f(L/2,h,0,L+2*w*.42,l,2*w,c)
  for(let k=.05;k<L;k+=.217)f.disc(k,9.53,.302,.163,.15,k%1<.5?clay:0x815439)
  if(j>1)continue
  for(const x of (j?[L/2]:[1.9,3.8,5.7])){
   for(const [r,w,h,c] of [[.028,1.64,1.27,grey],[.06,1.54,1.18,white],[.088,1.39,1.03,grey],[.114,1.3,.93,white],[.14,1.1,.78,0x94897e],[.17,.93,.62,glass]])
    f.disc(x,8.35,r,w,h,c)
  }
  for(const x of (j?[L/2]:[1.72,5.23])){
   bars(f,x,5.25,1.26,2.06,.39);crest(f,x,6.52)
   bars(f,x,1.72,j?.74:.8,j?.81:1.28,.09);crest(f,x,2.7)
   f.shape(ball,x,4.09,.21,.08,.105,.08,dark)
  }
  if(j)lantern(f,.52,4.53)
 }
 const east=face(40,-.55,PI/2)
 east(.8,3.04,.05,1.45,.39,.07,white)
 streetSign('ORTEGA',...east.point(.8,3.04,.102),a+PI/2,1.34)
 east.disc(.48,2.45,.156,.64,.64,0x254967)
 east(.48,2.45,.19,.4,.075,.02,white)
 for(const i of sides)east.line(.26,2.45,.41,2.45+i*.115,.19,.07,.02,white)
 east(.41,1.12,.06,.085,2.45,.08,iron)
 const sign=face(39.72,-.27,.42)
 sign.disc(0,2.79,.23,.55,.55,0xb3352b)
 sign(0,2.79,.262,.39,.087,.018,white)
 // Dos hilos sujetos a la fachada, con flecha sobre la calle.
 for(const offset of [0,.064]){
  const h=t=>5.26+offset+.35*t-.92*t*(1-t)
  for(let j=0;j<12;j++){
   const t=j/12,b=(j+1)/12
   body.line(40+6.6*t,h(t),40+6.6*b,h(b),-1.6,.019,.019,iron)
  }
 }
 east(1.05,5.23,.06,.15,.25,.13,grey)
 const back=face(38.35,-9.6,PI/2)
 for(const s of [1.27,3.42,5.55]){
  back.disc(s,3.22,.04,1.22,1.26,grey)
  back(s,2.87,.05,1.22,.8,.075,grey)
  if(s<2){
   back(s,1.16,.11,1.18,2.73,.08,glass)
   for(let j=-4;j<=4;j++)back(s+.121*j,1.16,.16,.113,2.67,.04,0xd1cdc2)
  }else bars(back,s,1.74,.71,1,.12)
 }
 // Torre cuadrada con cuatro huecos pasantes. Las enjutas cierran el espacio
 // desde el intradós semicircular hasta el forjado, sin tapar las campanas.
 const U=37.16,D=-3.63
 body(U,3.39,D,5.65,14.78,5.65,white)
 for(const [y,w,h,c] of [[10.51,5.9,.12,grey],[10.67,6,.22,white],[10.82,6.03,.075,iron],
   [10.91,5.8,.12,white],[14.93,5.73,.14,grey],[15.07,5.95,.18,white],[15.2,6.08,.075,iron]]){
  body(U,y,D,w,h,w,c)
 }
 const bell=new T.LatheGeometry([[0,.64],[.24,.62],[.32,.53],[.37,.19],[.48,-.17],[.62,-.34],[.61,-.41],[.53,-.41],[.37,-.13],[.28,.26],[0,.31]].map(p=>new T.Vector2(...p)),20)
 for(let j=0;j<4;j++){
  const f=face(U,D,j*PI/2)
  for(const i of sides)f(i*1.8425,12.92,2.35,1.745,3.97,.79,white)
  for(let k=0;k<24;k++){
   const point=(n,d,top=false)=>f.point(.97*cos(n*PI/24),top?14.91:12.96+.97*sin(n*PI/24),d)
   for(const d of [1.955,2.745])quad(point(k,d),point(k+1,d),point(k+1,d,true),point(k,d,true),white)
   quad(point(k,1.955),point(k,2.745),point(k+1,2.745),point(k+1,1.955),grey)
  }
  f(0,12.82,2.14,2.05,.11,.14,iron);f(0,12.85,2.14,.69,.38,.35,0x442f20)
  f.shape(bell,0,12.04,2.14,1,1,1,0x544736)
  f.shape(tube,0,11.62,2.14,.075,.64,.075,iron)
  f.shape(ball,0,11.32,2.14,.105,.13,.105,iron)
  f.shape(tube,0,11.72,2.14,1.22,.045,1.22,0x93774c)
  for(const [h,w,l,c] of [[15.63,.69,1.45,white],[16.03,.85,.11,iron],[16.17,.8,.17,white],[16.32,.68,.11,iron]])
   f(2.26,h+.32,2.26,w,l,w,c)
  f.shape(ball,2.26,16.88,2.26,.19,.23,.19,iron)
 }
 body(U,15.54,D,1.32,.65,1.32,white)
 body(U,16.04,D,.88,.36,.88,grey)
 body.shape(tube,U,17.82,D,.073,3.38,.073,iron)
 body(U,19.75,D,.89,.059,.059,iron);body(U,18.98,D,1.72,.046,.069,iron)
 for(const i of sides){
  body.line(U-.86,18.98,U-.5,18.98+i*.17,D,.055,.056,iron)
  body(U+.38*i,19.75,D,.055,.2,.05,iron)
 }
 body(U+.65,18.98,D,.34,.25,.07,iron)
 // Portada de los pies. Dintel, columnas toscanas y frontón partido.
 const west=face(0,-8.15,-PI/2,-16.27)
 // Zócalo escalonado y marco del hastial.
 for(let j=0;j<12;j++){
  const t=(j-5.5)*1.35
  const [x,,z]=west.point(t,0,.04)
  west(t,height(x,z)+16.27-.13,.025,1.346,.72,.082,j%2?0xd4cab9:0xddd4c6)
 }
 for(const i of sides){
  west(i*7.84,4.4,.03,.56,10.26,.15,white)
  west(i*7.84,9.52,.04,.68,.16,.29,grey)
 }
 block(...at(-.44,-8.15),5.95,1.04,a-PI/2,'Portada de Santiago')
 west(0,-.29,.43,5.93,.65,1.07,dark)
 west(0,.085,.29,5.63,.18,.88,light)
 west(0,2.38,.05,3.54,4.52,.17,0x211d19)
 for(const i of sides){
  const x=i*2.35
  for(let j=0;j<8;j++){
   west(i*(.12+j*.208),2.37,.158,.2,4.32,.08,[0x66412a,0x74492d,0x593727][j%3])
   for(const h of [.48,1.56,2.68,3.76,4.3])west.shape(ball,i*(.12+j*.208),h,.23,.033,.033,.023,iron)
  }
  for(const h of [.31,1.44,2.53,3.62,4.4])west(i*.84,h,.209,1.64,.08,.063,iron)
  west(i*.061,2.38,.204,.108,4.3,.07,0x462e21)
  west.disc(i*.27,1.32,.254,.184,.21,0xaa8950)
  west.shape(ball,i*.27,1.31,.315,.054,.054,.084,iron)
  for(let j=0;j<11;j++)west(i*2.23,.38+j*.41,.16,1.06,.405,.32,[stone,light,stone,0xa59177][j%4])
  west(i*1.79,2.4,.327,.15,4.46,.125,light)
  west(x,.62,.47,.86,.93,.8,stone)
  west(x,1.1,.47,.94,.13,.86,light)
  west.shape(tube,x,2.9,.51,.61,3.18,.61,stone)
  for(const [h,w,k,c] of [[1.23,.79,.13,dark],[1.33,.75,.1,light],[4.28,.68,.09,dark],[4.4,.77,.15,light]])
   west.shape(tube,x,h,.51,w,k,w,c)
  west(x,4.53,.5,.89,.16,.89,stone)
  west.line(i*3.18,5.56,i*1.18,6.71,.42,.3,.74,dark)
  west.line(i*3.21,5.76,i*1.18,6.91,.42,.14,.94,light)
  west(i*1.64,5.93,.31,.98,.79,.33,stone)
  west.shape(ball,i*1.64,5.93,.57,.34,.43,.13,light)
  cross(west,i*1.64,5.95,.708,.37,dark)
  lantern(west,i*3.5,3.6)
 }
 for(const [h,w,k,l,c] of [[4.69,5.79,.16,.81,light],[4.99,5.66,.47,.63,stone],[5.29,5.89,.12,.87,dark],[5.43,6.18,.17,.99,light]])
  west(0,h,l/2,w,k,l,c)
 for(let j=-5;j<=5;j++)west(j*.49,5.18,.38,.2,.16,.16,light)
 west(0,6.54,.21,2.28,2.1,.45,stone);west(0,6.59,.48,1.93,1.84,.12,dark)
 west(0,7.63,.37,2.57,.17,.77,light);west(0,7.83,.41,.69,.31,.55,stone)
 cross(west,0,8.78,.44,1.31,stone)
 // Silueta ecuestre labrada en el recuadro central.
 const relief=(s,y,w,h,t=0)=>west.shape(ball,s,y,.61,w,h,.115,light,t)
 relief(-.1,6.24,.63,.24,.13);relief(.42,6.5,.165,.37,-.42);relief(.61,6.74,.26,.125,-.31)
 relief(-.07,6.74,.21,.37,.15);relief(-.12,7.15,.146,.16);relief(-.14,7.27,.25,.059)
 for(const [x,y,t,h] of [[-.62,6.26,-.86,5.93],[-.46,6.2,-.63,5.82],[-.32,6.17,-.23,5.79],[.23,6.2,.64,6.21],[.64,6.21,.69,5.96],[.35,6.19,.59,5.81],[-.12,6.88,-.5,6.99],[-.5,6.94,-.77,7.4]])
  west.line(x,y,t,h,.62,.078,.093,light)
 // Retablo cerámico del Nazareno, a la izquierda según se mira desde Torreón.
 const panel=-5.15
 west(panel,2.81,.06,1.77,2.43,.14,0x253d66)
 west(panel,2.81,.15,1.62,2.28,.07,0xd4aa58)
 west(panel,2.81,.195,1.49,2.15,.04,0xf6e8c1)
 for(const i of sides){
  for(let j=-4;j<=4;j++)west(panel+.805*i,2.81+j*.24,.204,.085,.085,.019,0x27558b,PI/4)
  for(let j=-3;j<=3;j++)west(panel+j*.24,2.81+i*1.135,.204,.085,.085,.019,0x27558b,PI/4)
 }
 west.disc(panel,3.07,.24,1.19,1.24,0x58728c)
 west.line(panel-.51,2.36,panel+.52,3.64,.29,.118,.074,0x533221)
 west.line(panel+.05,3.54,panel+.63,3.11,.29,.092,.075,0x533221)
 west.shape(ball,panel-.09,2.76,.32,.38,.55,.06,0x532638)
 west.shape(ball,panel-.13,3.38,.31,.23,.23,.04,0xf7ca63)
 west.shape(ball,panel-.12,3.34,.37,.143,.179,.04,0x74402d)
 cross(west,panel,1.99,.24,.29,0xa92f22)
 for(const i of sides)west(panel+i*.14,2.07,.24,.075,.075,.044,0xa92f22,PI/4)
 west(panel,1.805,.24,.058,.058,.044,0xa92f22,PI/4)
 streetSign('PLAZUELA DE SANTIAGO',...west.point(6.32,3.45,.07),a-PI/2,2.73)
 // Columna con cruz de hierro y faroles en la plazuela.
 const [px,pz]=[-203.35,-269.02],floor=height(px,pz)
 const pole=frame(px,pz,a-PI/2,floor)
 block(px,pz,.74,.74,a,'Cruz de Santiago')
 pole(0,.26,0,.78,.51,.78,stone)
 piece(tube,px,floor+1.86,pz,.47,2.77,.47,dark)
 pole(0,3.26,0,.69,.19,.69,light);cross(pole,0,4.12,0,.94,iron)
 for(const i of sides){
  pole(i*.49,2.67,0,.99,.06,.06,iron)
  pole(i*.85,2.92,0,.31,.48,.31,lit(0xffe6a3,'lantern'))
  piece(cone,px+i*.85*S,floor+3.31,pz+i*.85*C,.58,.32,.58,iron)
 }
 for(let j=0;j<46;j++){
  const t=2.4*j
  piece(ball,px+.27*cos(t),floor+.48+j*.055,pz+.27*sin(t),.17,.23,.17,j%3?0x47612e:0x648440)
 }
 topiary(-212.69,-266.06,1.24);topiary(-207.53,-268.72,1.09)
 // Empedrado hasta el borde de la plaza y adoquines de la bocacalle.
 const streetMap=ctx.cobbles.clone()
 streetMap.repeat.set(1,1)
 const forecourt=tiledSurface(ctx,[apron],streetMap,.043,[X,Z],[C,-S])
 forecourt.material.color.setHex(0xf6e6cb)
 const roadway=tiledSurface(ctx,[approach],streetMap,.045,[X,Z],[C,-S])
 roadway.material.color.setHex(0xc3beba)
 parts.push(forecourt,roadway)
 const curb=[[28.7,4.12],[36.72,4.12],[40.84,-.16],[40.84,-2.3],[40.73,-2.3],[40.73,-.21],[36.67,4.01],[28.7,4.01]]
 const sidewalk=tiledSurface(ctx,[santiagoPaving[2]],pavers,.05,[X,Z],[C,-S])
 const edge=tiledSurface(ctx,[curb.map(p=>at(...p))],null,.061,[X,Z],[C,-S])
 edge.material.color.setHex(0xe4aa37)
 parts.push(sidewalk,edge)
 const tileMap=paintTex(256,c=>{
  c.fillStyle='#774d38';c.fillRect(0,0,256,256)
  for(let i=0;i<8;i++)for(let j=0;j<6;j++){
   const x=i*32,y=j*43
   c.fillStyle=['#a16a49','#aa7756','#875639','#b18258','#955c42'][(i*3+j*j+i*j)%5]
   c.fillRect(x,y,31,40);c.fillStyle='#613e37aa';c.fillRect(x,y,6,40)
   c.fillStyle='#e7b78488';c.fillRect(x+11,y,6,40)
  }
 },1)
 mesh('Tejados de Santiago',roof,tiles,tileMap)
 mesh('Santiago · campanario y frontones',vertices,uv,null,colors)
 return parts
}
