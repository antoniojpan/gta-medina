import {tiledSurface} from './sanjuan.js'
import {lit,windowPane} from './luz.js'

const {sin,cos,hypot,PI,atan2,abs,min,max}=Math
export const stairId=228483556
export const arrierosDestination=['Escalera de las Caballerizas del Duque',103.5,6.5]

// s recorre la subida desde Arrieros, d es positivo hacia la casa sur.
// El eje de OSM une los cruces. La obra de piedra empieza en la acera.
const angle=.135,c=cos(angle),sn=sin(angle),run=PI/2-angle
const start=-.38,base=13.41,rise=.17
const flights=[[16,.285,.49],[14,.31,.52],[12,.39,.45],[16,.5,.5]]
const rows=[]
let end=start,level=base
for(const [n,going,landing] of flights){
 for(let j=1;j<=n;j++){
  const front=end
  end+=going+(j===n?landing:0)
  level+=rise
  rows.push({front,back:end,going,y:level})
 }
}
const upperCount=flights.at(-1)[0],turn=rows.at(-upperCount).front
const bend=s=>max(0,s-turn)*.162
export function stepPoint(s,d){
 return [107.46+c*s-sn*(d-bend(s)),7.32+sn*s+c*(d-bend(s))]
}
const halfWidth=s=>s<=turn?2.99-.021*s:2.68-.108*(s-turn)
function strip(a,b,w,h=w){
 return [stepPoint(a,-w),stepPoint(b,-h),stepPoint(b,h),stepPoint(a,w)]
}
const lower=strip(start,turn,halfWidth(start),halfWidth(turn))
const upper=[stepPoint(turn,-3.5),stepPoint(end,-3.5),stepPoint(end,halfWidth(end)),stepPoint(turn,halfWidth(turn))]
function along(x,z){
 return (x-107.46)*c+(z-7.32)*sn
}
function across(x,z,s){
 return (z-7.32)*c-(x-107.46)*sn+bend(s)
}
// En cada rellano se mantiene la cota del último peldaño.
function grade(s){
 const r=rows.find(row=>s<=row.back)
 return r?r.y-rise*min(1,max(0,1-(s-r.front)/r.going)):level
}
export function stairSurface(x,z,height){
 if(x<105||x>132||z<3||z>13)return null
 const s=along(x,z)
 const d=across(x,z,s)
 if(s<start-.8||s>end+.45||d>halfWidth(s)||d<(s>turn?-3.5:-halfWidth(s)))return null
 const blend=max(0,(start-s)/.8,(s-end)/.45)
 return blend?grade(s)*(1-blend)+(height(x,z)+.045)*blend:grade(s)
}
// Rebajar solo los vértices del MDT bajo la fábrica, sin retocar relieve.json.
export function lowerGround(limit,spacing){
 for(let x=108;x<=130;x+=spacing)for(let z=2;z<=16;z+=spacing){
  const s=along(x,z)
  if(abs(across(x,z,s))<halfWidth(s)+2.25)limit(x,z,grade(s)-.23)
 }
}

const west=[[94.09,36.3],[95.72,26.64],[96.09,25.12],[97.03,21.21],[98.52,14.25],[98.95,11.37],[101.9,-4.79],[103.74,-14.71],[104.46,-18.62]]
const east=[[101.36,32.31],[103.81,21.44],[107.47,10.28],stepPoint(start+.28,3.2),
 stepPoint(start+.28,-3),[111.22,5.11],[112.62,-3.22],[112.75,-3.63],[111.65,-21.4]]
const left=west.map(([x,z])=>[x+1,z])
const right=[[100.1,34.4],[101.29,26.6],[102.26,21.2],[103.77,14.25],[105.52,4.2],[107.31,-4.8],[109.24,-14.7],[110,-19.9]]
export const arrierosEnd=[left.at(-1),right.at(-1)],arrierosOrigin=[104,8],arrierosAxis=[.983,.183]
const join=(a,b)=>a.concat(b.slice().reverse())
const entry=[[121.14,11.7],[122.16,6.82],[122.81,5.52],[126.07,6.02],[135.3,5.74],[136,10],[130.46,14],[127.9,17.2],[122,17.5]]
export const arrierosRings=[join(left,right),join(left,west),join(right,east),lower,upper,entry]

// Algunas parcelas profundas se elevaban desde su extremo más alto y
// convertían la casa baja del desembarco en una pared de tres pisos.
export function roofLevel(id,floors,p,top){
 if(id===352)return p[0][0]>127?26.81:min(top,24.5)
 if(id===353)return min(top,22.97)
 if(id===262&&floors===1)return 21.07
 return top
}

export function customFront(id,floors,i){
 return id===262&&(floors===1&&(i===5||i===6)||floors===2&&(i===5||i===7)||floors===3&&i===2)||
  id===352&&(i===2&&floors<3||floors===3&&(i===3||i===4))||
  id===143&&floors===2&&i===11||id===353&&i===8
}

function paving(ctx){
 const {paintTex,groundFrame}=ctx
 function tiles(walk){
  return paintTex(512,g=>{
   g.fillStyle=walk?'#a39987':'#635f59';g.fillRect(0,0,512,512)
   if(walk){g.translate(256,256);g.rotate(PI/4)}
   const w=walk?512/Math.sqrt(2)/5:512/20,h=walk?w:16
   for(let i=walk?-8:0;i<(walk?8:32);i++)for(let j=walk?-8:-1;j<(walk?8:20);j++){
    const x=(j+(walk?0:i%2*.5))*w,y=i*h,t=cos(i*37+j*97)
    g.fillStyle=walk?'hsl(39, 20%, '+(76+t*3)+'%)':'hsl(32, 4%, '+(54+t*7)+'%)'
    g.fillRect(x,y,w-1.3,h-1.3)
    g.fillStyle='#ffffff38';g.fillRect(x,y,w-1.3,1)
    g.fillStyle='#302b2524';g.fillRect(x,y+h-2,w-1.3,1)
   }
   // Árido visto en las losas de las dos aceras.
   for(let j=0;j<12500;j++){
    g.fillStyle=j%2?'#36271335':'#fffbe54a'
    g.fillRect(357*sin(j*91.3)+(walk?0:256),357*cos(j*57.1)+(walk?0:256),1.6,1.8)
   }
  },1)
 }
 const kerb=0xb9ae95
 for(const [side,line] of [[-1,left],[1,right]])for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[X,Z]=line[i],a=atan2(z-Z,X-x),w=hypot(X-x,Z-z),n=Math.ceil(w/.78)
  for(let j=0;j<n;j++){
   const k=(j+.5)/n,f=groundFrame(x+(X-x)*k,z+(Z-z)*k,a,.33)
   f(0,.026,0,w/n-.008,.115,.18,kerb)
   f(0,.052,-side*.19,w/n+.003,.014,.15,0x868179)
   if(side===1&&i===4&&j>=4&&j<10)f(0,.089,0,w/n,.012,.085,0xd4ad50)
  }
 }
 for(const [x,z] of [[105,6.24],[103.91,12.32],[101.86,-3]]){
  const g=groundFrame(x,z,1.39,.24)
  g(0,.061,0,.59,.035,.32,0x554f47)
  g(0,.081,0,.52,.008,.26,0x262525)
  for(let j=-5;j<=5;j++)g(j*.045,.089,0,.024,.01,.27,0x716b5c)
 }
 const [street,a,b]=arrierosRings,origin=arrierosOrigin,axis=arrierosAxis
 return [tiledSurface(ctx,[street,entry],tiles(false),.049,origin,axis),
  tiledSurface(ctx,[a,b],tiles(true),.07,origin,axis)]
}

function stairs({box,piece,tube,ball,cyl,poly,treads,lanes}){
 for(const ring of [lower,upper])lanes.reserve(ring,'Escalera')
 const granite=[0xa9a397,0xb6b0a7,0xbcb6a9,0x99978f,0xaba9a4,0xb4afa3,0xc0baac,0xaaa799]
 let k=0
 for(const {front,back,y} of rows){
  const s=(front+back)/2,l=back-front
  const shift=s>turn?(halfWidth(s)-3.5)/2:0
  const w=(halfWidth(s)-shift)*2+.07,[u,v]=stepPoint(s,shift)
  const n=Math.round(w/.164+sin(k++))
  box(u,y-.57,v,w,1.116,l+.003,0x645f56,run)
  for(let j=0;j<n;j++){
   const d=shift+w*((j+.5)/n-.5),[x,z]=stepPoint(s,d)
   const tone=granite[Math.floor(4+3.99*sin(j*74+k*39+j*k*.07))]
   const h=front===start ? .32 : .154
   box(x,y-h/2,z,w/n-.006,h,l+.013,tone,run)
  }
  const [x,z]=stepPoint(front-.009,shift)
  box(x,y-.012,z,w,.017,.014,0xd2ccbf,run)
  treads.push({u,v,sa:c,ca:sn,width:w/2,depth:l/2+.002,offset:0,slope:0,y})
 }
 // Tubo galvanizado continuo, con retorno redondeado y anclaje en cada tramo.
 const metal=0x969da0
 function pipe(s,y,S,Y,d){
  const [x,z]=stepPoint((s+S)/2,0),length=hypot(S-s,Y-y)
  piece(tube,x,(y+Y)/2,z,d,length+.008,d,metal,run,atan2(S-s,Y-y))
 }
 const anchors=[start-.19, ...[0,5,10,15,16,20,25,29,30,34,38,41].map(i=>rows[i].front+.11),turn-.15]
 const railY=s=>grade(s)+(s<start?.895:.99)
 for(const [i,s] of anchors.entries()){
  const [x,z]=stepPoint(s,0),y=railY(s)
  const foot=i?grade(s)+.104:base-.064
  cyl(x,(y+foot)/2,z,.056,y-foot+.058,metal)
  cyl(x,foot,z,.116,.048,0x808689)
  piece(ball,x,y,z,.038,.038,.038,metal)
  if(i)for(const h of [0,.31,.6])pipe(anchors[i-1],railY(anchors[i-1])-h,s,y-h,h?.024:.063)
 }
 // En el extremo de la calle superior la protección cambia al lado sur.
 const guard=[],edge=0x465155
 for(let j=0;j<=5;j++){
  const s=turn+j*1.52,d=halfWidth(s)-.035,[x,z]=stepPoint(s,d),y=grade(s)
  guard.push([x,z])
  cyl(x,y+.46,z,.066,1.2,edge)
  cyl(x,y+1.05,z,.093,.09,edge)
  if(!j)continue
  const [a,b]=guard[j-1],v=grade(s-1.52),l=hypot(a-x,b-z)
  for(const h of [.22,.48,.74,1.02]){
   const w=h===1.02?.056:.032
   piece(tube,(x+a)/2,(y+v)/2+h,(z+b)/2,w,hypot(l,y-v),w,edge,atan2(x-a,z-b),atan2(l,y-v))
  }
 }
 poly([...guard,...guard.slice().reverse().map(([x,z])=>[x,z+.08])],.32,[],true,'Barandilla')
 poly(strip(anchors[0],anchors.at(-1),.04),.34,[],true,'Pasamanos')
}

export function buildArrieros(ctx){
 stairs(ctx)
 facades(ctx)
 return paving(ctx)
}

const white=0xfffcf4,iron=0x292a2b,sand=0xc6ac88,slate=0x484644,oak=0x533627
export const porch=[stepPoint(1.15,-2.97),stepPoint(1.15,-11.27),[112.75,-3.63],[111.22,5.11]]

function facades({frame,piece,tube,ball,cyl,poly,height,groundFrame,tri}){
 function window(f,u,y,w=1.3,h=1.46,bars=true,blind=.28){
  f(u,y,.031,w+.14,h+.14,.12,0xe1dbcb)
  f(u,y,.1,w,h,.04,0x514f47)
  f(u,y,.127,w-.1,h-.1,.022,windowPane(0x415159,u,y))
  for(const i of [-1,0,1])f(u+i*(w-.085)/2,y,.15,.046,h-.08,.037,white)
  for(const v of [-1,1])f(u,y+v*(h-.066)/2,.155,w,.065,.044,white)
  const n=Math.round(h*blind/.066)
  for(let i=0;i<n;i++)f(u,y+h/2-.063-i*.066,.176,w-.075,.063,.036,0xe6e2d5)
  f(u,y-h/2-.045,.13,w+.22,.08,.36,0xeae3d5)
  if(!bars)return
  const count=Math.ceil(w/.129)
  for(let i=0;i<=count;i++)f(u+w*(i/count-.5),y,.22,.025,h+.05,.032,iron)
  for(let v of [-.49,0,.49])f(u,y+v*h,.234,w+.056,.032,.03,iron)
 }
 function balcony(f,u,y,w){
  f(u,y-.085,.34,w+.18,.15,.76,white)
  f(u,y-.195,.29,w+.1,.078,.65,0xe5dccb)
  f(u,y-.246,.24,w-.035,.039,.54,white)
  const n=Math.ceil(w/.128)
  for(let j=0;j<=n;j++)f(u+w*(j/n-.5),y+.504,.692,.023,1,.022,iron)
  for(let v of [.064,.93,1.005]){
   f(u,y+v,.69,w+.04,.033,.043,iron)
   for(let j of [-1,1])f(u+j*w/2,y+v,.36,.031,.034,.66,iron)
  }
  for(const j of [-1,1]){
   for(let t=1;t<5;t++)f(u+j*w/2,y+.5,.14*t,.023,1,.024,iron)
   for(const v of [.32,.68])for(let i=0;i<8;i++){
    const a=PI*i/4
    f(u+j*.09+.095*cos(a),y+v+.115*sin(a),.716,.019,.092,.02,iron,a)
   }
  }
 }
 function garage(f,u,y,w,dark=false){
  const h=2.58
  f(u,y+1.23,.035,w+.27,2.95,.15,white)
  f(u,y+1.04,.113,w+.075,3.18,.035,dark?iron:0xa59c90)
  const n=dark?26:24
  for(let i=0;i<n;i++){
   if(dark)f(u+w*((i+.5)/n-.5),y+1.04,.158,w/n-.008,3.08,.044,i%3===0?0x523c31:0x49332b)
   else f(u,y+h-(i+.5)*.13,.161,w,.123,.046,i%3?0xe0d9ca:0xd8d2c5)
  }
  f(u,y+h+.094,.139,w+.19,.18,.35,dark?oak:0xede8de)
  f(u-w*.41,y+.37,.21,.17,.036,.055,iron)
  f(u,y+1.52,.198,.32,.4,.023,white)
  if(dark){
   for(const [d,t,col] of [[.28,.222,0xb73228],[.22,.233,0x224575]])
    f.disk(u,y+1.55,t,d,col)
   f(u,y+1.55,.254,.266,.027,.02,0xc93228,-.8)
  }else for(let j=0;j<3;j++)f(u,y+1.44-j*.04,.217,.22-j*.03,.016,.01,0x4c5c6e)
 }
 function front(a,b){
  const [x,z]=a,[X,Z]=b,A=atan2(z-Z,X-x),w=hypot(X-x,Z-z),f=frame(x,z,A,0)
  f.floor=u=>height(x+cos(A)*u,z-sin(A)*u)+.08
  f.disk=(u,y,v,d,col)=>piece(tube,x+cos(A)*u+sin(A)*v,y,z-sin(A)*u+cos(A)*v,d,.018,d,col,A,PI/2)
  f.plinth=(h,col)=>{
   const n=Math.ceil(w/.6)
   for(let i=0;i<n;i++){
    const u=w*(i+.5)/n
    const r=atan2(f.floor(u+.2)-f.floor(u-.2),.4)
    f(u+.68*sin(r),f.floor(u)+h-.69,.012,w/n+.05,1.38,.085,col,r)
   }
  }
  f.eave=(y,tile)=>{
   f(w/2,y-.19,.092,w+.08,.28,.24,white)
   f(w/2,y-.31,.14,w+.12,.064,.31,0xe9e0d1)
   f(w/2,y,.16,w+.22,.129,.45,tile?0xb46a48:white)
   if(tile)for(let u=.04;u<w;u+=.192)f(u,y+.056,.19,.115,.076,.46,0xca8051)
  }
  return f
 }
 function lantern(f,u,y){
  f(u,y+.34,.1,.13,.45,.17,iron)
  f(u,y+.47,.37,.056,.055,.73,iron)
  f(u,y+.29,.66,.05,.35,.05,iron)
  f(u,y,.66,.27,.39,.27,lit(0xffe6aa,'sconce'))
  for(let i of [-1,1])for(let j of [-1,1])f(u+i*.14,y,.66+j*.14,.021,.42,.021,iron)
  for(let j of [-1,1])f(u,y+j*.21,.66,.36,.054,.36,iron)
  f(u,y+.27,.66,.26,.079,.26,iron)
  f(u,y-.275,.66,.081,.099,.081,iron)
 }
 function door(f,u,y,colour){
  f(u,y+1.25,.04,1.57,2.74,.15,sand)
  f(u,y+1.28,.126,1.24,2.51,.045,0x302a23)
  for(let i of [-1,1]){
   f(u+i*.291,y+1.27,.16,.564,2.45,.044,colour)
   for(let j of [.57,1.72])f(u+i*.291,y+j,.192,.45,j>1?1.18:.82,.035,colour)
  }
  f.disk(u+.154,y+1.11,.224,.098,0xc99642)
  for(let j=0;j<2;j++)f(u,y-.1-j*.15,.22+j*.13,1.51,.19,.49+j*.26,0xd1c4ae)
 }

 // Casas de la acera de levante. Mirador de madera y garaje frente al ensanche.
 poly(porch,.38,[],true,'Fachada')
 const north=front(porch[1],porch[0])
 north(4.15,17.13,-1.23,8.3,9.3,2.47,white)
 north.plinth(.92,sand);north.eave(21.79,true)
 garage(north,6.14,14.01,2.96,true)
 door(north,3.05,14.48,0xb79974)
 window(north,1.04,16.11,.92,1.19)
 window(north,1.88,18.82,1.41,1.94,false,.4)
 balcony(north,1.88,17.81,1.8)
 balcony(north,6.01,17.73,3.18)
 north(6.01,19.5,.32,3.02,1.67,.67,0x64737a)
 for(let j=0;j<=6;j++)north(4.51+j*.5,19.5,.678,.075,1.75,.068,white)
 for(let j of [-1,1])north(6.01+j*1.52,19.5,.35,.064,1.75,.072,white)
 for(let v of [18.68,19.92,20.33])north(6.01,v,.347,3.13,.094,.76,white)
 north(6.01,20.48,.363,3.36,.18,.89,white)
 for(let j=0;j<18;j++)north(4.4+j*.19,20.61,.38,.178,.085,.93,0xbd6c48)
 north(8.13,17.74,.109,.106,7.83,.09,0xbdb6a9)
 north(6.49,22.3,-1.32,.42,1.69,.55,white)
 north(6.49,23.13,-1.32,.53,.12,.63,0xad6d51)
 const far=front(east[8],east[7])
 far.plinth(1.14,0xb9b8b2);far.eave(22.97,true)
 for(let j=0;j<5;j++){
  const u=1.69+j*3.54
  if(j===2)door(far,u,far.floor(u)+.32,0xc7b598)
  else window(far,u,far.floor(u)+2.17,1.01,1.21)
  window(far,u,21.32,.91,1.18,false,.6)
 }
 const south=front(east[2],east[1])
 south.plinth(.39,slate);south.eave(20.8,false)
 garage(south,1.99,13.21,3.24)
 south(3.88,15.92,.166,.18,.07,.29,iron)
 south(3.88,16.011,.244,.157,.119,.134,0xff8938)
 for(const u of [5.26,7.57])window(south,u,14.58,1.47,1.48)
 door(south,10,12.69,oak)
 south.disk(10,15.67,.097,.57,sand);south.disk(10,15.67,.113,.44,0x35312c)
 for(const u of [1.89,5.26,7.57,10]){
  const h=u===5.26?1.3:2.16
  window(south,u,18.92-h/2,1.36,h,false,u<3?.78:.6)
 }
 balcony(south,1.89,16.72,1.87);balcony(south,8.78,16.72,4.27)
 south(11.44,15.77,.12,.095,7.8,.12,slate)
 south(5.87,16.37,.066,11.73,.039,.064,iron)
 const opposite=front(west[5],west[6])
 opposite.plinth(.83,slate);opposite.eave(20.7,true)
 for(const u of [2.28,8.88,13.79])garage(opposite,u,opposite.floor(u),3.7)
 door(opposite,5.48,13.4,oak)
 for(let j=0;j<5;j++)window(opposite,1.79+3.18*j,18.36,1.28,1.46,false,.19+.17*j)
 for(let u of [.21,11.3,16.09])opposite(u,16.12,.13,.097,8.16,.11,0x6a6862)
 for(let u of [5.48,11.59])lantern(opposite,u,16.66)
 opposite(8.2,16.94,.09,16.45,.037,.036,iron)

 // Paños de la escalera. Los huecos se abren a distinta altura en cada casa.
 const a=front([111.22,5.11],[122.16,6.82])
 for(let u of [1.35,3.34,6.45,9.34])window(a,u,u<4?18.92:21.92,1.2,1.47)
 lantern(a,4.85,20.87)
 const b=front([117.57,11.41],[107.47,10.28])
 for(let u of [2.41,6.56,8.81])window(b,u,u<4?20.84:u<8?19.44:16.19,1.26,1.55)
 b(5.06,22.97,.124,10.22,.2,.26,white)
 lantern(b,1.05,22.32)
 const landing=front([122.81,5.52],[126.07,6.02])
 window(landing,1.66,23.12,1.15,1.41)
 landing.eave(26.81,true)
 const upperFront=front([126.07,6.02],[135.3,5.74])
 upperFront.eave(26.81,true)
 // Teja curva sobre la casita junto al desembarco.
 for(let j=0;j<68;j++){
  const x=122.85+j*.187,z=5.96-.03*(x-128)
  piece(tube,x,27.47,z-1.6,.194,3.96,.194,0xc17c56,.03,1.89)
 }
 window(upperFront,5.05,25.25,1.24,1.38)
 door(upperFront,1.47,22.43,0x93806c)
 for(let j=0;j<10;j++)upperFront(.6+.19*j,25.3,.32,.17,.16,.8,0xbc754c)
 const side=front([121.14,11.7],[117.57,11.41])
 window(side,1.88,23.15,1.37,1.44)
 const terrace=front([123.84,29.15],[121.14,11.7])
 terrace.eave(29.04,true)
 for(let u of [10.21,13.16,15.92]){
  window(terrace,u,27.32,1.15,1.35,false,.61)
  if(u>12)door(terrace,u,terrace.floor(u)+.14,white)
 }

 // Zócalo de mampostería, con remate continuo de barro cocido.
 const stone=[0xc0a37b,0xb49978,0xcab08a,0xd0b48d,0xc2aa8d,0xb3997d]
 const at=(s,v,f)=>{
  const [x,z]=stepPoint(s,-2.8+.024*s+f)
  return [x,v,z]
 }
 function quad(a,b,c,d,col){tri(a,b,d,col);tri(b,c,d,col)}
 // Losas irregulares con las juntas en un plano separado del mortero.
 function joint(i,j){
  const s=1.15+(turn-1.15)*(i+(i===0||i===31?0:.18*sin(i*31+j*49)))/31
  return [s,grade(s)+j*.237-.14+(j===7?0:.046*cos(i*67+j*11))]
 }
 for(let i=0;i<31;i++){
  const [s,y]=joint(i,7),[S,Y]=joint(i+1,7)
  quad(at(s,y-2.2,.12),at(S,Y-2.2,.12),at(S,Y,.12),at(s,y,.12),0xa48e74)
  for(let j=0;j<7;j++){
   const pts=[joint(i,j),joint(i+1,j),joint(i+1,j+1),joint(i,j+1)]
   const mesh=pts.map(([u,v],k)=>at(u+.006*([0,3].includes(k)?1:-1),v+(k<2?.006:-.006),.139))
   quad(...mesh,stone[(7*i+j*13+i*j)%6])
  }
  const [x,z]=stepPoint((s+S)/2,-2.8+.012*(s+S))
  frame(x,z,-angle,(y+Y)/2)(0,0,.03,hypot(S-s,Y-y),.05,.31,0x995435,atan2(Y-y,S-s))
 }
 for(let i=1;i<40;i+=3){
  const {front,y}=rows[i],d=(i%2?1:-1)*(halfWidth(front)-.23-.13*sin(i))
  for(let j=-1;j<2;j++){
   const [x,z]=stepPoint(front-.033,d+.048*j)
   piece(ball,x,y-.131,z,.056,.042+.024*cos(i+j),.034,j?0x677234:0x53632c)
  }
 }
 for(const [x,z] of [[106.5,10.08],[107.73,3.34],[107.51,4.11]]){
  const cap=groundFrame(x,z,1.39,.17)
  cap(0,.082,0,.49,.032,.33,0x684d40)
  cap(0,.101,0,.435,.009,.29,0x885f49)
 }
 const pit=groundFrame(105.84,7.81,1.39,.24)
 for(let j=0;j<15;j++){
  const d=(j-7)*.038
  pit(d,.07,0,.039,.037,2*Math.sqrt(.29**2-d*d),0x684f42)
 }
 // Farola de la calle superior junto al extremo de la barandilla.
 const [x,z]=stepPoint(turn+6.08,halfWidth(turn+6.08)+.15),y=height(x,z)
 cyl(x,y+1.95,z,.084,3.98,iron)
 cyl(x,y+.27,z,.178,.59,iron)
 const post=frame(x,z,1.39,y)
 post(0,4.07,0,.32,.49,.32,lit(0xffe6aa,'lantern'))
 for(const j of [-1,1])post(0,4.07+j*.262,0,.44,.066,.44,iron)
 post(0,4.42,0,.27,.12,.27,iron)
}
