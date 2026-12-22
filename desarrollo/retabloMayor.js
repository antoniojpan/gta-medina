// Retablo mayor plateresco, presbiterio, altar, gradas y cancel.
import {point} from './plantaMayor.js'
import {turning,batch as batchFn} from './tallerMayor.js'
import {gold,goldDeep,goldPale,walnut,oak,cedar,darkWood,stone,stoneLight,iron,red,wine,cloth,linen,skin,silver,blue} from './obraMayor.js'
const {PI,cos,sin,abs,min,max,sqrt}=Math

const gown=turning([[0,0],[.22,0],[.19,.12],[.14,.5],[.11,.78],[.16,.86],[0,.92]],12)
const bust=turning([[0,0],[.28,0],[.24,.18],[.2,.45],[.12,.62],[0,.66]],10)

function statue(b,f,u,y,v,k,robe,mantle,kind=0){
 b.shape(gown,u,y,v,k,k,k,robe)
 for(const i of [-1,1]){
  f.orb(u+i*.17*k,y+.46*k,v+.02,.09*k,.34*k,.14*k,mantle,i*.12)
  f.rod([u+i*.2*k,y+.52*k,v+.1],[u+i*.07*k,y+.64*k,v+.17],.085*k,robe)
  f.orb(u+i*.065*k,y+.655*k,v+.18,.052*k,.036*k,.04*k,skin)
  b.rod([u+i*.15*k,y+.45*k,v+.15*k],[u+i*.1*k,y+.71*k,v+.15*k],.017*k,goldPale)
 }
 f.orb(u,y+.86*k,v+.03,.093*k,.115*k,.088*k,skin)
 f.orb(u,y+.95*k,v,.105*k,.06*k,.105*k,k%2?walnut:darkWood)
 f.orb(u,y+.765*k,v+.07,.075*k,.06*k,.05*k,darkWood)
 f.col(u,y+.5*k,v,.34*k,.035*k,gold)
 if(kind===1){
  f.shape(bust,u,y+1.0*k,v,1,1,1,goldPale)
  f.orb(u,y+.9*k,v+.08,.03*k,.05*k,.04*k,gold)
 }
}

export function retabloMayor(b,y0){
 const f=b.frame(),base=y0+.96,vb=-27.75,vf=-27.28
 const W=3.4,H=15
 // Caja y fondo.
 f(0,base+7.5,vb-.1,W*2+.15,15,.32,darkWood)
 f(0,base+.34,-27.42,W*2+.22,.68,.86,walnut)
 for(const [h,w,d,c] of [[.6,7.05,.2,walnut],[.7,7.14,.14,goldDeep],[.74,7.2,.07,goldPale]])
  f(0,base+h,-27.18,w,.16,d,c)
 // Calles y columnas.
 const lines=[-3.12,-2.0,-.86,.86,2.0,3.12],calles=[-2.56,-1.43,0,1.43,2.56],widths=[.78,.9,1.35,.9,.78]
 const cuts=[.7,1.95,4.25,6.55,8.85,11.15],tops=[1.95,4.25,6.55,8.85,11.15]
 // Predela: tres relieves enmarcados.
 for(const [j,u] of [-1.72,0,1.72].entries()){
  f(u,base+1.3,-27.32,1.42,1.0,.18,0x4b2418)
  f(u,base+1.3,-27.21,1.54,1.12,.1,goldDeep)
  f(u,base+1.3,-27.14,1.38,.96,.09,goldPale)
  f(u,base+1.3,-27.09,1.2,.78,.06,0x7a3b22)
  b.shape(gown,u,base+.98,-27.02,j===1?1.05:.72,j===1?1.05:.72,j===1?1.05:.72,j===1?blue:red)
  f.orb(u,base+1.6,-27.02,.075,.085,.06,skin)
 }
 // Cuatro pisos de hornacinas.
 for(let tier=0;tier<4;tier++){
  const yb=base+cuts[tier+1],yt=base+cuts[tier+2],yc=(yb+yt)/2
  for(const u of lines){
   f(u,yb+ (yt-yb)/2,-27.22,.3,.16,.34,goldDeep)
   b.shape(turning([[0,0],[.11,0],[.09,.08],[.08,.75],[.11,.83],[.13,.9],[0,.9]],10),u,yb+.13,-27.15,1,yt-yb-.26,1,gold)
   f(u,yt-.13,-27.22,.28,.14,.34,goldPale)
  }
  for(let j=0;j<5;j++){
   const u=calles[j],w=widths[j]
   const central=j===2&&tier===1
   const h=central?1.55:1.28
   f(u,yb+(yt-yb)/2,-27.3,w+.16,yt-yb-.28,.14,walnut)
   f(u,yb+.32,-27.22,w+.24,.13,.2,goldDeep)
   f(u,yb+1.16,-27.22,w*.92,.08,.14,goldPale)
   // Arco de la hornacina.
   const arW=w*.48,ay=central?1.35:1.1
   for(const s of [-1,1])f(u+s*(w*.5),yc-.1,-27.19,.09,1.18,.17,gold)
   for(let k=0;k<7;k++){
    const a=PI*k/7,d=PI*(k+1)/7
    const p0=[u+arW*cos(a),yb+1.05+ay*.45*sin(a),-27.17],p1=[u+arW*cos(d),yb+1.05+ay*.45*sin(d),-27.17]
    b.rod(p0,p1,.075,gold)
   }
   f.orb(u,yb+1.05+ay*.45+.02,-27.15,.09,.09,.07,goldPale)
   // Imagen de la hornacina.
   const robes=[red,blue,oak,goldDeep,wine,0x395e54]
   const k=central?1.55:1.02
   const statueY=yb+.22+(central?.08:0)
   statue(b,f,u,statueY,-27.09,k,central?red:robes[(tier*5+j)%6],central?blue:robes[(tier*5+j+2)%6],central?1:0)
   if(central){
    f.orb(u,statueY+1.53*k,-27.05,.09*k,.08*k,.08*k,goldPale)
    f.col(u,statueY+1.58*k,-27.05,.26*k,.06*k,gold)
    for(const s of [-1,1])f.orb(u+s*.28*k,statueY+1.3*k,-27.03,.14*k,.07*k,.06*k,goldPale,s*.4)
   }
   // Pequeños querubines entre calles.
   if(tier>0&&j<4){
    const uq=(calles[j]+calles[j+1])/2
    f.orb(uq,yt-.02,-27.05,.08,.08,.06,skin)
    for(const s of [-1,1])f.orb(uq+s*.11,yt+.03,-27.07,.09,.055,.04,goldPale,s*.5)
   }
  }
  // Cornisa del piso.
  for(const [h,w,d,c] of [[yt-base-.02,7.05,.22,goldDeep],[yt-base+.04,7.14,.1,goldPale]])
   f(0,base+h,-27.14,w,.16,d,c)
  for(const u of lines)f(u,yt-base+base-.18,-27.05,.26,.18,.3,gold)
 }
 // Ático: Calvario central, doseletes y pináculos.
 const ya=base+11.15
 f(0,ya+2.05,-27.45,6.3,3.6,.24,goldDeep)
 f(0,ya+2.0,-27.32,5.4,3.2,.12,gold)
 // Hornacina oscura central para el Calvario.
 f(0,ya+1.95,-27.24,1.55,2.55,.14,darkWood)
 for(let k=0;k<10;k++){
  const a=PI*k/10,d=PI*(k+1)/10
  b.rod([.78*cos(a),ya+3.05+ .25*sin(a),-27.18],[.78*cos(d),ya+3.05+.25*sin(d),-27.18],.11,goldPale)
 }
 for(const s of [-1,1])f(s*.82,ya+2.0,-27.16,.14,2.5,.2,goldPale)
 // Grandes cartelas laterales doradas.
 for(const s of [-1,1]){
  f(s*2.0,ya+2.0,-27.22,1.95,2.7,.16,gold)
  f(s*2.0,ya+2.0,-27.1,1.55,2.2,.1,goldPale)
  f.orb(s*2.0,ya+2.05,-27.03,.48,.78,.12,goldDeep)
  f.orb(s*2.0,ya+2.1,-26.97,.32,.52,.1,goldPale)
  f.orb(s*2.0,ya+2.1,-26.9,.2,.33,.08,red)
  for(let j=0;j<4;j++){
   const h=.75+j*.83
   f(s*2.0,ya+h,-26.99,.5,.09,.12,goldDeep)
  }
  f.orb(s*3.02,ya+3.28,-27.1,.2,.24,.12,goldPale)
  f.orb(s*1.25,ya+3.22,-27.05,.18,.2,.1,goldPale)
 }
 for(const u of lines){
  f(u,ya+1.85,-27.2,.28,3.4,.32,goldDeep)
  f(u,ya+.25,-27.16,.36,.28,.42,goldPale)
  f(u,ya+2.78,-27.14,.44,.22,.38,goldPale)
  f.orb(u,ya+3.16,-27.12,.14,.17,.1,goldPale)
 }
 // Pináculos piramidales.
 for(const [u,k,h] of [[-3.15,.75,2.7],[-2.0,.7,3.1],[-.95,.62,2.6],[.95,.62,2.6],[2.0,.7,3.1],[3.15,.75,2.7]]){
  b.shape(turning([[0,0],[.16*k,0],[.13*k,.22],[.08*k,.65],[0,1]],10),u,ya+3.05,-27.08,k,h,k,gold)
  f.orb(u,ya+3.05+h*k,-27.08,.1,.12,.1,goldPale)
 }
 // Calvario presidiendo el ático.
 f(0,ya+2.0,-27.02,.16,3.2,.16,darkWood)
 f(0,ya+2.2,-26.99,1.75,.15,.15,darkWood)
 f.orb(0,ya+2.22,-26.9,.22,.34,.14,skin)
 for(const s of [-1,1]){
  f.rod([0,ya+2.35,-26.88],[s*.72,ya+2.2,-26.88],.12,skin)
  f.rod([0,ya+1.86,-26.88],[s*.22,ya+1.35,-26.88],.13,skin)
  f.orb(s*.6,ya+2.12,-26.84,.06,.06,.05,skin)
 }
 f.orb(0,ya+2.66,-26.86,.14,.17,.13,skin)
 f.orb(0,ya+2.86,-26.88,.22,.08,.2,darkWood)
 f.orb(0,ya+1.98,-26.82,.28,.12,.1,cloth)
 // Doselete y remate.
 f(0,ya+3.72,-27.05,3.6,.26,.6,goldDeep)
 f(0,ya+3.86,-27.02,3.9,.12,.7,goldPale)
 f.orb(0,ya+4.0,-27.05,.18,.16,.14,goldPale)
 f(0,ya+4.25,-27.05,.14,.72,.14,iron)
 f(0,ya+4.2,-27.05,.72,.13,.13,iron)
 // Ornamentos y rosetones.
 for(const u of [-2.7,-1.35,1.35,2.7])for(const h of [1.1,4.0,7.55,10.1]){
  f.orb(u,base+h,-27.05,.11,.115,.055,goldPale)
  f.orb(u,base+h,-27.1,.16,.16,.04,goldDeep)
 }
 for(const s of [-1,1]){
  // Grandes cartelas laterales del ático.
  f(s*2.35,ya+1.25,-27.08,1.1,1.5,.24,goldDeep)
  f(s*2.35,ya+1.25,-26.98,1.35,1.85,.12,gold)
  f.orb(s*2.35,ya+1.25,-26.9,.38,.54,.1,goldPale)
  f.orb(s*2.35,ya+1.25,-26.82,.18,.25,.08,red)
 }
}

export function presbytery(b,lights,y0,block,point,axis){
 const f=b.frame(),base=y0+.96
 // Gradas de piedra clara.
 for(let k=1;k<=6;k++){
  const h=k*.16,vC=-12-(k-.5)*.34
  f(0,y0+h/2,vC,8.7,h,.345,k%2?0xe8dfcd:0xe2d8c4)
  f(0,y0+h-.025,vC+.168,8.7,.05,.055,0xf3ebdb)
 }
 // Altar mayor.
 const av=-23.45
 f(0,base+.5,av,2.75,1.0,.98,0xdfd3bd)
 f(0,base+1.035,av,2.9,.075,1.08,cloth)
 f(0,base+.68,av+.53,2.88,.66,.05,cloth)
 f(0,base+.95,av+.56,2.88,.075,.06,gold)
 f(0,base+.44,av+.56,2.88,.12,.06,0xe7dcc6)
 for(const u of [-1.18,-.78,-.35,.35,.78,1.18]){
  f.col(u,base+1.255,av-.1,.07,.36,goldDeep)
  f.col(u,base+1.36,av-.1,.14,.12,gold)
  f.col(u,base+1.58,av-.1,.05,.36,linen)
  const fl=lights.frame().orb(u,base+1.82,av-.1,.038,.08,.038,0xffd479)
 }
 f(0,base+1.36,av+.02,.34,.07,.26,gold)
 f.col(0,base+1.58,av+.02,.06,.45,goldDeep)
 f(0,base+1.83,av+.02,.28,.06,.06,gold)
 // Sillas y reclinatorios rojos.
 for(const s of [-1,1]){
  f(s*2.62,base+.26,av+.3,.56,.12,.56,red)
  f(s*2.62,base+.62,av+.55,.54,.68,.12,wine)
  for(const k of [-1,1])f(s*2.62+k*.25,base+.43,av+.3,.08,.84,.08,goldDeep)
  f(s*2.18,base+.14,av+.35,.6,.28,.42,walnut)
  f(s*2.18,base+.3,av+.35,.58,.08,.4,red)
 }
 // Cancel de hierro con remates dorados.
 function rail(v,fromU,toU){
  const L=toU-fromU,mid=(fromU+toU)/2
  for(const h of [.12,.96])f(mid,base+h,v,L,.07,.07,iron)
  for(let u=fromU;u<=toU+.001;u+=.235)f(u,base+.5,v,.035,.86,.035,iron)
  for(let u=fromU;u<=toU+.001;u+=1.23){
   f(u,base+.53,v,.075,1.06,.075,iron)
   f.orb(u,base+1.1,v,.075,.09,.075,goldPale)
  }
  block(...point(mid,v),L,.16,axis,'Cancel de la capilla mayor')
 }
 rail(-21.55,-3.55,3.55)
 for(const s of [-1,1])rail2(s)
 function rail2(s){
  const v0=-21.55,v1=-24.6,L=v1-v0,mid=(v0+v1)/2
  for(const h of [.12,.96])f(s*3.55,base+h,mid,.07,.07,L,iron)
  for(let v=v0;v>=v1-.001;v-=.235)f(s*3.55,base+.5,v,.035,.86,.035,iron)
 }
 // Ramos de azucenas.
 for(const s of [-1,1]){
  const u=s*2.35,v=av+.15
  f.col(u,base+.28,v,.24,.56,stoneLight)
  for(let j=0;j<7;j++){
   const a=j*2.1
   f.rod([u,base+.56,v],[u+.18*cos(a),base+.95+.06*sin(j),v+.16*sin(a)],.028,0x4d6b36)
   f.orb(u+.19*cos(a),base+1.02+.06*sin(j),v+.17*sin(a),.075,.1,.075,linen)
  }
 }
 // Facistol y reclinatorio delante.
 f(0,base+.55,-17.4,.42,1.1,.42,walnut)
 f(0,base+1.16,-17.4,.72,.08,.5,walnut)
 f(0,base+1.24,-17.4,.62,.08,.4,linen,0)
 block(...point(0,-17.4),.55,.55,axis,'Facistol')
 block(...point(0,av),2.9,1.1,axis,'Altar mayor')
}
