// Santiago el Mayor. Eje longitudinal de la parcela 554, de Torreón hacia Ortega.
// Alturas relativas al pie del chaflán. La portada queda unos 3,5 m más abajo.
import * as T from 'three'
import {nazareno} from './pinturaSantiago.js'
import {interiorSantiago} from './interiorSantiago.js'
import {excavateSantiago,axis as a,point,rectangle,base} from './plantaSantiago.js'
import {lit} from './luz.js'
import {tiledSurface} from './sanjuan.js'
const {cos,sin,PI,hypot,atan2}=Math
const [X,Z]=point(0,8.15),Y=-13,C=cos(a),S=sin(a)
const at=(u,d)=>point(u,d+8.15)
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
  for(let j=-4;j<=4;j++){
   f(x+j*w/8,y,depth,.026,h,.026,iron)
   if(depth>.2)for(const i of sides){
    f.shape(ball,x+j*w/8,y+i*h*.178,depth,.035,.057,.036,iron)
    f(x+j*w/8,y+i*h*.463,depth,.052,.045,.045,iron,PI/4)
   }
  }
  if(depth>.2){
   for(const i of sides){
    f(x+i*w*.425,y-.006,.11,w*.102,h-.112,.05,0x635749)
    f(x+i*w*.265,y-.005,.116,w*.281,h-.16,.055,0x272327)
    f(x+i*w*.5,y+h*.54,.152,.113,.11,.34,light)
    f(x,y+i*(h*.5+.11),.122,w+.272,.074,.29,white)
   }
   for(const h0 of [-.26,0,.26])f(x,y+h*h0,.148,w-.133,.033,.053,0x63574b)
   f(x,y,.15,.062,h-.13,.055,0x695a4c)
  }
  for(const k of [-.49,-.18,.18,.49])f(x,y+h*k,depth,w+.055,.032,.035,iron)
 }
 // Nave y hastiales de cal, aleros con las bocas de las tejas en relieve.
 const threshold=face(0,-8.15,-PI/2,base)
 for(const i of sides){
  body(19.175,1.15,-8.15+i*7.85,38.35,10.3,.6,white)
  threshold(i*4.945,2.38,-.31,6.41,6.62,.62,white)
  threshold(i*2.35,-.55,.39,1.22,1.08,1.04,dark)
 }
 threshold(0,6.9,-.31,16.3,4.99,.62,white)
 body(36.17,1.15,-8.15,4.36,10.3,16.3,white)
 // Una única abertura hacia Torreón. Reservar la manzana salvo el espacio visitable.
 ctx.openPavement([rectangle(0,-7.55,33.95,15.1)])
 ctx.openPavement([rectangle(-2.2,-1.7,3,3.4)])
 const cut=[[0,-9.89],[.62,-9.89],[.62,-15.7],[33.95,-15.7],[33.95,-.6],[.62,-.6],[.62,-6.41],[0,-6.41]]
 ctx.poly([...santiagoRing,...cut.map(p=>at(...p))],.42,[],true,'Muros de Santiago')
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
 // Anclajes y tirantes, tejas huecas y limatesas de los cuerpos laterales.
 for(const i of sides){
  const side=i===1?body:face(38.35,-16.3,PI)
  for(const x of (i===1?[4.4,13.4]:[5,14,23,32])){
   for(const k of sides)side.line(x,3.8,x+.206*k,4.047,.149,.032,.037,iron)
   cross(side,x,4.238,.155,.353,iron)
  }
  for(const x of (i===1?[.4,8.9,17.4]:[.4,9.5,18.75,28,37.94])){
   side(x,5.75,.119,.92,.116,.175,grey)
   side(x,5.644,.119,.846,.067,.143,light)
   const [wx,,wz]=side.point(x,0,0)
   side(x,height(wx,wz)-Y+.243,.141,.87,.59,.196,grey)
  }
 }
 for(let j=0;j<54;j++)body(8.9,-2.35+j*.115,.24,j%2?.71:.75,.109,.32,j%3?0xb37552:0xc08960)
 body(8.9,3.9,.24,1,.21,.53,stone);cross(body,8.9,4.75,.28,1.17,dark)
 body(23.27,.44,1.575,10.86,8.88,3.15,white)
 body(23.27,4.94,1.575,11,.16,3.42,grey)
 const south=face(17.84,3.15)
 for(const s of [1.73,5.35,8.97]){
  for(const [d,w,c] of [[.04,1.48,grey],[.08,1.394,white],[.112,1.21,grey],[.145,1.116,white],[.18,.985,s===8.97?glass:0xf5f2ea]])
    south.disc(s,3.48,d,w,w,c)
   if(s===8.97)for(let j=-2;j<=2;j++)south(s+.157*j,3.48,.215,.023,.926-.044*j*j,.033,iron)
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
  if(j<3)f(L/2,3.35,-.2,L,12.3,.4,white)
  else f(L/2,8.82,-.2,L,1.36,.4,white)
  const e=[u+(u-34.05)*.055,9.54,d+(d+1.34)*.055]
  slope(e,[p+(p-34.05)*.055,9.54,q+(q+1.34)*.055],peak)
  hip(e,peak)
  for(const [h,l,w,c] of [[3.31,.1,.11,grey],[3.4,.05,.17,dark],[3.47,.07,.17,white],
   [6.8,.045,.11,iron],[6.91,.2,.17,white],[7.08,.14,.25,grey],[7.18,.065,.31,iron],
   [9.25,.13,.17,grey],[9.4,.16,.28,white],[9.51,.07,.3,clay]])
   if(j<3||h>8.9)f(L/2,h,0,L+2*w*.42,l,2*w,c)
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
   for(const y of [2.7,6.52]){
    for(const k of sides){
     f.line(x+k*.8,y+.184,x+k*.52,y+.658,.42,.032,.066,grey)
     f(x+k*.59,y+.181,.373,.12,.064,.107,white)
    }
    f(x,y+.861,.278,.303,.094,.238,iron)
    f.shape(ball,x,y+1.01,.26,.092,.13,.09,stone)
   }
  }
  // Hiladas de la cornisa, gárgolas y remate de las molduras de las rejas.
  for(const x of (j?[L/2]:[1.9,3.8,5.7])){
   f(x,9.139,.083,.194,.149,.426,dark)
   f.disc(x,9.116,.315,.141,.085,glass)
   for(const i of sides)f(x+.862*i,8.173,.02,.095,1.94,.09,grey)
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
  for(const i of sides){
   f(i*1.084,12.017,2.752,.133,2.014,.097,grey)
   f(i*1.203,12.918,2.741,.15,3.666,.091,white)
   f(i*1.124,12.919,2.776,.371,.086,.102,white)
   f(i*.34,12.728,2.331,.066,.552,.075,iron)
  }
  f(0,14.611,2.767,2.603,.081,.099,grey)
  f(0,14.698,2.778,2.73,.093,.132,white)
  for(let k=0;k<20;k++){
   const t=k*PI/20,p=t+PI/20
   f.line(1.05*cos(t),12.958+1.05*sin(t),1.05*cos(p),12.958+1.05*sin(p),2.749,.129,.072,white)
  }
  f(0,12.82,2.14,2.05,.11,.14,iron);f(0,12.85,2.14,.69,.38,.35,0x442f20)
  f.shape(bell,0,12.04,2.14,1,1,1,0x544736)
  f.shape(tube,0,11.62,2.14,.075,.64,.075,iron)
  f.shape(ball,0,11.32,2.14,.105,.13,.105,iron)
  for(const [y,w,k] of [[11.681,1.229,.043],[11.768,1.123,.028],[12.043,.849,.023],[12.481,.672,.045],[12.57,.645,.027]])
   f.shape(tube,0,y,2.14,w,k,w,0x89724b)
  f(0,12.117,2.548,.042,.381,.042,0x977846);f(0,12.183,2.543,.208,.039,.037,0x977846)
  f(0,13.002,2.14,.453,.146,.414,0x50321f)
  f.shape(tube,0,13.211,2.14,.217,.303,.217,iron)
  for(const [h,w,l,c] of [[15.63,.69,1.45,white],[16.03,.85,.11,iron],[16.17,.8,.17,white],[16.32,.68,.11,iron]])
   f(2.26,h+.32,2.26,w,l,w,c)
  f.shape(tube,2.26,16.739,2.26,.364,.152,.364,white)
  f.shape(ball,2.26,17.007,2.26,.208,.273,.208,iron)
  f.shape(tube,2.26,17.245,2.26,.156,.085,.156,iron)
  f(0,15.516,2.59,4.25,.567,.443,white)
  f(0,15.827,2.59,4.33,.115,.538,grey)
  f(.127,15.428,2.874,.192,.192,.338,dark)
  f.disc(.127,15.422,3.038,.141,.119,glass)
 }
 const dome=new T.LatheGeometry([[0,1.37],[.522,1.304],[1.02,1.094],[1.498,.761],[1.862,.262],[1.914,0]].map(p=>new T.Vector2(...p)),24)
 body.shape(dome,U,15.338,D,1,1,1,0xb19c79)
 for(const [y,w,h,c] of [[16.62,1.16,.192,white],[16.83,.744,.35,stone],[17.013,.891,.097,white],[17.158,.514,.198,grey]])
  body(U,y,D,w,h,w,c)
 body.shape(ball,U,17.39,D,.242,.292,.242,iron)
 body(U,15.54,D,1.32,.65,1.32,white)
 body(U,16.04,D,.88,.36,.88,grey)
 body.shape(tube,U,18.563,D,.073,3.314,.073,iron)
 body(U,19.75,D,.89,.059,.059,iron);body(U,18.98,D,1.72,.046,.069,iron)
 for(const i of sides){
  body.line(U-.86,18.98,U-.5,18.98+i*.17,D,.055,.056,iron)
  body(U+.38*i,19.75,D,.055,.2,.05,iron)
 }
 body(U+.65,18.98,D,.34,.25,.07,iron)
 for(const i of sides){
  for(const k of sides)body.line(U+.47*i,19.75,U+.58*i,19.75+.126*k,D,.047,.052,iron)
  body.line(U,20.168,U+i*.088,20.042,D,.044,.052,iron)
  body.line(U,19.292,U+i*.077,19.51,D,.041,.045,iron)
 }
 body.shape(ball,U,18.451,D,.129,.168,.129,0x7d6947)
 // Portada de los pies. Dintel, columnas toscanas y frontón partido.
 const west=face(0,-8.15,-PI/2,-16.27)
 // Zócalo escalonado y marco del hastial.
 for(let j=0;j<12;j++){
  const t=(j-5.5)*1.35
  if(Math.abs(t)<2.6)continue
  const [x,,z]=west.point(t,0,.04)
  west(t,height(x,z)+16.27-.13,.025,1.346,.72,.082,j%2?0xd4cab9:0xddd4c6)
 }
 for(const i of sides){
  west(i*7.84,4.4,.03,.56,10.26,.15,white)
  west(i*7.84,9.52,.04,.68,.16,.29,grey)
 }
 for(let j=0;j<3;j++){
  const h=-.185*j
  threshold(0,h-.375,.54*j+.25,3.51,.75,.58,stone)
  threshold(0,h-.034,.54*j+.25,3.57,.068,.59,light)
 }
 for(const i of sides){
  const x=i*2.35
  block(...point(-.44,x),1.26,1.04,a-PI/2,'Jamba de Santiago')
  west(i*2.35,.085,.29,1.23,.18,.88,light)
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
  const sx=i*1.64
  west.shape(ball,sx,5.957,.647,.284,.319,.087,stone)
  west(sx,6.287,.677,.456,.067,.1,light)
  for(const k of sides){
   west.line(sx+k*.28,6.17,sx+k*.226,5.863,.721,.052,.041,light)
   west.line(sx+k*.226,5.863,sx,5.612,.721,.051,.041,light)
   for(let j=0;j<3;j++)west.shape(ball,sx+k*(.303+.069*j),6.12-.121*j,.589,.041,.062,.047,light)
  }
  cross(west,sx,5.97,.761,.25,dark)
  west(sx,6.371,.598,.187,.11,.111,light)
  for(const h of [1.413,1.493,4.181,4.24,4.462])west.shape(tube,x,h,.51,.642,.041,.642,dark)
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
 // Guarniciones, bridas y escudo con la cruz de la Orden.
 relief(.41,6.733,.085,.164,-.21)
 west.line(.287,6.602,.513,6.846,.758,.033,.028,stone)
 west.line(.481,6.751,.712,6.655,.752,.033,.025,dark)
 west.shape(ball,.577,6.751,.753,.026,.026,.018,dark)
 west.line(-.01,6.749,.494,6.571,.753,.038,.024,stone)
 for(let j=0;j<5;j++)west.line(-.636,6.271-.027*j,-.877,6.42-.076*j,.663,.04,.034,light)
 west.shape(ball,-.185,6.512,.736,.176,.238,.063,stone)
 cross(west,-.185,6.541,.813,.161,light)
 west.line(-.59,7.044,-.405,7.143,.694,.052,.072,stone)
 west.line(-.499,7.081,-.785,7.481,.689,.046,.078,light)
 west.shape(ball,-.097,7.065,.722,.089,.073,.052,stone)
 for(const i of sides)west(i*1.049,6.561,.509,.105,1.919,.108,light)
 // Retablo cerámico a la izquierda según se mira desde Torreón.
 const panel=-5.15
 west(panel,2.81,.06,1.77,2.43,.14,0x253d66)
 west(panel,1.559,.132,1.82,.076,.26,stone)
 west(panel,4.063,.132,1.942,.106,.287,light)
 const ceramic=[]
 for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])
  ceramic.push(...west.point(panel+i*.866,2.81+j*1.197,.141))
 mesh('Azulejo del Nazareno',ceramic,[0,0,1,0,1,1,0,0,1,1,0,1],nazareno(paintTex))
 streetSign('PLAZUELA DE SANTIAGO',...west.point(6.32,3.45,.07),a-PI/2,2.73)
 // Columna con cruz de hierro y faroles en la plazuela.
 const [px,pz]=[-203.35,-269.02],floor=height(px,pz)
 const pole=frame(px,pz,a-PI/2,floor)
 block(px,pz,.74,.74,a,'Cruz de Santiago')
 pole(0,.26,0,.78,.51,.78,stone)
 piece(tube,px,floor+1.86,pz,.47,2.77,.47,dark)
 for(const [h,w,d,c] of [[.534,.682,.103,light],[.645,.564,.153,stone],[3.094,.532,.136,stone],[3.18,.621,.097,light],[3.259,.726,.107,stone],[3.341,.594,.057,light]])
  piece(tube,px,floor+h,pz,w,d,w,c)
 cross(pole,0,4.12,0,.964,iron)
 for(const i of sides){
  pole(i*.474,4.4,0,.09,.289,.118,iron)
  pole(i*.538,2.478,0,.745,.042,.054,iron,i*.509)
  pole(i*.85,3.159,0,.42,.064,.402,iron)
  pole(i*.85,2.685,0,.38,.065,.37,iron)
  for(const k of sides)for(const d of sides)pole(i*.85+k*.155,2.92,d*.155,.031,.489,.031,iron)
 }
 pole(0,4.77,0,.268,.086,.092,iron)
 for(const i of sides){
  pole(i*.49,2.67,0,.99,.06,.06,iron)
  pole(i*.85,2.92,0,.31,.48,.31,lit(0xffe6a3,'lantern'))
  piece(cone,px+i*.85*S,floor+3.31,pz+i*.85*C,.58,.32,.58,iron)
 }
 for(let j=0;j<46;j++){
  const t=2.4*j
  for(const k of sides){
   const b=k*.31*j
   piece(ball,px+.226*cos(b),floor+.537+j*.053,pz+.226*sin(b),.076,.071,.074,0x405829)
  }
  piece(ball,px+.227*cos(t),floor+.48+j*.055,pz+.227*sin(t),.107,.154,.094,j%3?0x47612e:0x648440)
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
   c.fillStyle=['#ad835d','#968053','#856644','#c39f68','#8b714d'][(i*3+j*j+i*j)%5]
   c.fillRect(x,y,31,40);c.fillStyle='#613e37aa';c.fillRect(x,y,6,40)
   c.fillStyle='#edcb9388';c.fillRect(x+11,y,6,40)
   for(let k=0;k<56;k++){
    const m=i*913+j*331+k*77
    c.fillStyle=['#cfbf8188','#fff3d39a','#624e315e','#6563349c'][k%4]
    c.fillRect(x+14+13*cos(m*1.7),y+18+18*sin(m*3.1),1+m%4,1+m%3)
   }
  }
 },1)
 mesh('Tejados de Santiago',roof,tiles,tileMap)
 mesh('Santiago · campanario y frontones',vertices,uv,null,colors)
 excavateSantiago([ctx.land,...ctx.streetMeshes,forecourt,roadway,sidewalk,edge])
 const update=interiorSantiago(ctx)
 return {meshes:parts,update}
}
