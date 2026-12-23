// Paquete visual diferido de las ruinas del molino de viento del cerro del
// Castillo. La torre cilíndrica de mampostería se levanta sobre la huella
// OSM 1320132839; conserva la corona rota, un portillo abierto al oeste,
// dos mechinales y cascotes al pie. El camino y el rellano se pavimentan
// con losas de tierra apisonada.
import {tiledSurface} from './sanjuan.js'
import {materials,batch,local} from './fabricaCastillo.js'
import {MOLINO,MOLINO_WALL,molinoRadius} from './colisionMolino.js'

const {sin,cos,PI,hypot,max,min}=Math
const TAU=PI*2

function rng(seed){
 let s=seed>>>0
 return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}
}

function pavingTexture(paintTex){
 return paintTex(512,c=>{
  const r=rng(909)
  c.fillStyle='#b7a88e';c.fillRect(0,0,512,512)
  for(let i=0;i<170;i++){
   const x=r()*512,y=r()*512,w=18+r()*46,h=12+r()*30
   c.fillStyle='hsl('+(31+10*r())+' '+(10+12*r())+'% '+(52+r()*20)+'%)'
   c.beginPath()
   c.moveTo(x,y);c.lineTo(x+w*.8,y-h*.15);c.lineTo(x+w,y+h*.55);c.lineTo(x+w*.35,y+h);c.lineTo(x-w*.1,y+h*.45)
   c.closePath();c.fill()
  }
  for(let i=0;i<22000;i++){
   c.fillStyle=r()<.5?'#4a3d2a30':'#fff6d939'
   c.fillRect(r()*512,r()*512,1+r()*2.2,1+r()*2)
  }
 },1)
}

export function buildMolino({scene,paintTex,height,spacing}){
 const [cx,cz]=MOLINO.center
 const delta=TAU/MOLINO.segments
 const maps=materials(paintTex)
 const tower=batch('Molino del cerro · torre',maps.rubble)
 const debris=batch('Molino del cerro · derrumbes',maps.rubble)
 const ground=height(cx,cz)
 const toLocal=p=>local(p)
 // UV explícita: la S recorre el arco de la torre y la T la altura. El batch
 // de fábrica, si no se indica, usa solo la planta y estiraría la piedra.
 const P=(p,y,tint,S,T)=>{const [u,v]=toLocal(p);return [u,v,y,S??u/2.2,T??y/2.2,tint??1]}
 const vertexTop=[]
 for(let i=0;i<=MOLINO.segments;i++){
  const a=i*delta
  vertexTop.push(ground+3.85+.52*sin(a*2+.7)+.34*sin(a*5+1.1)+.18*sin(a*9+.3)+.13*sin(i*2.3+1.1))
 }
 const bottomAt=(p,drop=.72)=>height(p[0],p[1])-drop
 const arc=delta*MOLINO.outer/2.1
 for(const w of MOLINO_WALL){
  const t0=vertexTop[w.i],t1=vertexTop[w.i+1]
  const bo0=bottomAt(w.outer0),bo1=bottomAt(w.outer1),bi0=bottomAt(w.inner0),bi1=bottomAt(w.inner1)
  const S0=w.i*arc,S1=(w.i+1)*arc
  const uv=(p,y,S,T,tint)=>P(p,y,tint,S,T)
  // Cara exterior, cara interior y coronación rota.
  tower.quad(uv(w.outer0,bo0,S0,bo0/2.1),uv(w.outer1,bo1,S1,bo1/2.1),uv(w.outer1,t1,S1,t1/2.1),uv(w.outer0,t0,S0,t0/2.1))
  tower.quad(uv(w.inner0,bi0,S0,bi0/2.1,0.8),uv(w.inner1,bi1,S1,bi1/2.1,0.8),uv(w.inner1,t1,S1,t1/2.1,0.8),uv(w.inner0,t0,S0,t0/2.1,0.8))
  const rOut0=w.r0/2.1,rOut1=w.r1/2.1,rIn0=w.ri0/2.1,rIn1=w.ri1/2.1
  tower.quad(uv(w.outer0,t0,S0,rOut0,1.15),uv(w.outer1,t1,S1,rOut1,1.15),uv(w.inner1,t1,S1,rIn1,1.15),uv(w.inner0,t0,S0,rIn0,1.15))
  // Jambas del portillo abierto al oeste.
  if(w.i===18)tower.quad(uv(w.outer1,bo1,rOut1,bo1/2.1,0.9),uv(w.inner1,bi1,rIn1,bi1/2.1,0.9),uv(w.inner1,t1,rIn1,t1/2.1,0.9),uv(w.outer1,t1,rOut1,t1/2.1,0.9))
  if(w.i===22)tower.quad(uv(w.outer0,bo0,rOut0,bo0/2.1,0.9),uv(w.inner0,bi0,rIn0,bi0/2.1,0.9),uv(w.inner0,t0,rIn0,t0/2.1,0.9),uv(w.outer0,t0,rOut0,t0/2.1,0.9))
 }
 // Pequeños mechinales oscuros y una ventana rota en la cara exterior.
 for(const [angle,up,wAng,h,tint] of [[.62,1.35,.085,.40,.23],[2.28,1.55,.09,.42,.22],[3.96,1.30,.075,.36,.24],[5.42,2.05,.12,.78,.28]]){
  const r=molinoRadius(angle)+.025,dx=cos(angle),dz=sin(angle),tx=-sin(angle),tz=cos(angle)
  const c=[cx+dx*r,cz+dz*r],a0=angle-wAng,a1=angle+wAng
  const rA=molinoRadius(a0)+.02,rB=molinoRadius(a1)+.02
  const pA=[cx+cos(a0)*rA,cz+sin(a0)*rA],pB=[cx+cos(a1)*rB,cz+sin(a1)*rB]
  const y0=ground+up,y1=y0+h
  const SA=(angle-wAng)*molinoRadius(angle)/2.1,SB=(angle+wAng)*molinoRadius(angle)/2.1
  tower.quad(P(pA,y0,tint,SA,y0/2.1),P(pB,y0,tint,SB,y0/2.1),P(pB,y1,tint,SB,y1/2.1),P(pA,y1,tint,SA,y1/2.1))
 }
 // Cascotes y bloques desprendidos alrededor de la base.
 const rnd=rng(1873)
 function stone(x,z,y,r,h,depth,tint){
  const yaw=rnd()*TAU,a=cos(yaw),b=sin(yaw),bot=[],top=[]
  for(let i=0;i<5;i++){
   const t=i*PI*.4+rnd()*.3,l=r*cos(t)*(.82+rnd()*.35),w=depth*sin(t)*(.8+rnd()*.35)
   const dx=a*l-b*w,dz=b*l+a*w,k=.58+rnd()*.34
   bot.push([x+dx,z+dz,y-h*(.4+rnd()*.38)])
   top.push([x+dx*k,z+dz*k,y+h*(.36+rnd()*.58)])
  }
  for(let i=0;i<5;i++){
   const j=(i+1)%5
   debris.quad(P([bot[i][0],bot[i][1]],bot[i][2],tint),P([bot[j][0],bot[j][1]],bot[j][2],tint),
    P([top[j][0],top[j][1]],top[j][2],tint),P([top[i][0],top[i][1]],top[i][2],tint))
  }
  for(let j=2;j<5;j++){
   debris.tri(P([top[0][0],top[0][1]],top[0][2],tint),P([top[j-1][0],top[j-1][1]],top[j-1][2],tint),P([top[j][0],top[j][1]],top[j][2],tint))
   debris.tri(P([bot[0][0],bot[0][1]],bot[0][2],tint),P([bot[j][0],bot[j][1]],bot[j][2],tint),P([bot[j-1][0],bot[j-1][1]],bot[j-1][2],tint))
  }
 }
 const door=3.220
 for(let i=0;i<34;i++){
  const a=rnd()*TAU
  if(Math.abs(Math.atan2(sin(a-door),cos(a-door)))<.58)continue
  const r=molinoRadius(a)+.35+rnd()*1.45
  const x=cx+cos(a)*r,z=cz+sin(a)*r
  const size=.10+rnd()**2*.32
  stone(x,z,height(x,z)+size*.22,size,size*(.55+rnd()*.45),size*.85,.82+rnd()*.18)
 }
 // Cuatro bloques mayores caídos junto al lado sur.
 for(const [a,r,s] of [[1.42,4.65,.42],[1.78,5.05,.36],[2.53,4.85,.46],[4.78,4.55,.34]]){
  const x=cx+cos(a)*r,z=cz+sin(a)*r
  stone(x,z,height(x,z)+s*.25,s,s*.62,s*.9,.9)
 }
 const towerMesh=tower.finish(scene)
 const debrisMesh=debris.finish(scene)
 const pathTex=pavingTexture(paintTex)
 const path=tiledSurface({scene,height,spacing:2.6},[MOLINO.path],pathTex,.045,[0,0],[1,0])
 path.name='Molino del cerro · camino y rellano'
 const meshes=[path,towerMesh,debrisMesh].filter(Boolean)
 return {meshes}
}
