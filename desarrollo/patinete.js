import * as T from 'three'
import {covers} from './coches.js'
import {roads} from './barrio.json'
const {cos,sin,PI,atan2,hypot,min,max,abs}=Math
// Salida al pie del arco. Los dos sentidos se separan en los tramos largos
// y confluyen en el paso estrecho de la desembocadura de San Juan.
function circuito(){
 const way=id=>roads.find(r=>r.id===id).p
 const reverse=id=>way(id).slice().reverse()
 const axis=[...way(228365425).slice(-4),...reverse(188035976).slice(1),
  ...reverse(1323816498),...reverse(391412814).slice(1,-4)]
 function lane(side){
  return axis.map(([x,z],i)=>{
   const [u,v]=axis[max(0,i-1)],[a,b]=axis[min(i+1,axis.length-1)]
   // La acera oeste se estrecha en San Juan a la altura de Z = −230.
   const offset=side===1&&z>=-247&&z<=-213 ? -.15 : side*.73
   const k=offset/hypot(a-u,b-v)
   return [x-k*(b-v),z+k*(a-u)]
  })
 }
 const p=[[-81,-408.7],[-84,-407.3],[-87.4,-405.6],...lane(1).slice(1),
  [-7.4,-72],[-6.3,-66],[-4.5,-62],[-2.8,-57],[-1.4,-39],[-1.3,-34.2],
  [-4.5,-32],[-18,-32],[-26,-24],[-24.5,-22.5],[-23.5,-14.5],[-21.5,-12],
  [-12.5,7],[-10.5,9],[-8.5,15.5],[1,34.5],[4.5,39],[5,42],[13.5,42],
  [20.5,35.5],[22,32.5],[21,26.5],[19.1,24.5],[16.4,8],[14,.5],[12.9,-7.5],
  [11,-12],[10.5,-19.5],[8.6,-25],[5.3,-29.4],[.4,-32.5],[-.3,-38],
  [-1.4,-57],[-3.1,-62],[-4.6,-66.5],[-5.7,-72],...lane(-1).slice(1).reverse(),
  [-86,-404.7],[-82,-406],[-79.9,-407.7],[-79.9,-408.7]].map(q=>new T.Vector2(...q))
 // Redondear las esquinas sin invadir las fachadas.
 const path=new T.CurvePath()
 const trim=(b,c)=>b.clone().lerp(c,min(.4,2.1/b.distanceTo(c)))
 for(let i=0;i<p.length;i++){
  const a=p.at(i-1),b=p[i],c=p[(i+1)%p.length]
  path.add(new T.QuadraticBezierCurve(trim(b,a),b,trim(b,c)))
  path.add(new T.LineCurve(trim(b,c),trim(c,b)))
 }
 const length=path.getLength()
 const at=d=>path.getPoint(((d%length)+length)%length/length)
 return {at,length}
}

// La barba y el bigote ocupan la propia piel. El punteado no modifica el
// perfil del mentón y se funde en una sombra al ver al vecino desde lejos.
function rostro(){
 const canvas=document.createElement('canvas'),w=canvas.width=1024,h=canvas.height=384
 const c=canvas.getContext('2d')
 c.fillStyle='#c48258';c.fillRect(0,0,w,h)
 let seed=341
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let row=0;row<146;row++){
  const y=1.30+row/1000
  for(let col=-246;col<246;col++){
   const a=abs(col)*2*PI/w
   // Difuminar el borde del vello en las mejillas y junto a los labios.
   const fade=d=>max(0,min(1,d))
   const moustache=fade((.48-a)*10)*fade((y-1.378+.012*a)*160)*fade((1.405-.09*a*a-y)*130)
   const chin=fade((1.355+.091*min(1,a/1.49)-y)*48)*fade((1.53-a)*8)*
    max(fade((a-.26)*7),fade((1.358-y)*80))
   const density=max(chin,moustache)
   if(!density)continue
   const x=w/2+col,v=h-1-row
   if(rand()<density){
    c.fillStyle=moustache?'#53443776':'#50464657'
    c.fillRect(x,v,1,1)
   }
   if(rand()<density*(moustache ? .18 : .109)){
    c.fillStyle=rand()<.16?'#d9b49494':'#312c29bc'
    c.fillRect(x+rand(),v,1+rand()*.45,1.3+rand()*1.25)
   }
  }
 }
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const pos=[],uv=[],tri=[],n=36
 // Cota, semiancho, fondo y centro de las secciones de la cara.
 const profile=[[1.30,.025,.03,.146],[1.317,.086,.084,.13],[1.345,.128,.132,.102],
  [1.385,.159,.157,.082],[1.446,.183,.172,.07],[1.50,.187,.178,.063],
  [1.563,.17,.165,.058],[1.65,.09,.09,.043]]
 for(const [j,[y,rx,rz,z]] of profile.entries())for(let i=0;i<=n;i++){
  const t=(i/n-.5)*2*PI,k=pos.length/3
  pos.push(rx*sin(t),y,z+rz*cos(t));uv.push(i/n,(y-1.30)*1000/h)
  if(i&&j)tri.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(tri);g.computeVertexNormals()
 const face=new T.Mesh(g,new T.MeshLambertMaterial({map}))
 face.name='Barba y bigote de tres días'
 return face
}

// Patinete de tracción trasera, eje local +Z hacia delante. La figura con gorro
// mide 1,53 m sobre la plataforma, con los dos pies en línea y las rodillas flexionadas.
export function buildScooter(scene,height){
 const m=new T.Group(),body=new T.Group(),wheel=[],batches=new Map()
 m.add(body);m.name='Vecino en patinete';scene.add(m)
 const cube=new T.BoxGeometry(),ball=new T.DodecahedronGeometry(1),tube=new T.CylinderGeometry(.5,.5,1,14)
 const ink=0x202126,steel=0x909897,shoe=0x644435,khaki=0x575f3d,wool=0x993b2b,skin=0xc48258,hair=0x67594b
 const vec=(...a)=>new T.Vector3(...a)
 const temp=new T.Object3D()
 function add(g,x,y,z,w,h,d,c,rot){
  temp.position.set(x,y,z);temp.scale.set(w,h,d)
  if(rot?.isQuaternion)temp.quaternion.copy(rot)
  else temp.rotation.set(...(rot||[0,0,0]))
  temp.updateMatrix()
  if(!batches.has(g))batches.set(g,[])
  batches.get(g).push([temp.matrix.clone(),new T.Color(c)])
 }
 const B=(...args)=>add(cube,...args),O=(...args)=>add(ball,...args)
 function rod(A,B,width,c){
  const u=vec(...A),v=vec(...B),p=u.clone().lerp(v,.5)
  add(tube,p.x,p.y,p.z,width,u.distanceTo(v)+.005,width,c,new T.Quaternion().setFromUnitVectors(vec(0,1,0),v.sub(u).normalize()))
 }
 function mesh(parent,g,c,lit=false){
  const a=new T.Mesh(g,lit?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}))
  parent.add(a);return a
 }
 const tire=new T.TorusGeometry(.098,.027,8,24),hub=new T.CylinderGeometry(.077,.077,.055,20)
 for(const s of [-1,1]){
  const w=new T.Group();body.add(w);w.position.set(0,.125,s*.466);wheel.push(w)
  mesh(w,tire,ink).rotation.y=PI/2;mesh(w,hub,0x41444a).rotation.z=PI/2
  for(let i of [-1,1]){
   const stripe=mesh(w,new T.BoxGeometry(.008,.015,.114),0xd99b24)
   stripe.position.x=.03*i
   rod([i*.048,.125,s*.466],[i*.048,.213,s*.356],.035,steel)
  }
 }
 B(0,.155,0,.194,.082,.752,ink);B(0,.202,0,.19,.014,.706,0x484848)
 B(0,.163,0,.198,.022,.687,0xed9b22)
 rod([0,.125,.466],[0,1.05,.364],.054,ink)
 rod([0,.3,.447],[0,.78,.394],.059,0xd78b28)
 rod([-.29,1.05,.364],[.29,1.05,.364],.038,steel)
 for(const s of [-1,1])rod([s*.14,1.05,.364],[s*.293,1.05,.364],.05,ink)
 B(0,1.05,.373,.113,.077,.096,ink);B(0,1.094,.365,.061,.012,.056,0x65c9d4)
 const head=mesh(body,new T.CircleGeometry(.032,14),0xfffacf,true);head.position.set(0,1.051,.424)
 const tail=mesh(body,new T.BoxGeometry(.09,.036,.055),0xff3525,true);tail.position.set(0,.262,-.451)
 const cable=new T.CatmullRomCurve3([vec(-.17,1.041,.371),vec(-.13,.91,.51),vec(-.025,.65,.467),vec(0,.31,.454)])
 mesh(body,new T.TubeGeometry(cable,14,.006,5,false),ink)
 // Botas, rodilleras remendadas y abrigo con bolsillos.
 for(const s of [-1,1]){
  const toe=.17*s-.033
  B(.024*s,.267,toe,.137,.111,.274,shoe,[0,s*.18,0])
  B(.024*s,.226,toe,.15,.036,.284,ink,[0,s*.18,0])
  const hip=[.09*s,.832,-.133],knee=[.089*s,.562,toe*.59+.048],ankle=[.032*s,.304,toe-.041]
  rod(hip,knee,.181,0x36475a);rod(knee,ankle,.15,0x43566b);O(...knee,.085,.094,.084,0x3a4b60)
  if(s>0)B(.106,.56,knee[2]+.079,.089,.092,.012,0x807353,[.2,0,.19])
  const shoulder=[.208*s,1.185,-.022],elbow=[.253*s,.96,.099],hand=[s*.211,1.052,.364]
  rod(shoulder,elbow,.155,khaki);rod(elbow,hand,.134,0x646b45)
  O(...shoulder,.094,.096,.095,khaki);O(...elbow,.076,.083,.086,0x715436)
  O(...hand,.061,.057,.063,skin)
 }
 B(0,1.008,-.099,.402,.512,.325,khaki,[.225,0,0])
 B(0,.833,-.131,.46,.169,.362,0x51573e,[.085,0,0])
 B(0,1.02,.079,.014,.494,.014,0xc0ad83,[.225,0,0])
 for(let i of [-1,1]){
  B(i*.134,.887,.061,.125,.138,.047,0x77754e,[.2,0,i*.063])
  B(i*.134,.935,.096,.135,.041,.016,0x494e36,[.16,0,0])
  B(i*.15,1.137,-.047,.048,.29,.37,0x5d402c,[.225,0,0])
 }
 // Mochila de lona y manta enrollada con dos correas.
 B(0,1.059,-.337,.38,.406,.246,0x80502e,[.18,0,0])
 B(0,1.013,-.471,.316,.197,.082,0xa5733e,[.18,0,0])
 rod([-.251,1.28,-.346],[.251,1.28,-.346],.18,0x607583)
 for(let s of [-1,1])rod([.158*s,1.28,-.346],[.195*s,1.28,-.346],.19,shoe)
 O(0,1.248,.01,.242,.086,.23,0xba792b)
 B(-.105,1.176,.192,.117,.245,.05,0xca8b32,[.24,0,-.17])
 // Gorro, patillas, orejas, cejas y facciones.
 body.add(rostro())
 O(0,1.489,-.024,.195,.164,.174,hair)
 for(let s of [-1,1]){
  O(.178*s,1.443,.073,.043,.054,.04,skin)
  O(.189*s,1.445,.1,.02,.031,.012,0xb36a48)
  O(.18*s,1.507,.086,.022,.066,.037,hair)
  O(.072*s,1.481,.222,.019,.022,.016,ink)
  O(.068*s,1.488,.236,.005,.005,.004,0xffefd7)
  B(.077*s,1.519,.221,.079,.017,.016,hair,[0,s*.43,s*.09])
  O(.021*s,1.368,.236,.026,.004,.004,0x603c31,[0,s*.16,-s*.07])
 }
 O(0,1.432,.242,.043,.043,.05,0xd79169)
 O(0,1.613,.015,.213,.143,.209,wool,[-.27,0,0])
 add(tube,0,1.562,.045,.434,.084,.424,0x7d3026,[-.124,0,0])
 B(-.101,1.569,.234,.068,.046,.023,0xd19755,[0,-.45,0])
 for(const [g,parts] of batches){
  const inst=new T.InstancedMesh(g,new T.MeshLambertMaterial(),parts.length)
  parts.forEach(([a,c],i)=>{inst.setMatrixAt(i,a);inst.setColorAt(i,c)})
  body.add(inst)
 }
 const shade=new T.Mesh(new T.CircleGeometry(1,20),new T.MeshBasicMaterial({transparent:true,opacity:.22,color:0x342819,depthWrite:false}))
 shade.rotation.x=-PI/2;shade.scale.set(.24,.62,1);shade.position.y=.045;body.add(shade)
 const {at,length}=circuito()
 let distance=0,speed=3.45,sign=1,waiting=0,turn=0
 function pose(){
  const p=at(distance),a=at(distance-.466*sign),b=at(distance+.466*sign)
  const h0=height(a.x,a.y),h1=height(b.x,b.y)
  m.position.set(p.x,(h0+h1)/2+.05,p.y)
  m.rotation.y=atan2(b.x-a.x,b.y-a.y)
  const dir=b.clone().sub(a).normalize(),lead=at(distance+1.15*sign).sub(p).normalize()
  body.rotation.set(-atan2(h1-h0,.932),0,max(-.14,min(.14,dir.cross(lead)*speed*.18)),'YXZ')
  for(const w of wheel)w.rotation.x=distance*sign/.125
 }
 function update(dt,cars,people,x,z){
  if(turn>0){
   turn=max(0,turn-dt/1.1)
   pose()
   m.rotation.y-=PI*turn*turn*(3-2*turn)
   return
  }
  const ahead=at(distance+sign*(.9+speed*.32))
  const blocked=cars.some(c=>covers(c,ahead.x,ahead.y,.57))||
   hypot(x-ahead.x,z-ahead.y)<.69||people.some(({npc:{m}})=>hypot(m.position.x-ahead.x,m.position.z-ahead.y)<.64)
  const p=at(distance),r=at(distance+sign*2.7).sub(p).normalize(),q=p.clone().sub(at(distance-sign)).normalize()
  const target=blocked?0:3.85-1.95*min(1,abs(q.cross(r))*1.6)
  speed+=max(-6*dt,min(2.4*dt,target-speed))
  waiting=speed<.15?waiting+dt:0
  if(waiting>2.5){sign*=-1;waiting=0;turn=1;speed=0;return}
  distance=(distance+sign*dt*speed+length)%length
  pose()
  m.visible=hypot(x-p.x,z-p.y)<100
 }
 function start(d){distance=d;speed=3.45;sign=1;waiting=turn=0;pose()}
 start(0)
 return {m,update,start,at,length}
}
