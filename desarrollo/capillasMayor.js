// Capillas laterales, retablos, portada del claustro, portal de entrada y pila.
import {door} from './plantaMayor.js'
import {turning} from './tallerMayor.js'
import {gold,goldDeep,goldPale,walnut,oak,cedar,darkWood,iron,silver,red,wine,stone,stoneLight,stoneDark,sand,chalk,cloth,linen,skin,ivory,blue} from './obraMayor.js'
const {PI,cos,sin,max,sqrt}=Math
const gown=turning([[0,0],[.22,0],[.19,.12],[.14,.5],[.11,.78],[.16,.86],[0,.92]],12)

function statue(b,f,u,y,v,k,robe,mantle,halo=0xb99045){
 b.shape(gown,u,y,v,k,k,k,robe)
 for(const s of [-1,1]){
  f.orb(u+s*.17*k,y+.46*k,v+.02,.09*k,.34*k,.14*k,mantle,s*.14)
  f.rod([u+s*.2*k,y+.53*k,v+.1],[u+s*.07*k,y+.64*k,v+.18],.085*k,robe)
  f.orb(u+s*.06*k,y+.65*k,v+.19,.05*k,.035*k,.04*k,skin)
  b.rod([u+s*.15*k,y+.45*k,v+.15*k],[u+s*.1*k,y+.71*k,v+.15*k],.017*k,goldPale)
 }
 f.orb(u,y+.86*k,v+.03,.093*k,.115*k,.088*k,skin)
 f.orb(u,y+.95*k,v,.105*k,.06*k,.105*k,darkWood)
 f.orb(u,y+.77*k,v+.07,.07*k,.055*k,.05*k,darkWood)
 f.orb(u,y+.9*k,v-.04,.15*k,.16*k,.03*k,halo)
 f.orb(u,y+.9*k,v+.02,.125*k,.135*k,.04*k,goldPale)
 f.col(u,y+.5*k,v,.34*k,.035*k,gold)
}
function painting(bp,u,y,v,w,h,k){
 const cx=k%4,cy=Math.floor(k/4),e=.004
 const u0=cx/4+e,u1=(cx+1)/4-e,v0=1-(cy+1)/4+e,v1=1-cy/4-e
 bp.quad([[u,y-h/2,v-w/2],[u,y-h/2,v+w/2],[u,y+h/2,v+w/2],[u,y+h/2,v-w/2]],0xffffff,[1,1,1,1],
  [u0,v0,u1,v0,u1,v1,u0,v1])
}

// Retablo lateral contra el muro u = ±10.85. r crece hacia el interior.
function sideAltar(b,bp,lights,y0,i,vC,style,kind,tex,width,block,point,axis){
 const raw=b.frame(),wall=i*10.85,dir=-i
 const U=r=>wall+dir*r
 // f(uCoord, y, vCoord, ancho_a_lo_largo_de_v, alto, fondo_hacia_la_nave, color)
 const f=(u,y,v,w,h,d,c,roll=0)=>raw(u,y,v,d,h,w,c,roll)
 f.col=raw.col;f.orb=raw.orb;f.shape=raw.shape;f.rod=raw.rod;f.line=raw.line
 const W=width,bodyW=W*.92
 // Plataforma, mesa y frontal.
 f(U(.65),y0+.1,vC,W*.86,.2,1.0,stoneLight)
 f(U(.72),y0+.54,vC,W*.68,1.0,.72,style==='silver'?0xe5e2d8:style==='pale'?0xe7dfd0:walnut)
 f(U(.72),y0+1.07,vC,W*.74,.075,.83,cloth)
 f(U(1.14),y0+.78,vC,W*.74,.58,.05,cloth)
 f(U(1.17),y0+.98,vC,W*.74,.075,.055,style==='silver'?silver:gold)
 f(U(1.17),y0+.58,vC,W*.74,.1,.055,style==='silver'?0xbfc0ba:goldDeep)
 // Cuerpo del retablo.
 const frameColor=style==='pale'?ivory:darkWood
 f(U(.16),y0+3.35,vC,bodyW,6.3,.32,frameColor)
 f(U(.3),y0+3.3,vC,bodyW*.86,5.9,.16,style==='pale'?0xf1e8d8:style==='silver'?0xdcd8cc:0x5a2b18)
 // Columnas, estípites o columnas salomónicas.
 const cols=[-W*.36,W*.36,-W*.13,W*.13]
 for(const vv of cols){
  if(style==='twist'){
   for(let k=0;k<8;k++){
    const yy=y0+1.2+k*.62
    f.orb(U(.42),yy,vC+vv,.16,.3,.16,k%2?goldDeep:gold,k%2?.5:0)
   }
   f(U(.42),y0+1.05,vC+vv,.38,.18,.38,goldDeep)
   f(U(.42),y0+6.12,vC+vv,.4,.2,.4,goldPale)
  }else{
   f.col(U(.42),y0+3.55,vC+vv,style==='pale'?.22:.19,4.8,style==='pale'?ivory:gold)
   f(U(.42),y0+1.12,vC+vv,.34,.18,.34,style==='pale'?stoneLight:goldDeep)
   f(U(.42),y0+6.0,vC+vv,.36,.18,.36,style==='pale'?stoneLight:goldPale)
   for(const yy of [y0+1.5,y0+5.6])f(U(.42),yy,vC+vv,.27,.08,.27,gold)
  }
 }
 // Cornisas.
 for(const [yy,w,c] of [[y0+1.18,bodyW,style==='pale'?stoneLight:goldDeep],[y0+4.15,bodyW*.95,style==='pale'?ivory:goldDeep],
  [y0+6.25,bodyW,style==='pale'?stoneLight:goldDeep],[y0+6.42,bodyW*1.04,style==='pale'?ivory:goldPale]]){
  f(U(.5),yy,vC,w,.18,.46,c)
  f(U(.5),yy+.12,vC,w*1.02,.07,.52,goldPale)
 }
 // Hornacina central.
 const nicheY=y0+3.85
 f(U(.55),nicheY,vC,1.18,2.45,.16,style==='pale'?0xb48b55:0x3a2117)
 for(const s of [-1,1])f(U(.62),nicheY,vC+s*.6,.12,2.25,.2,style==='pale'?ivory:gold)
 for(let k=0;k<7;k++){
  const a=PI*k/7,d=PI*(k+1)/7
  b.rod([U(.65)+dir*.01,nicheY+1.12+.25*sin(a),vC+.6*cos(a)],[U(.65)+dir*.01,nicheY+1.12+.25*sin(d),vC+.6*cos(d)],.075,gold)
 }
 if(kind==='painting'){
  painting(bp,U(.64),nicheY,vC,1.02,1.85,tex)
  f(U(.6),nicheY+.96,vC,.9,.08,.12,goldDeep)
  f(U(.6),nicheY-.96,vC,.9,.08,.12,goldDeep)
  for(const s of [-1,1])f(U(.6),nicheY,vC+s*.53,.08,2.0,.12,gold)
 }else{
  statue(b,raw,U(.78),y0+2.62,vC,1.12,tex%3===0?red:tex%3===1?blue:oak,goldDeep)
 }
 // Hornacinas laterales pequeñas.
 for(const s of [-1,1]){
  const uvv=vC+s*W*.235
  f(U(.42),y0+3.7,uvv,.78,1.55,.14,0x4a251a)
  f(U(.49),y0+3.7,uvv,.86,.08,.18,gold)
  if(tex%2===0)statue(b,raw,U(.62),y0+2.95,uvv,.78,s>0?oak:blue,red)
  else painting(bp,U(.49),y0+3.7,uvv,.68,1.35,tex+2+(s>0?1:0))
 }
 // Ático.
 if(kind==='painting'){
  f(U(.32),y0+7.35,vC,2.5,1.8,.24,style==='pale'?ivory:darkWood)
  painting(bp,U(.5),y0+7.35,vC,1.0,1.35,(tex+5)%16)
 }else{
  const topY=y0+7.3
  f.shape(turning([[0,0],[.33,0],[.28,.16],[.2,.45],[.12,.72],[0,1]],10),U(.55),topY,vC,1.0,1.1,1.0,style==='pale'?ivory:goldDeep)
  f.orb(U(.55),topY+1.12,vC,.12,.16,.12,goldPale)
  for(const s of [-1,1])f.orb(U(.52),topY+.45,vC+s*.55,.28,.16,.12,style==='pale'?goldPale:gold,s*.4)
 }
 const ty=kind==='painting'?y0+8.35:y0+8.5
 f(U(.42),ty,vC,.13,.72,.13,goldDeep)
 f(U(.42),ty+.12,vC,.45,.11,.11,goldPale)
 // Velas y flores.
 for(const s of [-1,1]){
  const uvv=vC+s*W*.23
  f.col(U(.84),y0+1.32,uvv,.075,.42,goldDeep)
  f.col(U(.84),y0+1.38,uvv,.15,.11,gold)
  f.col(U(.84),y0+1.69,uvv,.055,.42,linen)
  lights.frame().orb(U(.84),y0+1.94,uvv,.035,.075,.035,0xffd479)
  for(let j=0;j<5;j++){
   const a=j*1.7
   raw.rod([U(.9),y0+1.12,uvv],[U(.9)+dir*.13*cos(a),y0+1.48+.05*sin(j),uvv+.13*sin(a)],.026,0x4d6b36)
   f.orb(U(.9)+dir*.14*cos(a),y0+1.55+.05*sin(j),uvv+.14*sin(a),.065,.085,.065,j%2?cloth:0xe7c45d)
  }
 }
 // Cancel de hierro delante.
 const ru=i*(10.85-1.62),half=W*.47
 for(const h of [y0+.14,y0+.98])f(ru,h,vC,half*2,.06,.06,iron)
 for(let vv=vC-half;vv<=vC+half+.001;vv+=.22)f(ru,y0+.55,vv,.032,.86,.032,iron)
 for(let vv=vC-half;vv<=vC+half+.001;vv+=1.1){
  f(ru,y0+.55,vv,.07,1.08,.07,iron)
  f.orb(ru,y0+1.1,vv,.065,.08,.065,goldPale)
 }
 block(...point(ru,vC),.16,half*2,axis,'Cancel de capilla')
}

export function capillasMayor(b,bp,lights,y0,block,point,axis){
 sideAltar(b,bp,lights,y0,-1,-7.7,'gold','statue',4,3.1,block,point,axis)
 sideAltar(b,bp,lights,y0,-1,5.125,'gold','painting',5,3.4,block,point,axis)
 sideAltar(b,bp,lights,y0,-1,16.65,'gold','statue',1,2.5,block,point,axis)
 sideAltar(b,bp,lights,y0,1,-23.625,'pale','painting',0,3.2,block,point,axis)
 sideAltar(b,bp,lights,y0,1,-15.2,'silver','painting',2,3.3,block,point,axis)
 sideAltar(b,bp,lights,y0,1,-7.7,'pale','statue',2,3.1,block,point,axis)
 sideAltar(b,bp,lights,y0,1,-1.225,'silver','painting',8,3.3,block,point,axis)
 sideAltar(b,bp,lights,y0,1,5.125,'twist','statue',1,3.4,block,point,axis)
 sideAltar(b,bp,lights,y0,1,11.4,'gold','painting',10,3.4,block,point,axis)
 sideAltar(b,bp,lights,y0,1,16.65,'pale','painting',11,2.5,block,point,axis)
 sideAltar(b,bp,lights,y0,1,23.325,'pale','painting',12,3.0,block,point,axis)
 // Capilla bautismal al fondo de la nave del Evangelio.
 const raw=b.frame(),f=(u,y,v,w,h,d,c,roll=0)=>raw(u,y,v,d,h,w,c,roll)
 const font=turning([[0,.52],[.5,.5],[.64,.44],[.62,.36],[.38,.28],[.2,.21],[.16,.08],[.28,0],[0,0]],16)
 raw.shape(font,-9.55,y0+.98,24.8,1,1,1,0xe6e0d4)
 raw.col(-9.55,y0+.46,24.8,.42,.9,0xd4ccbd)
 raw.col(-9.55,y0+.05,24.8,.8,.12,stoneLight)
 block(...point(-9.55,24.8),.85,.85,axis,'Pila bautismal')
 painting(bp,-10.82,y0+4.4,24.4,1.35,2.1,13)
}

// Portada interior plateresca de salida al claustro (nave del Evangelio).
export function claustroPortal(b,y0){
 const raw=b.frame(),u=-10.85,vC=-1.225,dir=1
 const f=(u0,y,v,w,h,d,c,roll=0)=>raw(u0,y,v,d,h,w,c,roll)
 f.col=raw.col;f.orb=raw.orb;f.shape=raw.shape;f.rod=raw.rod
 const T=stoneLight,M=stone,D=sand
 // Cuerpo de cantería adosado al muro.
 f(u+.2,y0+3.7,vC,4.8,7.4,.32,T)
 for(const s of [-1,1]){
  f(u+.34,y0+3.3,vC+s*2.14,.42,6.5,.56,M)
  f(u+.42,y0+.28,vC+s*2.14,.52,.56,.7,D)
  f(u+.42,y0+6.25,vC+s*2.14,.52,.3,.7,T)
  f(u+.5,y0+3.5,vC+s*1.48,.24,4.7,.34,D)
  f.col(u+.68,y0+3.5,vC+s*1.42,.26,4.35,T)
  f(u+.6,y0+1.2,vC+s*1.42,.5,.24,.46,D)
  f(u+.6,y0+5.85,vC+s*1.42,.56,.28,.5,T)
  f.orb(u+.54,y0+2.0,vC+s*1.42,.22,.24,.06,stone)
  f.orb(u+.56,y0+2.0,vC+s*1.42,.32,.33,.04,T)
  for(let j=0;j<3;j++){
   f.orb(u+.5,y0+6.5+j*.32,vC+s*(.75+j*.3),.14,.2,.05,D)
   f.orb(u+.56,y0+6.45+j*.28,vC+s*(.5+j*.2),.08,.13,.05,M)
  }
  f.orb(u+.56,y0+6.6,vC+s*.72,.25,.34,.06,T)
  f.orb(u+.6,y0+5.5,vC+s*.72,.28,.18,.08,D,s*.4)
  f.orb(u+.66,y0+5.45,vC+s*.5,.16,.14,.08,M)
 }
 // Arco de entrada con rosca.
 f(u+.3,y0+3.05,vC,2.9,.36,.43,T)
 for(const s of [-1,1]){
  f(u+.38,y0+2.16,vC+s*1.24,.38,3.3,.42,M)
  f(u+.45,y0+.12,vC+s*1.24,.52,.24,.56,D)
  f(u+.45,y0+3.8,vC+s*1.24,.48,.22,.52,T)
 }
 const spring=y0+3.68,r=1.05
 for(let k=0;k<14;k++){
  const a=PI*k/14,d=PI*(k+1)/14
  raw.rod([u+.66,spring+sin(a)*(r+.18),vC+cos(a)*(r+.18)],
   [u+.66,spring+sin(d)*(r+.18),vC+cos(d)*(r+.18)],.2,M)
 }
 for(let k=0;k<14;k++){
  const a=PI*k/14,d=PI*(k+1)/14
  raw.rod([u+.74,spring+sin(a)*(r+.5),vC+cos(a)*(r+.5)],
   [u+.74,spring+sin(d)*(r+.5),vC+cos(d)*(r+.5)],.13,D)
 }
 // Puerta de madera cerrada con cuarterones.
 f(u+.27,y0+2.08,vC,2.06,4.15,.16,darkWood)
 for(let j=0;j<2;j++)for(let k=0;k<4;k++)
  f(u+.36,y0+.75+k*.94,vC+(j-.5)*.92,.68,.68,.07,walnut)
 for(const s of [-1,1])f.orb(u+.42,y0+2.05,vC+s*.11,.06,.24,.08,gold)
 // Entablamento y hornacina con la Virgen de alabastro.
 for(const [yy,h,c,d] of [[y0+6.65,.22,T,.8],[y0+6.86,.16,D,.86],[y0+7.0,.14,T,.9]])
  f(u+.45,yy,vC,5.05,h,d,c)
 f(u+.52,y0+6.38,vC,1.05,1.0,.42,D)
 for(const s of [-1,1])f(u+.62,y0+6.36,vC+s*.62,.3,1.05,.38,T)
 f(u+.72,y0+6.25,vC,.78,.18,.28,T)
 statue(b,raw,u+.86,y0+5.93,vC,.62,ivory,goldPale,0xd8d0bf)
 // Remate calado y cruz.
 f(u+.35,y0+7.22,vC,5.2,.15,.92,T)
 for(const s of [-1,1]){
  f(u+.45,y0+7.55,vC+s*1.85,.14,.45,.5,D)
  f.orb(u+.5,y0+7.85,vC+s*1.85,.14,.18,.08,T)
 }
 f(u+.42,y0+7.68,vC,.12,.65,.12,D);f(u+.42,y0+7.72,vC,.44,.1,.1,D)
 f(u+.3,y0+.08,vC,5.25,.16,.95,sand)
}

// Portal de entrada desde la plaza: túnel abocinado, arquivoltas, cancel
// superior de hierro y marco interior.
export function entryPortal(b,y0){
 const f=b.frame(),vC=door.v,r=door.r,uO=door.uOuter,uI=door.uInner
 const spring=y0+door.spring,apex=y0+door.height
 const uc=(uO+uI)/2,width=uI-uO
 f(uc,y0-.02,vC,width,.04,r*2,0xe6dfd2)
 for(const s of [-1,1])f(uc,y0+spring/2,vC+s*(r-.04),width,spring,.09,0xd9cfbc)
 const N=14
 for(let k=0;k<N;k++){
  const a=PI*k/N,d=PI*(k+1)/N
  const p0=[uO,spring+(r-.02)*sin(a),vC+(r-.02)*cos(a)],p1=[uO,spring+(r-.02)*sin(d),vC+(r-.02)*cos(d)]
  const q0=[uI,p0[1],p0[2]],q1=[uI,p1[1],p1[2]]
  b.quad([p0,p1,q1,q0],0xe0d6c3,[.55+.25*sin(a),.55+.25*sin(d),.7+.2*sin(d),.7+.2*sin(a)])
 }
 const uFace=uI+.015
 for(const s of [-1,1]){
  for(let j=0;j<18;j++){
   const v0=s*r*j/18,v1=s*r*(j+1)/18
   const ya=spring+sqrt(max(0,r*r-v0*v0)),yb=spring+sqrt(max(0,r*r-v1*v1))
   b.quad([[uFace,ya,vC+v0],[uFace,yb,vC+v1],[uFace,apex,vC+v1],[uFace,apex,vC+v0]],chalk,[.8,.8,1,1])
   b.quad([[uFace-.009,ya,vC+v0],[uFace-.009,yb,vC+v1],[uFace-.009,ya+.2,vC+v1],[uFace-.009,ya+.2,vC+v0]],stoneLight,[.7,.76,.86,.78])
  }
 }
 for(const [w,c,dep] of [[.26,stoneLight,.05],[.18,stone,.12]]){
  for(let k=0;k<20;k++){
   const a=PI*k/20,d2=PI*(k+1)/20
   b.rod([uFace+dep,spring+(r-.06)*sin(a),vC+(r-.06)*cos(a)],
    [uFace+dep,spring+(r-.06)*sin(d2),vC+(r-.06)*cos(d2)],w,c)
  }
 }
 f(uI+.3,y0+spring/2,vC-r-.22,.44,spring,.42,stoneLight)
 f(uI+.3,y0+spring/2,vC+r+.22,.44,spring,.42,stoneLight)
 for(const s of [-1,1]){
  f(uI+.34,y0+.25,vC+s*(r+.22),.54,.5,.6,stone)
  f(uI+.34,y0+spring-.15,vC+s*(r+.22),.54,.28,.58,stone)
  f(uI+.34,y0+spring*.5,vC+s*(r+.24),.5,.16,.56,stoneDark)
 }
 for(const [yy,h,d,c] of [[y0+apex+.18,.22,.8,stoneLight],[y0+apex+.36,.16,.92,stone]])
  f(uI+.32,yy,vC,.5,h,d,c)
 // Cancel superior de hierro en el plano de la puerta.
 const ug=uO+.28
 for(let j=-6;j<=6;j++){
  const vv=j*.235,maxH=sqrt(max(0,r*r-vv*vv))
  if(vv*vv<r*r)f.col(ug,spring+maxH/2,vC+vv,.035,maxH,.035,iron)
 }
 for(let k=0;k<13;k++){
  const a=PI*k/13,d=PI*(k+1)/13
  b.rod([ug,spring+r*.5*sin(a),vC+r*.5*cos(a)],[ug,spring+r*.5*sin(d),vC+r*.5*cos(d)],.045,iron)
 }
 b.rod([ug,spring,vC+r],[ug,spring,vC-r],.06,iron)
 f(uI+.38,apex-.15,vC,.3,.34,.34,goldDeep)
 f.orb(uI+.42,apex-.15,vC,.1,.13,.08,goldPale)
}
