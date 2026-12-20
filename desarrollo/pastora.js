// Arco de la Pastora (Puerta de la Salada), siglo X. El eje del paso va de
// las escaleras de Calle Salada (d negativo) a la Plaza de la Pastora (d positivo).
import * as T from 'three'
import {lit} from './luz.js'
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
 // Fotos 1–3. El vano atraviesa dos frentes de piedra oscura. Las impostas
 // vuelan sobre fustes estrechos y el remate central se alza entre dos hombros.
 const W=3.17,H=6.22,a=1.28,R=1.444,yImp=3.39
 const yC=yImp+sqrt(R*R-a*a),t0=Math.acos((yImp-yC)/R)
 const archY=(t,r)=>yC+r*cos(t)+(cos(t)>0 ? .115*(1-Math.abs(sin(t)))**3 : 0)
 const front=frame(CX,CZ,YAW,y0)
 const cap=new T.ConeGeometry(Math.SQRT1_2,1,4)
 function merlon(x,z,y,w,h,ang,dark=false){
  box(x,y+h/2,z,w,h,w,dark?0xc2b9a7:0xd9bf94,ang)
  box(x,y+h,z,w*1.03,.055,w*1.03,dark?0x766c60:0xbba37e,ang)
  piece(cap,x,y+h+w*.445,z,w*1.05,w*.9,w*1.05,dark?0x675b4e:0xc19869,ang+PI/4)
 }
 const curve=(t,r)=>[r*sin(t),archY(t,r)]
 const point=([u,y],d)=>{const [x,z]=at(u,d);return [x,y+y0,z]}
 const outline=Array.from({length:61},(_,i)=>curve(t0*(i/30-1),R))
 const shape=[[-W,-2.5],[-a,-2.5],...outline,[a,-2.5],[W,-2.5],[W,H],[2.65,H],
  [2.65,H+1.06],[-2.65,H+1.06],[-2.65,H],[-W,H]]
 const faces=T.ShapeUtils.triangulateShape(shape.map(p=>new T.Vector2(...p)),[])
 function masonryMesh(name,pos,uv,map,color){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,new T.MeshLambertMaterial({map,color,side:T.DoubleSide}))
  m.name=name;m.boundingSphere=g.boundingSphere;m.castShadow=m.receiveShadow=true
  scene.add(m);meshes.push(m)
 }
 const pos=[],uv=[],vault=[],vu=[],rim=[],ru=[]
 for(const s of [-1,1]){
  const d=1.45*s
  for(const tri of faces)for(const k of tri){
   pos.push(...point(shape[k],d));uv.push(shape[k][0]/3.8,shape[k][1]/3.8)
  }
  // Cuñas radiales contiguas. Una banda de cal más estrecha señala la clave.
  for(let i=0;i<31;i++){
   const t=t0*(2*i/31-1),t1=t+2*t0/31-.003
   const outer=R+.36+.035*cos(i*7)
   const q=[curve(t,R-.01),curve(t1,R-.01),curve(t1,outer),curve(t,outer)]
   for(const k of [0,1,2,0,2,3]){
    rim.push(...point(q[k],d+s*.037));ru.push(q[k][0]/2+i*.13,q[k][1]/2)
   }
  }
  for(const side of [-1,1]){
   const u=side*1.85
   front(u,.42,-d,1.15,.88,.48,0xb99773)
   front(u,.94,-d,1.07,.16,.51,0x927c62)
   front(u,1.06,-d,1.02,.08,.42,0xc3ac8e)
   front(side*1.575,2.14,-d,.53,2.14,.36,0x91816c)
   front(side*1.42,2.15,-d-.21*s,.125,2.16,.11,0xa59883)
   front(side*2,3.28,-d,1.64,.12,.43,0x887d70)
   front(side*1.94,3.4,-d,1.52,.115,.55,0xbbb5aa)
   front(side*1.94,3.48,-d,1.56,.055,.58,0xcac1b2)
  }
  front(0,6.32,-d,.158,1.29,.12,0xa49d90)
  front(0,5.79,-d,.31,.26,.17,0xc0b8a7)
  front(0,7.28,-d,5.32,.08,.14,0x605a50)
 }
 // El contorno de los frentes da también el intradós y las caras laterales.
 for(let i=0;i<shape.length;i++){
  const A=shape[i],B=shape[(i+1)%shape.length],L=hypot(A[0]-B[0],A[1]-B[1])
  const q=[point(A,-1.45),point(B,-1.45),point(B,1.45),point(A,1.45)]
  const t=[[0,0],[L,0],[L,2.9],[0,2.9]]
  for(const k of [0,1,2,0,2,3]){
   vault.push(...q[k]);vu.push((t[k][0]+i*.14)/2.8,t[k][1]/2.8)
  }
 }
 masonryMesh('Arco de la Pastora',pos,uv,rubble,0xb3ada5)
 masonryMesh('Bóveda del Arco de la Pastora',vault,vu,stone,0xb09d88)
 masonryMesh('Dovelas de la Pastora',rim,ru,rubble,0x897d70)
 for(const u of [-2.4,0,2.4])merlon(...at(u,0),y0+H+1.075,.49,1.57,YAW,true)
 // Las mochetas oscuras y el zócalo de piedra se ensanchan en la base.
 for(const side of [-1,1]){
  const u=side*1.94
  for(let j=0;j<3;j++)front(u,.14+.26*j,1.707,1.08,.249,.073,[0x96765a,0xac8764,0xa98363][j])
  front(side*1.62,1.22,1.67,.66,.135,.137,0x816a53)
  front(side*1.62,3.09,1.67,.65,.215,.149,0x756453)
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
 // Pilares del arco: dejan libre el paso central de 2,56 m.
 const pier=(u0,u1,d0,d1)=>{
  const ring=[[u0,d0],[u1,d0],[u1,d1],[u0,d1]].map(([u,d])=>at(u,d))
  poly(ring,.2,[],true,'Arco de la Pastora')
 }
 pier(a,W,-1.55,1.45);pier(-W,-a,-1.55,1.45)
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
const start=-18.5,end=-1.45,left=-3.34,steps=24,landing=-5.32
const run=(end-start)/steps,rise=-landing/steps
// Las tres rectas de cada nariz giran y terminan en la fachada blanca.
// La envolvente inversa determina en qué peldaño se apoyan los pies.
const contour=q=>{
 const r=end-q
 return [[left,q],[1.6+.34*r,q],[1.6+.54*r,q+.105*r],[1.6+.85*r,end]]
}
const progress=(u,d)=>end-Math.max(end-d,(end-d+.525*(u-1.6))/1.1785,
 (u-1.6+(.31/.895)*(end-d))/.85)
const ramp=q=>(q-end)*rise/run
const stairRing=[...contour(start),[left,end]].map(p=>at(...p))
const lowerStart=-26,lowerEnd=-23.3,lowerCount=5,low=-6.14
const lowerRun=(lowerEnd-lowerStart)/lowerCount,lowerRise=(landing-low)/lowerCount
const lowerRing=[[-1.53,lowerStart],[7,lowerStart],[7,lowerEnd],[-1.53,lowerEnd]].map(p=>at(...p))
const square=[[-108,-438],[-94,-435],[-78,-423],[-68,-410],[-64,-398],[-68,-390],[-78,-386],[-91,-392],[-99,-410],[-108,-420]]
const upper=[[-66.4,-391.4],[-62,-398.3],[-59.7,-396.1],[-54.9,-389.9],[-60.1,-385.9]]
// Eje de Calle Salada. El origen es el paso de peatones OSM 10574981652.
// s sube hacia el arco, t cruza la calzada hacia el torreón.
const az=atan2(-4.8,5.46),cs=cos(az),sn=sin(az)
export const saladaPoint=(s,t)=>[-105.82+cs*s-sn*t,-426.48-sn*s-cs*t]
const st=pts=>pts.map(p=>saladaPoint(...p))
const offset=s=>s<0?Math.max(0,(-s-7.2)*.081):Math.min(0,(7.3-s)*.183,(16.1-s)*.412-1.6)
const along=(s,t)=>saladaPoint(s,t+offset(s))
const strip=(a,b,l,r)=>{
 const ss=[a,...[-7.2,0,7.3,16.1].filter(s=>s>a&&s<b),b]
 return [...ss.map(s=>along(s,l)),...ss.reverse().map(s=>along(s,r))]
}
const paving=strip(-12,26,-3.55,3.55)
const walkWest=strip(-12,26,-6.84,-3.55)
const walkEast=strip(-12,26,3.55,5.9)
const apron=st([[-3.4,4.8],[0,4.8],[20,1.33],[20,12.7],[-2.2,12.7],[-3.4,6.1]])
const rim=n=>st([[-2-n,5.52-n],[13.7,5.52-n],[13.7,12.5],[-2-n,12.5]])
const terrace=rim(0)
const showWalk=[paving,walkWest,walkEast,apron,terrace]
const terraceLevel=(s,t)=>-7.74+.045*s+.006*t
const terraceUV=(x,z)=>[(x+105.82)*cs-(z+426.48)*sn,-(x+105.82)*sn-(z+426.48)*cs]
function showPavement(ctx,meshes,slabs){
 const {paintTex,frame,block,height,piece,tube}=ctx
 const grey=paintTex(512,c=>{
  c.fillStyle='#665f59';c.fillRect(0,0,512,512)
  let seed=79
  for(let j=0;j<32;j++)for(let i=-1;i<17;i++){
   const x=i*32+(j%2)*16,y=j*16
   seed=seed*16807%2147483647
   c.fillStyle='hsl(32 5% '+(43+seed%17)+'%)'
   c.beginPath();c.roundRect(x+.74,y+.73,30.52,14.54,2.2);c.fill()
   c.fillStyle='#ffffff2d';c.fillRect(x+2,y+1.4,28,1.3)
   c.fillStyle='#261e1b31';c.fillRect(x+2,y+13,28,1.3)
  }
 },1)
 function pave(name,rings,texture,lift,tint,level=height){
  const m=tiledSurface({...ctx,height:level},rings,texture,lift,(i,x,z)=>terraceUV(x,z).map(v=>v/3.2))
  m.name=name;m.material.color.setHex(tint);meshes.push(m)
 }
 pave('Adoquines de Salada',[paving],grey,.053,0xf2f1ee)
 pave('Explanada del torreón',[apron],slabs,.049,0xeee4d6)
 pave('Aceras de Salada',[walkWest,walkEast],grey,.067,0xe5c7aa)
 const kerbs=[],paint=[]
 for(const sign of [-1,1]){
  const t=sign*3.55
  kerbs.push(strip(-12,26,t-.095,t+.095))
  if(sign<0)paint.push(strip(1.7,18,t+.1,t+.17))
 }
 pave('Bordillos de Salada',kerbs,slabs,.083,0xf1ead9)
 pave('Línea de Salada',paint,null,.059,0xe4b84e)
 const crossing=[]
 for(let i=-3;i<=3;i++)crossing.push(strip(-1.51,1.51,.94*i-.26,.94*i+.26))
 pave('Paso de El Show',crossing,null,.064,0xfffcf6)
 // La terraza baja en dos peldaños hacia el paso de peatones y la acera.
 const level=(x,z)=>terraceLevel(...terraceUV(x,z))
 pave('Terraza de El Show',[terrace,rim(.34),rim(.68)],slabs,i=>-.16*i,0xfff9eb,level)
 for(const i of [1,2]){
  const ext=i*.34
  for(const [s,t,l,a] of [[5.85-ext/2,5.52-ext,15.7+ext,az],[-2-ext,9-ext/2,6.98+ext,az+PI/2]]){
   const f=frame(...saladaPoint(s,t),a,terraceLevel(s,t)-i*.16)
   f(0,-.17,0,l,.34,.09,0xb6a48b,a===az?.045:.006)
  }
 }
 for(const [s,t,l,d,a] of [[5.85,5.52,15.7,.16,az],[-2,9,6.96,.14,az+PI/2],[13.7,9,6.96,.14,az+PI/2]]){
  const [x,z]=saladaPoint(s,t),f=frame(x,z,a,terraceLevel(s,t))
  f(0,-.52,0,l,1.04,d,0xc6b399,a===az?.045:.006)
  f(0,-.046,0,l+.025,.092,d+.08,0xfff6df,a===az?.045:.006)
 }
 // Señal azul junto al paso de cebra. La cara mira a los que vienen del arco.
 const [x,z]=along(-1.83,4.13),y=height(x,z),f=frame(x,z,az+PI/2,y)
 piece(tube,x,y+1.26,z,.064,2.51,.064,0x646764)
 block(x,z,.1,.1,az,'Paso de peatones')
 f(0,2.44,0,.81,.81,.061,0xfbf9ed)
 f(0,2.44,.038,.752,.752,.025,0x24639a)
 for(let i=0;i<17;i++)f(0,2.18+i*.033,.056,.654-i*.038,.036,.012,0xfefdfa)
 for(let i=-2;i<=2;i++)f(i*.104,2.225,.07,.063,.034,.02,0x273440)
 f(0,2.47,.07,.076,.076,.019,0x273440)
 f(0,2.369,.07,.061,.146,.019,0x273440,-.25)
 for(let s of [-1,1])f(s*.047,2.286,.073,.028,.13,.02,0x273440,s*.69)
}
export const saladaPaving=[square,stairRing,lowerRing,upper,...showWalk]
export const showDestination=['El Show de Tapas',-99,-427]
export const saladaView=['Salada hacia El Punto',-91.5,-409.5]
export const fuenteDestination=['Fuente Salada',-89,-414]
export function saladaFloor(x,z,tread=false){
 if(x<-86&&x>-111&&z<-415&&z>-439){
  const [s,t]=terraceUV(x,z)
  const edge=Math.max(0,-2-s,5.52-t)
  if(edge<=.680001&&s<=13.700001&&t<=12.500001){
   const step=Math.max(0,edge/.34-1e-8)
   return terraceLevel(s,t)-.16*(tread?Math.ceil(step):step)
  }
 }
 if(x<-90||x>-59||z<-422||z>-385)return null
 const [u,d]=local(x,z)
 if(u<left||d>end)return null
 if(u>=-1.53&&u<=7&&d>=lowerStart&&d<lowerEnd){
  const p=(d-lowerStart)/lowerRun
  return low+(tread?Math.floor(p)+1:p)*lowerRise
 }
 if(d<start)return null
 const q=progress(u,d)
 if(q<start)return null
 return tread?landing+Math.min(steps,Math.floor((q-start)/run)+1)*rise+.006:ramp(q)
}
export function gradePastora(adjust,height,spacing){
 // Retirar solo la tierra que sobresaldría entre las losas junto al torreón.
 for(let x=-110;x<=-84;x+=spacing)for(let z=-440;z<=-416;z+=spacing){
  const [s,t]=terraceUV(x,z)
  if(s>=-4&&s<=16.3&&t>3.1&&t<15){
   adjust(x,z,Math.min(height(x,z),terraceLevel(s,t)-(t<7?.47:.12)-Math.min(.32,Math.max(0,-2-s)*.47)))
  }
 }
 for(let x=-96;x<=-58;x+=spacing)for(let z=-430;z<=-384;z+=spacing){
  const [u,d]=local(x,z)
  if(d>end+1.45||u<left-2||u>18)continue
  const q=progress(u,d)
  if(d<lowerStart-1.4&&d>-47&&u<9){
   adjust(x,z,Math.min(low-.05,height(x,z)))
   continue
  }
  const blend=Math.max(0,Math.min(1,(17-u)/6,(d+30)/3))
  const pad=low+Math.max(0,Math.min(1,(d-lowerStart)/(lowerEnd-lowerStart)))*(landing-low)
  const plane=q>start?Math.max(landing,ramp(q)-.16):pad
  const skirt=q>start-2.8&&u>10?Math.min(plane,landing+Math.max(0,q-start)*rise/run-.18):plane
  const target=skirt-.05-(d>=lowerStart-1.6&&d<lowerEnd-1 ? .16 : 0)
  if(q>=start||q>start-2.8&&u>10)adjust(x,z,target)
  else if(blend>0)adjust(x,z,height(x,z)*(1-blend)+blend*target)
 }
}
// Retranquear la parcela 726 hasta la cara interior del lienzo con la reja
// y la fachada encalada que remata la escalera por la derecha.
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
  c.fillStyle='#a18c6e';c.fillRect(0,0,768,768)
  // Mampuestos de caliza con juntas irregulares, desconchones y manchas.
  for(let row=0;row<32;row++){
   let x=-r()*57
   while(x<768){
    const w=12+45*r(),h=19+9*r(),y=row*24+r()*5
    c.fillStyle='hsl('+(30+13*r())+' '+(15+17*r())+'% '+(58+r()*24)+'%)'
    c.beginPath()
    for(const [a,b] of [[.06,.1],[.5,0],[.85,.06],[1,.27],[.96,.79],[.81,.95],[.14,1],[0,.66]])
     c.lineTo(x+a*w+r()*4,y+b*h+r()*5)
    c.closePath();c.fill()
    x+=w-.7
   }
  }
  for(let i=0;i<1300;i++){
   c.fillStyle=r()<.5?'#6443220e':'#fffee31b'
   c.beginPath();c.ellipse(768*r(),768*r(),r()*36,r()*49,r()*PI,0,2*PI);c.fill()
  }
  for(let i=0;i<56000;i++){
   c.fillStyle=r()<.5?'#51392150':'#fff9de73'
   c.fillRect(r()*768,r()*768,1+r()*3,1+r()*3)
  }
 },1)
}
function buildSalada(ctx,meshes,rubble,merlon){
 const {scene,height,piece,frame,block,poly,lanes,tube,cone,paintTex,stones}=ctx
 const cream=0xfff9ea,iron=0x292a28,ashlar=0xcab088
 const slabs=paintTex(512,c=>{
  c.fillStyle='#958879';c.fillRect(0,0,512,512)
  for(let i=0;i<6;i++)for(let j=0;j<8;j++){
   c.fillStyle=['#d0bcaa','#c3b4a1','#ddcdb9','#c9b9a7','#d7c7b5'][(i*3+j*j+i*j)%5]
   c.fillRect(i*512/6+.65,j*64+.65,512/6-1.3,62.7)
  }
 },1)
 showPavement(ctx,meshes,slabs)
 const pad=[[-3.4,-41],[9.4,-41],[10,-28],[10.9,-22],[13,-13],[16.4,-1.45],[-3.4,-1.45]].map(p=>at(...p))
 const surface=tiledSurface(ctx,[square,upper],stones,i=>i ? .043 : .038,[-90,-407],[UX,UZ])
 const tiles=tiledSurface(ctx,[pad],slabs,.042,[-90,-407],[UX,UZ])
 tiles.name='Losas de la terraza';meshes.push(tiles)
 surface.name='Rellano de la Fuente Salada';meshes.push(surface)
 const riverStone=paintTex(512,c=>{
  let seed=814,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#a89c87';c.fillRect(0,0,512,512)
  for(let i=0;i<32;i++)for(let j=-1;j<24;j++){
   const x=(j+.5*(i%2))*512/24+5*r(),y=6+i*16+5*r(),w=7+5*r(),h=5+3*r(),a=r()*1.5-.75
   c.fillStyle='hsl('+(24+20*r())+' '+(5+r()*14)+'% '+(49+r()*35)+'%)'
   c.beginPath();c.ellipse(x,y,w,h,a,0,2*PI);c.fill()
   c.fillStyle='#fff7e446';c.beginPath();c.ellipse(x,y-2,w*.69,h*.45,a,0,2*PI);c.fill()
  }
  for(let i=0;i<19000;i++){
   c.fillStyle=r()<.5?'#402d1c42':'#fffdf445'
   c.fillRect(r()*512,r()*512,1+r()*3,1+r()*3)
  }
 },1)
 const walls=[],caps=[],stair=[],edges=[],lips=[]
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
 function slab(p,level){
  const top=typeof level==='number'?p.map(()=>level):level
  for(const [i,A] of p.entries()){
   const j=(i+1)%p.length,B=p[j],w=hypot(B[0]-A[0],B[1]-A[1])
   const v=[A,B,B,A],h=[-12,-12,top[j],top[i]]
   for(const k of [0,1,2,0,2,3])
    walls.push(...xyz(v[k],h[k]),(k===1||k===2?w:0)/5.2,h[k]/5.2)
  }
  for(const tri of T.ShapeUtils.triangulateShape(p.map(v=>new T.Vector2(...v)),[]))
   for(const i of tri)caps.push(...xyz(p[i],top[i]),p[i][0]/3,p[i][1]/3)
  poly(p,.19,[],true,'Muralla de la Fuente Salada')
 }
 // La coronación baja desde la puerta, deja ver los tejados y vuelve a
 // elevarse en el lienzo almenado. Mantener el contorno OSM a ras del suelo.
 const wall=arcoWall.slice()
 const A=arcoWall[14],B=arcoWall[15]
 const between=f=>[A[0]+f*(B[0]-A[0]),A[1]+f*(B[1]-A[1])]
 wall.splice(15,0,between(.56),between(.82),between(.96))
 // El lienzo sube antes de la primera almena. El cubo final queda más bajo.
 wall.splice(12,0,[-96.5,-434.7])
 slab(wall,[5.93,4.7,3.8,2.4,1.22,2.94,2.94,.51,.51,.51,.51,.51,2.94,2.94,2.94,1.18,2.38,4.32,5.77,5.88,5.92])
 const localBox=frame(CX,CZ,YAW,0)
 const rect=(u,v,d,e)=>[[u,d],[v,d],[v,e],[u,e]].map(p=>at(...p))
 // Un único vano de rejería entre dos pilares con caperuza (fotos 1, 2 y 3).
 slab(rect(3.12,6.91,-1.5,-.82),5.87)
 for(const u of [3.45,6.59])merlon(...at(u,-1.18),5.86,.51,.93,YAW,true)
 for(let j=0;j<=21;j++){
  const u=3.68+j*.128
  localBox(u,6.32,1.14,.026,.99,.029,iron)
  localBox(u,6.84,1.14,.042,.08,.042,iron)
 }
 for(const y of [5.96,6.74])localBox(5.02,y,1.14,2.94,.04,.05,iron)
 // Casa encalada que cierra la vuelta de la escalera. Tejado de teja curva,
 // zócalo gris, recercados de albero y farol junto al encuentro con el muro.
 const lime=0xfffdf7,ochre=0xc28b3a
 const b=localBox
 b(11.92,-1.77,1.16,10.06,10.36,.63,lime)
 b(11.92,-4.43,1.51,10.06,3.8,.084,0xacb0b2)
 b(11.92,3.34,1.42,10.14,.18,.52,0xd7d1bf)
 b(11.92,3.46,1.46,10.18,.09,.63,0xfffcf4)
 for(let j=0;j<57;j++){
  const [x,z]=at(6.96+j*.177,-.16)
  piece(tube,x,3.97,z,.206,3.51,.196,[0x614932,0x775139,0x71523a,0x916948,0x684934][j%5],YAW,-1.125)
 }
 for(const u of [8.52,10.86,13.2]){
  b(u,1.91,1.508,1.21,1.54,.088,ochre)
  b(u,1.91,1.56,.91,1.27,.05,0xb2b1ab)
  for(const s of [-1,1])b(u+s*.24,1.91,1.608,.4,1.19,.05,0x747370)
  for(let k=-2;k<=2;k++)b(u+k*.183,1.91,1.65,.029,1.3,.032,0x484441)
  for(const y of [1.73,2.33])b(u,y,1.65,.94,.031,.034,0x484441)
  const door=u===10.86,h=door?2.54:1.46,y=-.79-h/2
  b(u,y,1.58,door?1.52:1.04,h,.08,0x53453b)
  b(u,y,1.64,door?1.4:.94,h-.11,.048,door?0x786252:0xd9d3c7)
  const n=door?10:7
  for(let j=0;j<=n;j++)b(u+(j-n/2)*.14,y,1.7,.031,h+.075,.036,iron)
  for(const v of [y-h*.49,y,y+h*.49])b(u,v,1.69,n*.14+.06,.045,.055,iron)
  if(door){
   b(u,-.68,1.63,1.82,.095,.46,ochre)
   b(u,-.75,1.65,1.76,.062,.5,cream)
  }
 }
 b(7.08,2.82,1.87,.052,.054,.83,iron)
 b(7.08,2.66,2.21,.04,.31,.04,iron)
 b(7.08,2.3,2.21,.26,.43,.26,lit(0xf6d398,'sconce'))
 for(const h of [2.07,2.54])b(7.08,h,2.21,.37,.056,.37,iron)
 for(const s of [-1,1])for(const t of [-1,1])b(7.08+.132*s,2.3,2.21+.132*t,.035,.43,.035,iron)
 piece(cone,...xyz(at(7.08,-2.21),2.65),.49,.22,.49,iron)
 poly(rect(6.91,16.96,-1.55,-.84),.19,[],true,'Casa de Salada')
 // Las tabicas y la huella comparten exactamente la arista que quiebra
 // hacia la casa. Se conservan las mismas coordenadas de textura en el giro.
 function tread(A,B,y,h){
  const pos=(p,l)=>xyz(at(...p),l)
  for(let j=1;j<A.length;j++){
   const a=A[j-1],b=A[j],c=B[j],d=B[j-1]
   const w=hypot(a[0]-b[0],a[1]-b[1])
   for(const p of [a,b,c,a,c,d])stair.push(...pos(p,y),p[0]/2.55,p[1]/2.55)
   quad(lips,pos(a,y-.054),pos(b,y-.054),pos(b,y+.003),pos(a,y+.003),w/2.5,.024,0,y/2)
   quad(edges,pos(a,y-h-.012),pos(b,y-h-.012),pos(b,y-.054),pos(a,y-.054),w/2.5,h/2.5,y*.27,y*.31)
  }
 }
 for(let i=0;i<steps;i++){
  const q=start+i*run,y=landing+(i+1)*rise
  tread(contour(q),contour(q+run),y,rise)
  if(i<14)b(.17,y-.106,-q-run/2,.072,.221,run+.012,0xb4a38d)
 }
 for(let i=0;i<lowerCount;i++){
  const d=lowerStart+i*lowerRun,y=low+(i+1)*lowerRise
  b(2.735,y-.255,-d-lowerRun/2,8.53,.51,lowerRun+.002,0xe0d4c3)
 }
 lanes.reserve(stairRing,'Escalera')
 lanes.reserve(lowerRing,'Escalera')
 // Tramo largo con las almenas piramidales a ambos lados del escudo.
 const angle=atan2(-.747,1),base=frame(-88.1,-428.74,angle,2.94)
 base(0,.52,0,18.3,1.05,.7,0xe3cd9f)
 for(const i of [-4,-3,-2,-1,1,2,3,4]){
  const t=i*2.08
  merlon(-88.1+cos(angle)*t,-428.74-sin(angle)*t,3.97,.92,1.45,angle)
 }
 // El tramo que asoma por encima de la terraza sigue el quiebro del adarve.
 const turnAngle=atan2(-4.71,4.45)
 const corner=frame(-79.55,-422.16,turnAngle,2.94)
 for(let i=0;i<4;i++){
  const t=.24+i*1.52
  corner(t,-.22*t,.04,1.52,1.38+.16*t,.51,0xd3be95)
  merlon(-79.55+cos(turnAngle)*t,-422.16-sin(turnAngle)*t,3.59-.14*t,.73,1.11,turnAngle)
 }
 base(0,1.28,0,2.07,.75,.9,ashlar)
 base(0,1.85,0,1.25,.42,.76,ashlar)
 base(0,2.19,0,.67,.29,.61,ashlar)
 base(0,.98,.48,.42,.61,.09,cream)
 base(0,.98,.54,.24,.31,.06,0x697885)
 // Franja de mampostería sobre el agua y respiraderos junto al arranque.
 const wallAngle=atan2(-18.67,12.8)
 const gateSide=frame(-75.1,-417.45,wallAngle,0)
 // Ventana de medio punto y pequeño respiradero debajo (fotos 1 y 3).
 const wx=9.35,wy=-1.98
 gateSide(wx,wy-.36,.025,1.36,.74,.069,0x342c28)
 for(let j=-10;j<=10;j++){
  const t=j*.064,h=.68*sqrt(1-(t/.68)**2)
  gateSide(wx+t,wy+h/2,.028,.067,h+.012,.071,0x342c28)
  if(j%2===0)gateSide(wx+t,wy+(h-.73)/2,.098,.026,h+.73,.038,0x918575)
 }
 for(let i=0;i<17;i++){
  const t=(i+.5)*PI/17
  gateSide(wx+.758*cos(t),wy+.758*sin(t),.042,.16,.135,.108,i%2?0xa38c71:0xbba589,t)
 }
 for(const v of [-.68,-.21,.2])gateSide(wx,wy+v,.111,v>0?1.26:1.37,.029,.035,0x918575)
 gateSide(wx,wy-1.93,.035,.59,.78,.08,0x473b30)
 for(let k=-2;k<=2;k++)gateSide(wx+k*.115,wy-1.93,.099,.022,.78,.039,iron)
 for(const h of [-2.26,-1.85,-1.57])gateSide(wx,wy+h,.109,.6,.025,.038,iron)
 // Dos pilas encaladas a distinta cota. El pilar con el marco de medio
 // punto separa el último compartimento, como en las fotos 2 y 3.
 function fountain(x,z,a,length,n,y,divider=false){
  const f=frame(x,z,a,y)
  f(0,-.8,.74,length,1.52,1.46,0xeae3d8)
  f(0,.41,.19,length,1.12,.42,cream)
  f(0,.97,.18,length+.04,.07,.45,0xf6f1e7)
  f(0,.23,1.36,length,.57,.19,cream)
  f(0,.52,1.36,length+.03,.05,.22,0xe6ded0)
  f(0,.32,.82,length-.18,.12,1.03,0x86afa9)
  const split=length/2-2.03
  for(const u of [-length/2+.1,length/2-.1,...(divider?[split]:[])])
   f(u,.23,.82,.2,.61,1.22,cream)
  for(let j=0;j<n;j++){
   const u=length*((j+.5)/n-.5)
   f(u,.765,.455,.079,.077,.224,0x454239)
   f(u,.57,.618,.024,.388,.024,0xc0e5e0,0)
   f(u,.739,.592,.035,.043,.09,0xbfdce2)
   f(u,.388,.62,.21,.014,.087,cream)
  }
  if(divider){
   for(const s of [-1,1])f(split+s*.403,1.51,.18,.184,1.25,.39,cream)
   f(split,1.51,.07,.64,1.25,.18,0x9a9384)
   for(let i=0;i<15;i++){
    const t=(i+.5)*PI/15
    f(split+.402*cos(t),2.13+.402*sin(t),.18,.19,.115,.39,cream,t)
    f(split+.16*cos(t),2.13+.16*sin(t),.07,.338,.076,.18,0x9a9384,t)
   }
  }
  block(x+sin(a)*.74,z+cos(a)*.74,length,1.48,a,'Fuente Salada')
 }
 fountain(-86.68,-427.02,atan2(-7.29,10.73),16.4,8,low)
 fountain(...at(-3.17,-22.49),wallAngle,8.05,4,landing,true)
 const bench=(x,z,a)=>{
  const f=frame(x,z,a)
  f(0,.49,0,1.77,.16,.51,cream)
  for(const u of [-.74,.74])f(u,.2,0,.24,.53,.49,0xf5ebda)
  block(x,z,1.77,.51,a,'Banco de Salada')
 }
 bench(-79.25,-419.92,angle)
 // Banco y atril inclinado en el rellano, dejando libre el paso del patinete.
 bench(...at(1.48,-22.65),YAW)
 const [px,pz]=at(3.21,-22.66),lectern=frame(px,pz,YAW)
 lectern(0,.38,0,.61,.85,.58,0xd4c0a3)
 const tilted=(y,z,w,h,d,c)=>piece(ctx.unit,px+DX*z,landing+y,pz+DZ*z,w,h,d,c,YAW,.38)
 tilted(.92,0,1.14,.073,.77,0x424945)
 for(let i=0;i<7;i++)tilted(.96+i*.031-.1,-.28+i*.078,i===6?.87:.65,.01,.021,0xbeb9a3)
 block(px,pz,.76,.62,YAW,'Atril de la Pastora')
 // Fotos 4 y 5. Tableros de madera, sillas metálicas de varios colores,
 // tiestos de sobremesa y parasoles de ocho paños con varillas radiales.
 const pot=new T.CylinderGeometry(.5,.345,1,12)
 function planter(x,z,y,s){
  piece(pot,x,y+.305*s,z,.429*s,.52*s,.429*s,cream)
  piece(tube,x,y+.482*s,z,.426*s,.07*s,.426*s,cream)
  for(let j=-1;j<=1;j++)piece(ctx.ball,x+j*.093*s,y+(.856-.12*Math.abs(j))*s,z,.165*s,.39*s,.198*s,j?0x435936:0x344829)
 }
 const colors=[0x67998a,0x497e83,0x262b2c,0xeee8da,0xb37830,0x94afa3]
 // En la foto de noviembre no hay parasoles desplegados. El pasillo frente
 // a los pilones queda despejado hasta los escalones de la Pastora.
 for(const [i,s] of [2.2,5.4,8.6].entries())for(const t of [6.92,8.82]){
  const [x,z]=saladaPoint(s,t),y=terraceLevel(s,t),f=frame(x,z,az,y)
  block(x,z,1.83,.91,az,'Terraza de El Show')
  piece(tube,x,y+.413,z,.092,.77,.092,iron)
  f(0,.095,0,.5,.065,.51,iron)
  f(0,.82,0,.96,.072,.84,0x714832)
  f(0,.78,0,.92,.032,.8,iron)
  planter(x,z,y+.86,.239)
  for(const k of [-1,1]){
   const seat=colors[(i*2+(k>0?1:0)+(t>8?2:0))%colors.length]
   f(k*.693,.48,0,.412,.058,.451,seat)
   for(const s of [-1,1]){
    f(k*.88,.475,s*.185,.035,.94,.037,seat)
    f(k*.51,.25,s*.185,.035,.49,.037,seat)
    f(k*.69,.28,s*.185,.37,.025,.023,seat)
   }
   f(k*.88,.945,0,.04,.05,.403,seat)
   f(k*.88,.774,0,.04,.29,.26,seat)
  }
 }
 for(const s of [-1.4,11.3]){
  const [x,z]=saladaPoint(s,6)
  planter(x,z,terraceLevel(s,6),.94);block(x,z,.44,.44,az,'Maceta de la terraza')
 }
 mesh(walls,'Muralla de la Fuente Salada',rubble,0xfff5e1)
 mesh(caps,'Coronación de Salada',rubble,0xcbbb9b)
 mesh(stair,'Empedrado de la Pastora',riverStone,0xfffcf4)
 mesh(edges,'Tabicas de la Pastora',riverStone,0xd2c9bc)
 mesh(lips,'Cantos de la Pastora',rubble,0xffefdc)
}
