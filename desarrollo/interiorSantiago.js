import {point,axis,base,local,gate,leaf,bays,rowCenters,aisle,steps,rise,tread} from './plantaSantiago.js'
import {batch,turning,marble,patina} from './tallerSantiago.js'
import {altars,lights} from './retablosSantiago.js'
const {cos,sin,PI,abs,hypot,min,max}=Math
const sides=[-1,1],towardWest=-PI/2
const chalk=0xf6f1e6,sand=0xc3b395,stone=0xb3a38a,oak=0x875338,cedar=0x552f22
const pale=0xfff9eb,bronze=0xad7c40,gold=0xf1c679,iron=0x302a2a

function gates(scene,grit){
 const studs=[.22,.62,1.07,1.51,1.95,2.39,2.83,3.27,3.71,4.15]
 return sides.map(i=>{
  const b=batch(scene,'Santiago · hoja '+(i<0?'oeste':'este'),grit,1,true),f=b.frame()
  f(-i*.86,2.19,0,1.72,4.35,.105,0x382117)
  for(let k=0;k<8;k++){
   const s=-i*(k+.5)*.215
   f(s,2.19,0,.209,4.33,.16,[0x73492e,0x805034,0x623d27,0x68422c][(i+5+k)%4])
   for(const y of studs){
    f(s,y,.113,.075,.061,.021,iron,PI/4)
    f.orb(s,y,.135,.032,.026,.024,0x33231b)
   }
  }
  for(const s of [.061,.857,1.654])f(-i*s,2.19,-.1,.114,4.34,.08,cedar)
  for(const y of studs){
   f(-i*.86,y,.095,1.71,.029,.022,0x563823)
   f(-i*.86,y,-.126,1.72,.143,.073,oak)
   for(const k of sides)f.line(-i*.28,y,-i*.08,y+k*.134,.1,.036,.03,iron)
  }
  f(-i*1.704,2.19,.105,.052,4.35,.05,cedar)
  f(-i*1.47,1.27,.125,.18,.18,.027,bronze,PI/4)
  f.orb(-i*1.47,1.28,.15,.051,.056,.055,gold)
  for(let k=0;k<14;k++){
   const t=k*PI/7,a=t+PI/7
   f.line(-i*1.47+.086*cos(t),1.2+.102*sin(t),-i*1.47+.086*cos(a),1.2+.102*sin(a),.19,.021,.025,gold)
  }
  const m=b.finish(),[x,z]=point(gate+i*leaf,8.02)
  m.scale.x=leaf/1.72
  m.position.set(x,base,z);m.castShadow=true
  return m
 })
}

// Pares, tirantes dobles y almizate con lazo. Cada faldón de las naves
// laterales termina por debajo del que lo cubre desde el exterior.
function timber(b){
 const cross=b.frame(0,0,towardWest),long=b.frame()
 const slope=(x,h)=>min(h,9.34+.797*(x-.58))
 function ceiling(v,y,z,h,c){
  for(const [a,d] of [[.58,3.22],[3.22,26.96]])
   b.quad([[a,slope(a,y),v],[d,slope(d,y),v],[d,slope(d,h),z],[a,slope(a,h),z]],c,[.58,.81,.74,.56])
 }
 // El faldón oeste baja hacia el coro. Entre los pares del artesonado
 // se ve su cara de madera en vez del envés de las tejas exteriores.
 ceiling(-1.27,11.46,1.27,11.46,0x673821)
 for(const i of sides){
  ceiling(i*1.26,11.46,i*aisle,9.3,cedar)
  const low=i>0?6.48:8.35
  ceiling(i*aisle,9.77,i*7.58,low,0x47291f)
  long(13.6,9.16,i*3.47,26.8,.26,.38,0x402419)
  long(13.6,9,i*3.4,26.8,.064,.42,oak)
  long(13.6,low-.02,i*7.38,26.8,.26,.36,cedar)
  for(const v of [.35,1.2])long(15.076,11.36,i*v,23.529,.16,.13,oak)
  for(let k=0;k<48;k++){
   const x=.71+k*.554
   cross.line(i*1.21,slope(x,11.39),i*3.6,9.16,-x,.15,.138,k%3?0x805137:oak)
   cross.line(i*3.51,slope(x,9.68),i*7.58,low-.11,-x,.156,.13,0x623921)
   if(i===1)cross(0,slope(x,11.36),-x,2.52,.17,.126,oak)
  }
 }
 for(const x of bays.slice(1,-1)){
  for(const s of sides){
   cross(0,9.12,-x+s*.21,7.24,.24,.21,cedar)
   cross(0,9,-x+s*.21,7.21,.04,.22,oak)
   for(const i of sides){
    cross.line(i*2.56,9.04,i*3.48,8.47,-x+s*.21,.19,.22,cedar)
    cross(i*3.16,8.91,-x+s*.21,.89,.16,.26,oak)
   }
  }
  for(let k=-4;k<=4;k++)cross(.61*k,9.12,-x,.09,.16,.43,oak)
 }
}
// Dos arcos de círculo apuntados por tramo. Los paños que cierran hasta el
// alfarje dejan libre el vano, incluida su cara inferior a todo el espesor.
function arcade(b,v){
 const f=b.frame(0,v)
 const pillar=turning([[0,0],[.45,0],[.45,.17],[.4,.22],[.39,.33],[.32,.42],[.291,3.09],
  [.325,3.14],[.334,3.22],[.315,3.28],[.405,3.5],[.45,3.61],[0,3.61]],16)
 const cap=turning([[.31,0],[.4,.13],[.49,.18],[.46,.24],[.56,.36],[.57,.45],[0,.45]],8)
 for(const u of bays){
  f(u,.14,0,.92,.28,.92,stone);f.shape(pillar,u,.14,0,1,1,1,sand)
  f.shape(cap,u,3.45,0,1,1,1,0xdacdb6);f(u,3.953,0,1.09,.12,1.09,sand)
  for(const y of [.54,3.31,3.65,3.845])f.col(u,y,0,y<3.6?.7:1.04,.061,0xeaDEC5)
  for(let k=0;k<8;k++)f.orb(u+.425*cos(k*PI/4),3.715,.425*sin(k*PI/4),.065,.127,.067,stone)
 }
 for(let k=1;k<bays.length;k++){
  const center=(bays[k-1]+bays[k])/2
  for(const i of sides){
   const curve=t=>[center+i*(2.975*cos(t)-.77),4.02+4.03*sin(t)]
   const pt=(t,r,top)=>{const [s,h]=curve(t);return f.point(s,top?9.38:h,r)}
   const end=Math.acos(.77/2.975)
   for(let j=0;j<16;j++){
    const t=j*end/16,q=(j+1)*end/16
    for(const d of [-.375,.375]){
     b.quad([pt(t,d),pt(q,d),pt(q,d,true),pt(t,d,true)],chalk,
      [.79+.08*sin(t),.79+.08*sin(q),.48,.48])
    }
    b.quad([pt(t,-.375),pt(q,-.375),pt(q,.375),pt(t,.375)],0xe2dbcf,[.74,.72,.72,.74])
    const [x,y]=curve(t),[z,h]=curve(q)
    f.line(x,y,z,h,0,.15,.82,pale)
   }
   const x=center+i*2.414
   f(x,6.69,0,.43,5.35,.75,chalk)
  }
 }
}
// Bóveda de crucería sobre planta rectangular. Cuatro plementos curvos se
// encuentran en las diagonales. El arco de entrada se ve desde los pies.
function vault(b,u,z,L,W,y,h,chapel=false){
 const color=chapel?0xeee2ca:0xeeeae3
 const ribs=chapel?0xcdbb97:0xe9e0ca
 const top=(s,t)=>y+h*Math.sqrt(max(0,1-min(s*s,t*t)))
 const node=(s,t)=>[u+s*L,top(s,t),z+t*W]
 for(const i of sides)for(const j of sides)for(let k=0;k<18;k++){
  const a=sin(k*PI/36),d=sin((k+1)*PI/36)
  const p=node(i*a,j*a),q=node(i*d,j*d)
  for(const [x,v] of [[i,j*a],[i*a,j]]){
   const left=node(x,v),right=node(x===i?i:i*d,v===j?j:j*d)
   b.quad([p,q,right,left],color,[1-.35*a,1-.35*d,.85-.3*d,.85-.3*a])
   b.rod(left,right,.13,ribs)
  }
  b.rod(p,q,.17,ribs)
 }
 const end=b.frame(u-L,z,towardWest)
 // Cerrar el espacio entre la curva del arco toral y la techumbre.
 for(let k=0;k<32;k++){
  const p=(j,high)=>{
   const a=j*PI/32,s=W*cos(a)
   const roof=chapel?8.29:11.51-max(0,abs(s)-1.26)*.94
   return end.point(s,high?roof:y+h*sin(a),0)
  }
  b.quad([p(k,false),p(k+1,false),p(k+1,true),p(k,true)],chalk,[.81,.81,.56,.56])
 }
 end.arch(0,y,-.01,W,h,.35,.74,chalk,32)
 for(const i of sides)end(i*W,y/2,0,.46,y,.75,chalk)
 const f=b.frame()
 f.col(u,y+h-.12,z,.54,.24,bronze);f.orb(u,y+h-.25,z,.17,.1,.17,gold)
}
function pews(b,block){
 const f=b.frame()
 for(const i of sides){
  const v=i*2.01
  for(const u of rowCenters){
   if(i<0&&u>19)continue
   f(u,.473,v,.435,.086,2.02,0xae7248)
   f(u-.21,.79,v,.071,.357,2.02,0x895034,.119)
   f(u-.24,.98,v,.112,.081,2.07,0xbe8253,.119)
   f(u-.21,.65,v,.076,.064,2.04,cedar)
   f(u,.341,v,.107,.116,1.92,oak)
   for(const k of sides){
    f(u,.25,v+.91*k,.37,.45,.088,oak)
    f(u,.087,v+.91*k,.56,.11,.14,cedar)
    f(u-.185,.655,v+.91*k,.11,.64,.098,0x9a6242,.117)
   }
  }
  for(const [start,finish] of [[6,11.75],[14.4,i<0?19:22.45]])
   block(...point((start+finish)/2,v),finish-start+.54,2.02,axis,'Bancos de Santiago')
 }
}
function pulpit(b,block){
 const f=b.frame(),x=21.5,z=-2.63
 const drum=turning([[0,.12],[.41,.12],[.31,.27],[.18,.39],[.11,.87],[.26,1.02],[.64,1.22],[.65,1.39],[0,1.39]],12)
 f.shape(drum,x,0,z,1,1,1,iron)
 // Escalera curva hasta la tribuna.
 const step=(j,k)=>[x-(1.14+k)*cos(j*.165),.171*(j+1),z-1.11+(1.14+k)*sin(j*.165)]
 for(let j=0;j<8;j++){
  const [u,y,v]=step(j,0)
  b.frame(u,v,-.165*j)(0,y-.09,0,.8,.178,.33,0x53463c)
  for(const k of [-.37,.37]){
   const [s,,t]=step(j,k)
   f.col(s,y+.445,t,.047,.92,iron)
   if(j===7)continue
   const [a,h,d]=step(j+1,k)
   b.rod([s,y+.9,t],[a,h+.9,d],.069,iron)
   b.rod([s,y+.15,t],[a,h+.77,d],.028,iron)
   b.rod([s,y+.77,t],[a,h+.15,d],.028,iron)
  }
 }
 for(let j=0;j<18;j++){
  const t=j*PI/9,q=t+PI/9
  const p=(a,h)=>[x+.59*cos(a),h,z+.59*sin(a)]
  for(const h of [1.4,1.61,2.11,2.27])b.rod(p(t,h),p(q,h),.055,iron)
  b.rod(p(t,1.37),p(t,2.28),.045,iron)
  b.rod(p(t,1.61),p(q,2.11),.025,iron);b.rod(p(q,1.61),p(t,2.11),.025,iron)
  f.orb(...p(t,2.3),.038,.052,.038,bronze)
 }
 const hood=turning([[0,0],[.8,0],[.89,.09],[.86,.18],[.93,.23],[.88,.34],[.78,.41],[.57,.51],[0,.53]])
 f.shape(hood,x,4.09,z,1,1,1,cedar)
 for(let j=0;j<10;j++){
  const t=j*PI/5
  b.rod([x+.77*cos(t),4.47,z+.77*sin(t)],[x,5.28,z],.086,oak)
  f.orb(x+.84*cos(t),4.18,z+.84*sin(t),.055,.084,.055,gold)
 }
 f.col(x,5.35,z,.12,.43,gold);f(x,5.41,z,.35,.06,.06,gold)
 f.col(x,4.071,z,1.43,.049,oak);f.col(x,4.033,z,1.31,.04,cedar)
 for(let j=0;j<8;j++){
  const t=j*PI/4
  b.rod([x,4.001,z],[x+.604*cos(t),4.001,z+.604*sin(t)],.029,bronze)
 }
 f.orb(x,3.985,z,.106,.066,.106,gold)
 block(...point(x,z),1.2,1.21,axis,'Púlpito de hierro')
 block(...point(20.64,-3.35),1.25,1.65,axis,'Escalera del púlpito')
}
function sanctuary(b,block){
 const f=b.frame(),front=b.frame(steps,0,towardWest)
 f(30.95,.435,0,6,.87,7.1,stone)
 f(30.96,.901,0,6.03,.099,7.09,0xe3d5bd)
 for(let j=0;j<5;j++){
  const h=rise*(j+1),u=-(j+.5)*tread
  front(0,h/2,u,3.54,h,tread,0xded7c7)
  front(0,h-.024,u,3.58,.048,tread+.043,pale)
  front(0,h+.006,u,1.02,.012,tread+.01,0x84203a)
  front(0,h-.09,u+.174,1.02,.18,.012,0x70182e)
 }
 for(const i of sides){
  front(i*2.7,.45,-.84,1.86,.9,1.74,0xc0b89f)
  front(i*2.7,.922,-.84,1.87,.064,1.75,pale)
  block(...point(27.1,i*2.7),1.76,1.86,axis,'Lateral del presbiterio')
  block(...point(30.31,i*aisle),7.32,.48,axis,'Capilla mayor')
  f(30.31,5.08,i*aisle,7.34,10.18,.48,chalk)
  for(let k=0;k<11;k++){
   const h=.94+k*.087
   f.col(steps+k*.177,h/2+.033,i*1.72,.035,h,iron)
   f.orb(steps+k*.177,h-.39,i*1.72,.043,.063,.043,bronze)
   front(i*(1.72+k*.16),1.375,.034,.029,.87,.029,iron)
  }
  f.line(steps,.97,steps+1.79,1.86,i*1.72,.069,.069,iron)
  front(i*2.54,1.81,.04,1.67,.069,.072,iron)
  for(const [u,h] of [[steps,.97],[steps+1.79,1.86]]){
   f.col(u,h-.47,i*1.72,.073,1.03,iron)
   f.orb(u,h+.086,i*1.72,.083,.117,.083,gold)
  }
 }
}
function plaster(b){
 const f=b.frame()
 for(const i of sides){
  const spans=i<0?[[.62,33.95]]:[[.62,gate-leaf],[gate+leaf,33.95]]
  for(const [s,x] of spans){
   f((x+s)/2,.22,i*7.485,x-s,.44,.114,stone)
   f((x+s)/2,.452,i*7.478,x-s,.07,.159,sand)
   for(const [y,h,r,t] of [[0,.5,.38,.65],[.5,4,.65,.95],[4,7.35,.95,.77],[7.35,9.7,.77,.46]]){
    const p=(u,a)=>[u,min(a,i>0?6.72:8.68),7.538*i]
    b.quad([p(s,y),p(x,y),p(x,h),p(s,h)],chalk,[r,t*.09+r*.91,t,t*.97])
   }
  }
  // Ventanas altas en correspondencia con los huecos de los alzados.
  for(const u of i>0?[]:[6.35,15.35,24.35,33.35]){
   const win=b.frame(u,7.53*i,i<0?0:PI)
   win(0,7.145,.016,1.173,1.73,.085,0xcac1b2)
   win(0,7.145,.072,.894,1.448,.064,0xfff1ce)
   for(let j=-1;j<2;j++)win(j*.232,7.145,.123,.027,1.45,.034,0x806956)
   for(const j of sides)win(0,7.145+j*.256,.124,.926,.032,.031,0x806956)
   win(0,6.395,.078,1.268,.091,.337,0xe6dbca)
  }
  f(30.42,i>0?6.716:8.47,i*5.48,7.18,.369,4.15,0xeee4d0)
  f(.66,4.31,i*4.63,.092,8.62,5.72,chalk)
 }
 f(gate,5.52,7.55,leaf*2,2.32,.06,chalk)
 f(gate,4.437,7.48,leaf*2+.28,.166,.192,cedar)
 for(const i of sides)f(gate+i*(leaf+.057),2.21,7.479,.11,4.43,.144,cedar)
 f(.664,4.78,0,.082,9.56,7.1,chalk)
 f(33.887,5.38,0,.14,10.76,7.11,0xe9e5d9)
 for(const i of sides){
  const high=i>0?6.83:8.58
  f(33.887,high/2,5.54*i,.14,high,4.01,0xe9e5d9)
 }
}
export function interiorSantiago(ctx){
 const {scene,paintTex,block}=ctx
 const grit=patina(paintTex),gatesAt=gates(scene,grit)
 const b=batch(scene,'Santiago · naves y crucería',grit,.93,true)
 plaster(b);timber(b)
 for(const i of sides){
  arcade(b,aisle*i)
  block(...point(gate+i*leaf,8.02-leaf/2),.16,leaf,axis,'Puerta de Santiago')
  for(const x of bays)block(...point(x,i*aisle),.91,.91,axis,'Columna de Santiago')
 }
 vault(b,30.36,0,3.54,3.44,6.44,4.17)
 vault(b,30.36,-5.56,3.54,1.94,5.1,2.85,true)
 pews(b,block);pulpit(b,block);sanctuary(b,block)
 const built=[b.finish(),marble(scene,paintTex,bays,rowCenters),...altars(ctx,grit)]
 const lit=lights(scene)
 return (x,z,night)=>{
  const [u,v]=local(x,z)
  // Abrir por proximidad a ambos lados. El jugador puede reaparecer ya en el umbral.
  const dist=hypot(u-gate,v-8.02),p=min(1,max(0,(6.4-dist)/3.6))
  for(let j=0;j<2;j++){
   const m=gatesAt[j]
   m.visible=dist<145
   m.rotation.y=axis-sides[j]*PI/2*p*p*(3-2*p)
   m.material.color.setRGB(1-.55*night,1-.67*night,1-.76*night)
  }
  const inside=u>0&&u<34&&abs(v)<7.56,visible=inside||p>0
  for(const m of built){
   m.visible=visible
   if(visible)m.material.color.setRGB(1-.41*night,1-.56*night,1-.65*night)
  }
  lit.visible=visible
  return inside&&p===0
 }
}
