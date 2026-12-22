// Coro barroco, sillería de cedro y caoba, órgano y pantalla.
import {turning} from './tallerMayor.js'
import {gold,goldDeep,goldPale,walnut,oak,cedar,darkWood,iron,red,wine,stone,stoneLight,linen,silver,skin,cloth,blue} from './obraMayor.js'
const {PI,cos,sin}=Math
const gown=turning([[0,0],[.23,0],[.2,.12],[.15,.52],[.115,.78],[.16,.87],[0,.92]],12)

function stallBank(b,f,u0,v0,du,dv,count,side,base,face){
 // Banco de sillería a lo largo de una pared. du,dv = avance del banco.
 for(let j=0;j<count;j++){
  const u=u0+du*j,v=v0+dv*j
  if(face==='u'){
   // Fila lateral: respaldo en u=u0, asiento hacia el interior.
   f(u,base+1.05,v,.18,1.95,.7,darkWood)
   f(u+side*.11,base+1.15,v,.07,1.55,.52,walnut)
   f(u+side*.15,base+1.72,v,.06,.16,.62,goldDeep)
   f(u+side*.62,base+.52,v,.95,.12,.68,oak)
   f(u+side*.64,base+.6,v,.86,.07,.58,red)
   f(u+side*.3,base+1.22,v,.11,.78,.66,walnut)
   f(u+side*.36,base+1.36,v,.05,.16,.54,cedar)
   f(u+side*.99,base+.15,v,.12,.3,.68,darkWood)
   f(u+side*.56,base+.78,v,.33,.07,.6,cedar)
   if(j%3===0){
    f(u+side*.05,base+2.16,v,.2,.24,.84,goldDeep)
    f(u+side*.06,base+2.34,v,.26,.11,.9,goldPale)
    f.orb(u+side*.07,base+2.5,v,.1,.16,.1,gold)
   }
  }else{
   // Fila de testera: respaldo en v=v0, asiento hacia -v.
   f(u,base+1.05,v,.7,1.95,.18,darkWood)
   f(u,base+1.15,v+side*.11,.52,1.55,.07,walnut)
   f(u,base+1.72,v+side*.15,.62,.16,.06,goldDeep)
   f(u,base+.52,v+side*.62,.68,.12,.95,oak)
   f(u,base+.6,v+side*.64,.58,.07,.86,red)
   f(u,base+1.22,v+side*.3,.66,.78,.11,walnut)
   f(u,base+.15,v+side*.99,.68,.3,.12,darkWood)
   if(j%3===0){
    f(u,base+2.16,v+side*.05,.84,.24,.2,goldDeep)
    f(u,base+2.34,v+side*.06,.9,.11,.26,goldPale)
    f.orb(u,base+2.5,v+side*.07,.1,.16,.1,gold)
   }
  }
 }
}

function organ(b,f,y0){
 const ob=y0+6.05,vb=27.55,vp=27.16,vf=27.0
 // Mueble oscuro y repisas.
 f(0,ob+.42,vb,5.5,.84,.7,darkWood)
 f(0,ob+.12,vp-.02,5.6,.14,.86,walnut)
 f(0,ob+.82,vp-.02,5.3,.13,.78,cedar)
 f(0,ob+3.84,vp-.05,5.35,.24,.82,goldDeep)
 f(0,ob+4.04,vp-.08,5.5,.12,.9,goldPale)
 f(0,ob+3.55,vp,5.15,.13,.68,walnut)
 // Flats y torres del órgano.
 const flats=[[0,1.78,.78,1.15,2.45],[ -1.62,1.28,.72,.98,1.9],[1.62,1.28,.72,.98,1.9]]
 for(const [uc,w,baseOff,h0,h] of flats){
  f(uc,ob+.92+h/2,vb-.18,w,h-.06,.32,darkWood)
  for(const s of [-1,1])f(uc+s*(w/2+.09),ob+1.03+h/2,vf,.2,h+.08,.44,walnut)
  f(uc,ob+.97+h,vf,w+.36,.15,.5,goldDeep)
  f(uc,ob+.93,vp,w+.12,.09,.46,goldPale)
  const n=w>1.5?7:5
  for(let j=0;j<n;j++){
   const u=uc+(j-(n-1)/2)*(w*.8/(n-1))
   const hh=h*(1-.11*Math.abs(j-(n-1)/2)/((n-1)/2))
   f.col(u,ob+baseOff+hh/2,vp,.13,hh,j%2?silver:0xcfcdc7)
   f.col(u,ob+baseOff+.06,vp+.01,.16,.12,0x8e8b84)
   f.col(u,ob+baseOff+hh-.04,vp+.01,.09,.08,darkWood)
  }
 }
 for(const s of [-1,1]){
  // Torres exteriores.
  f(s*2.48,ob+1.95,vb-.15,.56,2.35,.3,darkWood)
  for(let j=0;j<3;j++){
   const u=s*2.48+(j-1)*.15,hh=2.2-(j===1?0:.15)
   f.col(u,ob+1.42+hh/2,vp,.14,hh,j===1?silver:0xe2dfd7)
   f.col(u,ob+1.38,vp+.01,.17,.12,0x8b8880)
  }
  for(const k of [-1,1])f(s*2.48+k*.28,ob+1.55,vf,.18,2.85,.4,walnut)
  f(s*2.48,ob+3.03,vf,.72,.16,.5,goldDeep)
  f(s*2.48,ob+3.14,vf,.78,.08,.58,goldPale)
  // Remate rizado y querubín.
  f.orb(s*2.48,ob+3.62,vf,.33,.42,.16,gold)
  f.orb(s*2.48,ob+3.62,vp+.04,.16,.23,.08,red)
  f.orb(s*2.18,ob+3.48,vp+.02,.12,.14,.09,skin)
  for(const k of [-1,1])f.orb(s*2.18+k*.13,ob+3.56,vp,.14,.08,.05,goldPale,k*.5)
 }
 // Tarjeta central y molduras.
 f(0,ob+4.0,vf,.92,.68,.24,goldDeep)
 f(0,ob+4.0,vp,.74,.5,.14,goldPale)
 f.orb(0,ob+4.0,vp-.07,.26,.3,.08,walnut)
 f(0,ob+4.48,vf,1.45,.12,.32,goldPale)
 for(const s of [-1,1])f.orb(s*.78,ob+4.28,vf,.26,.16,.1,gold,s*.4)
 // Trompetería horizontal.
 for(let j=-6;j<=6;j++){
  const u=j*.23
  b.rod([u,ob+1.18,vf-.08],[u*1.06,ob+1.38,vf-.62],.075,j%2?silver:0xd5d2ca)
 }
 // Ángel del remate.
 const ay=ob+4.35
 f.col(0,ay+.3,vb-.15,.9,.55,.6,darkWood)
 f.col(0,ay+.55,vb-.15,1.1,.12,.8,goldDeep)
 b.shape(gown,0,ay+.58,vb-.2,1.35,1.35,1.35,cloth)
 f.orb(0,ay+1.92,vb-.2,.17,.2,.16,skin)
 f.orb(0,ay+2.08,vb-.22,.22,.09,.2,goldPale)
 for(const s of [-1,1]){
  f.orb(s*.44,ay+1.62,vb-.1,.5,.17,.3,0xf2ead8,s*.65)
  f.orb(s*.62,ay+1.82,vb-.05,.33,.12,.2,0xe4d7bd,s*.85)
  f.rod([0,ay+1.55,vb-.28],[s*.38,ay+1.25,vb-.38],.15,cloth)
  f.orb(s*.38,ay+1.24,vb-.38,.06,.06,.055,skin)
 }
 f.rod([0,ay+1.35,vb-.35],[0,ay+2.55,vb-.35],.04,goldPale)
 f.rod([0,ay+2.38,vb-.35],[-.26,ay+2.55,vb-.35],.035,goldPale)
 f.rod([0,ay+2.38,vb-.35],[.26,ay+2.55,vb-.35],.035,goldPale)
}

export function coro(b,y0,block,point,axis){
 const f=b.frame(),top=y0+3.3
 // Muros laterales blancos del coro y paneles de madera.
 for(const s of [-1,1]){
  f(s*4.3,y0+6.6,23.325,.34,13.2,9.05,0xf4eee1)
  f(s*4.02,y0+1.7,23.325,.16,3.4,9.0,darkWood)
  f(s*3.95,y0+1.72,23.325,.05,.8,8.8,walnut)
 }
 // Testera sobre el altar: pared blanca y madera.
 f(0,y0+6.6,27.75,8.5,13.2,.26,0xf4eee1)
 // Pantalla frontal: zócalo de madera y reja.
 for(const s of [-1,1]){
  f(s*2.42,y0+.48,18.82,3.35,.96,.24,darkWood)
  f(s*2.42,y0+.86,18.72,3.3,.09,.08,goldDeep)
  f(s*.42,y0+2.65,18.82,.11,2.3,.28,darkWood)
 }
 f(0,y0+3.0,18.82,8.25,.34,.38,goldDeep)
 f(0,y0+3.19,18.75,8.35,.09,.52,goldPale)
 // Barrotes de la reja entre zócalo y cornisa.
 for(let u=-4;u<=4.001;u+=.135){
  if(Math.abs(u)<.82)continue
  f(u,y0+1.86,18.8,.032,1.28,.04,iron)
  f(u,y0+2.62,18.78,.05,.09,.05,goldPale)
 }
 for(const u of [-4.08,-3.22,-2.44,-1.63,-.82,.82,1.63,2.44,3.22,4.08]){
  f(u,y0+1.86,18.74,.14,2.45,.28,darkWood)
  f(u,y0+1.52,18.6,.2,.11,.14,goldDeep)
 }
 // Cancel central de dos hojas.
 for(const s of [-1,1]){
  f(s*.4,y0+1.36,18.7,.76,2.7,.12,darkWood)
  for(const [hh,ww] of [[.52,.54],[1.32,.54],[2.12,.54],[2.58,.54]])
   f(s*.4,y0+hh,18.61,ww,.58,.06,walnut)
  f(s*.78,y0+1.36,18.54,.08,2.66,.11,darkWood)
  f.orb(s*.13,y0+1.36,18.56,.07,.09,.06,gold)
 }
 f(0,y0+2.76,18.72,1.68,.22,.22,goldDeep)
 // Balconcillo y remates de la pantalla.
 for(let u=-4.05;u<=4.051;u+=.235){
  f.col(u,y0+3.74,18.86,.075,.86,walnut)
 }
 f(0,y0+4.19,18.86,8.3,.12,.17,goldPale)
 for(const u of [-4.05,-2.5,-1.2,0,1.2,2.5,4.05]){
  f(u,y0+3.9,18.82,.2,1.15,.2,walnut)
  f.orb(u,y0+4.56,18.82,.11,.16,.11,gold)
 }
 // Suelo del coro.
 f(0,top-.07,23.25,8.0,.14,8.5,oak)
 // Sillería lateral y de testera (dos hileras).
 const cb=top+.02
 for(const s of [-1,1]){
  stallBank(b,f,s*3.98,19.85,0,.72,10,-s,cb,'u')
  // Dosel superior.
  f(s*3.88,cb+2.3,23.4,.26,.16,7.9,goldDeep)
  f(s*3.88,cb+2.42,23.4,.32,.09,8.0,goldPale)
 }
 stallBank(b,f,-3.24,27.42,.72,0,10,-1,cb,'v')
 // Sillería alta de testera (segunda fila).
 for(let j=0;j<10;j++){
  const u=-3.24+j*.72
  f(u,cb+1.95,27.68,.64,.8,.16,darkWood)
  f(u,cb+2.02,27.58,.5,.58,.06,walnut)
  f.orb(u,cb+2.42,27.5,.08,.1,.06,gold)
 }
 f(0,cb+2.45,27.68,7.9,.14,.22,goldDeep)
 // Órgano sobre la testera.
 organ(b,f,y0)
 // Colisión de todo el coro.
 block(...point(0,(18.8+27.85)/2),8.5,9.07,axis,'Coro de Santa María')
}
