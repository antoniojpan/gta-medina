// Datos ligeros y colisiones del Parque El Caminillo. El parque ocupa una
// explanada verde junto al Paseo de la Feria, frente al Pabellón Barucio
// Caropo. Se define en coordenadas locales (s, d) sobre la recta del Paseo:
// s avanza a lo largo del Paseo y d entra hacia el parque. La geometría
// visual vive en parqueCaminillo.js (paquete diferido).
const A=[-238.5,-1001.4],B=[-132.13,-1054.98]
const DX=B[0]-A[0],DZ=B[1]-A[1],L=Math.hypot(DX,DZ)
const U=[DX/L,DZ/L],N=[-DZ/L,DX/L]
const ANG=Math.atan2(-U[1],U[0])
const D_PARK=3.8
export const parqueToWorld=(s,d)=>[A[0]+U[0]*s+N[0]*(d+D_PARK),A[1]+U[1]*s+N[1]*(d+D_PARK)]
const yawLocal=deg=>{
 const t=deg*Math.PI/180,c=Math.cos(t),s=Math.sin(t)
 const wx=U[0]*c+N[0]*s,wz=U[1]*c+N[1]*s
 return Math.atan2(-wz,wx)
}
const polyLocal=ring=>ring.map(([s,d])=>parqueToWorld(s,d))
const localPolygon=[[0,0],[46,0],[46,29],[0,29]]
// Elementos auxiliares en locales (s,d): se convierten una sola vez.
const localPads=[[22,7,1.6],[30,7,1.8],[38,9,1.5],[27,20,1.5],[33,22,1.8],[40,25,1.5],[42,16,1.6]]
const localPalms=[[4,8,5.5],[9,22,4.8],[14,5,5.2],[3,18,4.7]]
const localTrees=[[18,5,2.5,4.4],[15,24,2.2,4.0],[2,27,2.1,3.8],[44,25,2.0,3.6],[43,6,2.2,4.0]]
const localBushes=[[7,14,1.3],[12.5,18,1.2],[12,26,1.2],[21,27,1.1],[43,13,1.1],[28,3,1.1],[32,3,1.2],[35,27,1.1]]
const localBenches=[[6.5,6,0],[11,11,10],[4,13,0],[31.5,15.5,10],[25,25,175],[32,26,5],[42,20,90]]
const localLamps=[[2.5,2],[42,3],[29,26.5],[44.5,11]]
const localBins=[[21.5,15.5],[39,6.5],[8,10]]
const localPaths=[
 [[9,.5],[9,4],[13,8],[20,11],[27,12.5],[34,12],[36,5],[35,.5]],
 [[20,11],[24,15],[29,18],[35,19],[38,22]],
 [[13,8],[16,13],[18,17]]
]
const localSand=[[17,2],[45,2],[45,27],[17,27]]
const localSign=[4.2,3.2,10]
const localSlide=[24,20],localSwings=[19,22]
export const PARQUE_CAMINILLO={
 center:parqueToWorld(22,15),
 polygon:polyLocal(localPolygon),
 // Tramos sin muro: dos entradas en el lado del Paseo (edge 0, d=0).
 entrances:[{edge:0,from:6/46,to:12/46},{edge:0,from:32/46,to:38/46}],
 wallHeight:.95,wallThickness:.42,postEvery:4.2,
 pads:localPads.map(([s,d,r])=>[...parqueToWorld(s,d),r]),
 palms:localPalms.map(([s,d,h])=>[...parqueToWorld(s,d),h]),
 trees:localTrees.map(([s,d,r,h])=>[...parqueToWorld(s,d),r,h]),
 bushes:localBushes.map(([s,d,r])=>[...parqueToWorld(s,d),r]),
 benches:localBenches.map(([s,d,a])=>[...parqueToWorld(s,d),yawLocal(a)]),
 lamps:localLamps.map(([s,d])=>parqueToWorld(s,d)),
 bins:localBins.map(([s,d])=>parqueToWorld(s,d)),
 sign:{pos:parqueToWorld(localSign[0],localSign[1]),yaw:yawLocal(localSign[2])},
 play:{slide:parqueToWorld(...localSlide),swings:parqueToWorld(...localSwings)},
 paths:localPaths.map(path=>path.map(([s,d])=>parqueToWorld(s,d))),
 sandArea:polyLocal(localSand)
}
function edgeAt(edge,t){
 const ring=PARQUE_CAMINILLO.polygon,a=ring[edge],b=ring[(edge+1)%ring.length]
 return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
}
export function parqueWallRuns(){
 const runs=[],poly=PARQUE_CAMINILLO.polygon
 for(let edge=0;edge<poly.length;edge++){
  const gaps=PARQUE_CAMINILLO.entrances.filter(g=>g.edge===edge).sort((a,b)=>a.from-b.from)
  let t0=0
  for(const g of gaps){
   if(g.from>t0)runs.push({edge,t0,t1:g.from,a:edgeAt(edge,t0),b:edgeAt(edge,g.from)})
   t0=Math.max(t0,g.to)
  }
  if(t0<1)runs.push({edge,t0,t1:1,a:edgeAt(edge,t0),b:edgeAt(edge,1)})
 }
 return runs
}
export function parqueEntrancePoint(i){
 const g=PARQUE_CAMINILLO.entrances[i]||PARQUE_CAMINILLO.entrances[0]
 return parqueToWorld(((g.from+g.to)/2)*46,1.1)
}
function rotated(x,z,w,d,yaw){
 const c=Math.cos(yaw),s=Math.sin(yaw)
 return [[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[x+u*c+v*s,z-u*s+v*c])
}
export function openParquePavement(openPavement){
 openPavement([PARQUE_CAMINILLO.polygon])
}
export function parqueCollision({poly}){
 const label='Parque El Caminillo',P=PARQUE_CAMINILLO
 for(const r of parqueWallRuns()){
  const [ax,az]=r.a,[bx,bz]=r.b,dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz)||1,nx=-dz/len*P.wallThickness/2,nz=dx/len*P.wallThickness/2
  poly([[ax+nx,az+nz],[bx+nx,bz+nz],[bx-nx,bz-nz],[ax-nx,az-nz]],.22,[],true,label)
 }
 for(const [x,z] of P.palms)poly(rotated(x,z,.85,.85,0),.15,[],true,label)
 for(const [x,z] of P.trees)poly(rotated(x,z,.8,.8,0),.15,[],true,label)
 for(const [x,z] of P.bushes)poly(rotated(x,z,.55,.55,0),.1,[],true,label)
 for(const [x,z,a] of P.benches)poly(rotated(x,z,1.85,.58,a),.15,[],true,label)
 for(const [x,z] of P.lamps)poly(rotated(x,z,.42,.42,0),.1,[],true,label)
 for(const [x,z] of P.bins)poly(rotated(x,z,.55,.55,0),.1,[],true,label)
 poly(rotated(P.sign.pos[0],P.sign.pos[1],1.5,.25,P.sign.yaw),.12,[],true,label)
 for(const [dx,dz] of [[-1,-1],[1,-1],[1,1],[-1,1]])
  poly(rotated(P.play.slide[0]+dx*.9,P.play.slide[1]+dz*.9,.35,.35,0),.1,[],true,label)
 for(const [dx,dz] of [[-1.6,-.9],[1.6,-.9],[-1.6,.9],[1.6,.9]])
  poly(rotated(P.play.swings[0]+dx,P.play.swings[1]+dz,.35,.35,0),.1,[],true,label)
}
