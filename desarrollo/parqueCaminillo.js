// Paquete visual diferido del Parque El Caminillo: explanada verde junto al
// Paseo de la Feria, con caminos de arena, zona de juegos de círculos
// azules y aros verdes, palmeras, árboles, bancos blancos de forja, murete
// bajo con remates esféricos y valla, cartel, papeleras y farolas.
import * as T from 'three'
import {tiledSurface} from './sanjuan.js'
import {PARQUE_CAMINILLO,parqueWallRuns} from './colisionParqueCaminillo.js'

const {sin,cos,PI,hypot,atan2,max,min}=Math
function rng(seed){let s=seed>>>0;return()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)}

function grassTexture(paintTex){
 return paintTex(512,c=>{
  const r=rng(701)
  c.fillStyle='#6d9a49';c.fillRect(0,0,512,512)
  for(let i=0;i<420;i++){const x=r()*512,y=r()*512,w=12+r()*70,h=8+r()*32
   c.fillStyle=r()<.5?'#58833c55':'#8cb65855';c.beginPath();c.ellipse(x,y,w,h,r()*3,0,6.3);c.fill()}
  for(let i=0;i<2600;i++){c.fillStyle=r()<.5?'#463d2444':'#b9d47a44';c.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)}
 },1)
}
function sandTexture(paintTex){
 return paintTex(512,c=>{
  const r=rng(702)
  c.fillStyle='#e4d2ae';c.fillRect(0,0,512,512)
  for(let i=0;i<260;i++){const x=r()*512,y=r()*512,w=14+r()*60,h=8+r()*26
   c.fillStyle=r()<.5?'#c8b58e55':'#f4e8ca66';c.beginPath();c.ellipse(x,y,w,h,r()*3,0,6.3);c.fill()}
  for(let i=0;i<3200;i++){c.fillStyle=r()<.5?'#9c886044':'#fff8e366';c.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)}
 },1)
}
function wallTexture(paintTex){
 return paintTex(512,c=>{
  const r=rng(703)
  c.fillStyle='#f0e2c8';c.fillRect(0,0,512,512)
  for(let row=0;row<8;row++)for(let i=0;i<7;i++){
   const x=(i+(row%2)*.5)*72+r()*6,y=row*64+r()*5,w=62+r()*20,h=44+r()*12
   c.fillStyle=['#e4cfae','#ecd8b8','#dcc4a2','#f2e2c4','#e7d2b1'][(row*7+i)%5]
   c.fillRect(x,y,w,h)
   c.fillStyle='#8d6c4733';c.fillRect(x,y+h-3,w,3)
  }
  for(let i=0;i<1600;i++){c.fillStyle=r()<.5?'#6f563733':'#fff7df55';c.fillRect(r()*512,r()*512,1+r()*2,1+r()*1.5)}
 },1)
}
function fenceTexture(paintTex){
 return paintTex(128,c=>{
  c.clearRect(0,0,128,128)
  c.strokeStyle='#1b2224';c.lineWidth=7
  for(let k=0;k<=128;k+=32){c.beginPath();c.moveTo(k,0);c.lineTo(k,128);c.stroke();c.beginPath();c.moveTo(0,k);c.lineTo(128,k);c.stroke()}
 },1)
}

function batch(scene,name,map=null){
 const pos=[],uv=[],col=[]
 const tc=new T.Color()
 function tri(a,b,c,color){
  for(const p of [a,b,c]){
   pos.push(p[0],p[1],p[2]);tc.set(color);col.push(tc.r,tc.g,tc.b)
   uv.push((p[0]+p[2])*.35,p[1]*.35)
  }
 }
 function quad(a,b,c,d,color){tri(a,b,c,color);tri(a,c,d,color)}
 function finish(){
  if(!pos.length)return null
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('color',new T.Float32BufferAttribute(col,3))
  g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide,flatShading:true}))
  m.name=name;m.boundingSphere=g.boundingSphere;m.castShadow=m.receiveShadow=true
  scene.add(m);return m
 }
 return {tri,quad,finish}
}

export function buildParqueCaminillo({scene,height,spacing,paintTex}){
 const P=PARQUE_CAMINILLO,meshes=[]
 const gy=(x,z,l=0)=>height(x,z)+l
 const surfaceRing=ring=>{
  let a=0
  for(let i=0;i<ring.length;i++){const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length];a+=x*v-u*z}
  return a<0?ring.slice().reverse():ring
 }
 const grass=grassTexture(paintTex),sand=sandTexture(paintTex),wallTex=wallTexture(paintTex),fenceTex=fenceTexture(paintTex)
 // Césped y arena de juegos, adaptados al relieve.
 try{
  const g=tiledSurface({scene,height,spacing},[surfaceRing(P.polygon)],grass,.055,[P.center[0],P.center[1]],[1,0])
  g.name='Parque El Caminillo · césped';meshes.push(g)
  const a=tiledSurface({scene,height,spacing},[surfaceRing(P.sandArea)],sand,.062,[P.center[0],P.center[1]],[1,0])
  a.name='Parque El Caminillo · arena';meshes.push(a)
 }catch{}
 // Caminos de arena: cintas poligonales que unen las dos entradas.
 function ribbon(points,width){
  const pos=[],uv=[]
  const S=[],N=[]
  for(let i=0;i<points.length;i++){
   const prev=points[max(0,i-1)],next=points[min(points.length-1,i+1)]
   let dx=next[0]-prev[0],dz=next[1]-prev[1];const L=hypot(dx,dz)||1
   const nx=-dz/L,nz=dx/L
   const l=[points[i][0]+nx*width/2,points[i][1]+nz*width/2],r=[points[i][0]-nx*width/2,points[i][1]-nz*width/2]
   S.push([l,r]);N.push(i)
  }
  let dist=0
  for(let i=1;i<points.length;i++){
   const p0=S[i-1],p1=S[i],L=hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1])
   const P00=p0[0],P01=p0[1],P10=p1[0],P11=p1[1]
   const quad=[[P00,P01],[P10,P11],[p1[1],p1[0]],[p0[1],p0[0]]]
   // Dos triángulos por tramo; UV en metros.
   const pts=[[P00[0],P00[1]],[P10[0],P10[1]],[P11[0],P11[1]],[P01[0],P01[1]]]
   const u0=dist/3,u1=(dist+L)/3
   const uvs=[[0,u0],[0,u1],[1,u1],[1,u0]]
   for(const k of [0,1,2,0,2,3]){
    pos.push(pts[k][0],gy(pts[k][0],pts[k][1],.072),pts[k][1]);uv.push(uvs[k][0],uvs[k][1])
   }
   dist+=L
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,new T.MeshLambertMaterial({map:sand,side:T.DoubleSide}));m.name='Parque El Caminillo · caminos';m.receiveShadow=true;m.boundingSphere=g.boundingSphere;scene.add(m);meshes.push(m)
 }
 for(const path of P.paths)ribbon(path,1.75)

 const solid=batch(scene,'Parque El Caminillo · mobiliario')
 const stone=batch(scene,'Parque El Caminillo · muros',wallTex)
 // Caja orientada (yaw en torno a Y) con coordenadas locales u (largo), v (alto), w (fondo).
 function box(b,cx,cy,cz,sx,sy,sz,yaw,color){
  const c=cos(yaw),s=sin(yaw),hx=sx/2,hy=sy/2,hz=sz/2
  const V=(u,v,w)=>[cx+u*c+w*s,cy+v,cz-u*s+w*c]
  const A=V(-hx,-hy,-hz),B=V(hx,-hy,-hz),C=V(hx,hy,-hz),D=V(-hx,hy,-hz)
  const E=V(-hx,-hy,hz),F=V(hx,-hy,hz),G=V(hx,hy,hz),H=V(-hx,hy,hz)
  b.quad(A,B,C,D,color);b.quad(F,E,H,G,color);b.quad(E,A,D,H,color);b.quad(B,F,G,C,color);b.quad(D,C,G,H,color);b.quad(E,F,B,A,color)
 }
 function cyl(b,cx,cz,y0,y1,r0,r1,color,segs=8){
  for(let i=0;i<segs;i++){
   const a0=i*2*PI/segs,a1=(i+1)*2*PI/segs
   const x0=cos(a0),z0=sin(a0),x1=cos(a1),z1=sin(a1)
   b.quad([cx+x0*r0,y0,cz+z0*r0],[cx+x1*r0,y0,cz+z1*r0],[cx+x1*r1,y1,cz+z1*r1],[cx+x0*r1,y1,cz+z0*r1],color)
  }
  for(let i=1;i<segs-1;i++){
   b.tri([cx, y1, cz],[cx+cos(0)*r1,y1,cz+sin(0)*r1],[cx+cos(i*2*PI/segs)*r1,y1,cz+sin(i*2*PI/segs)*r1],color)
  }
 }
 function sphere(b,cx,cy,cz,rx,ry,rz,color,lat=6,lon=9){
  for(let j=0;j<lat;j++){
   const t0=PI*j/lat-PI/2,t1=PI*(j+1)/lat-PI/2
   for(let i=0;i<lon;i++){
    const p0=2*PI*i/lon,p1=2*PI*(i+1)/lon
    const P=(t,p)=>[cx+rx*cos(t)*cos(p),cy+ry*sin(t),cz+rz*cos(t)*sin(p)]
    b.quad(P(t0,p0),P(t0,p1),P(t1,p1),P(t1,p0),color)
   }
  }
 }
 function fan(b,cx,cz,r,lift,color,segs=20){
  const y=gy(cx,cz,lift)
  for(let i=0;i<segs;i++){
   const a0=2*PI*i/segs,a1=2*PI*(i+1)/segs
   const x0=cx+cos(a0)*r,z0=cz+sin(a0)*r,x1=cx+cos(a1)*r,z1=cz+sin(a1)*r
   b.tri([cx,y,cz],[x0,gy(x0,z0,lift),z0],[x1,gy(x1,z1,lift),z1],color)
  }
 }
 // Murete bajo con postes y bolas doradas + valla de malla entre postes.
 const fencePos=[],fenceUv=[]
 function fenceQuad(a,b,y0a,y0b,h){
  const [ax,az]=a,[bx,bz]=b,L=hypot(bx-ax,bz-az)||1
  const t0=0,t1=L/.72
  const A=[ax,y0a,az],B=[bx,y0b,bz],C=[bx,y0b+h,bz],D=[ax,y0a+h,az]
  const pts=[A,B,C,A,C,D],uvs=[[t0,0],[t1,0],[t1,1],[t0,0],[t1,1],[t0,1]]
  for(let i=0;i<pts.length;i++){fencePos.push(...pts[i]);fenceUv.push(...uvs[i])}
 }
 for(const run of parqueWallRuns()){
  const [ax,az]=run.a,[bx,bz]=run.b,L=hypot(bx-ax,bz-az)||1
  const n=max(1,Math.ceil(L/P.postEvery))
  for(let i=0;i<=n;i++){
   const t=i/n,x=ax+(bx-ax)*t,z=az+(bz-az)*t,y=gy(x,z)
   if(i<n){
    const t2=(i+1)/n,x2=ax+(bx-ax)*t2,z2=az+(bz-az)*t2,y2=gy(x2,z2)
    const dx=x2-x,dz=z2-z,ang=atan2(-dz,dx)
    box(stone,(x+x2)/2,y+Math.min(0,(y2-y))/2+.28,(z+z2)/2,Math.hypot(dx,dz),.62,P.wallThickness,ang,0xc49a64)
    box(stone,(x+x2)/2,y+Math.min(0,(y2-y))+.64,(z+z2)/2,Math.hypot(dx,dz)+.08,.16,P.wallThickness+.12,ang,0xd1ab78)
    fenceQuad([x,z],[x2,z2],Math.max(y,y2)+.78,Math.max(y,y2)+.78,1.05)
   }
   box(stone,x,y+.78,z,.62,1.55,.62,0,0xc99f68)
   box(stone,x,y+1.58,z,.7,.12,.7,0,0xd6b27d)
   sphere(solid,x,y+1.83,z,.27,.27,.27,0xc9aa62)
  }
 }
 // Valla: malla oscura sobre el murete.
 if(fencePos.length){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(fencePos,3));g.setAttribute('uv',new T.Float32BufferAttribute(fenceUv,2));g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,new T.MeshBasicMaterial({map:fenceTex,transparent:true,alphaTest:.35,side:T.DoubleSide,depthWrite:false}))
  m.name='Parque El Caminillo · valla';m.boundingSphere=g.boundingSphere;scene.add(m);meshes.push(m)
 }
 // Banco blanco de forja.
 for(const [x,z,yaw] of P.benches){
  const y=gy(x,z)
  for(let k=-2;k<=2;k++){
   box(solid,x,y+.46+k*.038,z,1.72,.045,.105,yaw,0xf4f1e8)
  }
  for(let k=0;k<3;k++){
   const off=(.28+k*.11)
   const bx=x+sin(yaw)*off,bz=z+cos(yaw)*off
   box(solid,bx,y+.66+k*.13,bz,1.72,.11,.055,yaw,0xf4f1e8)
  }
  for(const s of [-1,1]){
   const u=s*.82
   const px=x+cos(yaw)*u,pz=z-sin(yaw)*u
   box(solid,px,y+.27,pz,.07,.53,.56,yaw,0x2a2e2c)
   box(solid,px,y+.58,pz,.075,1.0,.075,yaw,0x2a2e2c)
   box(solid,px,y+.35,pz,.075,.06,.58,yaw,0x2a2e2c)
  }
 }
 // Zona de juegos: círculos azules con aro verde.
 for(const [x,z,r] of P.pads){
  fan(solid,x,z,r,.088,0x39aa6c,20)
  fan(solid,x,z,r*.64,.096,0x3f8fd8,18)
  fan(solid,x,z,r*.25,.102,0x64b3ef,12)
 }
 // Palmeras: tronco anillado y corona de frondas.
 for(const [x,z,h] of P.palms){
  const y=gy(x,z)
  const segs=6
  for(let i=0;i<segs;i++){
   const y0=y+h*i/segs,y1=y+h*(i+1)/segs
   const r0=.27-(.08*i/segs),r1=.27-(.08*(i+1)/segs)
   cyl(solid,x,z,y0,y1,r0,r1,i%2?0x7d5a39:0x6f4e31,8)
  }
  const top=y+h
  for(let k=0;k<10;k++){
   const a=k*2*PI/10+.2
   const dx=cos(a),dz=sin(a),tx=-dz,tz=dx
   const len=2.5+((k*3)%4)*.22,drop=.55+((k*5)%3)*.12
   const p0=[x+dx*.18,top+.08,z+dz*.18]
   const pm=[x+dx*len*.58,top+.42,z+dz*len*.58]
   const p1=[x+dx*len,top-drop,z+dz*len]
   const w=.34
   const L0=[p0[0]+tx*w*.3,p0[1],p0[2]+tz*w*.3],R0=[p0[0]-tx*w*.3,p0[1],p0[2]-tz*w*.3]
   const Lm=[pm[0]+tx*w*.62,pm[1],pm[2]+tz*w*.62],Rm=[pm[0]-tx*w*.62,pm[1],pm[2]-tz*w*.62]
   solid.quad(L0,R0,Rm,Lm,k%2?0x3d7c3a:0x4a8d43)
   solid.tri(Lm,Rm,p1,k%3?0x2f6d33:0x3a7d3a)
  }
  sphere(solid,x,top-.06,z,.25,.22,.25,0x5a4a2a,5,7)
 }
 // Árboles de copa y arbustos.
 for(const [x,z,r,h] of P.trees){
  const y=gy(x,z),th=h*.48
  cyl(solid,x,z,y,y+th,.24,.19,0x6d4a32,8)
  const cy=y+h*.74
  for(let k=0;k<6;k++){
   const a=k*2.4,rad=k?r*.42:0
   sphere(solid,x+cos(a)*rad,cy+sin(k*1.7)*r*.18,z+sin(a)*rad,r*(k?.62:.82),r*(k?.55:.72),r*(k?.62:.82),k%2?0x3e7439:0x4d8741,5,8)
  }
 }
 for(const [x,z,r] of P.bushes){
  const y=gy(x,z)
  for(let k=0;k<3;k++){
   const a=k*2.1,rad=k?r*.45:0
   sphere(solid,x+cos(a)*rad,y+r*.35,z+sin(a)*rad,r*.6,r*.5,r*.6,k%2?0x477b3c:0x3b6e36,5,8)
  }
 }
 // Farolas: poste oscuro con remate cálido.
 for(const [x,z] of P.lamps){
  const y=gy(x,z)
  cyl(solid,x,z,y,y+3.1,.13,.1,0x202526,8)
  box(solid,x,y+2.0,z,.5,.1,.5,0,0x202526)
  sphere(solid,x,y+3.25,z,.29,.32,.29,0xffe3a0,6,9)
  box(solid,x,y+3.58,z,.36,.08,.36,0,0x202526)
 }
 // Papeleras.
 for(const [x,z] of P.bins){
  const y=gy(x,z)
  cyl(solid,x,z,y,y+.75,.3,.29,0x2c4c3e,8)
  cyl(solid,x,z,y+.75,y+.86,.34,.34,0x1d3028,8)
 }
 // Estructura de tobogán.
 {
  const [x,z]=P.play.slide,y=gy(x,z),cols=[0xd2553f,0x3b7ec9,0xe0a23d,0x3d9b62]
  for(let k=0;k<4;k++){
   const dx=(k&1?.88:-.88),dz=(k&2?.88:-.88)
   box(solid,x+dx,y+1.15,z+dz,.18,2.3,.18,0,cols[k])
  }
  box(solid,x,y+1.55,z,2.0,.14,2.0,0,0xd8c6a0)
  box(solid,x,y+1.4,z,1.75,.08,1.75,0,0x9d7a4e)
  for(const s of [-1,1])box(solid,x+s*.92,y+2.25,z,.12,1.0,.12,0,cols[0])
  box(solid,x,y+2.78,z,2.15,.14,2.15,0,0xc95a3d)
  // Tobogán hacia +x, con dos barandillas.
  const sx=x+1.05,ex=x+3.2
  solid.quad([sx,y+1.45,z-.36],[ex,y+.14,z-.36],[ex,y+.14,z+.36],[sx,y+1.45,z+.36],0x3f8fd8)
  for(const s of [-1,1])solid.quad([sx,y+1.5,z+s*.38],[ex,y+.19,z+s*.38],[ex,y+.24,z+s*.38],[sx,y+1.55,z+s*.38],0xe0a23d)
 }
 // Columpios: dos pórticos y dos asientos.
 {
  const [x,z]=P.play.swings,y=gy(x,z)
  for(const s of [-1,1]){
   const px=x+s*1.7
   for(const t of [-1,1]){
    const dx=s*.45,dz=t*.7
    box(solid,px,y+1.35,z+dz,.12,2.7,.12,0,0x4a5c62)
    box(solid,px+dx,y+1.35,z+dz*.8,.12,2.7,.12,0,0x4a5c62)
   }
  }
  box(solid,x,y+2.72,z,3.7,.12,.12,0,0x394a50)
  for(const s of [-1,1]){
   const px=x+s*.62
   box(solid,px,y+1.55,z-.28,.035,2.35,.035,0,0x2a2f30)
   box(solid,px,y+1.55,z+.28,.035,2.35,.035,0,0x2a2f30)
   box(solid,px,y+.4,z,.55,.09,.32,0,s<0?0x3f8fd8:0x39aa6c)
  }
 }
 // Cartel del parque (marco y postes en el lote sólido).
 let signTex=null
 {
  const [x,z]=P.sign.pos,yaw=P.sign.yaw,y=gy(x,z)
  box(solid,x+cos(yaw)*-.68,y+1.05,z+sin(yaw)*-.68,.1,2.1,.1,yaw,0x5a3d29)
  box(solid,x+cos(yaw)*.68,y+1.05,z+sin(yaw)*.68,.1,2.1,.1,yaw,0x5a3d29)
  box(solid,x,y+1.75,z,1.72,.62,.11,yaw,0x234a3c)
  try{
   const e=document.createElement('canvas');e.width=512;e.height=160
   const c=e.getContext('2d')
   c.fillStyle='#234a3c';c.fillRect(0,0,512,160)
   c.strokeStyle='#f3e4bd';c.lineWidth=8;c.strokeRect(8,8,496,144)
   c.fillStyle='#f7edcf';c.font='bold 53px Georgia,serif';c.textAlign='center';c.textBaseline='middle'
   c.fillText('PARQUE EL CAMINILLO',256,68)
   c.font='bold 26px Georgia,serif';c.fillText('Medina Sidonia',256,120)
   signTex=new T.CanvasTexture(e);signTex.colorSpace=T.SRGBColorSpace
  }catch{}
  if(signTex){
   const m=new T.Mesh(new T.PlaneGeometry(1.72,.54),new T.MeshBasicMaterial({map:signTex,side:T.DoubleSide}))
   m.position.set(x+sin(yaw)*.07,y+1.75,z+cos(yaw)*.07);m.rotation.y=yaw;m.name='Parque El Caminillo · cartel';scene.add(m);meshes.push(m)
  }
 }
 const stoneMesh=stone.finish();if(stoneMesh)meshes.push(stoneMesh)
 const solidMesh=solid.finish();if(solidMesh)meshes.push(solidMesh)
 return {meshes}
}
