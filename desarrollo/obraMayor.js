// Arquitectura de Santa María: pilares, arcos, bóvedas, muros y ventanas.
import {rows,pierU,inside} from './plantaMayor.js'
import {turning} from './tallerMayor.js'
const {cos,sin,PI,abs,hypot,min,max,sqrt}=Math
const sides=[-1,1]

export const chalk=0xf0e9dc,white=0xf5efe4,ivory=0xe6dcc8
export const stone=0xb4976f,stoneLight=0xcab38c,stoneDark=0x8a7355,sand=0xd6c5a4
export const gold=0xf1ba3e,goldDeep=0xa9701f,goldPale=0xffdf85
export const walnut=0x4a2818,oak=0x7a4526,cedar=0x6b3a21,darkWood=0x321d15
export const iron=0x262326,bronze=0x8f6d3e,silver=0xd9d6cf,red=0x8f1d2d,wine=0x611425
export const cloth=0xfff8ea,linen=0xf3ead7,skin=0xe2ae7d,blue=0x506a84,warm=0xffe2a2

export const SPR=8.7,NAVE_SPRING=13.2,NAVE_RISE=3.05,AISLE_SPRING=9.0,AISLE_RISE=2.6,PRESB_SPRING=13.05,PRESB_RISE=3.3
export const A_ROWS=[-27.85,-19.4,-11,-4.4,1.95,8.3,14.5,18.8,27.85]
export const C_ROWS=[-11,-4.4,1.95,8.3,14.5,18.8,27.85]

export function pointed(half,rise){
 const c=(half*half-rise*rise)/(2*half),R=half-c
 return dv=>sqrt(Math.max(0,R*R-(abs(dv)-c)*(abs(dv)-c)))
}

// ---------------------------------------------------------------- pilares
export function piers(b,y0,block,point,axis){
 const baseProf=turning([[0,0],[.56,0],[1.56,.14],[.48,.2],[.44,.34],[.39,.44],[0,.44]],16)
 const capProf=turning([[0,0],[.46,0],[.49,.1],[.59,.26],[.66,.44],[.7,.55],[.74,.6],[0,.6]],16)
 const f=b.frame()
 for(const i of sides)for(const v of rows){
  const u=i*pierU,x=v
  f.shape(baseProf,u,y0+.42,x,1,1,1,stoneDark)
  f(u,y0+.2,x,1.08,.4,1.08,stoneDark)
  f.col(u,y0+.66+3.72,x,.68,7.44,stoneLight)
  for(let k=0;k<8;k++){
   const a=k*PI/4
   f.col(u+cos(a)*.385,y0+4.38,x+sin(a)*.385,.21,7.4,k%2?stone:stoneLight)
  }
  for(const h of [.72,3.45,6.25,7.9])f.col(u,y0+h,x,h<1?.88:h<7?.8:.86,.115,stoneDark)
  f.shape(capProf,u,y0+8.1,x,1,1,1,stoneLight)
  f(u,y0+8.82,x,1.15,.18,1.15,stone)
  block(...point(u,v),.9,.9,axis,'Pilar de Santa María')
 }
}

// Muro de arcada entre dos filas de pilares, con arco ojival y trasdós.
export function arcadeWall(b,i,v0,v1,y0){
 const f=b.frame()
 const halfBay=(v1-v0)/2,vc=(v0+v1)/2
 const half=halfBay-.5,rise=max(1.55,.47*half*2)
 const ay=pointed(half,rise),spring=y0+SPR,top=y0+NAVE_SPRING
 const faceU=i*4.16,aisleU=i*4.74
 const N=22
 function bottom(v){
  const dv=abs(v-vc)
  return dv<=half?spring+ay(v-vc):spring
 }
 // Caras del muro y trasdós del arco.
 for(let j=0;j<N;j++){
  const a=v0+(v1-v0)*j/N,d=v0+(v1-v0)*(j+1)/N
  const ba=bottom(a),bd=bottom(d)
  const shadeA=.8+.18*Math.min(1,(ba-y0)/10),shadeD=.8+.18*Math.min(1,(bd-y0)/10)
  b.quad([[faceU,ba,a],[faceU,bd,d],[faceU,top,d],[faceU,top,a]],chalk,[shadeA,shadeD,1.05,1.05])
  b.quad([[aisleU,ba,a],[aisleU,bd,d],[aisleU,top,d],[aisleU,top,a]],white,[shadeA*.95,shadeD*.95,1,1])
  if(abs(a-vc)<=half){
   const aa=spring+ay(a-vc),dd=spring+ay(d-vc)
   b.quad([[faceU,aa,a],[aisleU,aa,a],[aisleU,dd,d],[faceU,dd,d]],stone,[.64,.58,.66,.72])
  }
 }
 // Arranque de pilastras y molduras del arco en las dos caras.
 for(const [uFace,dir] of [[faceU,-i],[aisleU,i]]){
  for(const s of sides){
   // Sigue la curva desde el centro hasta el arranque.
   for(let j=0;j<14;j++){
    const dv0=half*j/14,dv1=half*(j+1)/14
    const y0a=spring+ay(dv0),y0d=spring+ay(dv1)
    const p0=[uFace+dir*.008,vc+s*dv0],p1=[uFace+dir*.008,vc+s*dv1]
    b.quad([[p0[0],y0a,p0[1]],[p1[0],y0d,p1[1]],[p1[0],y0d+.24,p1[1]],[p0[0],y0a+.24,p0[1]]],
     stoneLight,[.68,.78,.82,.72])
   }
   f(uFace+dir*.08,y0+(SPR)/2,vc+s*(half+.12),.16,SPR,.4,stoneLight)
   f(uFace+dir*.11,y0+SPR-.32,vc+s*(half+.12),.28,.32,.56,stone)
   f(uFace+dir*.11,y0+.16,vc+s*(half+.12),.28,.32,.56,stoneDark)
  }
 }
}

// Arco fajón o toral en un plano transversal v = fijo.
export function transverseArchWall(b,vPos,y0,springH,rise,topH,color=chalk){
 const half=4.0,ay=pointed(half,rise),spring=y0+springH,top=y0+topH
 const th=.29,N=24
 for(let j=0;j<N;j++){
  const a=-half+2*half*j/N,d=-half+2*half*(j+1)/N
  const ba=spring+ay(a),bd=spring+ay(d)
  for(const side of [-1,1]){
   const v=vPos+side*th
   b.quad([[a,ba,v],[d,bd,v],[d,top,v],[a,top,v]],color,[ba<top?.88:.98,bd<top?.88:.98,1,1])
  }
  b.quad([[a,ba,vPos-th],[d,bd,vPos-th],[d,bd,vPos+th],[a,ba,vPos+th]],stone,[.6,.63,.72,.7])
  for(const side of [-1,1])for(const w of [0,.22]){
   const v=vPos+side*(th+.012)
   b.quad([[a,ba+w,v],[d,bd+w,v],[d,bd+w+.24,v],[a,ba+w+.24,v]],stoneLight,[.72,.8,.85,.76])
  }
 }
 // Pilastras adosadas a los pilares.
 for(const i of sides){
  const f=b.frame()
  f(i*3.95,y0+springH/2,vPos,.34,springH,.62,stoneLight)
  f(i*3.95,y0+springH-.3,vPos,.5,.32,.76,stone)
 }
}

// Bóveda de crucería con nervios y terceletes opcionales.
export function ribVault(b,{u0,u1,v0,v1,spring,rise,web,rib,keys=false,star=false,thin=false}){
 const cu=(u0+u1)/2,hu=(u1-u0)/2,cv=(v0+v1)/2,hv=(v1-v0)/2,Ns=8,Nt=10
 const top=(s,t)=>spring+rise*sqrt(Math.max(0,1-Math.min(s*s,t*t)))
 const p=(s,t)=>[cu+s*hu,top(s,t),cv+t*hv]
 for(let j=0;j<Nt;j++)for(let i=0;i<Ns;i++){
  const s0=-1+2*i/Ns,s1=-1+2*(i+1)/Ns,t0=-1+2*j/Nt,t1=-1+2*(j+1)/Nt
  const pts=[p(s0,t0),p(s1,t0),p(s1,t1),p(s0,t1)]
  const val=pts.map(q=>.62+.34*Math.min(1,(q[1]-spring)/rise+(q[0]<cu?.04:0)))
  b.quad(pts,web,val)
 }
 // Nervios diagonales desde las cuatro esquinas a la clave.
 for(const su of sides)for(const sv of sides){
  let prev=p(su,sv)
  for(let k=1;k<=10;k++){
   const q=1-k/10,cur=p(su*q,sv*q)
   b.rod(prev,cur,thin?.11:.16,rib);prev=cur
  }
 }
 // Formerets (bordes de muro).
 for(const s of sides){
  let prev=p(s,-1)
  for(let k=1;k<=10;k++){const cur=p(s,-1+2*k/10);b.rod(prev,cur,.13,rib);prev=cur}
  prev=p(-1,s)
  for(let k=1;k<=10;k++){const cur=p(-1+2*k/10,s);b.rod(prev,cur,.14,rib);prev=cur}
 }
 // Arcos fajones en los bordes t = ±1, más gruesos.
 for(const t of sides){
  let prev=p(-1,t)
  for(let k=1;k<=12;k++){const cur=p(-1+2*k/12,t);b.rod(prev,cur,thin?.15:.22,rib);prev=cur}
 }
 if(star){
  // Terceletes: de los puntos medios de los bordes a la clave.
  for(const t of sides){
   let prev=p(0,t)
   for(let k=1;k<=8;k++){const cur=p(0,t*(1-k/8));b.rod(prev,cur,.1,rib);prev=cur}
  }
  for(const s of sides){
   let prev=p(s,0)
   for(let k=1;k<=8;k++){const cur=p(s*(1-k/8),0);b.rod(prev,cur,.1,rib);prev=cur}
  }
 }
 const f=b.frame()
 if(keys){
  f.orb(cu,spring+rise-.12,cv,.34,.11,.34,keys===true?goldPale:keys)
  f.col(cu,spring+rise-.2,cv,.62,.06,rib)
  for(const su of sides)for(const sv of sides){
   const q=.5,pt=p(su*q,sv*q)
   f.orb(pt[0],pt[1]-.02,pt[2],.12,.05,.12,rib)
  }
 }
}

// Muros perimetrales interiores, pilastras y arcos ciegos de las capillas.
export function outerWalls(b,y0){
 const f=b.frame(),top=y0+15.2,doorV0=9.72,doorV1=13.08,doorTop=y0+5.8
 // Nave del Evangelio (u negativa): dos tramos a los lados del portal.
 for(const [v0,v1] of [[-27.85,doorV0],[doorV1,27.85]])
  f(-10.97,y0+(top-y0)/2,(v0+v1)/2,.24,top-y0,v1-v0,white)
 f(-10.97,y0+(doorTop+top)/2,11.4,.24,top-doorTop,doorV1-doorV0,white)
 // Epístola y testeras.
 f(10.97,y0+(top-y0)/2,0,.24,top-y0,55.7,white)
 f(0,y0+(top-y0)/2,-27.97,21.94,top-y0,.24,white)
 f(0,y0+(top-y0)/2,27.97,21.94,top-y0,.24,white)
 // Zócalo de piedra a lo largo de las naves.
 for(const i of sides){
  for(const [v0,v1] of i<0?[[-27.6,9.5],[13.3,27.6]]:[[-27.6,27.6]])
   f(i*10.82,y0+.32,(v0+v1)/2,.1,.64,v1-v0,stoneDark)
 }
 // Pilastras y arcos ciegos de las capillas laterales.
 const faces=[[-10.85,1], [10.85,-1]]
 for(const [wallU,dir] of faces){
  for(const v of A_ROWS)if(!(wallU<0&&Math.abs(v-11.4)<.1))f(wallU+dir*.12,y0+4.45,v,.28,8.7,.62,stoneLight)
  for(let j=0;j<A_ROWS.length-1;j++){
   if(wallU<0&&(j===3||j===5))continue
   const v0=A_ROWS[j]+.42,v1=A_ROWS[j+1]-.42,vc=(v0+v1)/2,half=(v1-v0)/2,rise=Math.min(2.5,.52*half*2)
   const ay=pointed(half,rise),spring=y0+5.7
   for(const s of sides){
    f(wallU+dir*.09,y0+2.95,vc+s*(half+.08),.18,5.6,.32,stoneLight)
    f(wallU+dir*.13,y0+5.45,vc+s*(half+.08),.26,.34,.44,stone)
    for(let k=0;k<10;k++){
     const a=half*k/10,d=half*(k+1)/10
     const ya=spring+ay(a),yd=spring+ay(d)
     const p0=[wallU+dir*.1,vc+s*a],p1=[wallU+dir*.1,vc+s*d]
     b.quad([[p0[0],ya,p0[1]],[p1[0],yd,p1[1]],[p1[0],yd+.24,p1[1]],[p0[0],ya+.24,p0[1]]],
      stoneLight,[.72,.8,.86,.78])
    }
   }
   // Fondo ligeramente cálido del nicho.
   b.quad([[wallU+dir*.025,y0+.7,v0],[wallU+dir*.025,y0+.7,v1],[wallU+dir*.025,spring+rise,v1],[wallU+dir*.025,spring+rise,v0]],
    ivory,[.85,.85,.97,.97])
  }
 }
 // Cornisa superior.
 for(const i of sides)f(i*10.75,y0+9.3,0,.25,.2,55.5,stoneLight)
}

// Ventanas de la nave central y del presbiterio en el lote emisivo.
export function windows(bw,y0){
 const f=bw.frame()
 function pane(u,y,v,halfW,h,pointedTop=true){
  const col=0xe6f0f4
  if(pointedTop){
   bw.quad([[u,y-h/2,v-halfW],[u,y-h/2,v+halfW],[u,y+h*.3,v+halfW],[u,y+h*.3,v-halfW]],col,[1,1,1,1])
   for(let j=0;j<6;j++){
    const a=PI*j/6,d=PI*(j+1)/6
    bw.quad([[u,y+h*.3,v-halfW],[u,y+h*.3,v+halfW],[u,y+h*.3+h*.35*sin(d),v+halfW*cos(d)],[u,y+h*.3+h*.35*sin(a),v+halfW*cos(a)]],col,[1,1,1,1])
   }
  }else bw.quad([[u,y-h/2,v-halfW],[u,y-h/2,v+halfW],[u,y+h/2,v+halfW],[u,y+h/2,v-halfW]],col,[1,1,1,1])
 }
 // Ventanas sobre las arcadas en la cara hacia la nave central.
 for(const i of sides)for(let j=1;j<C_ROWS.length-1;j++){
  if(C_ROWS[j-1]<-10&&C_ROWS[j]>=0)continue
  const vc=(C_ROWS[j-1]+C_ROWS[j])/2
  pane(i*4.13,y0+12.35,vc,.42,1.45)
 }
 // Ventanas del presbiterio en la cara interior de sus muros y en la testera.
 for(const i of sides)for(const v of [-23.5,-16.2])pane(i*4.22,y0+10.55,v,.42,1.55)
}
