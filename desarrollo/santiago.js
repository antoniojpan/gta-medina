// Santiago el Mayor. Eje longitudinal de la parcela 554, de Torreón hacia Ortega.
// La sacristía toma su cota del chaflán. La portada y el patio comparten el suelo de las naves.
import * as T from 'three'
import {facades} from './fachadasSantiago.js'
import {square,frontage} from './plazuelaSantiago.js'
import {santiagoInteriorCollision} from './colisionSantiago.js'
import {registeredPackage,loadPackage} from './paquetes.js'
import {excavateSantiago,axis as a,point,rectangle,base,gate,leaf,patio} from './plantaSantiago.js'
import {lit} from './luz.js'
import {mark,measure} from './perf.js'
const {cos,sin,PI,hypot,atan2}=Math
const [X,Z]=point(0,8.15),Y=-13,C=cos(a),S=sin(a)
const at=(u,d)=>point(u,d+8.15)
const wall=[[0,patio-8.15],[17.84,3.15],[36.3,3.15],[40,-.55],[40,-5.7],[38.35,-9.6],[38.35,-16.3],[0,-16.3]]
export const santiagoRing=wall.map(p=>at(...p))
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
export function buildSantiago(ctx){
 const {scene,frame,piece,tube,ball,cone,height,paintTex,streetSign}=ctx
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
  return m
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
 // Único acceso por la Epístola. El perímetro de vehículos incluye el patio,
 // pero el contorno peatonal deja un vano entre las jambas y otro en la verja.
 ctx.openPavement([rectangle(0,-7.55,33.95,15.1)])
 ctx.openPavement([rectangle(0,7.53,17.84,patio-7.5)])
 const inner=[[gate-leaf,0],[gate-leaf,-.6],[.62,-.6],[.62,-15.7],[33.95,-15.7],[33.95,-.6],[gate+leaf,-.6],[gate+leaf,0]]
 ctx.poly([[0,0],...inner,[17.84,0],...wall.slice(1)].map(p=>at(...p)),.42,[],true,'Muros de Santiago')
 const fabric={...ctx,face,mesh,quad,slope,hip,lantern,bars,body,cross}
 facades(fabric)
 // Calle Jesús.
 const north=face(38.35,-16.3,PI,base)
 for(const x of [5,14,23,32]){
  bars(north,x,7.145,.91,1.45,.12)
  north(x,7.985,.1,1.26,.14,.27,grey)
  for(const k of sides)north.line(x,6.895,x+.206*k,7.142,.149,.032,.037,iron)
  cross(north,x,7.333,.155,.353,iron)
 }
 for(const x of [.4,9.5,18.75,28,37.94]){
  north(x,3.19,0,.78,10.48,.35,white)
  north(x,8.52,0,.97,.18,.46,grey)
  north(x,8.36,.119,.92,.116,.175,grey)
  north(x,8.25,.119,.846,.067,.143,light)
  const [wx,,wz]=north.point(x,0,0)
  north(x,height(wx,wz)-base+.243,.141,.87,.59,.196,grey)
 }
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
 square(fabric)
 parts.push(...frontage(fabric))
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
 excavateSantiago([ctx.land,...ctx.streetMeshes])
 let interiorUpdate=null,interiorPromise=null
 const [cx,cz]=point(17,0)
 santiagoInteriorCollision({block:ctx.block})
 function buildSantiagoInterior(mod){
  interiorUpdate=measure('interior de Santiago',()=>mod.interiorSantiago({...ctx,block:()=>{}}))
  return interiorUpdate
 }
 function ensureInterior(){
  if(interiorUpdate)return interiorUpdate
  const ready=registeredPackage('interior-santiago')
  if(ready)return buildSantiagoInterior(ready)
  if(!interiorPromise){
   interiorPromise=loadPackage('interior-santiago',()=>import('./interiorSantiago.js')).then(mod=>{
    interiorPromise=null
    return interiorUpdate||buildSantiagoInterior(mod)
   }).catch(err=>{interiorPromise=null;throw err})
  }
  return interiorPromise
 }
 function lazyUpdate(x,z,night){
  if(!interiorUpdate){
   if(hypot(x-cx,z-cz)>95)return false
   try{
    const pending=ensureInterior()
    if(pending&&typeof pending.then==='function')pending.catch(err=>console.warn('Interior de Santiago:',err))
   }catch(err){console.warn('Interior de Santiago:',err)}
   if(!interiorUpdate)return false
  }
  return interiorUpdate(x,z,night)
 }
 return {meshes:parts,update:lazyUpdate,ensureInterior}
}
