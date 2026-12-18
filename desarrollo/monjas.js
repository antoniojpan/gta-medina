import * as T from 'three'
import {houses} from './barrio.json'
import {lit} from './luz.js'

const {PI,atan2,cos,sin,hypot}=Math
// El ala de la iglesia comparte parcela con otras dependencias de las agustinas.
// Desde la acera de enfrente, u positivo va hacia Hércules, d hacia la calle.
export const [monasteryRing]=houses.find(([,fac,n,,id])=>id===19&&n===1&&fac.includes(7))
const [x1,z1]=monasteryRing[7],[x2,z2]=monasteryRing[8]
const a=atan2(z2-z1,x1-x2),ca=cos(a),sa=sin(a)
const corner=8.55,left=corner-hypot(x1-x2,z1-z2)
export const monasteryFront=[left,corner]
export const monasteryPoint=(u,d)=>[x1+ca*(u-corner)+sa*d,z1-sa*(u-corner)+ca*d]
const monasteryName='Monasterio de San Cristóbal y Santa Rita'
export const monasteryDestination=[monasteryName,...monasteryPoint(2.7,7.3).map(v=>Math.round(v*2)/2)]
const [mapX,mapZ]=monasteryPoint(-4.8,-5.7)
export function onMonastery(x,z){
 const u=corner+ca*(x-x1)-sa*(z-z1),d=sa*(x-x1)+ca*(z-z1)
 const label=Math.abs(x-mapX+9)<10.5&&Math.abs(z-mapZ-1)<5
 return label||(u>=left&&u<=corner&&d<=0&&d>=-10.3)
}
export const monasteryLamp=monasteryPoint(-2.44,2.04)
const trees=[[-12.6,2.1],[-5.48,2.16],[3.16,2.17]]
export function monasteryMap(c,full){
 for(const p of trees){
  c.beginPath();c.arc(...monasteryPoint(...p),1.2,0,PI*2);c.fillStyle='#648949';c.fill()
 }
 c.save();c.translate(mapX,mapZ)
 c.fillStyle='#79442e';c.fillRect(-.51,-3,.99,6);c.fillRect(-2,-1.7,4,1.04)
 if(full){
  c.translate(-9,0);c.font='bold 4.8px sans-serif';c.textAlign='center'
  c.lineWidth=1.6;c.strokeStyle='#fff9e2'
  for(const [text,y] of [['Monjas',0],['de Abajo',5]]){
   c.strokeText(text,0,y);c.fillText(text,0,y)
  }
 }
 c.restore()
}

// Tímpano de azulejos. Dibujo propio en azul y miel bajo el arco de ladrillo.
function tympanum(c){
 const cobalt='#254577',blue='#537ba2',gold='#c5974e',cream='#fff5db'
 function oval(x,y,w,h,tint,angle=0){
  c.fillStyle=tint;c.beginPath();c.ellipse(x,y,w,h,angle,0,2*PI);c.fill()
 }
 function polygon(tint,...points){
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
  c.closePath();c.fillStyle=tint;c.fill()
 }
 c.beginPath();c.ellipse(256,512,256,512,0,PI,2*PI);c.closePath();c.clip()
 c.scale(1,2)
 c.fillStyle=cream;c.fillRect(0,0,512,256)
 for(let row=0;row<8;row++)for(let j=0;j<14;j++){
  const x=j*40+(row%2)*20,y=row*36
  for(let k=0;k<6;k++){
   const t=k*PI/3
   oval(x+10*cos(t),y+10*sin(t),8,3,k%2?blue:gold,t)
  }
  oval(x,y,3,3,cobalt)
 }
 for(let i=0;i<5;i++){
  const r=253-i*4
  c.lineWidth=4;c.strokeStyle=[cobalt,cream,gold,cream,blue][i]
  c.beginPath();c.arc(256,256,r,PI,2*PI);c.stroke()
 }
 for(let [r,col] of [[115,gold],[109,cobalt],[106,cream],[100,gold],[98,'#edf0e3']])oval(256,145,r,r,col)
 for(let j=0;j<36;j++)oval(256+103*cos(j*PI/18),145+103*sin(j*PI/18),2,2,blue)
 oval(265,108,43,43,gold);oval(265,108,40,40,cream)
 // Manto, velo, rostro y cruz.
 polygon(cobalt,[180,201],[209,158],[231,103],[248,85],[278,86],[301,119],[311,151],[342,188],[307,224],[259,242],[216,231])
 polygon(blue,[191,194],[226,147],[247,115],[240,169],[218,214])
 polygon(blue,[261,144],[292,127],[327,194],[299,218],[280,175])
 oval(261,127,28,39,cream,.21);oval(259,124,20,27,'#c38c60',.21)
 oval(258,126,17,22,'#f1cca1',.21)
 for(const x of [251,263])oval(x,123,4,1.5,cobalt,.17)
 oval(255,136,4,1.2,'#9b5335')
 polygon(cream,[237,152],[257,170],[279,149],[253,210])
 c.save();c.translate(217,150);c.rotate(-.27)
 c.fillStyle=cobalt;c.fillRect(-3,-48,6,109);c.fillRect(-23,-24,46,6);c.restore()
 oval(226,177,7,17,'#e4b481',-.2);oval(278,177,7,21,'#e4b481',1.22)
 c.fillStyle='#644d444a'
 for(let i=1;i<8;i++){c.fillRect(i*64,0,1.6,256);c.fillRect(0,i*64,512,1.6)}
}

export function buildMonastery({scene,frame,piece,cyl,ball,block,paintTex,height,groundFrame,crowns}){
 const pt=monasteryPoint,[x,z]=pt(0,0),base=height(x,z),f=frame(x,z,a,base)
 const white=0xfffdf6,grey=0x999e9d,cream=0xe6d4ad,ochre=0xeecf8e
 const sand=0xbf9868,brown=0x86593e,iron=0x23302e,shadow=0x352f2a
 const masonry=[0xdbbf92,0xe5cc9e,0xcba977,0xe2c697,0xd1ae83]
 const xyz=(u,v,d)=>{const [x,z]=pt(u,d);return [x,base+v,z]}
 const meshes=[]
 function panel(name,tex,u,v,d,w,h){
  const g=new T.PlaneGeometry(w,h).rotateY(a).translate(...xyz(u,v,d))
  const m=new T.Mesh(g,new T.MeshLambertMaterial({map:tex,alphaTest:.5}))
  g.computeBoundingSphere();m.boundingSphere=g.boundingSphere;m.name=name
  m.receiveShadow=true;scene.add(m);meshes.push(m)
 }

 // Catastro registra una planta. Se conserva debajo la
 // huella original y se levantan la nave y el volumen retranqueado del crucero.
 const tower=-5.4,edge=-3.9
 function eaves(lo,hi,v,d){
  const u=(lo+hi)/2,w=hi-lo
  for(const [y,b,h,t,col] of [[-.36,.09,.12,.19,brown],[-.23,.14,.15,.29,sand],[-.12,.19,.075,.39,cream],[0,.227,.15,.47,sand]]){
   f(u,v+y,d+b,w+.07,h,t,col)
  }
  const n=Math.ceil(w/.235)
  for(let j=0;j<n;j++)f(lo+(j+.5)*w/n,v+.11,d+.27,w/n*.79,.105,.51,j%3?0x9b6845:0xb48057)
 }
 // Dejar medio metro de profundidad para los huecos de los muros.
 f((left+corner)/2,4.52,-5.4,corner-left,9.98,9.86,white)
 f((left+edge)/2,4.52,-.22,edge-left,9.98,.5,white)
 f((left+corner)/2,.52,.056,corner-left,1.71,.075,grey)
 f((left+corner)/2,9.55,-5.02,corner-left,.14,10.14,0xb47c50)
 eaves(left,-6.9,9.54,.02)
 eaves(edge,corner,9.94,.04)
 f((edge+corner)/2,9.67,-4.88,corner-edge,.46,9.82,white)
 // Esquina escalonada de la calle Hércules.
 const side=frame(...pt(corner,0),a+PI/2,base)
 f(10,4.49,-6.49,2.94,10.02,7.74,white)
 f(10,.54,-2.085,2.94,1.69,.09,grey)
 f(10,9.61,-6.22,2.94,.58,8.21,white)
 eaves(corner,11.48,9.94,-2.15)
 for(const [u,d,w] of [[1.06,0,2.12],[6.26,2.92,8.3]]){
  side(u,.54,d+.055,w,1.68,.125,grey)
  for(const [v,h,b,col] of [[9.55,.16,.19,brown],[9.72,.2,.3,sand],[9.89,.145,.45,cream],[10.01,.12,.53,brown]])side(u,v,d,w+.16,h,b*2,col)
 }
 f(6.89,11.26,-6.05,7.4,3.54,8.19,ochre)
 eaves(3.19,10.59,13.07,-1.96)
 f(6.89,13.14,-6.05,7.52,.23,8.32,0xad6c42)
 for(let u of [4.57,9.08])f(u,11.89,-1.93,.44,.66,.07,shadow)
 side(3.28,11.91,2.08,.54,.67,.11,shadow)
 // Pares de rejas de clausura hacia el mercado.
 for(const u of [-15.45,-10.65])for(const v of [3.84,7.36]){
  f(u,v,.072,1.89,1.56,.13,cream)
  f(u,v,.15,1.53,1.22,.065,0x433e32)
  for(let j=-5;j<=5;j++)f(u+j*.135,v,.222,.037,1.25,.04,iron)
  for(let j=-4;j<=4;j++)f(u,v+j*.134,.224,1.56,.04,.05,iron)
  f(u,v-.8,.17,2.01,.088,.36,cream)
 }
 function windowAt(lo,hi,u,v,d,w,h,fronton){
  const col=fronton?0xc2a47f:cream
  const wall=(l,r,b,t)=>f((l+r)/2,(b+t)/2,d-.22,r-l,t-b,.5,white)
  wall(lo,u-w/2,-.44,9.51)
  wall(u+w/2,hi,-.44,9.51)
  wall(u-w/2,u+w/2,-.44,v-h/2)
  wall(u-w/2,u+w/2,v+h/2,9.51)
  f(u,v,d-.433,w,h,.066,fronton?0xb7af97:0x41403a)
  if(!fronton)for(let j=-2;j<=2;j++)f(u,v+j*h*.195,d-.38,w*.92,h*.183,.044,j%2?0xa9a292:0xb4ad9c)
  f(u,v+h/2+.1,d+.095,w+.48,.2,.17,col)
  for(let s of [-1,1]){
   f(u+s*(w+.225)/2,v,d+.095,.225,h,.17,col)
   if(fronton){
    for(let i=0;i<18;i++)f(u+s*(w+.217)/2,v+(i-8.5)*h/18,d+.217,.22,h/18-.012,.16,masonry[i%5])
    f(u+s*(w+.8)/4,v+h/2+.47,d+.25,(w+.85)*.55,.15,.46,sand,-s*.4)
    f(u+s*(w+.8)/4,v+h/2+.56,d+.25,(w+.9)*.55,.052,.5,cream,-s*.4)
   }
  }
  f(u,v-h/2-.117,d+.179,w+.57,.16,.35,col)
  if(fronton)f(u,v+h/2+.235,d+.203,w+.82,.126,.41,brown)
 }
 windowAt(edge,2.5,0,7.63,0,1.16,1.46,true)
 windowAt(2.5,corner,5.26,7.08,0,1.35,2.31,false)
 windowAt(corner,11.47,9.92,7.08,-2.15,1.02,1.53,true)
 for(const [u,v,d] of [[-3.1,9.04,0],[0,9.27,0],[9.92,9.02,-2.12]]){
  f(u,v,d+.13,1.02,.58,.21,cream);f(u,v,d+.255,.69,.32,.052,shadow)
 }

 // Portón rectangular de dos hojas. La media luna queda por encima del dintel.
 f(0,.047,.224,2.51,.18,.47,0xd4c9ad)
 f(0,2.15,.095,2.48,4.29,.19,shadow)
 for(let i=0;i<16;i++){
  const u=(i-7.5)*.142
  f(u,2.14,.222,.139,4.09,.098,[0x612d25,0x70342a,0x652921,0x723628][i%4])
  for(const v of [.45,.95,1.45,1.98,2.1,2.63,3.16,3.69,4.08]){
   piece(ball,...xyz(u,v,.294),.026,.026,.023,0xd5b26c,a)
  }
 }
 f(0,2.13,.277,.035,4.12,.052,0x4a271f)
 f(0,4.42,.156,3.22,.49,.28,0x967652)
 for(let i=-12;i<=12;i++)f(i*.12,4.43,.31,.109,.46,.095,masonry[(i+12)%5])
 for(const s of [-1,1]){
  f(s*1.41,2.32,.164,.564,4.64,.25,0xb89c78)
  for(let j=0;j<58;j++)f(s*1.41,(j+.5)*.08,.298,.566,.069,.132,masonry[(j*3+2+s)%5])
 }
 const spring=4.65,r=1.14
 panel('Azulejo de las Monjas de Abajo',paintTex(512,tympanum,1),0,spring+r/2,.154,2*r,r)
 for(let j=0;j<57;j++){
  const t=(j+.5)*PI/57
  for(let k=0;k<3;k++){
   const radius=r+.093+k*.19
   f(radius*cos(t),spring+radius*sin(t),.226,.19,radius*PI/57*.96,.274,masonry[(j+3*k)%5],t)
  }
 }
 panel('Placa de las agustinas',paintTex(256,c=>{
  c.fillStyle='#b9ac88';c.fillRect(0,0,256,256);c.fillStyle='#922e27';c.fillRect(6,35,244,185)
  c.textAlign='center';c.fillStyle='#fff2ca';c.font='bold 23px serif'
  ;['MONASTERIO','SAN CRISTÓBAL','Y SANTA RITA'].forEach((t,i)=>c.fillText(t,128,90+i*37,218))
 },1),-2.26,2.84,.06,.54,.86)

 // Dos arcos de medio punto con profundidad real y pared de fondo en sombra.
 const curve=new T.Shape()
 curve.moveTo(1,0);curve.absarc(0,0,1,0,PI,false)
 curve.lineTo(-1,1.52);curve.lineTo(1,1.52);curve.closePath()
 const arch=new T.ExtrudeGeometry(curve,{depth:1,bevelEnabled:false,curveSegments:12}).translate(0,0,-.5)
 f(-.36,12.25,-6.94,7.1,4.84,6.32,0xb08952)
 for(const u of [-2.08,1.36]){
  piece(arch,...xyz(u,12.61,-1.165),1.49,1.49,1.21,ochre,a)
  f(u,14.61,-2.78,3.44,.55,2.03,0xd6ac6a)
  f(u,11.28,-.974,3.1,.035,.038,iron)
 }
 for(const u of [-3.8,-.36,3.08])f(u,12.33,-1.15,.46,5.08,1.24,ochre)
 for(const u of [-3.8,3.08])f(u,12.3,-2.83,.46,5.12,2.2,0xdfb676)
 f(-.36,14.95,-5.22,7.53,.174,9.56,brown)
 f(-.36,15.038,-5.22,7.61,.087,9.64,sand)

 // Campanario cuadrado lateral, fábrica vista, pretil ajedrezado y veleta.
 f(tower,7.04,-1.46,3.02,14.92,3.48,0xf6e3b7)
 f(tower,.5,.3,3.02,1.75,.081,grey)
 for(const v of [6.8,11.65])f(tower,v,.31,.28,.4,.065,shadow)
 for(const [v,w,h,col] of [[9.64,3.32,.19,brown],[9.79,3.42,.123,sand],[14.5,3.22,.18,brown],[14.62,3.31,.1,sand],[17.71,3.25,.21,brown],[17.9,3.48,.18,sand],[18.06,3.61,.141,brown],[18.27,3.25,.32,0x956239],[18.73,3.45,.17,brown]]){
  f(tower,v,-1.46,w,h,w+.36,col)
 }
 const bronze=new T.LatheGeometry([[0,0],[.5,0],[.51,.072],[.36,.19],[.32,.49],[.26,.74],[.17,.82],[0,.82]].map(p=>new T.Vector2(...p)),16)
 piece(bronze,...xyz(tower,15.33,-1.46),1.33,1.33,1.33,0x635538,a)
 f(tower,16.78,-1.46,.17,1.05,.17,iron)
 f(tower,16.39,-1.46,2.75,.19,.22,0x50342b)
 piece(ball,...xyz(tower,15.23,-1.46),.12,.18,.12,iron)
 const [tx,tz]=pt(tower,-1.46)
 for(let k=0;k<4;k++){
  const rot=a+k*PI/2,d=k%2?1.26:1.45
  const tf=frame(tx,tz,rot,base)
  const at=(u,v,b)=>[tx+u*cos(rot)+b*sin(rot),base+v,tz-u*sin(rot)+b*cos(rot)]
  piece(arch,...at(0,16.56,d),.702,.702,.49,sand,rot)
  for(let s of [-1,1]){
   const w=k%2?.985:.8
   tf(s*(.7+w/2),16.15,d,w,3.02,.49,0x9d6c49)
   for(let j=0;j<23;j++)tf(s*(.7+w/2),14.7+j*.13,d+.25,w-.034,.115,.06,j%3?0xb78256:0xc49162)
   tf(s*.79,15.63,d+.31,.17,1.89,.14,cream)
  }
  for(let j=0;j<17;j++){
   const t=(j+.5)*PI/17
   tf(.805*cos(t),16.56+.805*sin(t),d+.303,.21,.157,.18,masonry[j%5],t)
  }
  tf(0,18.43,d,3.31,.46,.67,0x654e3a)
  for(let i=-6;i<=6;i++)tf(i*.243,18.43,d+.352,.16,.16,.049,i%2?0xf9df96:0x79a09a,PI/4)
 }
 piece(new T.CylinderGeometry(.52,1.57,.96,4),tx,base+19.26,tz,1,1,1,0x906f46,a+PI/4)
 cyl(tx,base+20,tz,.81,.72,cream)
 piece(new T.ConeGeometry(.64,1.37,8),tx,base+20.92,tz,1,1,1,0x726445,a)
 cyl(tx,base+22.03,tz,.061,1.42,iron)
 f(tower,22.09,-1.46,1.28,.062,.054,iron,.09)
 for(let i=0;i<4;i++)f(tower-.52+i*.067,22.058,-1.46,.05,.29,.06,iron,.44)
 f(tower,22.56,-1.46,.41,.054,.06,iron)

 const leaves=new T.InstancedMesh(crowns.geometry,crowns.material,trees.length)
 trees.forEach(([u,d],i)=>{
  const [x,z]=pt(u,d),y=height(x,z)
  block(x,z,.24,.24,a,'Naranjo')
  groundFrame(x,z,a,.5)(0,.074,0,.88,.036,.88,0x574b3e)
  cyl(x,y+1.23,z,.18,2.41,0x664737)
  const o=new T.Object3D()
  o.position.set(x,y+2,z);o.rotation.y=i*2.15;o.scale.set(.73,.61,.73);o.updateMatrix()
  leaves.setMatrixAt(i,o.matrix)
 })
 leaves.castShadow=leaves.receiveShadow=true;leaves.computeBoundingSphere()
 scene.add(leaves);meshes.push(leaves)
 // Farola de fundición, papelera y cartel a la izquierda según se mira la puerta.
 const [lx,lz]=monasteryLamp,ly=height(lx,lz)
 block(lx,lz,.22,.22,a,'Farola')
 for(const [v,w,h] of [[.5,.265,.88],[1.04,.2,.26],[2.22,.11,2.4],[3.29,.21,.08],[3.44,.38,.07],[4,.45,.068],[4.09,.29,.12],[4.21,.097,.18]])cyl(lx,ly+v,lz,w,h,iron)
 for(let j=0;j<4;j++)cyl(lx,ly+1.21+j*.1,lz,.224-.016*j,.05,iron)
 const lf=frame(lx,lz,a,ly)
 lf(0,3.72,0,.312,.5,.312,lit(0xffedbb,'lantern'))
 for(let i of [-1,1])for(let j of [-1,1])lf(i*.157,3.72,j*.157,.032,.51,.032,iron)
 const [bx,bz]=pt(-2.97,.41)
 cyl(bx,base+.58,bz,.395,.66,0x344c47);cyl(bx,base+.91,bz,.43,.045,iron)
 for(let s of [-1,1])f(-2.97+s*.218,.51,.41,.035,.92,.05,iron)
 return meshes
}
