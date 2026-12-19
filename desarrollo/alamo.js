import {tiledSurface} from './sanjuan.js'
import {lit,windowPane} from './luz.js'
import {roads} from './barrio.json'
const {cos,sin,PI,hypot,atan2}=Math
const center=roads.find(r=>r.id===188035976).p
export const alamoDestination=['Calle Álamo',-67,-331]
// Coordenadas transversales a la calle, positivas hacia la acera este.
function xy(z,offset){
 const j=center.findIndex((p,i)=>i>0&&p[1]<=z)
 const i=j<0?center.length-1:j,[x,a]=center[i-1],[u,b]=center[i]
 return [x+(u-x)*(z-a)/(b-a)+offset,z]
}
function strip(l,r,start=-275.65,end=-389.94){
 const zz=[start,...center.map(p=>p[1]).filter(z=>z<start&&z>end),end]
 return [...zz.map(z=>xy(z,l)),...zz.reverse().map(z=>xy(z,r))]
}
export const alamoPaving=strip(-8.1,6.3)
alamoPaving[0]=xy(-275.65,-11.8)
// En la acera este el MDT interpola parte de la ladera del otro lado de las casas.
// Usar la cota del eje en cada sección y dejar una ligera caída hacia la calzada.
export function gradeAlamo(adjust,height,step){
 for(let z=-276;z>=-390;z-=step){
  const [cx]=xy(z,0),level=height(cx,z)
  for(let x=Math.ceil(cx/step)*step;x<cx+7.5;x+=step)
   adjust(x,z,level+.022*(x-cx))
 }
}
export function alamoFront(id,n,i){
 return (id===71&&i===0||id===681&&i===3||id===674&&i===4||id===640&&i===0||id===641&&i===3||
  id===642&&n===3||id===643&&i===4||id===644||id===645||id>=713&&id<=718||
  id===721&&i!==4||id===722&&i===9||id===723||id===724||id===725||id===726&&i===10)
}
export function buildAlamo(ctx,fronts){
 const {paintTex}=ctx
 const meshes=[]
 const pavers=(dark=false)=>paintTex(512,c=>{
  let seed=9421,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle=dark?'#777471':'#c6c1b6';c.fillRect(0,0,512,512)
  for(let j=0;j<32;j++)for(let i=-1;i<17;i++){
   const x=i*32+(j%2)*16,y=j*16
   c.fillStyle='hsl('+(26+22*r())+' '+(2+7*r())+'% '+((dark?41:57)+r()*17)+'%)'
   c.beginPath();c.roundRect(x+.7,y+.65,30.6,14.7,2);c.fill()
   c.fillStyle='#fffcde4c';c.fillRect(x+2,y+1,28,1)
   c.fillStyle='#4c47372b';c.fillRect(x+2,y+14,28,1)
  }
  for(let j=0;j<11000;j++){
   c.fillStyle=r()<.5?'#ffffff30':'#302c282c';c.fillRect(512*r(),512*r(),1.7,1.7)
  }
 },1)
 const uv=(i,x,z)=>[(x-xy(z,0)[0])/3.6,z/3.5]
 function paving(name,rings,map,lift,color){
  const m=tiledSurface(ctx,rings,map,lift,uv)
  m.name=name;m.material.color.setHex(color);meshes.push(m)
 }
 const grey=pavers(),dark=pavers(true)
 paving('Álamos · plataforma',[alamoPaving],grey,.047,0xfffcf8)
 paving('Álamos · rodadas',[strip(-.63,.18),strip(1.33,2.14)],dark,.052,0xf6f6f7)
 const blue=[],white=[],gold=[]
 for(let z=-302;z>-380;z-=2)blue.push(strip(-1.5,-1.39,z,z-1.09))
 for(const z of [-297,-344,-375]){
  for(const d of [z+.13,z-2.31])gold.push(strip(-1.39,2.54,d,d-.095))
  for(let i=0;i<6;i++)white.push(strip(-1.36+i*.69,-.99+i*.69,z,z-2.28))
 }
 white.push(strip(-1.53,-1.43,-282,-293),strip(-4.18,-1.45,-293,-293.12))
 gold.push(strip(-4.05,-3.93,-282,-293))
 paving('Álamos · estacionamiento',blue,null,.058,0x366990)
 paving('Álamos · pasos',white,null,.059,0xf3efe4)
 paving('Álamos · borde',gold,null,.059,0xe3ab30)
 for(const front of fronts)facade(ctx,front)
 // Portones retranqueados entre medianeras en los dos huecos sin calle transversal.
 for(const [[x,z],[u,v]] of [[[-56.22,-314],[-58.07,-318.85]],[[-64.49,-339.28],[-67.95,-349.02]]]){
  const a=PI+atan2(z-v,u-x),w=hypot(u-x,v-z)
  const X=(x+u)/2-sin(a)*.62,Z=(z+v)/2-cos(a)*.62
  const f=ctx.frame(X,Z,a)
  f(0,1.22,0,w+.8,4.14,.28,white)
  f(0,3.3,0,w+.85,.16,.44,0xd3c3a9)
  f(0,1.22,.19,3.52,3.24,.15,0x94897b)
  f(0,1.26,.28,3.23,2.88,.08,0x353934)
  for(let i=-9;i<=9;i++)f(i*.17,1.32,.34,.024,2.76,.04,iron)
  for(let h of [.46,2.35])f(0,h,.34,3.22,.047,.05,iron)
  ctx.block(X,Z,w,.28,a,'Portón de Álamos')
 }
 // Señales de los pasos sujetas a la pared, fuera del gálibo de los coches.
 for(const z of [-298,-346]){
  const [x]=xy(z,3.54),f=ctx.frame(x,z,-.38)
  f(1.11,3.08,0,2.35,.069,.061,iron)
  f(0,3.01,0,.051,.14,.048,iron)
  f(0,2.61,0,.81,.81,.067,0xe6d955)
  f(0,2.61,.045,.69,.69,.03,0x23568a)
  for(let i=0;i<15;i++)f(0,2.39+i*.035,.064,.58-i*.038,.036,.01,white)
  for(let i=-2;i<=2;i++)f(.093*i,2.42,.079,.06,.025,.02,iron)
  f(0,2.62,.08,.063,.149,.025,iron,-.29)
  f(.036,2.73,.08,.064,.064,.025,iron)
  for(let s of [-1,1])f(.05*s,2.51,.08,.039,.159,.02,iron,s*.68)
 }
 return meshes
}

// El fondo de las manzanas del este está en otra cota, sobre la calle.
export function alamoRoof(id,n,p,fac,height,top){
 if(id===726)return n===2?5.82:6.47
 if(id<643||id>645&&id<721||id>725)return top
 const front=fac.filter(i=>alamoFront(id,n,i))
 if(!front.length)return top
 const ground=Math.max(...front.flatMap(i=>[height(...p[i]),height(...p[(i+1)%p.length])]))
 return Math.min(top,ground+3.46*n+.64)
}
const white=0xfffdf7,iron=0x20232a,wood=0x502f1d,sand=0xc99149
function facade(ctx,{cx,cz,a,w,top,id,floors,i,f}){
 const {height,streetSign,piece,cone,tube}=ctx
 const show=id===674,shop=id===645
 if(id===726)floors=3
 const bays=Math.max(1,Math.round(w/(show?3.3:3))),pitch=w/bays
 const base=(u,d)=>[cx+u*cos(a)+d*sin(a),cz-u*sin(a)+d*cos(a)]
 const point=(u,y,d)=>{const [x,z]=base(u,d);return [x,y,z]}
 const plank=(u,y,d,b,h,c)=>f(u,y,d,b,h,.04,c)
 const trim=id===642||id===640?sand:show?0x967454:id%3===0?0x777470:0x55585a
 const band=shop?0xf9eed2:trim
 const row=(u,y,d,width,h,count,color)=>{
  for(let k=0;k<=count;k++)f(u+width*(k/count-.5),y,d,.028,h,.028,color)
 }
 function light(u,y){
  f(u,y+.45,.39,.066,.059,.76,iron)
  f(u,y+.25,.13,.09,.63,.1,iron)
  f(u,y,.67,.29,.45,.29,lit(0xffe6ae,'sconce'))
  for(let j of [-1,1]){
   f(u,y+.23*j,.67,.39,.054,.39,iron)
   for(let k of [-1,1])f(u+j*.14,y,.67+k*.14,.028,.47,.028,iron)
  }
  piece(cone,...point(u,y+.36,.67),.55,.24,.55,iron)
 }
 function glazing(u,y,width,h,d){
  f(u,y,d,width+.16,h+.18,.115,0xe2ded3)
  plank(u,y,d+.07,width,h,windowPane(0x29343a,cx+u,cz+y))
  plank(u,y,d+.106,.049,h,white)
  for(const s of [-1,1])plank(u,y+s*h*.245,d+.106,width,.048,white)
 }
 function rail(u,y,width,depth,h){
  row(u,y+h/2,depth,width,h,Math.ceil(width/.133),iron)
  for(const b of [.08,h*.79,h])f(u,y+b,depth,width+.04,.038,.045,iron)
  for(const k of [-1,1]){
   const x=u+width*k/2
   for(let j=1;j<=4;j++)f(x,y+h/2,depth*j/4,.027,h,.028,iron)
   for(const b of [.08,h])f(x,y+b,depth/2,.035,.034,depth,iron)
  }
 }
 f(0,top-.12,.13,w,.23,.27,white)
 f(0,top+.035,.18,w+.08,.105,.4,id%3===1?0x99624c:0xe9e0ca)
 f(0,top-.31,.084,w,.063,.17,0xc0b8a9)
 for(let j=0;j<bays;j++){
  const u=(j+.5)*pitch-w/2,y=height(...base(u,0))
  const wide=Math.min(1.38,pitch-.61),door=j===Math.floor(bays/2)
  f(u,y-.19,.04,pitch+.01,1.61,.093,trim)
  if(door||shop||show){
   const b=show||shop?pitch-.45:wide+.08
   f(u,y+1.41,.092,b+.32,2.95,.19,show?0xc1aa86:band)
   plank(u,y+1.37,.204,b,2.81,door?wood:0x252120)
   if(door&&!show&&!shop){
    for(let k of [-1,1])for(let dy of [.56,1.67,2.41]){
     plank(u+k*b*.24,y+dy,.239,b*.4,dy===.56?.83:.44,0x714b32)
     plank(u+k*b*.24,y+dy,.262,b*.34,dy===.56?.71:.36,wood)
    }
    plank(u,y+1.35,.245,.03,2.7,iron)
    f(u+.14,y+1.2,.31,.095,.07,.095,0xb38a51)
   }else{
    for(const k of [-1,1]){
     plank(u+k*b*.237,y+1.56,.248,b*.44,2.11,windowPane(0x302a27,cx+u,cz))
     plank(u+k*b*.237,y+2.25,.276,b*.44,.054,wood)
    }
    f(u,y+2.66,.35,b+.27,.14,.67,iron)
   }
  }else{
   const h=id%2?1.88:2.16
   f(u,y+1.56,.08,wide+.28,h+.24,.17,id===640?sand:white)
   glazing(u,y+1.56,wide,h,.17)
   rail(u,y+1.53-h/2,wide+.11,.39,h+.11)
   f(u,y+1.48-h/2,.23,wide+.24,.105,.49,0xc6c0b5)
  }
  for(let l=1;l<floors;l++){
   const sill=top-(floors-l)*3.27+.06
   const gallery=(id===642||id===640||id===714&&j===1||id===725&&j===0)&&l===1
   const balcony=show||shop||gallery||(id+j+l)%3!==0
   const b=gallery?Math.min(pitch-.28,1.95):wide
   glazing(u,sill+1.23,b,2.15,gallery?.69:.092)
   const d=gallery?.87:balcony?.62:.35
   f(u,sill+.04,d*.49,b+.45,.13,d+.1,0xd7d1c5)
   f(u,sill-.05,d*.46,b+.31,.06,d,0x998e7a)
   if(gallery){
    f(u,sill+2.51,.45,b+.38,.16,1,white)
    for(const k of [-1,1]){
     f(u+k*b*.5,sill+1.29,.35,.08,2.31,.72,white)
     f(u+k*b*.27,sill+1.28,.813,.057,2.27,.05,white)
    }
   }
   if(!shop&&!show)rail(u,sill+.105,b+.28,d,balcony?1.04:2.29)
  }
 }
 const y=height(cx,cz)
 if(shop||show){
  const level=top-3.19
  f(0,level,.43,w+.11,.19,.91,white)
  rail(0,level+.11,w-.08,.84,1.02)
  f(0,y+3.13,.14,show?4.52:w,.66,.28,iron)
  streetSign(show?'EL SHOW':'JUMESA',...point(0,y+3.13,.292),a,show?2.45:2.35,'#f1d588')
  if(shop){
   const x=w*.31
   f(x,y+3.36,.82,.16,.56,1.31,iron)
   for(let k of [-1,1])streetSign('JUMESA',...point(x+k*.088,y+3.36,.82),a+k*PI/2,1.23,'#f8d67c')
  }
 }
 if(id===643||id===717||show){
  const x=-w*.34,h=height(...base(x,0))+2.91
  f(x,h,.118,1.72,.44,.17,white)
  streetSign(show?'SALADA':'ÁLAMOS',...point(x,h,.211),a,1.55)
 }
 if(id%2===0&&w>5)light(w/2-.36,height(...base(w/2-.36,0))+3.47)
 if(id===641||id===718&&i===15||id===724){
  const u=w*.29
  for(let j=0;j<7;j++)f(u+(j-3)*.33,y+2.91,.37,.331,.065,.8,j%2?0x2d4239:0x32493f)
  f(u,y+2.74,.76,2.31,.31,.057,0x263e35)
 }
 for(const s of [-1,1]){
  const u=s*(w/2-.12),low=height(...base(u,0))
  piece(tube,...point(u,(top+low)/2,.118),.087,top-low,.087,0x99958b)
 }
}
