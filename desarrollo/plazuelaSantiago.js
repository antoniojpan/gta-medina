// La plazuela se abre en triángulo entre los dos ramales de Torreón.
// El borde de los bancos y la fila de contenedores siguen pendientes distintas.
import {axis,point,rectangle} from './plantaSantiago.js'
import {tiledSurface} from './sanjuan.js'
import {lit} from './luz.js'
const {cos,sin,PI}=Math
const black=0x26272a,grey=0x555956,cream=0xf9f6ec,stone=0xc6b494
const both=[-1,1]
const world=ring=>ring.map(p=>point(...p))

// Se añaden al final del garaje para respetar los índices de partidas antiguas.
export const santiagoParking=[
 [...point(-.49,12.49),axis-PI/2,0xf4f3ec],
 [...point(7.21,12.87),axis-PI/2,0x354357]
]

export function square(ctx){
 const {face,height,block,tube,ball,cone,lanes,groundFrame}=ctx
 function stand(x,z,a=0){
  return face(x,z-8.15,a,height(...point(x,z))+.049)
 }
 const kerb=[[-22.35,8.57],[-9.87,3.54],[-1.78,.41],[-.41,.7],[-.41,8.38],[-2.71,10.96],[-8.26,10.98]]
 lanes.reserve(world(kerb),'Plazuela de Santiago')
 function light(x,z){
  const f=stand(x,z,-PI/2)
  block(...point(x,z),.748,.746,axis,'Farola de Santiago')
  f(0,.381,0,.865,.934,.873,cream)
  for(const [y,w,h,c] of [[.91,.956,.127,stone],[1.04,.859,.141,stone],[1.23,.453,.34,black],
   [1.617,.341,.479,black],[3.32,.161,3.09,black],[4.824,.248,.322,black],[5.117,.122,.651,black]])
   f.shape(tube,0,y,0,w,h,w,c)
  for(const y of [1.386,1.874,2.025,4.274,4.463,4.872])f.shape(tube,0,y,0,.314,.062,.314,black)
  for(const i of both){
   f.line(0,4.417,.79*i,4.606,0,.073,.092,black)
   for(let j=0;j<13;j++){
    const t=j*.36+.6,q=t+.36
    f.line(i*(.466+.21*cos(t)),4.796+.251*sin(t),i*(.466+.21*cos(q)),4.796+.251*sin(q),0,.036,.042,black)
   }
  }
  for(const i of [-1,0,1]){
   const u=i*.801,y=i?5.136:5.786
   f(u,y,0,.264,.579,.264,lit(0xffe6a3,'lantern'))
   for(const a of both)for(const d of both)f(u+.144*a,y,.144*d,.034,.64,.034,black)
   for(const a of both)f(u,y+.313*a,0,.447,.072,.44,black)
   f.shape(cone,u,y+.467,0,.567,.263,.566,black)
   f.shape(ball,u,y+.638,0,.057,.091,.057,black)
   f.shape(tube,u,y-.43,0,.105,.231,.105,black)
  }
 }
 light(-17.51,7.77)
 light(4.21,20.59)
 function bench(x,z,yaw){
  const f=stand(x,z,yaw)
  block(...point(x,z),2.402,.594,axis+yaw,'Banco de forja')
  for(let k=-2;k<=2;k++)f(0,.487,k*.109,2.433,.061,.092,0x393a3b)
  for(let k=0;k<3;k++)f(0,.586+.196*k,-.234,2.456,.057,.071,black)
  for(let k=-8;k<=8;k++)for(const i of both)f(.137*k,.777,-.245,.033,.39,.042,grey,i*.656)
  for(const i of both){
   for(const d of both)f(1.043*i,.197,d*.203,.068,.59,.077,black)
   f(i*1.153,.733,-.24,.088,.662,.1,black)
   f(i*1.153,.606,.226,.083,.301,.076,black)
   f(i*1.153,.752,-.013,.079,.063,.563,black)
   f.shape(ball,i*1.152,1.096,-.237,.057,.066,.059,black)
  }
 }
 bench(-12.72,4.97,.384)
 bench(-6.19,2.45,.384)
 bench(-4.81,8.24,PI-.022)
 // Alcorques y copas de los árboles de la plazuela.
 for(const [x,z,r] of [[-14.86,6.11,1.62],[-9.41,3.94,1.47],[-3.97,1.67,1.25]]){
  const f=stand(x,z)
  block(...point(x,z),.63,.628,axis,'Árbol de Santiago')
  const paving=groundFrame(...point(x,z),axis+.38,.63)
  paving(0,.061,0,1.193,.067,1.19,0x554d42)
  for(const k of both){
   paving(.601*k,.092,0,.094,.1,1.31,stone)
   paving(0,.092,.601*k,1.11,.1,.092,stone)
  }
  f.shape(tube,0,1.685,0,.22,3.517,.218,0x65503a)
  for(const k of both)f.line(0,2.02,k*.659,3.274,.027,.123,.119,0x65503a)
  for(let j=0;j<61;j++){
   const t=j*2.39996,u=(j+.5)/61,y=1-2*u,d=Math.sqrt(1-y*y),b=r*(.635+.181*cos(47*t))
   const w=.386*r*(1+.217*sin(11*t))
   const center=[b*d*cos(t),2.15+r+y*b*.832,b*d*sin(t)]
   f.shape(ball,...center,w,w*.857,w,
    [0x34472d,0x425134,0x505c36,0x415735,0x30442b][j%5])
   // Grupos pequeños en la periferia rompen la silueta de la copa.
   for(let q=0;q<7;q++){
    const a=4.2*j+2.4*q,h=.89*sin(j*9+q*7),m=w*Math.sqrt(1-h*h)
    const [u,v,z]=center,c=[0x4e5e37,0x5c6636,0x38492c,0x425732][(j+q)%4]
    const patch=(k,l)=>f.point(u+(m+k)*cos(a)-l*sin(a),v+h*w*.81+k*.61,z+(m+k)*sin(a)+l*cos(a))
    ctx.quad(patch(-.081,-.19),patch(.09,-.097),patch(.125,.09),patch(-.073,.161),c)
   }
  }
 }
 // Horquillas, señal de dirección prohibida y batería de contenedores.
 for(const [x,z] of [[-15.98,7.65],[-9.02,8.85]]){
  block(...point(x,z),.89,.115,axis,'Aparcabicis')
  const f=stand(x,z)
  for(const t of both)f.shape(tube,.361*t,.352,0,.052,.864,.053,grey)
  for(let k=0;k<10;k++){
   const t=k*PI/10,a=t+PI/10
   f.line(.36*cos(t),.745+.19*sin(t),.36*cos(a),.745+.19*sin(a),0,.054,.054,grey)
  }
 }
 const stop=stand(-18.665,7.526,-PI/2)
 stop.shape(tube,0,1.186,0,.072,2.53,.074,grey)
 stop.disc(0,2.181,.05,.631,.63,cream)
 stop.disc(0,2.181,.08,.596,.596,0xbd352f)
 stop(0,2.181,.119,.444,.087,.033,cream)
 block(...point(-18.665,7.526),.1,.1,axis,'Señal de Torreón')
 const bins=[[-17.18,9.91],[-14.976,10.282],[-13.124,10.642],[-11.536,10.893],[-9.924,11.148]]
 bins.forEach(([x,z],i)=>{
  const w=i===0?1.848:i===1?2.104:1.482
  const a=-.167,f=stand(x,z,a),c=[0x287150,0x34579a,0xb49b58,0xb29b6f,0xa89b81][i]
  block(...point(x,z),w,1.357,axis+a,'Contenedor')
  if(!i){
   f(0,.692,0,1.8,1.337,1.432,c)
   f.shape(ball,0,1.146,0,.976,.791,.779,c)
   f(0,.069,0,1.946,.118,1.551,c)
   f.disc(-.072,1.31,.753,.335,.327,grey)
   f.disc(-.072,1.31,.786,.265,.255,black)
   f(-.074,.744,.73,.496,.603,.024,0xb4be95)
   f(-.076,.78,.751,.106,.257,.038,0x257342)
   return
  }
  const h=i===1?1.52:1.19
  f(0,.109,0,w-.048,.249,1.19,black)
  f(0,h/2+.102,0,w-.091,h-.22,1.238,i===1?0x9ca49a:c)
  f(0,h-.154,0,w,.245,1.368,c)
  f(0,h+.016,0,w+.022,.109,1.36,i===1?grey:0x888981)
  for(const k of both){
   f(k*.374*w,.619,.636,.051,.741,.057,0x858375)
   f(k*.481*w,h-.147,0,.113,.133,.361,black)
  }
  f(0,h-.14,.697,.582,.088,.06,black)
  f(0,.792,.636,.368,.221,.044,cream)
 })
}

// Superficies recortadas en los mismos triángulos del MDT que el resto de
// la calle. La veta del adoquín sigue la fila de aparcamiento y la acera.
export function frontage(ctx){
 const origin=point(0),uv=[cos(axis),-sin(axis)]
 const surface=(name,rings,tex,lift,color)=>{
  const m=tiledSurface(ctx,rings,tex,lift,origin,uv)
  m.material.color.setHex(color);m.name=name
  return m
 }
 const drive=[[-26.8,9.4],[-20.3,10.25],[-7.39,12.068],[-2.637,11.852],[0,11.718],[18.415,12.11],[18.22,17.42],
  [13,17.97],[-1.26,17.2],[-9.57,17.696],[-15.04,16.524],[-20.95,15.137],[-27.132,14.289]]
 const path=[[0,11.32],[17.71,11.32],[17.71,12.202],[0,11.815]]
 const curb=[[-20.3,10.24],[-7.39,12.07],[-2.636,11.86],[0,11.718],[17.73,12.11],[17.73,12.207],
  [0,11.818],[-2.636,11.955],[-7.39,12.174],[-20.3,10.344]]
 const stripes=Array.from({length:6},(_,j)=>rectangle(-5.814,12.4+j*.81,2.48,.404))
 return [
  surface('Adoquines de Torreón',[world(drive)],ctx.cobbles,.054,0xaba9a4),
  surface('Borde de la plazuela',[world(curb)],null,.073,0xc0ad80),
  surface('Acera del patio de Santiago',[world(path)],ctx.pavers,.064,0xe5dfcf),
  surface('Paso de peatones de Santiago',stripes,null,.068,0xf3edda)
 ]
}
