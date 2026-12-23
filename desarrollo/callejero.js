import * as T from 'three'

const {min,max,hypot}=Math
export const mapView={x:-57.5,z:-379,scale:(w,h)=>min(w/812,h/1426)}

// Account for object-fit: contain, including the empty bands on narrow screens.
export function mapPoint(canvas,clientX,clientY){
 const b=canvas.getBoundingClientRect(),fit=min(b.width/canvas.width,b.height/canvas.height)
 const dx=(clientX-b.left-b.width/2)/fit,dz=(clientY-b.top-b.height/2)/fit
 if(absOutside(dx,canvas.width)||absOutside(dz,canvas.height))return null
 const scale=mapView.scale(canvas.width,canvas.height)
 return [mapView.x+dx/scale,mapView.z+dz/scale]
}
function absOutside(d,span){return Math.abs(d)>span/2}

export const roadAliases={
 289203475:'Pasadizo del Ayuntamiento',186301292:'Plaza de España',
 1320132830:'Camino del castillo',1047701564:'Acceso al castillo'
}
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
export function matches(places,query){
 const words=fold(query).split(/\s+/)
 const result=places.filter(([name])=>words.every(w=>fold(name).includes(w)||
  (name==='Plaza del Punto'&&['rotonda','glorieta','togado','el'].includes(w))||
  (name==='Calle Álamo'&&w==='alamos')||
  (name==='Nave central de Santiago'&&['interior','artesonado','mudejar'].includes(w))||
  (name==='Iglesia de Santiago'&&['portada','entrada','sur','el','mayor'].includes(w)&&words.includes('santiago'))||
  (name==='Plazuela de Santiago'&&['plazoleta','oeste','poniente'].includes(w)&&words.includes('santiago'))||
  (name==='Patio de Santiago'&&((['atrio','reja'].includes(w)&&words.includes('santiago'))||(w==='interior'&&words.includes('patio'))))||
  (name==='Capilla del Nazareno · Santiago'&&['sacramental','sagrario','camarin','de'].includes(w))||
  (name==='El Show de Tapas'&&['terraza','mesas'].includes(w))||
  (['Nuestra Señora de la Paz','Sobrina de las Trejas'].includes(name)&&'alfajores pasteleria confiteria'.includes(w))||
  (name==='Lola · Frutería del mercado'&&'vender maceta esparragos'.includes(w))||
  (name==='Calle Atahona'&&'telefonica'.includes(w))||
  (name==='Plaza de Abastos'&&'mercado municipal'.includes(w))||
  (name==='Monasterio de San Cristóbal y Santa Rita'&&'monjas de abajo convento agustinas'.includes(w))))
 const rank=([name])=>fold(name).replace(/^(calle|el|la) /,'')===fold(query)?0:1
 return result.sort((a,b)=>rank(a)-rank(b))
}

// Select a walkable point on the longest stretch of each street. Where a plaza
// and a road share a name, prefer the plaza, then the actual seals.
export function directory(roads,plazas,goals,nearest,streetName){
 const entries=new Map(),lengths=new Map()
 for(const {p,name,id} of roads){
  const title=name||roadAliases[id]
  if(!title)continue
  let length=0,options=[]
  for(let j=1;j<p.length;j++){
   const [x,z]=p[j-1],dx=p[j][0]-x,dz=p[j][1]-z,d=hypot(dx,dz),n=Math.ceil(d)
   for(let i=0;i<n;i++){
    const t=(i+.5)/n,u=x+t*dx,v=z+t*dz
    options.push([u,v,length+t*d])
   }
   length+=d
  }
  if(length<=(lengths.get(title)||0))continue
  options.sort((a,b)=>Math.abs(a[2]-length/2)-Math.abs(b[2]-length/2))
  for(const [u,v] of options){
   const q=nearest(u,v,1)
   if(!q||streetName(...q)!==title)continue
   entries.set(title,[title,...q]);lengths.set(title,length);break
  }
 }
 for(const [title,ring] of plazas){
  if(!title)continue
  const avg=i=>ring.reduce((s,p)=>s+p[i],0)/ring.length
  const q=nearest(avg(0),avg(1),8)
  if(q&&streetName(...q)===title)entries.set(title,[title,...q])
 }
 for(const g of goals)entries.set(g[0],g)
 return [...entries.values()].sort((a,b)=>a[0].localeCompare(b[0],'es'))
}

export function searchBox(input,list,places,choose){
 let shown=[],active=0
 function clear(){list.hidden=true;input.value='';shown=[];list.replaceChildren()}
 function pick(item){if(item){clear();input.blur();choose(item)}}
 function mark(){
  for(let [i,b] of [...list.children].entries())b.classList.toggle('selected',i===active)
  list.children[active]?.scrollIntoView({block:'nearest'})
 }
 function suggest(){
  shown=matches(places,input.value);active=0
  list.replaceChildren();list.hidden=false
  if(!shown.length)list.textContent='Sin coincidencias en esta zona'
  for(const item of shown){
   let b=document.createElement('button')
   b.type='button';b.textContent=item[0];b.onclick=()=>pick(item)
   list.append(b)
  }
  list.scrollTop=0
  if(shown.length)list.children[0].classList.add('selected')
 }
 input.oninput=input.onfocus=suggest
 input.onkeydown=e=>{
  e.stopPropagation()
  if(e.key==='Escape'){clear();input.blur();return}
  if(e.key==='Enter'){e.preventDefault();pick(shown[active]);return}
  if((e.key==='ArrowDown'||e.key==='ArrowUp')&&shown.length){
   e.preventDefault();active=(active+(e.key==='ArrowDown'?1:-1)+shown.length)%shown.length;mark()
  }
 }
 return clear
}

// Cumulative distance on the same half-metre cells as the walking planner.
export function profile(canvas,route,level){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height
 c.clearRect(0,0,w,h)
 if(!route.length)return null
 let gain=0,loss=0,distance=0,lo=Infinity,hi=-Infinity,last
 const pts=route.map(([x,z],i)=>{
  let y=level(x,z)
  if(i){
   const [u,v]=route[i-1]
   distance+=hypot(x-u,z-v,y-last)
   gain+=max(0,y-last);loss+=max(0,last-y)
  }
  last=y;lo=min(lo,y);hi=max(hi,y)
  return [distance,y]
 })
 const span=max(hi-lo,4),mid=(hi+lo)/2
 const px=d=>10+(w-20)*d/(distance||1),py=y=>h/2-(h-28)*(y-mid)/span
 c.strokeStyle='#ffffff25';c.lineWidth=2
 for(let i=0;i<3;i++){let y=14+i*(h-28)/2;c.beginPath();c.moveTo(10,y);c.lineTo(w-10,y);c.stroke()}
 c.beginPath();pts.forEach(([d,y],i)=>i?c.lineTo(px(d),py(y)):c.moveTo(px(d),py(y)))
 c.strokeStyle='#83e5cf';c.lineWidth=5;c.lineJoin='round';c.stroke()
 c.lineTo(px(distance),h);c.lineTo(10,h);c.closePath();c.fillStyle='#57c6b330';c.fill()
 for(let [d,y] of [pts[0],pts.at(-1)]){
  c.beginPath();c.arc(px(d),py(y),8,0,Math.PI*2);c.fillStyle=d?'#ffcd70':'#f6fcf9';c.fill()
 }
 return {gain,loss,distance,start:pts[0][1],end:last}
}

// One small dynamic mesh. Anchor marks to the remaining path so they stay
// on the same stones when the player advances. Sample each corner on the DEM.
export function createGuide(scene,ground){
 const geometry=new T.BufferGeometry(),positions=new T.BufferAttribute(new Float32Array(10*24*3),3)
 const colors=new T.BufferAttribute(new Float32Array(positions.array.length),3)
 geometry.setAttribute('position',positions);geometry.setAttribute('color',colors)
 const outline=new T.Color(0xfff9dd),fill=new T.Color(0x00746e)
 for(let i=0;i<positions.count;i++){
  const color=i%24<12?outline:fill
  colors.setXYZ(i,color.r,color.g,color.b)
 }
 const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
 mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh)
 const shape=[[-.48,-.10],[0,.32],[.48,-.10],[.48,-.33],[0,.075],[-.48,-.33]]
 function update(route,enabled){
  let n=0
  for(let i=4;i<min(65,route.length-2)&&enabled;i++){
   if((route.length-1-i)%7!==0)continue
   const [x,z]=route[i],[a,b]=route[i-2],[u,v]=route[i+2],len=hypot(u-a,v-b)
   if(!len)continue
   const dx=(u-a)/len,dz=(v-b)/len
   for(let f of [1,.75])for(let j of [0,1,4,0,4,5,1,2,3,1,3,4]){
    let [l,t]=shape[j],X=x+f*(dx*t-dz*l),Z=z+f*(dz*t+dx*l)
    positions.setXYZ(n++,X,ground(X,Z)+(f===1?.085:.115),Z)
   }
  }
  positions.needsUpdate=true;geometry.setDrawRange(0,n);mesh.visible=n>0
 }
 return {mesh,update}
}

// Match the red pin on the map. A hole in the centre keeps the view through it.
export function createPin(scene){
 const pin=new T.Group(),shape=new T.Shape()
 shape.moveTo(0,0);shape.lineTo(-.32,.46);shape.absarc(0,.70,.4,Math.PI*.8,Math.PI*2.2);shape.closePath()
 const hole=new T.Path()
 hole.absarc(0,.70,.15,0,Math.PI*2,true)
 shape.holes.push(hole)
 const body=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.07,bevelThickness:.018,bevelSize:.018,bevelSegments:2}),
  new T.MeshBasicMaterial({color:0xc3422e}))
 const rim=new T.Mesh(new T.TorusGeometry(.16,.031,6,36),new T.MeshBasicMaterial({color:0xfff8dc}))
 rim.position.set(0,.7,.095);pin.add(body,rim)
 pin.visible=false;scene.add(pin)
 return pin
}
