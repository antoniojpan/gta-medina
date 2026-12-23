// Interior visitable de la Iglesia de la Victoria: planta jesuítica de tres
// naves, tribunas, bóveda de cañón y cúpula sobre el crucero.
import * as T from 'three'
import {point,local,axis,floor,inside,door,sanctuary,platform,cross,pierU,pierSize,pierRows,bays,pews,sideAltarD,sideAltars,chapels,pulpit,font,benditera,retablo,choir} from './plantaVictoria.js'
import {batch,patina,turning} from './tallerVictoria.js'
const {PI,sin,cos,sqrt,min,max,hypot,atan2}=Math
const sides=[-1,1]
const chalk=0xf6f1e6,sand=0xc9b79c,stone=0xb5a286,lightStone=0xdfd4bf,darkStone=0x8d7c67
const oak=0x805036,cedar=0x57301f,darkWood=0x3c2218,gold=0xe6b85c,goldDeep=0xa46f2a,iron=0x2c2927
const spr=6.8,arcSpring=3.05,tribY=4.77

function floorTexture(paintTex){
 return paintTex(512,c=>{
  let seed=411,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#bfb19c';c.fillRect(0,0,512,512)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const x=i*128,y=j*128,dark=(i+j)%2===0
   c.fillStyle=dark?['#8a7462','#826b5b','#927c68'][Math.floor(rand()*3)]:['#e8dcc5','#efe4cf','#dfd1b8'][Math.floor(rand()*3)]
   c.fillRect(x+2,y+2,124,124)
   c.strokeStyle='#6d5b4b55';c.lineWidth=2;c.strokeRect(x+2,y+2,124,124)
   for(let k=0;k<14;k++){
    c.strokeStyle=dark?'#d6c3aa22':'#8b745a22';c.lineWidth=.8
    const px=x+rand()*124,py=y+rand()*124
    c.beginPath();c.moveTo(px,py);c.lineTo(px+rand()*20-10,py+rand()*12-6);c.stroke()
   }
  }
 },1)
}
function slabTexture(paintTex){
 return paintTex(512,c=>{
  let seed=88,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#b9a98e';c.fillRect(0,0,512,512)
  for(let j=0;j<5;j++){
   const y=j*102.4,cols=2+(j%2)
   for(let i=-1;i<=cols;i++){
    const x=i*512/cols+(j%2)*256/cols,w=512/(cols+1)
    c.fillStyle=['#eee3cf','#f3e9d7','#e5d8c1'][Math.floor(rand()*3)]
    c.fillRect(x+2,y+2,512/(cols+1)-4,98)
    for(let k=0;k<4;k++){
     c.strokeStyle='#9f8b7066';c.lineWidth=.8
     const px=x+rand()*80,py=y+rand()*80
     c.beginPath();c.moveTo(px,py);c.lineTo(px+rand()*18-9,py+rand()*10-5);c.stroke()
    }
   }
  }
 },1)
}

// Muro con arco de medio punto sobre una línea de pilares. Los plementos se
// aproximan por franjas verticales para no necesitar geometría recortada.
function archWall(b,o){
 const {along,fixed,center,spring,half,top,thick,color,trim=lightStone}=o
 const N=o.parts??22,step=2*half/N
 for(let j=0;j<N;j++){
  const x=-half+(j+.5)*step
  const y=spring+sqrt(max(0,half*half-x*x))
  if(top-y>.012){
   if(along==='d')b.frame(fixed,0,0)(0,(top+y)/2,center+x,thick,top-y,step+.014,color)
   else b.frame(0,0,fixed)(center+x,(top+y)/2,0,step+.014,top-y,thick,color)
  }
 }
 for(const s of [-1,1]){
  for(let j=0;j<N;j++){
   const a=PI*j/N,c=PI*(j+1)/N
   const p1=center+half*cos(a),h1=spring+half*sin(a)
   const p2=center+half*cos(c),h2=spring+half*sin(c)
   const off=(thick/2+.035)*s
   if(along==='d')b.rod([fixed+off,h1,pointD(p1)],[fixed+off,h2,pointD(p2)],.052,trim)
   else b.rod([pointU(p1),h1,fixed+off],[pointU(p2),h2,fixed+off],.052,trim)
  }
 }
}
const pointD=p=>p,pointU=p=>p

function floors(scene,paintTex){
 const bf=batch(scene,'Victoria · piso',floorTexture(paintTex),1,false)
 const bsf=batch(scene,'Victoria · presbiterio',slabTexture(paintTex),1,false)
 const sq=(b,u0,d0,u1,d1,y,scale=1.6,val=1)=>{
  const pts=[[u0,y,d0],[u1,y,d0],[u1,y,d1],[u0,y,d1]]
  b.quad(pts,0xffffff,[val,val,val*.98,val*.98],
   pts.flatMap(([u,,d])=>[(u+d)/scale,(u-d)/scale]))
 }
 sq(bf,inside.u0,cross.d0,inside.u1,inside.d1,0,1.55)
 sq(bf,-pierU,inside.d0,pierU,cross.d0,0,1.55,.98)
 sq(bf,-door.half,inside.d1,door.half,door.dOuter,0,1.7,.93)
 sq(bsf,-pierU,inside.d0,pierU,sanctuary.dEdge-sanctuary.steps*sanctuary.tread,platform,.9)
 return [bf.finish(),bsf.finish()]
}

function outerWalls(b){
 const f=b.frame()
 for(const s of sides){
  f(s*7.76,(spr+0)/2,(-24+inside.d1)/2,.15,spr,(inside.d1+24),chalk)
  f(s*7.68,.58,(-24+inside.d1)/2,.16,1.16,(inside.d1+24),sand)
  f(s*7.68,4.68,(-24+inside.d1)/2,.22,.2,(inside.d1+24),lightStone)
  f(s*7.68,6.58,(-24+inside.d1)/2,.3,.24,(inside.d1+24),lightStone)
  f(s*7.7,spr*.5,(-24+inside.d1)/2,.22,.18,(inside.d1+24),sand)
  // Muro de fondo de las capillas del crucero.
  f(s*(pierU+inside.u1)/2,3.35,-24.02,(inside.u1-pierU),6.7,.24,chalk)
  f(s*(pierU+inside.u1)/2,.55,-23.86,(inside.u1-pierU),1.1,.16,sand)
 }
 // Muro testero del presbiterio y laterales.
 f(0,3.85,inside.d0-.17,pierU*2,7.7,.34,chalk)
 f(0,7.65,-25.36,pierU*2,.2,2.72,chalk)
 f(0,platform+.5,inside.d0+.14,pierU*2,1.0,.12,sand)
 for(const s of sides)f(s*(pierU+.02),3.85,-25.36,.26,7.7,2.72,chalk)
 // Muro de pies con hueco de portada.
 for(const s of sides){
  f(s*(pierU+inside.u1)/2,spr/2,inside.d1-.06,(inside.u1-pierU),spr,.2,chalk)
  f(s*(pierU+inside.u1)/2,.58,inside.d1+.06,(inside.u1-pierU),1.16,.12,sand)
  f(s*door.half,door.top/2+.6,inside.d1+.12,.16,door.top+1.2,1.4,chalk)
 }
 f(0,(door.top+spr)/2,inside.d1-.08,door.half*2,spr-door.top,.24,chalk)
 // Revele del túnel de entrada.
 for(const s of sides){
  f(s*(door.half+.06),door.top/2,-.05,.2,door.top,.8,sand)
  f(s*(door.half+.16),.3,-.02,.14,.9,.9,darkStone)
 }
 f(0,door.top+.04,-.05,door.half*2+.5,.16,.82,lightStone)
 f(0,.02,.42,door.half*2+.3,.12,.24,lightStone)
}

function piersAndArches(b){
 const cap=turning([[.56,0],[.64,.08],[.62,.2],[.72,.3],[0,.34]],8)
 for(const s of sides){
  for(const d of pierRows){
   const f=b.frame()
   f(s*pierU,.18,d,1.12,.36,1.12,darkStone)
   f(s*pierU,1.63,d,.88,2.65,.88,sand)
   f(s*pierU,1.63,d,.94,2.2,.94,chalk)
   f(s*pierU,2.88,d,1.06,.22,1.06,lightStone)
   f(s*pierU,(tribY+spr)/2,d,.8,spr-tribY,.8,chalk)
   f(s*(pierU-.43),(tribY+spr)/2,d,.12,spr-tribY,.48,lightStone)
   f(s*(pierU+.43),(tribY+spr)/2,d,.12,spr-tribY,.48,lightStone)
   f(s*pierU,spr-.14,d,1.02,.28,1.02,lightStone)
   f.shape(cap,s*pierU,3.02,d,1,1,1,lightStone)
   f.shape(cap,s*pierU,spr-.02,d,1.15,1.1,1.15,lightStone)
  }
  for(const [a,c] of bays){
   const center=(a+c)/2,half=(c-a-pierSize)/2
   archWall(b,{along:'d',fixed:s*pierU,center,spring:arcSpring,half,top:tribY,thick:.38,color:chalk,parts:18})
  }
  // Arco grande del crucero hacia las capillas laterales.
  archWall(b,{along:'d',fixed:s*pierU,center:(cross.d0+cross.d1)/2,spring:3.3,
   half:(cross.d1-cross.d0-pierSize)/2,top:7.15,thick:.4,color:chalk,parts:28})
 }
 // Arcos frontales y traseros del crucero.
 for(const d of [cross.d1,cross.d0])
  archWall(b,{along:'u',fixed:d,center:0,spring:3.35,half:(pierU*2-pierSize)/2,top:7.15,thick:.4,color:chalk,parts:28})
 // Cornisa continua a la altura de arranque de la bóveda.
 const f=b.frame()
 for(const s of sides){
  f(s*(pierU-.35),spr-.18,(-16.4+inside.d1)/2,.3,.22,inside.d1+16.4,lightStone)
  f(s*(pierU-.35),tribY-.18,(-16.4+inside.d1)/2,.34,.2,inside.d1+16.4,lightStone)
 }
 f(0,spr-.18,-20.2,pierU*2,.22,.4,lightStone)
}

function tribunas(b){
 const bal=turning([[0,0],[.075,0],[.06,.06],[.045,.18],[.1,.32],[.115,.48],[.06,.56],[.085,.66],[0,.72]],8)
 const f=b.frame()
 for(const s of sides){
  // Forjado de la tribuna sobre cada nave lateral.
  f(s*6.02,tribY-.11,(-16.4+inside.d1)/2,3.48,.22,inside.d1+16.4,lightStone)
  f(s*6.02,tribY-.24,(-16.4+inside.d1)/2,3.3,.09,inside.d1+16.3,chalk)
  f(s*6.0,spr-.09,(-16.4+inside.d1)/2,3.55,.18,inside.d1+16.4,chalk)
  f(s*6.0,6.98,(-24+(-16.4))/2,3.55,.18,7.6,chalk)
  // Galería practicada en el muro exterior.
  for(const d of sideAltarD){
   const win=b.frame(s*7.67,5.62,d,s>0?-PI/2:PI/2)
   win(0,0,0,1.24,1.55,.08,sand)
   win(0,0,.05,.98,1.28,.06,0xfff2d2)
   for(const k of [-.24,0,.24])win(k,0,.085,.045,1.28,.04,darkWood)
  }
  // Barandilla de la tribuna mirando a la nave central.
  for(const [a,c] of bays){
   const d0=a-.4,d1=c+.4,len=d1-d0,dm=(a+c)/2
   f(s*4.08,tribY+.13,dm,.19,.14,len,lightStone)
   f(s*4.08,tribY+1.0,dm,.23,.12,len,lightStone)
   const n=max(2,Math.round(len/.33))
   for(let k=0;k<n;k++){
    const d=d0+(k+.5)*len/n
    f.shape(bal,s*4.08,tribY+.2,d,.52,.8,.52,lightStone)
   }
  }
 }
}

function choirLoft(b){
 const f=b.frame()
 f(choir.u,choir.y-.11,choir.d,choir.widthU,.22,choir.widthD,lightStone)
 f(choir.u,choir.y-.28,choir.d-.0,choir.widthU-.4,.09,choir.widthD-.2,chalk)
 f(0,choir.y-.62,choir.d+choir.widthD/2-.05,choir.widthU,.72,.24,oak)
 f(0,choir.y-.27,choir.d+choir.widthD/2-.02,choir.widthU+.14,.15,.34,darkStone)
 // Sillería y atril del coro alto.
 for(let j=0;j<2;j++){
  const d=choir.d+choir.widthD/2-.62-j*.7
  f(0,choir.y+.48,d,5.9,.95,.18,darkWood)
  f(0,choir.y+.92,d,6.0,.13,.34,oak)
  for(const s of sides){
   f(s*2.65,choir.y+.5,d,.16,.98,.72,oak)
   for(let k=0;k<7;k++)f(s*(1.3+k*.35),choir.y+.93,d-.02,.05,.8,.26,cedar)
  }
 }
 f(0,choir.y+.6,choir.d+choir.widthD/2-.25,.68,.16,.48,oak)
 f(0,choir.y+.3,choir.d+choir.widthD/2-.25,.16,.6,.16,cedar)
 const bal=turning([[0,0],[.075,0],[.06,.06],[.045,.18],[.1,.32],[.115,.48],[.06,.56],[.085,.66],[0,.72]],8)
 f(0,choir.y+.13,choir.d+choir.widthD/2,.2,.14,choir.widthU,lightStone)
 f(0,choir.y+.98,choir.d+choir.widthD/2,.22,.12,choir.widthU,lightStone)
 for(let k=0;k<20;k++)f.shape(bal,-3.55+k*7.1/19,choir.y+.2,choir.d+choir.widthD/2,.52,.74,.52,lightStone)
}

function naveVault(b){
 const half=3.72,rise=1.85,N=12,steps=16
 const pt=(t,d)=>[half*cos(t),spr+rise*sin(t),d]
 for(let j=0;j<steps;j++){
  const d0=inside.d1+(cross.d1-inside.d1)*j/steps,d1=inside.d1+(cross.d1-inside.d1)*(j+1)/steps
  for(let k=0;k<N;k++){
   const t0=PI*k/N,t1=PI*(k+1)/N
   const shade=.82+.16*sin((t0+t1)/2)
   b.quad([pt(t0,d0),pt(t1,d0),pt(t1,d1),pt(t0,d1)],0xf1eadb,[shade*.92,shade*.92,shade,shade])
  }
 }
 for(const d of [-2.2,-5.8,-9.4,-13.0,-16.4]){
  for(let k=0;k<N;k++){
   const t0=PI*k/N,t1=PI*(k+1)/N
   b.rod(pt(t0,d-.05),pt(t1,d-.05),.15,lightStone)
  }
 }
 for(const d of [-0.3,-5.8,-9.4,-13.0])for(const t of [.35,PI-.35]){
  const [u,y]=pt(t,d)
  b.shape(turning([[0,0],[.26,0],[.34,.12],[.28,.28],[.12,.4],[0,.46]],10),u,y-.22,d,1,1,1,lightStone)
 }
}

function crossingDome(b){
 const cd=-20.2,R=3.25,sprD=7.15,rise=2.75,N=24,M=8
 const pt=(t,p)=>[R*cos(t)*cos(p),sprD+rise*sin(t),cd+R*cos(t)*sin(p)]
 for(let j=0;j<M;j++){
  const t0=(PI/2)*j/M,t1=(PI/2)*(j+1)/M
  for(let k=0;k<N;k++){
   const p0=2*PI*k/N,p1=2*PI*(k+1)/N
   const val=.86+.12*sin((t0+t1)/2)+((k%3===0)?.04:0)
   b.quad([pt(t0,p0),pt(t0,p1),pt(t1,p1),pt(t1,p0)],0xf3ead8,[val*.9,val*.9,val,val])
  }
 }
 for(let k=0;k<8;k++){
  const p=k*PI/4
  for(let j=0;j<M;j++){
   const t0=(PI/2)*j/M,t1=(PI/2)*(j+1)/M
   b.rod(pt(t0,p),pt(t1,p),.07,k%2?gold:lightStone)
  }
 }
 // Anillo, pechinas y linterna.
 const ringPts=[]
 for(let k=0;k<N;k++)ringPts.push(pt(0,2*PI*k/N))
 for(let k=0;k<N;k++){
  const A=ringPts[k],B=ringPts[(k+1)%N]
  b.rod(A,B,.11,gold)
 }
 b.shape(new T.CylinderGeometry(.34,.42,.32,16),0,sprD+rise-.02,cd,1,1,1,gold)
 b.shape(new T.SphereGeometry(1,12,8),0,sprD+rise+.18,cd,.3,.15,.3,0xfff4d8)
 const hu=3.675,hd=3.325
 for(const su of [-1,1])for(const sd of [-1,1]){
  const corner=[su*hu,sprD-.95,cd+sd*hd]
  const base=atan2(sd,su)
  const pts=[]
  for(let j=0;j<=6;j++){
   const a=base-.58+j*1.16/6
   pts.push([R*cos(a),sprD,cd+R*sin(a)])
  }
  for(let j=0;j<pts.length-1;j++){
   const mid=[(corner[0]+pts[j][0]+pts[j+1][0])/3,(corner[1]+pts[j][1]+pts[j+1][1])/3+.42,(corner[2]+pts[j][2]+pts[j+1][2])/3]
   b.quad([corner,mid,pts[j+1],pts[j]],0xeee3ce,[.78,.86,.92,.9])
  }
 }
 // Tambor bajo la cúpula y ventanas altas.
 for(const s of sides){
  for(const d of [-18.2,-22.2]){
   const side=s*3.6
   b.shape(new T.CylinderGeometry(.5,.5,1,12),side,5.5,d,.32,.68,.06,0xfff2cc,s>0?-PI/2:PI/2)
  }
 }
}

function sanctuarySteps(b){
 for(let k=1;k<=sanctuary.steps;k++){
  const d0=sanctuary.dEdge-(k-1)*sanctuary.tread,d1=sanctuary.dEdge-k*sanctuary.tread
  b.frame()(0,sanctuary.rise*k/2,(d0+d1)/2,pierU*2-.5,sanctuary.rise*k,sanctuary.tread,lightStone)
  b.frame()(0,sanctuary.rise*k-.025,(d0+d1)/2,pierU*2-.58,.05,sanctuary.tread+.02,0xf4ecdc)
 }
 // Cancel de madera entre el crucero y la capilla mayor.
 const f=b.frame()
 for(const s of sides){
  f(s*1.74,sanctuary.rise*1.55,sanctuary.dEdge-.04,3.2,.09,.14,oak)
  f(s*1.74,sanctuary.rise*.98,sanctuary.dEdge-.04,3.18,.07,.1,oak)
  for(let k=0;k<7;k++)f(s*(.22+k*.5),sanctuary.rise*.95,sanctuary.dEdge-.04,.06,1.36,.06,cedar)
 }
}

function figure(f,u,y,d,h,robe,mantle,skin,goldTrim){
 f.orb(u,y+h*.63,d,h*.2,h*.11,h*.2,skin)
 f.shape(turning([[0,0],[h*.23,0],[h*.24,h*.18],[h*.16,h*.48],[h*.11,h*.7],[.03,h*.76],[0,h*.76]],12),u,y,d,1,1,1,robe)
 if(mantle) f.shape(turning([[0,h*.2],[h*.22,h*.22],[h*.16,h*.55],[.04,h*.72],[0,h*.72]],12),u,y,d*.99,1,1,1,mantle)
 if(goldTrim){
  f.shape(new T.CylinderGeometry(h*.13,h*.14,.05,12),u,y+h*.77,d,1,1,1,gold)
  f.shape(new T.CylinderGeometry(h*.17,h*.17,.04,12),u,y+h*.46,d,1,1,1,gold)
 }
}

function retabloMayor(scene,grit){
 const b=batch(scene,'Victoria · retablo mayor',grit,1.12,true)
 const f=b.frame(),base=platform+.05
 const back=-26.58,front=-25.85
 f(0,base+.45,-26.18,7.2,.9,1.0,sand)
 f(0,base+.98,-26.12,7.5,.2,1.28,goldDeep)
 f(0,base+1.25,-26.16,7.0,.26,1.1,gold)
 const cols=[-3.15,-2.05,-1.0,1.0,2.05,3.15]
 for(const u of cols){
  f(u,base+3.35,-26.02,.38,4.35,.46,sand)
  f(u,base+3.35,-25.82,.24,4.15,.18,gold)
  f(u,base+1.3,-25.95,.56,.27,.6,gold)
  f(u,base+5.42,-25.95,.64,.28,.65,goldDeep)
  f(u,base+1.7,-25.92,.24,.09,.24,lightStone)
  f(u,base+4.95,-25.92,.24,.09,.24,lightStone)
 }
 for(const [y,w,d,c] of [[base+5.62,6.9,.7,gold],[base+5.95,6.55,.88,goldDeep],[base+6.28,6.1,.72,gold],[base+6.62,4.9,.58,goldDeep],[base+6.85,3.5,.45,gold]]){
  f(0,y,-26.04,w,.2,d,c)
 }
 // Hornacina central de la Virgen de la Victoria.
 f(0,base+3.35,-26.38,2.05,3.85,.22,0x3a2b20)
 f(0,base+5.22,-26.37,2.2,.28,.28,gold)
 for(const s of sides)f(s*.98,base+3.35,-26.34,.18,3.9,.28,gold)
 f(0,base+1.42,-26.19,2.25,.28,.72,gold)
 figure(f,0,base+1.57,-26.12,2.35,0x234a7a,0xf4eddc,0xe0b18a,true)
 f(0,base+3.82,-26.12,.3,.18,.08,gold)
 // Hornacinas laterales: San José con el Niño, San Antonio y San Fernando.
 const niches=[[-2.58,0xe9e3d2,0x7c4e33,'jose'],[2.58,0x6d452c,0xcaa24b,'fernando'],[-1.53,0x7b4c2d,0xd9b28c,'antonio'],[1.53,0x433b66,0xb84734,'antonio']]
 for(const [u,robe,mantle,kind] of niches){
  f(u,base+3.05,-26.42,1.1,2.85,.18,0x34261d)
  f(u,base+4.56,-26.41,1.25,.18,.24,gold)
  for(const s of sides)f(u+s*.59,base+3.05,-26.38,.12,2.9,.26,gold)
  f(u,base+1.42,-26.2,1.15,.2,.56,gold)
  if(kind==='jose'){
   figure(f,u,base+1.5,-26.16,1.85,robe,mantle,0xd5a783,false)
   f(u+.28,base+2.26,-26.16,.22,.38,.18,0xd9b17b)
   figure(f,u+.28,base+2.24,-26.1,.62,0xf2debc,null,0xe0b18a,false)
   f(u,base+1.72,-25.98,1.5,.07,.08,oak)
  }else if(kind==='fernando'){
   figure(f,u,base+1.5,-26.16,1.9,robe,mantle,0xd5a783,true)
   f(u,base+2.1,-25.96,.38,.5,.32,0xa92722)
   f(u,base+1.72,-25.98,1.05,.06,.08,lightStone)
  }else{
   figure(f,u,base+1.55,-26.16,1.75,robe,mantle,0xd5a783,false)
   f(u+.34,base+1.85,-25.98,.22,.32,.22,0xd7b07a)
  }
 }
 // Sagrario y ara de altar.
 f(0,base+1.55,-25.85,1.25,.95,.45,gold)
 f(0,base+2.08,-25.62,.36,.36,.08,0xfff1c2)
 f(0,base+1.02,-25.48,2.65,.18,1.05,lightStone)
 f(0,base+.42,-25.48,2.15,.78,.72,sand)
 for(const s of sides)f(s*1.14,base+.42,-25.48,.18,.86,.82,gold)
 f(0,base+1.19,-25.02,.36,.08,.24,gold)
 return b.finish()
}

function buildAltars(scene,grit){
 const b=batch(scene,'Victoria · capillas y altares',grit,1.0,true)
 const f=b.frame()
 function altar(side,d,width,special){
  const u=side*7.68,s=side,fx=u-s*.62
  // Retablo apoyado en el muro exterior y vuelto hacia la nave.
  f(u-s*.22,2.25,d,.68,4.5,width+.5,sand)
  f(u-s*.5,.55,d,.24,.95,width+.1,lightStone)
  f(u-s*.58,1.05,d,1.2,.16,width+.12,lightStone)
  f(u-s*.34,4.35,d,.62,.26,width+.65,gold)
  f(u-s*.34,4.67,d,.52,.24,width+.25,goldDeep)
  f(u-s*.25,3.14,d,.2,2.2,width-.55,0x2e231c)
  for(const sg of [-1,1]){
   const dd=d+sg*(width*.5-.23)
   f(u-s*.55,2.66,dd,.38,3.25,.38,sand)
   f(u-s*.78,2.66,dd,.18,3.0,.18,gold)
   f(u-s*.55,1.35,dd,.5,.22,.5,gold)
   f(u-s*.55,4.18,dd,.5,.2,.5,goldDeep)
  }
  f(u-s*.35,1.28,d,1.05,.13,width+.25,lightStone)
  f(u-s*.35,.52,d,1.1,.8,width-.3,sand)
  f(u-s*.75,1.05,d,.12,.95,width-.35,gold)
  if(special==='dolores'){
   // Capilla del Evangelio: Cristo de la Sangre y Virgen de los Dolores.
   const cd=d-.62
   f(fx,2.95,cd,.14,2.05,.14,darkWood)
   f(fx,3.05,cd,.14,.14,1.15,darkWood)
   figure(f,fx-s*.1,2.24,cd+.12,1.34,0xe2c6a4,0xf3eee2,0xd7a982,false)
   f(fx-s*.1,2.52,cd+.18,.52,.25,.1,0xf2ead7)
   f(fx-s*.1,1.98,cd+.13,.52,.12,.12,0x8e2620)
   const vd=d+.86
   figure(f,fx-s*.08,1.36,vd,1.86,0x283652,0x1d2740,0xdfb391,true)
   f(fx-s*.08,2.62,vd-.05,.18,.9,.18,0xd8c9a6)
   f(fx-s*.08,2.28,vd,.88,.05,.05,gold)
   // Resplandor de la Virgen de la Victoria en el testero lateral.
   f(u-s*.1,4.95,d,.2,.42,width-.2,gold)
   f(u-s*.16,4.95,d,.14,.28,.62,0xfff0c4)
  }else if(special==='columna'){
   figure(f,fx,1.45,d,2.05,0x7d4329,0xd8c9a4,0xd6a883,false)
   f(fx,1.75,d+.1,.42,.85,.42,0xd9cfbc)
   f(fx,2.38,d+.1,.28,.28,.26,0xd6a883)
  }else{
   figure(f,fx,1.4,d,1.95,special||0x5f4a6d,0xd7b45e,0xd6a883,true)
  }
  if(side<0)f(side*7.25,0,d,1.55,.35,.42,0xcac1ae)
 }
 for(const [i,d] of sideAltarD.entries()){
  altar(-1,d,2.1,[0x6b4d6e,0x345b6b,0x7b5136,0x7c4c2d][i%4])
  altar(1,d,2.1,[0x4d5c7e,0x8a4839,0x4f6d56,0x775a3b][i%4])
 }
 // Capillas del crucero.
 for(const ch of chapels){
  altar(ch.side,ch.d,2.3,ch.side<0?'dolores':'columna')
 }
 // Púlpito de mármoles y jaspe adosado al pilar del crucero.
 const p=pulpit,fp=b.frame()
 const drum=turning([[0,.18],[.46,.18],[.42,.32],[.3,.46],[.28,.88],[.44,1.02],[.72,1.2],[.74,1.36],[0,1.36]],12)
 f.shape(drum,p.u,1.55,p.d,1,1,1,0xe7e0cf)
 for(let k=0;k<8;k++){
  const a=k*PI/4+PI/8,x=cos(a)*.67,z=sin(a)*.67
  f.shape(new T.BoxGeometry(),p.u+x,2.15,p.d+z,.24,.74,.1,k%2?0x4c7367:0x8b4032,a)
 }
 fp(p.u,2.96,p.d,.92,.12,.92,gold)
 fp(p.u,3.04,p.d,.6,.08,.6,oak)
 for(let k=0;k<10;k++){const a=k*PI/5,rr=.45;fp(p.u+cos(a)*rr,3.5,p.d+sin(a)*rr,.07,1.0,.07,iron)}
 fp(p.u,4.04,p.d,1.08,.12,1.08,oak)
 f.shape(turning([[0,0],[.6,.08],[.72,.3],[.6,.58],[0,.7]],10),p.u,4.16,p.d,1,1,1,cedar)
 f.orb(p.u,2.66,p.d,.09,.11,.09,gold)
 for(let k=0;k<6;k++){
  const h=.19*(k+1)
  fp(p.u-.85,(h/2),p.d-.72,.85,h,.42,0x5d5146)
 }
 // Pilas de agua bendita y bautismal junto al acceso.
 const fuente=turning([[0,0],[.52,0],[.54,.12],[.31,.2],[.2,.48],[.25,.7],[.48,.8],[.47,.95],[0,.95]],12)
 f.shape(fuente,font.u,0,font.d,1,1,1,0xb7a78d)
 f.shape(new T.CylinderGeometry(.43,.43,.08,12),font.u,.86,font.d,1,1,1,0x8a7c68)
 f.shape(new T.CylinderGeometry(.35,.35,.03,12),font.u,.9,font.d,1,1,1,0x648a94)
 const bend=turning([[0,0],[.3,0],[.2,.1],[.09,.5],[.2,.65],[.34,.72],[.3,.86],[0,.86]],10)
 f.shape(bend,benditera.u,0,benditera.d,1,1,1,0xd8ceba)
 f.shape(new T.CylinderGeometry(.28,.28,.04,12),benditera.u,.72,benditera.d,1,1,1,0x6d8a90)
 return b.finish()
}

function lights(scene){
 const b=batch(scene,'Victoria · luces',null,1.25,false)
 const f=b.frame()
 const spots=[[0,6.1,-5.2,.34],[0,6.25,-10.6,.34],[0,6.15,-14.4,.3]]
 for(const [u,y,d,r] of spots){
  f.col(u,(y+spr)/2,d,.035,y-spr+.1,iron)
  f.shape(new T.CylinderGeometry(.5,.5,1,10),u,y,d,r,.12,r,goldDeep)
  f.shape(new T.SphereGeometry(1,10,7),u,y-.22,d,r*.72,r*.62,r*.72,0xfff0c5)
  for(let k=0;k<6;k++){
   const a=k*PI/3,rr=r*1.12
   f.shape(new T.CylinderGeometry(.5,.5,1,8),u+cos(a)*rr,y+.02,d+sin(a)*rr,.12,.15,.12,goldDeep)
   f.shape(new T.SphereGeometry(1,6,4),u+cos(a)*rr,y+.18,d+sin(a)*rr,.055,.11,.055,0xffe8a8)
  }
 }
 // Lámpara circular del crucero.
 const cd=-20.2,y=5.35,R=1.05
 f.col(0,(7.18+y)/2,cd,.045,7.18-y,iron)
 for(let k=0;k<16;k++){
  const a=k*PI/8,p=k*PI/8,bq=(k+1)*PI/8
  b.rod([cos(a)*R,y,cd+sin(a)*R],[cos(bq)*R,y,cd+sin(bq)*R],.07,gold)
  f.shape(new T.SphereGeometry(1,6,4),cos(a)*R,y+.13,cd+sin(a)*R,.06,.12,.06,0xffefc0)
 }
 f.shape(new T.CylinderGeometry(.5,.5,1,12),0,y+ .18,cd,.45,.12,.45,goldDeep)
 f.shape(new T.SphereGeometry(1,10,7),0,y+.34,cd,.22,.3,.22,0xfff1c6)
 return b.finish()
}

function doorLeaves(scene,paintTex,grit){
 const width=door.half*2-.08,height=door.height
 const beta=[0x2d4034,0x364b3c,0x293a30,0x314538]
 function leaf(name,hingeU,dir){
  const b=batch(scene,name,grit,1.0,true),f=b.frame()
  const w=width
  const cx=dir*w/2
  const planks=6,pw=w/planks
  for(let i=0;i<planks;i++){
   const x=dir*((i+.5)*pw)
   f(x,.06+height/2,0,pw-.018,height-.12,.09,beta[i%beta.length])
  }
  const studs=[.36,.82,1.3,1.78,2.26,2.74,3.22,3.7]
  for(const y of studs){
   f(cx,y,.062,w+.01,.085,.05,darkWood)
   for(let i=0;i<planks;i++)f(dir*((i+.5)*pw),y+.01,.085,.058,.058,.025,goldDeep)
  }
  for(const x of [dir*.09,dir*(w-.09)])f(x,.06+height/2,.07,.13,height-.08,.08,darkWood)
  for(const y of [.22,height-.12])f(cx,y,.07,w+.02,.16,.075,darkWood)
  f(dir*(w-.26),1.28,.105,.1,.28,.06,iron)
  f(dir*(w-.26),1.12,.13,.04,.26,.045,goldDeep)
  f(dir*(w-.26),1.04,.13,.17,.04,.045,goldDeep)
  const m=b.finish(false)
  const pivot=new T.Group()
  const [hx,hz]=point(hingeU,-.12)
  pivot.position.set(hx,floor,hz);pivot.rotation.y=axis;scene.add(pivot)
  scene.remove(m);pivot.add(m)
  m.name=name
  return {pivot,m,axis}
 }
 return [leaf('Victoria · hoja izquierda',-door.half,1),leaf('Victoria · hoja derecha',door.half,-1)]
}

export function interiorVictoria(ctx){
 const {scene,paintTex}=ctx
 const grit=patina(paintTex)
 const [floorMesh,slabMesh]=floors(scene,paintTex)
 const b=batch(scene,'Victoria · interior',grit,.95,true)
 outerWalls(b);piersAndArches(b);tribunas(b);choirLoft(b);naveVault(b);crossingDome(b);sanctuarySteps(b)
 b.frame()(0,10.12,-13.45,16.2,.2,26.8,chalk)
 const main=b.finish()
 const ret=retabloMayor(scene,grit)
 const caps=buildAltars(scene,grit)
 const lit=lights(scene)
 const [left,right]=doorLeaves(scene,paintTex,grit)
 const tint=[main,ret,caps,floorMesh,slabMesh]
 const all=[main,ret,caps,floorMesh,slabMesh,lit,left.m,right.m]
 const update=(x,z,night)=>{
  const [u,d]=local(x,z)
  const dist=hypot(u,d-door.dOuter)
  const p=min(1,max(0,(8.2-dist)/4.2)),s=p*p*(3-2*p)
  left.pivot.rotation.y=axis+1.52*s
  right.pivot.rotation.y=axis-1.52*s
  const inHall=u>inside.u0&&u<inside.u1&&d<inside.d1&&d>inside.d0
  const visible=inHall||dist<30
  for(const q of [left.pivot,right.pivot])q.visible=visible
  for(const m of all)m.visible=visible
  if(visible){
   for(const m of tint)m.material.color.setRGB(1-.42*night,1-.56*night,1-.67*night)
   lit.material.color.setRGB(1-.16*night,1-.2*night,1-.24*night)
  }
  return inHall&&p===0
 }
 return {update,meshes:all}
}
