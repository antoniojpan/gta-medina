import * as T from 'three'
import {tiledSurface} from './sanjuan.js'
import {angle,world,local,ring,mix,sequence,materials,batch,stonework} from './fabricaCastillo.js'

const {cos,sin,PI,min,max,hypot,ceil,atan2,abs}=Math
const clamp=x=>max(0,min(1,x))
const trench=[[13.8,-1],[17,-5.7],[29,-6.8],[36,-4.7],[39,1.8],[35,4.4],[22,4.1],[16,2.4]]
// Los tabiques y las cotas interiores son una interpretación. Al separar
// las dos series queda libre el paso sobre el sondeo hasta el mirador.
const basins=[
 {u:13.9,v:21.65,w:3.05,length:10.45,count:5,level:71.14},
 {u:10.4,v:38.2,w:4.2,length:16.5,count:8,level:70.24}
]
const tanks=[[21,55,7.3,3.8,70.05],[32,56.2,6.1,3.5,70.6]]
const wells=[[4.02,36.4,1.25],[25,64.8,1.45]]

// Rebajar solo el terreno de los sondeos. Ningún cambio en relieve.json.
// Los bordes de la malla de dos metros quedan ocultos tras el revestimiento.
export function gradeCastle(limit,step){
 const cuts=[...basins.map(r=>[r.u,r.v,r.w,r.length,r.level]),...tanks]
 for(let x=252;x<=324;x+=step)for(let z=28;z<=120;z+=step){
  const [u,v]=local([x,z])
  if(u>14.1&&u<37.8&&abs(v+.8)<6.1){
   const f=abs(v+.8)*1.06+max(0,20-u,u-32)*.82
   limit(x,z,63.15+f)
  }
  for(const [a,b,w,d,y] of cuts){
   if(u>a-.93&&u<a+w+.93&&v>b-.9&&v<b+d+.9)limit(x,z,y-.19)
  }
  // El borde alto del corte no puede pasar por el interior de la
  // cisterna ni asomar en dientes de sierra por delante del tapial.
  if(u>14.1&&u<19.2&&v>36.9&&v<55.1)limit(x,z,70+max(0,u-16.35)*1.48)
  for(const [a,b,r] of wells)if(hypot(a-u,b-v)<r+.4)limit(x,z,67.9)
 }
}

function fortifications(ctx,f){
 const {wall,stone,ground}=f
 const [nw,ne,ee,nr,se,sw,ww,wl]=ctx.perimeter.map(local)
 const buttress={batter:.46},cap={fix:true,batter:.2}
 // La cara norte conserva dos salientes. El paso acodado ocupa el vacío
 // junto al occidental. En el centro se ve el escarpe del foso romano.
 wall(nw,[5.75,.12],2.08,[73,73.6,73.35,72.9,71.25,71.04],'rubble',buttress)
 wall(nw,wl,2.12,[73.18,73.3,72.8,72.67,71.92,71.76],'rubble',buttress)
 wall(ww,wl,1.72,[70.4,71.46,71.69])
 wall(ww,[-3.4,2.8],1.76,[70.6,70.9,69.52,68.82])
 wall([4.75,.4],[4.75,2.38],1.22,[71.15,71.27,70.44],'roman')
 wall([13.58,1.12],[15.2,3.1],1.4,[70.33,71.2,71.4],'rubble',cap)
 wall([15.12,3.05],[20,5.25],1.8,[71.39,71.23,70.7,70.32,71.8],'rubble',buttress)
 wall([17.1,-3.36],[22.6,-4.38],.95,[67.12,66.96,66.7,65.63,65.7],'roman')
 wall([28,-4.74],[34,-3.98],1.05,[66.3,66.6,67.18,67.71],'roman')
 wall([22,-.62],[25,-.9],1.05,[64.57,64.62,64.12],'roman')
 wall([36.8,2.7],[45.2,1.8],2.07,[68.4,69.6,71.38,70.72,71.23,71.24],'rubble',buttress)
 wall([45.2,1.8],ne,2.1,[71.1,70.7,69.8,69.42,70.5,70.7],'rubble',buttress)
 wall(ne,ee,2.3,[70.55,70.48,69.65,68.67,68.77,69.65,69.19],'rubble',buttress)
 wall(ee,nr,1.68,[69.18,69.07,68.78])
 wall(nr,[52.44,28],1.96,[68.81,68.5,66.68,66.41,66.6,67.6],'rubble',buttress)
 wall([52.52,33],se,1.98,[65.72,66.4,66.12,65.54,65.31,66.68,67.05,66.89,66,65.75,65.76],'rubble',buttress)
 wall(se,[39.4,72.84],2,[65.78,66.09,65.6,65.12,66.32,67.42],'rubble',buttress)
 wall([34,73],sw,1.75,[65.72,66.11,65.32,66.12,66.09,64.7,64.2,63.47,63.41,63.92],'rubble',buttress)
 // El recodo interior sigue la segunda polilínea del levantamiento OSM.
 const inside=ctx.inner.map(local)
 const levels=[73.68,74.21,73.45,72.82,73.68,74.48,74.18,74.43,73.62,74.39]
 for(let i=1;i<inside.length;i++){
  const a=levels[i-1],b=levels[i]
  wall(inside[i-1],inside[i],i<5?.99:1.41,[a,(a+b)*.5+(i%2?.28:-.24),b],i<5?'roman':'rubble',i===9?cap:{})
 }
 // Dos alineaciones de sillares con resaltes rectangulares y torres
 // huecas en las esquinas meridionales del castellum (unos 40 × 60 m).
 wall([46.27,6.1],[46.27,58.8],1.48,[71.46,71.42,70.4,69.94,70.08,70.98,71.02,70.45,69.84,69.93,70.78,70.84,70.33,70.1],'roman')
 for(let j=0;j<6;j++){
  const v=9.9+j*8.61,h=ground(46.4,v)+1.55+sin(j*3.8)*.55
  wall([46.45,v],[49.1,v],2.9,[h+.25,h,h-.35],'roman',{fix:j===2})
 }
 wall([38.12,6.3],[46.4,6.1],1.41,[72.94,72.72,71.13,71.31,71.59],'roman')
 wall([5.4,16.3],[5.28,23.3],1.08,[70.1,70.22,70.05,69.56,69.4],'roman')
 wall([4.8,28.46],[4.76,33.2],1.16,[70.18,70.29,70.27,69.59],'roman')
 wall([4.32,40],[4.31,55.8],1.06,[69.63,69.9,70.42,69.44,68.93,69.53,69.79,68.13],'roman')
 for(let v of [18.2,30.28,42.6,53.35]){
  const h=ground(4.4,v)+.96
  wall([1.98,v],[4.42,v],1.91,[h-.54,h,h+.06],'roman')
 }
 for(const [u,v,h] of [[11.75,57.4,72.05],[42.08,58.42,71.51]]){
  wall([u,v],[u+6,v],1.37,[h-.5,h-.24,h-.19,h-1.1],'roman')
  wall([u,v],[u,v+6.6],1.38,[h-.31,h,h-.08,h-.82,h-1.6],'roman')
  wall([u+6,v],[u+6,v+6.6],1.34,[h-.8,h-1.03,h-.61,h-.69,h-1.34],'roman')
  wall([u,v+6.6],[u+6,v+6.6],1.34,[h-1.52,h-1.5,h-1.27,h-1.85],'roman')
 }
 wall([17.73,63.06],[21.5,63.17],1.18,[70.06,70.21,70.04,69.88],'roman')
 wall([28.1,63.4],[42.04,63.6],1.42,[70.04,70.37,70.69,70.26,69.44,69.53,70.11],'roman')
 // Oeste. Zócalo inclinado sobre la ladera, huecos entre lienzos y un
 // paramento con vano en arco, reconocible desde la pasarela superior.
 wall(wl,[.31,18.3],1.91,[71.58,71.22,69.73,69.75,70.38,71.59],'rubble',buttress)
 wall([.32,18.2],[-2.9,18.35],1.75,[71.56,72.85,72.5],'rubble',buttress)
 wall([-2.9,18.3],[-2.84,26.8],2.27,[72.62,72.61,71.89,71.77,70.9,70.11],'rubble',buttress)
 wall([-2.85,26.8],[2.12,26.8],1.95,[70.1,71.19,72.21,72.39,71.98],'rubble',buttress)
 wall([1.88,26.8],[1.84,23.1],1.24,[71.87,71.78,70.66,69.81])
 wall([.64,28],[.98,32],1.8,[68.5,68.45,67.2,66.3],'rubble',cap)
 wall([1.21,39.58],[1.55,46.6],1.46,[67.29,68.42,68.48,68.37,68.93],'rubble',cap)
 westArch(f)
 wall([1.86,55],[2.04,60.9],1.7,[71.46,70.51,68.66,67.12,65.84],'rubble',buttress)
 wall([2.21,65.63],sw,1.84,[63.9,64.68,64.45,63.9],'rubble',buttress)
 // Tapial en pie, con mechinales, y masas volcadas extramuros.
 wall([16.45,39.8],[16.77,51.56],1.86,[74.44,75.61,75.71,75.29,74.66,74.34,74.19,73.81,73.1],'earth',{batter:.24})
 wall([41.1,19.4],[41.18,33.2],1.83,[72.94,73.52,74.61,74.45,73.4,72.52,72.35,72.14],'earth')
 wall([37.48,41.1],[38.1,48.1],1.65,[73.71,74.42,74.49,74.07,73.21],'earth')
 for(let [u,v] of [[-2,32],[-3.25,34.4],[54.6,42],[54.3,45.17]])stone(u,v,ground(u,v)+.33,1.53,1.37,1.13,0xc49573)
 // Cimientos exteriores, al este del acceso norte.
 wall([15.2,-16.5],[15.14,-8.7],.78,[69.76,69.5,69.03,68.62])
 wall([15.2,-16.5],[23.25,-16.5],.72,[69.85,69.43,69.08,69.29])
 wall([15.14,-8.7],[20.7,-8.7],.73,[68.72,68.64,68.15,68.54])
 wall([23.25,-16.5],[23.22,-12.1],.69,[69.3,69,69.38])
 // La tapia de la parcela exterior acompaña el cerro, no lo almena.
 const fence=ctx.boundary.map(local)
 for(let i=1;i<fence.length;i++){
  const a=fence[i-1],b=fence[i],n=ceil(hypot(b[0]-a[0],b[1]-a[1])/2)
  const levels=Array.from({length:n+1},(_,j)=>ground(...mix(a,b,j/n))+.6)
  wall(a,b,.46,levels,'rubble',{quiet:true,fix:true})
 }
}

function westArch({wall,rubble}){
 const x=1.69,v=50.24,r=.77,spring=70.05
 wall([x,46.4],[x,v-r],1.86,[69,70.75,71.75,71.98],'rubble',{batter:.22})
 wall([x,v+r],[x,55.1],1.86,[71.98,71.93,71.48,71.39,71.57],'rubble',{batter:.22})
 wall([x,v-r],[x,v+r],1.86,[68.86,68.89],'rubble',{quiet:true})
 wall([x,v-r],[x,v+r],1.86,[71.94,72,71.94],'rubble',{base:spring+r,quiet:true})
 // Arco extruido entre ambas caras y fondo en sombra dentro del nicho.
 for(let j=0;j<14;j++){
  const point=(k,d)=>[x+d,v+r*cos(PI*k/14),spring+r*sin(PI*k/14),k/19,d/3.6,.59]
  const top=(k,d)=>[x+d,v+r*cos(PI*k/14),spring+r+.04,k/19,.29,.88]
  for(let d of [-.93,.93])rubble.quad(point(j,d),point(j+1,d),top(j+1,d),top(j,d))
  rubble.quad(point(j,-.93),point(j+1,-.93),point(j+1,.93),point(j,.93))
 }
 wall([x-.65,v-r],[x-.65,v+r],.33,[70.89,70.94],'rubble',{quiet:true,shade:.19})
 // Dovelas vistas y retornos de las jambas. Lecho irregular de cal.
 const jamb=(a,d,y,k)=>[x+a,v+d,y,(d+a)/3.3,y/3.3,k]
 for(const sign of [-1,1]){
  const d=sign*(r-.012)
  rubble.quad(jamb(-.64,d,68.72,.1),jamb(.94,d,68.72,.39),jamb(.94,d,spring,.54),jamb(-.64,d,spring,.18))
 }
 for(let i=0;i<13;i++){
  const p=(j,d,k)=>jamb(.95,d*cos(PI*j/13),spring+d*sin(PI*j/13),k)
  rubble.quad(p(i,r,.47),p(i+.98,r,.49),p(i+.98,r+.25,.91),p(i,r+.23,.85),i%3?0xffdebc:0xf5c49e)
 }
}

// Sillares labrados a pie del foso. El bisel, la cara abombada y una
// marca de cantero se ven al asomarse por la barandilla norte.
function cutStone({ground,lime,wall,stone}){
 const rand=sequence(2024)
 function block(u,v,y,w,d,h,marked=false){
  const tone=rand()<.4?0xddd4bf:0xf2e5c9
  const corner=(a,b,c,k=1)=>[u+a*w,v+b*d,y+h*c,u+a*w,y+c*h+b*d,k]
  const foot=[corner(0,0,0,.51),corner(1,0,0,.48),corner(1,1,0,.5),corner(0,1,0,.5)]
  const cap=[corner(.035,.02,.97),corner(.98,.05,1),corner(.965,.99,.96),corner(.045,.97,.99)]
  const face=[corner(-.025,.07,.095,.66),corner(-.047,.925,.067,.75),corner(-.075,.94,.83,.8),corner(-.061,.12,.92,.82)]
  for(let j=0;j<3;j++)lime.quad(foot[j],foot[j+1],cap[j+1],cap[j],tone)
  const edge=[foot[0],foot[3],cap[3],cap[0]]
  for(let k=0;k<4;k++)lime.quad(edge[k],edge[(k+1)%4],face[(k+1)%4],face[k],tone)
  lime.quad(...cap,tone);lime.quad(...face,tone)
  if(marked){
   function cut(b,c,s,t){
    const p=(b,c)=>corner(-.083,b,c,.25)
    lime.quad(p(b,c),p(b+s,c),p(b+s,c+t),p(b,c+t))
   }
   cut(.33,.24,.036,.52)
   for(let j=0;j<3;j++)cut(.33,.24+j*.242,j===1?.26:.33,.046)
  }
 }
 for(let i=0;i<5;i++){
  const v=-3.96+i*.95,y=ground(15.97,v)
  block(15.96,v,66.94,.97,.93,max(.67,1.08+(y-67.6)*.27))
  if(i<3)block(15.94,v,67.96,.97,.93,.58,i===1)
 }
 // Pequeños tramos discontinuos de zócalo sobre la terraza. No se
 // reconstruyen las habitaciones que se levantaron sobre los depósitos.
 for(const [u,v,w,d] of [[29.6,14.4,6.6,4.7],[29.8,20.2,6.4,5.5],[30.4,38.2,5.6,5.1],[20.1,40.5,6.3,4.8]]){
  for(const [a,b] of [[[u,v],[u+w,v]],[[u,v],[u,v+d*.66]],[[u+w,v],[u+w,v+d]],[[u+w,v+d],[u+w*.59,v+d]]]){
   const h=Array.from({length:6},(_,k)=>ground(...mix(a,b,k/5))+.14+.51*rand())
   wall(a,b,.54,h,'rubble',{quiet:true})
  }
 }
 // Bordes disgregados al pie del tapial, manchas de piedra en el talud
 // y fragmentos caídos al pie de las dos esquinas del recinto.
 for(const [u,v,a,b,n] of [[17.1,5,4.3,3.8,68],[2,43.6,2.1,3.4,39],[3.1,53.8,1.3,2.8,32],
  [16.4,39.6,1.06,5.8,65],[15.4,48.2,1.3,5.9,37],[16.4,53,4.6,3.5,54],[37,5.4,3.7,2.7,62],
  [4.1,20.3,1.48,2.98,44],[22.4,10.7,1.38,4,43],[34.6,43.2,4.9,6.6,60],[47.2,57.4,5,5,47]]){
  for(let k=0;k<n;k++){
   const x=u+(rand()-.5)*a,z=v+(rand()-.5)*b,r=.06+rand()**2*.28
   stone(x,z,ground(x,z)+.024,r,r*(.58+rand()*.45),r*.81,rand()<.6?0xd4d0be:0xf5ebd7)
  }
 }
}

// El suelo de mortero queda ligeramente por encima de la excavación. La
// sombra de contacto se oscurece junto a las paredes y dentro del brocal.
function water(ctx,f,plan){
 const {wall,ground,lime,rubble,stone}=f
 const rand=sequence(1812)
 function pool(u,v,w,d,y,n){
  const level=t=>y+.83+.15*cos(t*3)+.09*sin(t*5)
  const shape=ring([[u,v],[u+w,v],[u+w,v+d],[u,v+d]])
  ctx.poly(shape,.2,[],true,'Depósito de agua')
  plan.push({p:shape,type:'water'})
  for(let side of [0,w]){
   const face=u+side
   const profile=Array.from({length:2*n+1},(_,i)=>max(level(i+side),ground(face,v+i*d/(n*2))+.28)+(side===w?.42:0))
   wall([face,v],[face,v+d],.63,profile,'rubble',{fix:side===w})
   const a=face+(side===0?.34:-.34)
   for(let j=0;j<n;j++){
    const b=v+j*d/n,c=v+(j+1)*d/n
    lime.quad([a,b,y,0,0,.32],[a,c,y,1,0,.32],[a,c,level(j)-.21,1,.46,.74],[a,b,level(j)-.09,0,.46,.74])
   }
  }
  for(let i=0;i<=n;i++){
   const t=v+i*d/n,h=level(i)
   const rise=y+.08+.14*rand()
   const profile=!i||i===n?[h-.3,h,h-.19,h-.37]:
    [h-rand()*.55,rise+.09,rise,rise+.11*rand(),rise+.09*rand(),rise+rand()*.28,h-rand()*.47]
   wall([u,t],[u+w,t],.48,profile,'rubble',{quiet:true,fix:true})
   if(i===n)continue
   const at=(a,b,k)=>[u+a*w,t+b*d/n,y,a,b,k],m=at(.5,.5,.92)
   const corners=[at(0,0,.46),at(0,1,.45),at(1,1,.4),at(1,0,.43)]
   for(let k=0;k<4;k++)lime.tri(corners[k],corners[(k+1)%4],m,i%3?0xfff5e4:0xf2decb)
   for(let j=0;j<7;j++){
    const a=rand()>.5?u+.36:u+w-.36
    stone(a+rand()*.36-.18,t+rand()*d/n,y+.02,.12+rand()*.12,.14,.12,0xd4cab5)
   }
  }
 }
 for(const r of basins)pool(r.u,r.v,r.w,r.length,r.level,r.count)
 // Trasdós de las cámaras al pie del corte de tapial.
 wall([14.92,38.17],[14.93,54.77],.81,[72.14,72.85,72.78,72.25,72.04,71.81,71.64,71.09])
 wall([11.34,37.88],[14.93,38.16],.62,[71.38,71.54,71.47,72.19])
 for(const p of tanks)pool(...p,1)
 for(const [u,v,r] of wells){
  const h=ground(u,v)+.63,loop=[]
  for(let i=0;i<32;i++){
   const at=(k,d,y,light)=>[u+d*cos(k*PI/16),v+d*sin(k*PI/16),y,k/12,y/3.2,light]
   const top=(k,d)=>[...at(k,d,h+.031*sin(k*PI/4)).slice(0,3)]
   const D=r+.36
   loop.push(at(i,D,h))
   rubble.quad(at(i,D,h-4,.26),at(i+1,D,h-4,.26),at(i+1,D,h,.97),at(i,D,h,.97))
   lime.quad(at(i,r,h-3,.04),at(i+1,r,h-3,.04),at(i+1,r,h,.64),at(i,r,h,.64))
   rubble.quad(top(i,r),top(i+1,r),top(i+1,D),top(i,D))
   lime.tri([u,v,h-.58],at(i,r,h-.58),at(i+1,r,h-.58),0x241e18)
  }
  const p=ring(loop)
  ctx.poly(p,.3,[],true,'Aljibe');plan.push({p,type:'water'})
  for(let i=-5;i<=5;i++){
   const [x,z]=world(u+i*r/5,v)
   ctx.box(x,h-.087,z,.024,.03,2*r*Math.sqrt(1-(i/5)**2)+.04,0x443d35,angle)
  }
 }
 // Canales cortos de recogida de agua en la roca hacia los aljibes del sur.
 for(const a of [23.67,34.4]){
  for(let d of [-.21,.21])wall([a+d,51.25],[a+d,54.86],.18,[73.47,73,72.7,71.8],'lime',{quiet:true})
 }
}

// Gráficos originales para los atriles, con una sección o un croquis de
// cada resto. Se leen desde la pasarela y no añaden acciones de misión.
function boards(ctx,joints,elevated){
 const plates=[
  ['CERRO DEL CASTILLO','Medina Sidonia','Tres fortalezas en un mismo cerro','Roma  ·  Al-Ándalus  ·  Casa de Medina Sidonia'],
  ['DEFENSA NORTE','El foso romano','La roca se talló en forma de V.','La entrada estaba en este lado del cerro.'],
  ['EL AGUA EN LA CIMA','Las cisternas','Ocho depósitos en una cisterna y cinco en otra.','El mortero protegía las paredes de las filtraciones.'],
  ['SIGLO XV','La muralla ducal','Los mampuestos se trababan con mortero.','El talud ensanchaba la base del muro.'],
  ['MIRADOR','La campiña','Desde el cerro se vigilaban los caminos','que cruzaban el territorio de Asido.']
 ]
 const tex=ctx.paintTex(1024,g=>{
  g.fillStyle='#213737';g.fillRect(0,0,1024,1024)
  g.textAlign='center'
  for(const [i,[tag,name,l1,l2]] of plates.entries()){
   const y=i*198
   g.fillStyle='#f6edd7';g.fillRect(7,y+6,1010,186)
   g.fillStyle='#294846';g.fillRect(10,y+9,239,180)
   g.fillStyle='#c38646';g.fillRect(248,y+9,9,180)
   g.fillStyle='#985022';g.font='bold 22px sans-serif';g.fillText(tag,635,y+39)
   g.fillStyle='#233e40';g.font='bold 46px serif';g.fillText(name,635,y+89,718)
   g.font='25px sans-serif';g.fillText(l1,635,y+131,723);g.fillText(l2,635,y+164,723)
   g.strokeStyle='#e7c992';g.fillStyle='#e7c992';g.lineWidth=5
   if(i===2){
    for(let n=0;n<8;n++)g.strokeRect(44+n*21,y+44,21,49)
    for(let n=0;n<5;n++)g.strokeRect(44+n*33.6,y+106,33.6,49)
   }else if(i===3){
    for(let j=0;j<5;j++)for(let n=0;n<=3;n++)g.fillRect(57+n*34-j*2,y+124-j*22,30+j*1.1,18)
   }else{
    const profile=[[[26,134],[42,134],[42,73],[64,66],[74,68],[79,92],[110,100],[117,65],[124,62],[124,46],[156,48],[169,86],[213,93],[213,134],[26,134]],
     [[23,53],[70,53],[127,155],[190,53],[232,53]],[],[],
     [[26,125],[82,87],[103,102],[164,75],[188,99],[233,109]]][i]
    g.beginPath()
    for(const [k,[a,b]] of profile.entries())k?g.lineTo(a,y+b):g.moveTo(a,y+b)
    g.stroke()
    if(i===4){g.beginPath();g.arc(126,y+54,15,0,2*PI);g.fill()}
   }
  }
 },1)
 const signs=batch('Castillo · paneles de visita',tex)
 const fixtures=[
  [joints[0][0],joints[1][0],.78,-1],[joints[1][1],joints[2][1],.58,1],
  [elevated[1][1],elevated[2][1],.63,-1],[joints[8][0],joints[9][0],.77,-1],
  [elevated.at(-1)[0],elevated.at(-1)[1],.5,-1]
 ]
 fixtures.forEach(([a,b,t,sign],i)=>{
  const [u,v,h]=mix(a,b,t),l=hypot(a[0]-b[0],a[1]-b[1])
  const dx=(b[0]-a[0])*sign/l,dz=(b[1]-a[1])*sign/l
  const w=i===0?2.16:1.75,base=h+1.145+w*.5*abs(b[2]-a[2])/l
  const corner=(s,k)=>{
   const d=.055+.114*k
   return [u+dx*(s-.5)*w+dz*d,v+dz*(s-.5)*w-dx*d,base+k*w*.18,s,1-(198*i+196-194*k)/1024]
  }
  signs.quad(corner(0,0),corner(1,0),corner(1,1),corner(0,1))
  const yaw=angle-atan2(dz,dx)
  for(const s of [.16,.84]){
   const [u,v]=corner(s,0),[x,z]=world(u+dz*.057,v-dx*.057)
   const [a,b]=world(u-dz*.008,v+dx*.008)
   ctx.box(x,base-.11,z,.039,.334,.036,0x444441,yaw)
   ctx.box(a,base-.25,b,.045,.042,.16,0x444441,yaw)
   ctx.box(a,base-.36,b,.039,.29,.12,0x444441,yaw)
  }
  const [x,z]=world(u+dz*.149,v-dx*.149)
  ctx.box(x,base+w*.09-.01,z,w+.035,.017+w*.18,.047,0x353931,yaw,-atan2(.114,w*.18))
 })
 return signs.finish(ctx.scene)
}

// Tablones claros y malla metálica fina. Cada triángulo de la tarima
// sirve también de plano de apoyo para los pies, la guía y la cámara.
function walkways(ctx,maps,plan){
 const {scene,paintTex,height,box,openPavement,poly,lanes}=ctx
 const steel=0x424441,deck=batch('Castillo · pasarelas',maps.boards)
 const meshTex=paintTex(128,g=>{
  g.fillStyle='#484a47'
  for(let i=0;i<128;i+=16){g.fillRect(i,0,1.35,128);g.fillRect(0,i,128,1.35)}
 },1)
 const mesh=batch('Castillo · malla de protección',meshTex,{transparent:true,opacity:.42,depthWrite:false})
 const triangles=[]
 function support(A,B,w,h,color,offset=0){
  const [x,z]=world(...A),[X,Z]=world(...B)
  const d=hypot(X-x,Z-z)
  box((x+X)/2,(A[2]+B[2])/2+offset,(z+Z)/2,hypot(d,B[2]-A[2])+.012,h,w,color,atan2(z-Z,X-x),0,atan2(B[2]-A[2],d))
 }
 function rail(A,B){
  const L=hypot(A[0]-B[0],A[1]-B[1]),n=ceil(L/1.94)
  support(A,B,.086,.18,0x353330,-.102)
  support(A,B,.046,.039,steel,1.04)
  support(A,B,.035,.034,steel,.14)
  const corner=(p,d,y)=>[p[0],p[1],p[2]+y,d/.55,y/.55]
  mesh.quad(corner(A,0,.14),corner(B,L,.14),corner(B,L,1.04),corner(A,0,1.04))
  for(let j=0;j<=n;j++){
   const [u,v,h]=mix(A,B,j/n),[x,z]=world(u,v)
   const base=height(x,z)-.13
   box(x,h+.427,z,.049,1.247,.049,steel,angle)
   if(h-base>.32&&j%2===0){
    box(x,(h+base)/2,z,.085,h-base,.085,steel,angle)
    box(x,base+.14,z,.27,.12,.27,0x8e8676,angle)
   }
  }
  // La valla es permeable a la mirada y al alcance de la mano.
  const du=(A[1]-B[1])*.04/L,dv=(B[0]-A[0])*.04/L
  poly(ring([[A[0]+du,A[1]+dv],[B[0]+du,B[1]+dv],[B[0]-du,B[1]-dv],[A[0]-du,A[1]-dv]]),.27,[],false)
 }
 function panel(a,b,c,d){
  const [nx,nz]=normal(mix(a,b,.5),mix(d,c,.5))
  const vertex=p=>[...p,(p[0]*nx+p[1]*nz)/2.26,(p[1]*nx-p[0]*nz)/2.5]
  deck.quad(...[a,b,c,d].map(vertex))
  const p=ring([a,b,c,d])
  plan.push({p,type:'deck'})
  openPavement([p]);lanes.reserve(p,'Pasarela del castillo')
  for(const [A,B,C] of [[a,b,c],[a,c,d]]){
   const ab=B[0]-A[0],av=B[1]-A[1],ac=C[0]-A[0],aw=C[1]-A[1],det=ab*aw-ac*av
   triangles.push({A,B,C,ab,av,ac,aw,det})
  }
 }
 function floor(x,z){
  if(x<249||x>311||z<19||z>119)return null
  const [u,v]=local([x,z])
  for(const {A,B,C,ab,av,ac,aw,det} of triangles){
   const du=u-A[0],dv=v-A[1],s=(du*aw-dv*ac)/det,t=(dv*ab-du*av)/det
   if(s>=-1e-6&&t>=-1e-6&&s+t<1.000001)return A[2]+s*(B[2]-A[2])+t*(C[2]-A[2])
  }
  return null
 }
 const path=ctx.road.map(local)
 // Dejar libre la vía de servicio y un rellano tras el último vértice.
 path[0]=mix(path[0],path[1],.22)
 const last=path.at(-1)
 path.push([last[0]+1.25,last[1]+.06])
 const branch=35.65
 const normal=(a,b)=>{
  const u=b[0]-a[0],v=b[1]-a[1],l=hypot(u,v)
  return [v/l,-u/l]
 }
 // Intersección de las dos aristas desplazadas. El giro no deja huecos.
 const joints=path.map((p,i)=>{
  const a=i?normal(path[i-1],p):normal(p,path[1])
  const b=i<path.length-1?normal(p,path[i+1]):a
  const r=1.13/(1+a[0]*b[0]+a[1]*b[1])
  const dx=(a[0]+b[0])*r,dz=(a[1]+b[1])*r
  return [-1,1].map(k=>[p[0]+dx*k,p[1]+dz*k])
 })
 const heights=path.map((p,i)=>height(...world(...p))+(i?.38:.067))
 // Conservar la pendiente del camino y salvar la sección transversal más
 // alta. El primer extremo queda enrasado con el acceso existente.
 for(let i=1;i<path.length;i++){
  for(let k=0;k<=16;k++){
   const t=k/16
   for(const side of [0,1]){
    const p=mix(joints[i-1][side],joints[i][side],t)
    const gap=height(...world(...p))+.105-(heights[i-1]*(1-t)+heights[i]*t)
    if(gap>0){
     if(i>1)heights[i-1]+=gap
     heights[i]+=gap
    }
   }
  }
 }
 for(let i=0;i<path.length;i++)for(const p of joints[i])p.push(heights[i])
 let start,end
 for(let i=1;i<path.length;i++){
  const [a,b]=joints[i-1],[d,c]=joints[i]
  panel(a,b,c,d)
  rail(a,d)
  if(i===8){
   start=mix(b,c,(branch-1.13-b[1])/(c[1]-b[1]))
   end=mix(b,c,(branch+1.13-b[1])/(c[1]-b[1]))
   rail(b,start);rail(end,c)
  }else rail(b,c)
 }
 rail(...joints.at(-1))
 // La derivación superior es una adaptación jugable al tamaño de la malla.
 // Pasa entre ambas cisternas sin girar en mitad de su excavación.
 const elevated=[
  [start,end],[[14.8,branch-1.13,73.85],[14.8,branch+1.13,73.85]],
  [[20.56,branch-1.13,74.9],[20.56,branch+1.13,74.9]],
  [[24.62,branch-1.13,75.03],[26.88,branch+1.13,75.03]],
  [[24.62,19,75.14],[26.88,19,75.14]],[[24.62,9.12,75.09],[26.88,9.12,75.09]]
 ]
 for(let i=1;i<elevated.length;i++){
  const [a,b]=elevated[i-1],[d,c]=elevated[i]
  panel(a,b,c,d)
  rail(a,d);rail(b,c)
 }
 rail(...elevated.at(-1))
 const wire=mesh.finish(scene);wire.castShadow=false
 return {floor,meshes:[deck.finish(scene),wire,boards(ctx,joints,elevated)]}
}

function soil(ctx,maps,f,plan,trail){
 const {ground,stone}=f,rand=sequence(2004)
 const field=[[-4,-3],[3,-7],[6,-17],[22,-18],[33,-8],[40,-6],[55,-1],[56,12],[53,15],[54,54],[51,72],[21,74],[5,71],[0,59],[-5,26]]
 const cuts=[trench,[[2,1],[6,-3],[14,2],[22,9],[18,33],[14.5,35],[16,49],[15,56],[8.2,63],[4,58],[2,50],[2.5,35],[-1,26]],
  [[10,56.5],[21,49],[34,49],[41,55],[49,59],[49,67],[31,71],[17,70],[9,65]],
  [[39,6],[48,4],[51,14],[49.6,58],[41.4,55],[40,38],[42,26]]]
 // Una sola superficie con color interpolado. Graduar el borde verde
 // evita escalones de textura entre el corte, el pastizal y el camino.
 const floor=tiledSurface(ctx,[ring(field)],maps.ground,.012,(_,x,z)=>[x/3.78,z/3.78])
 floor.name='Castillo · ladera y excavaciones'
 const pos=floor.geometry.attributes.position,colors=[],shades=new Map()
 const edges=[]
 for(const {p,type} of plan){
  if(type==='deck')continue
  for(let i=0;i<p.length;i++){
   const [x,z]=p[i],[u,v]=p[(i+1)%p.length],a=u-x,b=v-z
   edges.push({x,z,a,b,minX:min(x,u)-1.4,maxX:max(x,u)+1.4,minZ:min(z,v)-1.4,maxZ:max(z,v)+1.4})
  }
 }
 function tone(x,z){
  const [u,v]=local([x,z])
  let dist=2
  for(const e of edges){
   if(x<e.minX||x>e.maxX||z<e.minZ||z>e.maxZ)continue
   const a=x-e.x,b=z-e.z,t=clamp((a*e.a+b*e.b)/(e.a*e.a+e.b*e.b||1))
   dist=min(dist,(a-t*e.a)**2+(b-t*e.b)**2)
  }
  let exposed=cuts.some(p=>{
   let hit=false
   for(let i=0,j=p.length-1;i<p.length;j=i++){
    const [a,b]=p[i],[c,d]=p[j]
    if((b>v)!==(d>v)&&u<a+(v-b)*(c-a)/(d-b))hit=!hit
   }
   return hit
  })
  const k=clamp((exposed?.84:.19)+.36*sin(x*1.1+cos(z*.8))+.27*cos(z*1.52)+.17*cos(4*z+x))
  const shade=(.53+.47*min(1,Math.sqrt(dist)*.8))*(trail.floor(x,z)===null?1:.64)
  return [(.35+.72*k)*shade,(.54+.52*k)*shade,(.19+.78*k)*shade]
 }
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i),key=x*4096+z
  if(!shades.has(key))shades.set(key,tone(x,z))
  colors.push(...shades.get(key))
 }
 floor.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));floor.material.vertexColors=true
 const plants=batch('Castillo · tomillos y pastos',null)
 // Rodales en terraplenes y bordes, con hojas que nacen a distintas cotas.
 for(let i=0;i<1060;i++){
  const u=-3+rand()*55,v=-6+rand()*79
  if(basins.some(r=>u>r.u&&u<r.u+r.w&&v>r.v&&v<r.v+r.length))continue
  const bare=rand()<.21
  for(let j=0;j<4;j++){
   const a=u+rand()*1.7,b=v+rand()*.85,y=ground(a,b),r=.068+rand()**2*.32
   if(trail.floor(...world(a,b))!==null)continue
   if(bare){
    stone(a,b,y-.024,r,.66*r,r*.83,rand()<.5?0xccc6b3:0xf8efe0)
    continue
   }
   const shade=[0x697035,0x535f36,0x6a7645,0xab9b51,0xb5a466,0x777e43][i%6]
   for(let k=0;k<9;k++){
    const t=k*2.4,dx=cos(t)*r,dz=sin(t)*r
    plants.tri([a+dz*.21,b-dx*.21,y-.052,0,0,.49],[a-dz*.21,b+dx*.21,y-.047,0,0,.63],[a+dx,b+dz,y+r*(.65+rand()),0,0,1.3],shade)
   }
  }
 }
 // Vegetación en pequeñas grietas de las caras vistas. Sin atravesar
 // las tarimas y sin confundirse con las esparragueras de la misión.
 for(const [u,v,h] of [[2.66,47.78,69.81],[2.67,52.26,70.43],[2.61,53.35,69.42],[3.89,41.9,69.57],
   [15.32,40.5,72.05],[15.4,42.92,71.94],[14.4,46.6,71.66],[14.4,48.26,71.44],
   [16.4,2.52,69.87],[17.65,3.54,69.72],[22.75,5.92,72.31],[29.24,5.25,72.78],[39.44,2.2,69.87]]){
  for(let i=0;i<38;i++){
   const a=rand()*6.28,dx=cos(a),dz=sin(a),d=.13+rand()*.28
   const x=u+rand()*.12,z=v+rand()*.25,y=h+rand()*.12
   const shade=[0x495735,0x69713d,0x869054,0x8e8347][i%4]
   const tip=[x+dx*d,z+dz*d,y-d*rand()*1.41,0,0,.81]
   const l=[x+dx*d*.62+dz*.06,z+dz*d*.62-dx*.06,y+.082,0,0,1.15]
   const r=[x+dx*d*.62-dz*.064,z+dz*d*.62+dx*.064,y+.02]
   plants.tri([x,z,y,0,0,.29],l,r,shade);plants.tri(l,tip,r,shade)
  }
 }
 return [floor,plants.finish(ctx.scene)]
}

export const castleViews=[
 [['Foso del castillo',264,44.5],{aim:world(22,0),first:.24,third:.27,photo:()=>1.64}],
 [['Cisternas y aljibes del castillo',276,79.5],{aim:world(11.15,45),first:.27,third:.33,photo:()=>.04}],
 [['Mirador del Cerro del Castillo',282.5,55],{aim:world(6,12),first:.195,third:.27,photo:()=>-1.51}],
 [['Muralla oeste del castillo',273.5,93.5],{aim:world(1.69,50.24),first:.16,third:.22,photo:()=>-.96}],
 [['Torres del castillo',289.5,110],{aim:world(13,60),first:.18,third:.21,photo:()=>-2.36}]
]
export function buildCastle(ctx){
 const maps=materials(ctx.paintTex),plan=[]
 const trail=walkways(ctx,maps,plan)
 const f=stonework(ctx,maps,plan)
 fortifications(ctx,f)
 water(ctx,f,plan)
 cutStone(f)
 const terrain=soil(ctx,maps,f,plan,trail)
 const masonry=f.finish(ctx.scene)
 const meshes=[...trail.meshes,...terrain,...masonry]
 function draw(c,line){
  const palette={water:'#968b6e',deck:'#fff9e2',rubble:'#947458',roman:'#b79463',earth:'#a56042',lime:'#d0b894'}
  line(ctx.perimeter);c.fillStyle='#cec199';c.fill()
  line(ring(trench));c.fillStyle='#917a5c';c.fill()
  for(const {p,type} of plan){line(p);c.fillStyle=palette[type];c.fill()}
 }
 return {meshes,floor:trail.floor,draw}
}
