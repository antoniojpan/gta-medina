// Torre de Doña Blanca: torre medieval desmochada de planta cuadrada, junto a
// la fachada sur de la Iglesia Mayor y al atrio de Santa María (Calle Cilla).
// El centro se apoya en la coordenada del lugar y en la ortofoto: la torre
// queda adosada a la iglesia, dentro del atrio. La planta y la altura son
// aproximadas (unos 6,7 m de lado en la base, 5,9 m arriba y 15,2 m de alto).
// Datos ligeros: colisiones al arrancar y geometría visual diferida.
const CENTER=[177.7,-128.3]
const ROTATION=-0.755
const HALF=3.35
const TOP_HALF=2.95
const HEIGHT=15.2
const C=Math.cos(ROTATION),S=Math.sin(ROTATION)
const U=[C,-S],V=[S,C]
function corner(su,sv,half){
 return [
  +(CENTER[0]+su*half*U[0]+sv*half*V[0]).toFixed(2),
  +(CENTER[1]+su*half*U[1]+sv*half*V[1]).toFixed(2)
 ]
}
export const TORRE_BLANCA={
 center:CENTER,rotation:ROTATION,half:HALF,topHalf:TOP_HALF,height:HEIGHT,
 ring:[corner(-1,-1,HALF),corner(1,-1,HALF),corner(1,1,HALF),corner(-1,1,HALF)],
 topRing:[corner(-1,-1,TOP_HALF),corner(1,-1,TOP_HALF),corner(1,1,TOP_HALF),corner(-1,1,TOP_HALF)]
}
export const torreBlancaDestination=['Torre de Doña Blanca',160,-143.5]
function inRing(ring,x,z){
 let hit=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [ax,az]=ring[i],[bx,bz]=ring[j]
  if((az>z)!==(bz>z)&&x<ax+(bx-ax)*(z-az)/(bz-az))hit=!hit
 }
 return hit
}
export function onTorreBlanca(x,z){
 return inRing(TORRE_BLANCA.ring,x,z)
}
export function torreBlancaPick(x,z){
 if(onTorreBlanca(x,z))return torreBlancaDestination
 if(Math.hypot(x-CENTER[0],z-CENTER[1])<5.2)return torreBlancaDestination
 return null
}
export function torreBlancaMap(c,line){
 line(TORRE_BLANCA.ring)
 c.fillStyle='#8c755b';c.fill()
 c.strokeStyle='#5b4837';c.lineWidth=.32;c.stroke()
 line(TORRE_BLANCA.topRing)
 c.strokeStyle='#b8a288';c.lineWidth=.18;c.stroke()
}
export function torreBlancaCollision({poly}){
 poly(TORRE_BLANCA.ring,.47,[],true,'Torre de Doña Blanca')
}
