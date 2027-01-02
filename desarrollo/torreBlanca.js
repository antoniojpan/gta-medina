// Paquete visual diferido de la Torre de Doña Blanca: torre medieval de
// planta cuadrada y muros ligeramente ataluzados, de mampostería con sillares
// irregulares y verdugadas de ladrillo. Conserva el remate plano y la lápida
// de 1859 y la barandilla metálica actual, que se ocultan en 1492.
import * as T from 'three'
import {TORRE_BLANCA} from './torreBlancaDatos.js'

const {sin,cos}=Math
function rng(seed){let s=seed>>>0;return()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)}

function stoneTexture(paintTex){
 return paintTex(512,c=>{
  const r=rng(5521)
  c.fillStyle='#877b68';c.fillRect(0,0,512,512)
  let y=0
  while(y<512){
   const h=24+r()*15
   let x=-r()*36
   while(x<512){
    const w=26+r()*66
    const hue=32+r()*11,sat=16+r()*19,light=48+r()*24
    c.fillStyle=`hsl(${hue} ${sat}% ${light}%)`
    c.fillRect(x+1.1,y+1.1,w-2.2,h-2.2)
    if(r()<.14){c.fillStyle='rgba(235,221,193,.42)';c.fillRect(x+2.4,y+2.4,w-4.8,h-4.8)}
    if(r()<.08){c.fillStyle='rgba(132,65,45,.38)';c.fillRect(x+2.6,y+2.6,w-5.2,h-5.2)}
    c.fillStyle='rgba(255,246,222,.18)';c.fillRect(x+2,y+1.3,w-4,2)
    c.fillStyle='rgba(44,32,20,.25)';c.fillRect(x+2,y+h-3.7,w-4,2)
    if(r()<.03){c.fillStyle='rgba(45,33,24,.35)';c.fillRect(x+w*.25,y+h*.25,w*.22,3)}
    x+=w
   }
   y+=h
  }
  // Verdugadas de ladrillo, como las que se alternan en los paramentos.
  for(const band of [168,342]){
   for(let row=0;row<2;row++){
    let x=-((row%2)*17)
    const y=band+row*9
    while(x<512){
     const w=22+r()*15
     c.fillStyle=`hsl(${16+r()*10} ${34+r()*12}% ${40+r()*13}%)`
     c.fillRect(x+1,y+1,w-2,7.2)
     x+=w
    }
   }
  }
  // Manchas de humedad, musgo y polvo calcáreo.
  for(let i=0;i<170;i++){
   const x=r()*512,y=r()*512,rad=7+r()*30
   c.fillStyle=r()<.5?'rgba(52,40,27,.10)':'rgba(238,229,205,.11)'
   c.beginPath();c.ellipse(x,y,rad,rad*(.4+r()*.65),r()*3,0,6.3);c.fill()
  }
  for(let i=0;i<2800;i++){
   c.fillStyle=r()<.5?'rgba(34,25,17,.28)':'rgba(251,242,216,.22)'
   c.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)
  }
  for(let i=0;i<26;i++){
   const x=r()*512,y=r()*512
   c.fillStyle=r()<.5?'rgba(83,94,50,.42)':'rgba(107,98,62,.32)'
   c.beginPath();c.arc(x,y,1+r()*3.5,0,6.3);c.fill()
  }
 },1)
}

function batch(){
 const pos=[],uv=[],col=[],tmp=new T.Color()
 const vertex=(p,k,u,v)=>{
  pos.push(p[0],p[1],p[2]);tmp.set(k);col.push(tmp.r,tmp.g,tmp.b);uv.push(u,v)
 }
 const tri=(a,b,c,k,ua,ub,uc)=>{vertex(a,k,...ua);vertex(b,k,...ub);vertex(c,k,...uc)}
 const quad=(a,b,c,d,k,ua,ub,uc,ud)=>{tri(a,b,c,k,ua,ub,uc);tri(a,c,d,k,ua,uc,ud)}
 return {quad,finish(){
  if(!pos.length)return null
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('color',new T.Float32BufferAttribute(col,3))
  g.computeVertexNormals();g.computeBoundingSphere()
  return {geometry:g,boundingSphere:g.boundingSphere}
 }}
}

export function buildTorreBlanca({scene,height,paintTex,meshes=[]}){
 const T0=TORRE_BLANCA,{center,rotation,half,topHalf,height:H,ring,topRing}=T0
 const C=cos(rotation),S=sin(rotation),U=[C,-S],V=[S,C]
 const at=(u,v)=>[center[0]+u*U[0]+v*V[0],center[1]+u*U[1]+v*V[1]]
 const P=(u,v,y)=>{const [x,z]=at(u,v);return [x,y,z]}
 let minY=Infinity,maxY=-Infinity
 for(const [x,z] of [...ring,...topRing]){const y=height(x,z);if(y<minY)minY=y;if(y>maxY)maxY=y}
 const baseY=minY-.9,topY=maxY+H,span=topY-baseY,TILE=4.2
 const tower=batch(),details=batch()
 const shades=[0xf7efe2,0xefe5d6,0xf4ead9,0xe8dcc9],topShade=0xb8ad98
 function faceQuad(side,a,b,c,d,k,u0,u1,v0,v1){
  tower.quad(a,b,c,d,k,[u0,v0],[u1,v0],[u1,v1],[u0,v1])
 }
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  const al=localOf(ring[i]),bl=localOf(ring[j]),cl=localOf(topRing[j]),dl=localOf(topRing[i])
  const A1=P(al[0],al[1],baseY),B1=P(bl[0],bl[1],baseY),C1=P(cl[0],cl[1],topY),D1=P(dl[0],dl[1],topY)
  faceQuad(i,A1,B1,C1,D1,shades[i],0,(2*half)/TILE,0,(topY-baseY)/TILE)
 }
 // Remate horizontal desmochado y pequeño labio de coronación.
 const topA=topRing.map(p=>{const l=localOf(p);return P(l[0],l[1],topY)})
 tower.quad(topA[0],topA[3],topA[2],topA[1],0xc5b8a2,[0,0],[0,2*topHalf/TILE],[2*topHalf/TILE,2*topHalf/TILE],[2*topHalf/TILE,0])
 const lipHalf=topHalf+.08
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  const al=localOf(topRing[i]),bl=localOf(topRing[j])
  const A=P(al[0],al[1],topY),B=P(bl[0],bl[1],topY)
  const A2=P(al[0]*(lipHalf/topHalf),al[1]*(lipHalf/topHalf),topY+.16)
  const B2=P(bl[0]*(lipHalf/topHalf),bl[1]*(lipHalf/topHalf),topY+.16)
  faceQuad(i,A,B,B2,A2,0xd0c2a8,0,(2*topHalf)/TILE,(topY-baseY)/TILE,(topY-baseY+.16)/TILE)
 }
 // Mechinales y pequeños huecos oscuros en los paramentos.
 function patch(side,u0,u1,y0,y1,k){
  const t0=(y0-baseY)/span,t1=(y1-baseY)/span
  const h0=half+(topHalf-half)*t0,h1=half+(topHalf-half)*t1
  const pos=(u,v,y)=>P(u,v,y)
  let a,b,c,d
  if(side===0){a=pos(u0,-h0-.022,y0);b=pos(u1,-h0-.022,y0);c=pos(u1,-h1-.022,y1);d=pos(u0,-h1-.022,y1)}
  else if(side===1){a=pos(h0+.022,u0,y0);b=pos(h0+.022,u1,y0);c=pos(h1+.022,u1,y1);d=pos(h1+.022,u0,y1)}
  else if(side===2){a=pos(u0,h0+.022,y0);b=pos(u1,h0+.022,y0);c=pos(u1,h1+.022,y1);d=pos(u0,h1+.022,y1)}
  else{a=pos(-h0-.022,u0,y0);b=pos(-h0-.022,u1,y0);c=pos(-h1-.022,u1,y1);d=pos(-h1-.022,u0,y1)}
  const q=[a,b,c,d]
  tower.quad(q[0],q[1],q[2],q[3],k,[0,0],[1,0],[1,1],[0,1])
 }
 const dark=0x3a322a
 for(const [side,u0,u1,y0,y1] of [
  [2,-.9,-.45,baseY+9.3,baseY+10.3],[2,.35,.78,baseY+10.4,baseY+11.25],
  [1,-1.15,-.72,baseY+10.1,baseY+11.05],[1,.55,1.0,baseY+8.4,baseY+9.2],
  [0,-2.2,-1.72,baseY+9.0,baseY+10.0],[3,1.05,1.5,baseY+10.6,baseY+11.5]
 ])patch(side,u0,u1,y0,y1,dark)
 // Lápida de 1859 y barandilla metálica: detalles actuales, solo en 2027.
 const py0=baseY+7.25,py1=py0+1.02,ph=(half+(topHalf-half)*((py0+py1)/2-baseY)/span)+.06
 const lp=(u,y)=>P(u,ph,y)
 details.quad(lp(-.78,py0-.09),lp(.78,py0-.09),lp(.78,py1+.09),lp(-.78,py1+.09),0x3d3f42,[0,0],[1,0],[1,1],[0,1])
 details.quad(lp(-.68,py0),lp(.68,py0),lp(.68,py1),lp(-.68,py1),0xd7ccb5,[0,0],[1,0],[1,1],[0,1])
 // Barandilla perimetral del remate.
 const rail=topY+1.02,railMid=topY+.58,railColor=0x2d3134
 for(let i=0;i<4;i++){
  const a=localOf(topRing[i]),b=localOf(topRing[(i+1)%4])
  for(let k=0;k<3;k++){
   const t=k/2,u=a[0]+(b[0]-a[0])*t,v=a[1]+(b[1]-a[1])*t
   const px=P(u,v,topY+.16)
   details.quad([px[0]-.024,px[1],px[2]],[px[0]+.024,px[1],px[2]],[px[0]+.024,rail,px[2]],[px[0]-.024,rail,px[2]],railColor,[0,0],[1,0],[1,1],[0,1])
   details.quad([px[0],px[1],px[2]-.024],[px[0],px[1],px[2]+.024],[px[0],rail,px[2]+.024],[px[0],rail,px[2]-.024],railColor,[0,0],[1,0],[1,1],[0,1])
  }
  for(const y of [railMid,rail]){
   const a2=P(a[0],a[1],y),b2=P(b[0],b[1],y)
   details.quad([a2[0],y-.026,a2[2]],[b2[0],y-.026,b2[2]],[b2[0],y+.026,b2[2]],[a2[0],y+.026,a2[2]],railColor,[0,0],[1,0],[1,1],[0,1])
   details.quad([a2[0],y,a2[2]-.026],[b2[0],y,b2[2]-.026],[b2[0],y,b2[2]+.026],[a2[0],y,a2[2]+.026],railColor,[0,0],[1,0],[1,1],[0,1])
  }
 }
 function add(name,built,mat,shadow=true){
  if(!built)return null
  const m=new T.Mesh(built.geometry,mat);m.name=name;m.boundingSphere=built.boundingSphere
  m.castShadow=shadow;m.receiveShadow=true;scene.add(m);meshes.push(m);return m
 }
 const towerMesh=add('Torre de Doña Blanca · torre',tower.finish(),new T.MeshLambertMaterial({map:stoneTexture(paintTex),vertexColors:true,side:T.DoubleSide,flatShading:true}))
 const detailMesh=add('Torre de Doña Blanca · lápida y barandilla',details.finish(),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),false)
 if(detailMesh)detailMesh.userData.soloEn2027=true
 return {meshes,towerMesh,detailMesh}
 // Convierte un punto del anillo precalculado a coordenadas locales (u,v).
 function localOf(p){
  const dx=p[0]-center[0],dz=p[1]-center[1]
  return [dx*U[0]+dz*U[1],dx*V[0]+dz*V[1]]
 }
}
