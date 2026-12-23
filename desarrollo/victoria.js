import * as T from 'three'
import {lit} from './luz.js'
import {victoriaInteriorCollision} from './colisionVictoria.js'
import {registeredPackage,loadPackage} from './paquetes.js'
import {measure} from './perf.js'
import {axis as angle,X as x0,Z as z0,point as victoriaPoint} from './plantaVictoria.js'

// Fachada de la parcela 172, de los vértices 8 a 4. Desde la plaza,
// u crece hacia el campanario y d hacia el fondo de la Plaza de la Cruz.
const {PI,atan2,cos,sin,hypot}=Math
export {victoriaPoint}
const xyz=([x,z],y)=>[x,y,z]
const local=(x,z,a)=>(u,d)=>[x+cos(a)*u+sin(a)*d,z-sin(a)*u+cos(a)*d]
export const victoriaDestination=['Iglesia de la Victoria',...victoriaPoint(1.5,11.3).map(v=>Math.round(v*2)/2)]
const apron=[[-4.3,3.8],[-2.5,15.9],[9,15.5],[12,13.4],[14.1,5.6],[8,5.28],[-1,3.86]]
export const cruzPavement=apron.map(p=>victoriaPoint(...p))
const trees=[[-1.85,5.55],[-.48,14.05],[7.94,6.35],[11.65,6.55],[7.2,10.42],[10.8,10.58]]
const [mapX,mapZ]=victoriaPoint(0,-14)
export function onVictoria(x,z){
 const u=cos(angle)*(x-x0)-sin(angle)*(z-z0),d=sin(angle)*(x-x0)+cos(angle)*(z-z0)
 return (Math.abs(u)<8.2&&d<0&&d>-27)||(Math.abs(x-mapX)<13&&Math.abs(z-mapZ-6)<3)
}
export function victoriaMap(c,full){
 for(const p of trees){
  c.beginPath();c.arc(...victoriaPoint(...p),1.32,0,2*PI);c.fillStyle='#648949';c.fill()
 }
 c.save();c.translate(mapX,mapZ);c.fillStyle='#79442e'
 c.fillRect(-.53,-3,1.06,6);c.fillRect(-2,-1.69,4,1.06)
 if(full){
  c.textAlign='center';c.font='bold 5px sans-serif';c.lineWidth=1.5;c.strokeStyle='#fff9e2'
  c.strokeText('La Victoria',0,8);c.fillText('La Victoria',0,8)
 }
 c.restore()
}

// Retablo cerámico dibujado en el lienzo local. Las juntas cruzan la pintura.
function tiles(c){
 const gold='#efbb50',ivory='#fff2ca',navy='#163769',red='#8b2925'
 function oval(x,y,w,h,color,a=0){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,2*PI);c.fill()
 }
 function polygon(color,...pts){
  c.fillStyle=color;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()
 }
 for(const [k,col] of [[0,navy],[6,gold],[11,ivory],[38,navy],[44,gold],[51,red],[59,'#295076']]){
  c.fillStyle=col;c.fillRect(k,k,512-2*k,512-2*k)
 }
 for(let i=0;i<20;i++)for(let j of [24,488]){
  for(let [x,y] of [[j,24+i*24.4],[24+i*24.4,j]]){
   for(let a=0;a<6;a++)oval(x+7*cos(a*PI/3),y+7*sin(a*PI/3),3,3,navy)
   oval(x,y,4,4,gold)
  }
 }
 oval(256,260,184,191,gold);oval(256,260,178,186,red)
 for(let i=0;i<46;i++){
  const a=i*PI/23
  oval(256+167*cos(a),260+176*sin(a),3,3,ivory)
  const r=i%2?110:94
  polygon(gold,[256+50*cos(a-.09),185+50*sin(a-.09)],[256+r*cos(a),185+r*.87*sin(a)],[256+50*cos(a+.09),185+50*sin(a+.09)])
 }
 oval(256,185,69,67,'#b67a23');oval(256,185,64,62,gold);oval(256,185,55,54,navy)
 for(const [w,col] of [[156,gold],[147,'#123b35'],[103,ivory],[84,'#bd7624'],[73,ivory]]){
  polygon(col,[256-w,408],[225,186],[287,186],[256+w,408])
 }
 oval(256,194,41,52,ivory);oval(256,181,31,34,'#583329');oval(256,185,25,29,'#e6ae79')
 for(const s of [-1,1]){
  oval(256+s*11,186,6,2,'#38241c')
  oval(256+s*34,252,31,15,'#f3d09d',s*.45)
  for(let i=0;i<9;i++){
   oval(256+s*(46+i*10),236+i*20,6+i*.5,9,gold,s*.4)
   oval(256+s*(33+i*7),236+i*20,6,9,ivory)
   oval(256+s*(9+i*5),273+i*15,4,8,'#ce872f',s*.58)
  }
 }
 oval(256,201,6,2,red)
 for(let i=-3;i<=3;i++)oval(256+i*11,139,7,18,gold,i*.12)
 for(const [x,y,w,h,col] of [[252,98,8,29,gold],[244,106,24,6,gold],[220,147,72,8,'#a85e21'],[105,411,302,12,gold],[127,423,258,26,ivory]]){
  c.fillStyle=col;c.fillRect(x,y,w,h)
 }
 c.fillStyle=navy;c.font='bold 18px serif';c.textAlign='center';c.fillText('NTRA. SRA. DE LA PAZ',256,443)
 c.fillStyle='#291d2544'
 for(let i=1;i<12;i++){c.fillRect(i*64,0,1.6,512);c.fillRect(0,i*512/10,512,1.6)}
}

function brickwork(c){
 c.fillStyle='#c9a986';c.fillRect(0,0,512,512)
 for(let j=0;j<40;j++)for(let i=-1;i<12;i++){
  const x=(i+j%2*.5)*512/12,y=j*12.8
  const k=sin(i*54+j*32)+sin(i*7-j*131)
  c.fillStyle='hsl('+(28+k*4)+', 44%, '+(59+k*8)+'%)';c.fillRect(x,y,41.4,11.5)
  c.fillStyle='#69382045';c.fillRect(x,y,41,1.4)
 }
 for(let i=0;i<11500;i++){
  c.fillStyle=i%2?'#522b1f26':'#fff9ce36'
  c.fillRect((sin(i*35)+1)*256,(sin(i*6.7)+1)*256,1+i%4,1.3)
 }
}

// Solo se copian los triángulos del MDT bajo la plaza. La textura local
// recorta la acera, las bandas de mármol y los adoquines de la calzada.
function paving({scene,height,paintTex,terrain}){
 const map=paintTex(1024,c=>{
  c.scale(40,40);c.translate(6,5)
  c.beginPath();c.moveTo(-4.3,3.8);c.lineTo(-2.5,15.9);c.lineTo(9,15.5);c.lineTo(12,13.4);c.lineTo(14.1,5.6);c.lineTo(14.9,1.3);c.lineTo(8,.32);c.lineTo(8,-.4);c.lineTo(-5.5,-.4);c.closePath();c.clip()
  c.fillStyle='#787371';c.fillRect(-6,-5,25.6,25.6)
  for(let j=0;j<104;j++)for(let i=0;i<61;i++){
   c.fillStyle='hsl(32, 7%, '+(53+7*sin(i*93+j*26))+'%)'
   c.fillRect(-6+.43*(i-j%2*.5),-5+j*.25,.407,.224)
  }
  c.beginPath();apron.forEach(([u,d],i)=>i?c.lineTo(u,d):c.moveTo(u,d));c.closePath();c.clip()
  c.save();c.rotate(PI/4)
  for(let i=-12;i<35;i++)for(let j=-22;j<23;j++){
   c.fillStyle='hsl(38, 6%, '+(66+4*cos(i*68+j*24))+'%)'
   c.fillRect(i*.58,j*.58,.56,.56)
  }
  for(let i=-6;i<8;i++){
   c.fillStyle='#e7dfce';c.fillRect(i*2.9,-20,.09,40);c.fillRect(-20,i*2.9,40,.09)
  }
  c.restore()
 },1)
 // Se replica la rejilla del MDT solo bajo la plaza de la Victoria, con la
 // misma diagonal que groundMesh, en vez de recorrer todo el relieve.
 const coords=[],uv=[]
 const step=terrain.spacing,left=terrain.cx-terrain.half,top=terrain.cz-terrain.half
 const i0=Math.floor((x0-32-left)/step),i1=Math.ceil((x0+32-left)/step)
 const j0=Math.floor((z0-28-top)/step),j1=Math.ceil((z0+28-top)/step)
 const P=(i,j)=>{const x=left+i*step,z=top+j*step;return [x,height(x,z)+.064,z]}
 const push=(p,q,r)=>{
  for(const v of [p,q,r]){
   const u=cos(angle)*(v[0]-x0)-sin(angle)*(v[2]-z0),d=sin(angle)*(v[0]-x0)+cos(angle)*(v[2]-z0)
   coords.push(v[0],v[1],v[2]);uv.push((u+6)/25.6,1-(d+5)/25.6)
  }
 }
 for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){
  const A=P(i,j),B=P(i+1,j),C=P(i,j+1),D=P(i+1,j+1)
  push(A,C,B);push(C,D,B)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
 map.wrapS=map.wrapT=T.ClampToEdgeWrapping
 const m=new T.Mesh(g,new T.MeshLambertMaterial({map,alphaTest:.5}))
 m.receiveShadow=true;scene.add(m)
}

export function buildVictoria(ctx){
 const {scene,frame,piece,cyl,ball,block,paintTex,height,groundFrame,crowns}=ctx
 const white=0xfffcf4,ochre=0xd79c3b,honey=0xf1bc59,shade=0x9e6727,iron=0x222426
 const pt=victoriaPoint,y=height(x0,z0),f=frame(x0,z0,angle,y)
 const meshes=[]
 function textured(g,map,x,y,z,a,name){
  const m=new T.Mesh(g,new T.MeshLambertMaterial({map}))
  g.rotateY(a).translate(x,y,z);m.name=name
  m.castShadow=m.receiveShadow=true;g.computeBoundingSphere()
  m.boundingSphere=g.boundingSphere
  scene.add(m);meshes.push(m)
 }
 function sconce(face,u,v,d){
  face(u,v+.32,d+.18,.058,.06,.46,iron)
  face(u,v+.26,d+.39,.05,.22,.05,iron)
  face(u,v,d+.39,.24,.34,.24,lit(0xffedc3,'sconce'))
  for(let s of [-1,1]){
   face(u,v+s*.19,d+.39,.32,.055,.32,iron)
   face(u+s*.11,v,d+.512,.024,.37,.025,iron)
  }
  face(u,v+.24,d+.39,.21,.08,.21,iron)
  face(u,v-.26,d+.39,.09,.13,.09,iron)
 }
 // Naves escalonadas con aleros y cubierta de teja. La cáscara deja hueco
 // interior y abre la portada para que el interior sea visitable.
 const doorHalf=1.35,doorTop=4.1,wallT=.345,frontD=-.0475
 f(-7.9925,3.17,-13.45,wallT,8.4,27.15,white)
 f(7.9925,3.17,-13.45,wallT,8.4,27.15,white)
 f(0,3.17,-26.8725,16.33,8.4,.305,white)
 f(-(8.165+doorHalf)/2,3.17,frontD,8.165-doorHalf,8.4,wallT,white)
 f((8.165+doorHalf)/2,3.17,frontD,8.165-doorHalf,8.4,wallT,white)
 f(0,(doorTop+7.37)/2,frontD,doorHalf*2,7.37-doorTop,wallT,white)
 f(-4.08,8.89,-13.4,.34,3.04,27.14,white)
 f(4.08,8.89,-13.4,.34,3.04,27.14,white)
 f(0,8.89,-26.8,8.5,3.04,.34,white)
 f(0,8.89,-.0025,8.5,3.04,wallT,white)
 for(let s of [-1,1]){
  for(let [u,v,w,r] of [[2.19,10.94,4.59,.23],[6.2,7.89,4.33,.27]]){
   f(s*u,v,-13.53,w,.21,27.38,0xb35e39,-s*r)
   for(let i=0;i<22;i++){
    const t=(i-10.5)*.19
    f(s*(u+t*cos(r)),v+.12-t*sin(r),-13.53,.104,.09,27.45,i%3?0xc4784c:0xd08b54,-s*r)
   }
  }
  // Remate triangular bajo el faldón, sin escalón en la esquina exterior.
  f(s*6.21,7.33,.115,4.12,1.08,.18,white,-s*.27)
  f(s*6.21,7.92,.26,4.35,.24,.37,ochre,-s*.27)
  f(s*6.21,8.06,.28,4.43,.09,.43,honey,-s*.27)
 }
 f(0,10.7,.126,8.46,.87,.19,white)
 for(let [v,w,h,d,col] of [[10.25,8.56,.12,.32,shade],[10.49,8.63,.37,.42,ochre],[10.74,8.93,.14,.56,honey],[10.86,9.12,.11,.68,ochre]])f(0,v,.2,w,h,d,col)
 f(0,11.33,.15,1.03,.82,.59,white)
 f(0,12.28,.15,.095,1.54,.1,iron);f(0,12.59,.15,.84,.09,.1,iron)
 const [dx,dz]=pt(0,-20.3)
 piece(new T.SphereGeometry(1,20,10,0,2*PI,0,PI/2),dx,y+11,dz,3.67,3.7,3.67,0xbf6943)
 cyl(dx,y+10.98,dz,7.57,.52,ochre);cyl(dx,y+14.76,dz,.85,.67,white)
 f(0,15.67,-20.3,.09,1.28,.09,iron);f(0,15.9,-20.3,.69,.08,.09,iron)
 // Portada adintelada; las hojas de madera pertenecen al paquete interior.
 f(0,.02,.22,4.14,.18,.56,0xcac1ae)
 for(let s of [-1,1]){
  f(s*1.7,2.21,.23,.55,4.34,.3,ochre)
  f(s*1.71,2.2,.39,.33,3.85,.09,honey)
  f(s*1.44,2.25,.354,.085,3.86,.13,shade)
  f(s*1.72,.42,.29,.69,.79,.51,0xc7ab83)
  f(s*1.72,4.09,.34,.78,.2,.44,honey)
  sconce(f,s*2.36,3.18,.19)
 }
 for(const [v,w,h,d,col] of [[4.26,4.03,.29,.38,ochre],[4.5,4.29,.17,.48,honey],[4.71,4.04,.29,.42,ochre],[4.92,4.51,.15,.65,honey],[5.04,4.73,.11,.72,shade]])f(0,v,.26,w,h,d,col)
 sconce(f,-6.8,3.35,.22)
 textured(new T.PlaneGeometry(.76,.6),paintTex(256,c=>{
  c.fillStyle='#fff8e4';c.fillRect(0,0,256,256);c.strokeStyle='#223449';c.lineWidth=6;c.strokeRect(5,5,246,246)
  c.fillStyle='#1f2c3c';c.font='bold 49px serif';c.textAlign='center'
  ;['PLAZA','DE LA','CRUZ'].forEach((line,i)=>c.fillText(line,128,79+i*64))
 },1),...xyz(pt(3.21,.155),y+2.61),angle,'Plaza de la Cruz')
 for(const u of [-5.98,0,5.98]){
  const w=u?.68:1.55,h=u?1.55:2.16,v=u?5.12:7.36
  f(u,v,.26,w+.47,h+.42,.21,ochre);f(u,v,.38,w+.16,h+.11,.06,shade)
  f(u,v,.423,w,h,.06,0x243038)
  for(let i=-2;i<=2;i++)f(u+i*w/5,v,.48,.034,h,.05,iron)
  for(const s of [-1,1]){
   f(u,v+s*h*.24,.49,w,.037,.04,iron)
   f(u+s*(w+.7)*.25,v+h*.5+.43,.33,(w+.73)*.55,.14,.38,honey,-s*.37)
  }
  f(u,v-h/2-.18,.35,w+.67,.15,.48,honey)
  f(u,v+h/2+.24,.35,w+.76,.16,.47,ochre)
  if(u){
   const [x,z]=pt(u, .34)
   piece(ball,x,y+7.03,z,.31,.2,.11,iron,angle)
  }
 }
 // Torre con su propia alineación (vértices 0 a 3), girada respecto a las naves.
 const tx=-15.863,tz=-166.38,ta=atan2(-1.48,-4.88),ty=height(tx,tz)
 const tf=frame(tx,tz,ta,ty),tp=local(tx,tz,ta)
 const adobe=0xc48b57,sand=0xe0b57d,terracotta=0x9d5a39
 const base=new T.BoxGeometry(5.25,12.85,5.58)
 textured(base,paintTex(512,brickwork,1),tx,ty+5.33,tz,ta,'Torre de la Victoria')
 const uv=base.attributes.uv
 for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*1.6,uv.getY(j)*3.9)
 for(const [v,w,h,col] of [[-.25,5.34,2,0xcac0a8],[.8,5.44,.14,sand],[5.16,5.42,.19,terracotta],[5.31,5.62,.12,sand],[5.46,5.51,.19,adobe],[11.28,5.39,.24,terracotta],[11.48,5.68,.17,sand],[11.66,5.84,.18,adobe],[11.8,5.98,.11,terracotta],[11.94,5.51,.2,sand],[15.68,5.45,.16,terracotta],[15.83,5.64,.15,sand],[16.02,5.84,.24,adobe],[16.21,6,.14,terracotta],[16.37,5.71,.19,sand]]){
  tf(0,v,0,w,h,w+.32,col)
 }
 for(const s of [-1,1]){
  tf(s*2.35,8.35,2.81,.38,5.76,.17,adobe)
  tf(s*2.35,8.38,2.91,.24,5.54,.06,sand)
  sconce(tf,s*1.93,7.37,2.8)
 }
 tf(0,3.08,2.812,.54,1.19,.08,terracotta);tf(0,3.08,2.862,.32,1,.04,iron)
 tf(0,8.36,2.83,3.04,3.89,.2,0x965136)
 tf(0,6.36,2.97,3.31,.17,.51,sand);tf(0,10.38,2.94,3.37,.16,.54,sand)
 textured(new T.PlaneGeometry(2.94,3.76),paintTex(512,tiles,1),...xyz(tp(0,2.942),ty+8.36),ta,'Virgen de la Paz')
 // Las enjutas dejan huecos reales hacia el cielo. Una geometría por tipo,
 // compartida entre caras, como las campanas torneadas.
 const shape=new T.Shape()
 shape.moveTo(1,0);shape.absarc(0,0,1,0,PI,false)
 shape.lineTo(-1,1.44);shape.lineTo(1,1.44);shape.closePath()
 const arch=new T.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false,curveSegments:9}).translate(0,0,-.5)
 const bell=new T.LatheGeometry([[.04,0],[.44,0],[.46,.06],[.35,.17],[.31,.36],[.26,.66],[.22,.71],[.08,.76],[0,.76]].map(p=>new T.Vector2(...p)),16)
 for(const upper of [false,true]){
  const count=upper?8:4,bottom=upper?16.52:12.03,v=upper?18.5:14.56,r=upper?.53:.735
  for(let i=0;i<count;i++){
   const a=ta+i*2*PI/count,face=frame(tx,tz,a,ty),p=local(tx,tz,a)
   const d=upper?1.86:i%2?2.33:2.49
   const half=upper?.79:i%2?2.76:2.6
   const offset=upper?0:1.04,pier=half-offset-r,mid=half-pier/2
   for(const u of upper?[-mid,mid]:[-mid,0,mid]){
    const w=u===0?.61:pier
    face(u,(v+bottom)/2+r*.72,d,w,v-bottom+r*1.44,.53,adobe)
    face(u,(v+bottom)/2,d+.29,w*.59,v-bottom,.14,sand)
    for(const level of [bottom+.18,v-.09]){
     face(u,level,d+.05,w+.12,.19,.81,terracotta)
     face(u,level+.12,d+.06,w+.18,.08,.84,sand)
    }
   }
   for(const u of upper?[0]:[-offset,offset]){
    piece(arch,...xyz(p(u,d),ty+v),r,r,.53,adobe,a)
    for(let j=0;j<13;j++){
     const t=(j+.5)*PI/13
     face(u+(r+.09)*cos(t),v+(r+.09)*sin(t),d+.29,.18,(r+.12)*.245,.15,j%2?sand:0xd9a46c,t)
    }
    if(!upper){
     face(u,v-.46,d-.14,1.51,.21,.21,0x503b2e)
     face(u,v-.66,d-.14,.13,.48,.12,iron)
     piece(bell,...xyz(p(u,d-.14),ty+v-1.6),1,1,1,0x736344,a)
     piece(ball,...xyz(p(u,d-.14),ty+v-1.69),.087,.14,.087,0x47372a)
    }
   }
  }
 }
 const octagon=new T.CylinderGeometry(.5,.5,1,8)
 for(const [v,w,h,col] of [[16.46,4.91,.27,terracotta],[19.31,4.87,.2,sand],[19.5,5.14,.2,adobe],[19.66,5.21,.13,terracotta]]){
  piece(octagon,tx,ty+v,tz,w,h,w,col,ta+PI/8)
 }
 const spire=new T.CylinderGeometry(.072,2.47,3.86,8,1,true)
 const glaze=paintTex(256,c=>{
  for(let j=0;j<20;j++)for(let i=0;i<24;i++){
   c.fillStyle=['#427b73','#f6e5bb','#bc8741','#f5eacc'][(i+j)%4]
   c.fillRect(i*256/24,j*12.8,11,13)
  }
 },2)
 textured(spire,glaze,tx,ty+21.64,tz,ta+PI/8,'Chapitel')
 piece(ball,tx,ty+23.65,tz,.26,.26,.26,0xcd9940)
 tf(0,24.4,0,.086,1.58,.086,iron);tf(0,24.68,0,.93,.079,.08,iron)
 for(let s of [-1,1])piece(ball,...xyz(tp(s*.47,0),ty+24.68),.086,.086,.086,iron)

 paving(ctx)
 const leaf=new T.InstancedMesh(crowns.geometry,crowns.material,trees.length)
 trees.forEach(([u,d],i)=>{
  const [x,z]=pt(u,d),y=height(x,z),g=groundFrame(x,z,angle,.64)
  block(x,z,.25,.25,angle,'Naranjo')
  g(0,.078,0,1.19,.028,1.19,0x675341)
  for(const s of [-1,1]){
   g(s*.58,.094,0,.082,.08,1.25,0xe2d6c3);g(0,.094,s*.58,1.15,.08,.08,0xe2d6c3)
  }
  cyl(x,y+1.25,z,.174,2.5,0x694831)
  const o=new T.Object3D()
  o.position.set(x,y+2.06,z);o.rotation.y=i*1.74;o.scale.set(.79,.66,.79);o.updateMatrix()
  leaf.setMatrixAt(i,o.matrix)
  for(let j=0;j<22;j++){
   const a=j*2.4+i,t=.25+1.22*(j%7)/7,r=1.42-.31*(t-.8)**2
   piece(ball,x+r*sin(a),y+2.06+t,z+r*cos(a),.061,.063,.061,0xf38821)
  }
 })
 leaf.castShadow=leaf.receiveShadow=true;leaf.computeBoundingSphere();scene.add(leaf)
 for(const [u,d] of [[-.8,4.05],[1.75,4.46],[4.3,4.85],[6.85,5.27],[9.4,5.55],[12.1,5.71],[13.31,7.78],[12.46,10.75]]){
  const [x,z]=pt(u,d),h=height(x,z)
  block(x,z,.14,.14,angle,'Bolardo')
  cyl(x,h+.46,z,.132,.79,iron);cyl(x,h+.18,z,.19,.24,iron)
  cyl(x,h+.79,z,.158,.057,0xaaa79a);piece(ball,x,h+.88,z,.09,.09,.09,iron)
 }
 // Frente de la antigua oficina y casa de la cruz al otro lado de San Juan.
 for(const {id,cx,cz,a,w,top,f} of ctx.cruzFronts){
  const pos=local(cx,cz,a)
  f(0,top-.24,.12,w,.41,.42,white)
  f(0,top+.02,.14,w+.08,.14,.53,0xb65a34)
  const shutter=(u,v)=>{
   f(u,v,.09,1.32,2.25,.25,0xe7d9bd)
   f(u,v,.24,1.12,2.08,.16,0x382721)
   for(let s of [-1,1]){
    f(u+s*.27,v,.329,.495,1.98,.04,0x604232)
    for(let i=0;i<11;i++)f(u+s*.27,v-.84+i*.17,.356,.41,.025,.02,0x88634a)
   }
  }
  function railing(u,v,width,depth,curve){
   for(let i=0,n=Math.round(width/.135);i<=n;i++){
    const t=i/n-.5,d=depth-curve*t*t
    f(u+t*width,v+.45,d,.027,.91,.032,iron)
    for(let level of [.09,.92])f(u+t*width,v+level,d,.155,.05,.058,iron)
    f(u+t*width,v-.08,d/2,.154,.16,d+.15,0xe3dacb)
   }
  }
  if(id===194){
   // La escalinata pertenece al frente este (arista 11). Tomar la cota
   // del último peldaño en la plaza, no la cubierta de toda la manzana.
   const entry=-1.35,level=height(...pos(entry,1.89))+.22+6*.17
   const sill=level+3.31
   for(let j=0;j<9;j++)f(0,sill-.23-j*.52,.07,w,.509,.25,j%3?0xd4c0a3:0xdbcab0)
   for(const u of [-3.88,-1.29,1.29,3.88]){
    shutter(u,sill+1.15)
    f(u,top-1.6,.085,1.1,.86,.16,0xe7d9bd)
    f(u,top-1.6,.19,.91,.67,.08,0x52392d)
    for(let i=-2;i<=2;i++)f(u,top-1.6+i*.12,.24,.9,.025,.02,0x88634a)
   }
   railing(0,sill,10.04,.82,1.45)
   for(let i=-3;i<=3;i++){
    const u=i*1.35
    f(u,sill-1.97,.23,1.32,2.65,.13,iron)
    f(u,sill-1.93,.305,1.21,2.47,.05,lit(i===-1?0x253945:0x375261,'shop'))
    f(u,sill-1.18,.34,1.26,.051,.035,0x99a3a2)
    if(i===-1)f(u+.43,sill-2.27,.39,.042,.46,.085,0xd4cfc4)
   }
   f(0,sill-.48,.26,9.71,.41,.31,0x26485a)
   for(let i=0;i<7;i++){
    f(entry,level-.58-i*.17,.51+.23*i,4.85,1.16,.28,0xbdb7ad)
    f(entry,level-.03-i*.17,.65+.23*i,4.85,.06,.045,0xe2dbcd)
   }
   const rail=new T.BoxGeometry()
   for(const s of [-1,1]){
    const u=entry+s*2.39
    for(let j=0;j<7;j++){
     const d=.51+.23*j
     f(u,level+.43-.17*j,d,.047,.89,.05,iron)
     piece(rail,...xyz(pos(u,d),level+.9-.17*j),.055,.053,.307,iron,a,.637)
    }
   }
   block(...pos(entry,1.13),4.86,1.65,a,'Escalinata')
  }else{
   const h=height(cx,cz)
   f(0,h+.25,.055,w,.85,.16,0xe1d6c6)
   f(0,h+1.48,.15,2.44,2.99,.36,0xcba97b)
   f(0,h+1.35,.34,1.84,2.72,.1,0x472d23)
   f(0,h+3.06,.22,2.8,.18,.58,0xb48657)
   f(0,h+4.9,.26,.23,3.1,.19,0x33231c)
   f(0,h+5.52,.26,1.91,.23,.19,0x33231c)
   for(let s of [-1,1]){
    sconce(f,s*1.83,h+2.86,.13)
    for(let j=0;j<3;j++){
     const u=s*(2.85+j*2.78)
     shutter(u,h+4.72)
     railing(u,h+3.6,1.65,.56,0)
     f(u,h+1.73,.11,1.16,1.63,.19,0x343936)
     for(let k=-4;k<=4;k++)f(u+k*.126,h+1.73,.25,.036,1.68,.04,iron)
    }
   }
  }
 }
 const parts=[...meshes,leaf]
 // Colisiones interiores registradas al arrancar; la geometría se difiere.
 victoriaInteriorCollision({poly:ctx.poly})
 let interior=null,interiorPromise=null
 function buildInterior(mod){
  interior=measure('interior de la Victoria',()=>mod.interiorVictoria({scene,paintTex,block:()=>{},poly:()=>{}}))
  return interior
 }
 function ensureInterior(){
  if(interior)return interior
  const ready=registeredPackage('interior-victoria')
  if(ready)return buildInterior(ready)
  if(!interiorPromise){
   interiorPromise=loadPackage('interior-victoria',()=>import('./interiorVictoria.js')).then(mod=>{
    interiorPromise=null;return interior||buildInterior(mod)
   }).catch(err=>{interiorPromise=null;throw err})
  }
  return interiorPromise
 }
 const [cx,cz]=pt(0,-13)
 function update(x,z,night){
  if(!interior){
   if(hypot(x-cx,z-cz)>90)return false
   try{
    const pending=ensureInterior()
    if(pending&&typeof pending.then==='function')pending.catch(err=>console.warn('Interior de la Victoria:',err))
   }catch(err){console.warn('Interior de la Victoria:',err)}
   if(!interior)return false
  }
  return interior.update(x,z,night)
 }
 return {meshes:parts,update,ensureInterior}
}
