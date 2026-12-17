import {lit,windowPane} from './luz.js'
import * as T from 'three'
const {cos,sin,PI,atan2,max,min}=Math

// Materiales locales. Se mantiene la semilla del resto de las calles.
function generator(seed){
 return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}

export function plazaStone(tex,road){
 const r=generator(931),size=1024
 const map=tex(size,c=>{
  c.fillStyle=road?'#4f4d47':'#908778';c.fillRect(0,0,size,size)
  const rows=road?36:12,h=size/rows
  for(let j=0;j<rows;j++){
   const n=road?20:12,w=size/n,y=j*h
   let x=road?-(j%2)*w/2:0
   for(let i=0;i<n+(road?1:0);i++){
    let l=road?46+r()*17:73+r()*7
    c.fillStyle='hsl('+(road?35:34)+' '+(road?4:14)+'% '+l+'%)'
    c.beginPath();c.roundRect(x+1.1,y+1.1,w-2.2,h-2.2,road?4:1);c.fill()
    c.fillStyle='#fffae43a';c.fillRect(x+4,y+1,w-8,2)
    c.fillStyle='#402e1836';c.fillRect(x+4,y+h-3,w-8,2)
    x+=w
   }
  }
  for(let i=0;i<45000;i++){
   c.fillStyle=r()<.5?'#fffcee38':'#311d1225'
   c.fillRect(r()*size,r()*size,1+r()*3,1+r()*2)
  }
 },1)
 map.center.set(.5,.5);map.rotation=road?-.445:-.31
 return map
}

// La fachada mira al norte. El eje u positivo va hacia el cañón occidental.
export function townHall({scene,height,frame,block,box,piece,ball,cream,iron}){
 const x=21.56,z=59.51,a=PI+.314,ca=cos(a),sa=sin(a)
 const y=height(x+7.5*sa,z+7.5*ca),f=frame(x,z,a,y)
 const stone=0xb49874,base=0xa28565,pale=0xd6c09f,wall=0xfffdf5,wood=0x594432,glass=0x344048
 const X=(u,d)=>x+u*ca+d*sa,Z=(u,d)=>z-u*sa+d*ca
 function place(m,u,v,d){
  m.position.set(X(u,d),y+v,Z(u,d));m.rotation.y=a
  m.castShadow=m.receiveShadow=true;scene.add(m)
 }
 function relief(path,c,u,v,d,depth,name=""){
  let g=new T.ExtrudeGeometry(path,{depth,bevelEnabled:false,curveSegments:16})
  const mesh=new T.Mesh(g,new T.MeshLambertMaterial({color:c}))
  mesh.name=name;place(mesh,u,v,d)
 }
 function plaque(u,v,d,w,h,paint,round=false){
  const e=document.createElement('canvas');e.width=1024;e.height=round?1024:112
  paint(e.getContext('2d'),e.width,e.height)
  let t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:t,alphaTest:.45}))
  place(m,u,v,d);m.castShadow=false
 }
 // Dos cuerpos y un pórtico de tres metros de fondo. Mantener el paso del oeste.
 f(-2.4,1.9,-1.47,20,7.1,11.82,wall)
 f(11.84,1.9,0,1.12,7.1,14.76,wall)
 f(0,10.48,0,24.8,10.16,14.76,wall)
 block(X(-2.4,-1.47),Z(-2.4,-1.47),20,11.82,a)
 block(X(11.84,0),Z(11.84,0),1.12,14.76,a)
 const bay=4.72,r=1.92,spring=3.15
 for(let j=0;j<=5;j++){
  const u=(j-2.5)*bay
  f(u,1.24,6.99,.88,3.98,.96,stone)
  block(X(u,6.99),Z(u,6.99),.94,1,a)
  for(let [v,w,h,c] of [[.06,1.09,.5,base],[.35,1,.12,pale],[2.99,.98,.12,base],[3.12,1.05,.14,pale],[5.41,1.05,.22,base],[5.78,1.2,.19,pale]]){
   f(u,v,7.07,w,h,1.04,c)
  }
  for(let k=1;k<7;k++)f(u,k*.42,7.477,.88,.015,.022,base)
  f(u,8.43,7.5,.57,4.52,.27,stone)
  for(let [v,w] of [[6.33,.75],[6.5,.63],[10.26,.68],[10.44,.81]])f(u,v,7.58,w,.16,.28,pale)
  f(u,12.86,7.41,.4,3.53,.17,stone)
 }
 for(let i=-2;i<=2;i++){
  const u=i*bay
  // Macizo sobre el arco recortado en la propia geometría.
  const sp=new T.Shape()
  sp.moveTo(-bay/2,0);sp.lineTo(-r,0);sp.absarc(0,0,r,PI,0,true)
  sp.lineTo(bay/2,0);sp.lineTo(bay/2,2.4);sp.lineTo(-bay/2,2.4);sp.closePath()
  relief(sp,wall,u,spring,6.54,.9,'Arco del Ayuntamiento')
  for(let k=0;k<23;k++){
   let t=(k+.5)*PI/23,R=2.015
   f(u+R*cos(t),spring+R*sin(t),7.48,.2,.29,.15,k===11?pale:k%4===0?0xc0a480:stone,t)
  }
  if(i===-2){
   f(u,2.45,7.11,4.04,5.92,.54,0xc7ae8c)
   f(u,1.31,7.41,3.2,1.36,.1,iron)
   for(let k=-2;k<=2;k++)f(u+k*.48,1.3,7.48,.42,.76,.02,cream)
   f(u,3.66,7.4,.84,1.09,.1,glass)
   block(X(u,7),Z(u,7),4,.72,a)
  }else if(i!==2){
   if(i===0){
    f(0,1.85,4.53,3.32,4.82,.31,stone)
    f(0,4.25,4.69,3.66,.25,.35,pale)
    f(0,1.87,4.72,2.52,3.94,.18,wood)
    for(let s of [-1,1])for(let j=0;j<4;j++)f(s*.62,.58+j*.91,4.83,1.05,.76,.08,0x76513a)
   }else{
    f(u,1.52,4.49,1.67,2.78,.18,glass)
    for(let k=-5;k<=5;k++)f(u+k*.15,1.52,4.62,.038,2.78,.055,iron)
    for(let k=0;k<=8;k++)f(u,.15+k*.34,4.65,1.67,.04,.05,iron)
    f(u,4.12,4.48,1.34,.9,.16,glass)
   }
  }
  // Carpintería, frontones, pisos superiores y antepecho.
  f(u,8.13,7.43,2.17,3.38,.26,pale);f(u,8.1,7.61,1.79,3.18,.13,wood)
  for(let s of [-1,1])for(let j=0;j<6;j++){
   f(u+s*.42,6.94+j*.465,7.686,.727,.392,.035,i%2?lit(j%3?glass:0x566268,'home'):j%3?glass:0x566268)
  }
  if(i){
   const ped=new T.Shape()
   ped.moveTo(-1.26,0);ped.lineTo(0,.45);ped.lineTo(1.26,0);ped.closePath()
   relief(ped,pale,u,9.86,7.43,.2)
   for(let s of [-1,1])f(u+s*.64,10.08,7.67,1.39,.095,.15,base,-s*.345)
   f(u,12.92,7.47,1.83,1.83,.21,stone)
   f(u,12.92,7.6,1.44,1.44,.15,wood)
   for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)f(u+j*.44,12.92+k*.44,7.69,.374,.374,.035,0x48515a)
  }
  f(u,9.83,7.61,2.56,.16,.39,stone)
  for(let k=-10;k<=10;k++)f(u+k*.222,6.75,8.29,.033,.98,.04,iron)
  f(u,6.75,8.29,.075,1.28,.08,iron)
  f(u,6.25,7.95,4.68,.17,1.04,pale)
  for(let v of [6.36,7.23])f(u,v,8.29,4.7,.059,.06,iron)
 }
 for(let [v,w,h,d,c] of [[5.25,24.84,.17,.42,stone],[5.85,25,.22,.59,stone],[6.07,25.2,.16,.72,pale],
  [10.63,25,.18,.39,pale],[11.03,25.28,.22,.72,stone],[11.24,25.6,.15,.86,pale],
  [14.62,25.12,.24,.46,stone],[14.85,25.5,.24,.67,pale],[15.05,25.6,.12,.8,base],[15.53,25.02,.16,.32,wall]]){
  f(0,v,7.48,w,h,d,c)
 }
 for(let i=-16;i<=16;i++)f(.73*i,10.82,7.51,.25,.29,.25,stone)
 // Reloj, escudo labrado y mástil del remate.
 plaque(0,12.9,7.59,1.97,1.97,(c,w)=>{
  c.translate(w/2,w/2)
  for(let [radius,col] of [[509,'#a78e6a'],[416,'#392f22'],[380,'#fffdf3']]){
   c.fillStyle=col;c.beginPath();c.arc(0,0,radius,0,2*PI);c.fill()
  }
  c.fillStyle='#1f2428';c.font='bold 83px Georgia';c.textAlign='center';c.textBaseline='middle'
  for(let i=1;i<=12;i++)c.fillText(String(i),301*sin(i*PI/6),-301*cos(i*PI/6))
  for(let t of [-1.12,1.18]){
   c.save();c.rotate(t);c.fillRect(-18,-280,36,329);c.restore()
  }
 },true)
 for(let [u,w,s] of [[-4.72,3.72,'CASAS CONSISTORIALES'],[0,3.69,'DE LA M. N. Y M. L. CIUDAD'],[4.72,3.75,'DE MEDINA SIDONIA']])
  plaque(u,5.55,7.58,w,.38,(c,W,H)=>{
   c.fillStyle='#faf6eb';c.fillRect(0,0,W,H);c.font='bold 78px Georgia';c.fillStyle='#473e37';c.textAlign='center';c.fillText(s,W/2,85,W-25)
  })
 for(let i=0;i<6;i++)f(0,15.28+i*.27,7.63,3.04-i*.51,.32,.49,base)
 for(let s of [-1,1])for(let i=0;i<4;i++)piece(ball,X(s*(1.36-i*.29),7.93),y+15.35+i*.33,Z(s*(1.36-i*.29),7.93),.26,.28,.13,stone)
 // Escudo esquemático tallado en piedra, con corona y bordura.
 const shield=new T.Shape()
 shield.moveTo(-.45,.42);shield.lineTo(.45,.42);shield.lineTo(.45,-.08)
 shield.quadraticCurveTo(.45,-.41,0,-.61);shield.quadraticCurveTo(-.45,-.41,-.45,-.08);shield.closePath()
 relief(shield,pale,0,15.89,7.88,.17)
 f(0,15.87,8.065,.068,.77,.055,base);f(0,15.94,8.065,.74,.06,.055,base)
 for(let s of [-1,1])for(let t of [-1,1])f(s*.21,15.92+t*.18,8.075,.124,.144,.07,stone)
 f(0,16.4,8.02,.92,.12,.17,pale)
 for(let i=-2;i<=2;i++)piece(ball,X(i*.21,8.02),y+16.52,Z(i*.21,8.02),.09,.12,.1,pale)
 f(0,17.52,7.62,.04,3.34,.04,iron)
 // Cuatro banderas en pliegues verticales.
 const flags=[[0x273b7b],[0xb02027,0xe7af24,0xe7af24,0xb02027],[0x14604a,cream,0x14604a],[0x992d41,0x303d71]]
 flags.forEach((cols,i)=>{
  let u=(i-1.5)*1.46
  box(X(u,8.59),y+8.77,Z(u,8.59),.051,4.79,.051,iron,a,.25)
  for(let j=0;j<12;j++){
   let t=j/12,d=9.16+.1*sin(t*12)
   f(u+.14+t*.69,9.49-t*.27,d,.085,2.95-t*.19,.12,cols[Math.floor(t*cols.length)],.1)
  }
 })
}

// Malla compartida de copa podada, con pequeñas hojas en relieve en la silueta.
function crownGeometry(r){
 const verts=[],colors=[],idx=[]
 function vertex(p,c){
  verts.push(...p)
  colors.push(c.r,c.g,c.b)
 }
 const shape=[[0,0],[.13,1.35],[.25,1.61],[.49,1.74],[1.18,1.78],[1.85,1.65],[2.43,1.41],[2.88,1.08],[3.17,.65],[3.29,0]]
 const count=38
 for(let j=0;j<shape.length;j++)for(let i=0;i<count;i++){
  const [y,rad]=shape[j],angle=i*PI*2/count,radius=rad*(.98+r()*.05)
  const c=new T.Color(0x456331).multiplyScalar((.32+y*.28)*(.78+.46*r()))
  vertex([radius*cos(angle),y+r()*.07,radius*sin(angle)],c)
  const a=j*count+i,b=j*count+(i+1)%count
  if(j)idx.push(a-count,a,b,b,b-count,a-count)
 }
 for(let i=0;i<1900;i++){
  const t=r()*8+.6,j=Math.floor(t),f=t-j,a=r()*PI*2
  const y=shape[j][0]*(1-f)+shape[j+1][0]*f
  const R=shape[j][1]*(1-f)+shape[j+1][1]*f+.09*r()
  const x=R*cos(a),z=R*sin(a),h=.055+r()*.092,w=h*(.55+r()*.45)
  const color=new T.Color([0x4e7134,0x688041,0x395631,0x506738,0x728948][i%5]).multiplyScalar(.49+y*.195)
  const k=verts.length/3,lean=(r()-.5)*.17
  vertex([x,y-h,z],color);vertex([x-w*sin(a),y+lean,z+w*cos(a)],color)
  vertex([x+.065*cos(a),y+h,z+.065*sin(a)],color)
  vertex([x+w*sin(a),y-lean,z-w*cos(a)],color)
  idx.push(k,k+2,k+1,k,k+3,k+2)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(idx);g.computeVertexNormals()
 return g
}

export function promenade({scene,height,groundFrame,block,box,piece,cyl,tube,ball,cone,iron}){
 const r=generator(2409),sand=0xc6b399,trees=[],lamps=[],posts=[]
 const leaf=crownGeometry(r)
 // Una textura calada repetida para la filigrana de todos los respaldos.
 const e=document.createElement('canvas');e.width=e.height=256
 const c=e.getContext('2d')
 c.strokeStyle='#202326';c.lineWidth=12;c.lineJoin='round'
 c.beginPath();c.moveTo(0,128);c.lineTo(128,18);c.lineTo(256,128);c.lineTo(128,238);c.closePath();c.stroke()
 for(let sx of [-1,1])for(let sy of [-1,1]){
  c.save();c.translate(128,128);c.scale(sx,sy);c.beginPath()
  c.moveTo(0,86);c.bezierCurveTo(10,64,78,43,48,13);c.bezierCurveTo(22,-12,9,38,33,30)
  c.moveTo(116,109);c.bezierCurveTo(7,118,110,34,98,87)
  c.stroke();c.restore()
 }
 const lace=new T.CanvasTexture(e);lace.colorSpace=T.SRGBColorSpace;lace.wrapS=T.RepeatWrapping
 const xyz=[],uv=[],faces=[]
 function bench(px,pz,a,nx,nz,len){
  const ca=cos(a),sa=sin(a),s=sa*nx+ca*nz>0?1:-1,b=groundFrame(px,pz,a,1)
  for(let k=0;k<4;k++)b(0,.52,s*(.16+k*.126),len,.065,.114,0x373733)
  for(let v of [.55,1.02])b(0,v,s*.07,len,.047,.061,iron)
  const n=Math.ceil(len/1.76)
  for(let i=0;i<=n;i++){
   let u=(len-.065)*(i/n-.5)
   b(u,.78,s*.07,.04,.5,.055,iron);b(u,.49,s*.39,.062,.1,.56,iron)
   b(u,.235,s*.49,.062,.52,.06,iron)
   if(i===n||i===0){
    b(u,.735,s*.32,.055,.05,.53,iron);b(u,.63,s*.53,.05,.23,.05,iron)
   }
  }
  const k=xyz.length/3
  for(const [u,v] of [[-1,0],[1,0],[1,1],[-1,1]]){
   let X=px+u*len*.5*ca+nx*.07,Z=pz-u*len*.5*sa+nz*.07
   xyz.push(X,height(px,pz)+u*len*(height(px+ca,pz-sa)-height(px-ca,pz+sa))*.25+.55+v*.47,Z)
   uv.push(u<0?0:Math.round(len/.47),v)
  }
  faces.push(k,k+1,k+2,k,k+2,k+3)
  block(px+nx*.32,pz+nz*.32,len,.65,a,'Banco')
 }
 function tree(px,pz,a,nx,nz){
  const x=px+nx*.89,z=pz+nz*.89,y=height(x,z),g=groundFrame(x,z,a,.5)
  const s=.91+r()*.14,lean=(r()-.5)*.32
  g(0,.041,0,1.13,.038,1.13,0x64503b)
  for(let i of [-1,1]){
   g(i*.607,.057,0,.104,.09,1.32,sand);g(0,.057,i*.607,1.11,.09,.104,sand)
  }
  piece(tube,x+nx*lean/2,y+1.32,z+nz*lean/2,.27,2.77,.27,0x79624c,atan2(nx,nz),lean/2.6)
  for(let i of [-1,1])piece(tube,x+nx*lean+i*.2,y+2.01,z+nz*lean,.14,.95,.14,0x624b38,0,0,-.55*i)
  trees.push([x+nx*lean,y+1.97+r()*.24,z+nz*lean,s])
  block(x,z,.68,.68)
 }
 function side(px,pz,a,nx,nz,len){
  const ca=cos(a),sa=sin(a)
  // Los tramos cortos de la curva norte quedan libres para la terraza y la fuente.
  if(len<5||pz< -23)return
  const n=max(1,Math.round(len/5.38)),step=len/n
  for(let i=0;i<n;i++){
   let t=(i+.5)*step-len/2
   tree(px+t*ca,pz-t*sa,a,nx,nz)
   if(i<n-1)bench(px+(t+step/2)*ca,pz-(t+step/2)*sa,a,nx,nz,step-1.48)
  }
  for(let sign of [-1,1]){
   const w=step/2-.82,t=sign*(len/2-w/2-.04)
   if(w>1)bench(px+t*ca,pz-t*sa,a,nx,nz,w)
  }
 }
 function ballAt(x,y,z,d,color=iron){piece(ball,x,y,z,d,d,d,color)}
 function lamp(x,z){
  const y=height(x,z)
  block(x,z,.61,.61);lamps.push([x,z])
  for(let [v,w,h] of [[.13,.76,.32],[.41,.56,.27],[.92,.38,.84],[1.38,.49,.11],[1.52,.31,.19],[3.49,.18,4],[5.23,.42,.18],[5.44,.32,.23],[5.79,.16,.7]])cyl(x,y+v,z,w,h,iron)
  for(let j=0;j<4;j++){
   const a=j*PI/2+.31,sa=sin(a),ca=cos(a),X=x+sa*1.21,Z=z+ca*1.21
   // Brazos de hierro con volutas, faroles de cristal y coronación.
   box(x+sa*.62,y+5.25,z+ca*.62,.082,.09,1.23,iron,a,-.17)
   for(let i=0;i<18;i++){
    let t=i*PI/9,rad=.35+.26*cos(t)
    box(x+rad*sa,y+5.03+.26*sin(t),z+rad*ca,.058,.054,.107,iron,a,t-PI/2)
   }
   cyl(X,y+5.38,Z,.14,.36,iron);cyl(X,y+5.53,Z,.41,.085,iron)
   box(X,y+5.89,Z,.385,.67,.385,lit(0xffedc3,'lantern'),a)
   for(let k of [-1,1])for(let l of [-1,1])box(X+.19*(ca*k+sa*l),y+5.88,Z+.19*(ca*l-sa*k),.038,.71,.038,iron,a)
   box(X,y+6.23,Z,.59,.09,.59,iron,a);piece(cone,X,y+6.4,Z,.73,.32,.73,iron,a)
   ballAt(X,y+6.62,Z,.08)
  }
  ballAt(x,y+6.18,z,.14)
 }
 function pillar(x,z){
  const y=height(x,z)
  block(x,z,.63,.63);posts.push([x,z])
  for(const [v,w,h] of [[.2,.73,.51],[1.15,.59,1.54],[1.95,.76,.19],[2.15,.63,.2],[2.34,.5,.22]])box(x,y+v,z,w,h,w,sand,.31)
  cyl(x,y+2.54,z,.39,.2,sand);ballAt(x,y+2.83,z,.275,0xb7a58d)
 }
 function fountain(x,z){
  const y=height(x,z)
  block(x,z,.86,.86)
  cyl(x,y+.046,z,2.03,.026,0x71665d);cyl(x,y+.063,z,1.8,.025,0xb3a99b)
  for(let [v,w,h] of [[.15,.6,.18],[.3,.36,.25],[.5,.22,.33],[.7,.76,.11],[.76,1.02,.08],[1.19,.22,.84],[1.53,.39,.09],[1.65,.24,.14]])cyl(x,y+v,z,w,h,iron)
  cyl(x,y+.808,z,.92,.026,0x507977)
  for(let s of [-1,1])box(x+s*.18,y+1.24,z,.22,.069,.086,0xbd9a57)
  ballAt(x,y+1.81,z,.122)
 }
 function finish(){
  const m=new T.InstancedMesh(leaf,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),trees.length)
  const o=new T.Object3D()
  trees.forEach(([x,y,z,s],i)=>{
   o.position.set(x,y,z);o.rotation.y=i*2.39;o.scale.set(s,1,s);o.updateMatrix();m.setMatrixAt(i,o.matrix)
  })
  m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();scene.add(m)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(faces);g.computeVertexNormals()
  const rails=new T.Mesh(g,new T.MeshLambertMaterial({map:lace,alphaTest:.5,side:T.DoubleSide}))
  rails.castShadow=rails.receiveShadow=true;scene.add(rails)
  lamp(-11.45,-17.67);lamp(-1.28,-20.94);fountain(-7.93,-24.24)
  pillar(10.73,34.4);pillar(15.56,32.67);pillar(-6.97,-29.52);pillar(-1.81,-30.5)
  return {trees,lamps,posts,benches:faces.length/6,crowns:m}
 }
 return {side,finish}
}

// Frentes que miran a la plaza. Los identificadores son partes del recorte local
// del Catastro. Al renovarlo se deben revisar también los anclajes de los toldos.
export function frontage({scene,height,box,groundFrame,block,cyl,iron},fronts){
 const ochre=0xc79853,white=0xfaf8f1,glass=0x51616a,blue=0x16367c
 function lettering(x,y,z,a,w,h,text,tint){
  const e=document.createElement('canvas');e.width=1024;e.height=128
  const c=e.getContext('2d')
  c.fillStyle=tint;c.font='bold 83px Georgia';c.textAlign='center';c.fillText(text,512,96,966)
  const t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,alphaTest:.45}))
  m.position.set(x,y,z);m.rotation.y=a;scene.add(m)
 }
 function cafe(x,z,a,color){
  const g=groundFrame(x,z,a,.5)
  block(x,z,1.52,.62,a,'Terraza')
  g(0,.78,0,.64,.06,.65,color);g(0,.4,0,.06,.77,.06,iron);g(0,.13,0,.39,.08,.36,iron)
  for(let s of [-1,1]){
   g(.54*s,.49,0,.39,.057,.43,color)
   for(let v of [-1,1]){
    g(.4*s,.28,v*.18,.04,.48,.039,color);g(.72*s,.49,v*.18,.04,.88,.04,color)
   }
   for(let j=0;j<3;j++)g(.72*s,.7+j*.11,0,.045,.086,.4,color)
  }
 }
 for(const {cx,cz,a,w,f,top,id,n,floors} of fronts){
  const ca=cos(a),sa=sin(a),X=(u,d)=>cx+u*ca+d*sa,Z=(u,d)=>cz-u*sa+d*ca
  const y=height(cx,cz),warm=id===117||id===115||id===124||id===22
  const trim=warm?ochre:0xe9e5d9
  f(0,top-.46,.14,w,.16,.31,trim)
  for(let i of [-1,1])f(i*(w/2-.14),(top+y)/2,.057,.26,top-y,.12,trim)
  for(let j=0;j<n;j++){
   let u=w*((j+.5)/n-.5)
   for(let l=1;l<floors;l++){
    const v=top-(floors-l)*3.25+1.5
    if(l===1&&[119,126,125,115,22,155].includes(id)){
     // Mirador acristalado de madera con travesaños y antepecho de hierro.
     f(u,v-.03,.45,1.98,2.38,.46,white)
     const pane=windowPane(glass,X(u,0),Z(u,0))
     f(u,v,.698,1.79,2.18,.06,pane)
     for(let k=-2;k<=2;k++)f(u+k*.446,v,.758,.052,2.23,.057,white)
     for(let k=-2;k<=2;k++)f(u,v+k*.53,.755,1.83,.043,.071,white)
     for(let s of [-1,1]){
      f(u+s*1.005,v,.473,.04,2.15,.42,pane)
      f(u+s*1.026,v,.48,.049,2.18,.05,white)
      f(u,v+s*1.21,.41,2.13,.14,.95,trim)
     }
     f(u,v-.48,.84,2.09,.046,.069,iron)
     for(let k=-7;k<=7;k++)f(u+k*.14,v-.82,.836,.024,.68,.029,iron)
    }else if(warm||id===118){
     for(let s of [-1,1])f(u+s*.8,v,.1,.13,2.4,.15,trim)
     f(u,v+1.21,.155,1.93,.19,.33,trim);f(u,v+1.34,.14,1.65,.09,.26,trim)
    }
   }
  }
  if(warm){
   f(0,top-2.95,.32,w,.14,.71,trim)
   f(0,top-1.99,.693,w,.06,.058,iron)
   for(let k=-Math.floor(w*3);k<=Math.floor(w*3);k++)f(k/6,top-2.46,.69,.023,.96,.029,iron)
  }
  if(id===118||id===137||id===95||id===124||id===155){
   let cadiz=id===118,sweets=id===137,bar=id===95
   const fabric=bar?0x303b37:cadiz?0xefe3ba:sweets?0xeed7b8:0xeae3d5
   const edge=cadiz?blue:bar?0x293832:sweets?0xe5cca0:0x374b64
   const title=cadiz?'PEÑA CADISTA':sweets?'ALFAJORES':bar?'BAR CÁDIZ':''
   const span=min(8.9,w-.85),u0=id===118?1.5:0
   for(let s of [-1,1]){
    let u=u0+s*span*.25,d=1.97
    const base=height(X(u,0),Z(u,0))
    f(u,base+1.4,.285,span/2-.08,3.54,.145,white)
    f(u,base+1.24,.376,span/2-.42,2.74,.067,0x44332b)
    for(let k=-1;k<=1;k++){
     f(u+k*(span/2-.52)/3,base+1.5,.426,(span/2-.71)/3,1.74,.05,lit(0x2d3e42,'shop'))
     f(u+k*(span/2-.52)/3,base+.394,.428,(span/2-.71)/3,.44,.05,0x695241)
    }
    box(X(u,1.1),base+2.94,Z(u,1.1),span/2-.06,.082,1.87,fabric,a,.276)
    f(u,base+2.52,d,span/2-.06,.31,.095,edge)
    for(let k of [-1,1])box(X(u+k*(span/4-.095),1.1),base+2.72,Z(u+k*(span/4-.095),1.1),.033,.041,1.8,iron,a,.12)
    if(title)lettering(X(u,2.028),base+2.52,Z(u,2.028),a,span*.38,.319,title,sweets?'#314877':'#ffe094')
    if(cadiz||bar){
     // Dejar libre la esquina del giro desde Varos bajo el toldo del bar.
     const seat=bar?u*.56:u,depth=bar?.93:1.05
     cafe(X(seat,depth),Z(seat,depth),a,cadiz?0xe6a923:0x476253)
    }
   }
  }
  if(id!==22){
   const count=Math.ceil(w/.59)
   for(let i=0;i<count;i++){
    const u=w*((i+.5)/count-.5),width=[125,126].includes(id)?1:1.55
    const g=groundFrame(X(u,width/2),Z(u,width/2),a,.48)
    g(0,.015,0,w/count-.012,.124,width,0x9e978d)
    g(0,.026,width/2-.02,w/count-.014,.153,.177,0xc0ad95)
   }
  }
  if([115,116,117,118,119,155].includes(id)){
   let count=Math.floor(w/2.5)
   for(let i=0;i<count;i++){
    let u=w*((i+.5)/count-.5),x=X(u,1.42),z=Z(u,1.42),v=height(x,z)
    block(x,z,.22,.22,0,'Bolardo');cyl(x,v+.35,z,.148,.57,iron);cyl(x,v+.63,z,.185,.092,iron);cyl(x,v+.133,z,.201,.105,iron)
   }
  }
 }
 // Terraza en la cabecera norte. El paso central queda abierto hacia San Juan.
 for(let [x,z] of [[-16.5,-19.3],[-13.65,-22.3]]){
  const y=height(x,z),a=.68
  block(x,z,.26,.26);cyl(x,y+1.37,z,.065,2.72,iron)
  for(let s of [-1,1]){
   box(x+sin(a)*s*.68,y+2.68,z+cos(a)*s*.68,2.75,.066,1.41,0x34433d,a,s*.209)
   box(x+sin(a)*s*1.36,y+2.42,z+cos(a)*s*1.36,2.75,.274,.063,0x263531,a)
   box(x+cos(a)*s*1.36,y+2.42,z-sin(a)*s*1.36,.063,.274,2.76,0x263531,a)
   cafe(x+sin(a)*s*.76,z+cos(a)*s*.76,a,0x62685f)
  }
  lettering(x+sin(a)*1.398,y+2.42,z+cos(a)*1.398,a,1.96,.29,'BAR CÁDIZ','#fbe4b2')
 }
 // Paso de peatones en la embocadura del cañón y cruce del lateral este.
 for(const [x,z,a,w] of [[9.52,53.35,.314,3.56],[17.22,10.36,.238,3.82],[-12.34,9.74,.462,3.31]]){
  for(let i=-2;i<=2;i++){
   const u=i*w/5
   groundFrame(x+cos(a)*u,z-sin(a)*u,a,1)(0,.055,0,w*.105,.013,2.6,0xe4e1d4)
  }
 }
}
