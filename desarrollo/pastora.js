// Arco de la Pastora (Puerta de la Salada), siglo X. El eje del paso va de
// las escaleras de Calle Salada (d negativo) a la Plaza de la Pastora (d positivo).
import * as T from 'three'
const {sin,cos,PI,hypot,atan2,sqrt}=Math
const CX=-63.6,CZ=-395.15
const DX=2/2.9,DZ=2.1/2.9 // eje del paso hacia la plaza
const UX=-DZ,UZ=DX
const at=(u,d)=>[CX+u*UX+d*DX,CZ+u*UZ+d*DZ]
const YAW=atan2(-UZ,UX) // giro local: X=U, Z=-D
export const arcoPastoraDestination=['Arco de la Pastora',-57.5,-389]
export const arcoRing=[[-64.7,-392.5],[-66.4,-391.4],[-68.1,-393.9],[-64.6,-396.2],[-62,-398.3],[-60.3,-395.9],[-62.6,-394.1]]
export const arcoWall=[[-54.69,-400.06],[-58.35,-406.1],[-61.42,-404.63],[-70.59,-418.67],[-71.74,-420],[-77.51,-420],[-75.1,-417.45],[-62.3,-398.78],[-61.96,-398.27],[-60.29,-395.85]]
const whiteWall=[[-66.4,-391.4],[-60.1,-381.9],[-56.6,-377]]
export function onArco(x,z){
 let hit=false
 arcoRing.forEach(([u,v],i)=>{
  const [p,q]=arcoRing[(i+1)%arcoRing.length]
  if((v>z)!=(q>z)&&x<u+(p-u)*(z-v)/(q-v))hit=!hit
 })
 return hit||hypot(x-CX,z-CZ)<4.8
}
function stoneTexture(paintTex){
 return paintTex(512,c=>{
  c.fillStyle='#8b7c66';c.fillRect(0,0,512,512)
  let seed=4111,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  let y=0,row=0
  while(y<512){
   const h=34+r()*22
   let x=-(row%2)*(20+r()*18)
   while(x<512){
    const w=38+r()*66,l=54+r()*20
    c.fillStyle=`hsl(${30+r()*16} ${14+r()*14}% ${l}%)`
    c.fillRect(x+1.2,y+1.2,w-2.4,h-2.4)
    c.fillStyle='#fff4d83a';c.fillRect(x+2,y+2,w-4,1.4)
    c.fillStyle='#4f413026';c.fillRect(x+2,y+h-2.8,w-4,1.5)
    if(r()<.14){c.fillStyle='#a25e442e';c.fillRect(x+w*.16,y+h*.2,w*.36,h*.55)}
    x+=w
   }
   y+=h;row++
  }
  for(let i=0;i<9000;i++){c.fillStyle=r()<.5?'#fff3d628':'#3f33231e';c.fillRect(r()*512,r()*512,1+r()*2,1+r()*1.4)}
 },1)
}
function whiteTexture(paintTex){
 return paintTex(512,c=>{
  c.fillStyle='#eeeae0';c.fillRect(0,0,512,512)
  let seed=828,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<160;i++){
   const x=r()*512,y=r()*512,w=20+r()*90,h=8+r()*35
   c.fillStyle=r()<.5?'#d9d3c540':'#ffffff55';c.beginPath();c.ellipse(x,y,w,h,r()*3,0,6.3);c.fill()
  }
  for(let i=0;i<35;i++){c.fillStyle='#8f8a7c24';c.fillRect(0,r()*512,512,1+r()*3)}
  for(let i=0;i<6000;i++){c.fillStyle=r()<.5?'#ffffff35':'#7d766826';c.fillRect(r()*512,r()*512,1+r()*2,1+r())}
 },1)
}
export function buildPastora(ctx){
 const {scene,height,piece,unit,box,tube,cone,ball,poly,paintTex}=ctx
 const y0=height(CX,CZ),meshes=[]
 const stone=stoneTexture(paintTex),white=whiteTexture(paintTex)
 const W=3.6,H=7.0,a=1.55,R=1.85,yImp=2.65
 const yC=yImp+sqrt(R*R-a*a),apex=yC+R,t0=Math.acos((yImp-yC)/R)
 const col=[0xb09a7c,0xa38d70,0xbba688,0x978267,0xc2ae90,0xab9478]
 function quadGeo(pts,color){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));g.computeVertexNormals();g.computeBoundingSphere();const m=new T.Mesh(g,new T.MeshLambertMaterial({color,side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;m.boundingSphere=g.boundingSphere;scene.add(m);meshes.push(m);return m}
 function facade(d,map,flip){
  const contour=[[-W,-2.5],[W,-2.5],[W,H],[-W,H]]
  const hole=[[-a,-2],[-a,yImp]]
  const n=36
  for(let i=0;i<=n;i++){const t=-t0+2*t0*i/n;hole.push([R*sin(t),yC+R*cos(t)])}
  hole.push([a,yImp],[a,-2])
  const V=p=>new T.Vector2(p[0],p[1])
  const faces=T.ShapeUtils.triangulateShape(contour.map(V),[hole.map(V)])
  const all=[...contour,...hole],pos=[],uv=[]
  for(const f of faces)for(const k of f){
   const [u,v]=all[k],[X,Z]=at(u,d)
   pos.push(X,y0+v,Z);uv.push(u/2.3,v/2.3)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,new T.MeshLambertMaterial({map,side:T.DoubleSide}))
  m.name='Arco de la Pastora';m.boundingSphere=g.boundingSphere;m.castShadow=m.receiveShadow=true;scene.add(m);meshes.push(m)
 }
 facade(1.45,stone,1);facade(-1.45,stone,0)
 // Bóveda de cañón rebajada y paredes interiores del paso.
 const vaultPos=[],vaultUv=[],idx=[]
 const nv=36
 for(let i=0;i<=nv;i++){
  const t=-t0+2*t0*i/nv
  for(const d of [-1.45,1.45]){
   const [X,Z]=at(R*sin(t),d)
   vaultPos.push(X,y0+yC+R*cos(t),Z);vaultUv.push(t*R/2.2,d/2.2)
  }
 }
 for(let i=0;i<nv;i++){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}
 const gv=new T.BufferGeometry()
 gv.setAttribute('position',new T.Float32BufferAttribute(vaultPos,3));gv.setAttribute('uv',new T.Float32BufferAttribute(vaultUv,2));gv.setIndex(idx);gv.computeVertexNormals();gv.computeBoundingSphere()
 const mv=new T.Mesh(gv,new T.MeshLambertMaterial({map:stone,side:T.DoubleSide,color:0xbfb19c}))
 mv.name='Bóveda del Arco de la Pastora';mv.boundingSphere=gv.boundingSphere;mv.receiveShadow=true;scene.add(mv);meshes.push(mv)
 for(const u of [-a,a]){
  const [X,Z]=at(u,0)
  piece(unit,X,y0-2+(yImp+2)/2,Z,.12,yImp+2,2.9,0x8d7d68,YAW)
 }
 // Dovelas y jambas de los dos arcos paralelos.
 for(const d of [1.52,-1.52]){
  const n=19
  for(let i=0;i<n;i++){
   const t=-t0+2*t0*(i+.5)/n,rm=R+.27
   const [X,Z]=at(rm*sin(t),d)
   piece(unit,X,y0+yC+rm*cos(t),Z,2*t0*rm/n*.96,.56,.28,col[i%col.length],YAW,0,-t)
  }
  for(const s of [-1,1])for(let k=0;k<5;k++){
   const [X,Z]=at(s*(a+.26),d)
   piece(unit,X,y0+.32+k*.55,Z,.52,.54,.28,col[(k+(s>0?1:0))%col.length],YAW)
  }
  // Impostas de mármol claro a la altura del arranque.
  for(const s of [-1,1]){
   const [X,Z]=at(s*(a+.06),d)
   piece(unit,X,y0+yImp+.02,Z,.72,.22,d>0?.2:.18,0xe5dfd1,YAW)
  }
 }
 // Alfiz incompleto y clave resaltada.
 for(const s of [-1,1]){
  const [X,Z]=at(s*(a+.95),1.5)
  piece(unit,X,y0+3.1,Z,.2,6.0,.14,0x9b8870,YAW)
 }
 const [kx,kz]=at(0,1.61)
 piece(unit,kx,y0+apex+.28,kz,.48,.62,.18,0xd9d2c1,YAW)
 // Remate curvo y tres almenas piramidales.
 function pinnacle(u,d,base,size=1){
  const [X,Z]=at(u,d)
  piece(unit,X,y0+base+.52*size,Z,.56*size,1.04*size,.56*size,0xd8cbb4,YAW)
  for(const [w,h,dy] of [[.82,.18,.13],[.6,.19,.31],[.36,.24,.52]]){
   piece(unit,X,y0+base+1.04*size+dy*size,Z,w*size,h*size,w*size,0xe2d6c0,YAW)
  }
 }
 for(const d of [1.28,-1.28]){
  const n=9
  for(let i=0;i<n;i++){
   const u=(i/(n-1)*2-1)*2.15,h=H+.95*cos((u/2.15)*PI/2)**1.25
   const [X,Z]=at(u,d)
   piece(unit,X,y0+(H+h)/2,Z,2.15*2/n+.08,h-H,.42,col[(i+2)%col.length],YAW)
  }
 }
 pinnacle(0,0,H+.95,1)
 for(const s of [-1,1])pinnacle(s*2.55,0,H,1)
 // Parche de ladrillo en la jamba derecha (lado noreste).
 for(let i=0;i<4;i++){
  const [X,Z]=at(-2.25,1.49)
  piece(unit,X+(i%2)*.18,y0+4.5+i*.27,Z-(i%2)*.13,.52,.23,.08,i%2?0xa65c42:0xb56a4d,YAW)
 }
 // Hornacina de la Divina Pastora en el intradós izquierdo.
 {
  const [X,Z]=at(a-.07,.1)
  piece(unit,X,y0+2.25,Z,.08,.65,.46,0x3d352d,YAW)
  piece(unit,X-.05,y0+2.02,Z,.12,.09,.52,0x6b5d4e,YAW)
  piece(unit,X-.09,y0+2.25,Z,.08,.3,.16,0x4a6b8a,YAW)
  piece(ball,X-.11,y0+2.46,Z,.09,.11,.09,0xe7c5a3,YAW)
 }
 // Lienzo blanco almenado que sale del arco hacia el sur.
 function whiteWallSegment(A,B){
  const dx=B[0]-A[0],dz=B[1]-A[1],L=hypot(dx,dz),ang=atan2(-dz,dx)
  const mx=(A[0]+B[0])/2,mz=(A[1]+B[1])/2,y=height(mx,mz)
  const h=4.6
  piece(unit,mx,y+h/2-.1,mz,L,h,.42,0xf0ece2,ang)
  piece(unit,mx,y+.25,mz,L+.06,.55,.48,0xd7d1c4,ang)
  const n=Math.max(2,Math.round(L/1.75))
  for(let i=0;i<=n;i++){
   const t=i/n,X=A[0]+dx*t,Z=A[1]+dz*t
   piece(unit,X,height(X,Z)+h+.02,Z,.5,.34,.5,0xf2eee5,ang)
   piece(unit,X,height(X,Z)+h+.36,Z,.28,.3,.28,0xf2eee5,ang)
  }
  // Portón de madera en el segundo tramo.
  if(A[0]<-58){
   const t=.52,X=A[0]+dx*t,Z=A[1]+dz*t,Y=height(X,Z)
   piece(unit,X+UX*.23,Y+1.18,Z+UZ*.23,1.15,2.3,.08,0x7c5236,ang)
   piece(unit,X+UX*.28,Y+2.38,Z+UZ*.28,1.32,.12,.1,0xd8d2c5,ang)
  }
  poly([[A[0]+UX*.22,A[1]+UZ*.22],[B[0]+UX*.22,B[1]+UZ*.22],
       [B[0]-UX*.22,B[1]-UZ*.22],[A[0]-UX*.22,A[1]-UZ*.22]],.12,[],true,'Muralla de la Pastora')
 }
 for(let i=1;i<whiteWall.length;i++)whiteWallSegment(whiteWall[i-1],whiteWall[i])
 // Lienzo de piedra de la Fuente Salada junto al arco.
 {
  const top=height(-64,-397)+4.7,base=top-7.2
  const shape=new T.Shape()
  arcoWall.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z))
  shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:top-base,bevelEnabled:false,curveSegments:1})
  g.rotateX(-PI/2);g.translate(0,base,0);g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,new T.MeshLambertMaterial({map:stone,side:T.DoubleSide,color:0xb8a78f}))
  m.name='Muralla de la Fuente Salada';m.boundingSphere=g.boundingSphere;m.castShadow=m.receiveShadow=true;scene.add(m);meshes.push(m)
  poly(arcoWall,.15,[],true,'Muralla de la Fuente Salada')
  // Almenas piramidales sobre el tramo exterior.
  for(const t of [.12,.34,.56,.78]){
   const i=Math.min(arcoWall.length-2,Math.floor(t*4)),f=t*4-i
   const x=arcoWall[i][0]*(1-f)+arcoWall[i+1][0]*f,z=arcoWall[i][1]*(1-f)+arcoWall[i+1][1]*f
   piece(unit,x,top+.44,z,.5,.88,.5,0xcdbb9f)
   piece(unit,x,top+1.0,z,.32,.28,.32,0xd8c8ad)
  }
  // Ventana enrejada blanca del paramento.
  const [wx,wz]=[-58.7,-402.4],wy=top-2.2
  piece(unit,wx,wy,wz,.08,1.15,.72,0xece8dc,YAW)
  piece(unit,wx+.03,wy,wz,.07,.95,.52,0x66625a,YAW)
  for(let k=-2;k<=2;k++)piece(unit,wx+.08,wy,wz+k*.1,.06,.93,.025,0xe6e2d8,YAW)
 }
 // Pilares del arco: dejan libre el paso central de 3,1 m.
 const pier=(u0,u1,d0,d1)=>{
  const ring=[[u0,d0],[u1,d0],[u1,d1],[u0,d1]].map(([u,d])=>at(u,d))
  poly(ring,.2,[],true,'Arco de la Pastora')
 }
 pier(1.55,4.2,-1.55,1.45);pier(-3.6,-1.55,-1.55,1.45)
 return meshes
}
export function arcoMap(c,full){
 const line=p=>{c.beginPath();p.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z))}
 c.fillStyle='#8c5847';line(arcoRing);c.closePath();c.fill()
 c.fillStyle='#b8a487';line(arcoWall);c.closePath();c.fill()
 c.strokeStyle='#f1eee4';c.lineWidth=full?1.9:1.3;line(whiteWall);c.stroke()
}
