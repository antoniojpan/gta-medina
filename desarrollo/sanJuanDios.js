// Paquete visual diferido de los exteriores del conjunto de San Juan de Dios:
// el antiguo convento-hospital (hoy IES San Juan de Dios), sus anexos y la
// iglesia de una nave con su torre de ladrillo y azulejos. Las huellas son
// las de OpenStreetMap; la plaza y los collados siguen en sjdDatos.js y
// colisionSanJuanDios.js. Aproximación visual, sin interiores.
import * as T from 'three'
import {tiledSurface} from './sanjuan.js'
import {batch,local} from './fabricaCastillo.js'
import {SJD_IGLESIA,SJD_INSTITUTO,SJD_PABELLON,SJD_ANEXO_NORTE,SJD_PLAZA,SJD_CURB,SJD_TREES,SJD_LAMP,SJD_BENCH} from './sjdDatos.js'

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
  c.fillStyle='#c7ac8e';c.fillRect(0,0,256,256)
  const rows=8,h=256/rows
  for(let row=0;row<rows;row++){
   const y=row*h,shift=row%2?.5:0
   for(let j=-1;j<8;j++){
    const x=(j+shift)*256/7
    c.fillStyle='hsl('+(24+10*r())+' '+(22+10*r())+'% '+(50+r()*14)+'%)'
    c.fillRect(x+1.2,y+1.2,256/7-2.4,h-2.4)
    if(r()<.3){c.fillStyle='#644c3a35';c.fillRect(x+4,y+4,256/7*.5,h*.28)}
   }
  }
  for(let i=0;i<3000;i++){c.fillStyle=r()<.5?'#4a342838':'#fff0d940';c.fillRect(r()*256,r()*256,1.5,1.5)}
 },1)
 const ceramica=paintTex(256,c=>{
  const r=rng(3412)
  c.fillStyle='#d8c49c';c.fillRect(0,0,256,256)
  const n=8,s=256/n
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const x=i*s,y=j*s
   c.fillStyle=(i+j)%2?'#c9af7d':'#e5d7b5';c.fillRect(x+1,y+1,s-2,s-2)
   c.fillStyle=(i+j)%2?'#9c7b4f':'#f2e7cb'
   c.beginPath();c.moveTo(x+s/2,y+s*.18);c.lineTo(x+s*.82,y+s/2);c.lineTo(x+s/2,y+s*.82);c.lineTo(x+s*.18,y+s/2);c.closePath();c.fill()
   c.strokeStyle='#8d6d4938';c.lineWidth=1;c.strokeRect(x+2,y+2,s-4,s-4)
  }
  for(let i=0;i<1400;i++){c.fillStyle=r()<.5?'#7a5a3828':'#fff4d445';c.fillRect(r()*256,r()*256,1.4,1.4)}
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
 return {plaster,stone,roof,brick,azulejo,ceramica,paving}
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

// Iglesia de San Juan de Dios: nave única encalada con cubierta a cuatro
// aguas, portada adintelada con columnas toscanas, hornacina con cruz bicolor
// y tres estrellas, ventanas del coro y torre encalada con sillares, campanario
// de ladrillo y azulejos y chapitel de cerámica vidriada.
function buildChurch({height,layers}){
 const {plaster,flat,roof,stone,brick,azulejo,ceramica}=layers
 const ring=SJD_IGLESIA
 const {min:mn,max:mx}=groundRange(ring,height)
 const base=mx+.05,bottom=mn-.8,eave=base+7.4,ridge=base+9.9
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
 const sidePanel=(Lr,u,f0,f1,y0,y1,tint)=>{
  const q0=cp(u,f0),q1=cp(u,f1)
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
   const p0=cp(uC+r*cos(a0),f+r*sin(a0)),p1=cp(uC+r*cos(a1),f+r*sin(a1))
   Lr.b.quad(Lr.P(p0,y0,tint),Lr.P(p1,y0,tint),Lr.P(p1,y1,tint),Lr.P(p0,y1,tint))
  }
 }
 // Muros de la nave y cuerpo bajo de la torre según la huella OSM.
 const edges=edgeData(ring)
 for(const e of edges){
  vquad(plaster,e.A,e.B,bottom,base+.75,0xe1d7c5)
  vquad(plaster,e.A,e.B,base+.75,eave,0xfffaf2)
 }
 // Ventanas altas y contrafuertes en los laterales.
 for(const idx of [1,7]){
  const e=edges[idx],n=e.L>12?3:2
  for(let j=0;j<n;j++){
   const s=e.L*((j+.5)/n)
   drawWindow(flat,e,s,base+4.6,.7,1.35,{trim:0xe6d6b8,glass:0x263545,shutter:null,iron:0x22262a},false,false)
  }
 }
 {
  const e=edges[1]
  for(const t of [.22,.46,.7,.88]){
   const s=e.L*t
   addBoxOnEdge(stone,e,s-.25,s+.25,-.10,.38,base-.4,base+6.55,0xd8bf94)
  }
 }
 // Cubierta de teja a cuatro aguas: sin gablete en la fachada, como en la
 // plaza real; la torre ocupa el ángulo derecho.
 const uRoofR=10.12,uRoofL=-.22,uRidge=(uRoofL+uRoofR)/2
 const roofP=(p,y)=>roof.Pplanar(p,y,0xffffff,2.2)
 const evY=eave-.10,rvY=ridge
 const FL=cp(uRoofL,.28),FR=cp(uRoofR,.28),BL=cp(uRoofL,-24.2),BR=cp(uRoofR,-24.2)
 const R1=cp(uRidge,-3.25),R2=cp(uRidge,-20.95)
 roof.b.tri(roofP(FL,evY),roofP(FR,evY),roofP(R1,rvY))
 roof.b.tri(roofP(BL,evY),roofP(R2,rvY),roofP(BR,evY))
 roof.b.quad(roofP(FL,evY),roofP(R1,rvY),roofP(R2,rvY),roofP(BL,evY))
 roof.b.quad(roofP(FR,evY),roofP(BR,evY),roofP(R2,rvY),roofP(R1,rvY))
 facadeBox(roof,uRidge-.13,uRidge+.13,-20.95,-3.25,ridge+.02,ridge+.20,0xcc9a7c)
 facadeBox(stone,-.06,uRoofR+.04,.02,.22,eave-.16,eave+.05,0xeadbc3)
 // Portada: centro de la nave, con piedra ocre como en la fotografía.
 const uC=5.4
 for(const [w,fDeep,top] of [[4.3,1.0,base+.04],[4.8,1.42,base-.11],[5.3,1.84,base-.26]])
  facadeBox(stone,uC-w/2,uC+w/2,.05,fDeep,base-.85,top,0xd8b27a)
 const doorTop=base+3.05
 facadePanel(flat,uC-.95,uC+.95,base+.05,doorTop,.045,0x8f5c30)
 for(let r=0;r<3;r++)for(let col=0;col<2;col++){
  const y0=base+.18+(doorTop-base-.36)*r/3,y1=base+.18+(doorTop-base-.36)*(r+.72)/3
  const u0=uC-.95+(.12+.40*col)*1.9,u1=uC-.95+(.48+.40*col)*1.9
  facadePanel(flat,u0,u1,y0,y1,.064,0xa26d3c)
 }
 facadePanel(flat,uC-.028,uC+.028,base+.06,doorTop,.075,0x4a2c17)
 facadePanel(flat,uC+.12,uC+.20,base+1.32,base+1.47,.08,0xd8b159)
 for(const s of [-1,1]){
  facadeBox(stone,uC+s*.95,uC+s*1.38,.02,.23,base-.02,doorTop+.4,0xdba85f)
  for(let j=0;j<4;j++){
   const y=base+.42+j*.65
   facadePanel(stone,uC+s*1.0-(s<0?.26:0),uC+s*1.0+(s>0?.26:0),y,y+.28,.245,j%2?0xc08b4a:0xead0a1)
  }
 }
 facadeBox(stone,uC-1.40,uC+1.40,.02,.28,doorTop,doorTop+.44,0xdba85f)
 for(let j=0;j<7;j++){
  const u0=uC-1.16+j*.34
  facadePanel(stone,u0,u0+.24,doorTop+.07,doorTop+.35,.295,j%2?0xc08b4a:0xead0a1)
 }
 // Columnas toscanas adosadas.
 for(const s of [-1,1]){
  const u=uC+s*1.75
  facadeBox(stone,u-.29,u+.29,0,.44,base+.02,base+.58,0xd9b176)
  facadeColumn(stone,u,.21,base+.58,base+3.40,.185,0xdfb77c)
  facadeBox(stone,u-.235,u+.235,0,.39,base+.52,base+.66,0xe6c592)
  facadeBox(stone,u-.26,u+.26,0,.42,base+3.36,base+3.52,0xe6c592)
  facadeBox(stone,u-.30,u+.30,0,.45,base+3.52,base+3.68,0xdab27a)
 }
 // Entablamento y cornisa.
 facadeBox(stone,uC-2.20,uC+2.20,-.02,.43,base+3.68,base+3.92,0xd9ac6c)
 facadeBox(stone,uC-2.10,uC+2.10,-.02,.38,base+3.92,base+4.14,0xcf9f5c)
 facadeBox(stone,uC-2.36,uC+2.36,-.02,.60,base+4.14,base+4.32,0xe3ba77)
 // Hornacina con cruz bicolor y tres estrellas.
 const nC=uC,yN0=base+5.42
 facadeArch(stone,nC,.055,.56,yN0-.13,base+6.24,0xd9af70,10)
 facadeArch(flat,nC,.085,.41,yN0,base+6.21,0x2b547f,10)
 facadeBox(stone,nC-.28,nC+.28,.08,.26,yN0,yN0+.22,0xdfb77c)
 facadePanel(flat,nC-.05,nC+.05,yN0+.22,base+6.02,.20,0xfff3d4)
 facadePanel(flat,nC-.17,nC+.17,yN0+.60,yN0+.69,.21,0xb53a2c)
 facadePanel(flat,nC-.042,nC+.042,base+6.02,base+6.17,.20,0xb53a2c)
 const star=(u,y,r)=>{const pts=[];for(let k=0;k<10;k++){const a=-PI/2+k*PI/5,rr=k%2?r*.44:r;pts.push([u+rr*cos(a),y+rr*sin(a)])}
  for(let k=1;k<9;k++){
   const p0=cp(pts[0][0],.205),p1=cp(pts[k][0],.205),p2=cp(pts[k+1][0],.205)
   flat.b.tri(flat.P(p0,pts[0][1],0xf4c65a),flat.P(p1,pts[k][1],0xf4c65a),flat.P(p2,pts[k+1][1],0xf4c65a))
  }}
 star(nC-.21,base+6.23,.07);star(nC+.21,base+6.23,.07);star(nC,base+6.43,.065)
 // Ventanas del coro, más pequeñas que antes.
 for(const u of [2.15,8.65]){
  facadePanel(stone,u-.48,u+.48,base+5.56,base+6.64,.05,0xd8af72)
  facadePanel(flat,u-.34,u+.34,base+5.69,base+6.50,.07,0x33404a)
  facadePanel(flat,u-.026,u+.026,base+5.69,base+6.50,.083,0xd8af72)
  facadePanel(flat,u-.34,u+.34,base+6.07,base+6.12,.083,0xd8af72)
  facadePanel(stone,u-.56,u+.56,base+5.44,base+5.56,.10,0xe3c28c)
 }
 // Dos azulejos a los lados de la hornacina.
 for(const u of [3.45,7.35]){
  facadePanel(stone,u-.30,u+.30,base+5.62,base+6.52,.055,0xd8af72)
  facadePanel(azulejo,u-.22,u+.22,base+5.71,base+6.43,.075,0xffffff)
 }
 // Torre a la derecha: fuste encalado con sillares, campanario de ladrillo
 // con azulejos, cornisa, tambor y chapitel de cerámica vidriada.
 const tU0=10.12,tU1=13.54,tF0=.06,tF1=-3.55,tUC=(tU0+tU1)/2,tFC=(tF0+tF1)/2
 const belfryBottom=base+11.2,belfryTop=base+14.5,corniceTop=base+14.9
 const atticTop=base+15.7,atticCorniceTop=base+15.9,spireApex=base+19.15
 facadeBox(plaster,tU0,tU1,tF1,tF0,bottom,belfryBottom,0xfffaf2)
 facadePanel(flat,tUC-.13,tUC+.13,base+4.9,base+6.45,tF0+.025,0x2c3034)
 facadePanel(flat,tUC-.11,tUC+.11,base+7.9,base+9.1,tF0+.025,0x2c3034)
 facadeBox(stone,tU0-.10,tU1+.10,tF1-.10,tF0+.10,belfryBottom-.20,belfryBottom+.06,0xe3cda4)
 // Campanario.
 facadeBox(brick,tU0,tU1,tF1,tF0,belfryBottom,belfryTop,0xfff1dd)
 for(const [u0,u1,f0,f1] of [[tU0-.06,tU0+.31,tF0+.08,tF0-.31],[tU1-.31,tU1+.06,tF0+.08,tF0-.31],
  [tU0-.06,tU0+.31,tF1+.31,tF1-.08],[tU1-.31,tU1+.06,tF1+.31,tF1-.08]])
  facadeBox(stone,u0,u1,f0,f1,belfryBottom,belfryTop,0xe4cfa6)
 for(const side of [1,-1]){
  const f=side>0?tF0+.07:tF1-.07
  for(const du of [-1.23,1.23]){
   facadePanel(stone,tUC+du-.24,tUC+du+.24,belfryBottom+.33,belfryTop-.26,f,0xe0c79b)
   facadePanel(azulejo,tUC+du-.18,tUC+du+.18,belfryBottom+.41,belfryTop-.34,f+(side>0?.012:-.012),0xffffff)
  }
 }
 for(const side of [-1,1]){
  const u=side<0?tU0-.07:tU1+.07
  for(const df of [-1.23,1.23]){
   sidePanel(stone,u,tFC+df-.24,tFC+df+.24,belfryBottom+.33,belfryTop-.26,0xe0c79b)
   sidePanel(azulejo,u+(side<0?-.012:.012),tFC+df-.18,tFC+df+.18,belfryBottom+.41,belfryTop-.34,0xffffff)
  }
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
  flat.b.quad(P(-.21,-.10,0xb98633),P(.21,-.10,0xb98633),P(.13,.25,0xc9973d),P(-.13,.25,0xc9973d))
  flat.b.tri(P(-.13,.25,0xc9973d),P(.13,.25,0xc9973d),P(0,.38,0xd6a64a))
  flat.b.quad(P(-.045,-.25,0x7a5b25),P(.045,-.25,0x7a5b25),P(.045,-.10,0x7a5b25),P(-.045,-.10,0x7a5b25))
 }
 for(const side of [1,-1]){
  const f=side>0?tF0+.09:tF1-.09
  belfryArch((u,y)=>cp(u,f),tUC,.86,belfryBottom+.32,belfryTop-1.15,0x1d2427)
  bellAt((u,y)=>cp(u,f),tUC,belfryBottom+1.42,.9)
 }
 for(const side of [-1,1]){
  const u=side<0?tU0-.09:tU1+.09
  belfryArch((v,y)=>cp(u,v),tFC,.86,belfryBottom+.32,belfryTop-1.15,0x1d2427)
  bellAt((v,y)=>cp(u,v),tFC,belfryBottom+1.42,.9)
 }
 // Cornisa, tambor ortogonal con azulejos y chapitel cerámico.
 facadeBox(stone,tU0-.34,tU1+.34,tF1-.34,tF0+.34,belfryTop,corniceTop,0xe8d2aa)
 const drumHalf=1.32
 facadeBox(plaster,tUC-drumHalf,tUC+drumHalf,tFC-drumHalf,tFC+drumHalf,corniceTop,atticTop,0xf3e8d3)
 for(const side of [1,-1]){
  const f=side>0?tFC+drumHalf+.012:tFC-drumHalf-.012
  facadePanel(azulejo,tUC-.42,tUC+.42,corniceTop+.16,atticTop-.14,f,0xffffff)
 }
 for(const side of [-1,1]){
  const u=side<0?tUC-drumHalf-.012:tUC+drumHalf+.012
  sidePanel(azulejo,u,tFC-.42,tFC+.42,corniceTop+.16,atticTop-.14,0xffffff)
 }
 facadeBox(stone,tUC-drumHalf-.18,tUC+drumHalf+.18,tFC-drumHalf-.18,tFC+drumHalf+.18,atticTop,atticCorniceTop,0xe6cfa5)
 const halfS=1.40,sq=[[tUC-halfS,tFC-halfS],[tUC+halfS,tFC-halfS],[tUC+halfS,tFC+halfS],[tUC-halfS,tFC+halfS]]
 for(let i=0;i<4;i++){
  const a=sq[i],b=sq[(i+1)%4],pa=cp(a[0],a[1]),pb=cp(b[0],b[1]),ap=cp(tUC,tFC)
  ceramica.b.tri(ceramica.Pplanar(pa,atticCorniceTop,0xffffff,1.25),ceramica.Pplanar(pb,atticCorniceTop,0xffffff,1.25),ceramica.Pplanar(ap,spireApex,0xffffff,1.25))
 }
 // Cruz de hierro en lo alto.
 facadeBox(flat,tUC-.04,tUC+.04,tFC-.04,tFC+.04,spireApex,spireApex+.72,0x3a342d)
 facadeBox(flat,tUC-.25,tUC+.25,tFC-.035,tFC+.035,spireApex+.42,spireApex+.50,0x3a342d)
 return {base,eave,ridge,towerTop:spireApex+.72,edges}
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
 const palette={
  wall:0xfffdf8,plinth:0xd9cfc0,trim:0xf4efe5,glass:0x2f3d48,
  shutter:0x7c817a,iron:0x222528,door:0x5a3b24,doorPanel:0x6d4a2d
 }
 const info=buildBlock({
  ring:SJD_INSTITUTO,height,layers,floors:2,floorH:3.35,topExtra:.45,
  palette,doors:{7:{t:.5,w:2.15,h:2.65,stoneFrame:true}},
  winW:.88,winH:1.18,grille:true
 })
 // Rótulo discreto del instituto sobre la puerta principal (arista 12).
 const e=info.edges[7]
 const pos=atEdge(e,.5,.31)
 const tex=signTexture()
 const sign=new T.Mesh(new T.PlaneGeometry(2.8,.52),new T.MeshBasicMaterial({map:tex}))
 sign.name='San Juan de Dios · rótulo del instituto'
 sign.position.set(pos[0],info.base+3.76,pos[1])
 sign.rotation.y=atan2(e.nx,e.nz)
 scene.add(sign);meshes.push(sign)
 return info
}

// Árboles redondos y farol de la plaza, como en la vista de la calle.
function addCylW(L,x,z,y0,y1,rb,rt,tint,seg=8){
 for(let i=0;i<seg;i++){
  const a0=TAU*i/seg,a1=TAU*(i+1)/seg
  const p0=[x+rb*cos(a0),z+rb*sin(a0)],p1=[x+rb*cos(a1),z+rb*sin(a1)]
  const p2=[x+rt*cos(a1),z+rt*sin(a1)],p3=[x+rt*cos(a0),z+rt*sin(a0)]
  L.b.quad(L.P(p0,y0,tint),L.P(p1,y0,tint),L.P(p2,y1,tint),L.P(p3,y1,tint))
 }
}
function addBlob(L,cx,cy,cz,rx,ry,rz,tint,seg=8,rings=4){
 const pts=[]
 for(let i=0;i<=rings;i++){
  const phi=PI*i/rings,sy=cos(phi),sr=sin(phi),ring=[]
  for(let j=0;j<seg;j++){const a=TAU*j/seg;ring.push([cx+rx*sr*cos(a),cy+ry*sy,cz+rz*sr*sin(a)])}
  pts.push(ring)
 }
 const P=v=>L.P([v[0],v[2]],v[1],tint)
 for(let j=0;j<seg;j++){
  const j1=(j+1)%seg
  L.b.tri(P(pts[0][0]),P(pts[1][j1]),P(pts[1][j]))
  L.b.tri(P(pts[rings][0]),P(pts[rings-1][j]),P(pts[rings-1][j1]))
 }
 for(let i=1;i<rings-1;i++)for(let j=0;j<seg;j++){
  const j1=(j+1)%seg
  L.b.quad(P(pts[i][j]),P(pts[i][j1]),P(pts[i+1][j1]),P(pts[i+1][j]))
 }
}
function addWorldBox(L,cx,cy,cz,w,h,d,tint){
 const x0=cx-w/2,x1=cx+w/2,z0=cz-d/2,z1=cz+d/2,y0=cy-h/2,y1=cy+h/2
 const q=(ax,az,bx,bz,y0_,y1_)=>L.b.quad(L.P([ax,az],y0_,tint),L.P([bx,bz],y0_,tint),L.P([bx,bz],y1_,tint),L.P([ax,az],y1_,tint))
 q(x0,z0,x1,z0,y0,y1);q(x1,z0,x1,z1,y0,y1);q(x1,z1,x0,z1,y0,y1);q(x0,z1,x0,z0,y0,y1)
 L.b.quad(L.P([x0,z0],y1,tint),L.P([x1,z0],y1,tint),L.P([x1,z1],y1,tint),L.P([x0,z1],y1,tint))
 L.b.quad(L.P([x0,z0],y0,tint),L.P([x0,z1],y0,tint),L.P([x1,z1],y0,tint),L.P([x1,z0],y0,tint))
}
function addTree(L,height,x,z,size,seed,planter=false){
 const rnd=rng(seed),y0=height(x,z)
 const trunkH=size*1.9
 if(planter){
  addWorldBox(L,x,y0+.20,z,1.32,.40,1.32,0xe7e2d6)
  addWorldBox(L,x,y0+.405,z,1.06,.035,1.06,0x5b4835)
 }
 addCylW(L,x,z,y0+.02,y0+trunkH,.11+size*.045,.09+size*.028,0x5f4630,8)
 const cy=y0+size*2.12,greens=[0x456b38,0x527a40,0x3f6334,0x5a8347]
 addBlob(L,x,cy,z,size,size*.66,size*.88,greens[seed%greens.length],10,5)
 for(let k=0;k<3;k++){
  const a=rnd()*TAU,d=size*(.32+.12*rnd()),r=size*(.48+.12*rnd())
  addBlob(L,x+cos(a)*d,cy+size*(.10+.22*rnd()-.12),z+sin(a)*d,r,r*(.72+.12*rnd()),r*(.82+.12*rnd()),greens[(seed+k+1)%greens.length],8,4)
 }
}
function addCurb(L,height,pts,width=.17){
 const hw=width/2,tint=0xe2b431,sideTint=0xc79724
 for(let i=1;i<pts.length;i++){
  const A=pts[i-1],B=pts[i],dx=B[0]-A[0],dz=B[1]-A[1],len=hypot(dx,dz)||1
  const nx=-dz/len,nz=dx/len
  const A0=[A[0]+nx*hw,A[1]+nz*hw],A1=[A[0]-nx*hw,A[1]-nz*hw]
  const B0=[B[0]+nx*hw,B[1]+nz*hw],B1=[B[0]-nx*hw,B[1]-nz*hw]
  const yA0=height(A0[0],A0[1])+.09,yA1=height(A1[0],A1[1])+.09,yB0=height(B0[0],B0[1])+.09,yB1=height(B1[0],B1[1])+.09
  L.b.quad(L.P(A0,yA0,tint),L.P(B0,yB0,tint),L.P(B1,yB1,tint),L.P(A1,yA1,tint))
  const yA0b=yA0-.07,yA1b=yA1-.07,yB0b=yB0-.07,yB1b=yB1-.07
  L.b.quad(L.P(A0,yA0b,sideTint),L.P(B0,yB0b,sideTint),L.P(B0,yB0,sideTint),L.P(A0,yA0,sideTint))
  L.b.quad(L.P(A1,yA1b,sideTint),L.P(B1,yB1b,sideTint),L.P(B1,yB1,sideTint),L.P(A1,yA1,sideTint))
 }
}
function addOBox(L,ox,oz,tx,tz,nx,nz,s0,s1,d0,d1,y0,y1,tint){
 const P=(s,d,y)=>L.P([ox+tx*s+nx*d,oz+tz*s+nz*d],y,tint)
 const q=(s0_,s1_,d0_,d1_,ya,yb)=>L.b.quad(P(s0_,d0_,ya),P(s1_,d0_,ya),P(s1_,d1_,ya),P(s0_,d1_,ya))
 // caras superior e inferior
 q(s0,s1,d0,d1,y1,y1);q(s0,s1,d0,d1,y0,y0)
 // cuatro caras verticales
 L.b.quad(P(s0,d0,y0),P(s1,d0,y0),P(s1,d0,y1),P(s0,d0,y1))
 L.b.quad(P(s1,d0,y0),P(s1,d1,y0),P(s1,d1,y1),P(s1,d0,y1))
 L.b.quad(P(s1,d1,y0),P(s0,d1,y0),P(s0,d1,y1),P(s1,d1,y1))
 L.b.quad(P(s0,d1,y0),P(s0,d0,y0),P(s0,d0,y1),P(s0,d1,y1))
}
function addBenchStudents(L,height){
 const {center:[ox,oz],tangent:[tx,tz],normal:[nx,nz]}=SJD_BENCH
 const y0=height(ox,oz)
 const B=(s0,s1,d0,d1,a,b,tint)=>addOBox(L,ox,oz,tx,tz,nx,nz,s0,s1,d0,d1,y0+a,y0+b,tint)
 const iron=0x222b27,wood=0x315042
 // Banquito de hierro y madera oscura.
 for(const [d0,d1] of [[-.10,.01],[.04,.15],[.18,.29]])B(-1.18,1.18,d0,d1,.42,.47,wood)
 for(const [a,b] of [[.62,.70],[.80,.88]])B(-1.18,1.18,-.27,-.18,a,b,wood)
 for(const s of [-1.18,1.18]){
  B(s-.035,s+.035,-.12,.25,0,.45,iron)
  B(s-.035,s+.035,-.24,-.17,0,.98,iron)
  B(s-.035,s+.035,-.24,.26,.60,.65,iron)
  B(s-.035,s+.035,-.24,-.17,.90,.98,iron)
 }
 B(-1.06,1.06,-.06,-.01,.35,.40,iron)
 // Cuatro alumnos sentados mirando a la plaza.
 const students=[
  [-.82,0xf2f2ea,0x4b4e68,0xd8a67d,0x2e2622],
  [-.28,0xe5edf3,0x3d425d,0xcf9b72,0x241e1c],
  [.28,0xf4efe2,0x595170,0xddb08a,0x4b382b],
  [.82,0xeef1ec,0x454a63,0xd2a07a,0x2d2521]
 ]
 for(const [s,shirt,pants,skin,hair] of students){
  const pantsTint=pants
  B(s-.15,s+.15,.08,.47,.43,.57,pantsTint)
  B(s-.12,s+.12,.38,.47,.05,.45,pantsTint)
  B(s-.14,s+.14,.34,.61,.0,.09,0x1d2124)
  B(s-.17,s+.17,-.03,.17,.54,1.04,shirt)
  B(s-.24,s-.17,-.01,.12,.60,.97,shirt)
  B(s+.17,s+.24,-.01,.12,.60,.97,shirt)
  const hx=ox+tx*s+nx*.09,hz=oz+tz*s+nz*.09
  addBlob(L,hx,y0+1.17,hz,.125,.145,.125,skin,8,4)
  addBlob(L,hx-tx*.015,y0+1.25,hz-tz*.015,.132,.095,.132,hair,8,4)
 }
}
function addLamp(L,height,x,z){
 const y0=height(x,z)
 addCylW(L,x,z,y0-.05,y0+.20,.24,.18,0x1f2523,10)
 addCylW(L,x,z,y0+.20,y0+.38,.17,.10,0x242b28,10)
 addCylW(L,x,z,y0+.38,y0+2.95,.062,.05,0x1b2220,8)
 addCylW(L,x,z,y0+1.95,y0+2.03,.10,.10,0x242b28,8)
 addCylW(L,x,z,y0+2.83,y0+2.92,.09,.07,0x242b28,8)
 addWorldBox(L,x,y0+2.92,z,1.02,.065,.065,0x1b2220)
 for(const s of [-1,1]){
  const lx=x+s*.48
  addWorldBox(L,lx,y0+2.97,z,.22,.06,.22,0x1b2220)
  addWorldBox(L,lx,y0+2.81,z,.155,.25,.155,0xf1d78d)
  addWorldBox(L,lx,y0+2.675,z,.19,.045,.19,0x1b2220)
  for(const [dx,dz] of [[-.08,-.08],[.08,-.08],[-.08,.08],[.08,.08]])
   addWorldBox(L,lx+dx,y0+2.81,z+dz,.026,.27,.026,0x1b2220)
 }
 addWorldBox(L,x,y0+3.0,z,.05,.22,.05,0x1b2220)
}

export function buildSanJuanDios({scene,paintTex,height,spacing}){
 const tex=makeTextures(paintTex)
 const white=paintTex(16,c=>{c.fillStyle='#ffffff';c.fillRect(0,0,16,16)},1)
 const layers={
  plaster:layer('San Juan de Dios · muros encalados',tex.plaster),
  flat:layer('San Juan de Dios · huecos y carpintería',white),
  stone:layer('San Juan de Dios · portada y sillares',tex.stone),
  roof:layer('San Juan de Dios · cubiertas de teja',tex.roof),
  brick:layer('San Juan de Dios · torre y campanario',tex.brick),
  azulejo:layer('San Juan de Dios · azulejos',tex.azulejo),
  ceramica:layer('San Juan de Dios · chapitel cerámico',tex.ceramica),
  verde:layer('San Juan de Dios · arbolado, acera, banco y farol',white)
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
 buildInstitute({height,layers,scene,meshes})
 buildChurch({height,layers})
 for(const [i,[x,z,size,planter]] of SJD_TREES.entries())addTree(layers.verde,height,x,z,size,17+i*31,!!planter)
 addLamp(layers.verde,height,...SJD_LAMP)
 addCurb(layers.verde,height,SJD_CURB)
 addBenchStudents(layers.verde,height)
 // Pavimento de la plaza, del atrio y del apeadero del instituto.
 const plaza=tiledSurface({scene,height,spacing},[SJD_PLAZA],tex.paving,.055,[-286,-911],[1,0])
 plaza.name='San Juan de Dios · plaza';plaza.receiveShadow=true;meshes.push(plaza)
 for(const L of Object.values(layers)){
  const m=L.finish(scene)
  if(m)meshes.unshift(m)
 }
 return {meshes:meshes.filter(Boolean)}
}
