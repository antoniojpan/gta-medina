// Convento de Jesús, María y José (Las Descalzas · Monjas de Arriba),
// su plazuela y el acceso por Calle Alarcón hasta la Puerta del Sol.
// Geometría de apoyo tomada de OpenStreetMap (way 1049395487 y alrededores)
// y de la huella 372 del Catastro. El convento no tiene interior visitable.
import * as T from 'three'
import {tiledSurface} from './sanjuan.js'

const {PI,sin,cos,atan2,hypot,min,max}=Math

// Corredor peatonal de Calle Alarcón desde la plazuela hasta más allá de la puerta.
export const corredor=[
 [161.41,-272.9],[161.5,-273.1],[175.04,-307.63],[175.16,-308.01],[176.61,-313.7],
 [176.67,-313.96],[177.55,-319.2],[177.55,-319.23],[178.14,-322.98],[179.28,-326.96],
 [181.47,-331.5],[183.72,-334.94],[185.28,-337.16],[187.53,-339.78],[187.54,-339.79],
 [194.94,-348.42],[195.55,-349.51],[195.7,-350.74],[195.36,-351.95],[194.59,-352.93],
 [193.5,-353.54],[192.27,-353.69],[191.06,-353.35],[190.08,-352.58],[182.68,-343.96],
 [180.33,-341.22],[180.13,-340.97],[178.45,-338.58],[178.39,-338.49],[176,-334.83],
 [175.8,-334.47],[173.4,-329.49],[173.2,-328.98],[171.93,-324.55],[171.85,-324.17],
 [171.23,-320.24],[170.38,-315.15],[169.01,-309.78],[155.58,-275.54],[154.49,-273.23],
 [154.18,-272.02],[154.37,-270.78],[155.01,-269.71],[156.01,-268.97],[157.22,-268.66],
 [158.46,-268.85],[159.53,-269.49],[160.27,-270.49]
]
export const explanada=[
 [189.1,-341.9],[188.8,-343.43],[187.93,-344.73],[186.63,-345.6],[185.1,-345.9],
 [183.57,-345.6],[182.27,-344.73],[181.4,-343.43],[181.1,-341.9],[181.4,-340.37],
 [182.27,-339.07],[183.57,-338.2],[185.1,-337.9],[186.63,-338.2],[187.93,-339.07],
 [188.8,-340.4]
]
export const plazaDescalzas=[
 [177.25,-258.92],[162.47,-241.29],[157.38,-271.86],[158.52,-274.27],
 [161.01,-273.17],[169.09,-268.65],[167.95,-266.84],[175.21,-260.67]
]
// Aceras que cosen la plazuela, el corredor y la fachada noroeste con las calles.
export const apronNW=[
 [151.56,-219.63],[151.71,-219.47],[151.4,-219.65],[150.75,-219.42],[149.82,-218.35],
 [149.79,-217.7],[150.12,-217.15],[155.1,-212.64],[160.11,-206.08],[163.23,-200.9],
 [163.62,-200.52],[164.14,-200.37],[164.67,-200.49],[165.08,-200.84],[165.88,-202.19],
 [165.84,-202.69],[165.32,-203.39],[166.11,-204.52],[167.7,-202.87],[155.56,-215.5]
]
export const apronsDescalzas=[
 apronNW,
 [[168.26,-273],[167.89,-272.18],[168.3,-270.65],[168.75,-270],[171.34,-273]],
 [[163.87,-271.57],[163.85,-273],[161.43,-272.94]],
 [[168.13,-290],[165.28,-282.75],[168.52,-290]],
 [[153.63,-273],[155.84,-260],[159.35,-260],[157.9,-268.76],[157.22,-268.66],[156.01,-268.97],
  [155.01,-269.71],[154.37,-270.78],[154.18,-272.02],[154.49,-273.23],[155.58,-275.54],
  [160,-286],[152,-286],[152,-273]]
]
// Edificio al norte de la plazuela, ausente del recorte antiguo de barrio.json.
export const casasDescalzas=[[
 [[212.54,-304.04],[203.42,-312.89],[192.27,-299.71],[176.17,-307.15],
  [161.01,-273.17],[161.31,-273.0],[185.82,-273.0]],
 [0,1,2,3,4,5,6],2,[],801
]]
// Muros de la ciudad que parten de la Puerta del Sol.
const muros=[
 [[183.68,-334.4],[184.21,-333.16],[193.48,-326.37],[207.48,-318.55],[220.04,-306.89]],
 [[178.1,-341.86],[176.62,-343.72],[174.31,-352.5],[170,-359.28]]
]
const puerta=[
 [178.92,-342.59],[178.1,-341.86],[176.94,-340.84],[183.68,-334.4],[185.58,-336.1]
]

export const plazuelaDescalzas=['Plazuela de las Descalzas',166,-250]
export const conventoDescalzas=['Convento de las Descalzas · Monjas de Arriba',165.8,-252.5]
export const puertaDelSol=['Puerta del Sol',179.2,-333.5]

// Diez cañones de bronce apoyados en las dos fachadas del convento.
const fachadaSW=[[149.7,-221.6],[158.1,-233.8],[163.3,-240.6],[178.1,-258.2]]
const fachadaNO=[[167.7,-202.9],[155.6,-215.5]]
export const descalzasCannons=[]

function inside(poly,x,z){
 let hit=false
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const [a,b]=poly[i],[c,d]=poly[j]
  if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))hit=!hit
 }
 return hit
}
export function descalzasStreetName(x,z){
 if(hypot(x-181.26,z+338.5)<10||inside(explanada,x,z))return 'Puerta del Sol'
 if(inside(corredor,x,z))return 'Calle Alarcón'
 return ''
}
export function descalzasMap(c,line,full){
 for(const [p,fill] of [[corredor,'#fff9e2'],[explanada,'#fff9e2']]){
  c.beginPath();line(p);c.fillStyle=fill;c.fill();c.strokeStyle='#b9a37e';c.lineWidth=.55;c.stroke()
 }
 c.beginPath();line(puerta);c.fillStyle='#cfb99a';c.fill();c.strokeStyle='#917b60';c.lineWidth=.5;c.stroke()
 c.strokeStyle='#b6a58c';c.lineWidth=1.6
 for(const w of muros){line(w);c.stroke()}
}
export function onDescalzas(x,z){
 return inside(plazaDescalzas,x,z)||inside(corredor,x,z)||inside(explanada,x,z)||
  hypot(x-181.26,z+338.5)<14
}

function pavingTexture(paintTex){
 let seed=44127
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 return paintTex(512,c=>{
  c.fillStyle='#9f9482';c.fillRect(0,0,512,512)
  const rows=12,cols=10,w=512/cols,h=512/rows
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const x=(i+(j%2)*.5)*w,y=j*h
   c.fillStyle=`hsl(${34+rand()*8} ${14+rand()*8}% ${62+rand()*12}%)`
   c.fillRect(x+1.5,y+1.5,w-3,h-3)
   c.fillStyle='#fff8e055';c.fillRect(x+2,y+2,w-4,1.2)
   c.fillStyle='#4e433633';c.fillRect(x+2,y+h-3,w-4,1.5)
  }
  for(let i=0;i<8000;i++){
   c.fillStyle=rand()<.5?'#fff8e12e':'#4c40332b'
   c.fillRect(rand()*512,rand()*512,1+rand()*1.6,1+rand()*1.2)
  }
 },1)
}
function roadTexture(paintTex){
 let seed=51839
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 return paintTex(512,c=>{
  c.fillStyle='#878078';c.fillRect(0,0,512,512)
  for(let j=0;j<20;j++)for(let i=0;i<16;i++){
   const x=(i+(j%2)*.5)*32,y=j*25.6
   c.fillStyle=`hsl(${30+rand()*12} ${4+rand()*5}% ${48+rand()*12}%)`
   c.fillRect(x+1,y+1,30,23.6)
  }
  for(let i=0;i<9000;i++){
   c.fillStyle=rand()<.5?'#fff6df24':'#3c342b2e'
   c.fillRect(rand()*512,rand()*512,1+rand()*1.5,1+rand()*1.4)
  }
 },1)
}

function buildConvent(ctx,meshes){
 const {scene,height,paintTex,piece,unit,tube,ball,cone,block,poly,streetSign,descalzasTop}=ctx
 const white=0xf7f4ec,cream=0xeee6d5,stone=0xbfb19b,dark=0x3a3029,iron=0x26282a,
  wood=0x5b3828,bronze=0x5a6154,patina=0x6f7b65,clay=0xa45a3d
 function edgeFrame(A,B){
  const dx=B[0]-A[0],dz=B[1]-A[1],L=hypot(dx,dz),ux=dx/L,uz=dz/L
  // Normal exterior comprobada contra la huella 372 (lado 1 = fuera).
  const nx=uz,nz=-ux,yaw=atan2(-uz,ux)
  const at=(u,d)=>[A[0]+ux*u+nx*d,A[1]+uz*u+nz*d]
  const box=(u,v,d,w,h,l,c,tilt=0,roll=0)=>{const [x,z]=at(u,d);piece(unit,x,v,z,w,h,l,c,yaw,tilt,roll)}
  return {L,ux,uz,nx,nz,yaw,at,box}
 }
 function facade(A,B,{doors=[],cannonUs=[]}){
  const f=edgeFrame(A,B),{L,at,box,yaw}=f
  const samples=[]
  for(let i=0;i<=Math.ceil(L/2);i++){const [x,z]=at(L*i/Math.ceil(L/2),0);samples.push(height(x,z))}
  const bottom=min(...samples)-.75,top=descalzasTop??(max(...samples)+7.05)
  // Enfoscado blanco sobre el muro existente del Catastro.
  box(L/2,(bottom+top)/2,.04,L+.1,top-bottom,.16,white)
  box(L/2,bottom+ .48,.135,L+.12,.96,.12,stone)
  for(let u=0;u<=L;u+=3.9)box(u,top-.38,.14,.32,.76,.24,cream)
  box(L/2,top-.22,.18,L+.35,.32,.42,cream)
  box(L/2,top-.02,.28,L+.5,.14,.66,clay)
  for(let u=.6;u<L;u+=3.86)box(u,(bottom+top)/2,.13,.18,top-bottom,.16,cream)
  // Ventanas de clausura con reja y recercado de piedra.
  const winStep=4.6,rows=[]
  for(let v=bottom+2.35;v+1.05<top-.55;v+=3.05)rows.push(v)
  for(let u=2.3;u<L-1.5;u+=winStep){
   const blocked=doors.some(d=>Math.abs(u-d.at)<1.7)
   if(blocked)continue
   for(const v of rows){
    if(v+1.1>top)continue
    box(u,v,.136,1.04,1.68,.1,cream)
    box(u,v,.188,.78,1.38,.06,0x3b3934)
    for(let k=-3;k<=3;k++)box(u+k*.113,v,.226,.032,1.4,.032,iron)
    for(const k of [-.45,0,.45])box(u,v+k,.232,.8,.03,.03,iron)
    box(u,v-.92,.19,1.25,.12,.27,stone)
    box(u,v+.94,.2,1.18,.13,.24,stone)
   }
  }
  // Portones de madera con jambas y dintel de piedra.
  for(const door of doors){
   const u=door.at,w=door.w||1.32,h=2.55,v=bottom+1.35
   box(u,v+h/2,.15,w+.52,h+.38,.26,stone)
   box(u,v+h/2,.25,w,h,.12,wood)
   box(u,v,.29,.035,h,.04,dark)
   for(let k=-3;k<=3;k++)box(u+k*w/8,v,.305,.026,h*.94,.03,dark)
   for(const y of [v-h*.3,v+h*.25])box(u,y,.32,w*.9,.05,.035,0x2c211a)
   box(u,v+h*.05,.34,.06,.12,.04,0xc6a35a)
   for(const s of [-1,1]){
    box(u+s*(w/2+.34),v+h/2,.16,.34,h+.42,.24,stone)
    box(u+s*(w/2+.34),v+h+.24,.2,.48,.24,.32,cream)
   }
  }
  // Hilera de cañones antiguos apoyados contra la pared.
  for(const u of cannonUs){
   if(u<.7||u>L-.7)continue
   const [wx,wz]=at(u,.36),by=height(wx,wz)
   descalzasCannons.push([wx,wz])
   const cc=cos(yaw),ss=sin(yaw),hw=.3,hd=.28
   poly([[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]].map(([a,b])=>[wx+cc*a+ss*b,wz-ss*a+cc*b]),.1,[],true,'Cañón del convento')
   // Cureña y ruedas de madera.
   box(u,by+.32,.42,1.08,.2,.6,0x4d3427)
   box(u,by+.44,.62,.62,.24,.28,0x573a2b)
   for(const s of [-1,1]){
    const [rx,rz]=at(u+s*.49,.42)
    piece(tube,rx,by+.41,rz,.74,.12,.74,0x5a3b2b,yaw,0,PI/2)
    piece(tube,rx,by+.41,rz,.2,.15,.2,iron,yaw,0,PI/2)
   }
   // Tubo de bronce inclinado hacia el muro: cureña separada y boca junto a la pared.
   const Lb=2.35,tilt=.16,dBreech=.44,yBreech=by+.74
   const axis=s=>{
    const d=dBreech-s*Lb*sin(tilt),[x,z]=at(u,d)
    return [x,yBreech+s*Lb*cos(tilt),z]
   }
   const tubeAt=(s,w,l,c,g=tube)=>piece(g,...axis(s),w,l,w,c,yaw,tilt)
   tubeAt(.5,.38,Lb,bronze)
   for(const s of [.28,.52,.76])tubeAt(s,.44,.085,patina)
   tubeAt(1.03,.53,.24,0x4b5548)
   tubeAt(1.135,.34,.05,0x181a19)
   tubeAt(-.045,.34,.32,patina,ball)
   // Muñones.
   const [tx,ty,tz]=axis(.6)
   for(const s of [-1,1])piece(tube,tx+cc*s*.24,ty,tz-ss*s*.24,.16,.2,.16,patina,yaw,0,PI/2)
  }
  return {f,bottom,top}
 }
 facade(fachadaSW[0],fachadaSW[1],{cannonUs:[.95,9.2],doors:[{at:4.6,w:1.25}]})
 facade(fachadaSW[1],fachadaSW[2],{cannonUs:[4.6]})
 facade(fachadaSW[2],fachadaSW[3],{cannonUs:[1.15,4.5,13.7,18.4],doors:[{at:7.6,w:1.65}]})
 facade(fachadaNO[0],fachadaNO[1],{cannonUs:[.95,8.7,13.8],doors:[{at:11.1,w:1.2}]})
 // Cúpula ochavada de la iglesia conventual, sobre la cubierta del bloque.
 {
  const [dx,dz]=[174.2,-247],roofTop=descalzasTop??(height(dx,dz)+6.85)
  const base=roofTop-1.2,drumH=9
  const group=new T.Group();group.name='Cúpula de las Descalzas';scene.add(group)
  const wallMat=new T.MeshLambertMaterial({color:white})
  const drum=new T.Mesh(new T.CylinderGeometry(3.55,3.7,drumH,16),wallMat)
  drum.position.set(dx,base+drumH/2,dz);drum.castShadow=drum.receiveShadow=true;group.add(drum)
  const ringMat=new T.MeshLambertMaterial({color:cream})
  for(const y of [base+.35,base+drumH-.3,base+drumH-4.6]){
   const ring=new T.Mesh(new T.CylinderGeometry(3.86,3.86,y===base+.35?.34:.24,16),ringMat)
   ring.position.set(dx,y,dz);group.add(ring)
  }
  // Dos niveles de huecos entre los paños de la torre.
  for(let i=0;i<8;i++){
   const a=i*PI/4+PI/8
   for(const [y,w,h] of [[base+drumH-2.3,.68,1.7],[base+drumH-5.9,.6,1.25]]){
    const px=dx+cos(a)*3.63,pz=dz+sin(a)*3.63,yawW=-a-PI/2
    piece(unit,px,y,pz,w,h,.12,0x3d3a35,yawW)
    piece(unit,dx+cos(a)*3.73,y-h/2-.08,dz+sin(a)*3.73,w+.24,.13,.26,cream,yawW)
    piece(unit,dx+cos(a)*3.7,y+h/2+.06,dz+sin(a)*3.7,w+.16,.1,.2,cream,yawW)
   }
  }
  const dome=new T.Mesh(new T.SphereGeometry(3.78,24,12,0,PI*2,0,PI/2),new T.MeshLambertMaterial({color:0xa95f42}))
  dome.scale.y=.78;dome.position.set(dx,base+drumH,dz);dome.castShadow=dome.receiveShadow=true;group.add(dome)
  const lantern=new T.Mesh(new T.CylinderGeometry(.95,1.05,1.55,10),wallMat)
  lantern.position.set(dx,base+drumH+3.55,dz);group.add(lantern)
  for(let i=0;i<8;i++){
   const a=i*PI/4
   piece(unit,dx+cos(a)*1.0,base+drumH+3.65,dz+sin(a)*1.0,.42,.85,.08,0x3d3a35,-a-PI/2)
  }
  piece(cone,dx,base+drumH+5.05,dz,1.55,1.4,1.55,0x8c5b45)
  piece(tube,dx,base+drumH+6.2,dz,.08,1.1,.08,iron)
  piece(unit,dx,base+drumH+6.35,dz,.62,.08,.08,iron)
  piece(ball,dx,base+drumH+6.78,dz,.17,.2,.17,0xd3ad5a)
 }
}

function buildPlaza(ctx,meshes){
 const {scene,height,spacing,paintTex,piece,unit,tube,ball,cone,block,streetSign}=ctx
 const tex=pavingTexture(paintTex)
 const surf=tiledSurface(ctx,[plazaDescalzas,...apronsDescalzas],tex,.037,[0,0],[1,0])
 surf.name='Plazuela de las Descalzas · pavimento';surf.material.color.setHex(0xfff0d5)
 scene.add(surf);meshes.push(surf)
 // Bancos de forja y una farola.
 const iron=0x222629,wood=0x4e3325
 function bench(x,z,yaw){
  block(x,z,2.35,.62,yaw,'Banco de la plazuela')
  const c=cos(yaw),s=sin(yaw),y=height(x,z)
  const put=(u,v,d,w,h,l,col)=>piece(unit,x+c*u+s*d,y+v,z-s*u+c*d,w,h,l,col,yaw)
  for(const d of [-.2,-.09,.02,.13,.24])put(0,.47,d,2.25,.055,.09,wood)
  for(const v of [.66,.84,1.02])put(0,v,-.27,2.3,.07,.06,iron)
  for(const u of [-1.02,1.02])for(const d of [-.2,.2])put(u,.23,d,.06,.46,.06,iron)
 }
 bench(162.6,-260.4,.78)
 bench(170.2,-263.7,PI/2-.35)
 // Farol de forja.
 {
  const x=162.3,z=-256.9,y=height(x,z)
  block(x,z,.28,.28,0,'Farola de las Descalzas')
  for(const [v,w,h] of [[.55,.28,.9],[1.12,.2,.28],[2.2,.11,2.25],[3.3,.23,.08],[3.45,.4,.07],[4.02,.47,.065],[4.11,.3,.12]])
   piece(tube,x,y+v,z,w,h,w,iron)
  piece(tube,x,y+3.72,z,.32,.5,.32,0xffe3a0)
  for(const i of [-1,1])for(const j of [-1,1])piece(unit,x+i*.16,y+3.72,z+j*.16,.035,.52,.035,iron)
  piece(cone,x,y+4.15,z,.52,.3,.52,iron)
 }
 // Dos árboles en alcorque.
 for(const [x,z,r] of [[160.4,-262.9,.62],[169.7,-268.3,.58]]){
  block(x,z,.62,.62,0,'Árbol de las Descalzas')
  const y=height(x,z)
  piece(unit,x,y+.08,z,1.15,.09,1.15,0x594c3e)
  piece(tube,x,y+1.55,z,.23,3.1,.23,0x654a35)
  for(let j=0;j<18;j++){
   const a=j*2.4,rr=r*(.55+.45*cos(j*1.7))
   piece(ball,x+rr*cos(a),y+3.5+sin(j*2.3)*.45,z+rr*sin(a),.95,.8,.95,[0x3f5c33,0x4b6a39,0x36512f][j%3])
  }
 }
}

function buildGate(ctx,meshes){
 const {scene,height,piece,unit,tube,ball,cone,block,streetSign,paintTex}=ctx
 // Marco local de la puerta: u a lo largo del lienzo, d en el sentido del paso.
 const cx=181.26,cz=-338.5
 const ux=.723,uz=.691,nx=-uz,nz=ux // (nx,nz) normal al lienzo
 const yaw=atan2(-uz,ux)
 const at=(u,d)=>[cx+ux*u+nx*d,cz+uz*u+nz*d]
 const baseY=Math.min(height(...at(-3,0)),height(...at(3,0)))-.35
 const put=(u,v,d,w,h,l,c,roll=0)=>piece(unit,at(u,d)[0],baseY+v,at(u,d)[1],w,h,l,c,yaw,0,roll)
 const stone=0xcab99e,cream=0xe6dcc7,dark=0x8d7b64,white=0xf2eee4
 // Estribos y cuerpo superior del arco.
 for(const s of [-1,1]){
  put(s*2.34,2.25,0,1.72,4.9,2.7,white)
  put(s*2.34,.52,0,1.82,1.0,2.78,stone)
  put(s*2.34,4.68,0,1.88,.28,2.82,cream)
  for(let j=0;j<10;j++)put(s*(1.56-j*.028),.2+j*.44,1.37,.32,.34,.07,j%2?cream:stone)
  block(...at(s*2.34,0),1.72,2.7,yaw,'Puerta del Sol')
 }
 // Dovelas del arco de medio punto.
 const R=1.58,spring=2.72
 for(let j=0;j<17;j++){
  const a=j*PI/17,b=(j+1)*PI/17,mid=(a+b)/2
  put(R*cos(mid),spring+R*sin(mid),0,R*PI/17*.96,.48,2.6,j%3?stone:cream,mid+PI/2)
 }
 // Enjutas y remate almenado.
 put(0,4.7,0,6.4,1.05,2.72,white)
 put(0,5.25,0,6.6,.22,2.86,cream)
 put(0,5.4,0,6.4,.12,2.78,stone)
 for(const u of [-2.7,-1.35,0,1.35,2.7])put(u,5.75,0,.62,.62,2.6,white)
 // Cartela con el nombre.
 streetSign('PUERTA DEL SOL',at(0,1.45)[0],baseY+4.58,at(0,1.45)[1],yaw,2.25,'#3a3129')
 // Empedrado del paso y umbral.
 const roadTex=roadTexture(paintTex)
 const pasillo=[[at(-1.55,-1.7)],[at(1.55,-1.7)],[at(1.55,1.7)],[at(-1.55,1.7)]]
 const ring=pasillo.map(([p])=>p)
 const surf=tiledSurface(ctx,[ring],roadTex,.052,[0,0],[1,0])
 surf.name='Paso de la Puerta del Sol';scene.add(surf);meshes.push(surf)
}

function buildWalls(ctx,meshes){
 const {height,piece,unit,ball,block}=ctx
 const stone=0xc4b49a,cream=0xdfd4be
 for(const line of muros){
  for(let i=1;i<line.length;i++){
   const A=line[i-1],B=line[i],dx=B[0]-A[0],dz=B[1]-A[1],L=hypot(dx,dz),ux=dx/L,uz=dz/L
   const yaw=atan2(-uz,ux),seg=Math.max(1,Math.ceil(L/3.6))
   for(let k=0;k<seg;k++){
    const t=(k+.5)/seg,x=A[0]+dx*t,z=A[1]+dz*t,y=Math.min(height(A[0],A[1]),height(B[0],B[1]))- .4
    block(x,z,L/seg+.12,1.15,yaw,'Muralla de la Puerta del Sol')
    piece(unit,x,y+1.35,z,L/seg+.06,3.3,1.05,stone,yaw)
    piece(unit,x,y+3.08,z,L/seg+.12,.28,1.18,cream,yaw)
    // Almenas alternas.
    if(k%2===0)piece(unit,x,y+3.52,z,L/seg*.48,.62,1.08,0xf0eadf,yaw)
   }
  }
 }
}

export function buildDescalzas(ctx){
 const {scene,height,spacing,paintTex,piece,unit}=ctx
 const meshes=[]
 // Pavimento de Calle Alarcón y explanada exterior.
 const road=pavingTexture(paintTex)
 for(const [ring,name,lift] of [[corredor,'Calle Alarcón · pavimento',.049],[explanada,'Puerta del Sol · explanada',.052]]){
  const m=tiledSurface(ctx,[ring],road,lift,[0,0],[1,0])
  m.name=name;m.material.color.setHex(0xe9e0d0);scene.add(m);meshes.push(m)
 }
 buildConvent(ctx,meshes)
 buildPlaza(ctx,meshes)
 buildGate(ctx,meshes)
 buildWalls(ctx,meshes)
 // Una vista de conjunto de la villa alta desde la explanada.
 for(const [x,z,s] of [[187.5,-346.2,1.05],[190.2,-343.5,.8]]){
  const y=height(x,z)
  piece(unit,x,y+.08,z,1.05,.08,1.05,0x5b4f40)
  piece(ctx.tube,x,y+1.15,z,.18,2.2,.18,0x654a35)
  piece(ctx.ball,x,y+2.45,z,.82,.72,.82,0x405d33)
 }
 return meshes
}
