import * as T from 'three'
import {marketPoint as market} from './mercado.js'
import {monasteryPoint as church,monasteryRing,monasteryFront} from './monjas.js'
import {cruzPavement as plaza} from './victoria.js'

const {cos,PI,atan2,hypot}=Math
// S → N. Cada tramo termina en la bocacalle. La calzada une los extremos
// sin prolongar sobre el cruce el bordillo ni la marca de aparcamiento.
const [left,corner]=monasteryFront
const marketSide={
 kerb:[[-4.5,-37.15],[-4.55,-38.7],[-5.48,-41.7],market(-15,4.52),market(18.5,4.52),
  [-14.28,-90.5],church(left,2.77),church(-1.45,2.77),church(-1.45,3.54),
  church(corner,3.54),[-20,-124.75],[-21.45,-125.4],[-25.6,-125.7]],
 wall:[[-10.92,-35.12],[-9.81,-41.81],[-9.73,-43.5],[-9.81,-43.67],[-10.95,-50.44],
  market(-3.625,0),market(-3.625,.3),market(3.625,.3),market(3.625,0),
  [-17.26,-83.86],...monasteryRing.slice(7,9).reverse(),[-25.23,-122.74]],
 blue:[4,5,6]
}
const hercules={
 kerb:[[-23.45,-129.31],[-21.29,-130.12],[-21.77,-140],[-22.92,-151],[-23.9,-158.57],
  [-25.95,-167],[-28.13,-177.35],[-32.84,-194.08],[-37.51,-204.88],[-38.67,-204.88]],
 wall:[[-24.31,-143.82],[-24.64,-153.62],[-24.81,-158.57],[-29.73,-177.35],[-34.11,-194.08]]
}
const herrete={
 kerb:[[-41.2,-210.51],[-40.5,-211.75],[-46.35,-228.45],[-50.55,-240.91],[-55,-254.97],[-56.3,-260],[-59.18,-271.32]],
 wall:[[-47.3,-228.45],[-51.53,-240.91],[-56.12,-254.97],[-57.49,-260],[-60.22,-271.32]]
}
const alameda={
 kerb:[[3.25,-38.5],[1.8,-45.6],[-1.42,-58.91],[-4.66,-72.62],[-7.55,-84.5],[-6.93,-85.38],[-3.73,-86.07]],
 wall:[[8.44,-38.85],[6.76,-45.59],[3.28,-58.91],[-.46,-72.62]],
 blue:[1,2,3]
}
const atahona={
 kerb:[[-4.41,-89.7],[-7.5,-89.03],[-8.37,-89.6],church(left,9.17),church(corner,9.17),
  [-15.98,-130],[-17.95,-141],[-20,-155.19],[-21.37,-161],[-22.65,-165.83],[-21.26,-167.31]],
 wall:[[-8.35,-106.66],[-10.41,-115.6],[-12.8,-127],[-15.72,-141.03],[-18.7,-155.19]]
}
const victoria={
 kerb:[plaza[2],[-25.55,-182.5],[-27.48,-187.03],[-30.68,-196.84],[-32.53,-200.89],
  [-35.43,-207.19],[-40.18,-219.87],[-44.12,-231.92],[-47.9,-244.9],[-52.05,-260],[-55.62,-271.32]],
 wall:[[-24.23,-187.03],[-28.74,-196.84],[-30.61,-200.89],[-33.51,-207.19],[-38.85,-219.87],
  [-40.62,-225.49],[-42.65,-231.92],[-44.81,-238.74],[-46.56,-244.9],[-49.2,-254.21],[-50.83,-260],[-54.56,-271.32]]
}
const sides=[marketSide,hercules,herrete,alameda,atahona,victoria]
const west=[[-4,-33.27],...marketSide.kerb,...hercules.kerb,...herrete.kerb]
const east=[[2.1,-33.27],...alameda.kerb,...atahona.kerb,plaza[4],plaza[3],...victoria.kerb]
const road=west.concat(east.reverse())
const walks=sides.map(({kerb,wall})=>kerb.concat(wall.slice().reverse()))
export const sanJuanRings=[road,...walks]

// El pavimento entra en el anillo rodado de la Alameda. La reserva empieza
// tras los aparcamientos de la cabecera y cierra las bocacalles de fachada
// a fachada. En la Plaza de la Cruz se sigue el borde oeste de la plazoleta.
const westFront=[[-10.5,-37.5],...marketSide.wall.slice(1),...hercules.wall,...herrete.wall]
const eastFront=[[8.44,-37.5],...alameda.wall,...atahona.wall,atahona.kerb.at(-1),
 plaza[4],plaza[3],plaza[2],...victoria.wall]
export const sanJuanPedestrian=westFront.concat(eastFront.reverse())

// Cortar cada triángulo por las líneas de la malla MDT02, incluidas sus
// diagonales. Así cada pieza descansa en un único plano del terreno.
function slices(poly,axis,step){
 const values=poly.map(axis),limit=Math.max(...values),parts=[]
 for(let t=(Math.floor(Math.min(...values)/step)+1)*step;t<limit-1e-8;t+=step){
  const low=[],high=[]
  let a=poly.at(-1),s=axis(a)-t
  for(const b of poly){
   const q=axis(b)-t
   if(s*q<0){
    const f=s/(s-q),p=[a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])]
    low.push(p);high.push(p)
   }
   if(q<=0)low.push(b)
   if(q>=0)high.push(b)
   a=b;s=q
  }
  if(low.length>=3)parts.push(low)
  poly=high
 }
 if(poly.length>=3)parts.push(poly)
 return parts
}

// En los giros se pueden especificar la cota y la orientación por polígono.
export function tiledSurface({scene,height,spacing},rings,map,lift,origin,axis){
  const uvAt=typeof origin==='function'?origin:null
  const positions=[],uv=[]
  for(const [index,ring] of rings.entries()){
   const offset=typeof lift==='function'?lift(index):lift
   const faces=T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])
   for(const face of faces)
    for(const row of slices(face.map(i=>ring[i]),p=>p[1],spacing))
     for(const cell of slices(row,p=>p[0],spacing))
      for(const part of slices(cell,p=>p[0]+p[1],spacing)){
       for(let i=2;i<part.length;i++){
        const a=part[0],b=part[i-1],c=part[i]
        if((b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])<1e-10)continue
        for(const [x,z] of [a,c,b]){
         positions.push(x,height(x,z)+offset,z)
         if(uvAt)uv.push(...uvAt(index,x,z))
         else{
          const [ox,oz]=origin,[dx,dz]=axis
          uv.push(((x-ox)*dx+(z-oz)*dz)/4,((x-ox)*dz-(z-oz)*dx)/4)
         }
        }
       }
      }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,new T.MeshLambertMaterial({map}))
  m.boundingSphere=g.boundingSphere;m.receiveShadow=true;scene.add(m)
  return m
 }

// Doctor Thebussem, en la acera de la esquina de las Monjas de Abajo.
// La placa y el rostro miran hacia la calzada de San Juan (eje local −d).
function buildThebussem({height,frame,block,piece,ball}){
 const bx=-23.9,bz=-123.9,angle=-1.2,by=height(bx,bz),b=frame(bx,bz,angle,by)
 block(bx,bz,.88,.79,angle,'Pedestal')
 for(let [v,w,h,col] of [[.13,.91,.26,0x877568],[.34,.74,.18,0x73554a],[1.06,.61,1.32,0x966d5c],[1.76,.75,.11,0x634f46]])b(0,v,0,w,h,w*.85,col)
 b(0,1.23,-.27,.41,.32,.034,0x534539)
 for(let i=0;i<4;i++)b(0,1.3-i*.05,-.29,i?.22:.34,.014,.009,0xc9a879)
 for(const [v,d,w,h,l,col] of [[1.99,0,.4,.235,.215,0x3e4941],[2.21,0,.144,.22,.134,0x546055],[2.42,-.036,.176,.244,.191,0x617163],[2.54,.009,.181,.159,.18,0x414c44],[2.4,-.215,.041,.067,.042,0x687768]]){
  piece(ball,bx+Math.sin(angle)*d,by+v,bz+cos(angle)*d,w,h,l,col,angle)
 }
}

export function buildSanJuan(ctx){
 const {scene,paintTex,height,groundFrame,spacing}=ctx
 buildThebussem(ctx)
 const pavement=paintTex(512,c=>{
  c.fillStyle='#ded9ca';c.fillRect(0,0,512,512)
  c.translate(256,256);c.rotate(PI/4)
  const size=512/Math.sqrt(2)/5
  for(let i=-6;i<6;i++)for(let j=-6;j<6;j++){
   c.fillStyle='hsl(32, 6%, '+(60+3*cos(i*27+j*34))+'%)'
   c.fillRect(i*size,j*size,size-1.6,size-1.6)
  }
 },1)
 const stone=paintTex(512,c=>{
  c.fillStyle='#726f68';c.fillRect(0,0,512,512)
  for(let row=0;row<20;row++)for(let j=-1;j<12;j++){
   c.fillStyle='hsl(32, 6%, '+(53+6*cos(row*53+j*21))+'%)'
   c.fillRect((j+row%2*.5)*512/12,row*25.6,40.5,23.5)
  }
 },1)
 // Una única trama continua de 4 m, anclada en la puerta del monasterio.
 const [ox,oz]=church(0,0),[x1,z1]=church(1,0),dx=x1-ox,dz=z1-oz
 const surface=(rings,map,lift)=>tiledSurface({scene,height,spacing},rings,map,lift,[ox,oz],[dx,dz])
 for(const {kerb,blue=[]} of sides){
  for(let i=0;i<kerb.length-1;i++){
   const [x,z]=kerb[i],[X,Z]=kerb[i+1],a=atan2(z-Z,X-x)
   const w=hypot(X-x,Z-z),n=Math.ceil(w)
   for(let j=0;j<n;j++){
    const t=(j+.5)/n,p=groundFrame(x+t*(X-x),z+t*(Z-z),a,.53)
    p(0,.026,0,w/n-.01,.104,.18,0xaaa79a)
    if(blue.includes(i))p(0,.081,0,w/n,.012,.074,0x517b8c)
   }
  }
 }
 return [surface([road],stone,.046),surface(walks,pavement,.065)]
}
