// Datos ligeros y colisiones del Parque del Caminillo. El parque ocupa el
// polígono OSM 186300248 (0,67 ha) junto al Arco de la Pastora y la Plaza del
// Punto, entre la Avenida del Mar (oeste) y la Avenida de Pascual Cervera
// (este). La geometría visual vive en parqueCaminillo.js (paquete diferido).
export const PARQUE_CAMINILLO={
 center:[-125.75,-590.74],
 polygon:[
  [-115.04,-489.84],[-87.1,-593.8],[-96.17,-616.87],[-101.13,-616.09],
  [-103.94,-621.76],[-108.57,-623.37],[-113.74,-633.91],[-118.66,-647.69],
  [-122.12,-657.38],[-143.4,-649.29],[-169.33,-639.47],[-177.6,-636.22],
  [-137.98,-563.16],[-126.73,-540.37],[-121.73,-514.9],[-122.79,-491.63],
  [-120.75,-488.69],[-117.78,-488.42]
 ],
 // Huecos del murete: entrada sur (Plaza del Punto), este (Av. Pascual
 // Cervera) y oeste (Av. del Mar).
 gaps:[
  {edge:15,from:.25,to:1},{edge:16,from:0,to:1},{edge:17,from:0,to:.6},
  {edge:0,from:.55,to:.63},{edge:11,from:.43,to:.51}
 ],
 entrances:[[-118.5,-493],[-100.08,-553.4],[-156.42,-601.02]],
 wallHeight:.95,wallThickness:.42,postEvery:5,
 // Zona de juegos sobre arena, en la mitad oriental del parque.
 sandArea:[
  [-110,-556],[-99,-559],[-95,-570],[-91,-584],[-91,-596],
  [-96,-610],[-103,-613],[-110,-607],[-112,-595],[-108,-580]
 ],
 pads:[
  [-104,-565,1.5],[-98,-574,1.7],[-104,-584,1.5],[-96,-590,1.6],
  [-100,-601,1.7],[-108,-597,1.3],[-102,-607,1.4]
 ],
 palms:[[-121,-528,5.4],[-108,-543,4.9],[-128,-563,5.2],[-135,-590,5.4]],
 trees:[[-136,-575,2.4,4.4],[-155,-615,2.2,4],[-150,-633,2.3,4.2],[-165,-630,2,3.8],[-121,-612,2.1,3.8]],
 bushes:[[-119.8,-517,1.1],[-106,-532,1.2],[-128,-548,1.1],[-128,-585,1.2],[-150,-605,1.1],[-112,-620,1.1],[-122,-640,1.1],[-144,-642,1.2]],
 benches:[
  [-120,-513,1.5708],[-112,-535,1.5708],[-120,-560,1.5708],[-127,-579,1.5708],
  [-121,-599,1.5708],[-142,-615,1.5708],[-153,-638,1.5708]
 ],
 lamps:[[-113,-527],[-110,-547],[-132,-600],[-137,-630]],
 bins:[[-114,-522],[-106,-548],[-139,-645]],
 sign:{pos:[-111.5,-512],yaw:1.2},
 play:{slide:[-108,-573],swings:[-94.5,-602]},
 links:[
  [[-92.61,-548.16],[-91.73,-551.24],[-101.56,-554.04],[-102.44,-550.96]],
  [[-163.55,-601],[-163.14,-597.82],[-154.79,-598.91],[-155.21,-602.09]]
 ],
 paths:[
  [[-118.5,-493],[-118.2,-505],[-116.5,-520],[-115.5,-538],[-116.5,-556],[-119.5,-574],[-124.5,-592],[-130.5,-608],[-138.5,-624],[-145,-636],[-147,-641]],
  [[-116,-550],[-108,-552],[-100.08,-553.4],[-93.17,-549.7]],
  [[-124.5,-592],[-140,-597],[-156.42,-601.02],[-163.35,-599.41]]
 ]
}
function edgeAt(edge,t){
 const ring=PARQUE_CAMINILLO.polygon,a=ring[edge],b=ring[(edge+1)%ring.length]
 return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
}
export function parqueWallRuns(){
 const runs=[],poly=PARQUE_CAMINILLO.polygon
 for(let edge=0;edge<poly.length;edge++){
  const gaps=PARQUE_CAMINILLO.gaps.filter(g=>g.edge===edge).sort((a,b)=>a.from-b.from)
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
 return PARQUE_CAMINILLO.entrances[i]||PARQUE_CAMINILLO.entrances[0]
}
export function parqueContains(x,z){
 const ring=PARQUE_CAMINILLO.polygon
 let hit=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [xi,zi]=ring[i],[xj,zj]=ring[j]
  if((zi>z)!==(zj>z)&&x<xi+(xj-xi)*(z-zi)/(zj-zi))hit=!hit
 }
 return hit
}
function rotated(x,z,w,d,yaw){
 const c=Math.cos(yaw),s=Math.sin(yaw)
 return [[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[x+u*c+v*s,z-u*s+v*c])
}
export function openParquePavement(openPavement){
 openPavement([PARQUE_CAMINILLO.polygon])
 for(const link of PARQUE_CAMINILLO.links)openPavement([link])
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
