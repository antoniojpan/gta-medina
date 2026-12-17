import * as T from 'three'

const {sin,cos,abs,min,max,hypot,PI}=Math
const clamp=(v,l,h)=>max(l,min(h,v))
// Utilitario urbano. La caja cubre la chapa sin contar los retrovisores.
const scale=.90,vertical=.96,axle=1.205*scale,track=.764*scale
const length=1.92*scale,width=.835*scale

// El eje +Z del modelo apunta al frente, igual que el jugador.
// En el lateral este los tres morros miran al norte. En la cabecera, al oeste.
export const parking=[
 [13.56,-12.92,PI+.231,0xb8342a],[16.6,.01,PI+.231,0xe6e6e1],[21.47,20.7,PI+.231,0x546577],
 [-5,-35.32,PI+1.831,0xd8d8d2],[4.84,-33.17,PI+1.013,0x2f4254]
]

export function local(car,u,v){
 const s=sin(car.yaw),c=cos(car.yaw)
 return [car.x+c*u+s*v,car.z-s*u+c*v]
}
export const outline=car=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>local(car,u*width,v*length))
export function covers(car,x,z,pad=0){
 const s=sin(car.yaw),c=cos(car.yaw),dx=x-car.x,dz=z-car.z
 return abs(c*dx-s*dz)<width+pad&&abs(s*dx+c*dz)<length+pad
}

// Las esquinas de los coches pueden chocar aun sin contener un vértice del otro.
function overlap(a,b){
 const dx=b.x-a.x,dz=b.z-a.z
 if(dx*dx+dz*dz>20)return false
 const s=abs(sin(a.yaw-b.yaw)),c=abs(cos(a.yaw-b.yaw))
 for(const {yaw} of [a,b]){
  if(abs(dx*cos(yaw)-dz*sin(yaw))>width*(1+c)+length*s)return false
  if(abs(dx*sin(yaw)+dz*cos(yaw))>length*(1+c)+width*s)return false
 }
 return true
}

// Cada textura de suelo tiene su propia máscara par-impar, con huecos.
// Indexar por bandas solo acorta la búsqueda. El cruce se calcula en metros
// sin redondear la posición del vehículo a la rejilla del peatón.
function pavedArea(rings){
 const rows=new Map()
 for(const ring of rings){
  let [x,z]=ring.at(-1)
  for(const [u,v] of ring){
   if(v!==z){
    const edge=[x,z,(u-x)/(v-z),min(z,v),max(z,v)]
    for(let i=Math.floor(edge[3]/4);i<=Math.floor(edge[4]/4);i++){
     if(!rows.has(i))rows.set(i,[])
     rows.get(i).push(edge)
    }
   }
   x=u;z=v
  }
 }
 return (x,z)=>{
  const edges=rows.get(Math.floor(z/4))
  let hit=false
  if(edges)for(const [a,b,slope,lo,hi] of edges)
   if(z>=lo&&z<hi&&x<a+(z-b)*slope)hit=!hit
  return hit
 }
}

// El coche puede maniobrar en toda la superficie pavimentada. Las líneas
// centrales de OSM no describen el contorno de un cruce ni de una plaza.
export function traffic(masks){
 const paved=masks.map(pavedArea),borders=new Map(),reserved=new Map()
 const key=(i,j)=>i*1000+j
 const radius=hypot(width,length)
 function boundary(p,name='Mobiliario'){
  let [a,b]=p.at(-1)
  for(const [x,z] of p){
   const edge=[a,b,x,z,name]
   for(let i=Math.floor((min(a,x)-radius)/8);i<=Math.floor((max(a,x)+radius)/8);i++)
   for(let j=Math.floor((min(b,z)-radius)/8);j<=Math.floor((max(b,z)+radius)/8);j++){
    const k=key(i,j)
    if(!borders.has(k))borders.set(k,[])
    borders.get(k).push(edge)
   }
   a=x;b=z
  }
 }
 function reserve(ring,name){
  boundary(ring,name)
  const contains=pavedArea([ring])
  const zs=ring.map(p=>p[1])
  for(let i=Math.floor(min(...zs)/8);i<=Math.floor(max(...zs)/8);i++){
   if(!reserved.has(i))reserved.set(i,[])
   reserved.get(i).push([contains,name])
  }
 }
 function obstacle({x,z,yaw}){
  const row=Math.floor(z/8)
  for(const [contains,name] of reserved.get(row)||[])if(contains(x,z))return name
  const k=key(Math.floor(x/8),row),c=cos(yaw),s=sin(yaw)
  for(const [a,b,p,q,name] of borders.get(k)||[]){
   const u=(a-x)*c-(b-z)*s,v=(a-x)*s+(b-z)*c
   const U=(p-x)*c-(q-z)*s,V=(p-x)*s+(q-z)*c
   if(min(u,U)>width||max(u,U)<-width||min(v,V)>length||max(v,V)<-length)continue
   if(abs(u*V-v*U)<=width*abs(V-v)+length*abs(U-u))return name
  }
  return paved.some(contains=>contains(x,z))?'':'Fin del pavimento'
 }
 return {boundary,reserve,obstacle,clear:pose=>!obstacle(pose)}
}

function coachwork(scene,color){
 const root=new T.Group(),unit=new T.BoxGeometry(),parts=[],dummy=new T.Object3D()
 root.scale.set(scale,vertical,scale)
 scene.add(root)
 function box(x,y,z,w,h,d,tint,angle=0){
  dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.x=angle;dummy.updateMatrix()
  parts.push([dummy.matrix.clone(),new T.Color(tint)])
 }
 const black=0x20262c,glass=0x294455,chrome=0xc2c9c8
 box(0,.37,0,1.62,.21,3.8,black)
 box(0,.63,0,1.67,.51,3.73,color)
 box(0,.88,1.35,1.61,.09,.96,color,.052)
 box(0,1.13,-.15,1.52,.55,1.82,glass)
 box(0,1.14,.91,1.52,.70,.09,glass,-.58)
 box(0,1.14,-1.23,1.51,.7,.085,glass,-.54)
 box(0,1.45,-.16,1.58,.11,1.87,color)
 box(0,1.45,-1.12,1.58,.065,.18,black)
 box(0,.60,1.883,.88,.25,.045,black)
 box(0,.86,-1.858,1.6,.08,.08,color)
 box(0,.83,-1.898,1.56,.028,.023,chrome)
 box(0,.73,-1.876,.87,.09,.028,black)
 box(0,.742,-1.895,.13,.074,.025,chrome)
 box(0,.53,-1.884,.665,.203,.048,black)
 box(0,1.414,-1.137,.45,.035,.038,0xa3121d)
 box(0,1.04,-1.35,.61,.038,.053,black,.54)
 for(let row=0;row<3;row++)box(0,.63+row*.06,1.91,.73,.02,.02,chrome)
 // Montantes y cristal lateral de las ventanillas triangulares.
 for(const end of [-1,1])for(let i=0;i<8;i++){
  const z=-.155+end*(.91+i*.043),h=.545-i*.066
  box(0,.873+h/2,z,1.509,h,.046,glass)
 }
 for(const i of [-1,1]){
  box(0,.35,i*1.88,1.63,.118,.10,black)
  box(0,.53,i*1.92,.54,.127,.027,0xf6f2e7)
  box(-.244,.53,i*1.936,.044,.123,.012,0x203f9f)
  for(let j=0;j<7;j++)box(.19-j*.059,.53,i*1.936,.032,.066,.01,black)
  box(.777*i,1.33,-.77,.029,.18,.072,color)
  box(.787*i,1.14,-.18,.06,.55,.09,black)
  box(.759*i,1.15,.915,.064,.7,.09,color,-.58)
  box(.759*i,1.15,-1.22,.078,.7,.09,color,.54)
  box(.837*i,.68,-.18,.015,.35,.015,black)
  box(.84*i,.78,.02,.025,.038,.18,chrome)
  box(.84*i,.78,-.91,.025,.038,.18,chrome)
  box(.86*i,1.015,.82,.16,.10,.16,black)
  box(.59*i,.717,1.87,.37,.15,.036,0xffefc6)
  box(.591*i,.74,-1.87,.415,.16,.055,0xc6201b)
  box(.591*i,.657,-1.87,.40,.047,.05,chrome)
 }
 const shell=new T.InstancedMesh(unit,new T.MeshLambertMaterial(),parts.length)
 parts.forEach(([m,t],i)=>{shell.setMatrixAt(i,m);shell.setColorAt(i,t)})
 shell.receiveShadow=true;root.add(shell)
 // Cilindros con flancos de goma y llantas de metal.
 const wheel=new T.CylinderGeometry(.324,.324,.198,16)
 const rubber=new T.MeshLambertMaterial({color:0x171a20}),alloy=new T.MeshLambertMaterial({color:0x919ca5})
 wheel.rotateZ(PI/2)
 const wheels=[]
 for(const front of [-1,1])for(const side of [-1,1]){
  const m=new T.Mesh(wheel,rubber),rim=new T.Mesh(wheel,alloy)
  m.position.set(side*.764,.354,1.205*front)
  rim.scale.set(1.05,.60,.60);m.add(rim);root.add(m);wheels.push(m)
 }
 const shade=new T.Mesh(new T.PlaneGeometry(1.79,3.91),new T.MeshBasicMaterial({transparent:true,opacity:.31,depthWrite:false,color:0x15141a}))
 shade.rotation.x=-PI/2;shade.position.y=.095;root.add(shade)
 const signals=new T.Group(),brakes=new T.MeshBasicMaterial({color:0xff3120})
 const lamp=new T.MeshBasicMaterial({color:0xfff3bd})
 for(const i of [-1,1])for(const front of [-1,1]){
  const m=new T.Mesh(unit,front===1?lamp:brakes)
  m.scale.set(.36,.125,.02);m.position.set(.59*i,.74,front*1.903);signals.add(m)
 }
 signals.visible=false;root.add(signals)
 return {root,wheels,signals,brakes}
}

export function vehicle(scene,initial,height){
 const [x,z,yaw,color]=initial
 const {root,wheels,signals,brakes}=coachwork(scene,color)
 const car={x,z,yaw,color,root,nose:1.9*scale,steer:0,speed:0,blocked:0,blockedBy:'',braking:false}
 car.pose=()=>{
  const h=(u,v)=>height(...local(car,u,v))
  const pitch=-Math.atan((h(0,axle)-h(0,-axle))/(2*axle))
  const roll=Math.atan((h(track,0)-h(-track,0))/(2*track)*cos(pitch))
  root.rotation.set(pitch,car.yaw,roll,'YXZ')
  root.position.set(car.x,(h(0,axle)+h(0,-axle))*.5+.03,car.z)
  for(let j=0;j<wheels.length;j++){
   const m=wheels[j],p=m.position
   m.rotation.y=j>=2?car.steer:0
   p.y=0
   const point=p.clone().multiply(root.scale).applyEuler(root.rotation).add(root.position)
   p.y=(height(point.x,point.z)+.045+vertical*.324-point.y)/(vertical*max(.7,cos(pitch)*cos(roll)))
  }
  brakes.color.setHex(car.braking?0xff4931:car.speed<-.1?0xfff4db:0xbd1712)
 }
 car.active=on=>{signals.visible=on;car.speed=car.steer=car.blocked=0;car.blockedBy='';car.braking=false;car.pose()}
 car.reset=()=>{Object.assign(car,{x,z,yaw});car.active(false)}
 car.pose()
 return car
}

// Modelo de bicicleta con avance firmado. Subpasos cortos para evitar saltos
// a través de un bolardo en fotogramas lentos. El eje trasero guía el giro.
export function drive(car,dt,keys,obstacle){
 const key=(a,b)=>keys[a]||keys[b]?1:0
 const throttle=key('ArrowUp','KeyW')-key('ArrowDown','KeyS')
 const turn=key('ArrowLeft','KeyA')-key('ArrowRight','KeyD')
 const n=max(1,Math.ceil(dt*120)),h=dt/n
 car.braking=!!keys.Space||throttle*car.speed<0
 for(let j=0;j<n;j++){
  const target=turn*.59/(1+.005*car.speed**2)
  const rate=turn?2.55:4.7
  car.steer+=clamp(target-car.steer,-rate*h,rate*h)
  const braking=keys.Space||throttle*car.speed<0
  if(braking||!throttle){
   const loss=(keys.Space?12:braking?8.8:2.9)*h
   car.speed-=clamp(car.speed,-loss,loss)
  }else if(car.speed>=6&&abs(car.steer)>.13){
   // Moderar la entrada en curvas cerradas manteniendo el acelerador.
   car.speed=max(6,car.speed-6.5*h)
  }else car.speed=clamp(car.speed+h*(throttle>0?4.7:-3.8),-4.25,11)
  const d=car.speed*h
  if(!d)continue
  const a=car.yaw
  let contact
  function trial(curvature,pivot=axle){
   const b=a+curvature*d
   const next={yaw:b,x:car.x+d*sin((a+b)*.5)+pivot*(sin(b)-sin(a)),
    z:car.z+d*cos((a+b)*.5)+pivot*(cos(b)-cos(a))}
   const hit=obstacle(next)
   if(!hit)return next
   contact??=hit
   return null
  }
  let next=trial(Math.tan(car.steer)/(2*axle))
  if(!next){
   // En un roce, probar menos giro y después enderezar el morro o la
   // trasera. Siempre avanzamos en el sentido de la marcha y sin solapar.
   const pivot=d>0?axle:-axle
   const bend=(turn||1)*.28
   next=(car.steer&&trial(0))||trial(bend,pivot)||trial(-bend,pivot)
   if(!next&&turn)next=trial(.38*turn,pivot)
   if(!next){
    // El volante debe seguir respondiendo incluso con el coche detenido.
    car.blocked=Math.sign(d);car.blockedBy=contact;car.speed=0;car.braking=true
    continue
   }
   car.speed=clamp(car.speed,-2.8,4)
  }
  car.blocked=0;car.blockedBy=''
  Object.assign(car,next)
 }
 car.pose()
}
export function collision(pose,current,cars,people,traffic,inside){
 if(!inside(pose.x,pose.z))return 'Límite del mapa'
 const fixed=traffic.obstacle(pose)
 if(fixed)return fixed
 for(const car of cars)if(car!==current&&overlap(pose,car))return 'Coche'
 for(const {npc} of people){
  const {x,z}=npc.m.position
  if(covers(pose,x,z,.26))return 'Peatón'
 }
 return ''
}
