// Paquete visual diferido de la conexión exterior entre la Puerta de Jerez y
// las calles que rodean El Caminillo, con casas aproximadas de la Avenida de
// Andalucía y de la Calle Puerta de Jerez, muros y arbolado.
import * as T from 'three'
import {tiledSurface} from './sanjuan.js'
import {CALLES_JEREZ_PAVING} from './callesJerezDatos.js'
import {CASAS_JEREZ,MUROS_CASAS_JEREZ,ARBOLES_CASAS_JEREZ} from './casasJerezDatos.js'

const {sin,cos,PI,hypot,max,min}=Math

function asphaltTexture(paintTex){
 return paintTex(512,c=>{
  let seed=8811
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#68645f';c.fillRect(0,0,512,512)
  for(let i=0;i<180;i++){
   const x=r()*512,y=r()*512,w=18+r()*80,h=10+r()*28
   c.fillStyle=r()<.5?'#52504c33':'#807b7333'
   c.beginPath();c.ellipse(x,y,w,h,r()*3,0,6.3);c.fill()
  }
  for(let i=0;i<3200;i++){
   c.fillStyle=r()<.5?'#302f2d55':'#beb8aa55'
   c.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)
  }
 },1)
}
function plasterTexture(paintTex){
 return paintTex(512,c=>{
  let seed=8822
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#f7f3ea';c.fillRect(0,0,512,512)
  for(let i=0;i<4200;i++){
   c.fillStyle=r()<.5?'#ffffff35':'#d8cfbf2e'
   c.fillRect(r()*512,r()*512,1+r()*3,1+r()*2)
  }
 },1)
}
function batch(){
 const pos=[],uv=[],col=[]
 const tmp=new T.Color()
 function vertex(p,k){
  pos.push(p[0],p[1],p[2])
  tmp.set(k);col.push(tmp.r,tmp.g,tmp.b)
  uv.push((p[0]+p[2])*.32,p[1]*.32)
 }
 function tri(a,b,c,k){vertex(a,k);vertex(b,k);vertex(c,k)}
 function quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k)}
 function finish(scene,name,mat,meshes,shadow=true){
  if(!pos.length)return null
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('color',new T.Float32BufferAttribute(col,3))
  g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,mat);m.name=name;m.boundingSphere=g.boundingSphere
  m.castShadow=shadow;m.receiveShadow=true;scene.add(m);meshes.push(m);return m
 }
 return {tri,quad,finish}
}

function buildCasas({scene,height,paintTex,meshes}){
 const hb=batch(),wb=batch(),tb=batch()
 for(const h of CASAS_JEREZ){
  const U=[cos(h.yaw),-sin(h.yaw)],N=[sin(h.yaw),cos(h.yaw)]
  const at=(u,t)=>[h.x+u*U[0]+t*N[0],h.z+u*U[1]+t*N[1]]
  const corners=[[-h.w/2,-h.d/2],[h.w/2,-h.d/2],[h.w/2,h.d/2],[-h.w/2,h.d/2]].map(([u,t])=>at(u,t))
  const hs=corners.map(([x,z])=>height(x,z))
  const front=h.front*h.d/2
  const [fx,fz]=at(0,front)
  const g=height(fx,fz)
  const base=min(...hs)-.9
  const top=max(g,...hs)+h.floors*3.15+.4
  const wallColor=h.style==='avenida'?0xfcfaf4:h.style==='shop'?0xfbf9f2:0xfdfbf5
  const A=at(-h.w/2,-h.d/2),B=at(h.w/2,-h.d/2),C=at(h.w/2,h.d/2),D=at(-h.w/2,h.d/2)
  for(const [P,Q] of [[A,B],[B,C],[C,D],[D,A]])
   hb.quad([P[0],base,P[1]],[Q[0],base,Q[1]],[Q[0],top,Q[1]],[P[0],top,P[1]],wallColor)
  hb.quad([A[0],top,A[1]],[B[0],top,B[1]],[C[0],top,C[1]],[D[0],top,D[1]],0xd7cfc1)
  const panel=(u0,u1,y0,y1,k,out=.03)=>{
   const t=front+h.front*out
   const P=(u,y)=>[h.x+u*U[0]+t*N[0],y,h.z+u*U[1]+t*N[1]]
   hb.quad(P(u0,y0),P(u1,y0),P(u1,y1),P(u0,y1),k)
  }
  // Zócalo, cornisa y banda superior (amarilla en Jerez y en la casa dorada).
  panel(-h.w/2,h.w/2,g,min(top,g+.52),0xd9d0c1,.02)
  const goldBand=h.style==='gold'||h.style==='jerez'
  const bandH=goldBand?.52:.26
  panel(-h.w/2,h.w/2,top-bandH-.12,top-.12,goldBand?0xe2af47:0xebe1cc,.045)
  panel(-h.w/2,h.w/2,top-.22,top-.07,goldBand?0xf0c76b:0xf0e8d7,.055)
  if(goldBand){
   panel(-h.w/2+.04,-h.w/2+.24,top-h.floors*3.15,g+.4,0xe2af47,.035)
   panel(h.w/2-.24,h.w/2-.04,top-h.floors*3.15,g+.4,0xe2af47,.035)
  }
  // Planta baja.
  if(h.style==='shop'){
   const gy0=g+.3,gy1=min(top-.6,g+2.72)
   panel(-h.w/2+.45,h.w/2-.45,gy0,gy1,0x22965d,.035)
   panel(-h.w/2+.45,h.w/2-.45,gy0,gy0+.28,0x177c4b,.045)
   panel(-h.w/2+.45,h.w/2-.45,gy1-.26,gy1,0xe9f3e6,.045)
   const n=4,bw=(h.w-1.2)/n
   for(let i=0;i<n;i++){
    const u0=-h.w/2+.6+i*bw+.14,u1=u0+bw-.28
    panel(u0,u1,gy0+.58,gy1-.35,i%2?0xe7f0e5:0xc7dfc7,.05)
    panel(u0+.1,u1-.1,gy1-.72,gy1-.4,0x2c8f5e,.055)
   }
  }else{
   const du=h.w>9?-.3:0
   panel(du-.76,du+.76,g,min(top,g+2.4),0xe8e0d2,.025)
   panel(du-.63,du+.63,g+.03,min(top-.08,g+2.28),0x4a3024,.04)
   panel(du-.63,du+.63,g+.03,g+.15,0x3b261d,.05)
   const wu=du<0?h.w*.27:-h.w*.27
   const gr0=g+1.0,gr1=min(top-.6,g+2.15)
   if((h.floors>=2)&&gr1>gr0+.7){
    panel(wu-.55,wu+.55,gr0-.07,gr1+.07,0xe8e0d2,.03)
    panel(wu-.46,wu+.46,gr0,gr1,0x55483a,.042)
    panel(wu-.34,wu+.34,gr0+.1,gr1-.1,0x343a3b,.05)
    for(let k=-2;k<=2;k++)panel(wu+k*.16-.016,wu+k*.16+.016,gr0+.02,gr1-.02,0x262929,.055)
   }
  }
  // Ventanas y balcones en las plantas altas.
  const nwin=h.w>8.9?3:2
  for(let floor=1;floor<h.floors;floor++){
   const yc=g+1.55+floor*3.15
   if(yc+.9>top-.45)continue
   for(let j=0;j<nwin;j++){
    const u=-h.w/2+h.w*((j+.5)/nwin),ww=.78,wh=1.26
    panel(u-ww/2-.09,u+ww/2+.09,yc-wh/2-.08,yc+wh/2+.08,0xebe3d6,.032)
    const shutter=h.style==='avenida'?0x62503c:0x765d41
    panel(u-ww/2,u+ww/2,yc-wh/2,yc+wh/2,shutter,.042)
    panel(u-ww/2+.13,u+ww/2-.13,yc-wh/2+.12,yc+wh/2-.12,0x333a3c,.05)
    panel(u-ww/2+.19,u+ww/2-.19,yc-wh/2+.19,yc+wh/2-.19,0x434c4e,.054)
    if((floor+j)%2===0){
     const tb0=front+h.front*.55
     const BP=(u2,y)=>[h.x+u2*U[0]+tb0*N[0],y,h.z+u2*U[1]+tb0*N[1]]
     hb.quad(BP(u-ww/2-.32,yc-wh/2-.1),BP(u+ww/2+.32,yc-wh/2-.1),BP(u+ww/2+.32,yc-wh/2+.02),BP(u-ww/2-.32,yc-wh/2+.02),0x8d877c)
     for(let k=-2;k<=2;k++){
      const uu=u+ww/2*(k/2.4)
      hb.quad(BP(uu-.018,yc-wh/2+.02),BP(uu+.018,yc-wh/2+.02),BP(uu+.018,yc+wh/2-.12),BP(uu-.018,yc+wh/2-.12),0x2e3333)
     }
     hb.quad(BP(u-ww/2-.32,yc+wh/2-.17),BP(u+ww/2+.32,yc+wh/2-.17),BP(u+ww/2+.32,yc+wh/2-.07),BP(u-ww/2-.32,yc+wh/2-.07),0x2e3333)
    }
   }
  }
 }
 // Muros de jardín, blancos y de piedra.
 for(const w of MUROS_CASAS_JEREZ){
  const [ax,az]=w.a,[bx,bz]=w.b,dx=bx-ax,dz=bz-az,L=hypot(dx,dz)||1,nx=-dz/L*.19,nz=dx/L*.19
  const y0=min(height(ax,az),height(bx,bz))-.6
  const y1=max(height(ax,az),height(bx,bz))+w.h
  const col=w.kind==='stone'?0x9b8c76:w.kind==='garden'?0xf8f5ee:0xfbf9f2
  const A=[ax+nx,az+nz],D=[ax-nx,az-nz],B=[bx+nx,bz+nz],C=[bx-nx,bz-nz]
  wb.quad([A[0],y0,A[1]],[B[0],y0,B[1]],[B[0],y1,B[1]],[A[0],y1,A[1]],col)
  wb.quad([D[0],y0,D[1]],[C[0],y0,C[1]],[C[0],y1,C[1]],[D[0],y1,D[1]],col)
  wb.quad([A[0],y1,A[1]],[B[0],y1,B[1]],[C[0],y1,C[1]],[D[0],y1,D[1]],w.kind==='stone'?0xb3a68e:0xe4dac8)
  // Tapas de los extremos para cerrar el muro.
  wb.quad([A[0],y0,A[1]],[D[0],y0,D[1]],[D[0],y1,D[1]],[A[0],y1,A[1]],col)
  wb.quad([B[0],y0,B[1]],[C[0],y0,C[1]],[C[0],y1,C[1]],[B[0],y1,B[1]],col)
 }
 // Arbolado aproximado junto a los muros.
 const V=[0,0,0]
 const circle=Array.from({length:8},(_,i)=>[cos(i*PI/4),sin(i*PI/4)])
 function treeCyl(x,z,y0,y1,r0,r1,k){
  for(let i=0;i<8;i++){
   const a=circle[i],b=circle[(i+1)%8]
   const P=(q,r,y)=>[x+q[0]*r,y,z+q[1]*r]
   tb.quad(P(a,r0,y0),P(b,r0,y0),P(b,r1,y1),P(a,r1,y1),k)
  }
  for(let i=1;i<7;i++){
   const a=circle[0],b=circle[i],c=circle[i+1]
   tb.tri([x+r1*a[0],y1,z+r1*a[1]],[x+r1*b[0],y1,z+r1*b[1]],[x+r1*c[0],y1,z+r1*c[1]],k)
  }
 }
 function treeSphere(cx,cy,cz,rx,ry,rz,k,lat=4,lon=7){
  const P=(t,p)=>[cx+rx*cos(t)*cos(p),cy+ry*sin(t),cz+rz*cos(t)*sin(p)]
  for(let j=0;j<lat;j++)for(let i=0;i<lon;i++){
   const t0=PI*j/lat-PI/2,t1=PI*(j+1)/lat-PI/2,p0=2*PI*i/lon,p1=2*PI*(i+1)/lon
   tb.quad(P(t0,p0),P(t0,p1),P(t1,p1),P(t1,p0),k)
  }
 }
 for(const tr of ARBOLES_CASAS_JEREZ){
  const y=height(tr.x,tr.z),h=tr.r*(tr.kind==='jerez'?1.35:1.2)
  treeCyl(tr.x,tr.z,y,y+h*.55,.17,.11,0x6b4c34)
  for(let k=0;k<3;k++){
   const a=k*2.1,rad=k?tr.r*.35:0
   treeSphere(tr.x+cos(a)*rad,y+h*.76+sin(k*1.7)*tr.r*.12,tr.z+sin(a)*rad,tr.r*(k?.62:.8),tr.r*(k?.58:.72),tr.r*(k?.62:.8),k%2?0x4d7c40:0x5c9046)
  }
 }
 const plaster=plasterTexture(paintTex)
 const mat=new T.MeshLambertMaterial({map:plaster,vertexColors:true,side:T.DoubleSide,flatShading:true})
 const hMesh=hb.finish(scene,'Casas de la Avenida de Andalucía y Calle Puerta de Jerez',mat,meshes)
 if(hMesh)hMesh.userData.soloEn2027=true
 const wMesh=wb.finish(scene,'Muros de las casas de Jerez',mat,meshes)
 if(wMesh)wMesh.userData.soloEn2027=true
 const treeMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true})
 tb.finish(scene,'Árboles de las casas de Jerez',treeMat,meshes)
}

export function buildCallesJerez({scene,height,spacing,paintTex,meshes=[]}){
 const rings=CALLES_JEREZ_PAVING.map(r=>r.slice().reverse())
 const tex=asphaltTexture(paintTex)
 const m=tiledSurface({scene,height,spacing},rings,tex,.047,[0,0],[1,0])
 m.name='Pavimento · Calle Puerta de Jerez y conexión con El Caminillo'
 m.castShadow=false
 meshes.push(m)
 buildCasas({scene,height,paintTex,meshes})
 return {meshes}
}
