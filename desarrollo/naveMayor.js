// Bancos, barandillas, púlpito, pilas, ángeles y lámparas colgantes.
import {turning} from './tallerMayor.js'
import {gold,goldDeep,goldPale,walnut,oak,cedar,darkWood,iron,bronze,silver,red,wine,stone,stoneLight,stoneDark,cloth,linen,skin,ivory} from './obraMayor.js'
import {pews} from './plantaMayor.js'
const {PI,cos,sin}=Math

export function pewsMayor(b,y0,block,point,axis){
 const f=b.frame()
 for(const i of [-1,1]){
  for(let r=0;r<pews.rows;r++){
   const v=-2.7+r*(19.2/(pews.rows-1)),u=i*2.45
   // Asiento, respaldo, reclinatorio y costados.
   f(u,y0+.49,v,2.2,.085,.48,oak)
   f(u,y0+.85,v+.25,2.2,.68,.075,walnut)
   f(u,y0+.86,v+.208,2.02,.5,.026,cedar)
   f(u,y0+1.21,v+.25,2.24,.09,.11,oak)
   f(u,y0+1.3,v+.25,.42,.11,.13,walnut)
   f(u,y0+.13,v-.33,2.2,.09,.17,darkWood)
   for(const s of [-1,1]){
    const eu=u+s*1.1
    f(eu,y0+.56,v,.085,.98,.58,walnut)
    f(eu,y0+1.06,v,.13,.085,.64,oak)
    f(eu,y0+.16,v-.33,.13,.13,.21,darkWood)
    f(eu,y0+1.18,v+.22,.11,.2,.11,walnut)
   }
   for(const s of [-.72,0,.72])f(u+s,y0+.86,v+.185,.06,.45,.025,walnut)
  }
  // Barandilla de hierro del pasillo central.
  const ru=i*1.07
  for(const h of [.13,.87])f(ru,y0+h,6.8,.05,.05,19.6,iron)
  for(let v=-3.0;v<=16.6;v+=.31)f(ru,y0+.5,v,.032,.78,.032,iron)
  for(let v=-2.8;v<=16.6;v+=1.96){
   f(ru,y0+.53,v,.075,1.06,.075,iron)
   f.orb(ru,y0+1.11,v,.07,.085,.07,goldPale)
  }
  // Colisión del bloque de bancos.
  block(...point(i*2.45,(pews.v0+pews.v1)/2),2.4,pews.v1-pews.v0,axis,'Bancos de Santa María')
 }
}

export function pulpitoMayor(b,y0,block,point,axis){
 const f=b.frame(),x=-3.5,z=-4.4
 const drum=turning([[0,0],[.55,0],[.46,.12],[.36,.28],[.3,.45],[.25,.78],[.36,.93],[.6,1.04],[.62,1.17],[0,1.17]],14)
 f.shape(drum,x,y0+2.28,z,1,1,1,darkWood)
 f.col(x,y0+2.35,z,1.05,.12,goldDeep)
 for(const h of [.34,.62])f.col(x,y0+2.28+h,z,.82-h*.4,.055,gold)
 // Tribuna con balaustres.
 for(let j=0;j<20;j++){
  const a=j*PI/10
  f.col(x+.61*cos(a),y0+3.18,z+.61*sin(a),.045,.7,iron)
 }
 for(let j=0;j<20;j++){
  const a=j*PI/10,d=(j+1)*PI/10
  b.rod([x+.61*cos(a),y0+3.54,z+.61*sin(a)],[x+.61*cos(d),y0+3.54,z+.61*sin(d)],.07,oak)
 }
 f.col(x,y0+3.58,z,.68,.085,goldDeep)
 // Tornavoz.
 const hood=turning([[0,0],[.8,0],[.88,.08],[.86,.17],[.94,.24],[.8,.36],[.58,.46],[.24,.52],[0,.53]],16)
 f.shape(hood,x,y0+5.72,z,1,1,1,oak)
 for(const h of [.02,.1])f.col(x,y0+5.72+h,z,1.62-h*1.8,.075,gold)
 for(let j=0;j<8;j++){
  const a=j*PI/4
  b.rod([x+.74*cos(a),y0+6.06,z+.74*sin(a)],[x,y0+6.86,z],.08,oak)
  f.orb(x+.82*cos(a),y0+5.84,z+.82*sin(a),.06,.08,.06,goldPale)
 }
 f.col(x,y0+6.9,z,.1,.55,gold);f(x,y0+6.96,z,.4,.065,.065,gold)
 f.orb(x,y0+5.7,z,.12,.075,.12,goldDeep)
 // Escalera de madera con barandilla.
 const sx=-3.95
 for(let j=0;j<10;j++){
  const v=-1.15-j*.34,h=(j+1)*.245
  f(sx,y0+h/2,v,.7,h,.34,darkWood)
  f(sx,y0+h-.025,v,.72,.05,.36,oak)
  for(const s of [-1,1])f(sx+s*.36,y0+h/2,v,.075,h,.34,walnut)
 }
 for(const s of [-1,1]){
  const ru=sx+s*.37
  b.rod([ru,y0+.95,-1.1],[ru,y0+3.0,-3.45],.07,oak)
  b.rod([ru,y0+.45,-1.1],[ru,y0+2.45,-3.45],.045,walnut)
  for(let j=0;j<7;j++){
   const t=j/6,v=-1.15-t*2.3,h=.25+t*2.15
   f.col(ru,y0+h+.44,v,.055,.88,walnut)
  }
 }
 block(...point(x,z),1.3,1.3,axis,'Púlpito de Santa María')
 block(...point(sx,-2.7),.86,3.4,axis,'Escalera del púlpito')
}

export function pilaBendita(b,y0,block,point,axis){
 const f=b.frame(),u=-3.92,v=14.12
 const font=turning([[0,.3],[.14,.28],[.2,.26],[.2,.23],[.09,.19],[.075,.1],[.1,0],[0,0]],16)
 f.shape(font,u,y0+.9,v,1,1,1,0xe9e5dc)
 f.col(u,y0+.36,v,.17,.72,0xd6cfc1)
 f(u,y0+1.21,v,.62,.06,.62,0xefeae0)
 block(...point(u,v),.55,.55,axis,'Pila de agua bendita')
}

export function angelesMayor(b,y0){
 const f=b.frame()
 const gown=turning([[0,0],[.25,0],[.22,.12],[.17,.46],[.12,.68],[.16,.8],[0,.9]],12)
 for(const s of [-1,1]){
  const u=s*3.92,v=-10.72,by=y0+4.7
  // Ménsula de piedra con volutas bajo el ángel.
  f(u,by-.22,v,.64,.28,.72,stoneLight)
  f(u,by-.5,v,.46,.32,.54,stone)
  f.orb(u,by-.62,v,.24,.2,.24,stoneLight)
  f(u,by-.8,v,.26,.32,.3,stoneDark)
  f.orb(u,by-.04,v,.32,.09,.3,stone)
  // Cuerpo inclinado hacia la nave, cabeza y brazos.
  const au=u-s*.24,av=v+.08
  f.shape(gown,au,by+.02,av,1.08,1.08,1.08,0xead9b7)
  f(u,by+1.03,v,.46,.88,.34,0xc99a52)
  f.orb(au,by+1.18,av+.03,.13,.16,.12,skin)
  f.orb(au,by+1.31,av,.15,.085,.14,goldPale)
  f.orb(au,by+1.2,av-.04,.14,.13,.1,0x6b452a)
  f.rod([au,by+1.02,av],[au+s*.3,by+.86,av+.2],.14,0xead9b7)
  f.rod([au,by+.98,av],[au-s*.22,by+.72,av+.16],.14,0xead9b7)
  // Alas de tres capas con plumas largas.
  for(const k of [-1,1]){
   const wx=au-s*.28,wv=av-.12
   f.orb(wx,by+1.18+k*.04,wv,.58,.16,.3,0xe3d4b5,k*.5+s*.15)
   f.orb(wx-s*.16,by+1.37+k*.05,wv,.44,.11,.22,0xf0e4ca,k*.72+s*.18)
   for(let j=0;j<4;j++){
    const t=j*.13
    f.orb(wx-s*(.1+t),by+1.0+j*.12,wv-.08,.3,.07,.12,0xd3c09c,s*.15+k*.42)
   }
   f.orb(wx,by+1.36+k*.06,wv,.25,.08,.14,0xe7d8bd,k*.3)
  }
  f.rod([au,by+1.1,av+.22],[au+s*.12,by+.45,av+.36],.1,0xb55f3e)
 }
}

function hangingLamp(b,lights,y0,u,v,r,topH){
 const f=b.frame(),yb=y0+6.25+(r>.7?.25:0)
 const basin=turning([[0,.1],[.78,.1],[.82,.2],[.68,.34],[.44,.47],[.16,.54],[0,.56]],16)
 f.shape(basin,u,yb,v,r*1.15,r*1.15,r*1.15,bronze)
 f.col(u,yb+.2*r,v,(r*1.52),.07,goldDeep)
 f.orb(u,yb+.56*r,v,.1*r,.12*r,.1*r,gold)
 for(let j=0;j<6;j++){
  const a=j*PI/3
  lights.frame().orb(u+r*.74*cos(a),yb+.58*r,v+r*.74*sin(a),.035,.07,.045,0xffd680)
 }
 // Cadenas hasta la bóveda.
 const top=y0+topH
 for(const a of [.4,2.5,4.6]){
  const x=u+r*.72*cos(a),z=v+r*.72*sin(a)
  b.rod([x,yb+.42*r,z],[u+(x-u)*.18,top,v+(z-v)*.18],.026,iron)
 }
 b.rod([u,yb+.52*r,v],[u,top,v],.03,iron)
}

export function lamparasMayor(b,lights,y0){
 hangingLamp(b,lights,y0,-1.78,-9.35,.82,16.0)
 hangingLamp(b,lights,y0,1.78,-9.35,.82,16.0)
 hangingLamp(b,lights,y0,-2.55,3.4,.55,15.9)
 hangingLamp(b,lights,y0,2.55,10.4,.55,15.9)
 // Apliques luminosos en los pilares.
 for(const i of [-1,1])for(const v of [-4.4,1.95,8.3,14.5]){
  const u=i*(4.45-.58),v2=v+.42
  lights.frame().orb(u,y0+4.45,v2,.055,.16,.075,0xffe3aa)
  b.frame()(u-i*.05,y0+4.45,v2,.05,.44,.11,iron)
 }
}
