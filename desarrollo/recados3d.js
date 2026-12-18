import * as T from 'three'
import {lit} from './luz.js'
import {bunch,shops,traders,patches} from './misiones.js'

const {sin,cos,PI,atan2}=Math
// El local de la plaza conserva su toldo. En San Juan se superpone el
// escaparate a la planta baja de la parcela 170, entre Hércules y la Victoria.
export function shopFronts({scene,houses,frame,height,box}){
 for(const [i,[id,edge]] of [[170,6],[137,3]].entries()){
  const [ring]=houses.find(([p,fac,,,n])=>n===id&&fac.includes(edge))
  const [x,z]=ring[edge],[X,Z]=ring[edge+1],a=PI+atan2(z-Z,X-x)
  // Proyectar el punto indicado en San Juan sobre la fachada este.
  const cz=i?(z+Z)/2:shops[i].place[2],cx=x+(X-x)*(cz-z)/(Z-z)
  const y=height(cx,cz),f=frame(cx,cz,a,y)
  const accent=i?0x742c39:0x155655,cream=0xffefcf,brass=0xc39a56
  const at=(u,d)=>[cx+cos(a)*u+sin(a)*d,cz-sin(a)*u+cos(a)*d]
  const depth=i?2.05:1.04
  if(!i){
   f(0,1.3,.29,6.08,3.1,.19,cream)
   f(0,1.25,.42,5.83,2.77,.12,accent)
   for(let j=0;j<20;j++){
    const [u,v]=at((j-9.5)*.303,.66)
    box(u,y+2.94,v,.305,.07,.87,j%2?cream:accent,a,.25)
   }
  }
  for(const s of [-1,1]){
   const u=s*(i?2.23:1.86),w=i?3.7:1.76
   f(u,1.46,.51,w,1.65,.08,lit(0x243b3d,'shop'))
   for(const side of [-1,1])f(u+side*w/2,1.42,.58,.074,1.97,.1,brass)
   for(let row=0;row<3;row++){
    const h=.68+.45*row
    f(u,h,.6,w,.055,.25,cream)
    for(let k=-2;k<=2;k++){
     const q=u+k*w*.19
     f(q,h+.112,.6,w*.155,.17,.18,[0xdfa33c,cream,accent][(k+row+3)%3])
     f(q,h+.112,.698,w*.044,.17,.022,brass)
    }
   }
   f(s*.4,1.32,.52,.76,2.47,.08,0x523526)
   f(s*.4,1.64,.57,.64,1.42,.03,lit(0x203138,'shop'))
   f(s*.09,1.15,.62,.045,.36,.065,brass)
  }
  f(0,2.57,depth,6.08,.54,.11,accent)
  for(const h of [2.335,2.805])f(0,h,depth+.065,6,.019,.02,brass)
  const board=document.createElement('canvas')
  board.width=1024;board.height=88
  const c=board.getContext('2d')
  c.fillStyle='#ffedc5';c.textAlign='center';c.font='bold 59px Georgia'
  c.fillText(shops[i].place[0].toUpperCase(),512,65,976)
  const tex=new T.CanvasTexture(board)
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  const sign=new T.Mesh(new T.PlaneGeometry(5.63,.457),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}))
  const [u,v]=at(0,depth+.083)
  sign.position.set(u,y+2.57,v);sign.rotation.y=a;sign.name=shops[i].place[0];scene.add(sign)
 }
}

export function buildErrands({scene,person,model,unit,tube,cone,paintTex,height,bag,hero}){
 // Se ven los tallos que lleva el jugador y el cordel al cerrar la maceta.
 const bundle=new T.Group()
 hero.m.add(bundle);bundle.position.set(.165,1.08,-.32);bundle.rotation.z=-.37
 const spears=[]
 for(let i=0;i<bunch;i++){
  const stalk=new T.Group(),h=.61+.055*sin(i*7)
  const a=i*2*PI/bunch
  stalk.position.set(.051*cos(a),0,.051*sin(a))
  model(stalk,tube,0,h/2,0,.048,h,.048,i%2?0x78a640:0x507822)
  model(stalk,cone,0,h+.053,0,.069,.136,.069,0x354f2e)
  bundle.add(stalk);spears.push(stalk)
 }
 const tie=model(bundle,tube,0,.355,0,.172,.051,.172,0xd3a058)
 const badge=paintTex(128,c=>{
  c.fillStyle='#fff4d7';c.beginPath();c.roundRect(7,12,114,85,32);c.fill()
  c.beginPath();c.moveTo(41,81);c.lineTo(39,118);c.lineTo(81,81);c.fill()
  c.fillStyle='#154644'
  for(const x of [37,64,91]){c.beginPath();c.arc(x,55,8,0,PI*2);c.fill()}
 },1)
 const talk=new T.SpriteMaterial({map:badge,depthWrite:false})
 for(const trader of traders){
  const {x,z,shirt,place:[,u,v]}=trader,npc=person(shirt,0xc98e69,false)
  npc.m.rotation.y=atan2(u-x,v-z);npc.place(x,z);npc.pose(0,0)
  model(npc.m,unit,0,.91,.182,.455,.66,.025,0xfce6be)
  model(npc.m,unit,0,.83,.202,.26,.16,.02,shirt)
  model(npc.m,unit,0,1.86,0,.47,.12,.43,0xffefd7)
  const sprite=new T.Sprite(talk)
  sprite.position.set(0,2.19,0);sprite.scale.setScalar(.51);npc.m.add(sprite)
  trader.npc=npc
 }
 // Tallos con puntas y hojas en una sola llamada de dibujo por mata.
 const geometry=new T.CylinderGeometry(.13,.5,1,7)
 const material=new T.MeshLambertMaterial(),dummy=new T.Object3D()
 const diamond=new T.OctahedronGeometry(.17)
 const glow=new T.MeshBasicMaterial({color:0xb8ff65})
 for(const p of patches){
  const plant=new T.InstancedMesh(geometry,material,35)
  plant.position.set(p.x,height(p.x,p.z)-.09,p.z)
  function stem(i,x,y,z,w,h,angle,tilt,color){
   dummy.position.set(x,y,z);dummy.scale.set(w,h,w);dummy.rotation.set(tilt,angle,0,'YXZ')
   dummy.updateMatrix();plant.setMatrixAt(i,dummy.matrix);plant.setColorAt(i,new T.Color(color))
  }
  for(let j=0;j<25;j++){
   const a=j*2.4,r=.17+.07*cos(j*71)
   stem(j,sin(a)*r,.16,cos(a)*r,.08,.54+.2*sin(j*9),a,.67+.4*sin(j*8),[0x356236,0x7d9835,0x508245][j%3])
  }
  for(let j=0;j<5;j++){
   const h=.65+.11*cos(j*5),x=.13*sin(j*2.5),z=.12*cos(j*2.5)
   stem(25+j,x,h/2,z,.085,h,0,0,0x7db143)
   stem(30+j,x,h,z,.075,.16,0,0,0x41572e)
  }
  const mark=new T.Mesh(diamond,glow)
  mark.scale.y=1.6;plant.add(mark);scene.add(plant)
  p.plant=plant
 }
 return (x,z,time)=>{
  spears.forEach((s,i)=>s.visible=i<bag.count)
  tie.visible=bag.count===bunch
  for(const p of patches){
   p.plant.visible=bag.available(p)&&Math.hypot(x-p.x,z-p.z)<85
   p.plant.children[0].position.y=1.26+.09*sin(time*3+p.id)
  }
  for(const t of traders)t.npc.m.visible=Math.hypot(x-t.x,z-t.z)<65
 }
}
