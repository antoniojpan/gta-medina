// Materiales y geometría del Cerro. Generación local sin alterar el azar del pueblo.
import * as T from 'three'
const {cos,sin,PI,min,max,hypot,floor,ceil}=Math
export const angle=PI/12
const c=cos(angle),s=sin(angle)
export const world=(u,v)=>[254+c*u+s*v,48.36-s*u+c*v]
export const local=([x,z])=>[c*(x-254)-s*(z-48.36),s*(x-254)+c*(z-48.36)]
export const ring=p=>p.map(([u,v])=>world(u,v))
export const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
export function sequence(seed){
 return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}

// Las sombras cortas de cada mampuesto y la costra de cal siguen viéndose
// en los trozos de pared que quedan fuera del mapa de sombras del sol.
export function materials(paintTex){
 const rand=sequence(711),pick=a=>a[floor(rand()*a.length)]
 function texture(base,draw){
  return paintTex(512,g=>{
   g.fillStyle=base;g.fillRect(0,0,512,512)
   draw(g)
   for(let i=0;i<15800;i++){
    const r=i<270?7+rand()*22:i<1700?1+rand()*6:1+rand()*1.5
    g.fillStyle=i<1700?pick(['#4d412910','#57452213','#fffcec14','#ffffea1a']):pick(['#19150c44','#382c2850','#fffdef66','#e9d8b63a'])
    const x=rand()*512,y=rand()*512
    if(i<1700){
     g.beginPath();g.ellipse(x,y,r,r*(.3+.7*rand()),rand()*PI,0,PI*2);g.fill()
    }else g.fillRect(x,y,r,r*(.6+rand()*.45))
   }
  },1)
 }
 function masonry(g){
  const n=8,h=512/n
  function fill(points,color,dx=0,dy=0){
   g.fillStyle=color;g.beginPath();g.moveTo(points[0][0]+dx,points[0][1]+dy)
   for(const [x,y] of points.slice(1))g.lineTo(x+dx,y+dy)
   g.closePath();g.fill()
  }
  for(let j=0;j<n;j++){
   const y=j*h
   let x=0
   while(x<511){
    let w=h*(1.06+rand()*1.5)
    if(x+w>512-h*.59)w=512-x
    const a=y+1,b=y+h-1,d=4
    const points=[[x+1,a+d*rand()],[x+d*rand()+2,a],[x+w*.64,a+rand()*d*.7],[x+w-1-d*rand(),a],
     [x+w-1,a+2+d*rand()],[x+w-1-rand()*d*.55,b-2],[x+w-3-d*rand(),b],[x+w*.32,b-rand()*d*.65],[x+2,b-rand()*d],[x+1+rand()*d*.5,(a+b)*.5]]
    fill(points,'#453d31',0,1.9)
    fill(points,'#f3efda')
    fill(points,pick(['#c9b991','#ccb98e','#c5b493','#d8c6a5','#b0a387','#b6aa90']),0,1.6)
    fill([points[4],points[5],points[6],points[7],[x+w*.78,b-d]],'#534e4636',0,1.5)
    x+=w
   }
  }
 }
 // Aparejo irregular de núcleo. Las piedras pequeñas rellenan los
 // intersticios entre lajas en vez de seguir las hiladas de los sillares.
 function chipped(g,x,y,w,h,shade){
  const vertices=[]
  for(let i=0;i<8;i++){
   const t=(i+rand()*.63)*PI/4
   vertices.push([x+w*cos(t)*(.7+.5*rand()),y+h*sin(t)*(.75+.46*rand())])
  }
  for(const [color,dx,dy] of [['#443e33ac',.7,1.9],['#f5eedb',-.9,-1.2],[shade,0,0]]){
   g.beginPath()
   for(let [i,[a,b]] of vertices.entries())i?g.lineTo(a+dx,b+dy):g.moveTo(a+dx,b+dy)
   g.closePath();g.fillStyle=color;g.fill()
  }
 }
 const rubble=texture('#9f957f',g=>{
  const tones=['#a09985','#e1d8bf','#b0a994','#cbc2a8','#a39d8b','#c4b998','#c6bdab','#b4ac98','#d8cdb5','#7f796a']
  for(let i=0;i<1550;i++)chipped(g,rand()*512,rand()*512,3+6*rand(),3+4*rand(),pick(tones))
  for(let row=0;row<23;row++){
   let x=0
   while(x<512){
    const w=7+rand()*19,h=6+rand()*9,y=11+row*(512/23)+(rand()-.5)*8+3*sin(row+x*.058)
    chipped(g,x+w,y,w,h,pick(tones))
    if(rand()<.4)chipped(g,x,y+9,4+rand()*9,3+rand()*4,pick(tones))
    x+=w*1.9+1.5
   }
  }
  for(let i=0;i<310;i++){
   g.strokeStyle=pick(['#3e322f85','#fffee47d','#4037326b'])
   g.lineWidth=.55+rand()
   const x=rand()*512,y=rand()*512
   g.beginPath();g.moveTo(x,y);g.lineTo(x+rand()*9,y+3);g.lineTo(x+rand()*9,y+7);g.stroke()
  }
 })
 const roman=texture('#736750',masonry)
 const earth=texture('#bd946d',g=>{
  for(let y=0;y<512;y+=128){
   g.fillStyle='#77513669';g.fillRect(0,y,512,4)
   for(let j=0;j<4;j++){
    const x=j*128+37
    g.fillStyle='#e3c292';g.fillRect(x,y+21,13,16)
    g.fillStyle='#4e3929';g.fillRect(x,y+21,13,13)
   }
  }
  for(let j=0;j<370;j++){g.fillStyle=pick(['#e4c69d41','#6a462326']);g.fillRect(rand()*512,rand()*512,rand()*66,rand()*8)}
 })
 const lime=texture('#d8c6a5',g=>{
  for(let j=0;j<67;j++){
   g.fillStyle=pick(['#b9805b60','#8d735547','#ede4c773'])
   g.beginPath();g.ellipse(rand()*512,rand()*512,3+rand()*26,3+rand()*21,rand()*3,0,2*PI);g.fill()
  }
 })
 const ground=texture('#b4a07b',g=>{
  for(let i=0;i<1700;i++){
   const x=rand()*512,y=rand()*512,r=rand()**3*6+1
   g.fillStyle='#55462f65';g.fillRect(x,y+1.6,r,r*.75)
   g.fillStyle=pick(['#e5d6b8','#d3c09d','#c3af8b','#978463'])
   g.fillRect(x,y,r,r*.77)
  }
 })
 const boards=texture('#c2b9a7',g=>{
  for(let i=0;i<16;i++){
   const y=i*32
   g.fillStyle=pick(['#bfbaad','#cdc6b9','#d6ccbb','#c6bdad','#cbc4b4'])
   g.fillRect(0,y,512,31)
   g.fillStyle='#575347';g.fillRect(0,y,512,1.8)
   g.fillStyle='#fbf1db';g.fillRect(0,y+2,512,1)
   for(let k=0;k<18;k++){
    g.fillStyle=pick(['#82765c3a','#fffce735'])
    g.fillRect(rand()*512,y+rand()*29,rand()*154,rand()*1.5)
   }
   for(let x of [36,476]){g.fillStyle='#5e5a50';g.fillRect(x,y+14,3,3)}
  }
 })
 return {rubble,roman,earth,lime,ground,boards}
}

// Los puntos son [u, v, altura, s, t, luz]. Una malla por material.
export function batch(name,map,extra={}){
 let pos=[],uv=[],colors=[]
 function tri(a,b,c,tint=0xffffff){
  const col=new T.Color(tint)
  for(const [u,v,y,S=u/3,T=v/3,k=1] of [a,b,c]){
   const [x,z]=world(u,v)
   pos.push(x,y,z);uv.push(S,T);colors.push(col.r*k,col.g*k,col.b*k)
  }
 }
 function quad(a,b,c,d,tint){tri(a,b,c,tint);tri(a,c,d,tint)}
 function finish(scene){
  if(!pos.length)return null
  const g=new T.BufferGeometry()
  for(const [k,data,n] of [['position',pos,3],['uv',uv,2],['color',colors,3]])g.setAttribute(k,new T.Float32BufferAttribute(data,n))
  g.computeVertexNormals();g.computeBoundingSphere()
  const m=new T.Mesh(g,new T.MeshLambertMaterial({side:T.DoubleSide,map,vertexColors:true,...extra}))
  m.name=name;m.boundingSphere=g.boundingSphere;m.castShadow=m.receiveShadow=true
  scene.add(m);pos=uv=colors=null
  return m
 }
 return {tri,quad,finish}
}

export function stonework({height,poly},maps,plan){
 const rand=sequence(1453),ground=(u,v)=>height(...world(u,v))
 const rubble=batch('Castillo · mampostería y alambor',maps.rubble)
 const roman=batch('Castillo · opus quadratum',maps.roman)
 const earth=batch('Castillo · tapial',maps.earth)
 const lime=batch('Castillo · mortero',maps.lime)
 const rock=batch('Castillo · derrumbes y coronas',maps.lime)
 const layers={rubble,roman,earth,lime,rock}
 // Piedra parcialmente empotrada. Los bordes fracturados rompen tanto la
 // silueta como la sombra sin añadir una llamada de dibujo por fragmento.
 function stone(u,v,y,r,h,depth,tint,yaw=rand()*PI){
  const a=cos(yaw),b=sin(yaw),bottom=[],top=[]
  for(let i=0;i<5;i++){
   const t=i*PI*.4+rand()*.32,l=r*cos(t)*(.84+rand()*.3),w=depth*sin(t)*(.82+rand()*.28)
   const dx=a*l-b*w,dz=b*l+a*w,shrink=.62+rand()*.32
   bottom.push([u+dx,v+dz,y-h*(.41+rand()*.38),u+dx,v+dz,.57])
   top.push([u+dx*shrink,v+dz*shrink,y+h*(.38+rand()*.55),u+dx,v+dz+h,.91])
  }
  for(let i=0;i<5;i++)rock.quad(bottom[i],bottom[(i+1)%5],top[(i+1)%5],top[i],tint)
  for(let j=2;j<5;j++){
   rock.tri(top[0],top[j-1],top[j],tint)
   rock.tri(bottom[0],bottom[j],bottom[j-1],tint)
  }
 }
 // Las cotas del perfil son absolutas sobre la Alameda. El espesor extra
 // del alambor crece hacia el pie. Cada junta comparte los dos bordes.
 function wall(A,B,width,profile,type='rubble',opts={}){
  const [u,v]=A,du=B[0]-u,dv=B[1]-v,L=hypot(du,dv),a=du/L,b=dv/L
  const at=(d,f)=>[u+a*d-b*f,v+b*d+a*f]
  const {batter=0,base,quiet=false,fix=false,shade=1}=opts
  const skin=layers[type],scale=type==='roman'?3.88:type==='earth'?3.1:3.58
  const shape=[at(0,-width/2),at(L,-width/2),at(L,width/2),at(0,width/2)]
  const footprint=ring(shape)
  plan.push({p:footprint,type})
  poly(footprint,.33,[],true,'Castillo')
  const n=ceil(L/(quiet?.82:.4)),shift=rand()*8,level=rand()
  let prev
  for(let i=0;i<=n;i++){
   const d=i*L/n,q=i/n*(profile.length-1),k=min(profile.length-2,floor(q))
   const top=profile[k]+(q-k)*(profile[k+1]-profile[k])+(rand()-.5)*(fix?.048:type==='earth'?.31:type==='rubble'?.26:.15)
   const pair=[]
   for(const side of [-1,1]){
    const f=side*width/2,H=ground(...at(d,f))
    const y=base??min(H-1.08,top-.12),swell=min(batter,max(0,(top-y)*.18))
    const point=(h,inset,light)=>[...at(d,f-side*inset),h,shift+d/scale,level+h/scale,light*shade]
    const lo=point(y,0,.19),mid=point(min(y+1.4,top-.1),swell*.44,shade===1?.59+rand()*.12:.72)
    const hi=point(top+(rand()-.5)*(fix?.024:.085),swell+(rand()-.5)*min(fix?.058:.18,width*.18),.86+rand()*.16)
    if(base!==undefined)lo[5]=.38
    const topFace=[...hi.slice(0,3),d/scale,f/scale,.87+rand()*.14]
    pair.push({lo,mid,hi,topFace})
    if(prev){
     const old=prev[pair.length-1]
     skin.quad(old.lo,lo,mid,old.mid);skin.quad(old.mid,mid,hi,old.hi)
    }
    if(!quiet&&type!=='earth'&&rand()<(fix?.29:.84)){
     const h=.05+rand()*.12
     stone(hi[0],hi[1],hi[2]-.064,.1+rand()*.16,h,.085+rand()*.13,rand()<.48?0xd7d6c6:0xf4f3e7)
    }
    if(!quiet&&type==='rubble'&&top>H+.6&&rand()<.44){
     const t=.14+rand()*.73
     const pointOnWall=mix(mid,hi,t)
     const [x,z]=at(d,f-side*(swell*(.44+.56*t)+.06))
     stone(x,z,pointOnWall[2],.11+rand()*.14,.06+rand()*.055,.08+rand()*.075,0xbfbeb3,Math.atan2(b,a))
    }
   }
   const [l,r]=pair
   if(prev){
    const [p,m]=prev
    const cap=fix||type==='earth'?lime:skin
    cap.quad(p.topFace,m.topFace,r.topFace,l.topFace,type==='earth'?0xb69b77:0xffffff)
    if(base!==undefined)skin.quad(p.lo,m.lo,r.lo,l.lo)
   }
   if(!i||i===n){
    const end=(p,f)=>[...p.slice(0,3),f/scale,p[4],p[5]]
    skin.quad(end(l.lo,0),end(r.lo,width),end(r.hi,width),end(l.hi,0))
   }
   prev=pair
  }
 }
 function finish(scene){
  // Conservar la silueta desde la ciudad. Los cascotes pequeños solo se
  // dibujan cuando el jugador está cerca del cerro.
  return Object.values(layers).map(layer=>{
   const m=layer.finish(scene)
   if(m&&layer!==rock)m.userData.range=320
   return m
  }).filter(Boolean)
 }
 return {wall,stone,ground,...layers,finish}
}
