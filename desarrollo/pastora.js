// Arco de la Pastora (Puerta de la Salada), siglo X. El eje del paso va de
// las escaleras de Calle Salada (d negativo) a la Plaza de la Pastora (d positivo).
import * as T from 'three'
import {tiledSurface} from './sanjuan.js'
const {sin,cos,PI,hypot,atan2,sqrt}=Math
const CX=-63.6,CZ=-395.15
const DX=.568,DZ=sqrt(1-DX*DX) // eje del paso hacia la plaza
const UX=-DZ,UZ=DX
const at=(u,d)=>[CX+u*UX+d*DX,CZ+u*UZ+d*DZ]
const YAW=atan2(-UZ,UX) // giro local: X=U, Z=-D
export const arcoPastoraDestination=['Arco de la Pastora',-57.5,-389]
export const arcoRing=[[-64.7,-392.5],[-66.4,-391.4],[-68.1,-393.9],[-64.6,-396.2],[-62,-398.3],[-60.3,-395.9],[-62.6,-394.1]]
export const arcoWall=[[-60.29,-395.85],[-54.69,-400.06],[-58.35,-406.1],[-61.42,-404.63],[-70.59,-418.67],[-77.22,-426.32],[-88.01,-434.13],[-96.66,-441.33],[-99.66,-447.06],[-108.97,-441.05],[-104.37,-433.49],[-99.36,-437.11],[-90.28,-429.45],[-79.55,-422.16],[-75.1,-417.45],[-62.3,-398.78],[-61.96,-398.27]]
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
export function buildPastora(ctx){
 const {scene,height,piece,unit,box,ball,poly,paintTex,frame}=ctx
 const y0=.08,meshes=[]
 const stone=stoneTexture(paintTex),rubble=masonry(paintTex)
 const W=3.6,H=7.55,a=1.55,R=1.79,yImp=3.56
 const yC=yImp+sqrt(R*R-a*a),t0=Math.acos((yImp-yC)/R)
 const archY=(t,r)=>yC+r*cos(t)+(cos(t)>0 ? .21*(1-Math.abs(sin(t)))**3 : 0)
 const apex=archY(0,R)
 const col=[0x948472,0x897865,0xada18f,0x796a55,0xb2a28b,0x95816e]
 function facade(d,map){
  const contour=[[-W,-2.5],[W,-2.5],[W,H],[-W,H]]
  const hole=[[-a,-2],[-a,yImp]]
  const n=36
  for(let i=0;i<=n;i++){const t=-t0+2*t0*i/n;hole.push([R*sin(t),archY(t,R)])}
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
  const m=new T.Mesh(g,new T.MeshLambertMaterial({map,color:0xb5aba0,side:T.DoubleSide}))
  m.name='Arco de la Pastora';m.boundingSphere=g.boundingSphere;m.castShadow=m.receiveShadow=true;scene.add(m);meshes.push(m)
 }
 facade(1.45,stone);facade(-1.45,stone)
 // Bóveda de cañón rebajada y paredes interiores del paso.
 const vaultPos=[],vaultUv=[],idx=[]
 const nv=36
 for(let i=0;i<=nv;i++){
  const t=-t0+2*t0*i/nv
  for(const d of [-1.45,1.45]){
   const [X,Z]=at(R*sin(t),d)
   vaultPos.push(X,y0+archY(t,R),Z);vaultUv.push(t*R/2.2,d/2.2)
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
  const n=23
  for(let i=0;i<n;i++){
   const t=-t0+2*t0*(i+.5)/n,rm=R+.36
   const [X,Z]=at(rm*sin(t),d)
   piece(unit,X,y0+archY(t,rm),Z,2*t0*rm/n*.997,.72,.28,i===11?0xe9e1d4:col[i%col.length],YAW,0,-t)
  }
  for(const s of [-1,1])for(let k=0;k<7;k++){
   const [X,Z]=at(s*(a+.26),d)
   piece(unit,X,y0+.26+k*.5,Z,.52,.49,.28,col[(k+(s>0?1:0))%col.length],YAW)
  }
  // Impostas de mármol claro a la altura del arranque.
  for(const s of [-1,1]){
   const [X,Z]=at(s*(a+.06),d)
   piece(unit,X,y0+yImp+.02,Z,.68,.245,.35,0xe5dfd1,YAW)
  }
 }
 // Alfiz incompleto y clave resaltada.
 for(const s of [-1,1]){
  const [X,Z]=at(s*(a+.95),1.5)
  piece(unit,X,y0+3.1,Z,.2,6.0,.14,0x9b8870,YAW)
 }
 const [kx,kz]=at(0,1.61)
 piece(unit,kx,y0+apex+.28,kz,.48,.62,.18,0xd9d2c1,YAW)
 // Los tres remates del alzado exterior son esbeltos y de caperuza piramidal.
 const cap=new T.ConeGeometry(Math.SQRT1_2,1,4)
 function merlon(x,z,y,w,h,ang){
  box(x,y+h/2,z,w,h,w,0xdac6a0,ang)
  box(x,y+h,z,w*1.08,.063,w*1.08,0xbba37e,ang)
  piece(cap,x,y+h+w*.37,z,w*1.05,w*.75,w*1.05,0xd9c298,ang+PI/4)
 }
 const front=frame(CX,CZ,YAW,y0)
 front(0,H-.085,0,7.26,.23,2.97,0xa7977e)
 front(0,H+.39,0,6.52,.8,1.56,0xc9bb9e)
 for(const u of [-3,0,3])merlon(...at(u,0),y0+H+.78,.51,1.13,YAW)
 for(const side of [-1,1]){
  front(side*3.48,2.9,0,.24,9.3,2.86,0x97866f)
  front(side*2.52,3.54,1.55,1.94,.26,.23,0xd3cabb)
  for(let row=0;row<3;row++)for(let j=0;j<3;j++)
   front(side*(1.93+j*.64),.15+.35*row,1.56,.631,.342,.36,col[(row*2+j)%col.length])
  front(side*2.47,2.7,1.56,.13,3.32,.19,0x756552)
 }
 front(0,7.17,1.54,.32,.89,.2,0xe5ded1)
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
  piece(unit,mx,y+h/2-1.5,mz,L,h+2.8,.42,0xf0ece2,ang)
  piece(unit,mx,y+.25,mz,L+.06,.55,.48,0xd7d1c4,ang)
  const n=Math.max(2,Math.round(L/1.75))
  for(let i=0;i<=n;i++){
   const t=i/n,X=A[0]+dx*t,Z=A[1]+dz*t
   piece(unit,X,height(X,Z)+h+.02,Z,.5,.34,.5,0xf2eee5,ang)
   piece(unit,X,height(X,Z)+h+.36,Z,.28,.3,.28,0xf2eee5,ang)
  }
  // Portón de madera en el segundo tramo.
  if(A===whiteWall[1]){
   const t=.52,X=A[0]+dx*t,Z=A[1]+dz*t,Y=height(X,Z)
   piece(unit,X+UX*.23,Y+1.18,Z+UZ*.23,1.15,2.3,.08,0x7c5236,ang)
   piece(unit,X+UX*.28,Y+2.38,Z+UZ*.28,1.32,.12,.1,0xd8d2c5,ang)
  }
  poly([[A[0]+UX*.22,A[1]+UZ*.22],[B[0]+UX*.22,B[1]+UZ*.22],
       [B[0]-UX*.22,B[1]-UZ*.22],[A[0]-UX*.22,A[1]-UZ*.22]],.12,[],true,'Muralla de la Pastora')
 }
 for(let i=1;i<whiteWall.length;i++)whiteWallSegment(whiteWall[i-1],whiteWall[i])
 buildSalada(ctx,meshes,rubble,merlon)
 // Pilares del arco: dejan libre el paso central de 3,1 m.
 const pier=(u0,u1,d0,d1)=>{
  const ring=[[u0,d0],[u1,d0],[u1,d1],[u0,d1]].map(([u,d])=>at(u,d))
  poly(ring,.2,[],true,'Arco de la Pastora')
 }
 pier(1.55,3.6,-1.55,1.45);pier(-3.6,-1.55,-1.55,1.45)
 return meshes
}
export function arcoMap(c,full){
 const line=p=>{c.beginPath();p.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z))}
 c.fillStyle='#8c5847';line(arcoRing);c.closePath();c.fill()
 c.fillStyle='#b8a487';line(arcoWall);c.closePath();c.fill()
 c.strokeStyle='#f1eee4';c.lineWidth=full?1.9:1.3;line(whiteWall);c.stroke()
}

// El rellano de la fuente y el paseo superior tienen niveles distintos.
// En el plano local u crece a la derecha al subir y d llega a cero bajo la bóveda.
const local=(x,z)=>[(x-CX)*UX+(z-CZ)*UZ,(x-CX)*DX+(z-CZ)*DZ]
const start=-18.5,end=-1.45,left=-3.7,right=10.6,steps=36
const run=(end-start)/steps,rise=6.14/steps
const ramp=(d)=>-6.14+(d-start)*rise/run
const stairRing=[[left,start],[right,start],[right,end],[left,end]].map(p=>at(...p))
const square=[[-108,-438],[-94,-435],[-78,-423],[-68,-410],[-64,-398],[-68,-390],[-78,-386],[-91,-392],[-99,-410],[-108,-420]]
const upper=[[-66.4,-391.4],[-62,-398.3],[-59.7,-396.1],[-54.9,-389.9],[-60.1,-385.9]]
export const saladaPaving=[square,stairRing,upper]
export const showDestination=['El Show de Tapas',-89,-414]
export function saladaFloor(x,z,tread=false){
 if(x<-85||x>-59||z<-416||z>-389)return null
 const [u,d]=local(x,z)
 if(u<left||u>right||d<start||d>end)return null
 if(tread)return -6.14+Math.min(steps,Math.floor((d-start)/run)+1)*rise+.009
 return ramp(d)
}
export function gradePastora(adjust){
 for(let x=-96;x<=-60;x+=2)for(let z=-430;z<=-386;z+=2){
  const [u,d]=local(x,z)
  if(d>=start-2&&d<=end+1.6&&u>=left-2&&u<=right+1.5)
   adjust(x,z,Math.max(-6.19,ramp(d)-.13))
  else if(d<start&&x>=-92&&z>=-430)adjust(x,z,-6.19)
 }
}
// El extremo de la parcela 726 se ve como un muro de contención y un patio
// vallado. Retranquear la parte cerrada respecto al borde de la escalinata.
export function pastoraHouses(houses){
 // En el 727, el cubo blanco genérico ocultaría el paramento de los caños.
 return houses.filter(h=>h[4]!==727).map(h=>{
  if(h[4]!==726||h[2]!==2)return h
  const p=h[0].slice()
  p[0]=at(4.05,-.86);p[1]=at(4.3,.03)
  p[11]=at(16.95,-.86);p[12]=at(4.91,-.86)
  return [p,...h.slice(1)]
 })
}
function masonry(paintTex){
 return paintTex(768,c=>{
  let seed=414,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#bba078';c.fillRect(0,0,768,768)
  for(let j=0;j<20;j++){
   let x=-r()*69,y=j*38.4
   while(x<768){
    const w=30+r()*81,h=33+r()*5,l=59+r()*20
    c.fillStyle='hsl('+(30+12*r())+' '+(23+13*r())+'% '+l+'%)'
    c.beginPath()
    for(const [a,b] of [[.06,.1],[.85,0],[1,.18],[.97,.78],[.83,1],[.08,.98],[0,.66]])
     c.lineTo(x+a*w+r()*4,y+b*h+r()*5)
    c.closePath();c.fill()
    c.fillStyle='#ffefd562';c.fillRect(x+5,y+4,w-9,2.5)
    c.fillStyle='#694c3439';c.fillRect(x+6,y+h-1,w-10,2.2)
    x+=w+2
   }
  }
  for(let i=0;i<32000;i++){
   c.fillStyle=r()<.5?'#53392335':'#fffee34a'
   c.fillRect(r()*768,r()*768,1+r()*4,1+r()*3)
  }
 },1)
}
function buildSalada(ctx,meshes,rubble,merlon){
 const {scene,height,piece,frame,block,poly,lanes,tube,cone,paintTex,stones}=ctx
 const cream=0xfff9ea,iron=0x292a28,ashlar=0xcab088
 const surface=tiledSurface(ctx,[square,upper],stones,i=>i?.043:.038,[-90,-407],[.83,.56])
 surface.name='Rellano de la Fuente Salada';meshes.push(surface)
 const riverStone=paintTex(512,c=>{
  let seed=814,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#857967';c.fillRect(0,0,512,512)
  for(let i=0;i<32;i++)for(let j=-1;j<24;j++){
   const x=(j+.5*(i%2))*512/24,y=8+i*16,w=8.5+2*r(),h=5.6+2*r(),a=r()*.9-.45
   c.fillStyle='hsl('+(24+20*r())+' '+(5+r()*14)+'% '+(48+r()*32)+'%)'
   c.beginPath();c.ellipse(x,y,w,h,a,0,2*PI);c.fill()
   c.fillStyle='#fff7e446';c.beginPath();c.ellipse(x,y-2,w*.69,h*.45,a,0,2*PI);c.fill()
  }
 },1)
 const walls=[],caps=[],stair=[],edges=[]
 // Cada lienzo tiene coordenadas de textura métricas y baja por debajo
 // de la menor cota de Salada, incluso cuando el suelo cae hacia el Punto.
 function quad(arr,A,B,C,D,w,h,dx=0,dy=0){
  const v=[A,B,C,D],uv=[[0,0],[w,0],[w,h],[0,h]]
  for(const i of [0,1,2,0,2,3])arr.push(...v[i],dx+uv[i][0],dy+uv[i][1])
 }
 function mesh(arr,name,map,color){
  const g=new T.BufferGeometry(),buf=new T.InterleavedBuffer(new Float32Array(arr),5)
  g.setAttribute('position',new T.InterleavedBufferAttribute(buf,3,0))
  g.setAttribute('uv',new T.InterleavedBufferAttribute(buf,2,3))
  g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,new T.MeshLambertMaterial({map,color,side:T.DoubleSide}))
  m.name=name;m.boundingSphere=g.boundingSphere;m.castShadow=m.receiveShadow=true
  scene.add(m);meshes.push(m)
 }
 const xyz=([x,z],h)=>[x,h,z]
 function face(A,B,top,base=-12){
  const len=hypot(B[0]-A[0],B[1]-A[1])
  quad(walls,xyz(A,base),xyz(B,base),xyz(B,top),xyz(A,top),len/4.5,(top-base)/4.5)
 }
 function slab(p,top){
  for(const [i,A] of p.entries())face(A,p[(i+1)%p.length],top)
  for(const tri of T.ShapeUtils.triangulateShape(p.map(v=>new T.Vector2(...v)),[]))
   for(const i of tri)caps.push(...xyz(p[i],top),p[i][0]/3,p[i][1]/3)
  poly(p,.19,[],true,'Muralla de la Fuente Salada')
 }
 slab(arcoWall,3.98)
 const localBox=frame(CX,CZ,YAW,0)
 const rect=(u,v,d,e)=>[[u,d],[v,d],[v,e],[u,e]].map(p=>at(...p))
 slab(rect(3.55,17,-1.47,-.82),5.89)
 for(let j=0;j<=6;j++){
  const u=3.88+2.12*j
  localBox(u,6.53,1.16,.5,1.33,.55,ashlar)
  localBox(u,7.23,1.16,.57,.11,.62,cream)
  if(j===6)break
  for(let k=1;k<11;k++)localBox(u+k*.193,6.48,1.11,.032,1.22,.032,iron)
  for(const y of [6.02,6.83,7])localBox(u+1.06,y,1.11,2.1,.053,.05,iron)
  for(const j of [2,4,6,8,10])localBox(u+j*.193,6.79,1.11,.066,.12,.068,iron)
 }
 // Las huellas siguen la pendiente media, con tabicas y fajas de piedra clara.
 for(let i=0;i<steps;i++){
  const d=start+i*run,y=ramp(d+run)
  const pt=(u,t,h)=>xyz(at(u,t),h)
  quad(stair,pt(left,d,y),pt(right,d,y),pt(right,d+run,y),pt(left,d+run,y),
    (right-left)/2.8,run/2.8,0,i*run/2.8)
  quad(edges,pt(left,d,y-rise-.05),pt(right,d,y-rise-.05),pt(right,d,y),pt(left,d,y),
    (right-left)/3.3,.063,0,i*.063)
  localBox((left+right)/2,y-.006,-d-.046,right-left,.024,.094,i%2?0xb6aea1:0xafa799)
  for(const u of [-1.22,1.18,3.54,5.92,8.29])localBox(u,y-.077,-d-run/2,.108,.18,run+.009,0xe0d5c1)
  localBox(right+.16,y-3.63,-d-run/2,.33,7.95,run+.01,ashlar)
  localBox(right+.16,y+.37,-d-run/2,.42,.12,run+.01,0xe1d4bb)
 }
 poly(rect(right,right+.33,start,end),.17,[],true,'Pretil de Salada')
 lanes.reserve(stairRing,'Escalera')
 // Tramo largo con las almenas piramidales a ambos lados del escudo.
 const angle=atan2(-.747,1),base=frame(-88.1,-428.74,angle,3.98)
 base(0,.52,0,18.3,1.05,.7,0xe3cd9f)
 for(const i of [-4,-3,-2,-1,1,2,3,4]){
  const t=i*2.08
  merlon(-88.1+cos(angle)*t,-428.74-sin(angle)*t,5.01,.92,1.45,angle)
 }
 base(0,1.28,0,2.07,.75,.9,ashlar)
 base(0,1.85,0,1.25,.42,.76,ashlar)
 base(0,2.19,0,.67,.29,.61,ashlar)
 base(0,.98,.48,.42,.61,.09,cream)
 base(0,.98,.54,.24,.31,.06,0x697885)
 // Franja de mampostería sobre el agua y respiraderos junto al arranque.
 const wallAngle=atan2(-18.67,12.8)
 const gateSide=frame(-75.1,-417.45,wallAngle,0)
 for(const x of [11.4,16.9]){
  gateSide(x,-.56,.04,.55,.95,.08,0x4a4030)
  for(let k=-2;k<=2;k++)gateSide(x+k*.1,-.56,.105,.024,.96,.04,iron)
  for(const h of [-.89,-.42])gateSide(x,h,.108,.54,.03,.044,iron)
 }
 // Pilones encalados y caños alineados con los cambios de dirección del muro.
 function fountain(x,z,a,length,n){
  const f=frame(x,z,a,-6.14)
  f(0,-1.34,.77,length,2.52,1.59,0xdacdb8)
  f(0,.56,.25,length,1.4,.59,cream)
  f(0,1.27,.23,length+.05,.14,.62,0xeee4cc)
  f(0,.18,1.47,length,.59,.19,cream)
  f(0,.22,.93,length-.2,.12,1.01,0x637b73)
  for(const i of [-1,1])f(i*(length-.19)/2,.18,.88,.19,.59,1.32,cream)
  for(let j=0;j<n;j++){
   const u=length*((j+.5)/n-.5)
   f(u,.94,.64,.084,.085,.29,iron)
   f(u,.59,.77,.022,.62,.022,0xbadbe0)
   f(u,.29,.77,.18,.02,.08,cream)
  }
  block(x+sin(a)*.78,z+cos(a)*.78,length,1.56,a,'Fuente Salada')
 }
 fountain(-86.68,-427.02,atan2(-7.29,10.73),16.4,8)
 fountain(-73.2,-414.69,wallAngle,6.6,5)
 for(const [x,z] of [[-79.25,-419.92],[-96.4,-432.1]]){
  const f=frame(x,z,angle)
  f(0,.48,0,1.92,.17,.6,cream)
  for(const u of [-.68,.68])f(u,.14,0,.25,.58,.49,0xebe0cb)
  block(x,z,1.92,.6,angle,'Banco de Salada')
 }
 // Arco pequeño encalado al final del pilón corto.
 for(const s of [-1,1])gateSide(6.97+s*.455,-5.23,.12,.19,1.86,.37,cream)
 gateSide(6.97,-5.23,.04,.74,1.86,.16,0x806c54)
 for(let i=0;i<15;i++){
  const t=(i+.5)*PI/15
  gateSide(6.97+.457*cos(t),-4.3+.457*sin(t),.12,.195,.121,.37,cream,t)
  gateSide(6.97+.18*cos(t),-4.3+.18*sin(t),.04,.39,.087,.16,0x806c54,t)
 }
 // Terraza en la plataforma junto a la fuente. Calle Salada queda libre.
 for(const x of [-86.8,-84.2,-81.6])for(const z of [-417.8,-415.3]){
  const y=height(x,z),f=frame(x,z,-.38,y)
  block(x,z,1.67,.88,-.38,'Terraza de El Show')
  piece(tube,x,y+.4,z,.096,.76,.096,iron)
  f(0,.79,0,.84,.075,.82,0xdbceb6)
  for(const k of [-1,1]){
   f(k*.64,.45,0,.43,.07,.45,0x675546)
   for(const s of [-1,1]){
    f(k*.8,.43,s*.19,.035,.87,.036,iron)
    f(k*.5,.23,s*.19,.035,.44,.036,iron)
   }
   for(let j=0;j<3;j++)f(k*.81,.63+.105*j,0,.044,.08,.42,0x58473b)
  }
  if(z<-417){
   piece(tube,x,y+1.44,z,.058,2.88,.058,iron)
   piece(cone,x,y+2.75,z,2.52,.62,2.52,0xf6edd8)
   piece(tube,x,y+2.4,z,2.51,.13,2.51,0xe5d6b8)
  }
 }
 mesh(walls,'Muralla de la Fuente Salada',rubble,0xffefcf)
 mesh(caps,'Coronación de Salada',rubble,0xcbbb9b)
 mesh(stair,'Empedrado de la Pastora',riverStone,0xfffcf4)
 mesh(edges,'Tabicas de la Pastora',stones,0xfaf3e9)
}
