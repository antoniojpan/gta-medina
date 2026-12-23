// Paquete visual diferido de los exteriores del conjunto de San Juan de Dios:
// el antiguo convento-hospital (hoy IES San Juan de Dios), sus anexos y la
// iglesia de una nave con su torre de ladrillo y azulejos. Las huellas son
// las de OpenStreetMap; la plaza y los collados siguen en sjdDatos.js y
// colisionSanJuanDios.js. Aproximación visual, sin interiores.
import * as T from 'three'
import {tiledSurface} from './sanjuan.js'
import {batch,local} from './fabricaCastillo.js'
import {SJD_IGLESIA,SJD_INSTITUTO,SJD_PABELLON,SJD_ANEXO_NORTE,SJD_ANEXO_PATIO,SJD_PLAZA} from './sjdDatos.js'

const {sin,cos,PI,atan2,hypot,min,max,floor,ceil,abs,round}=Math
const TAU=PI*2

function rng(seed){
 let s=seed>>>0
 return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}
}

// Texturas propias para no depender del orden de generación del pueblo.
function makeTextures(paintTex){
 const plaster=paintTex(256,c=>{
  const r=rng(9101)
  c.fillStyle='#fcfaf4';c.fillRect(0,0,256,256)
  for(let i=0;i<48;i++){
   c.fillStyle=r()<.5?'#f1ede51a':'#ffffff22'
   c.beginPath();c.ellipse(r()*256,r()*256,12+r()*48,8+r()*30,r()*PI,0,TAU);c.fill()
  }
  for(let i=0;i<3200;i++){
   c.fillStyle=r()<.5?'#ffffff40':'#c9c0b028'
   c.fillRect(r()*256,r()*256,1+r()*2.5,1+r()*1.5)
  }
 },1)
 const stone=paintTex(512,c=>{
  const r=rng(3141)
  c.fillStyle='#b7a487';c.fillRect(0,0,512,512)
  for(let row=0;row<12;row++){
   let x=-r()*50
   const y=row*512/12
   while(x<512){
    const w=44+r()*54,h=512/12-3
    c.fillStyle='hsl('+(30+10*r())+' '+(14+12*r())+'% '+(68+r()*14)+'%)'
    c.fillRect(x+1.5,y+1.5,w-3,h)
    c.fillStyle='#fff7df55';c.fillRect(x+2.5,y+2.5,w-5,2.2)
    c.fillStyle='#69553d35';c.fillRect(x+2.5,y+h-2,w-5,2)
    x+=w
   }
  }
  for(let i=0;i<9000;i++){
   c.fillStyle=r()<.5?'#5f4b3230':'#fff4d940'
   c.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)
  }
 },1)
 const roof=paintTex(512,c=>{
  const r=rng(7719)
  c.fillStyle='#b45335';c.fillRect(0,0,512,512)
  const rows=10,h=512/rows
  for(let row=0;row<rows;row++){
   const y=row*h,shift=row%2?.5:0
   for(let j=-1;j<13;j++){
    const x=(j+shift)*512/12
    c.fillStyle='hsl('+(11+8*r())+' '+(46+12*r())+'% '+(43+r()*15)+'%)'
    c.beginPath();c.moveTo(x+2,y+h-1);c.lineTo(x+2,y+h*.28);c.quadraticCurveTo(x+512/24,y-2,x+512/12-2,y+h*.28);c.lineTo(x+512/12-2,y+h-1);c.closePath();c.fill()
    c.fillStyle='#ffd9b848';c.fillRect(x+5,y+h*.25,3,h*.58)
    c.fillStyle='#4c1f1438';c.fillRect(x+512/12-4,y+h*.30,3,h*.68)
   }
   c.fillStyle='#5a261a55';c.fillRect(0,y+h-2,512,2.2)
  }
  for(let i=0;i<4000;i++){c.fillStyle=r()<.5?'#3f1c1630':'#ffe0c540';c.fillRect(r()*512,r()*512,1.5,1.5)}
 },1)
 const brick=paintTex(256,c=>{
  const r=rng(4951)
  c.fillStyle='#c59b7c';c.fillRect(0,0,256,256)
  const rows=8,h=256/rows
  for(let row=0;row<rows;row++){
   const y=row*h,shift=row%2?.5:0
   for(let j=-1;j<8;j++){
    const x=(j+shift)*256/7
    c.fillStyle='hsl('+(14+8*r())+' '+(36+12*r())+'% '+(48+r()*14)+'%)'
    c.fillRect(x+1.2,y+1.2,256/7-2.4,h-2.4)
    if(r()<.25){c.fillStyle='#4d2f2530';c.fillRect(x+4,y+4,256/7*.5,h*.25)}
   }
  }
  for(let i=0;i<3000;i++){c.fillStyle=r()<.5?'#3d201838':'#ffe6d140';c.fillRect(r()*256,r()*256,1.5,1.5)}
 },1)
 const azulejo=paintTex(256,c=>{
  const r=rng(8123)
  c.fillStyle='#f3ead3';c.fillRect(0,0,256,256)
  const n=6,s=256/n
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const x=i*s,y=j*s
   c.fillStyle=(i+j)%2?'#2d5685':'#f6efd9';c.fillRect(x+1,y+1,s-2,s-2)
   c.fillStyle=(i+j)%2?'#e7c468':'#315d91'
   c.beginPath();c.arc(x+s/2,y+s/2,s*.24,0,TAU);c.fill()
   c.fillStyle='#fff8e4';c.beginPath();c.arc(x+s/2,y+s/2,s*.10,0,TAU);c.fill()
   c.strokeStyle='#e9d39b';c.lineWidth=1.6;c.strokeRect(x+3,y+3,s-6,s-6)
  }
  for(let i=0;i<1200;i++){c.fillStyle=r()<.5?'#1c345230':'#fff7df40';c.fillRect(r()*256,r()*256,1.4,1.4)}
 },1)
 const paving=paintTex(512,c=>{
  const r=rng(6201)
  c.fillStyle='#d7cebc';c.fillRect(0,0,512,512)
  for(let row=0;row<10;row++){
   const y=row*512/10,shift=row%2?.5:0
   for(let j=-1;j<6;j++){
    const x=(j+shift)*512/5
    c.fillStyle='hsl('+(36+8*r())+' '+(12+8*r())+'% '+(68+r()*12)+'%)'
    c.fillRect(x+1.8,y+1.8,512/5-3.6,512/10-3.6)
    c.fillStyle='#fffaf0a0';c.fillRect(x+3,y+3,512/5-6,2)
    c.fillStyle='#7c6b5326';c.fillRect(x+3,y+512/10-5,512/5-6,2.2)
   }
  }
  for(let i=0;i<15000;i++){c.fillStyle=r()<.5?'#5a4a3622':'#fff7e04a';c.fillRect(r()*512,r()*512,1.5,1.4)}
 },1)
 return {plaster,stone,roof,brick,azulejo,paving}
}

function layer(name,map){
 const raw=batch(name,map)
 const P=(p,y,tint=0xffffff,S,T)=>{
  const [u,v]=local(p)
  return [u,v,y,S??(u/2.8),T??(y/2.8),tint]
 }
 const Pplanar=(p,y,tint=0xffffff,scale=2.4)=>{
  const [u,v]=local(p)
  return [u,v,y,u/scale,v/scale,tint]
 }
 // El lote de fábrica espera un color por triángulo en su último argumento
 // y un factor de luz como sexto valor de cada vértice. Aquí el sexto valor
 // guarda el color; se limpia a 1 y se pasa como color del lote.
 const clean=v=>[v[0],v[1],v[2],v[3],v[4],1]
 const b={
  tri(a,b,c,tint){raw.tri(clean(a),clean(b),clean(c),tint??a[5]??0xffffff)},
  quad(a,b,c,d,tint){raw.quad(clean(a),clean(b),clean(c),clean(d),tint??a[5]??0xffffff)}
 }
 return {b,P,Pplanar,finish:scene=>raw.finish(scene)}
}

function insideRing(ring,x,z){
 let hit=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [ax,az]=ring[i],[bx,bz]=ring[j]
  if((az>z)!==(bz>z)&&x<ax+(bx-ax)*(z-az)/(bz-az))hit=!hit
 }
 return hit
}
function edgeData(ring){
 return ring.map((A,i)=>{
  const B=ring[(i+1)%ring.length],dx=B[0]-A[0],dz=B[1]-A[1],L=hypot(dx,dz)||1
  const ux=dx/L,uz=dz/L,mx=(A[0]+B[0])/2,mz=(A[1]+B[1])/2
  let nx=uz,nz=-ux
  if(insideRing(ring,mx+nx*.25,mz+nz*.25)){nx=-nx;nz=-nz}
  return {A,B,dx,dz,L,ux,uz,nx,nz,i}
 })
}
function atEdge(e,t,off=0){
 return [e.A[0]+e.ux*e.L*t+e.nx*off,e.A[1]+e.uz*e.L*t+e.nz*off]
}
function groundRange(ring,height){
 let lo=Infinity,hi=-Infinity
 for(let i=0;i<ring.length;i++){
  const [ax,az]=ring[i],[bx,bz]=ring[(i+1)%ring.length],L=hypot(bx-ax,bz-az),n=max(1,ceil(L/2))
  for(let j=0;j<=n;j++){
   const t=j/n,h=height(ax+(bx-ax)*t,az+(bz-az)*t)
   if(h<lo)lo=h;if(h>hi)hi=h
  }
 }
 return {min:lo,max:hi}
}
function vquad(L,p1,p2,y0,y1,tint=0xffffff){
 L.b.quad(L.P(p1,y0,tint),L.P(p2,y0,tint),L.P(p2,y1,tint),L.P(p1,y1,tint))
}
function panel(L,e,y0,y1,t0,t1,off,tint=0xffffff){
 const q0=atEdge(e,t0,off),q1=atEdge(e,t1,off)
 L.P(q0,y0,tint)
 L.b.quad(L.P(q0,y0,tint),L.P(q1,y0,tint),L.P(q1,y1,tint),L.P(q0,y1,tint))
}
function addBoxOnEdge(L,e,s0,s1,o0,o1,y0,y1,tint=0xffffff){
 const A0=atEdge(e,s0/e.L,o0),A1=atEdge(e,s1/e.L,o0),B0=atEdge(e,s0/e.L,o1),B1=atEdge(e,s1/e.L,o1)
 vquad(L,B0,B1,y0,y1,tint);vquad(L,A1,A0,y0,y1,tint)
 vquad(L,B0,A0,y0,y1,tint);vquad(L,A1,B1,y0,y1,tint)
 L.b.quad(L.P(A0,y1,tint),L.P(A1,y1,tint),L.P(B1,y1,tint),L.P(B0,y1,tint))
 L.b.quad(L.P(A0,y0,tint),L.P(B0,y0,tint),L.P(B1,y0,tint),L.P(A1,y0,tint))
}
function drawWindow(L,e,s,yc,w,h,colors,ground=false,grille=false){
 const t0=(s-w/2)/e.L,t1=(s+w/2)/e.L
 panel(L,e,yc-h/2-.11,yc+h/2+.11,t0-.07/e.L,t1+.07/e.L,.040,colors.trim)
 panel(L,e,yc-h/2,yc+h/2,t0,t1,.058,colors.glass)
 panel(L,e,yc-h/2,yc+h/2,(s-.028)/e.L,(s+.028)/e.L,.072,colors.trim)
 panel(L,e,yc-.030,yc+.030,t0,t1,.072,colors.trim)
 panel(L,e,yc-h/2-.17,yc-h/2-.06,t0-.08/e.L,t1+.08/e.L,.085,colors.trim)
 if(colors.shutter&&w>0){
  const sw=w*.38
  panel(L,e,yc-h/2,yc+h/2,(s-w/2-sw)/e.L,(s-w/2)/e.L,.069,colors.shutter)
  panel(L,e,yc-h/2,yc+h/2,(s+w/2)/e.L,(s+w/2+sw)/e.L,.069,colors.shutter)
 }
 if(grille){
  const bars=max(3,round(w/.22))
  for(let k=0;k<bars;k++){
   const s2=s-w/2+(k+.5)*w/bars
   panel(L,e,yc-h/2,yc+h/2,(s2-.016)/e.L,(s2+.016)/e.L,.081,colors.iron)
  }
  for(const dy of [-h*.28,h*.28])panel(L,e,yc+dy-.016,yc+dy+.016,t0,t1,.081,colors.iron)
 }
}
function drawDoor(flat,stone,e,base,door,palette){
 const t=door.t??.5,w=door.w??2.1,h=door.h??2.6,c=e.L*t
 const t0=(c-w/2)/e.L,t1=(c+w/2)/e.L
 if(door.stoneFrame){
  addBoxOnEdge(stone,e,c-w/2-.42,c-w/2,.02,.30,base-.08,base+h+.28,0xe0cfaf)
  addBoxOnEdge(stone,e,c+w/2,c+w/2+.42,.02,.30,base-.08,base+h+.28,0xe0cfaf)
  addBoxOnEdge(stone,e,c-w/2-.55,c+w/2+.55,.02,.36,base+h,base+h+.36,0xe0cfaf)
 }else panel(flat,e,base,base+h+.16,t0-.05,t1+.05,.040,palette.trim)
 panel(flat,e,base+.02,base+h,t0,t1,.055,palette.door)
 for(let r=0;r<2;r++)for(let col=0;col<2;col++){
  const y0=base+.18+(h-.35)*r/2,y1=base+.18+(h-.35)*(r+.62)/2
  const u0=t0+(t1-t0)*(.12+.38*col),u1=t0+(t1-t0)*(.44+.38*col)
  panel(flat,e,y0,y1,u0,u1,.075,palette.doorPanel||0x5a3524)
 }
 panel(flat,e,base+.05,base+h,(c-.025)/e.L,(c+.025)/e.L,.085,0x24140e)
 panel(flat,e,base+h*.48,base+h*.54,(c+.14)/e.L,(c+.18)/e.L,.095,0xd8b45c)
 if(!door.stoneFrame)panel(flat,e,base-.10,base+.02,t0-.12/e.L,t1+.12/e.L,.11,0xd9d4ca)
}

function buildBlock({ring,height,layers,floors,floorH=3.3,topExtra=.35,palette,doors={},winW=.95,winH=1.3,grille=true}){
 const {plaster,flat,roof,stone}=layers
 const {min:mn,max:mx}=groundRange(ring,height)
 const base=mx+.05,bottom=mn-.8,top=base+floors*floorH+topExtra
 const edges=edgeData(ring)
 for(const e of edges){
  const pTop=base+.62
  vquad(plaster,e.A,e.B,bottom,pTop,palette.plinth)
  vquad(plaster,e.A,e.B,pTop,top,palette.wall)
  // Alero de teja.
  const o=.34,ao=[e.A[0]+e.nx*o,e.A[1]+e.nz*o],bo=[e.B[0]+e.nx*o,e.B[1]+e.nz*o]
  roof.b.quad(roof.Pplanar(ao,top+.20,0xe8dbca),roof.Pplanar(bo,top+.20,0xe8dbca),roof.Pplanar(bo,top+.05),roof.Pplanar(ao,top+.05))
  // Imposta entre plantas.
  if(floors>1&&e.L>2.5)for(let l=1;l<floors;l++){
   const yb=base+l*floorH
   panel(flat,e,yb-.065,yb+.065,0,1,.035,palette.trim)
  }
  if(e.L>=2.7){
   const n=max(1,floor(e.L/3.15)),door=doors[e.i]
   for(let l=0;l<floors;l++){
    const yc=base+1.65+l*floorH
    if(yc+winH/2>top-.5)continue
    for(let j=0;j<n;j++){
     const s=e.L*((j+.5)/n)
     if(door&&l===0&&abs(s-e.L*(door.t??.5))<door.w/2+1.05)continue
     drawWindow(flat,e,s,yc,winW,winH,{
      trim:palette.trim,glass:palette.glass,shutter:palette.shutter,iron:palette.iron
     },l===0,grille&&l===0)
    }
   }
  }
  const door=doors[e.i]
  if(door)drawDoor(flat,stone,e,base,door,palette)
 }
 const outer=ring.map(([x,z])=>new T.Vector2(x,z))
 const faces=T.ShapeUtils.triangulateShape(outer,[])
 const Y=top+.17
 for(const f of faces)
  roof.b.tri(roof.Pplanar(ring[f[0]],Y,0xffffff,2.4),roof.Pplanar(ring[f[1]],Y,0xffffff,2.4),roof.Pplanar(ring[f[2]],Y,0xffffff,2.4))
 return {base,top,bottom,edges,min:mn,max:mx}
}

// Iglesia de San Juan de Dios: nave única encalada, portada adintelada con
// columnas toscanas, hornacina con cruz bicolor y tres estrellas, ventanas del
// coro y torre cuadrada de ladrillo con azulejos, tambor y chapitel vidriado.
function buildChurch({height,layers}){
 const {plaster,flat,roof,stone,brick,azulejo}=layers
 const eaveNave=8.2,ridgeNave=11.5,towerTop=22.5
 const ring=SJD_IGLESIA
 const {min:mn,max:mx}=groundRange(ring,height)
 const base=mx+.05,bottom=mn-.8,eave=base+eaveNave,ridge=base+ridgeNave
 // Plano local de fachada: P0 extremo izquierdo, P1 derecho, f exterior.
 const P0=ring[4],P1=ring[5]
 const dx=P1[0]-P0[0],dz=P1[1]-P0[1],L=hypot(dx,dz)
 const ux=dx/L,uz=dz/L,nx=-uz,nz=ux
 const cp=(u,f)=>[P0[0]+ux*u+nx*f,P0[1]+uz*u+nz*f]
 const facadeBox=(Lr,u0,u1,f0,f1,y0,y1,tint)=>{
  const A0=cp(u0,f0),A1=cp(u1,f0),B0=cp(u0,f1),B1=cp(u1,f1)
  vquad(Lr,B0,B1,y0,y1,tint);vquad(Lr,A1,A0,y0,y1,tint)
  vquad(Lr,B0,A0,y0,y1,tint);vquad(Lr,A1,B1,y0,y1,tint)
  Lr.b.quad(Lr.P(A0,y1,tint),Lr.P(A1,y1,tint),Lr.P(B1,y1,tint),Lr.P(B0,y1,tint))
  Lr.b.quad(Lr.P(A0,y0,tint),Lr.P(B0,y0,tint),Lr.P(B1,y0,tint),Lr.P(A1,y0,tint))
 }
 const facadePanel=(Lr,u0,u1,y0,y1,f,tint)=>{
  const q0=cp(u0,f),q1=cp(u1,f)
  Lr.b.quad(Lr.P(q0,y0,tint),Lr.P(q1,y0,tint),Lr.P(q1,y1,tint),Lr.P(q0,y1,tint))
 }
 const facadeArch=(Lr,uC,f,halfW,yBot,ySpring,tint,seg=10)=>{
  const q0=cp(uC-halfW,f),q1=cp(uC+halfW,f)
  Lr.b.quad(Lr.P(q0,yBot,tint),Lr.P(q1,yBot,tint),Lr.P(q1,ySpring,tint),Lr.P(q0,ySpring,tint))
  let prev=[uC+halfW,ySpring]
  for(let i=1;i<=seg;i++){
   const a=PI*i/seg,cur=[uC+halfW*cos(a),ySpring+halfW*sin(a)]
   const pa=cp(prev[0],f),pb=cp(cur[0],f)
   Lr.b.tri(Lr.P(cp(uC,f),ySpring,tint),Lr.P(pa,prev[1],tint),Lr.P(pb,cur[1],tint))
   prev=cur
  }
 }
 const facadeColumn=(Lr,uC,f,y0,y1,r,tint,seg=12)=>{
  for(let i=0;i<seg;i++){
   const a0=i*TAU/seg,a1=(i+1)*TAU/seg
   const p0=cp(uC+r*cos(a0),f+r*sin(a0)),p1=cp(uC+r*cos(a1),f+r*sin(a1)),p2=cp(uC+r*cos(a1),f+r*sin(a1)),p3=cp(uC+r*cos(a0),f+r*sin(a0))
   Lr.b.quad(Lr.P(p0,y0,tint),Lr.P(p1,y0,tint),Lr.P(p2,y1,tint),Lr.P(p3,y1,tint))
  }
 }
 // Muros de la nave y cuerpo bajo de la torre según la huella OSM.
 const edges=edgeData(ring)
 for(const e of edges){
  const isFacade=e.i===4
  vquad(plaster,e.A,e.B,bottom,base+.75,0xe1d7c5)
  vquad(plaster,e.A,e.B,base+.75,isFacade?eave:base+8.0,0xfffaf0)
 }
 // Ventanas altas y contrafuertes en los laterales.
 for(const idx of [1,7]){
  const e=edges[idx],n=e.L>12?3:2
  for(let j=0;j<n;j++){
   const s=e.L*((j+.5)/n)
   drawWindow(flat,e,s,base+5.25,.76,1.62,{trim:0xe9dcc4,glass:0x263545,shutter:null,iron:0x22262a},false,false)
  }
 }
 {
  const e=edges[1]
  for(const t of [.22,.46,.7,.88]){
   const s=e.L*t
   addBoxOnEdge(stone,e,s-.27,s+.27,-.12,.42,base-.4,base+7.15,0xd9c4a2)
  }
 }
 // Gablete y cubierta de teja a dos aguas.
 const uNave=10.8,uRidge=uNave/2
 const gFront=cp(0,0),gLeft=cp(uNave,0),gTop=cp(uRidge,0)
 plaster.b.tri(plaster.P(gFront,eave,0xfffaf0),plaster.P(gLeft,eave,0xfffaf0),plaster.P(gTop,ridge,0xfffaf0))
 const roofP=(p,y)=>roof.Pplanar(p,y,0xffffff,2.2)
 const fl=cp(-.26,.36),fr=cp(uNave+.26,.36),bl=cp(-.26,-24.2),br=cp(uNave+.26,-24.2),rf=cp(uRidge,.36),rb=cp(uRidge,-24.2)
 roof.b.quad(roofP(fl,eave-.12),roofP(rf,ridge+.06),roofP(rb,ridge+.06),roofP(bl,eave-.12))
 roof.b.quad(roofP(rf,ridge+.06),roofP(fr,eave-.12),roofP(br,eave-.12),roofP(rb,ridge+.06))
 // Teja de cumbrera.
 facadeBox(roof,uRidge-.13,uRidge+.13,-24.2,.36,ridge+.02,ridge+.22,0xcf9a7a)
 // Cornisa y cruz de piedra en el vértice.
 facadeBox(stone,-.05,uNave+.05,-.02,.20,eave-.16,eave+.05,0xeadbc3)
 facadeBox(stone,uRidge-.07,uRidge+.07,-.05,.08,ridge-.08,ridge+.95,0xe9dcc4)
 facadeBox(stone,uRidge-.27,uRidge+.27,-.05,.08,ridge+.42,ridge+.56,0xe9dcc4)
 // Portada: centro de la nave.
 const uC=5.4
 // Escalinata de piedra.
 for(const [i,w,fDeep,top] of [[0,4.4,1.0,base+.04],[1,4.9,1.42,base-.11],[2,5.4,1.84,base-.26]])
  facadeBox(stone,uC-w/2,uC+w/2,.05,fDeep,base-.85,top,0xdcc9a9)
 const doorTop=base+3.12
 // Puerta y jambas con relieves geométricos.
 facadePanel(flat,uC-1.0,uC+1.0,base+.05,doorTop,.045,0x4a2d1e)
 for(let r=0;r<3;r++)for(let col=0;col<2;col++){
  const y0=base+.18+(doorTop-base-.36)*r/3,y1=base+.18+(doorTop-base-.36)*(r+.72)/3
  const u0=uC-1.0+(.12+.40*col)*2.0,u1=uC-1.0+(.48+.40*col)*2.0
  facadePanel(flat,u0,u1,y0,y1,.064,0x5e3a27)
 }
 facadePanel(flat,uC-.028,uC+.028,base+.06,doorTop,.075,0x24140e)
 facadePanel(flat,uC+.13,uC+.21,base+1.35,base+1.5,.08,0xcaa557)
 for(const s of [-1,1]){
  facadeBox(stone,uC+s*1.0-0,uC+s*1.44,.02,.23,base-.02,doorTop+.42,0xe2d0b0)
  for(let j=0;j<4;j++){
   const y=base+.45+j*.68
   facadePanel(stone,uC+s*1.06-(s<0?.28:0),uC+s*1.06+(s>0?.28:0),y,y+.30,.245,j%2?0xcdb48e:0xe9d8ba)
  }
 }
 facadeBox(stone,uC-1.46,uC+1.46,.02,.28,doorTop,doorTop+.46,0xe2d0b0)
 for(let j=0;j<7;j++){
  const u0=uC-1.22+j*.35
  facadePanel(stone,u0,u0+.26,doorTop+.08,doorTop+.37,.295,j%2?0xcdb48e:0xe9d8ba)
 }
 // Columnas toscanas adosadas.
 for(const s of [-1,1]){
  const u=uC+s*1.82
  facadeBox(stone,u-.31,u+.31,.0,.46,base+.02,base+.60,0xdfcdae)
  facadeColumn(stone,u,.22,base+.60,base+3.48,.195,0xe6d6b9)
  facadeBox(stone,u-.245,u+.245,.0,.405,base+.54,base+.68,0xeadcc2)
  facadeBox(stone,u-.27,u+.27,.0,.43,base+3.44,base+3.60,0xeadcc2)
  facadeBox(stone,u-.31,u+.31,.0,.46,base+3.60,base+3.76,0xe0cfaf)
 }
 // Entablamento y cornisa.
 facadeBox(stone,uC-2.28,uC+2.28,-.02,.43,base+3.76,base+4.02,0xe2d2b4)
 facadeBox(stone,uC-2.18,uC+2.18,-.02,.38,base+4.02,base+4.26,0xd9c7a7)
 facadeBox(stone,uC-2.45,uC+2.45,-.02,.62,base+4.26,base+4.44,0xebddc4)
 // Hornacina con cruz bicolor y tres estrellas.
 const nC=uC
 const yN0=base+5.55
 facadeArch(stone,nC,.055,.60,yN0-.14,base+6.36,0xe0cfaf,10)
 facadeArch(flat,nC,.085,.44,yN0,base+6.33,0x2b547f,10)
 facadeBox(stone,nC-.30,nC+.30,.08,.26,yN0,yN0+.24,0xe6d6b9)
 // Cruz bicolor sobre podio.
 facadePanel(flat,nC-.055,nC+.055,yN0+.24,base+6.18,.20,0xfff3d4)
 facadePanel(flat,nC-.18,nC+.18,yN0+.65,yN0+.75,.21,0xb53a2c)
 facadePanel(flat,nC-.045,nC+.045,base+6.18,base+6.34,.20,0xb53a2c)
 // Tres estrellas doradas en el cielo de la hornacina.
 const star=(u,y,r)=>{const pts=[];for(let k=0;k<10;k++){const a=-PI/2+k*PI/5,rr=k%2?r*.44:r;pts.push([u+rr*cos(a),y+rr*sin(a)])}
  for(let k=1;k<9;k++){const p0=cp(pts[0][0],.205),p1=cp(pts[k][0],.205),p2=cp(pts[k+1][0],.205);flat.b.tri(flat.P(p0,pts[0][1],0xf4c65a),flat.P(p1,pts[k][1],0xf4c65a),flat.P(p2,pts[k+1][1],0xf4c65a))}}
 star(nC-.23,base+6.38,.075);star(nC+.23,base+6.38,.075);star(nC,base+6.60,.07)
 // Ventanas del coro flanqueando la hornacina.
 for(const u of [2.15,8.65]){
  facadePanel(stone,u-.64,u+.64,base+5.52,base+6.98,.05,0xe6d6b9)
  facadePanel(flat,u-.48,u+.48,base+5.68,base+6.82,.07,0x33404a)
  facadePanel(flat,u-.03,u+.03,base+5.68,base+6.82,.083,0xe6d6b9)
  facadePanel(flat,u-.48,u+.48,base+6.22,base+6.28,.083,0xe6d6b9)
  facadePanel(stone,u-.72,u+.72,base+5.38,base+5.52,.10,0xeadcc2)
 }
 // Dos azulejos a los lados de la hornacina.
 for(const u of [3.45,7.35]){
  facadePanel(stone,u-.36,u+.36,base+5.65,base+6.62,.055,0xe2d1b2)
  facadePanel(azulejo,u-.27,u+.27,base+5.74,base+6.53,.075,0xffffff)
 }
 // Torre a la derecha de la fachada: fuste de ladrillo, campanario de
 // azulejos, tambor y chapitel de cerámica vidriada.
 const tU0=10.12,tU1=13.54,tF0=.06,tF1=-3.55,tUC=(tU0+tU1)/2,tFC=(tF0+tF1)/2
 facadeBox(brick,tU0,tU1,tF1,tF0,bottom,base+13.35,0xf3e3d5)
 // Sillares de esquina.
 for(const u of [tU0+.14,tU1-.14])facadeBox(stone,u-.14,u+.14,tF1,tF0+.04,base+.2,base+13.2,0xe6d7c0)
 // Saeteras y paneles de azulejo en el fuste.
 facadePanel(flat,tUC-.16,tUC+.16,base+5.2,base+6.7,tF0+.065,0x2c3034)
 facadePanel(flat,tUC-.13,tUC+.13,base+9.2,base+10.5,tF0+.065,0x2c3034)
 for(const [f,flip] of [[tF0+.05,1],[tF1-.05,-1]]){
  const Lw=1.25,uc=tUC
  const p0=cp(uc-Lw/2,f),p1=cp(uc+Lw/2,f)
  const q0=cp(flip>0?uc-.42:uc+.42,f+(flip>0?.03:-.03))
  // marco y panel de azulejo en las caras frontal y trasera
  facadeBox(stone,uc-.78,uc+.78,f+(flip>0?.03:-.15),f+(flip>0?.15:-.03),base+7.7,base+9.0,0xe4d4b8)
  facadePanel(azulejo,uc-.64,uc+.64,base+7.84,base+8.86,f+(flip>0?.16:-.16),0xffffff)
 }
 // Campanario (azulejos con arcos y campanas).
 const belfryBottom=base+13.35,belfryTop=base+17.05
 facadeBox(azulejo,tU0-.06,tU1+.06,tF1-.06,tF0+.06,belfryBottom,belfryTop,0xffffff)
 for(const [f,side] of [[tF0+.11,1],[tF1-.11,-1]]){
  facadeBox(stone,tU0+.02,tU0+.28,f-(side>0?.04:-.10),f+(side>0?.10:-.04),belfryBottom,belfryTop,0xe6d6b9)
  facadeBox(stone,tU1-.28,tU1-.02,f-(side>0?.04:-.10),f+(side>0?.10:-.04),belfryBottom,belfryTop,0xe6d6b9)
 }
 const belfryArch=(map2,center,halfW,yBot,ySpring,color,seg=10)=>{
  const p0=map2(center-halfW,yBot),p1=map2(center+halfW,yBot)
  flat.b.quad(flat.P(p0,yBot,color),flat.P(p1,yBot,color),flat.P(map2(center+halfW,ySpring),ySpring,color),flat.P(map2(center-halfW,ySpring),ySpring,color))
  for(let i=0;i<seg;i++){
   const a0=PI*i/seg,a1=PI*(i+1)/seg
   const x0=center+halfW*cos(a0),x1=center+halfW*cos(a1),y0=ySpring+halfW*sin(a0),y1=ySpring+halfW*sin(a1)
   flat.b.tri(flat.P(map2(center,ySpring),ySpring,color),flat.P(map2(x0,y0),y0,color),flat.P(map2(x1,y1),y1,color))
  }
 }
 const bellAt=(map2,center,y,scale=1)=>{
  const P=(u,v,c)=>flat.P(map2(center+u*scale,y+v*scale),y+v*scale,c)
  flat.b.quad(P(-.24,-.12,0xb98633),P(.24,-.12,0xb98633),P(.15,.28,0xc9973d),P(-.15,.28,0xc9973d))
  flat.b.tri(P(-.15,.28,0xc9973d),P(.15,.28,0xc9973d),P(0,.42,0xd6a64a))
  flat.b.quad(P(-.05,-.28,0x7a5b25),P(.05,-.28,0x7a5b25),P(.05,-.12,0x7a5b25),P(-.05,-.12,0x7a5b25))
 }
 for(const side of [1,-1]){
  const f=side>0?tF0+.08:tF1-.08
  belfryArch((u,y)=>cp(u,f),tUC,1.05,base+13.75,base+14.9,0x1f2528)
  bellAt((u,y)=>cp(u,f),tUC,base+14.35,1)
 }
 for(const side of [-1,1]){
  const u=side<0?tU0-.02:tU1+.02
  belfryArch((v,y)=>cp(u,v),tFC,1.05,base+13.75,base+14.9,0x1f2528)
  bellAt((v,y)=>cp(u,v),tFC,base+14.35,1)
 }
 // Cornisa, tambor ortogonal y chapitel.
 facadeBox(stone,tU0-.34,tU1+.34,tF1-.34,tF0+.34,belfryTop,belfryTop+.42,0xeadcc3)
 const drumHalf=1.42
 facadeBox(stone,tUC-drumHalf- .14,tUC+drumHalf+.14,tFC-drumHalf-.14,tFC+drumHalf+.14,belfryTop+.42,belfryTop+.60,0xeadcc3)
 facadeBox(azulejo,tUC-drumHalf,tUC+drumHalf,tFC-drumHalf,tFC+drumHalf,belfryTop+.60,belfryTop+1.65,0xffffff)
 for(const side of [1,-1]){
  const f=tFC+side*(drumHalf+.03)
  for(const du of [-.62,.62]){
   const u=tUC+du
   flat.b.quad(flat.P(cp(u-.20,f),belfryTop+.82,0x27303a),flat.P(cp(u+.20,f),belfryTop+.82,0x27303a),flat.P(cp(u+.20,f),belfryTop+1.42,0x27303a),flat.P(cp(u-.20,f),belfryTop+1.42,0x27303a))
  }
 }
 for(const side of [-1,1]){
  const u=tUC+side*(drumHalf+.03)
  for(const df of [-.62,.62]){
   const f=tFC+df
   flat.b.quad(flat.P(cp(u,f-.20),belfryTop+.82,0x27303a),flat.P(cp(u,f+.20),belfryTop+.82,0x27303a),flat.P(cp(u,f+.20),belfryTop+1.42,0x27303a),flat.P(cp(u,f-.20),belfryTop+1.42,0x27303a))
  }
 }
 facadeBox(stone,tUC-drumHalf-.22,tUC+drumHalf+.22,tFC-drumHalf-.22,tFC+drumHalf+.22,belfryTop+1.65,belfryTop+1.86,0xeadcc3)
 const spireBase=belfryTop+1.86,spireApex=base+22.65,halfS=1.55
 const sq=[[tUC-halfS,tFC-halfS],[tUC+halfS,tFC-halfS],[tUC+halfS,tFC+halfS],[tUC-halfS,tFC+halfS]]
 for(let i=0;i<4;i++){
  const a=sq[i],b=sq[(i+1)%4],pa=cp(a[0],a[1]),pb=cp(b[0],b[1]),ap=cp(tUC,tFC)
  azulejo.b.tri(azulejo.Pplanar(pa,spireBase,0xffffff,1.3),azulejo.Pplanar(pb,spireBase,0xffffff,1.3),azulejo.Pplanar(ap,spireApex,0xffffff,1.3))
 }
 // Veleta con cruz de hierro.
 const topY=spireApex
 facadeBox(flat,tUC-.045,tUC+.045,tFC-.045,tFC+.045,topY,topY+.92,0x3a342d)
 facadeBox(flat,tUC-.30,tUC+.30,tFC-.04,tFC+.04,topY+.55,topY+.65,0x3a342d)
 // Remate de la portada y del colegio se añaden desde buildInstituto.
 return {base,eave,ridge,towerTop:base+towerTop,edges}
}

function signTexture(){
 const c=document.createElement('canvas');c.width=512;c.height=96
 const g=c.getContext('2d')
 g.fillStyle='#f3ecdc';g.fillRect(0,0,512,96)
 g.strokeStyle='#2d5685';g.lineWidth=7;g.strokeRect(3.5,3.5,505,89)
 g.fillStyle='#254c78';g.textAlign='center';g.textBaseline='middle'
 g.font='bold 42px Georgia,serif';g.fillText('IES SAN JUAN DE DIOS',256,39)
 g.fillStyle='#8a5a2b';g.font='bold 15px Georgia,serif';g.fillText('ANTIGUO CONVENTO-HOSPITAL',256,74)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 return tex
}

function buildInstitute({height,layers,scene,meshes}){
 const {plaster,flat,roof,stone}=layers
 const palette={
  wall:0xfffbf2,plinth:0xd9cfc0,trim:0xf2ebdf,glass:0x2d3c49,
  shutter:0x71806a,iron:0x222528,door:0x4b2e1e,doorPanel:0x5c3a27
 }
 const info=buildBlock({
  ring:SJD_INSTITUTO,height,layers,floors:2,floorH:3.35,topExtra:.45,
  palette,doors:{12:{t:.5,w:2.15,h:2.65,stoneFrame:true}},
  winW:1.0,winH:1.34,grille:true
 })
 // Rótulo del instituto sobre la puerta principal (arista 12).
 const e=info.edges[12],s=e.L*.5
 const pos=atEdge(e,.5,.33)
 const tex=signTexture()
 const sign=new T.Mesh(new T.PlaneGeometry(3.8,.72),new T.MeshBasicMaterial({map:tex}))
 sign.name='San Juan de Dios · rótulo del instituto'
 sign.position.set(pos[0],info.base+3.82,pos[1])
 sign.rotation.y=atan2(e.nx,e.nz)
 scene.add(sign);meshes.push(sign)
 return info
}

export function buildSanJuanDios({scene,paintTex,height,spacing}){
 const tex=makeTextures(paintTex)
 const white=paintTex(16,c=>{c.fillStyle='#ffffff';c.fillRect(0,0,16,16)},1)
 const layers={
  plaster:layer('San Juan de Dios · muros encalados',tex.plaster),
  flat:layer('San Juan de Dios · huecos y carpintería',white),
  stone:layer('San Juan de Dios · portada y sillares',tex.stone),
  roof:layer('San Juan de Dios · cubiertas de teja',tex.roof),
  brick:layer('San Juan de Dios · torre de ladrillo',tex.brick),
  azulejo:layer('San Juan de Dios · azulejos',tex.azulejo)
 }
 const meshes=[]
 // Pabellón moderno del oeste (tres plantas).
 buildBlock({
  ring:SJD_PABELLON,height,layers,floors:3,floorH:3.15,topExtra:.4,
  palette:{
   wall:0xfaf3e7,plinth:0xcfc5b4,trim:0xf4eee4,glass:0x314859,
   shutter:null,iron:0x24282a,door:0x3f2a20,doorPanel:0x513528
  },
  doors:{6:{t:.5,w:2.0,h:2.55,stoneFrame:false}},
  winW:1.42,winH:1.48,grille:false
 })
 // Anexos pequeños del norte y del patio.
 buildBlock({
  ring:SJD_ANEXO_NORTE,height,layers,floors:1,floorH:3.3,topExtra:.35,
  palette:{
   wall:0xfff9ef,plinth:0xd8cebe,trim:0xf0e8da,glass:0x2f3b46,
   shutter:0x7a6a57,iron:0x232526,door:0x4b2f21,doorPanel:0x5b3825
  },
  doors:{0:{t:.5,w:1.9,h:2.4,stoneFrame:false}},winW:.92,winH:1.25,grille:true
 })
 buildBlock({
  ring:SJD_ANEXO_PATIO,height,layers,floors:1,floorH:3.45,topExtra:.35,
  palette:{
   wall:0xfffaf0,plinth:0xd6ccbc,trim:0xf1e9dc,glass:0x2e3b46,
   shutter:0x776856,iron:0x232526,door:0x4a2f21,doorPanel:0x5a3826
  },
  doors:{1:{t:.5,w:1.9,h:2.4,stoneFrame:false}},winW:.92,winH:1.3,grille:true
 })
 buildInstitute({height,layers,scene,meshes})
 buildChurch({height,layers})
 // Pavimento de la plaza, del atrio y del apeadero del instituto.
 const plaza=tiledSurface({scene,height,spacing},[SJD_PLAZA],tex.paving,.055,[-286,-911],[1,0])
 plaza.name='San Juan de Dios · plaza';plaza.receiveShadow=true;meshes.push(plaza)
 for(const L of Object.values(layers)){
  const m=L.finish(scene)
  if(m)meshes.unshift(m)
 }
 return {meshes:meshes.filter(Boolean)}
}
