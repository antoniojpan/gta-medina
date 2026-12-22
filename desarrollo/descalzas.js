// Convento de Jesús, María y José (Las Descalzas · Monjas de Arriba),
// su plazuela y el acceso por Calle Alarcón hasta la Puerta del Sol.
// Geometría de apoyo tomada de OpenStreetMap (way 1049395487 y alrededores)
// y de la huella 372 del Catastro. El convento no tiene interior visitable.
import * as T from 'three'
import {tiledSurface} from './sanjuan.js'

const {PI,sin,cos,atan2,hypot,min,max,abs,floor}=Math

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
 // Giro antihorario para que los alzados miren al exterior.
 [[185.82,-273.0],[161.31,-273.0],[161.01,-273.17],[176.17,-307.15],
  [192.27,-299.71],[203.42,-312.89],[212.54,-304.04]],
 [0,1,2,3,4,5,6],2,[],801
]]
// Muros de la ciudad que parten de la Puerta del Sol. El tramo entre
// gateA y gateB coincide con la cuerda del arco de OSM (way 1047701560).
const muros=[
 [[183.68,-334.4],[184.21,-333.16],[193.48,-326.37],[207.48,-318.55],[220.04,-306.89]],
 [[178.1,-341.86],[176.62,-343.72],[174.31,-352.5],[170,-359.28]]
]
const puerta=[
 [178.92,-342.59],[178.1,-341.86],[176.94,-340.84],[183.68,-334.4],[185.58,-336.1]
]
// Plazoleta empedrada a los pies de la Puerta del Sol (OSM 1047701563),
// entre Calle Alarcón, la escalera de la muralla y la casa 801.
export const plazoletaSol=[
 [178.7,-333.1],[176.3,-328.1],[175.0,-323.7],[174.4,-319.7],[173.5,-314.5],
 [172.1,-308.8],[176.2,-307.1],[192.3,-299.7],[203.4,-312.9],[205.2,-315.2]
]
// Franja empedrada entre el borde de la plazoleta y el pie del lienzo este.
export const apronSol=[
 [178.7,-333.1],[183.68,-334.4],[184.21,-333.16],[193.48,-326.37],
 [207.48,-318.55],[205.2,-315.2]
]
// Franja empedrada al pie del lienzo oeste, entre la muralla y Calle Alarcón.
export const apronWB=[
 [178.1,-341.86],[176.62,-343.72],[174.31,-352.5],[170,-359.28],
 [166.62,-357.14],[170.65,-350.9],[173.05,-341.93],[174.97,-339.37]
]
// Escalera ancha en abanico frente a la fachada noroeste de la casa 801.
// Cotas relativas al origen del MDT02 (altitud 259,18 m): 287,75 y 290,35 m.
export const fanSol={cx:198.5,cz:-307.1,rOut:14.6,rIn:5.0,a0:-PI+0.15,a1:-PI/2-0.15,
 steps:12,bottom:28.57,top:31.17}
// Escalera estrecha que sube pegada al lienzo de muralla (OSM 334242001).
const escaleraEstrecha=(()=>{
 const A=[182.35,-332.75],B=[206.18,-316.65],dx=B[0]-A[0],dz=B[1]-A[1],
  L=hypot(dx,dz),ux=dx/L,uz=dz/L,w=2.0,nx=-uz,nz=ux,h=w/2
 return {A,B,ux,uz,w,L,nx,nz,steps:18,bottom:26.92,top:30.42}
})()
export const escaleraSol=[[
 escaleraEstrecha.A[0]+escaleraEstrecha.nx*escaleraEstrecha.w/2,
 escaleraEstrecha.A[1]+escaleraEstrecha.nz*escaleraEstrecha.w/2
],[
 escaleraEstrecha.B[0]+escaleraEstrecha.nx*escaleraEstrecha.w/2,
 escaleraEstrecha.B[1]+escaleraEstrecha.nz*escaleraEstrecha.w/2
],[
 escaleraEstrecha.B[0]-escaleraEstrecha.nx*escaleraEstrecha.w/2,
 escaleraEstrecha.B[1]-escaleraEstrecha.nz*escaleraEstrecha.w/2
],[
 escaleraEstrecha.A[0]-escaleraEstrecha.nx*escaleraEstrecha.w/2,
 escaleraEstrecha.A[1]-escaleraEstrecha.nz*escaleraEstrecha.w/2
]]

export const plazuelaDescalzas=['Plazuela de las Descalzas',166,-250]
export const conventoDescalzas=['Convento de las Descalzas · Monjas de Arriba',165.8,-252.5]
export const puertaDelSol=['Puerta del Sol',171.5,-317.5]

export function gradeDescalzasSol(set,height,spacing){
 // Bajo el abanico y la escalera de la muralla la roca se rebaja para que los
 // peldaños apoyen sin aflorar por encima de la piedra.
 const F=fanSol,E=escaleraEstrecha
 for(let x=178;x<=208;x+=spacing)for(let z=-336;z<=-296;z+=spacing){
  const dx=x-F.cx,dz=z-F.cz,r=hypot(dx,dz),a=atan2(dz,dx)
  if(r<=F.rOut+.35&&a>=F.a0-.06&&a<=F.a1+.06){
   set(x,z,min(height(x,z),F.bottom-.12));continue
  }
  const px=x-E.A[0],pz=z-E.A[1],ss=px*E.ux+pz*E.uz,lat=abs(px*(-E.uz)+pz*E.ux)
  if(ss>=-.6&&ss<=E.L+.6&&lat<=E.w/2+.75){
   const line=E.bottom+(E.top-E.bottom)*Math.max(0,Math.min(1,ss/E.L))
   set(x,z,min(height(x,z),line-.26))
  }
 }
}
export function descalzasFloor(x,z){
 const F=fanSol,dx=x-F.cx,dz=z-F.cz,r=hypot(dx,dz)
 if(r>0&&r<=F.rOut+.02){
  const a=atan2(dz,dx)
  if(a>=F.a0-.015&&a<=F.a1+.015){
   if(r<=F.rIn)return F.top
   const k=min(F.steps-1,max(0,floor((F.rOut-r)/(F.rOut-F.rIn)*F.steps)))
   return F.bottom+(k+1)*(F.top-F.bottom)/F.steps
  }
 }
 const E=escaleraEstrecha,px=x-E.A[0],pz=z-E.A[1],s=px*E.ux+pz*E.uz
 if(s>=0&&s<=E.L){
  const lat=abs(px*(-E.uz)+pz*E.ux)
  if(lat<=E.w/2){
   const k=min(E.steps-1,max(0,floor(s/E.L*E.steps)))
   return E.bottom+(k+1)*(E.top-E.bottom)/E.steps
  }
 }
 return null
}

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
 if(hypot(x-181.26,z+338.5)<10||inside(plazoletaSol,x,z)||inside(apronSol,x,z)||inside(apronWB,x,z)||inside(explanada,x,z))return 'Puerta del Sol'
 if(inside(corredor,x,z))return 'Calle Alarcón'
 return ''
}
export function descalzasMap(c,line,full){
 for(const [p,fill] of [[corredor,'#fff9e2'],[explanada,'#fff9e2'],[plazoletaSol,'#fff4df']]){
  c.beginPath();line(p);c.fillStyle=fill;c.fill();c.strokeStyle='#b9a37e';c.lineWidth=.55;c.stroke()
 }
 c.beginPath();line(puerta);c.fillStyle='#cfb99a';c.fill();c.strokeStyle='#917b60';c.lineWidth=.5;c.stroke()
 // Huella del abanico de peldaños y de la escalera de la muralla.
 c.save();c.strokeStyle='#c5b18d';c.lineWidth=.35
 for(const r of [fanSol.rIn,fanSol.rOut]){
  c.beginPath();c.arc(fanSol.cx,fanSol.cz,r,fanSol.a0,fanSol.a1);c.stroke()
 }
 c.beginPath();line(escaleraSol);c.strokeStyle='#c0ab87';c.lineWidth=.45;c.stroke()
 c.strokeStyle='#b6a58c';c.lineWidth=1.6
 for(const w of muros){line(w);c.stroke()}
 c.restore()
}
export function onDescalzas(x,z){
 return inside(plazaDescalzas,x,z)||inside(corredor,x,z)||inside(explanada,x,z)||
  inside(plazoletaSol,x,z)||inside(apronSol,x,z)||inside(apronWB,x,z)||hypot(x-181.26,z+338.5)<14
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

// Geometría del arco y de la muralla de la Puerta del Sol. La cuerda une
// los dos extremos del lienzo en OSM (way 1047701560).
const gateGeom=(()=>{
 const A=[178.1,-341.86],B=[183.68,-334.4],dx=B[0]-A[0],dz=B[1]-A[1],L=hypot(dx,dz),
  ux=dx/L,uz=dz/L,nx=-uz,nz=ux,cx=(A[0]+B[0])/2,cz=(A[1]+B[1])/2,yaw=atan2(-uz,ux)
 return {A,B,L,ux,uz,nx,nz,cx,cz,yaw,thickness:.95,archU:.25,archR:1.35,spring:1.55,wallH:3.42}
})()
const gateBaseY=height=>min(height(gateGeom.A[0],gateGeom.A[1]),height(gateGeom.B[0],gateGeom.B[1]),height(gateGeom.cx,gateGeom.cz))-.22

function rubbleTexture(paintTex,seed=7319,repeat=1){
 return paintTex(512,c=>{
  let s=seed;const r=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#7f7565';c.fillRect(0,0,512,512)
  // Mampuestos de caliza irregulares, con juntas de mortero y desconchones.
  let y=-8,row=0
  while(y<520){
   const h=36+r()*18;let x=-r()*55-row%2*18
   while(x<520){
    const w=44+r()*66,l=58+r()*17
    c.fillStyle=`hsl(${34+r()*12} ${11+r()*11}% ${l}%)`
    c.beginPath()
    for(const [a,b] of [[.04,.12],[.5,.02],[.86,.07],[.99,.28],[.96,.78],[.8,.94],[.15,.98],[.01,.66]])
     c.lineTo(x+a*w+r()*4,y+b*h+r()*4)
    c.closePath();c.fill()
    c.fillStyle='#fff4d923';c.fillRect(x+w*.1,y+h*.09,w*.7,h*.12)
    c.fillStyle='#352a1c22';c.fillRect(x+w*.12,y+h*.82,w*.72,h*.1)
    x+=w-.6
   }
   y+=h+.9;row++
  }
  for(let i=0;i<240;i++){
   c.fillStyle=r()<.55?'#5d533e22':'#e4d8b02c'
   c.beginPath();c.ellipse(r()*512,r()*512,8+r()*42,6+r()*24,r()*PI,0,2*PI);c.fill()
  }
  for(let i=0;i<12000;i++){
   c.fillStyle=r()<.5?'#2f271a2e':'#fff3cf36'
   c.fillRect(r()*512,r()*512,1+r()*2.2,1+r()*2.2)
  }
 },repeat)
}
function ashlarTexture(paintTex,seed=5141,repeat=1){
 return paintTex(256,c=>{
  let s=seed;const r=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#cbbda4';c.fillRect(0,0,256,256)
  for(let i=0;i<210;i++){
   const g=182+r()*38
   c.fillStyle=`rgba(${g+10},${g+2},${g-16},${.08+r()*.12})`
   c.beginPath();c.ellipse(r()*256,r()*256,4+r()*34,3+r()*18,r()*PI,0,2*PI);c.fill()
  }
  for(let i=0;i<5200;i++){
   c.fillStyle=r()<.5?'#5d503a25':'#fff6df52'
   c.fillRect(r()*256,r()*256,1+r()*1.7,1+r()*1.4)
  }
 },repeat)
}
function fanPavingTexture(paintTex){
 return paintTex(512,c=>{
  let s=91573;const r=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#716b62';c.fillRect(0,0,512,512)
  const R=168,cols=7,rows=7
  for(let j=-1;j<rows;j++)for(let i=-1;i<cols;i++){
   const cx=i*128+(j&1)*64,cy=j*136+40
   for(let d=0;d<1;d++){
    for(let rad=14;rad<=R;rad+=11.5){
     const shade=64+Math.round(5*Math.sin(rad*.21+i*1.7+j*.9))+r()*6
     c.strokeStyle=`hsl(${33+r()*9} ${7+r()*7}% ${shade}%)`
     c.lineWidth=9.6;c.beginPath();c.arc(cx,cy,rad,PI,2*PI);c.stroke()
    }
    c.strokeStyle='#5b564d66';c.lineWidth=1.05
    for(let a=PI;a<=2*PI+1e-6;a+=PI/16){
     c.beginPath();c.moveTo(cx+12*cos(a),cy+12*sin(a));c.lineTo(cx+R*cos(a),cy+R*sin(a));c.stroke()
    }
    c.strokeStyle='#f4ecda55';c.lineWidth=1.4
    for(let rad=17;rad<=R;rad+=23){
     c.beginPath();c.arc(cx,cy,rad,PI+.06,2*PI-.06);c.stroke()
    }
   }
  }
  for(let i=0;i<13000;i++){
   c.fillStyle=r()<.5?'#ffffff2c':'#2d281f26'
   c.fillRect(r()*512,r()*512,1+r()*1.8,1+r()*1.4)
  }
 },1)
}
function stepTexture(paintTex){
 return paintTex(256,c=>{
  let s=34781;const r=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#d0ccc2';c.fillRect(0,0,256,256)
  for(let i=0;i<120;i++){
   c.fillStyle=r()<.5?'#ffffff22':'#4b463d1d'
   c.beginPath();c.ellipse(r()*256,r()*256,4+r()*30,3+r()*14,r()*PI,0,2*PI);c.fill()
  }
  c.strokeStyle='#6e685c42';c.lineWidth=1.1
  for(let k=0;k<3;k++){const y=r()*256;c.beginPath();c.moveTo(0,y);c.lineTo(256,y);c.stroke()}
  for(let k=0;k<4;k++){const x=r()*256;c.beginPath();c.moveTo(x,0);c.lineTo(x,256);c.stroke()}
  for(let i=0;i<7000;i++){
   c.fillStyle=r()<.5?'#ffffff38':'#332f281f'
   c.fillRect(r()*256,r()*256,1+r()*1.6,1+r()*1.4)
  }
 },1)
}
function wallRibbon(ctx,points,{topAt,thickness,texture,name,meshes}){
 const {scene,height}=ctx,tile=2.55,pos=[],uv=[],idx=[],samples=[];let total=0
 for(let j=1;j<points.length;j++){
  const A=points[j-1],B=points[j],dx=B[0]-A[0],dz=B[1]-A[1],L=hypot(dx,dz),ux=dx/L,uz=dz/L,
   n=max(1,Math.ceil(L/.7))
  for(let k=0;k<n;k++){
   const t=k/n,x=A[0]+dx*t,z=A[1]+dz*t
   samples.push({x,z,ux,uz,nx:-uz,nz:ux,s:total+L*t,hb:height(x,z)-.65})
  }
  total+=L
 }
 const E=points.at(-1),P=points.at(-2),dx=E[0]-P[0],dz=E[1]-P[1],L=hypot(dx,dz)
 samples.push({x:E[0],z:E[1],ux:dx/L,uz:dz/L,nx:-dz/L,nz:dx/L,s:total,hb:height(E[0],E[1])-.65})
 for(const q of samples)q.top=topAt(q.x,q.z,q.s,total)
 const addQuad=(a,b,c,d,ua,ub,uc,ud)=>{
  const base=pos.length/3
  pos.push(...a,...b,...c,...d);uv.push(...ua,...ub,...uc,...ud);idx.push(base,base+1,base+2,base,base+2,base+3)
 }
 const pt=(q,side,y)=>[q.x+q.nx*side*thickness/2,y,q.z+q.nz*side*thickness/2]
 for(let i=0;i<samples.length-1;i++){
  const a=samples[i],b=samples[i+1],ua=a.s/tile,ub=b.s/tile
  for(const side of [-1,1]){
   addQuad(pt(a,side,a.hb),pt(b,side,b.hb),pt(b,side,b.top),pt(a,side,a.top),
    [ua,a.hb/tile],[ub,b.hb/tile],[ub,b.top/tile],[ua,a.top/tile])
  }
  addQuad(pt(a,1,a.top),pt(b,1,b.top),pt(b,-1,b.top),pt(a,-1,a.top),
   [ua,.2],[ub,.2],[ub,.2+thickness/tile],[ua,.2+thickness/tile])
 }
 for(const [q,side,off] of [[samples[0],0,0],[samples.at(-1),0,0]]){
  const nx=q.nx, nz=q.nz, y0=q.hb, y1=q.top
  addQuad(pt(q,-1,y0),pt(q,1,y0),pt(q,1,y1),pt(q,-1,y1),
   [0,y0/tile],[thickness/tile,y0/tile],[thickness/tile,y1/tile],[0,y1/tile])
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere()
 const m=new T.Mesh(g,new T.MeshLambertMaterial({map:texture,side:T.DoubleSide}))
 m.name=name;m.boundingSphere=g.boundingSphere;m.castShadow=m.receiveShadow=true;scene.add(m);meshes.push(m)
 return m
}

function buildGate(ctx,meshes){
 const {scene,height,piece,unit,tube,paintTex}=ctx
 const G=gateGeom,tk=G.thickness,baseY=gateBaseY(height),H=G.wallH,u0=G.archU,r=G.archR,spring=G.spring
 const group=new T.Group();group.name='Puerta del Sol · arco de piedra'
 group.position.set(G.cx,baseY,G.cz);group.rotation.y=G.yaw;scene.add(group)
 const at=(u,d)=>[G.cx+G.ux*u+G.nx*d,G.cz+G.uz*u+G.nz*d]
 // Lienzo del arco con el vano de medio punto. La textura de mampostería
 // se repite en metros sobre las caras y las jambas llevan sillería clara.
 const shape=new T.Shape(),uL=-G.L/2,uR=G.L/2
 shape.moveTo(uL,0);shape.lineTo(uL,H);shape.lineTo(uR,H);shape.lineTo(uR,0)
 shape.lineTo(u0+r,0);shape.lineTo(u0+r,spring)
 for(let i=1;i<=26;i++){const a=i*PI/26;shape.lineTo(u0+r*cos(a),spring+r*sin(a))}
 shape.lineTo(u0-r,0);shape.closePath()
 const geo=new T.ExtrudeGeometry(shape,{depth:tk,bevelEnabled:false,curveSegments:26})
 geo.translate(0,0,-tk/2)
 const wallMat=new T.MeshLambertMaterial({map:rubbleTexture(paintTex,7319,1/2.65),side:T.DoubleSide})
 const jambMat=new T.MeshLambertMaterial({map:ashlarTexture(paintTex,5141,1/1.6),side:T.DoubleSide})
 const body=new T.Mesh(geo,[wallMat,jambMat]);body.castShadow=body.receiveShadow=true;group.add(body)
 const stoneMat=new T.MeshLambertMaterial({map:ashlarTexture(paintTex,6217,1/1.4)})
 const parapetMat=new T.MeshLambertMaterial({color:0xa79c88})
 const capMat=new T.MeshLambertMaterial({color:0xc4b7a0})
 const localBox=(mat,u,v,z,w,h,d,rz=0)=>{
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat)
  m.position.set(u,v,z);if(rz)m.rotation.z=rz;m.castShadow=m.receiveShadow=true;group.add(m);return m
 }
 // Dovelas radiales salientes, con clave ligeramente mayor, por ambas caras.
 const wedge=(ri,ro,a,b)=>{
  const sh=new T.Shape(),n=3
  sh.moveTo(ri*cos(a),ri*sin(a))
  for(let i=0;i<=n;i++){const q=a+(b-a)*i/n;sh.lineTo(ro*cos(q),ro*sin(q))}
  for(let i=n;i>=0;i--){const q=a+(b-a)*i/n;sh.lineTo(ri*cos(q),ri*sin(q))}
  sh.closePath();return sh
 }
 const N=15,gap=.008
 for(let j=0;j<N;j++){
  const a=j*PI/N+gap,b=(j+1)*PI/N-gap,key=j===7,
   ro=r+(key?.52:.40),depth=key?.20:.14
  const g=new T.ExtrudeGeometry(wedge(r-.03,ro,a+.006,b-.006),{depth,bevelEnabled:false})
  for(const side of [1,-1]){
   const m=new T.Mesh(g,stoneMat)
   m.position.set(u0,spring,side*(tk/2-.02)-(side<0?depth:0))
   m.castShadow=m.receiveShadow=true;group.add(m)
  }
 }
 // Sillares de las jambas, alternando anchos, en las dos caras.
 const blocks=6,bh=spring/blocks
 for(const s of [-1,1])for(let b=0;b<blocks;b++){
  const bw=b%2?.44:.56,u=u0+s*(r+bw/2+.01),v=bh*(b+.5)
  for(const side of [1,-1])localBox(stoneMat,u,v,side*(tk/2+.045),bw,bh-.025,.11)
 }
 // Remate escalonado sobre el arco: plinto, cuerpo, albardilla y remate central.
 localBox(parapetMat,u0,H+.075,0,4.90,.15,tk+.34)
 localBox(parapetMat,u0,H+.15+.26,0,4.42,.52,tk*.82)
 localBox(parapetMat,u0-2.09,H+.15+.24,0,.26,.48,tk*.94)
 localBox(parapetMat,u0+2.09,H+.15+.24,0,.26,.48,tk*.94)
 localBox(capMat,u0,H+.67+.055,0,4.28,.11,tk*.96)
 localBox(capMat,u0,H+.78+.07,0,2.86,.14,tk*.52)
 localBox(capMat,u0-1.72,H+.75+.035,0,.62,.07,tk*.72)
 localBox(capMat,u0+1.72,H+.75+.035,0,.62,.07,tk*.72)
 // Empedrado del paso y umbral.
 const roadTex=roadTexture(paintTex)
 const pasillo=[at(u0-1.32,-1.75),at(u0+1.32,-1.75),at(u0+1.32,1.75),at(u0-1.32,1.75)]
 const surf=tiledSurface(ctx,[pasillo],roadTex,.052,[0,0],[1,0])
 surf.name='Paso de la Puerta del Sol';surf.material.color.setHex(0xede5d8);scene.add(surf);meshes.push(surf)
 // Estribos macizos; el vano central queda libre para el peatón.
 const leftW=(u0-r)-uL,rightW=uR-(u0+r)
 for(const [uc,w] of [[(uL+u0-r)/2,leftW],[(uR+u0+r)/2,rightW]]){
  const [x,z]=at(uc,0);ctx.block(x,z,w,tk+.08,G.yaw,'Puerta del Sol')
 }
 return group
}

function buildWalls(ctx,meshes){
 const {height,block,paintTex}=ctx
 const G=gateGeom,baseY=gateBaseY(height),gateTop=baseY+G.wallH
 const tex=rubbleTexture(paintTex,8123,1)
 const [wallA,wallB]=muros
 const topB=(x,z,s,tot)=>gateTop+.34*Math.min(1,s/tot)
 const topA=(x,z,s)=>Math.max(gateTop-.34,height(x,z)+2.55+.16*Math.min(1,s/7))
 wallRibbon(ctx,wallB,{topAt:topB,thickness:.95,texture:tex,name:'Muralla de la Puerta del Sol · lienzo oeste',meshes})
 wallRibbon(ctx,wallA,{topAt:topA,thickness:.86,texture:tex,name:'Muralla de la Puerta del Sol · lienzo este',meshes})
 // Colisiones por tramos. El lienzo este lleva una huella más estrecha para
 // dejar libre la escalera que sube pegada a su cara interior.
 for(const [line,depth] of [[wallA,.56],[wallB,.95]])for(let i=1;i<line.length;i++){
  const A=line[i-1],B=line[i],dx=B[0]-A[0],dz=B[1]-A[1],L=hypot(dx,dz),ux=dx/L,uz=dz/L,
   n=max(1,Math.ceil(L/3.2)),yaw=atan2(-uz,ux)
  for(let k=0;k<n;k++){const t=(k+.5)/n;block(A[0]+dx*t,A[1]+dz*t,L/n+.1,depth,yaw,'Muralla de la Puerta del Sol')}
 }
}

function buildPlazoletaSol(ctx,meshes){
 const {scene,height,spacing,paintTex,piece,unit,tube,ball,cone,poly,paintTex:pt}=ctx
 const F=fanSol,E=escaleraEstrecha
 // Pavimento de adoquín en abanico.
 const fanTex=fanPavingTexture(paintTex)
 const paving=tiledSurface(ctx,[plazoletaSol],fanTex,.054,[0,0],[1,0])
 paving.name='Plazuela de la Puerta del Sol · pavimento';paving.material.color.setHex(0xf3ede1);scene.add(paving);meshes.push(paving)
 const apron=tiledSurface(ctx,[apronSol],fanTex,.051,[0,0],[1,0])
 apron.name='Acera de la Puerta del Sol · pavimento';apron.material.color.setHex(0xe8e1d4);scene.add(apron);meshes.push(apron)
 const apronO=tiledSurface(ctx,[apronWB],fanTex,.053,[0,0],[1,0])
 apronO.name='Acera de la muralla oeste · pavimento';apronO.material.color.setHex(0xe4dccd);scene.add(apronO);meshes.push(apronO)
 // Escalera ancha en abanico, con peldaños anulares de piedra clara.
 const topMat=new T.MeshLambertMaterial({map:stepTexture(paintTex),side:T.DoubleSide})
 const sideMat=new T.MeshLambertMaterial({map:stepTexture(paintTex),color:0xb8b1a4,side:T.DoubleSide})
 const P=[],U=[],I=[],SP=[],SU=[],SI=[],tile=1.55,seg=30,tread=(F.rOut-F.rIn)/F.steps,rise=(F.top-F.bottom)/F.steps
 const quad=(pos,uv,idx,pts,uvs)=>{const b=pos.length/3;for(let i=0;i<4;i++){pos.push(...pts[i]);uv.push(...uvs[i])}idx.push(b,b+1,b+2,b,b+2,b+3)}
 const yBase=F.bottom-.28
 for(let k=0;k<F.steps;k++){
  const rO=F.rOut-k*tread,rI=rO-tread,y=F.bottom+(k+1)*rise,yR=k?y-rise-0.005:yBase
  for(let j=0;j<seg;j++){
   const a=F.a0+(F.a1-F.a0)*j/seg,b=F.a0+(F.a1-F.a0)*(j+1)/seg
   const p=(rad,ang,yy)=>[F.cx+rad*cos(ang),yy,F.cz+rad*sin(ang)]
   const pts=[p(rI,a,y),p(rO,a,y),p(rO,b,y),p(rI,b,y)]
   quad(P,U,I,pts,pts.map(q=>[q[0]/tile,q[2]/tile]))
   // Contrahuella exterior visible.
   const u1=[p(rO,a,y),p(rO,b,y),p(rO,b,yR),p(rO,a,yR)]
   quad(SP,SU,SI,u1,u1.map(q=>[(q[0]+q[2])/tile,q[1]/tile]))
  }
  // Laterales de la escalera hasta el terreno.
  for(const ang of [F.a0,F.a1]){
   const pts=[[F.cx+rI*cos(ang),y,F.cz+rI*sin(ang)],[F.cx+rO*cos(ang),y,F.cz+rO*sin(ang)],
    [F.cx+rO*cos(ang),yBase,F.cz+rO*sin(ang)],[F.cx+rI*cos(ang),yBase,F.cz+rI*sin(ang)]]
   quad(SP,SU,SI,pts,pts.map(q=>[(q[0]+q[2])/tile,q[1]/tile]))
  }
 }
 // Rellano superior en el arranque de la fachada.
 for(let j=0;j<seg;j++){
  const a=F.a0+(F.a1-F.a0)*j/seg,b=F.a0+(F.a1-F.a0)*(j+1)/seg
  const c=[F.cx,F.top,F.cz],p1=[F.cx+F.rIn*cos(a),F.top,F.cz+F.rIn*sin(a)],
   p2=[F.cx+F.rIn*cos(b),F.top,F.cz+F.rIn*sin(b)]
  const base=P.length/3
  P.push(...c,...p1,...p2);U.push(c[0]/tile,c[2]/tile,p1[0]/tile,p1[2]/tile,p2[0]/tile,p2[2]/tile);I.push(base,base+1,base+2)
 }
 const makeMesh=(pos,uv,idx,mat,name)=>{
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,mat);m.name=name;m.boundingSphere=g.boundingSphere;m.castShadow=m.receiveShadow=true;scene.add(m);meshes.push(m);return m
 }
 makeMesh(P,U,I,topMat,'Escalera ancha de la Puerta del Sol')
 makeMesh(SP,SU,SI,sideMat,'Escalera ancha de la Puerta del Sol · peldaños')
 // Escalera estrecha pegada al lienzo de muralla.
 const yawN=atan2(E.ux,E.uz),stepN=E.L/E.steps,riseN=(E.top-E.bottom)/E.steps
 for(let k=0;k<E.steps;k++){
  const s=(k+.5)*stepN,x=E.A[0]+E.ux*s,z=E.A[1]+E.uz*s,top=E.bottom+(k+1)*riseN
  const col=k%2?0xc7c2b7:0xbcb6aa
  piece(unit,x,top-.16,z,E.w,.32,stepN+.02,col,yawN)
 }
 // Línea amarilla desconchada al pie del lienzo oeste.
 {
  const p=[],uv=[],idx=[],line=muros[1],thk=.95
  let dist=0,base=0
  for(let i=1;i<line.length;i++){
   const A=line[i-1],B=line[i],dx=B[0]-A[0],dz=B[1]-A[1],L=hypot(dx,dz),ux=dx/L,uz=dz/L,nx=uz,nz=-ux,
    n=max(1,Math.ceil(L/.55))
   for(let k=0;k<n;k++){
    const t=k/n,tt=(k+1)/n
    if(dist+L*t>10.6)break
    for(const q of [t,tt]){
     const x=A[0]+dx*q,z=A[1]+dz*q,off=thk/2+.24,y=height(x+off*nx,z+off*nz)+.09
     p.push(x+off*nx+nx*0,y,z+off*nz+nz*0)
     p.push(x+off*nx-nx*.07,y,z+off*nz-nz*.07)
    }
    const b=p.length/3-4,rr=dist+L*t
    uv.push(rr,.0,rr,.14,rr+L/n,.0,rr+L/n,.14)
    idx.push(b,b+1,b+2,b+1,b+3,b+2)
   }
   dist+=L
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,new T.MeshLambertMaterial({color:0xc6a132,side:T.DoubleSide}));m.boundingSphere=g.boundingSphere
  m.name='Línea amarilla de la Puerta del Sol';scene.add(m);meshes.push(m)
 }
 // Bolardos, jardineras y faroles de la plazoleta.
 const smallBlock=(x,z,w,d,a=0,name='')=>{
  const c=cos(a),s=sin(a),p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+i*w/2*c+j*d/2*s,z-i*w/2*s+j*d/2*c])
  poly(p,.07,[],true,name)
 }
 const q=(ang,rad)=>[F.cx+cos(ang)*rad,F.cz+sin(ang)*rad]
 // Farol alto de forja junto al pie de la escalera ancha.
 {
  const [x,z]=q(-2.32,15.35),y=height(x,z)
  smallBlock(x,z,.22,.22,0,'Farol de la Puerta del Sol')
  for(const [v,w,h] of [[.5,.28,.95],[1.05,.19,.3],[2.9,.12,3.75],[4.85,.26,.09],[5.02,.46,.08],[5.45,.5,.06]])
   piece(tube,x,y+v,z,w,h,w,0x202426)
  piece(tube,x,y+5.08,z,.32,.42,.32,0xffe3a0)
  for(const i of [-1,1])for(const j of [-1,1])piece(unit,x+i*.17,y+5.08,z+j*.17,.035,.46,.035,0x202426)
  piece(cone,x,y+5.46,z,.56,.34,.56,0x202426)
 }
 // Cuatro bolardos de piedra alineados ante el abanico.
 for(const [i,ang] of [-1.97,-1.90,-1.83,-1.76].entries()){
  const [x,z]=q(ang,15.25),y=height(x,z),h=.66,a=ang-PI/2
  piece(unit,x,y+h/2,z,.58,h,.58,0xd7d1c5,a)
  piece(unit,x,y+h+.035,z,.66,.07,.66,0xbcb5a6,a)
  smallBlock(x,z,.58,.58,a,'Bolardo de la Puerta del Sol')
 }
 // Dos jardineras blancas con arbustos.
 for(const ang of [-2.18,-2.05]){
  const [x,z]=q(ang,15.55),y=height(x,z),a=ang-PI/2
  piece(unit,x,y+.38,z,1.15,.76,.72,0xf1ede3,a)
  piece(unit,x,y+.76,z,1.2,.08,.77,0xe3ddd0,a)
  for(let j=0;j<5;j++){
   const rr=.22+.1*cos(j*1.9)
   piece(ball,x+cos(j*2.1)*.33*cos(a)+sin(j*1.7)*.15*sin(a),y+1.02+.07*sin(j*2.3),
    z-sin(j*2.1)*.33*cos(a)+cos(j*1.7)*.15*sin(a),rr*1.5,rr*1.3,rr*1.5,[0x466b36,0x53773d,0x3b5d30][j%3])
  }
  smallBlock(x,z,1.15,.72,a,'Jardinera de la Puerta del Sol')
 }
 // Farol de dos brazos en el rellano alto, ante la fachada encalada.
 {
  const x=196.8,z=-311.0,y=F.top
  piece(tube,x,y+2.25,z,.14,4.5,.14,0x1d2124)
  piece(tube,x,y+.22,z,.34,.44,.34,0x1d2124)
  piece(unit,x,y+4.08,z,1.5,.07,.07,0x1d2124)
  for(const s of [-1,1]){
   const px=x+s*.66
   piece(unit,px,y+3.9, z,.24,.035,.24,0x1d2124)
   piece(tube,px,y+4.26,z,.2,.55,.2,0xffe2a2)
   piece(cone,px,y+4.68,z,.38,.28,.38,0x1d2124)
  }
  piece(cone,x,y+4.63,z,.36,.26,.36,0x1d2124)
 }
 // Vegetación asomando tras la muralla.
 const palm=(x,z,h)=>{
  const y=height(x,z)
  piece(tube,x,y+h/2,z,.24,h,.24,0x6f5a44)
  for(let j=0;j<10;j++){
   const a=j*2*PI/10,rr=.36+.12*cos(j*2.3),droop=(j%2?-.28:.16)
   piece(ball,x+cos(a)*rr,y+h+.12+droop*.3,z+sin(a)*rr,1.5,.28,.46,j%3===0?0x3f6334:j%3===1?0x4a6f3b:0x557b42,a,0,droop)
  }
  for(let j=0;j<4;j++)piece(ball,x+cos(j*1.6)*.2,y+h+.02,z+sin(j*1.6)*.2,.6,.42,.6,0x42653a)
 }
 palm(194.6,-329.7,5.0)
 palm(202.4,-323.2,4.4)
 for(const [x,z,r] of [[189.5,-330.8,.7],[200.7,-327.2,.85],[205.1,-321.9,.7]]){
  const y=height(x,z)
  for(let j=0;j<5;j++)piece(ball,x+cos(j*2.4)*.35,y+r*.55+sin(j*1.8)*.12,z+sin(j*2.4)*.35,r*(.85+.15*cos(j)),r*.75,r*(.85+.15*sin(j)),j%2?0x486a37:0x3b5b2e)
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
 buildPlazoletaSol(ctx,meshes)
 // Una vista de conjunto de la villa alta desde la explanada.
 for(const [x,z,s] of [[187.5,-346.2,1.05],[190.2,-343.5,.8]]){
  const y=height(x,z)
  piece(unit,x,y+.08,z,1.05,.08,1.05,0x5b4f40)
  piece(ctx.tube,x,y+1.15,z,.18,2.2,.18,0x654a35)
  piece(ctx.ball,x,y+2.45,z,.82,.72,.82,0x405d33)
 }
 return meshes
}
