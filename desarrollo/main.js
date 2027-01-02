import {gradeSantiago,terraceFloor} from './rasanteSantiago.js'
import {santiagoParking} from './plazuelaSantiago.js'
import {santiagoFloor,santiagoMap,santiagoRoom,santiagoVisits,santiagoDestination,southView,santiagoSquare,squareView,patioVisit} from './plantaSantiago.js'
import {buildCastle,gradeCastle,castleViews} from './castillo.js'
import {buildStreets,kerbRise,infill} from './calzadas.js'
import {junctionRings,alamedaRoadRings} from './anillos.js'
import {buildSantiago,santiagoRing,santiagoTower,onSantiago} from './santiago.js'
import {buildAlamo,alamoDestination,gradeAlamo,alamoRoof,alamoPaving,alamoFront} from './alamo.js'
import {buildPastora,gradePastora,saladaFloor,saladaPaving,pastoraHouses,showDestination,saladaView,fuenteDestination,arcoPastoraDestination,onArco,arcoMap} from './pastora.js'
import {gradeMuro} from './rasanteMuro.js'
import {gradeCallesJerez} from './rasanteJerez.js'
import {buildScooter} from './patinete.js'
import {musulmanesDestination,musulmanesRoadIds,musulmanesFront,musulmanesPaving,buildMusulmanes} from './musulmanes.js'
import {mayorView,mayorMap,mayorFloor,buildSquare} from './plazaMayor.js'
import {buildMayor,garden,subida,atrio} from './mayor.js'
import {point as mayorPoint,mayorInsideFloor,mayorRoom,mayorVisits,mayorInteriorDestination,mayorInteriorMap,mayorFootprint,openRects as mayorOpenRects,excavateMayor} from './plantaMayor.js'
import {mayorInteriorCollision} from './colisionMayor.js'
import {registeredPackage,loadPackage} from './paquetes.js'
import {buildBelen,belenPaving,gradeVictoria} from './belen.js'
import {atahonaDestination,umbrellaDestination,atahonaFront,atahonaRoof,atahonaPaving,underUmbrellas,buildAtahona} from './atahona.js'
import {stairId,porch,roofLevel,arrierosDestination,arrierosRings,stepPoint,stairSurface,lowerGround,customFront,buildArrieros} from './arrieros.js'
import {outfits,traders,createJournal,missionStore,bindPeople,TOTAL_PREGUNTAS,PREGUNTAS} from './misiones.js'
import {NIVEL_1,NIVELES,nivelActual} from './nivelesDatos.js'
import {CIUDADANOS} from './ciudadanos.js'
import {shopFronts,buildNeighbors} from './recados3d.js'
import {buildSanJuan,sanJuanRings,sanJuanPedestrian} from './sanjuan.js'
import {monasteryRing,monasteryLamp,monasteryPoint,monasteryDestination,onMonastery,monasteryMap,buildMonastery} from './monjas.js'
import {victoriaDestination,victoriaPoint,victoriaMap,onVictoria,cruzPavement,buildVictoria} from './victoria.js'
import {victoriaFloor,victoriaRoom,victoriaVisits,victoriaInteriorDestination,victoriaInteriorMap,openRects as victoriaOpenRects,excavateVictoria} from './plantaVictoria.js'
import {marketPatio,marketPoint,marketHeading,hitsMarketLintel,marketDestination,marketFloor,marketMap,buildMarket} from './mercado.js'
import {parking,vehicle,traffic,outline,covers,local,drive,collision} from './coches.js'
import {lighting,lit,windowPane} from './luz.js'
import {plazaStone,townHall,promenade,frontage} from './alameda.js'
import * as T from 'three'
import {mapView,mapPoint,roadAliases,directory,searchBox,profile,createGuide,createPin} from './callejero.js'
import relief from './relieve.json'
import {buildPunto,gradePunto,puntoParking,puntoRoads,puntoPaving,puntoWalk,puntoView,moeveView,puntoMap} from './punto.js'
import {casasDescalzas,plazaDescalzas,apronsDescalzas,corredor,explanada,plazoletaSol,apronSol,apronWB,escaleraSol,plazuelaDescalzas,conventoDescalzas,puertaDelSol,descalzasStreetName,descalzasMap,buildDescalzas,descalzasFloor,gradeDescalzasSol} from './descalzas.js'
import {PRIMARY_SLOT,DEV_SLOT,SLOT_IDS,SLOT_NAMES,SAVE_VERSION,CANONICAL_URL,LEGACY_POSE_KEY,slotKey,loadSlot,saveToSlot,writeSlot,deleteSlot,listSlots,makeSave,migrateSave,summarizeSave,formatAgo,encodeSaveCode,decodeSaveCode,extractCode,requestPersistence} from './guardado.js'
import {houses as rawHouses,roads as baseRoads,bounds,paving as streets,plazas,parks,monuments,walls} from './barrio.json'
import {MURALLA_ROADS,MURALLA_CASAS as MURALLA_CASAS_1492,MURALLA_LABELS,MURALLA_TRAZADO as MURALLA_TRAZADO_1492,puertaJerez,postiguillo,puertaCarniceria,distanciaMuralla} from './murallaDatos.js'
import {TORRE_BLANCA,torreBlancaDestination,torreBlancaMap,torreBlancaCollision,torreBlancaPick} from './torreBlancaDatos.js'
import {openMurallaPavement,murallaCollision} from './colisionMuralla.js'
import {murallaMap} from './murallaMap.js'
import {openMolinoPavement,molinoCollision,MOLINO} from './colisionMolino.js'
import {openParquePavement,parqueCollision,PARQUE_CAMINILLO,parqueEntrancePoint,parqueContains} from './colisionParqueCaminillo.js'
import {CALLES_JEREZ_ROADS,CALLES_JEREZ_PAVING,openCallesJerezPavement} from './callesJerezDatos.js'
import {CASAS_JEREZ,casasJerezCollision} from './casasJerezDatos.js'
import {openSJDPavement,sjdCollision} from './colisionSanJuanDios.js'
import {SJD_PLAZA,SJD_PAVING,SJD_CENTER,iglesiaSJDDestination,institutoSJDDestination,sjdMap,sjdPick,sjdStreetName} from './sjdDatos.js'
import {showPerfPanel,mark,measure} from './perf.js'
// Modo desarrollador (?dev=1[&nivel=N]): se evalúa antes de crear el estado de
// guardado para que la sesión de depuración use la ranura dev y no la partida
// principal. Sin ?dev=1, devMode queda en false y no se activa nada.
function parseDevQuery(search){
 let params
 try{params=new URLSearchParams(String(search||'').replace(/^\?/,''))}catch{return {activo:false,nivel:0}}
 const flag=params.get('dev')
 const activo=params.has('dev')&&(flag==='1'||flag===''||flag==='true')
 const raw=Number(params.get('nivel'))
 const nivel=Number.isInteger(raw)&&raw>=1&&raw<=NIVELES.length?raw:0
 return {activo,nivel:activo?nivel:0}
}
const devQuery=parseDevQuery(typeof location!=='undefined'?location.search:'')
const devMode=devQuery.activo
let currentSlot=devMode?DEV_SLOT:PRIMARY_SLOT
// Viaje al tiempo (nivel 10, Medina Sidonia 1492). Se desbloquea al completar
// el nivel 9 y la entrada está en el Arco de la Pastora / Fuente Salada.
const VIAJE_1492={x:-61.2,z:-392.2,r:8,anio:1492}
// Recinto amurallado de 1492: el trazado de la muralla urbana más el pequeño
// arrabal en torno a la ermita de Santiago. Fuera de ahí solo hay campos.
const CIRCUITO_1492=MURALLA_TRAZADO_1492.circuito
const ARRABAL_SANTIAGO_1492={x:-184.19,z:-254.81,r:55}
function enPoligono1492(x,z,ring){
 let hit=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [xi,zi]=ring[i],[xj,zj]=ring[j]
  if((zi>z)!==(zj>z)&&x<xi+(xj-xi)*(z-zi)/(zj-zi))hit=!hit
 }
 return hit
}
function enRecinto1492(x,z){
 return enPoligono1492(x,z,CIRCUITO_1492)||hypot(x-ARRABAL_SANTIAGO_1492.x,z-ARRABAL_SANTIAGO_1492.z)<ARRABAL_SANTIAGO_1492.r
}
let en1492=false
let oldHouseIds1492=[]
let portalSprite=null
let oldHouseMesh=null
let oldIglesiaMesh=null
let houseMesh=null
let timeBefore1492=null
const houseDetailMeshes=[]
let cableMesh=null,numbersMesh=null
const streetSigns=[]
// Piezas y objetos de la Medina actual que se ocultan en 1492. hideIn1492()
// envuelve las construcciones modernas (casas actuales, Ayuntamiento,
// Alameda, plaza de Abastos, conventos posteriores...): marca con bandera las
// piezas de meshData y los hijos directos de scene añadidos durante la llamada.
let hidePiece=false
const hiddenSceneObjects=[]
function hideIn1492(fn){
 const before=scene.children.length,prev=hidePiece
 hidePiece=true
 try{return fn()}finally{
  hidePiece=prev
  for(let i=before;i<scene.children.length;i++){
   const o=scene.children[i]
   if(!o)continue
   o.userData.ocultoEn1492=true;o.visible=!en1492;hiddenSceneObjects.push(o)
  }
 }
}
const roads=[...baseRoads,...puntoRoads,...CALLES_JEREZ_ROADS]
const namedRoads=[...roads,...MURALLA_ROADS]
// La huella 683 es una pequeña instalación en el anillo, no una casa.
// El antiguo convento-hospital y su iglesia se modelan en San Juan de Dios:
// se retiran las huellas parciales del Catastro 670 y el cobertizo 671.
const houses=pastoraHouses(rawHouses).filter(h=>h[4]!==683&&h[4]!==670&&h[4]!==671).concat(casasDescalzas)
const $=s=>document.getElementById(s),{sin,cos,hypot,PI,abs,round,floor,max,min,atan2}=Math,clamp=(n,a,b)=>min(b,max(a,n)), V=T.Vector3
mark('inicio')
let seed=7307; const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[floor(rand()*a.length)]
const scene=new T.Scene(),cam=new T.PerspectiveCamera(63,1,.09,1150)
const canvas=$('view'),gl=canvas.getContext('webgl2',{antialias:true,alpha:false})
if(!gl){$('loading').innerHTML='Este juego necesita WebGL 2.<br>Prueba a abrirlo con Chrome o Firefox y aceleración gráfica.';throw Error('WebGL2')}
const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false
scene.background=new T.Color(0x8fc7f2);scene.fog=new T.FogExp2(0xd4e6f7,.0032)
let sun=new T.DirectionalLight(0xfff2dc,2.45)
sun.castShadow=true;sun.shadow.mapSize.set(1536,1536)
Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,near:1,far:240});sun.shadow.normalBias=.035;sun.shadow.bias=-.0002
scene.add(sun,sun.target)
const sources=[],bulbs=new Map()
// MDT02. The outer landscape shares the boundary vertices of the 2 m grid.
const {center:[cxDEM,czDEM],half,step:spacing,margin,outerStep,altitude}=relief
const core=half*2/spacing,size=core+2*margin+1
const elevations=(()=>{
 const bytes=Uint8Array.from(atob(relief.cm),c=>c.charCodeAt(0)),data=new DataView(bytes.buffer)
 if(bytes.length!==size*size*2)throw Error('Malla de elevaciones incompleta')
 return Float32Array.from({length:size*size},(_,i)=>data.getInt16(i*2,true)/100)
})()
function gridCoord(d){
 const t=clamp(d,-half,half)
 return clamp(margin+(t+half)/spacing+(d-t)/outerStep,0,size-1)
}
const elevationIndex=(x,z)=>gridCoord(x-cxDEM)+size*gridCoord(z-czDEM)
function limitElevation(x,z,limit){
 const k=elevationIndex(x,z)
 elevations[k]=min(elevations[k],limit)
}
lowerGround(limitElevation,spacing)
gradePastora((x,z,y)=>{elevations[elevationIndex(x,z)]=y},height,spacing)
gradeAlamo(limitElevation,height,spacing)
gradePunto((x,z,y)=>{elevations[elevationIndex(x,z)]=y},height,spacing)
gradeVictoria(limitElevation,spacing)
gradeCastle(limitElevation,spacing)
gradeSantiago((x,z,y)=>{elevations[elevationIndex(x,z)]=y},height,spacing)
gradeDescalzasSol((x,z,y)=>{elevations[elevationIndex(x,z)]=y},height,spacing)
gradeMuro((x,z,y)=>{elevations[elevationIndex(x,z)]=y},height,spacing)
gradeCallesJerez((x,z,y)=>{elevations[elevationIndex(x,z)]=y},height,spacing)
function height(x,z){
 // Same SW–NE diagonal as PlaneGeometry. Bilinear interpolation would cut through the pavement.
 const u=gridCoord(x-cxDEM),v=gridCoord(z-czDEM),i=min(size-2,floor(u)),j=min(size-2,floor(v))
 const k=j*size+i,f=u-i,g=v-j,h=elevations
 return f+g<=1?h[k]*(1-f-g)+h[k+1]*f+h[k+size]*g:
  h[k+size+1]*(f+g-1)+h[k+size]*(1-f)+h[k+1]*(1-g)
}
const [west,north,east,south]=bounds
const W=(east-west)*2+3,H=(south-north)*2+3
const idx=(x,z)=>round((x-west)*2)+1+W*(round((z-north)*2)+1)
const eastOf=k=>west+(k%W-1)/2,southOf=k=>north+(floor(k/W)-1)/2
const inside=(x,z)=>x>=west&&x<=east&&z>=north&&z<=south
// Half-metre cells. Fill the same even-odd polygon used by both maps.
const grid=new Uint8Array(W*H).fill(1),solidGrid=new Uint8Array(W*H)
// Zonas transitables de los niveles desbloqueados. Se calcula sobre la misma
// rejilla de medio metro que usa el peatón; el resto de la ciudad queda
// cerrado hasta que se completen las preguntas del nivel anterior.
const zonaGrid=new Uint8Array(W*H)
function fillZone(ring){
 const maxK=Math.floor((south-north)*2+1e-9),zs=ring.map(p=>p[1])
 const k0=Math.max(0,Math.ceil((Math.min(...zs)-north)*2-1e-9))
 const k1=Math.min(maxK,Math.floor((Math.max(...zs)-north)*2+1e-9))
 for(let k=k0;k<=k1;k++){
  const z=north+k*.5,cuts=[]
  for(let i=0;i<ring.length;i++){
   const [ax,az]=ring[i],[bx,bz]=ring[(i+1)%ring.length]
   if((az>z)!==(bz>z))cuts.push(ax+(z-az)*(bx-ax)/(bz-az))
  }
  if(cuts.length<2)continue
  cuts.sort((a,b)=>a-b)
  const base=W*(k+1)
  for(let j=0;j+1<cuts.length;j+=2){
   const s=Math.max(1,Math.ceil(cuts[j]*2)-2*west+1),e=Math.min(W-1,Math.ceil(cuts[j+1]*2)-2*west+1)
   if(e>s)zonaGrid.fill(1,base+s,base+e)
  }
 }
}
function levelRings(level){
 if(!level)return []
 return [...(level.polygon?[level.polygon]:[]),...(level.polygons||[])]
}
let openLevelIds=[NIVEL_1.id]
// Al completar el nivel 9 se abre todo el mapa: la máscara deja de limitar y
// cualquier calle transitable de la ciudad queda accesible.
let fullMapOpen=false
function applyZoneLevels(ids,full=false){
 zonaGrid.fill(full?1:0)
 if(full)return
 for(const id of ids){
  const level=NIVELES.find(n=>n.id===id)
  for(const ring of levelRings(level))fillZone(ring)
 }
}
applyZoneLevels(openLevelIds)
function openPavement(rings,clearSolid=false){
 // Agrupar aristas por filas de la rejilla: antes se recorrían todos los
 // segmentos en cada una de las 2.805 filas de medio metro.
 const maxK=Math.floor((south-north)*2+1e-9),rows=new Map()
 for(const p of rings)for(let i=0;i<p.length;i++){
  const [x,a]=p[i],[u,b]=p[(i+1)%p.length]
  if(a===b)continue
  const lo=Math.min(a,b),hi=Math.max(a,b)
  const k0=Math.max(0,Math.ceil((lo-north)*2-1e-9)),k1=Math.min(maxK+1,Math.ceil((hi-north)*2-1e-9))
  for(let k=k0;k<k1;k++){
   let arr=rows.get(k)
   if(!arr)rows.set(k,arr=[])
   arr.push(x,a,u,b)
  }
 }
 for(const [k,edges] of rows){
  const z=north+k*.5,cuts=[]
  for(let i=0;i<edges.length;i+=4){
   const x=edges[i],a=edges[i+1],u=edges[i+2],b=edges[i+3]
   if((a>z)!==(b>z))cuts.push(x+(z-a)*(u-x)/(b-a))
  }
  if(cuts.length<2)continue
  cuts.sort((a,b)=>a-b)
  const base=W*(k+1)
  for(let i=0;i+1<cuts.length;i+=2){
   const s=Math.max(1,Math.ceil(cuts[i]*2)-2*west+1),e=Math.min(W-1,Math.ceil(cuts[i+1]*2)-2*west+1)
   if(e>s){grid.fill(0,base+s,base+e);if(clearSolid)solidGrid.fill(0,base+s,base+e)}
  }
 }
}
openPavement(streets)
openPavement(infill)
openPavement(sanJuanRings)
for(const ring of [...arrierosRings,...atahonaPaving,...belenPaving,...subida,atrio,...musulmanesPaving,...saladaPaving,alamoPaving,puntoPaving,...puntoWalk])openPavement([ring])
// Sumar la franja peatonal hasta la fachada este antes de cerrar las huellas
// de Catastro y los obstáculos. La calzada de los coches sigue igual.
openPavement([cruzPavement])
openPavement([plazaDescalzas])
for(const apron of apronsDescalzas)openPavement([apron])
openPavement([corredor])
openPavement([explanada])
openPavement([plazoletaSol])
openPavement([apronSol])
openPavement([apronWB])
openPavement([escaleraSol])
openMurallaPavement(openPavement)
openMolinoPavement(openPavement)
openSJDPavement(openPavement)
openParquePavement(openPavement)
openCallesJerezPavement(openPavement)
// Interior de Santa María: nave, capillas, crucero, presbiterio y túnel del portal.
for(const [u0,v0,u1,v1] of mayorOpenRects)
 openPavement([[[u0,v0],[u1,v0],[u1,v1],[u0,v1]].map(([u,v])=>mayorPoint(u,v))])
// La máscara de calles termina en la verja. Abrir únicamente el área pública.
for(let x=-43;x<=-12;x+=.5)for(let z=-79;z<=-48;z+=.5)
 if(marketFloor(x,z)!==null)grid[idx(x,z)]=0
let castle
function surface(x,z){
 const insideMayorFloor=mayorInsideFloor(x,z)
 if(insideMayorFloor!==null)return insideMayorFloor-.045
 const vFloor=victoriaFloor(x,z)
 if(vFloor!==null)return vFloor-.045
 const church=santiagoFloor(x,z)??terraceFloor(x,z)
 if(church!==null)return church-.045
 const deck=castle?.floor(x,z)
 if(deck!=null)return deck-.045
 const salada=saladaFloor(x,z)
 if(salada!==null)return salada-.045
 const sol=descalzasFloor(x,z)
 if(sol!==null)return sol-.045
 const landing=mayorFloor(x,z)
 if(landing!==null)return landing-.045
 const stairs=stairSurface(x,z,height)
 if(stairs!==null)return stairs-.045
 const floor=marketFloor(x,z)
 return floor===null?height(x,z):floor-.045
}
function poly(p,pad=.47,holes=[],fixed=true,name){
 if(fixed)lanes.boundary(p,name)
 const rings=[p,...holes],pad2=pad*pad
 // Banda de holgura alrededor de cada arista.
 for(const ring of rings)for(let i=0;i<ring.length;i++){
  const [ax,az]=ring[i],[bx,bz]=ring[(i+1)%ring.length]
  const minX=Math.min(ax,bx)-pad,maxX=Math.max(ax,bx)+pad
  const minZ=Math.min(az,bz)-pad,maxZ=Math.max(az,bz)+pad
  const c0=Math.max(1,Math.ceil((minX-west)*2+1)),c1=Math.min(W-2,Math.floor((maxX-west)*2+1))
  const r0=Math.max(1,Math.ceil((minZ-north)*2+1)),r1=Math.min(H-2,Math.floor((maxZ-north)*2+1))
  const ux=bx-ax,uz=bz-az,den=ux*ux+uz*uz||1
  for(let r=r0;r<=r1;r++){
   const z=north+(r-1)/2,base=W*r
   for(let cc=c0;cc<=c1;cc++){
    const x=west+(cc-1)/2,t=clamp(((x-ax)*ux+(z-az)*uz)/den,0,1)
    if((ax+t*ux-x)**2+(az+t*uz-z)**2<pad2){grid[base+cc]=1;if(fixed)solidGrid[base+cc]=1}
   }
  }
 }
 // Interior por barrido de filas, con las intersecciones de todos los anillos.
 let xs=[],zs=[]
 for(const [x,z] of p){xs.push(x);zs.push(z)}
 const minZ=Math.min(...zs),maxZ=Math.max(...zs)
 const k0=Math.max(0,Math.ceil((minZ-north)*2-1e-9)),k1=Math.min(Math.floor((south-north)*2+1e-9),Math.floor((maxZ-north)*2+1e-9))
 if(k0<=k1){
  // Filas activas: reutiliza el mismo criterio par-impar de los anillos.
  for(let k=k0;k<=k1;k++){
   const z=north+k*.5,cuts=[]
   for(const ring of rings)for(let i=0;i<ring.length;i++){
    const [ax,az]=ring[i],[bx,bz]=ring[(i+1)%ring.length]
    if((az>z)!==(bz>z))cuts.push(ax+(z-az)*(bx-ax)/(bz-az))
   }
   if(cuts.length<2)continue
   cuts.sort((a,b)=>a-b)
   const base=W*(k+1)
   for(let j=0;j+1<cuts.length;j+=2){
    const s=Math.max(1,Math.ceil(cuts[j]*2)-2*west+1),e=Math.min(W-1,Math.ceil(cuts[j+1]*2)-2*west+1)
    if(e>s){grid.fill(1,base+s,base+e);if(fixed)solidGrid.fill(1,base+s,base+e)}
   }
  }
 }
}
function block(x,z,w,d,a=0,name){
 const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+i*w/2*cos(a)+j*d/2*sin(a),z-i*w/2*sin(a)+j*d/2*cos(a)])
 poly(corners,.47,[],true,name)
}
const rawFree=(x,z)=>inside(x,z)&&!grid[idx(x,z)]
const inZone=(x,z)=>inside(x,z)&&!!zonaGrid[idx(x,z)]
const free=(x,z)=>rawFree(x,z)&&inZone(x,z)
const mat=new T.MeshLambertMaterial({side:T.DoubleSide}),unit=new T.BoxGeometry(),ball=new T.DodecahedronGeometry(1,0),tube=new T.CylinderGeometry(.5,.5,1,10),cone=new T.CylinderGeometry(.05,.5,1,10),meshData=new Map(),tmp=new T.Object3D()
function piece(g,x,y,z,w,h,d,c,a=0,tilt=0,roll=0){
 tmp.position.set(x,y,z);tmp.rotation.set(tilt,a,roll,'YXZ');tmp.scale.set(w,h,d);tmp.updateMatrix()
 // Los cristales emisivos comparten un lote por tipo, sin duplicar la geometría.
 const kind=c.kind
 const key=kind||[floor(x/36),floor(z/36),g.id].join('/')
 if(kind){
  if(kind==='lantern'||kind==='sconce'||kind==='shop')sources.push({x,y,z,kind})
  c=c.color
 }
 if(!meshData.has(key))meshData.set(key,{g,arr:[],kind})
 meshData.get(key).arr.push([tmp.matrix.clone(),new T.Color(c),hidePiece])}
const box=(...a)=>piece(unit,...a),orb=(x,y,z,w,h,d,c)=>piece(ball,x,y,z,w,h,d,c,rand()*6),cyl=(x,y,z,w,h,c)=>piece(tube,x,y,z,w,h,w,c)
function frame(x,z,a,y=height(x,z)){return(u,v,f,w,h,d,c,roll=0)=>box(x+cos(a)*u+sin(a)*f,y+v,z-sin(a)*u+cos(a)*f,w,h,d,c,a,0,roll)}
const cream=0xfbf7ee,iron=0x1d2022,clay=0xc45c38,stone=0xc4996f,ink=0x202b31,green=0x2c4a3b,ochre=0xd6a23e
function paintTex(size,draw,repeat){let e=document.createElement('canvas');e.width=e.height=size;let ctx=e.getContext('2d');draw(ctx);let t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat,repeat);t.anisotropy=4;return t}
function paving(plaza){
 return paintTex(512,c=>{
 if(plaza){c.fillStyle='#e0d6c4';c.fillRect(0,0,512,512)}else{c.fillStyle='#d9ceba';c.fillRect(0,0,512,512)}
 let y=0,row=0
 while(y<512){
  let h=plaza?58:38+(row%4===0?8:0)
  let x=-(row%2)*(plaza?29:22)
  while(x<512){
   let w=(plaza?86:46)+rand()*(plaza?46:44)
   let l=(plaza?78:79)+rand()*8
   c.fillStyle='hsl('+(36+rand()*10)+' '+(16+rand()*9)+'% '+(l+rand()*4)+'%)'
   c.fillRect(x+1.4,y+1.4,w-2.8,h-2.8)
   c.fillStyle='#fffaf0a6';c.fillRect(x+2,y+2,w-4,1.5)
   c.fillStyle='#7a6a5624';c.fillRect(x+2,y+h-3,w-4,1.7)
   if(rand()<.12){c.fillStyle='#8a7b6626';c.fillRect(x+4,y+4,w*.45,h*.4)}
   x+=w
  }
  y+=h;row++
 }
 if(plaza){c.strokeStyle='#c2b59f';c.lineWidth=3;c.strokeRect(2,2,508,508)}
 for(let i=0;i<14000;i++){c.fillStyle=rand()<.5?'#fff7e34a':'#5b4a3520';c.fillRect(rand()*512,rand()*512,1.6+rand()*1.6,1.2+rand()*1.2)}
 for(let i=0;i<26;i++){let px=rand()*512,py=rand()*512,r=14+rand()*42;c.fillStyle='#7d6a5220';c.beginPath();c.ellipse(px,py,r,r*.7,rand()*3,0,6.3);c.fill()}
 },1)
}
const pathTex=paving(false),plazaTex=paving(true)
const junctionTex=(()=>paintTex(512,c=>{
 c.fillStyle='#7c807b';c.fillRect(0,0,512,512)
 let y=0,row=0
 while(y<512){
  let h=16,x=-(row%2)*11
  while(x<512){
   let w=22+rand()*6,l=46+rand()*12
   c.fillStyle='hsl('+(190+rand()*40)+' '+(3+rand()*6)+'% '+(l+rand()*5)+'%)'
   c.fillRect(x+1,y+1,w-2,h-2)
   x+=w
  }
  y+=h;row++
 }
 c.fillStyle='#c2beb0';for(let k=0;k<512;k+=256){c.fillRect(0,k,512,8);c.fillRect(k,0,8,512)}
 c.fillStyle='#8c8a80';for(let k=0;k<512;k+=256){c.fillRect(0,k+8,512,2);c.fillRect(k+8,0,2,512)}
 for(let i=0;i<12000;i++){c.fillStyle=rand()<.5?'#ffffff14':'#00000016';c.fillRect(rand()*512,rand()*512,2,2)}
 for(let i=0;i<26;i++){let px=rand()*512,py=rand()*512,r=16+rand()*44;c.fillStyle='#3f423e18';c.beginPath();c.ellipse(px,py,r,r*.65,rand()*3,0,6.3);c.fill()}
},1))()
const alamedaPoly=plazas.find(([n])=>n==='La Alameda')[1]
const cobbles=plazaStone(paintTex,true),alamedaPlazaTex=plazaStone(paintTex,false)
seed=2483112215 // Mantener las variaciones de fachada de la versión 0.8.
const plasterTex=(()=>{let e=document.createElement('canvas');e.width=e.height=256;let c=e.getContext('2d');let s=9137,r=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);c.fillStyle='#ffffff';c.fillRect(0,0,256,256)
 for(let i=0;i<42;i++){let x=r()*256,y=r()*256,w=20+r()*70,h=12+r()*48;c.fillStyle=r()<.5?'#f1eee8':'#ffffff';c.globalAlpha=.05+r()*.06;c.beginPath();c.ellipse(x,y,w,h,r()*3,0,6.3);c.fill()}
 c.globalAlpha=1
 for(let i=0;i<7000;i++){c.fillStyle=r()<.5?'#ffffff26':'#b3aa9b14';c.fillRect(r()*256,r()*256,1+r()*2,1+r()*1.4)}
 let t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t})()
// Texturas de la Medina de 1492: tapial/adobe, tierra y empedrado viejo.
const oldMaps=(()=>{
 const rng=s0=>{let s=s0;return()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296)}
 const plaster=paintTex(256,c=>{
  const r=rng(90210)
  c.fillStyle='#e6d9c2';c.fillRect(0,0,256,256)
  for(let i=0;i<70;i++){const x=r()*256,y=r()*256,w=18+r()*56,h=10+r()*36
   c.fillStyle=r()<.5?'#cbb69026':'#8f775326';c.beginPath();c.ellipse(x,y,w,h,r()*3,0,6.3);c.fill()}
  for(let i=0;i<900;i++){c.fillStyle=r()<.5?'#6f5b3f1c':'#fff4dd2e';c.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}
 })
 const dirt=paintTex(512,c=>{
  const r=rng(1492)
  c.fillStyle='#8d6d48';c.fillRect(0,0,512,512)
  for(let i=0;i<360;i++){const x=r()*512,y=r()*512,w=20+r()*80,h=8+r()*28
   c.fillStyle=r()<.5?'#6f543622':'#b3926522';c.beginPath();c.ellipse(x,y,w,h,r()*3,0,6.3);c.fill()}
  for(let i=0;i<1800;i++){c.fillStyle=r()<.5?'#523e2626':'#c8aa7c33';c.fillRect(r()*512,r()*512,1+r()*3,1+r()*2)}
 })
 const stone=paintTex(512,c=>{
  const r=rng(1493)
  c.fillStyle='#5f5546';c.fillRect(0,0,512,512)
  for(let row=0;row<12;row++)for(let i=0;i<9;i++){
   const w=44+r()*18,h=30+r()*12,x=(i+(row%2)*.5)*56+r()*4,y=row*43+r()*3
   c.fillStyle=['#8f8370','#9a8d78','#7e7463','#a0927b','#877b68'][(row*9+i)%5]
   c.beginPath();c.ellipse(x,y,w*.5,h*.5,r()*.2,0,6.3);c.fill()
  }
  for(let i=0;i<1200;i++){c.fillStyle=r()<.5?'#3c342a26':'#d6c7ad22';c.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)}
 })
 // Campos y huertas de 1492: parcelas irregulares verdes y ocres.
 const field=paintTex(512,c=>{
  const r=rng(1494)
  c.fillStyle='#94894f';c.fillRect(0,0,512,512)
  const pal=['#7d8a4c','#8c944f','#a39454','#6f7f45','#b09d5e','#8a7b49','#76874a','#9b8b50']
  for(let i=0;i<48;i++){
   const x=r()*512,y=r()*512,w=50+r()*120,h=36+r()*90
   c.fillStyle=pal[Math.floor(r()*pal.length)];c.beginPath();c.ellipse(x,y,w*.5,h*.5,r()*.5,0,6.3);c.fill()
  }
  c.strokeStyle='#5a4d3433';c.lineWidth=2
  for(let i=0;i<14;i++){c.beginPath();c.moveTo(r()*512,0);c.lineTo(r()*512,512);c.stroke()}
  for(let i=0;i<10;i++){c.beginPath();c.moveTo(0,r()*512);c.lineTo(512,r()*512);c.stroke()}
  for(let i=0;i<900;i++){c.fillStyle=r()<.5?'#4f5f3533':'#d6c59026';c.fillRect(r()*512,r()*512,1+r()*3,1+r()*2)}
 },1)
 return {plaster,dirt,stone,field}
})()
oldMaps.field.repeat.set(16,16)
const oldHouseMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true,map:oldMaps.plaster})
// El material debe existir en la escena antes de lighting() para recibir su
// shader; el caserío de 1492 se construye de forma diferida al primer viaje.
{const ph=new T.Mesh(new T.BoxGeometry(.01,.01,.01),oldHouseMat);ph.visible=false;ph.name='Material de casas de 1492';scene.add(ph)}
function groundMesh(border){
 const n=core+2*border,g=new T.PlaneGeometry(2*half,2*half,n,n)
 const axis=i=>clamp(i-border,0,core)*spacing-half+(i-clamp(i,border,border+core))*outerStep
 const p=g.attributes.position
 for(let j=0,k=0;j<=n;j++)for(let i=0;i<=n;i++,k++){
  const x=cxDEM+axis(i),z=czDEM+axis(j)
  p.setXYZ(k,x,height(x,z),z)
 }
 // Normales por diferencias centrales sobre la rejilla: mismo resultado que
 // computeVertexNormals pero sin recorrer dos veces los triángulos.
 const W=n+1,nrm=new Float32Array(W*W*3),arr=p.array,at=(i,j)=>((j*W+i)*3)
 for(let j=0;j<W;j++)for(let i=0;i<W;i++){
  const ia=max(0,i-1),ib=min(n,i+1),ja=max(0,j-1),jb=min(n,j+1)
  const a=at(ia,j),b=at(ib,j),c=at(i,ja),d=at(i,jb)
  const tx=arr[b]-arr[a],ty=arr[b+1]-arr[a+1],tz=arr[b+2]-arr[a+2]
  const sx=arr[d]-arr[c],sy=arr[d+1]-arr[c+1],sz=arr[d+2]-arr[c+2]
  let nx=sy*tz-sz*ty,ny=sz*tx-sx*tz,nz=sx*ty-sy*tx
  const len=Math.hypot(nx,ny,nz)||1,k=at(i,j)
  nrm[k]=nx/len;nrm[k+1]=ny/len;nrm[k+2]=nz/len
 }
 g.setAttribute('normal',new T.BufferAttribute(nrm,3))
 return g
}
function trace(c,p){
 c.moveTo(...p[0]);for(let j=1;j<p.length;j++)c.lineTo(...p[j]);c.closePath()
}
const land=new T.Mesh(groundMesh(margin),new T.MeshLambertMaterial({color:0x97a563}))
land.position.y=-.08;land.receiveShadow=true;scene.add(land)
const squares=plazas.map(t=>t[1])
const streetMeshes=buildStreets({scene,height,spacing,paintTex},{
 fondo:pathTex,plaza:plazaTex,paseo:alamedaPlazaTex,anillo:cobbles,cruce:junctionTex
})
for(const m of streetMeshes){m.userData.origMap=m.material.map;m.userData.origColor=m.material.color.clone()}
// Con la portada cerrada no hay línea de visión hacia la calle. El MDT y
// los pavimentos suman más de un millón de triángulos por fotograma.
for(const mesh of [land,...streetMeshes])mesh.layers.set(1)
cam.layers.enable(1)
mark('terreno y calles')
const lanes=traffic([streets,infill,squares,alamedaRoadRings,junctionRings,sanJuanRings,[arrierosRings[0]],[atahonaPaving[0]],belenPaving,subida,musulmanesPaving,[puntoPaving]])
lanes.reserve(atrio,'Atrio de Santa María')
lanes.reserve(alamedaPoly,'Paseo elevado')
lanes.reserve(marketPatio,'Mercado')
lanes.reserve(SJD_PLAZA,'San Juan de Dios peatonal')
const sanJuanLimit='San Juan peatonal'
lanes.reserve(sanJuanPedestrian,sanJuanLimit)
// Dejar el horizonte de fondo fuera de la ampliación de Santiago y del
// conjunto de San Juan de Dios, que quedan dentro del anillo de colinas.
for(let i=0;i<56;i++){
 let a=i*2.4,r=1010+rand()*160
 orb(16+r*cos(a),-48,-380+r*sin(a),120+rand()*100,65+rand()*85,140,pick([0x648671,0x79916a,0x6d8d85]))
}
let verts=[],colors=[],uvs=[]
function tri(a,b,c,k){verts.push(...a,...b,...c);let col=new T.Color(k);for(let i=0;i<3;i++)colors.push(col.r,col.g,col.b)
 let ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2]
 let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,wall=Math.abs(ny)<Math.abs(nx)+Math.abs(nz)
 for(let p of [a,b,c])uvs.push(wall?(p[0]+p[2])*.42:p[0]*.42,wall?p[1]*.42:p[2]*.42)}
function flush(){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.computeVertexNormals();let m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true,map:plasterTex}));m.castShadow=m.receiveShadow=true;scene.add(m);verts=[];colors=[];uvs=[];return m}
function streetSign(text,x,y,z,a,w,color='#2a2724'){
 let e=document.createElement('canvas');e.width=512;e.height=112;let c=e.getContext('2d');c.clearRect(0,0,512,112);c.fillStyle=color;c.font='bold 82px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,256,59,480)
 let tex=new T.CanvasTexture(e);tex.colorSpace=T.SRGBColorSpace
 let m=new T.Mesh(new T.PlaneGeometry(w,w*112/512),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide,depthWrite:false}));m.position.set(x,y,z);m.rotation.y=a;m.userData.modernSign=true;streetSigns.push(m);scene.add(m)
}
// Each cadastral part has its own floor count. Keep courtyards open in
// the roof mesh, inside walls, camera collision mask and map.
const alamoFronts=[]
const styles=new Map(),plazaFronts=[],cruzFronts=[]
const numberPos=[],numberUv=[],numberIdx=[],cablePos=[]
const numberTex=(()=>{let e=document.createElement('canvas');e.width=640;e.height=64;let c=e.getContext('2d');c.clearRect(0,0,640,64);c.fillStyle='#27231f';c.font='bold 54px Georgia,serif';c.textAlign='center';c.textBaseline='middle';for(let d=0;d<10;d++)c.fillText(d,32+64*d,35);let t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;return t})()
function addHouseNumber(cx,cz,a,u,v,f,text){
 let tw=.2,th=.26,gap=.022,ca=cos(a),sa=sin(a)
 for(let i=0;i<text.length;i++){
  let du=(i-(text.length-1)/2)*(tw+gap),digit=+text[i],u0=u+du-tw/2,u1=u+du+tw/2,v0=v-th/2,v1=v+th/2,base=numberPos.length/3
  let P=(uu,vv)=>[cx+ca*uu+sa*f,vv,cz-sa*uu+ca*f]
  numberPos.push(...P(u0,v0),...P(u1,v0),...P(u1,v1),...P(u0,v1))
  let ut0=digit/10+.008,ut1=(digit+1)/10-.008
  numberUv.push(ut0,0,ut1,0,ut1,1,ut0,1)
  numberIdx.push(base,base+1,base+2,base,base+2,base+3)
 }
}
let descalzasTop=null
hidePiece=true
for(let [p,fac,floors,holes,id] of houses){
 if(id===21){
  seed=3503670909 // Conservar la secuencia de las demás fachadas al sustituir el mercado.
  continue
 }
 poly(p,.47,holes,true,'Fachada')
 let rings=[p,...holes],points=rings.flat(),foot=points.map(([x,z])=>height(x,z))
 // Sample long edges as well as corners to cover dips between cadastral vertices.
 for(let ring of rings)ring.forEach(([x,z],i)=>{
  let [X,Z]=ring[(i+1)%ring.length],n=Math.ceil(hypot(X-x,Z-z)/spacing)
  for(let j=1;j<n;j++)foot.push(height(x+(X-x)*j/n,z+(Z-z)*j/n))
 })
 let base=max(...foot),bottom=min(...foot)-.8,top=base+floors*3.25+.35
 top=alamoRoof(id,floors,p,fac,height,top)
 top=atahonaRoof(id,floors,roofLevel(id,floors,p,top))
 if(id===372)descalzasTop=Math.max(descalzasTop??0,top)
 if(!styles.has(id))styles.set(id,{
  wall:pick([0xffffff,0xfffdf8,0xfaf8f2,0xf7f5ef,0xfdfbf5,0xf5f2ea,0xfbf6ec,0xfffcf5]),
  trim:pick([0xffffff,0xf7f5ef,0xf0ede5,0xe9e4da,0xe2ddd2]),
  plinth:pick([0xe5e1d9,0xdcd8cf,0xd2cec5]),
  door:pick([0x4a2f24,0x5b3627,0x3f2a22,0x533223,0x3d2b22,0x4b2d21]),
  shutter:pick([0xe9e3d5,0xddd5c4,0xd2c9b7,0xf1ede3,0xbdb4a5]),
  roof:pick([0xa94a30,0xb25536,0xbb5d3e,0x9e432b,0xc26844])})
 let {wall,trim,plinth,door,shutter,roof}=styles.get(id)
 if(id===158)plinth=0x777b78
 let [outer,...inner]=rings.map(r=>r.map(([x,z])=>new T.Vector2(x,z)))
 if(!(id===172&&floors===1))
  for(let face of T.ShapeUtils.triangulateShape(outer,inner))
   tri(...face.map(n=>[points[n][0],top,points[n][1]]),roof)
 for(let ring of rings)ring.forEach(([x,z],i)=>{
 let [X,Z]=ring[(i+1)%ring.length],b=bottom
 if(id===172&&floors===1&&i===4){
  const seg=(ax,az,bx,bz)=>{
   tri([ax,b,az],[ax,top,az],[bx,b,bz],wall);tri([bx,b,bz],[ax,top,az],[bx,top,bz],wall)
  }
  const at=t=>[x+(X-x)*t,z+(Z-z)*t]
  const [g1x,g1z]=at(.6782),[g2x,g2z]=at(.9455)
  seg(x,z,g1x,g1z);seg(g2x,g2z,X,Z)
 }else{
  tri([x,b,z],[x,top,z],[X,b,Z],wall);tri([X,b,Z],[x,top,z],[X,top,Z],wall)
 }
 if(ring!==p||(!fac.includes(i)&&!(id===71&&i===0)))return
 let cx=(x+X)/2,cz=(z+Z)/2,a=PI+atan2(z-Z,X-x),w=hypot(x-X,z-Z),f=frame(cx,cz,a,0)
 // Sustituir solo estos alzados. Consumir los mismos números aleatorios
 // para que las casas del resto del pueblo conserven sus variaciones.
 const monastery=p===monasteryRing&&i>=4&&i<=7
 const descalzas=id===372
 const arrieros=customFront(id,floors,i)
 const atahona=atahonaFront(id,floors,i)
 const musulmanes=musulmanesFront(id,floors,i,p,fac)
 const alamo=alamoFront(id,floors,i)
 if(alamo)alamoFronts.push({id,i,floors,cx,cz,a,w,top,f})
 if(!fac.includes(i))return
 const custom=alamo||atahona||arrieros||monastery||descalzas||musulmanes||id===172&&floors===1||id===194&&i===11||id===40&&i===5
 if(custom){
  if(!alamo&&!atahona&&!arrieros&&!monastery&&!descalzas&&!musulmanes&&id!==172)cruzFronts.push({id,cx,cz,a,w,top,f})
  f=()=>{}
 }
 // Whitewashed cornice and a terracotta tiled eave.
 f(0,top-.16,.11,w+.14,.32,.32,trim)
 f(0,top+.05,.17,w+.34,.15,.62,roof)
 let nt=max(1,round(w/.44))
 for(let k=0;k<nt;k++)f(w*((k+.5)/nt-.5),top+.07,.46,w/nt*.78,.11,.12,k%2?roof:0x8f3d27)
 let n=max(1,floor(w/2.95)),entry=floor(rand()*n),cable=rand()<.62
 if([22,95,115,116,117,118,119,124,125,126,137,155].includes(id)&&w>8&&hypot(cx,cz)<47&&(id!==155||cx<13))
  plazaFronts.push({cx,cz,a,w,f,top,id,n,floors})
 for(let j=0;j<n;j++){
 let q=w*((j+.5)/n-.5),y=height(cx+cos(a)*q,cz-sin(a)*q)
 f(q,(y+.52+bottom)/2,.03,w/n,y+.52-bottom,.065,plinth)
 if(cable&&!custom){let u0=q-w/n/2,u1=q+w/n/2,g=.04;cablePos.push(cx+cos(a)*u0+sin(a)*g,y+3.5,cz-sin(a)*u0+cos(a)*g,cx+cos(a)*u1+sin(a)*g,y+3.5,cz-sin(a)*u1+cos(a)*g)}
 if(rand()<.35)f(q-w/n*.36,y+1.7,.068,.048,3.35,.05,0xe9e6df)
 for(let l=0;l<floors;l++){
 let isDoor=j===entry&&!l
 if(isDoor){
  let dh=2.28,dw=1.28,v=y+.09+dh/2,dark=0x2a1a14
  f(q,v,.05,dw+.22,dh+.2,.11,trim)
  f(q,v,.115,dw,dh,.075,door)
  f(q,v,.162,.024,dh,.02,dark)
  for(let s of [-1,1]){f(q+s*dw*.25,v,.155,.026,dh*.86,.022,dark);f(q+s*dw*.25,v+.2,.158,dw*.36,dh*.3,.02,dark);f(q+s*dw*.25,v-.43,.158,dw*.36,dh*.28,.02,dark)}
  f(q+dw*.34,v-.02,.185,.06,.095,.04,ochre);f(q+dw*.34,v+.08,.178,.085,.032,.036,ochre)
  f(q,y-.19,.18,dw+.2,.6,.38,0xd9d4ca)
  if(rand()<.45){let bars=7;for(let k=0;k<bars;k++)f(q-dw*.42+k*dw*.84/(bars-1),v,.215,.021,dh*.94,.032,iron);for(let k of [-1,1])f(q,v+k*dh*.33,.222,dw*.9,.022,.036,iron)}
  const number=1+floor(rand()*48)
  if(!custom)addHouseNumber(cx,cz,a,q,y+.09+dh+.34,.028,String(number))
  if(rand()<.48){let lq=q+(rand()<.5?1:-1)*(dw/2+.62),lv=y+3.05;f(lq,lv+.1,.17,.036,.036,.3,iron);f(lq,lv-.17,.31,.17,.04,.17,iron);f(lq,lv-.06,.31,.14,.19,.14,lit(0xffe9b0,'sconce'));f(lq,lv+.055,.31,.18,.04,.18,iron);f(lq,lv+.09,.31,.06,.04,.06,iron)}
 }else{
  let bal=l>0&&rand()<(l===1?.5:.25),h=bal?2.02:1.3,d=bal?1.0:.96,v=l?top-(floors-l)*3.25+1.5:y+1.62,shut=rand()<(bal?.55:.66)
  f(q,v,.05,d+.2,h+.16,.09,trim)
  if(shut){
   f(q,v,.115,d,h,.07,shutter)
   let slats=max(4,round(h/.23))
   for(let k=0;k<slats;k++)f(q,v-h/2+(k+.5)*h/slats,.155,d*.94,.018,.014,0xb2a999)
   f(q,v-h/2+.065,.17,d*.32,.05,.028,0x8f8b82)
  }else{
   f(q,v,.115,d,h,.065,windowPane(ink,cx+cos(a)*q,cz-sin(a)*q+v))
   f(q,v,.155,.04,h,.03,cream);f(q,v,.155,d,.04,.03,cream)
  }
  f(q,v-h/2-.025,.17,d+.18,.075,.26,0xe8e4dc)
  if(!l){let bars=max(5,round(d/.135));for(let k=0;k<bars;k++)f(q-d/2+(k+.5)*d/bars,v,.225,.02,h*1.02,.03,iron);for(let k of [-1,0,1])f(q,v+k*h*.3,.232,d+.06,.022,.034,iron)
   if(rand()<.18){f(q+d*.36,y+.18,.24,.19,.22,.19,clay);f(q+d*.36,y+.35,.24,.27,.23,.23,pick([0x3e6b35,0x4f7d3b,0x35603a]))}}
  if(bal){
   let sy=v-h/2-.085,railF=.53
   f(q,sy,.27,d+.48,.085,.52,0xf4f1e9)
   f(q,sy-.05,.25,d+.38,.022,.42,0xd2ccc0)
   f(q,sy+1.02,railF,d+.44,.048,.052,iron);f(q,sy+.13,railF,d+.38,.033,.032,iron)
   let bars=max(5,round((d+.38)/.16))
   for(let k=0;k<bars;k++){let u=q-(d+.38)/2+(k+.5)*(d+.38)/bars;f(u,sy+.58,railF,.023,.9,.032,iron)}
   for(let s of [-1,1])for(let k=0;k<3;k++)f(q+s*(d+.38)/2,sy+.58,.11+k*.16,.023,.9,.032,iron)
   if(rand()<.22){f(q+d*.26,sy+.2,.31,.19,.19,.19,clay);f(q+d*.26,sy+.36,.31,.26,.21,.22,pick([0x3e6b35,0x4f7d3b,0x35603a]))}
  }
 }
 }
 }
 })
}
function sagWire(a,b,sag,n=14){for(let i=0;i<n;i++){let t0=i/n,t1=(i+1)/n,p=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-sag*4*t*(1-t),a[2]+(b[2]-a[2])*t];cablePos.push(...p(t0),...p(t1))}}
sagWire([-1.8,height(-1.8,-86.5)+5.1,-86.5],[-17.85,height(-17.85,-87.2)+5.4,-87.2],.55)
sagWire([-3.2,height(-3.2,-86.3)+4.7,-86.3],[-18.7,height(-18.7,-92)+5.0,-92],.65)
sagWire([-1.0,height(-1.0,-86.6)+5.5,-86.6],[-17.3,height(-17.3,-84.2)+5.1,-84.2],.45)
if(cablePos.length){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(cablePos,3));cableMesh=new T.LineSegments(g,new T.LineBasicMaterial({color:0x2d2f31,transparent:true,opacity:.85}));scene.add(cableMesh)}
if(numberPos.length){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(numberPos,3));g.setAttribute('uv',new T.Float32BufferAttribute(numberUv,2));g.setIndex(numberIdx);numbersMesh=new T.Mesh(g,new T.MeshBasicMaterial({map:numberTex,transparent:true,side:T.DoubleSide,depthWrite:false}));scene.add(numbersMesh)}
hidePiece=false
// Las piezas de las casas actuales van marcadas con hidePiece y se separan en
// su propio cubo de instancias para poder ocultarlas en el viaje a 1492.
houseMesh=flush()
// Muralla completa: casas que faltaban y lienzos nuevos. La geometría se
// construye en el paquete diferido muralla.js; aquí solo se registran colisiones.
murallaCollision({poly})
molinoCollision({poly})
parqueCollision({poly})
casasJerezCollision({poly})
sjdCollision({poly})
torreBlancaCollision({poly})
// Abrir el suelo interior de la Victoria y limpiar su máscara sólida; los
// muros y pilares se registran después con el resto de colisiones.
for(const [u0,d0,u1,d1] of victoriaOpenRects)
 openPavement([[[u0,d0],[u1,d0],[u1,d1],[u0,d1]].map(([u,d])=>victoriaPoint(u,d))],true)
mark('casas y fachadas')
function arch(f,u,v,r,h,d,color,open=false){
 for(let i of [-1,1]){f(u+i*(r+.18),v+h/2,d,.36,h,.48,color);f(u+i*(r+.18),v+h,d,.56,.24,.63,cream)}
 if(!open)f(u,v+h/2,d-.23,r*2,h,.21,0x443336)
 for(let i=0;i<18;i++){let a=PI*(i+.5)/18
 f(u+(r+.16)*cos(a),v+h+(r+.16)*sin(a),d,.35,(r+.35)*.177,.49,i%3===0?cream:color,a)
 if(!open)f(u+r*cos(a)*.5,v+h+r*sin(a)*.5,d-.23,r*abs(cos(a))+.09,r*sin(a),.18,0x443336)}
}
hideIn1492(()=>townHall({scene,height,frame,block,box,piece,ball,cream,iron}))
// Stone treads follow only the segments tagged as stairs.
const treads=[]
for(let {id,kind,p,width} of roads)if(kind==='steps'&&id!==stairId&&id!==1049395483)for(let j=1;j<p.length;j++){
 let [x,z]=p[j-1],dx=p[j][0]-x,dz=p[j][1]-z,n=Math.ceil(max(hypot(dx,dz)/.5,abs(height(x+dx,z+dz)-height(x,z))/.16))
 // Solo el ancho de los peldaños, sin alargar la escalera hacia el cruce.
 const r=width*.455/(hypot(dx,dz)||1),sx=dz*r,sz=-dx*r
 lanes.reserve([[x-sx,z-sz],[x+sx,z+sz],[x+dx+sx,z+dz+sz],[x+dx-sx,z+dz-sz]],'Escalera')
 for(let k=0;k<n;k++){
  let u=x+dx*(k+.5)/n,v=z+dz*(k+.5)/n
  let depth=hypot(dx,dz)/n,run=atan2(dx,dz),w=width*.91
  let rise=abs(height(u+dx/(2*n),v+dz/(2*n))-height(u-dx/(2*n),v-dz/(2*n)))
  let across=height(u+cos(run)*w/2,v-sin(run)*w/2)-height(u-cos(run)*w/2,v+sin(run)*w/2)
  let roll=atan2(across,w),top=height(u,v)+rise/2+.06
  box(u,top-.29,v,hypot(w,across),.58,depth+.012,(x>135&&x<171&&z< -85&&z> -106)?0xb2a89a:stone,run,0,roll)
  treads.push({u,v,sa:sin(run),ca:cos(run),width:w/2,depth:depth/2+.006,
   offset:-.29*sin(roll),slope:across/w,y:top-.29+.29/cos(roll)})
 }
}
// Feet land on the stone while the camera follows the continuous terrain.
function footHeight(x,z){
 let y=mayorInsideFloor(x,z,true)??victoriaFloor(x,z,true)??santiagoFloor(x,z,true)??saladaFloor(x,z,true)??surface(x,z)+.045+kerbRise(x,z)
 for(let t of treads){
  let dx=x-t.u,dz=z-t.v
  if(abs(dx)>t.width+t.depth+.3||abs(dz)>t.width+t.depth+.3)continue
  let across=dx*t.ca-dz*t.sa
  if(abs(across-t.offset)<=t.width&&abs(dx*t.sa+dz*t.ca)<=t.depth)
   y=max(y,t.y+across*t.slope)
 }
 return y
}
hideIn1492(()=>buildMayor({frame,piece,block,height,ball,tube,cone,arch}))
excavateMayor([land,...streetMeshes])
excavateVictoria([land,...streetMeshes])
// buildBelen prolonga la muralla a partir de walls[0][2].
for(let j=1;j<=2;j++){
 const p=walls[0],[x,z]=p[j-1],u=p[j][0]-x,v=p[j][1]-z,L=hypot(u,v),n=Math.ceil(L/4),a=atan2(-v,u)
 for(let k=0;k<n;k++){
  const X=x+u*(k+.5)/n,Z=z+v*(k+.5)/n
  box(X,height(X,Z)+1.45,Z,L/n+.12,9.3,1.35,stone,a)
  block(X,Z,L/n,1.35,a)
 }
}
// Mantener la secuencia usada por los árboles y bancos de la Alameda.
for(const p of walls.slice(1))for(let j=1;j<p.length;j++){
 const n=Math.ceil(hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1])/4)
 for(let i=0;i<n;i++)rand()
}
function tree(x,z,s=1){
 let y=height(x,z);block(x,z,.8,.8,0,'Árbol')
 cyl(x,y+.13,z,2.15*s,.32,0xad8060);cyl(x,y+1.86*s,z,.34*s,3.8*s,0x745039)
 for(let k=0;k<8;k++){let a=k*2.39,r=k<6?1.24:.41
 orb(x+r*cos(a)*s,y+(k<6?3.81:5)*s,z+r*sin(a)*s,1.65*s,1.53*s,1.61*s,pick([0x4a793b,0x649238,0x366b42,0x71933d]))}
 for(let i=0;i<17;i++){let a=i*2.39;orb(x+cos(a)*2.46*s,y+(3.23+rand()*1.23)*s,z+sin(a)*2.46*s,.14,.15,.14,0xff8824)}
}
function lamp(x,z){let y=height(x,z);cyl(x,y+1.93,z,.136,3.9,iron);cyl(x,y+.47,z,.3,.95,iron);cyl(x,y+3.84,z,.58,.13,iron);box(x,y+4.26,z,.47,.8,.47,lit(0xffe6a3,'lantern'));piece(cone,x,y+4.86,z,.96,.56,.96,iron);orb(x,y+5.17,z,.105,.17,.1,iron)}
function topiary(x,z,s=1){
 let y=height(x,z);block(x,z,.72,.72,0,'Árbol')
 box(x,y+.045,z,1.45,.04,1.45,0x55554f)
 cyl(x,y+1.02*s,z,.17*s,1.85*s,0x6d4d38)
 let cy=y+2.55*s
 for(let k=0;k<8;k++){let a=k*2.4,r=k?.52*s:0;orb(x+cos(a)*r,cy+sin(k*1.9)*.14*s,z+sin(a)*r,.95*s,.9*s,.92*s,pick([0x3e6a32,0x4c7a39,0x35602d,0x56853f]))}
 orb(x,cy+.35*s,z,.72*s,.62*s,.72*s,0x4f7d3b)
}
function bench(x,z,a=PI/2){
 let b=groundFrame(x,z,a,.92);block(x,z,2.45,.58,a,'Banco')
 for(let k=-1;k<=1;k++)b(0,.56,.21*k,2.45,.095,.19,0x6b432d)
 for(let k=0;k<3;k++)b(0,.78+k*.16,-.32,2.45,.13,.07,0x6b432d)
 for(let k of [-1,1]){b(k*.92,.56,-.13,.09,1.02,.4,iron);b(k*.92,.56,.24,.08,.92,.05,iron)}
}
// Rigid props follow the local slope. Buildings and trees stay vertical.
function groundFrame(x,z,a,r){
 const sa=sin(a),ca=cos(a),y=height(x,z)
 const slope=(u,v)=>(height(x+u*r,z+v*r)-height(x-u*r,z-v*r))/(2*r)
 const tilt=-Math.atan(slope(sa,ca)),roll=Math.atan(slope(ca,-sa)*cos(tilt))
 const rotation=new T.Euler(tilt,a,roll,'YXZ')
 return (u,v,t,w,h,d,c)=>{
  const p=new V(u,v,t).applyEuler(rotation)
  box(x+p.x,y+p.y,z+p.z,w,h,d,c,a,tilt,roll)
 }
}
const paseo=hideIn1492(()=>promenade({scene,height,groundFrame,block,box,piece,cyl,tube,ball,cone,iron}))
seed=2550461774 // La vegetación exterior mantiene su distribución anterior.
// La Alameda: plataforma peatonal separada del anillo rodado por murete blanco y bancos de forja.
{
 hidePiece=true
 const poly=alamedaPoly,N=poly.length
 let cx0=0,cz0=0;for(let [px,pz] of poly){cx0+=px;cz0+=pz}cx0/=N;cz0/=N
 const gaps=[[-9.0,8.0,2.15,1],[14.8,12.0,2.15,1],[-4.2,-30.3,2.4,0],[13.14,33.6,2.2,0]]
 for(let e=0;e<N;e++){
  let A=poly[e],B=poly[(e+1)%N],dx=B[0]-A[0],dz=B[1]-A[1],L=hypot(dx,dz),ux=dx/L,uz=dz/L,a=atan2(-uz,ux)
  let nx=-uz,nz=ux
  if((cx0-A[0])*nx+(cz0-A[1])*nz<0){nx=-nx;nz=-nz}
  let cuts=[[0,L]]
  for(let [gx,gz,hw] of gaps){
   let t=(gx-A[0])*ux+(gz-A[1])*uz,d=abs((gx-A[0])*(-uz)+(gz-A[1])*ux)
   if(d>1.4)continue
   let lo=t-hw,hi=t+hw,next=[]
   for(let [s0,s1] of cuts){
    if(hi<=s0||lo>=s1){next.push([s0,s1]);continue}
    if(lo>s0)next.push([s0,lo])
    if(hi<s1)next.push([hi,s1])
   }
   cuts=next
  }
  for(let [s0,s1] of cuts){
   let len=s1-s0;if(len<.25)continue
   let chunks=max(1,Math.ceil(len/3.2)),cl=len/chunks
   for(let k=0;k<chunks;k++){
    let s=s0+(k+.5)*cl,px=A[0]+ux*s,pz=A[1]+uz*s
    let fr=groundFrame(px,pz,a,1)
    fr(0,.14,0,cl,.60,.34,0xf2efe7);fr(0,.455,0,cl,.05,.42,0xd9d4ca)
    block(px,pz,cl,.42,a,'Murete')
   }
   const center=(s0+s1)/2
   paseo.side(A[0]+ux*center,A[1]+uz*center,a,nx,nz,len)
  }
 }
 // Escalones y pasamanos en los accesos laterales; huecos abiertos en los extremos.
 for(let [gx,gz,hw,rail] of gaps){
  let best=null
  for(let e=0;e<N;e++){
   let A=poly[e],B=poly[(e+1)%N],dx=B[0]-A[0],dz=B[1]-A[1],L2=dx*dx+dz*dz
   let t=clamp(((gx-A[0])*dx+(gz-A[1])*dz)/L2,0,1),px=A[0]+dx*t,pz=A[1]+dz*t,d=hypot(px-gx,pz-gz)
   if(!best||d<best.d){let L=hypot(dx,dz);best={d,px,pz,ux:dx/L,uz:dz/L}}
  }
  let {px,pz,ux,uz}=best,a=atan2(-uz,ux),nx=-uz,nz=ux
  if((cx0-px)*nx+(cz0-pz)*nz<0){nx=-nx;nz=-nz}
  let s=(sin(a)*nx+cos(a)*nz)>0?1:-1,fr=groundFrame(px,pz,a,1)
  fr(0,.05,-s*.2,hw*2-.3,.10,.38,0xd5d0c4);fr(0,.13,s*.02,hw*2-.55,.12,.3,0xdedad0)
  for(let k of [-1,1])fr(k*(hw-.12),.3,s*.08,.26,.6,.26,0xf2efe7)
  if(rail)for(let k of [-1,1]){
   let u=k*(hw-.62)
   fr(u,.52,-s*.22,.055,1.04,.055,0xbfc4c8);fr(u,.52,s*.44,.055,1.04,.055,0xbfc4c8);fr(u,1.04,s*.11,.06,.06,.72,0xbfc4c8)
  }
 }
 // Mantener la semilla anterior de árboles y peatones (cuatro ruedas por coche).
 for(let i=0;i<parking.length*4;i++)rand()
 hidePiece=false
}
const alameda=hideIn1492(()=>paseo.finish())
hideIn1492(()=>frontage({scene,height,box,groundFrame,block,cyl,iron},plazaFronts))
hidePiece=true
for(let [x,z] of [[27,83],[212,-99],[225,-115],[214,-51],[222,-18],[223,16],[205,24],[212,49],[267,-102],[283,-70],[299,-33],[183,-213],[196,-229]])if(!rawFree(x,z)&&!solidGrid[idx(x,z)])tree(x,z)
// Plaza del cruce de Calle San Juan con Calle Atahona.
topiary(-15.27,-87.56,.94)
topiary(-15.3,-90.4,1.0)
topiary(-16.2,-96.0,.92)
bench(-16.5,-85.35,PI/2)
bench(-17.85,-90.1,PI/2)
bench(-18.85,-95.8,PI/2)
lamp(-13.65,-83.53)
// En la acera de las Monjas de Abajo, alineada con los naranjos.
const atahonaLamp=monasteryPoint(-16.48,2.1)
lamp(...atahonaLamp)
block(...atahonaLamp,.30,.30,0,'Farola')
box(-13.1,height(-13.1,-82.6)+.48,-82.6,.36,.92,.36,0x3a3f3f)
box(-13.1,height(-13.1,-82.6)+.97,-82.6,.42,.07,.42,0x222625)
for(let [mx,mz] of [[-9.5,-86.8],[-8.4,-93.2],[-12.2,-98.0],[-11.2,-82.8],[-6.2,-88.9]]){
 let my=height(mx,mz)+.075
 cyl(mx,my,mz,.68,.022,0x464842);cyl(mx,my+.012,mz,.52,.014,0x585a53)
}
streetSign('ATAHONA',-1.463,height(-1.463,-90.263)+2.55,-90.263,.2,1.45)
lanes.reserve(santiagoRing,'Iglesia de Santiago')
for(let {id,p,width} of baseRoads)if(width>=4.5&&id!==188035976&&!musulmanesRoadIds.includes(id))for(let j=1;j<p.length;j++){
 let [x,z]=p[j-1],u=p[j][0]-x,v=p[j][1]-z,L=hypot(u,v)
 if(L<14||hypot(x,z)<48)continue
 let a=x+u/2+v/L*(width/2-.55),b=z+v/2-u/L*(width/2-.55)
 // La farola del monasterio se sitúa junto a la portada.
 if(a<-155&&a>-235&&b<-247||b<-432&&b>-505&&a<-95&&a>-170)continue
 if(rawFree(a,b)&&hypot(a-monasteryLamp[0],b-monasteryLamp[1])>5)lamp(a,b)
}
hidePiece=false
const savedSeed=seed
mark('alameda y entorno')
const marketTrees=hideIn1492(()=>buildMarket({scene,frame,piece,cyl,ball,block,poly,tri,paintTex,height,bench,lamp,crowns:alameda.crowns},houses.find(h=>h[4]===21)[0]))
const victoria=hideIn1492(()=>buildVictoria({scene,frame,piece,cyl,ball,block,poly,paintTex,height,groundFrame,crowns:alameda.crowns,terrain:{cx:cxDEM,cz:czDEM,half,spacing},cruzFronts}))
const monasteryMeshes=hideIn1492(()=>buildMonastery({scene,frame,piece,cyl,ball,block,paintTex,height,groundFrame,crowns:alameda.crowns}))
hideIn1492(()=>shopFronts({scene,houses,frame,height,box}))
const arrierosMeshes=buildArrieros({scene,paintTex,height,groundFrame,spacing,box,frame,piece,tube,ball,cyl,poly,treads,lanes,tri})
const atahonaMeshes=hideIn1492(()=>buildAtahona({scene,paintTex,height,groundFrame,spacing,box,frame,piece,tube,ball,block}))
const sanJuan=hideIn1492(()=>buildSanJuan({scene,paintTex,height,groundFrame,spacing,frame,block,piece,ball}))
const belen=buildBelen({scene,paintTex,height,spacing,frame,block,piece,ball,tube,walls,stones:arrierosMeshes[0].material.map})
const musulmanesMeshes=hideIn1492(()=>buildMusulmanes({scene,paintTex,height,groundFrame,spacing,frame,block,piece,unit,tube,ball,cyl,houses}))
const mayorMeshes=hideIn1492(()=>buildSquare({scene,height,frame,piece,block,ball,tube,cone,paintTex,spacing,lanes},belen.at(-1).material.map,plazas.find(([n])=>n==='Plaza de la Iglesia Mayor')[1]))
mark('calles, plazas y templos exteriores')
let mayorInteriorBuilt=null,mayorInteriorPromise=null
const mayorBuildArgs=()=>({scene,paintTex,block:()=>{},poly:()=>{},height,lanes})
function buildMayorPackage(mod){
 mayorInteriorBuilt=measure('interior de Santa María',()=>hideIn1492(()=>mod.buildMayorInterior(mayorBuildArgs())))
 return mayorInteriorBuilt
}
function ensureMayorInterior(){
 if(mayorInteriorBuilt)return mayorInteriorBuilt
 const ready=registeredPackage('interior-mayor')
 if(ready)return buildMayorPackage(ready)
 if(!mayorInteriorPromise){
  mayorInteriorPromise=loadPackage('interior-mayor',()=>import('./interiorMayor.js')).then(mod=>{
   mayorInteriorPromise=null
   return mayorInteriorBuilt||buildMayorPackage(mod)
  }).catch(err=>{mayorInteriorPromise=null;throw err})
 }
 return mayorInteriorPromise
}
const mayorInterior={
 get meshes(){return mayorInteriorBuilt?.meshes??[]},
 ensure:ensureMayorInterior,
 update(x,z,night){
  if(!mayorInteriorBuilt){
   if(hypot(x-196,z+155)>78)return false
   try{
    const pending=ensureMayorInterior()
    if(pending&&typeof pending.then==='function')pending.catch(err=>console.warn('Interior de Santa María:',err))
   }catch(err){console.warn('Interior de Santa María:',err)}
   if(!mayorInteriorBuilt)return false
  }
  return mayorInteriorBuilt.update(x,z,night)
 }
}
mayorInteriorCollision({block,poly})
lanes.reserve(mayorFootprint,'Iglesia Mayor')
const santiago=buildSantiago({scene,land,streetMeshes,poly,openPavement,height,spacing,frame,piece,block,ball,tube,cone,paintTex,streetSign,groundFrame,lanes})
mark('Santiago exterior')
const pastoraMeshes=buildPastora({scene,height,spacing,piece,unit,box,tube,cone,ball,poly,paintTex,block,lanes,frame,stones:arrierosMeshes[0].material.map})
const alamoMeshes=hideIn1492(()=>buildAlamo({scene,height,spacing,frame,paintTex,piece,tube,cone,block,streetSign},alamoFronts))
const puntoMeshes=hideIn1492(()=>buildPunto({scene,height,spacing,piece,frame,box,ball,tube,poly,block,lanes,paintTex,lamp,tree}))
const descalzasMeshes=hideIn1492(()=>buildDescalzas({scene,height,spacing,piece,unit,tube,ball,cone,cyl,block,poly,paintTex,streetSign,descalzasTop}))
// La Puerta del Sol y los lienzos anejos son medievales: siguen visibles en
// 1492 aunque el convento de las Descalzas y la plazoleta moderna se oculten.
for(const o of scene.children){
 const n=o.name||''
 if(n==='Puerta del Sol · arco de piedra'||n.startsWith('Muralla de la Puerta del Sol')||n==='Paso de la Puerta del Sol'){
  o.userData.ocultoEn1492=false;o.userData.visibleEn1492=true;o.visible=true
 }
}
// Paquete diferido de la muralla completa: no se construye en el arranque.
let murallaBuilt=null,murallaPromise=null
const murallaBuildArgs=()=>({scene,paintTex,height,spacing})
function syncMuralla1492(){
 if(!murallaBuilt)return
 for(const m of murallaBuilt.meshes){
  if(m.userData.soloEn1492)m.visible=!!en1492
  else if(m.userData.soloEn2027)m.visible=!en1492
 }
}
function syncCallesJerez(){
 if(!callesJerezBuilt)return
 for(const m of callesJerezBuilt.meshes)if(m.userData.soloEn2027)m.visible=!en1492
}
function syncTorreBlanca(){
 if(!torreBlancaBuilt)return
 for(const m of torreBlancaBuilt.meshes)if(m.userData.soloEn2027)m.visible=!en1492
}
function buildMurallaPackage(mod){
 murallaBuilt=measure('muralla completa',()=>mod.buildMuralla(murallaBuildArgs()))
 syncMuralla1492()
 renderer.shadowMap.needsUpdate=true
 return murallaBuilt
}
function ensureMuralla(){
 if(murallaBuilt)return murallaBuilt
 const ready=registeredPackage('muralla')
 if(ready)return buildMurallaPackage(ready)
 if(!murallaPromise){
  murallaPromise=loadPackage('muralla',()=>import('./muralla.js')).then(mod=>{
   murallaPromise=null;return murallaBuilt||buildMurallaPackage(mod)
  }).catch(err=>{murallaPromise=null;throw err})
 }
 return murallaPromise
}
const muralla={
 get meshes(){return murallaBuilt?.meshes??[]},
 ensure:ensureMuralla,
 update(x,z){
  if(!murallaBuilt){
   if(distanciaMuralla(x,z)>95)return false
   try{
    const pending=ensureMuralla()
    if(pending&&typeof pending.then==='function')pending.catch(err=>console.warn('Muralla completa:',err))
   }catch(err){console.warn('Muralla completa:',err)}
   if(!murallaBuilt)return false
  }
  return true
 }
}
// Paquete diferido de las ruinas del molino de viento del cerro del Castillo.
let molinoBuilt=null,molinoPromise=null
const molinoBuildArgs=()=>({scene,paintTex,height,spacing})
function buildMolinoPackage(mod){
 molinoBuilt=measure('molino del cerro',()=>mod.buildMolino(molinoBuildArgs()))
 renderer.shadowMap.needsUpdate=true
 return molinoBuilt
}
function ensureMolino(){
 if(molinoBuilt)return molinoBuilt
 const ready=registeredPackage('molino')
 if(ready)return buildMolinoPackage(ready)
 if(!molinoPromise){
  molinoPromise=loadPackage('molino',()=>import('./molino.js')).then(mod=>{
   molinoPromise=null;return molinoBuilt||buildMolinoPackage(mod)
  }).catch(err=>{molinoPromise=null;throw err})
 }
 return molinoPromise
}
const molino={
 get meshes(){return molinoBuilt?.meshes??[]},
 ensure:ensureMolino,
 update(x,z){
  if(!molinoBuilt){
   if(hypot(x-MOLINO.center[0],z-MOLINO.center[1])>105)return false
   try{
    const pending=ensureMolino()
    if(pending&&typeof pending.then==='function')pending.catch(err=>console.warn('Molino del cerro:',err))
   }catch(err){console.warn('Molino del cerro:',err)}
   if(!molinoBuilt)return false
  }
  return true
 }
}
// Paquete diferido del Parque El Caminillo (junto al Paseo de la Feria).
let parqueBuilt=null,parquePromise=null
const parqueBuildArgs=()=>({scene,height,spacing,paintTex})
function buildParquePackage(mod){
 parqueBuilt=measure('parque El Caminillo',()=>hideIn1492(()=>mod.buildParqueCaminillo(parqueBuildArgs())))
 renderer.shadowMap.needsUpdate=true
 return parqueBuilt
}
function ensureParqueCaminillo(){
 if(parqueBuilt)return parqueBuilt
 const ready=registeredPackage('parque-caminillo')
 if(ready)return buildParquePackage(ready)
 if(!parquePromise){
  parquePromise=loadPackage('parque-caminillo',()=>import('./parqueCaminillo.js')).then(mod=>{
   parquePromise=null;return parqueBuilt||buildParquePackage(mod)
  }).catch(err=>{parquePromise=null;throw err})
 }
 return parquePromise
}
const parqueCaminillo={
 get meshes(){return parqueBuilt?.meshes??[]},
 ensure:ensureParqueCaminillo,
 update(x,z){
  if(!parqueBuilt){
   if(hypot(x-PARQUE_CAMINILLO.center[0],z-PARQUE_CAMINILLO.center[1])>140)return false
   try{
    const pending=ensureParqueCaminillo()
    if(pending&&typeof pending.then==='function')pending.catch(err=>console.warn('Parque El Caminillo:',err))
   }catch(err){console.warn('Parque El Caminillo:',err)}
   if(!parqueBuilt)return false
  }
  return true
 }
}
// Paquete diferido de las calles exteriores entre Puerta de Jerez y El Caminillo.
let callesJerezBuilt=null,callesJerezPromise=null
const callesJerezBuildArgs=()=>({scene,height,spacing,paintTex})
function buildCallesJerezPackage(mod){
 callesJerezBuilt=measure('calles Jerez-Caminillo',()=>mod.buildCallesJerez(callesJerezBuildArgs()))
 syncCallesJerez()
 renderer.shadowMap.needsUpdate=true
 return callesJerezBuilt
}
function ensureCallesJerez(){
 if(callesJerezBuilt)return callesJerezBuilt
 const ready=registeredPackage('calles-jerez')
 if(ready)return buildCallesJerezPackage(ready)
 if(!callesJerezPromise){
  callesJerezPromise=loadPackage('calles-jerez',()=>import('./callesJerez.js')).then(mod=>{
   callesJerezPromise=null;return callesJerezBuilt||buildCallesJerezPackage(mod)
  }).catch(err=>{callesJerezPromise=null;throw err})
 }
 return callesJerezPromise
}
const callesJerez={
 get meshes(){return callesJerezBuilt?.meshes??[]},
 ensure:ensureCallesJerez,
 update(x,z){
  if(!callesJerezBuilt){
   if(x<-145||x>75||z<-865||z>-445)return false
   try{
    const pending=ensureCallesJerez()
    if(pending&&typeof pending.then==='function')pending.catch(err=>console.warn('Calles Jerez-Caminillo:',err))
   }catch(err){console.warn('Calles Jerez-Caminillo:',err)}
   if(!callesJerezBuilt)return false
  }
  return true
 }
}
// Paquete diferido de los exteriores de San Juan de Dios y su iglesia.
let sjdBuilt=null,sjdPromise=null
const sjdBuildArgs=()=>({scene,paintTex,height,spacing})
function buildSJDPackage(mod){
 sjdBuilt=measure('San Juan de Dios',()=>hideIn1492(()=>mod.buildSanJuanDios(sjdBuildArgs())))
 renderer.shadowMap.needsUpdate=true
 return sjdBuilt
}
function ensureSanJuanDios(){
 if(sjdBuilt)return sjdBuilt
 const ready=registeredPackage('san-juan-dios')
 if(ready)return buildSJDPackage(ready)
 if(!sjdPromise){
  sjdPromise=loadPackage('san-juan-dios',()=>import('./sanJuanDios.js')).then(mod=>{
   sjdPromise=null;return sjdBuilt||buildSJDPackage(mod)
  }).catch(err=>{sjdPromise=null;throw err})
 }
 return sjdPromise
}
const sanJuanDios={
 get meshes(){return sjdBuilt?.meshes??[]},
 ensure:ensureSanJuanDios,
 update(x,z){
  if(!sjdBuilt){
   if(hypot(x-SJD_CENTER[0],z-SJD_CENTER[1])>150)return false
   try{
    const pending=ensureSanJuanDios()
    if(pending&&typeof pending.then==='function')pending.catch(err=>console.warn('San Juan de Dios:',err))
   }catch(err){console.warn('San Juan de Dios:',err)}
   if(!sjdBuilt)return false
  }
  return true
 }
}

// Paquete diferido de la Torre de Doña Blanca, junto a la Iglesia Mayor.
let torreBlancaBuilt=null,torreBlancaPromise=null
const torreBlancaBuildArgs=()=>({scene,paintTex,height,spacing})
function buildTorreBlancaPackage(mod){
 torreBlancaBuilt=measure('Torre de Doña Blanca',()=>mod.buildTorreBlanca(torreBlancaBuildArgs()))
 syncTorreBlanca()
 renderer.shadowMap.needsUpdate=true
 return torreBlancaBuilt
}
function ensureTorreBlanca(){
 if(torreBlancaBuilt)return torreBlancaBuilt
 const ready=registeredPackage('torre-blanca')
 if(ready)return buildTorreBlancaPackage(ready)
 if(!torreBlancaPromise){
  torreBlancaPromise=loadPackage('torre-blanca',()=>import('./torreBlanca.js')).then(mod=>{
   torreBlancaPromise=null;return torreBlancaBuilt||buildTorreBlancaPackage(mod)
  }).catch(err=>{torreBlancaPromise=null;throw err})
 }
 return torreBlancaPromise
}
const torreBlanca={
 get meshes(){return torreBlancaBuilt?.meshes??[]},
 ensure:ensureTorreBlanca,
 update(x,z){
  if(!torreBlancaBuilt){
   if(hypot(x-TORRE_BLANCA.center[0],z-TORRE_BLANCA.center[1])>120)return false
   try{
    const pending=ensureTorreBlanca()
    if(pending&&typeof pending.then==='function')pending.catch(err=>console.warn('Torre de Doña Blanca:',err))
   }catch(err){console.warn('Torre de Doña Blanca:',err)}
   if(!torreBlancaBuilt)return false
  }
  return true
 }
}
const gardens=garden({scene,height,spacing,block,piece,ball,box},arrierosMeshes[0].material.map,belen.at(-1).material.map,plazaTex)
castle=buildCastle({scene,paintTex,height,spacing,box,poly,lanes,openPavement,
 perimeter:monuments[3],boundary:walls[1],inner:walls[2],road:roads.find(r=>r.id===1320132830).p})
mark('monumentos y castillo')
flush()
seed=savedSeed
const chunks=[...streetMeshes,alameda.crowns,marketTrees,...victoria.meshes,...monasteryMeshes,...arrierosMeshes,...atahonaMeshes,...sanJuan,...belen,...musulmanesMeshes,...mayorMeshes,...santiago.meshes,...pastoraMeshes,...alamoMeshes,...puntoMeshes,...descalzasMeshes,...gardens,...castle.meshes]
for(const {g,arr,kind} of meshData.values()){
 const material=kind?mat.clone():mat
 if(kind)bulbs.set(kind,material)
 const add=(slice,isHidden)=>{
  if(!slice.length)return
  const m=new T.InstancedMesh(g,material,slice.length)
  slice.forEach(([matrix,col],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,col)})
  m.castShadow=m.receiveShadow=true;m.computeBoundingSphere()
  if(isHidden){m.userData.ocultoEn1492=true;m.userData.houseDetail=true;houseDetailMeshes.push(m)}
  scene.add(m);chunks.push(m)
 }
 add(arr.filter(e=>!e[2]),false)
 add(arr.filter(e=>e[2]),true)
}
meshData.clear()
mark('instancias')
function model(parent,g,x,y,z,w,h,d,c){
 let m=new T.Mesh(g,new T.MeshLambertMaterial({color:c}));m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m}
function group(parent,x=0,y=0,z=0){let m=new T.Group();m.position.set(x,y,z);parent.add(m);return m}
function groundNormal(x,z,r){
 return new V(surface(x-r,z)-surface(x+r,z),2*r,surface(x,z-r)-surface(x,z+r)).normalize()
}
function person(shirt,skin,player){
 let m=group(scene),body=group(m),limbs=[]
 let B=(...a)=>model(body,unit,...a),O=(...a)=>model(body,ball,...a)
 const jersey=[B(0,1.05,0,.49,.59,.32,shirt)],hat=[],trim=[]
 B(0,.78,0,.45,.17,.3,ink)
 B(0,1.39,0,.2,.17,.2,skin);O(0,1.6,.02,.236,.272,.231,skin);O(0,1.72,-.028,.25,.19,.25,0x462e29)
 B(0,1.57,-.169,.345,.19,.121,0x462e29)
 for(let s of [-1,1]){
 let arm=group(body,.315*s,1.28,0),leg=group(body,.132*s,.78,0)
 jersey.push(model(arm,unit,0,-.08,0,.162,.26,.23,shirt));model(arm,unit,0,-.351,.014,.134,.32,.156,skin);model(arm,ball,0,-.54,.04,.078,.115,.092,skin)
 model(leg,unit,0,-.312,0,.206,.647,.24,0x324965);model(leg,unit,0,-.663,.05,.22,.155,.365,cream);model(leg,unit,0,-.744,.05,.232,.064,.38,ink)
 B(s*.094,1.61,.224,.036,.048,.036,ink);limbs.push([arm,leg,s])
 }
 if(player){
 hat.push(O(0,1.81,-.011,.287,.143,.278,0xaf3828),B(0,1.77,.237,.4,.042,.28,0xbe422a))
 // Ribetes y cuello del traje de gala. No cambian la silueta de colisión.
 for(const [arm,,side] of limbs){
  trim.push(model(arm,unit,0,-.18,0,.17,.035,.238,0xffd469))
  trim.push(B(side*.064,1.29,.168,.126,.069,.024,0xf6e6c6))
  trim.at(-1).rotation.z=side*.51
 }
 trim.push(B(0,1.16,.17,.065,.185,.028,0x97262a))
 trim.forEach(piece=>piece.visible=false)
 for(let s of [-1,1])B(s*.165,1.18,0,.062,.409,.394,0x6a4830)
 B(0,1.08,-.234,.402,.47,.216,0x8c4c28);B(0,1.14,-.27,.376,.377,.22,0xde8b38);B(0,1.23,-.387,.39,.148,.055,0xf1ad52);B(0,1.16,-.42,.082,.135,.05,0x77412a)
 }
 let shadow=new T.Mesh(new T.CircleGeometry(.44,16),new T.MeshBasicMaterial({transparent:true,opacity:.26,color:0x37291b,depthWrite:false}));shadow.rotation.x=-PI/2;shadow.position.y=.095;m.add(shadow)
 return {m,dress:(id,gold)=>{
  const color=outfits.find(o=>o[0]===id)[2]
  jersey.forEach(piece=>piece.material.color.set(color))
  hat.forEach((piece,i)=>piece.material.color.set(gold?(i?0xffdb72:0xf5ab28):(i?0xbe422a:0xaf3828)))
  trim.forEach(piece=>piece.visible=id==='gala')
 },place:(x,z)=>{
  m.position.set(x,footHeight(x,z),z)
  shadow.quaternion.setFromUnitVectors(new V(0,0,1),groundNormal(x,z,.44).applyAxisAngle(new V(0,1,0),-m.rotation.y))
 },pose:(p,v)=>{for(let [arm,leg,s] of limbs){arm.rotation.x=sin(p)*.57*s*v;leg.rotation.x=-sin(p)*.67*s*v}body.position.y=.025+abs(sin(p))*.084*v},
 scooterPose:()=>{for(let [arm,leg] of limbs){arm.rotation.x=-1.12;leg.rotation.x=0}body.position.y=.025},limbs}
}
const cars=[...parking,...puntoParking,...santiagoParking].map(space=>vehicle(scene,space,(x,z)=>height(x,z)+kerbRise(x,z)))
const groundGrid=grid.slice()
let driving=null,viewOffset=0,shoulder=0,usingScooter=false
function parkObstacles(except){
 grid.set(groundGrid)
 if(en1492)return
 for(const car of cars)if(car!==except)poly(outline(car),.47,[],false)
}
parkObstacles(null)
const hero=person(0x137677,0xe29d6e,true),people=[];hero.m.rotation.y=.36
// Patinete eléctrico del jugador: se muestra bajo el personaje al activarlo.
const playerScooter=new T.Group();playerScooter.name='Patinete eléctrico del jugador';playerScooter.visible=false
{
 const sm=c=>new T.MeshLambertMaterial({color:c})
 const sb=(x,y,z,w,h,d,c,rx=0,rz=0)=>{const m=new T.Mesh(unit,sm(c));m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.x=rx;m.rotation.z=rz;m.castShadow=true;playerScooter.add(m);return m}
 sb(0,.145,0,.18,.045,.64,0x202126);sb(0,.174,0,.17,.014,.58,0xed9b22)
 const wheelGeo=new T.CylinderGeometry(.095,.095,.045,16),hubGeo=new T.CylinderGeometry(.055,.055,.052,12)
 for(const zz of [-.31,.31]){
  const w=new T.Mesh(wheelGeo,sm(0x202126));w.rotation.z=PI/2;w.position.set(0,.11,zz);w.castShadow=true;playerScooter.add(w)
  const h=new T.Mesh(hubGeo,sm(0x41444a));h.rotation.z=PI/2;h.position.copy(w.position);playerScooter.add(h)
 }
 sb(0,.56,.33,.055,.86,.055,0x202126,-.18);sb(0,.94,.245,.5,.045,.055,0x202126)
 sb(0,.94,.245,.18,.07,.08,0xed9b22);sb(0,.92,.285,.05,.05,.03,0xfffacf);sb(0,.2,-.322,.09,.035,.04,0xff3525)
}
hero.m.add(playerScooter)
// Colocar a los vecinos en el primer hueco libre cercano a su punto de paso.
function walkerSpot(c){
 for(const r of [c.r,min(c.r,4),min(c.r,2.5),1.2]){
  for(let ring=0;ring<=30;ring+=1.5){
   const n=ring?Math.max(8,Math.ceil(ring*2)):1
   for(let k=0;k<n;k++){
    const ang=k*2*PI/n,px=c.x+cos(ang)*ring,pz=c.z+sin(ang)*ring
    if(!rawFree(px,pz))continue
    if(Array.from({length:41},(_,j)=>r*(j/20-1)).every(d=>rawFree(px+sin(c.a)*d,pz+cos(c.a)*d)))
     return {x:px,z:pz,r,a:c.a}
   }
  }
 }
 return null
}
for(const c of CIUDADANOS){
 if(c.fixed)continue
 const spot=walkerSpot(c)
 if(!spot)continue
 people.push({name:c.name,npc:person(c.shirt,0xcf8d62,false),x:spot.x,z:spot.z,r:spot.r,a:spot.a})
}
// Los dos pasillos del mercado conservan sus recorridos propios.
for(const [u,d,r,angle,shirt,name] of [[-2.57,-13.7,5.9,marketHeading,0xb25b3c,'Berta'],[.4,-21.54,5.36,marketHeading-PI/2,0x2d6872,'Calixto']]){
 const [px,pz]=marketPoint(u,d)
 people.push({name,npc:person(shirt,0xcf8d62,false),x:px,z:pz,r,a:angle})
}
bindPeople(people)
const belenView=['Vista de Belén · Iglesia Mayor',128.5,-79]
const caballerizasDestination=['Caballerizas del Duque',134,-47.6]
const molinoDestination=['Molino del cerro del Castillo',257.4,-74.5]
const iglesiaSJDDest=iglesiaSJDDestination,institutoSJDDest=institutoSJDDestination
const pabellonDestination=['Pabellón Barucio Caropo',-238.5,-1001.5]
const parqueCaminilloDestination=['Parque El Caminillo',...PARQUE_CAMINILLO.center]
const torreBlancaDest=torreBlancaDestination
// Lugares singulares del casco histórico: destinos del mapa, sin sellos ni premios.
const goals=[['Ayuntamiento',18,46],['La Alameda',-7,-23],['Arco de Belén',130,-81.5],['Santa María',161,-148],['El castillo',271,78]]
// Oráculo del Doctor Thebussem: busto en la esquina de San Juan con Hércules.
const ORACLE={x:-23.9,z:-123.9,r:3.1,label:'Dr. Thebussem'}
const updateNeighbors=buildNeighbors({person,model,unit})
const scooter=buildScooter(scene,height)
const residents=[...people,...traders,{npc:scooter}]
const walkers=residents.map(p=>p.npc)
const lightingRig=lighting({scene,sun,renderer,height,cx:cxDEM,cz:czDEM,half,points:sources,bulbs,walkers:[hero,...walkers]})
const {sky}=lightingRig
mark('vecinos, luces y horneado')
let odometer=0
let x=2,z=4,yaw=.36,pitch=.154,first=false,auto=false,open=false,step=0,keys={},via,route=[],toastEnd=0,audio
let waypoint=null,showGuide=true
const destination=()=>waypoint
// Estado completo de la partida: postura, coche, hora y preguntas.
// Formato v3 en guardado.js: partida principal, ranuras manuales, migración v2,
// copias JSON y códigos/enlaces comprimidos.
let lastSavedAt=0,lastSaveOk=true,startOpen=true,savesOpen=false
let pendingLinkSave=null,pendingLinkError='',lastShareCode=''
function currentPose(){
 if(driving&&cars.includes(driving))return {
  mode:'drive',car:cars.indexOf(driving),x:+driving.x.toFixed(3),z:+driving.z.toFixed(3),
  yaw:+driving.yaw.toFixed(4),pitch:+pitch.toFixed(4),first:!!first}
 return {mode:'walk',x:+x.toFixed(3),z:+z.toFixed(3),yaw:+yaw.toFixed(4),pitch:+pitch.toFixed(4),first:!!first}
}
function exportSnapshot(){
 return {pose:currentPose(),time:+lightingRig.seconds.toFixed(3),worldTime:+worldTime.toFixed(3),
  distance:+odometer.toFixed(3),missions:missions.snapshot(),scooter:!!usingScooter,
  viaje:!!en1492,showGuide:!!showGuide,waypoint:waypoint?[...waypoint]:null}
}
function updateSaveStatus(){
 const el=$('saveStatus');if(!el)return
 const text=lastSaveOk?(lastSavedAt?'Guardado '+formatAgo(lastSavedAt):'Guardado local activado'):'No se pudo guardar en este navegador'
 if(el.textContent!==text)el.textContent=text
}
function saveState(){
 const save=saveToSlot(currentSlot,exportSnapshot())
 if(save){lastSavedAt=save.savedAt;lastSaveOk=true;updateSaveStatus();return save}
 lastSaveOk=false;updateSaveStatus();return null
}
function applyPose(data){
 const num=v=>typeof v==='number'&&Number.isFinite(v),savedFirst=!!data.first
 if(!en1492&&data.mode==='drive'&&num(data.x)&&num(data.z)&&num(data.yaw)){
  const car=Number.isInteger(data.car)?cars[data.car]:null
  if(car&&inZone(data.x,data.z)&&!collision({x:data.x,z:data.z,yaw:data.yaw},car,cars,[],lanes,inZone)){
   for(const other of cars)other.reset()
   Object.assign(car,{x:data.x,z:data.z,yaw:data.yaw})
   driving=car;auto=false;usingScooter=false;playerScooter.visible=false;keys={};drag=null;viewOffset=0;shoulder=null
   x=car.x;z=car.z;yaw=car.yaw;first=savedFirst
   pitch=clamp(num(data.pitch)?data.pitch:(first?.04:.154),-.55,.87)
   car.active(true);refreshGrid(car);plan();setDrivingUI()
   return true
  }
 }
 if(!num(data.x)||!num(data.z))return false
 if(!inside(data.x,data.z))return false
 let px=data.x,pz=data.z
 if(!free(px,pz)){
  let q=null
  for(const r of [4,8,16]){q=nearest(px,pz,r);if(q)break}
  // Una partida antigua con la pose en una zona que aún no está abierta se
  // recoloca en el punto de partida del nivel 1.
  if(!q)q=[2,4]
  px=q[0];pz=q[1]
 }
 if(driving){driving=null;setDrivingUI()}
 for(const car of cars)car.reset()
 x=px;z=pz;yaw=num(data.yaw)?data.yaw:.36;first=savedFirst
 pitch=clamp(num(data.pitch)?data.pitch:(first?.04:.154),-1.28,.87)
 auto=false;keys={};drag=null;viewOffset=0;step=0;resetJoystick()
 refreshGrid();plan();setDrivingUI();hero.m.rotation.y=yaw
 return true
}
function applySnapshot(data){
 if(!data||typeof data!=='object')return false
 if(data.missions)missions.restore(data.missions)
 en1492=data.viaje===true&&viajeDesbloqueado()
 usingScooter=data.scooter===true&&!en1492
 syncLevelZones()
 if(typeof data.time==='number'&&Number.isFinite(data.time))lightingRig.setTime(data.time)
 if(typeof data.worldTime==='number'&&Number.isFinite(data.worldTime))worldTime=data.worldTime
 if(typeof data.distance==='number'&&Number.isFinite(data.distance)&&data.distance>=0)odometer=data.distance
 if(typeof data.showGuide==='boolean')showGuide=data.showGuide
 if(Array.isArray(data.waypoint)&&data.waypoint.length===3&&Array.isArray(data.waypoint.slice(1)))waypoint=snapDestination(data.waypoint)
 else waypoint=null
 const ok=data.pose?applyPose(data.pose):false
 if(usingScooter&&(!scooterUnlocked()||insideBuilding(x,z)))usingScooter=false
 playerScooter.visible=usingScooter;updateScooterUI()
 if(typeof dress==='function')dress()
 applyViajeVisuals()
 plan()
 return ok
}
function restoreState(){
 const save=loadSlot(currentSlot)
 if(save){
  lastSavedAt=save.savedAt||0;lastSaveOk=true
  const ok=applySnapshot(save.state)
  updateSaveStatus()
  return ok
 }
 let legacy=null
 try{legacy=JSON.parse(localStorage.getItem(LEGACY_POSE_KEY))}catch{}
 if(legacy&&legacy.v===1)return applyPose(legacy)
 return false
}
function loadSaveObject(save,asPrimary=true){
 if(!save||!save.state)return false
 if(!applySnapshot(save.state))return false
 if(asPrimary)saveState()
 else{lastSavedAt=save.savedAt||Date.now();updateSaveStatus()}
 return true
}
function spawn(){
 if(driving){driving=null;setDrivingUI()}
 for(const car of cars)car.reset()
 x=2;z=4;yaw=.36;pitch=first?.04:.154;auto=false;keys={};viewOffset=0;resetJoystick()
 refreshGrid()
 if(waypoint)waypoint=snapDestination(waypoint)
 plan();saveState()
}
function newGame(){
 waypoint=null;auto=false;showGuide=true;first=false;step=0;usingScooter=false;playerScooter.visible=false;resetJoystick()
 en1492=false
 missions.reset();syncLevelZones();applyViajeVisuals();updateScooterUI();lightingRig.setTime(0);worldTime=0;odometer=0
 if(driving){driving=null;setDrivingUI()}
 for(const car of cars)car.reset()
 if(typeof journal!=='undefined'&&journal&&journal.open&&typeof journal.close==='function')journal.close()
 spawn();plan();if(typeof dress==='function')dress();saveState()
}
function saveSummaryLine(save){
 const s=save.summary||summarizeSave(save.state)
 const dist=(s.distance/1000).toFixed(2).replace('.',',')+' km'
 const completed=save.state?.missions?.completed
 const list=Array.isArray(completed)?completed:[]
 const level=Array.isArray(completed)?nivelActual(list):NIVELES[0]
 const total=level.preguntas.length
 const done=Array.isArray(completed)?list.filter(id=>level.preguntas.includes(id)).length:Math.min(total,s.questions||0)
 return 'Nivel '+level.id+' · '+Math.min(done,total)+'/'+total+' preguntas · '+dist
}
function describeSave(save){
 if(!save)return 'Vacía'
 const when=save.savedAt?'Guardado '+formatAgo(save.savedAt):'Partida guardada anteriormente'
 return (save.migrated?'Partida antigua migrada':when)+' · '+saveSummaryLine(save)
}
function hasAnySave(){return SLOT_IDS.some(id=>!!loadSlot(id))}
function startUrlNote(){
 let local=false
 try{local=typeof location!=='undefined'&&location.protocol==='file:'}catch{}
 if(local)return 'Estás abriendo una copia local. Para que el progreso se conserve y puedas retomarlo, usa la URL oficial: '+CANONICAL_URL
 return 'Tus partidas se guardan en este dispositivo. URL oficial: '+CANONICAL_URL
}
function refreshStartLink(){
 const box=$('startLinkBox'),info=$('startLinkInfo'),load=$('startLinkLoad'),disc=$('startLinkDiscard')
 if(!box||!info||!load||!disc)return
 if(pendingLinkSave){
  box.hidden=false;info.textContent='Enlace de partida recibido · '+describeSave(pendingLinkSave)
  load.hidden=false;load.disabled=false;disc.textContent='Descartar enlace'
 }else if(pendingLinkError){
  box.hidden=false;info.textContent='No se pudo leer el enlace: '+pendingLinkError
  load.hidden=true;load.disabled=true;disc.textContent='Cerrar aviso'
 }else box.hidden=true
}
// Frases de arranque: una al azar en cada pantalla inicial para enseñar
// posibilidades del juego y animar a desbloquear niveles y secretos.
const START_FEATURES=[
 'Puedes recorrer Medina en coche: acércate a uno y pulsa Acción para subir.',
 'Puedes entrar en la Iglesia Mayor, Santiago y la Victoria, recorrer sus interiores y pasear por el Arco de Belén.',
 'Puedes hablar con los vecinos: te harán preguntas sobre Medina Sidonia y te darán pistas.',
 'Puedes resolver los 9 niveles de acertijos y abrir zonas nuevas del mapa.',
 'Puedes visitar la Plaza de Abastos, el castillo, la muralla y el molino.',
 'Puedes cambiar a primera persona con «Hacer foto» para encuadrar monumentos y calles.',
 'Puedes usar el patín eléctrico desde el nivel 3 con el botón Patín o la tecla P; se desactiva al entrar en un edificio.',
 'Al completar el nivel 9 podrás viajar al Medina Sidonia de 1492 desde el Arco de la Pastora.',
 'Muy pronto podrás bajar a las cloacas romanas y entrar en el castillo.',
 'Puedes consultar al Doctor Thebussem en Calle San Juan: te dará la respuesta exacta de una pregunta abierta a cambio de kilómetros recorridos.',
 'Muy pronto habrá más secretos y logros por descubrir.'
]
function refreshStartScreen(){
 const save=loadSlot(PRIMARY_SLOT)
 const info=$('startSaveInfo'),cont=$('startContinue'),newBtn=$('startNew'),savesBtn=$('startSaves')
 if(info)info.textContent=save?'Partida principal · '+describeSave(save):'No hay ninguna partida guardada en este dispositivo.'
 if(cont){cont.hidden=!save;cont.disabled=!save}
 if(newBtn)newBtn.textContent=save?'Nueva partida':'Empezar a jugar'
 if(savesBtn)savesBtn.textContent=hasAnySave()?'Cargar partida':'Importar o cargar partida'
 const feature=$('startFeature')
 if(feature)feature.textContent=START_FEATURES[Math.floor(Math.random()*START_FEATURES.length)]
 const note=$('startUrlNote');if(note)note.textContent=startUrlNote()
 refreshStartLink()
}
function showStartScreen(){
 startOpen=true;refreshStartScreen();const el=$('start');if(el)el.hidden=false
 const loading=$('loading');if(loading)loading.hidden=true
}
function finishStartScreen(){
 startOpen=false;const el=$('start');if(el)el.hidden=true
}
function confirmAction(text){
 try{return typeof window!=='undefined'&&typeof window.confirm==='function'?window.confirm(text):true}catch{return true}
}
function clearHashLink(){
 try{
  if(typeof location!=='undefined'&&location.hash.includes('partida=')&&typeof history!=='undefined'&&history.replaceState)
   history.replaceState(null,'',location.pathname+location.search)
 }catch{}
}
function setTransferMsg(text){
 const el=$('transferMsg');if(el)el.textContent=text
}
function makeButton(text,onclick){
 const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=onclick;return b
}
function renderSlots(){
 const list=$('saveSlots');if(!list)return
 list.replaceChildren()
 for(const {id,name,save} of listSlots()){
  const card=document.createElement('div');card.className='slot'+(save?'':' empty')
  const head=document.createElement('div');head.className='slot-head'
  const title=document.createElement('strong');title.textContent=name
  const meta=document.createElement('small');meta.className='slot-meta';meta.textContent=save?describeSave(save):'Vacía'
  head.append(title,meta);card.append(head)
  const row=document.createElement('div');row.className='slot-actions'
  if(save){
   row.append(makeButton('Cargar',()=>{
    if(!startOpen&&!confirmAction('¿Cargar '+name+'? Se sustituirá la partida en curso.'))return
    if(loadSaveObject(save)){
     savesOpen=false;const d=$('saves');if(d){if(typeof d.close==='function'){try{d.close()}catch{}}else d.open=false}
     finishStartScreen();clearHashLink();pendingLinkSave=null;pendingLinkError='';msg('Partida cargada: '+name)
    }else setTransferMsg('No se pudo cargar la partida')
   }))
  }
  row.append(makeButton(id===PRIMARY_SLOT?'Guardar ahora':'Guardar aquí',()=>{
   if(save&&!confirmAction('¿Sobrescribir '+name+'?'))return
   const saved=saveToSlot(id,exportSnapshot())
   if(saved){lastSavedAt=saved.savedAt;lastSaveOk=true;updateSaveStatus();renderSlots();setTransferMsg(name+' guardada.')}
   else setTransferMsg('No se pudo guardar la partida')
  }))
  if(save){
   row.append(makeButton('Exportar',()=>exportSaveFile(save)))
   if(id!==PRIMARY_SLOT)row.append(makeButton('Borrar',()=>{
    if(!confirmAction('¿Borrar '+name+'?'))return
    deleteSlot(id);renderSlots();setTransferMsg(name+' borrada.')
   }))
  }
  card.append(row);list.append(card)
 }
}
function openSaves(){
 savesOpen=true;setTransferMsg('');renderSlots()
 const d=$('saves')
 if(d){if(typeof d.showModal==='function'){try{d.showModal()}catch{d.open=true}}else d.open=true}
}
function closeSaves(){
 savesOpen=false;const d=$('saves')
 if(d){if(typeof d.close==='function'){try{d.close()}catch{}}else d.open=false}
 if(startOpen)refreshStartScreen()
 else{try{$('atlas')?.focus?.({preventScroll:true})}catch{}}
}
function stampForFile(){
 try{return new Date().toISOString().slice(0,16).replace(/[-:T]/g,'')}catch{return 'partida'}
}
function exportSaveFile(save){
 try{
  const data=save||makeSave(exportSnapshot())
  const blob=new Blob([JSON.stringify(data,null,1)],{type:'application/json'})
  const url=URL.createObjectURL(blob)
  const a=document.createElement('a');a.href=url;a.download='medina-partida-'+stampForFile()+'.json'
  if(typeof a.click==='function')a.click()
  setTimeout(()=>{try{URL.revokeObjectURL(url)}catch{}},1000)
  setTransferMsg('Copia .json descargada.')
 }catch(e){setTransferMsg('No se pudo descargar la copia: '+e.message)}
}
function applyImportedSave(save,sourceLabel){
 if(!save)return false
 const exists=loadSlot(PRIMARY_SLOT)
 if(exists&&!confirmAction('¿Cargar la partida de '+sourceLabel+'? Se guardará como partida principal y sustituirá la actual.'))return false
 if(!loadSaveObject(save)){setTransferMsg('No se pudo aplicar la partida');return false}
 savesOpen=false;const d=$('saves');if(d){if(typeof d.close==='function'){try{d.close()}catch{}}else d.open=false}
 finishStartScreen();clearHashLink();pendingLinkSave=null;pendingLinkError='';lastShareCode=''
 msg('Partida importada ('+sourceLabel+')')
 return true
}
async function copyToClipboard(text){
 try{if(typeof navigator!=='undefined'&&navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(text);return true}}catch{}
 try{const f=$('shareText');if(f){f.focus?.();f.select?.();if(typeof document.execCommand==='function'&&document.execCommand('copy'))return true}}catch{}
 return false
}
async function makeCurrentSaveCode(){
 const save=makeSave(exportSnapshot())
 lastShareCode=await encodeSaveCode(save)
 const field=$('shareText');if(field)field.value=lastShareCode
 return lastShareCode
}
function shareLinkBase(){
 try{
  if(typeof location!=='undefined'&&/^https?:$/.test(location.protocol))
   return (location.origin+location.pathname).replace(/#.*$/,'')
 }catch{}
 return CANONICAL_URL
}
async function decodeHashLink(){
 let loc=null
 try{loc=typeof location!=='undefined'?location:null}catch{}
 if(!loc||!loc.hash||!loc.hash.includes('#partida='))return
 try{pendingLinkSave=await decodeSaveCode(loc.hash);pendingLinkError=''}
 catch(e){pendingLinkSave=null;pendingLinkError=e&&e.message?e.message:'Enlace no válido'}
 if(startOpen)refreshStartLink()
 else if(pendingLinkSave)applyImportedSave(pendingLinkSave,'el enlace')
 else if(pendingLinkError)msg('No se pudo leer el enlace de partida: '+pendingLinkError,4800)
}
// Cost in units of 5 cm. Prefer the interior of a street to skimming walls.
// Dial's algorithm uses cyclic buckets, with an extra cost of up to 12 for steep edges.
const steps=[1,-1,W,-W,W+1,W-1,1-W,-1-W]
const edgeCost=new Uint8Array(W*H),levels=new Float32Array(W*H),bucketCount=35
for(let k=0;k<grid.length;k++)if(!groundGrid[k])levels[k]=surface(eastOf(k),southOf(k))
// Volver a calcular solo al cambiar de vehículo o aparcar. Conservar la
// componente peatonal de la Alameda aunque se hayan movido los coches.
const queue=new Int32Array(W*H),connected=new Uint8Array(W*H)
function refreshGrid(except=null){
 parkObstacles(except)
 connected.fill(0);edgeCost.fill(0)
 const start=idx(2,4)
 let count=1
 queue[0]=start;connected[start]=1
 for(let head=0;head<count;head++){
  const k=queue[head]
  for(let i=0;i<4;i++){
   const j=k+steps[i]
   if(!grid[j]&&zonaGrid[j]&&!connected[j]){connected[j]=1;queue[count++]=j}
  }
 }
 for(let k=0;k<grid.length;k++)if(!connected[k])grid[k]=1
 for(let i=0;i<count;i++){
  const k=queue[i]
  for(let step of steps){
   if(grid[k+step]){edgeCost[k]=8;break}
   if(grid[k+2*step])edgeCost[k]=2
  }
 }
}
refreshGrid()
mark('rejilla y relleno')
function plan(){
 via=new Int32Array(W*H);via.fill(-1);if(!destination()){for(let k=0;k<via.length;k++)if(!grid[k])via[k]=k;auto=false;return}
 const [,gx,gz]=destination()
 let start=idx(gx,gz)
 // Si un destino antiguo o externo cayera en una celda cerrada, arrancar la
 // búsqueda desde el hueco libre más cercano en vez de dejar la ruta vacía.
 if(!inZone(gx,gz)||grid[start]){
  let spot=inZone(gx,gz)?nearest(gx,gz,8):null
  if(!spot&&inZone(gx,gz))spot=nearest(gx,gz,64)
  if(!spot){auto=false;return}
  start=idx(spot[0],spot[1])
 }
 const costs=new Int32Array(W*H).fill(2147483647),buckets=Array.from({length:bucketCount},()=>[])
 costs[start]=0;via[start]=start;buckets[0].push(start)
 let pending=1,d=0
 while(pending){
  while(!buckets[d%bucketCount].length)d++
  let a=buckets[d%bucketCount].pop();pending--
  if(costs[a]!==d)continue
  for(let step of steps){
   let p=a+step,diagonal=abs(step)>1&&abs(step)!==W
   if(grid[p]||costs[p]<=d)continue
   if(diagonal&&(grid[a+Math.sign(step)*W]||grid[p-Math.sign(step)*W]))continue
   let rise=levels[p]-levels[a],flat=diagonal?14:10
   // Quadratic grade penalty in 5 cm units. Max edge cost is 14 + 8 + 12.
   let cost=d+flat+edgeCost[p]+min(12,round(400*rise*rise/flat))
   if(cost>=costs[p])continue
   costs[p]=cost;via[p]=a;buckets[cost%bucketCount].push(p);pending++
  }
 }
}
let routeLength=0
function updatePath(){
 route=[];routeLength=0
 if(!destination())return
 let k=idx(x,z)
 // Al rozar una esquina, el centro puede caer en una celda cerrada a pie.
 if(driving&&via[k]<0){
  const q=nearest(x,z,1)
  if(q)k=idx(...q)
 }
 for(let t=0;t<grid.length&&k>=0;t++){
  route.push([eastOf(k),southOf(k)])
  let p=via[k]
  if(p===k){
   // El último punto de una foto puede caer entre nodos de la rejilla.
   const [,gx,gz]=destination(),dx=gx-eastOf(k),dz=gz-southOf(k)
   if(dx||dz){route.push([gx,gz]);routeLength+=hypot(dx,dz,surface(gx,gz)-surface(eastOf(k),southOf(k)))}
   break
  }
  if(p<0)break
  routeLength+=hypot(eastOf(p)-eastOf(k),southOf(p)-southOf(k),levels[p]-levels[k])
  k=p
 }
}
plan()
mark('planificación inicial')
function msg(s,d=3100){$('toast').textContent=s;$('toast').classList.add('show');toastEnd=performance.now()+d}
function unlockNotice(text){msg(text,5600);try{ding()}catch{}}
function ding(){
 try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume()
 for(let [i,h] of [659,988].entries()){
 let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.111;o.frequency.value=h;g.gain.setValueAtTime(.065,t);g.gain.exponentialRampToValueAtTime(.001,t+.45);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.5)}}catch{}
}
function collect(){
 // Check graph proximity too, so a thin wall cannot count as arrival.
 const photo=arrivalViews.get(waypoint)?.photo
 const arrivalRadius=auto&&photo ? .37 : 1.25
 if(waypoint&&hypot(waypoint[1]-x,waypoint[2]-z)<arrivalRadius){
  let k=idx(x,z)
  for(let i=0;i<3;i++)k=via[k]
  if(k===idx(waypoint[1],waypoint[2])){
   const name=waypoint[0]
   if(photo&&auto&&!driving){
    // Repetir el encuadre de la foto con independencia de la celda de llegada.
    x=waypoint[1];z=waypoint[2]
    first=true;setDrivingUI()
    yaw=hero.m.rotation.y=photo(cam.aspect)
    pitch=arrivalViews.get(waypoint).first
   }
   waypoint=null;auto=false;plan()
   if(!driving&&investigations().length)msg('Pulsa Investigar para seguir la pista')
   else if(name===santiagoDestination[0])msg('Santiago · Cruza la reja del patio y acércate a la puerta de madera',4900)
   else if(name===santiagoSquare[0])msg('Plazuela de Santiago · Para entrar, sube por la derecha hasta la reja del patio',5600)
   else if(name===patioVisit[0][0])msg('Patio de Santiago · Entra y gira a la derecha para ver el altar mayor',5200)
   else if(name===mayorInteriorDestination[0])msg('Iglesia Mayor · Recorre las tres naves y sube al altar mayor',4900)
   else if(name===victoriaInteriorDestination[0])msg('Iglesia de la Victoria · Recorre las tres naves y sube al altar mayor',4900)
   else msg('Has llegado a '+name,3900)
  }
 }
}
// Acción contextual. El destino temporal se mantiene separado del marcador
// elegido por el jugador.
function setDrivingUI(){
 const active=!!driving
 $('hud').classList.toggle('driving',active)
 $('guide').disabled=active
 $('pedals').hidden=!active
 $('camera').innerText=active?(first?'Exterior':'Capó'):(first?'Salir de la foto':'Hacer foto')
 updateScooterUI()
 $('tips').innerHTML=active?'<kbd>↑ ↓</kbd> Acelerar y retroceder　<kbd>← →</kbd> Girar　<kbd>Espacio</kbd> Frenar':
  '<kbd>↑ ↓</kbd> Caminar　<kbd>← →</kbd> Girar　<kbd>Mayús</kbd> Despacio　<kbd>Arrastra</kbd> Mirar'
 uiTime=-200
}
function accessible(car,u,v){
 if(hypot(car.x-u,car.z-v)>2.94)return false
 for(let j=1;j<12;j++){
  const a=u+(car.x-u)*j/12,b=v+(car.z-v)*j/12
  if(solidGrid[idx(a,b)]||cars.some(other=>other!==car&&covers(other,a,b,.1)))return false
 }
 return true
}
function nearCar(){
 if(en1492)return null
 let best=null,dist=Infinity
 for(const car of cars){
  const d=hypot(car.x-x,car.z-z)
  if(d<dist&&accessible(car,x,z)){best=car;dist=d}
 }
 return best
}
function door(car){
 // Buscar ambos lados, dejando espacio para el cuerpo del peatón.
 for(const offset of [0,.5,-.5,1,-1,1.5,-1.5])for(const side of [1,-1]){
  const [u,v]=local(car,side*1.72,offset)
  const a=round(2*u)/2,b=round(2*v)/2
  if(free(a,b)&&accessible(car,a,b))return [a,b]
 }
 for(const end of [-1,1]){
  const [a,b]=local(car,0,end*2.7)
  if(free(a,b)&&accessible(car,a,b))return [a,b]
 }
}
function cancelAuto(){
 if(!auto)return
 auto=false;uiTime=-200
}
function enterCar(car){
 if(en1492){msg('En 1492 todavía no hay coches.');return}
 if(!accessible(car,x,z)){msg('Acércate un poco más al coche.');return}
 if(usingScooter){usingScooter=false;playerScooter.visible=false}
 driving=car;auto=false;keys={};drag=null;viewOffset=0;resetJoystick()
 x=car.x;z=car.z;yaw=car.yaw;pitch=first?.04:.154
 shoulder=null;car.active(true);refreshGrid(car);plan();setDrivingUI()
 msg('Acelera, gira y frena. Para bajar, detén el coche y pulsa Bajar.')
}
function leaveCar(){
 if(abs(driving.speed)>.1){msg('Frena antes de bajar.');return}
 refreshGrid()
 const point=door(driving)
 if(!point||[...goals,...places,waypoint].some(p=>p&&inZone(p[1],p[2])&&!free(p[1],p[2]))){
  refreshGrid(driving);msg('No hay espacio para bajar o bloqueas el paso. Mueve el coche.');return
 }
 driving.active(false);driving=null
 x=point[0];z=point[1]
 keys={};drag=null;viewOffset=0;pitch=first?.04:.154;resetJoystick()
 plan();setDrivingUI();msg('Coche aparcado · Pulsa Entrar para volver a subir.')
}
// Misma selección para el rótulo de Acción y para E. Comprobar la línea
// de visión con la rejilla sólida (la cuneta no es una calle transitable).
function inReach(u,v,range){
 if(hypot(x-u,z-v)>range)return false
 for(let j=1;j<=10;j++){
  const a=x+(u-x)*j/10,b=z+(v-z)*j/10
  if(solidGrid[idx(a,b)]||(!en1492&&cars.some(car=>covers(car,a,b,.06))))return false
 }
 return true
}
function nearby(){
 for(const t of traders)if(inReach(t.x,t.z,2.5))return {name:t.name,street:t.street||t.place[0],npc:t.npc,place:t.place}
 let best=null,dist=2.35
 people.forEach(({npc,name},index)=>{
  const {x:u,z:v}=npc.m.position
  if(inReach(u,v,dist)){
   dist=hypot(u-x,v-z);best={index,name,street:streetName(u,v),npc}
  }
 })
 return best
}
function nearOracle(){return !en1492&&!driving&&hypot(x-ORACLE.x,z-ORACLE.z)<=ORACLE.r}
function scooterUnlocked(){return missions.unlockedLevels().includes(3)}
function insideBuilding(u,v){return !!(mayorRoom(u,v)||santiagoRoom(u,v)||victoriaRoom(u,v)||marketFloor(u,v)!==null)}
function updateScooterUI(){
 const btn=$('scooter');if(!btn)return
 btn.hidden=!scooterUnlocked()||!!driving||en1492
 btn.textContent=usingScooter?'Bajar patín':'Patín'
 btn.classList.toggle('active',!!usingScooter)
}
function toggleScooter(){
 if(en1492){msg('En 1492 todavía no hay patinetes eléctricos.');return}
 if(!scooterUnlocked()){msg('El patín eléctrico se desbloquea al llegar al nivel 3.');return}
 if(driving){msg('Baja del coche para usar el patín.');return}
 if(!usingScooter){
  if(insideBuilding(x,z)){msg('No puedes usar el patín dentro de un edificio.');return}
  usingScooter=true;auto=false;playerScooter.visible=true;updateScooterUI()
  msg('Patín eléctrico activado · pulsa P o «Bajar patín» para bajarte.')
 }else{
  usingScooter=false;playerScooter.visible=false;updateScooterUI()
  msg('Te has bajado del patín.')
 }
}
function travel(place){
 const target=place?snapDestination(place):null
 if(place&&!target){
  waypoint=null;auto=false;plan()
  if(place.length>=3&&!inZone(place[1],place[2]))
   msg(blockedZoneMessage(place[0]))
  else msg('No se encontró un paso libre cerca de '+place[0])
  return false
 }
 waypoint=target;plan()
 if(driving){mapToggle();return true}
 if(!destination()){journal.menu();return false}
 auto=true;keys={};pitch=.197
 msg('Yendo hacia '+place[0]+' · usa el joystick o pulsa una dirección para tomar el control.')
 return true
}
const missions=missionStore()
let syncedLevelKey='1'
function openZoneNames(){
 return missions.unlockedLevels().map(id=>NIVELES.find(n=>n.id===id)).filter(Boolean).map(n=>n.zona||n.nombre).join(' · ')
}
function blockedZoneMessage(placeName){
 const prefix=placeName?'Zona bloqueada · '+placeName+' se abrirá en un nivel posterior.':'Zona bloqueada ·'
 return prefix+' Ahora está abierta: '+openZoneNames()+'.'
}
function allLevelsComplete(){
 return NIVELES.every(nivel=>nivel.preguntas.every(id=>missions.has(id)))
}
function viajeDesbloqueado(){return allLevelsComplete()}
// Abre en la máscara de celdas las zonas de todos los niveles desbloqueados y
// recalcula la conectividad y la ruta. Se llama al restaurar, al empezar y
// después de cada cambio de preguntas (por ejemplo al completar el nivel 1).
// Cuando el nivel 9 está completo, la máscara abre todo el mapa, también en
// el viaje al tiempo (nivel 10): en 1492 se puede recorrer toda la ciudad.
function syncLevelZones(){
 const ids=missions.unlockedLevels()
 const full=allLevelsComplete()
 const key=ids.join(',')+(full?',full':'')+(en1492?',1492':'')
 if(portalSprite)portalSprite.visible=viajeDesbloqueado()
 if(key===syncedLevelKey)return false
 syncedLevelKey=key
 openLevelIds=ids.slice()
 fullMapOpen=full
 applyZoneLevels(openLevelIds,fullMapOpen)
 if(waypoint&&!inZone(waypoint[1],waypoint[2])){waypoint=null;auto=false}
 refreshGrid(driving||null)
 plan()
 updateScooterUI()
 return true
}
const dress=()=>hero.dress(missions.outfit(),missions.gold())
dress()
function investigations(){return []}
const journal=createJournal({$,missions,save:()=>{syncLevelZones();saveState()},clock:()=>lightingRig.time,travel,ring:ding,distance:()=>odometer,
 pause:()=>{cancelAuto();keys={};drag=null;resetJoystick();uiTime=-200;$('toast').classList.remove('show')}
})
// Una textura por estado, compartida por todos los interlocutores.
// El bocadillo original de los comerciantes se recupera al agotar los temas.
function bubble(mark,color){
 const map=paintTex(128,c=>{
  c.lineWidth=7;c.strokeStyle='#12353a';c.fillStyle=color
  c.beginPath();c.roundRect(8,7,112,96,34);c.fill();c.stroke()
  c.beginPath();c.moveTo(42,95);c.lineTo(39,120);c.lineTo(77,95);c.fill()
  c.fillStyle='#102e38';c.font='bold 83px sans-serif';c.textAlign='center';c.fillText(mark,64,84)
 },1)
 return new T.SpriteMaterial({map,depthWrite:false})
}
const freshBubble=bubble('?','#ffcf70'),leadBubble=bubble('!','#86e6cd'),oracleBubble=bubble('★','#b58cf0')
const oracleSprite=new T.Sprite(oracleBubble)
oracleSprite.position.set(ORACLE.x,height(ORACLE.x,ORACLE.z)+2.95,ORACLE.z)
oracleSprite.scale.setScalar(.62);oracleSprite.name='Dr. Thebussem';scene.add(oracleSprite)
// Portal del viaje al tiempo (nivel 10, año 1492) sobre el Arco de la Pastora.
const portalTex=paintTex(256,c=>{
 c.clearRect(0,0,256,256)
 c.fillStyle='#1b1208cc';c.beginPath();c.arc(128,128,112,0,6.3);c.fill()
 c.lineWidth=12;c.strokeStyle='#ffcf70';c.beginPath();c.arc(128,128,96,0,6.3);c.stroke()
 c.lineWidth=4;c.strokeStyle='#fff3c9';c.beginPath();c.arc(128,128,79,0,6.3);c.stroke()
 c.fillStyle='#fff3c9';c.font='bold 54px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('1492',128,128)
},1)
portalSprite=new T.Sprite(new T.SpriteMaterial({map:portalTex,transparent:true,depthWrite:false}))
portalSprite.position.set(-62.6,height(-62.6,-394.1)+8.9,-394.1)
portalSprite.scale.set(3.6,3.6,1);portalSprite.name='Portal del viaje al tiempo'
portalSprite.visible=viajeDesbloqueado();scene.add(portalSprite)
const speakers=[...people.map(({npc,name},index)=>({npc,name,index})),...traders].map(person=>{
 const node=person.npc.m
 const sprite=node.children.find(child=>child.isSprite)||new T.Sprite(freshBubble)
 const original=sprite.parent?sprite.material:null
 if(!original){sprite.position.y=2.23;sprite.scale.setScalar(.51);node.add(sprite)}
 return {person,sprite,original}
})
mark('diario y bocadillos')
function updateBubbles(){
 for(const {person,sprite,original} of speakers){
  const pos=person.npc.m.position
  const close=showGuide&&!driving&&hypot(x-pos.x,z-pos.z)<18
  const lead=close&&person.name&&journal.hasLead(person)
  const fresh=close&&journal.newCount(person)>0
  sprite.material=lead?leadBubble:fresh?freshBubble:original||freshBubble
  sprite.visible=!!(original||lead||fresh)
 }
 oracleSprite.visible=!en1492&&!driving&&openLevelIds.includes(2)&&hypot(x-ORACLE.x,z-ORACLE.z)<55
}
// --- Viaje al tiempo (nivel 10, Medina Sidonia 1492) ------------------------
// Se desbloquea al completar el nivel 9. En 1492 se ocultan las casas
// actuales, se levanta un caserío medieval de tapial, adobe y teja árabe
// sobre las mismas huellas, se cambian calles por tierra/empedrado viejo y
// se retiran coches, patín, busto moderno, rótulos, números, cables y rejillas.
// Todo el mapa sigue desbloqueado y el estado viaja en el guardado.
function ensureOldHouseMesh(){
 if(oldHouseMesh)return oldHouseMesh
 const pos=[],col=[],uv=[]
 const addTri=(a,b,c,color)=>{const k=new T.Color(color);for(const p of [a,b,c]){pos.push(p[0],p[1],p[2]);col.push(k.r,k.g,k.b);uv.push((p[0]+p[2])*.36,p[1]*.36)}}
 const addQuad=(a,b,c,d,color)=>{addTri(a,b,c,color);addTri(a,c,d,color)}
 const wallPalette=[0xb08a5e,0xa57d54,0x9a744e,0x8c7157,0xc0a47a,0x8f7b63,0xd6c7aa,0xbfa780]
 const roofPalette=[0x8b4a2c,0x7d3f26,0x95522e,0x6f3924,0x8a5130]
 oldHouseIds1492=[]
 function addOldBuilding(p,holes,id){
  const ringAll=[p,...holes],pts=ringAll.flat()
  let base=-Infinity,minY=Infinity
  for(const [x,z] of pts){const y=height(x,z);if(y>base)base=y;if(y<minY)minY=y}
  const bottom=minY-.8
  const h=((id*2654435761)>>>0)
  const oldFloors=1+(h%4===0?1:0)
  const top=base+(oldFloors===1?3.0:5.6)+.25
  const wallColor=wallPalette[h%wallPalette.length]
  const roofColor=roofPalette[(h>>>4)%roofPalette.length]
  for(const ring of ringAll)for(let i=0;i<ring.length;i++){
   const [ax,az]=ring[i],[bx,bz]=ring[(i+1)%ring.length]
   if(ax===bx&&az===bz)continue
   addQuad([ax,bottom,az],[ax,top,az],[bx,top,bz],[bx,bottom,bz],wallColor)
  }
  let cx0=0,cz0=0;for(const [x,z] of p){cx0+=x;cz0+=z}cx0/=p.length;cz0/=p.length
  if(holes.length===0&&p.length>2){
   const apex=[cx0,top+1.0+((h>>>8)%5)*.12,cz0]
   for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];addTri([a[0],top,a[1]],[b[0],top,b[1]],apex,roofColor)}
  }else{
   const outer=p.map(([x,z])=>new T.Vector2(x,z))
   const inner=holes.map(r=>r.map(([x,z])=>new T.Vector2(x,z)))
   for(const f of T.ShapeUtils.triangulateShape(outer,inner)){
    const A=pts[f[0]],B=pts[f[1]],C=pts[f[2]]
    if(A&&B&&C)addTri([A[0],top+.05,A[1]],[B[0],top+.05,B[1]],[C[0],top+.05,C[1]],roofColor)
   }
  }
  const doorEdge=(h>>>12)%p.length
  for(let i=0;i<p.length;i++){
   const [ax,az]=p[i],[bx,bz]=p[(i+1)%p.length]
   const len=Math.hypot(bx-ax,bz-az);if(len<1.8)continue
   let nx=bz-az,nz=-(bx-ax),nl=Math.hypot(nx,nz)||1;nx/=nl;nz/=nl
   const mx=(ax+bx)/2,mz=(az+bz)/2
   if((mx-cx0)*nx+(mz-cz0)*nz<0){nx=-nx;nz=-nz}
   const dx=(bx-ax)/len,dz=(bz-az)/len,off=.035
   const gy=height(mx,mz)
   const panel=(t0,t1,v0,v1,color)=>{
    const P=(t,v)=>[ax+dx*t+nx*off,v,az+dz*t+nz*off]
    addQuad(P(t0,v0),P(t1,v0),P(t1,v1),P(t0,v1),color)
   }
   if(i===doorEdge&&len>2.6){const t0=len*.5-.43;panel(t0,t0+.86,gy-.05,gy+1.7,0x352317)}
   panel(0,len,top-.18,top+.02,0x4a3222)
   const eh=((((id*73856093)>>>0)^Math.imul(i+1,19349663))>>>0)
   if(len>2.2&&(eh&1)===0){
    const w=.42,hh=.55,t=len*.5
    const v0=oldFloors===1?gy+1.55:gy+((eh&8)?1.45:3.35)
    panel(t-w/2,t+w/2,v0,v0+hh,0x261810)
    if(len>3.6)panel(t+w/2+.55,t+w/2+.55+w,v0,v0+hh,0x261810)
   }
  }
 }
 for(const [p,fac,floors,holes,id] of houses){
  if(id===21)continue
  let cx0=0,cz0=0;for(const [x,z] of p){cx0+=x;cz0+=z}cx0/=p.length;cz0/=p.length
  if(!enRecinto1492(cx0,cz0))continue
  oldHouseIds1492.push(id)
  addOldBuilding(p,holes,id)
 }
 // Las casas nuevas de la muralla (murallaCasas.json) no están en barrio.json;
 // en 1492 se construyen también como caserío de tapial sobre sus huellas.
 for(const [hi,h] of MURALLA_CASAS_1492.casas.entries()){
  for(const [pi,[ring]] of h.parts.entries()){
   let cx=0,cz=0;for(const [x,z] of ring){cx+=x;cz+=z}cx/=ring.length;cz/=ring.length
   if(!enRecinto1492(cx,cz))continue
   const id=900000+hi*20+pi
   oldHouseIds1492.push(id)
   addOldBuilding(ring,[],id)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.computeVertexNormals();g.computeBoundingSphere()
 const m=new T.Mesh(g,oldHouseMat);m.name='Casas de 1492';m.castShadow=m.receiveShadow=true;m.visible=false;scene.add(m)
 oldHouseMesh=m;return m
}
// Iglesia Mayor de 1492: iglesia mudéjar de una nave, muros de tapial y
// ladrillo, tejado de teja árabe, portada con arco y rosetón, y torre de
// ladrillo. Sustituye en 1492 a la iglesia gótica actual (siglos XVI-XVII).
function ensureOldIglesiaMesh(){
 if(oldIglesiaMesh)return oldIglesiaMesh
 const pos=[],col=[],uv=[]
 const addTri=(A,B,C,color)=>{const k=new T.Color(color);for(const p of [A,B,C]){pos.push(p[0],p[1],p[2]);col.push(k.r,k.g,k.b);uv.push((p[0]+p[2])*.35,p[1]*.35)}}
 const addQuad=(A,B,C,D,color)=>{addTri(A,B,C,color);addTri(A,C,D,color)}
 const x=196,z=-155,a=-.755,y=height(175,-133)-.4,fl=40.65-y
 const C=Math.cos(a),S=Math.sin(a)
 const at=(u,h,v)=>[x+u*C+v*S,y+h,z-u*S+v*C]
 const wall=0xbf9a70,brick=0xa8573c,stone=0x9a8b76,pale=0xd6c4a4,roof=0x8a4a2c,dark=0x2c1d14
 const W=8.5,V0=-22,V1=22,H=9.5,top=fl+H,rh=top+3.2,bottom=fl-.7
 for(const s of [-1,1])addQuad(at(s*W,bottom,V0),at(s*W,top,V0),at(s*W,top,V1),at(s*W,bottom,V1),wall)
 addQuad(at(-W,bottom,V1),at(-W,top,V1),at(W,top,V1),at(W,bottom,V1),wall)
 addTri(at(-W,top,V1),at(W,top,V1),at(0,rh,V1),wall)
 addQuad(at(W,bottom,V0),at(W,top,V0),at(-W,top,V0),at(-W,bottom,V0),wall)
 addTri(at(W,top,V0),at(-W,top,V0),at(0,rh,V0),wall)
 addQuad(at(-W,top,V0),at(-W,top,V1),at(0,rh,V1),at(0,rh,V0),roof)
 addQuad(at(W,top,V0),at(W,top,V1),at(0,rh,V1),at(0,rh,V0),roof)
 for(const s of [-1,1])addQuad(at(s*(W+.06),top-.16,V0),at(s*(W+.06),top+.04,V0),at(s*(W+.06),top+.04,V1),at(s*(W+.06),top-.16,V1),0x4a3222)
 const bays=[-18,-13,-8,-3,2,7,12,17]
 for(const s of [-1,1])for(let i=0;i<bays.length;i++){
  const v=bays[i],u=s*(W+.07)
  addQuad(at(u,bottom,v-.42),at(u,top-.4,v-.42),at(u,top-.4,v+.42),at(u,bottom,v+.42),brick)
  if(i%2===0)addQuad(at(u+s*.01,fl+5.0,v-.26),at(u+s*.01,fl+5.0,v+.26),at(u+s*.01,fl+6.7,v+.26),at(u+s*.01,fl+6.7,v-.26),dark)
 }
 const fan=(cu,ch,r,color,vv,segs=12)=>{
  const center=at(cu,ch,vv)
  for(let i=0;i<segs;i++){
   const a0=PI*i/segs,a1=PI*(i+1)/segs
   addTri(center,at(cu+r*Math.cos(a0),ch+r*Math.sin(a0),vv),at(cu+r*Math.cos(a1),ch+r*Math.sin(a1),vv),color)
  }
 }
 const disc=(cu,ch,r,color,vv,segs=16)=>{
  const center=at(cu,ch,vv)
  for(let i=0;i<segs;i++){
   const a0=2*PI*i/segs,a1=2*PI*(i+1)/segs
   addTri(center,at(cu+r*Math.cos(a0),ch+r*Math.sin(a0),vv),at(cu+r*Math.cos(a1),ch+r*Math.sin(a1),vv),color)
  }
 }
 const fv=V1+.06,doorH=fl+3.3
 addQuad(at(-1.3,fl-.1,fv),at(-1.3,doorH,fv),at(1.3,doorH,fv),at(1.3,fl-.1,fv),dark)
 fan(0,doorH,1.78,stone,fv-.02);fan(0,doorH,1.3,dark,fv+.02)
 for(const s of [-1,1])addQuad(at(s*1.3,fl-.1,fv+.03),at(s*1.3,doorH,fv+.03),at(s*1.82,doorH,fv+.03),at(s*1.82,fl-.1,fv+.03),stone)
 disc(0,fl+7.2,1.62,pale,fv+.01);disc(0,fl+7.2,1.18,dark,fv+.03)
 const tu=-12.4,tv=-17.5,hw=2.4,th=fl+16.5,tb=fl-.8
 const corners=[[-hw,-hw],[hw,-hw],[hw,hw],[-hw,hw]]
 for(let i=0;i<4;i++){
  const [u1,v1]=corners[i],[u2,v2]=corners[(i+1)%4]
  addQuad(at(tu+u1,tb,tv+v1),at(tu+u1,th,tv+v1),at(tu+u2,th,tv+v2),at(tu+u2,tb,tv+v2),brick)
  for(const hh of [fl+4,fl+8,fl+12]){
   const off=.03
   addQuad(at(tu+u1*(1+off/hw),hh-.16,tv+v1*(1+off/hw)),at(tu+u1*(1+off/hw),hh+.16,tv+v1*(1+off/hw)),at(tu+u2*(1+off/hw),hh+.16,tv+v2*(1+off/hw)),at(tu+u2*(1+off/hw),hh-.16,tv+v2*(1+off/hw)),pale)
  }
  // Hueco oscuro centrado en cada cara de la torre (coordenadas u/v).
  if(Math.abs(u1-u2)<.01){
   const uu=tu+u1
   addQuad(at(uu,fl+11,tv-.9),at(uu,fl+11,tv+.9),at(uu,fl+13.8,tv+.9),at(uu,fl+13.8,tv-.9),dark)
  }else{
   const vv=tv+v1
   addQuad(at(tu-.9,fl+11,vv),at(tu+.9,fl+11,vv),at(tu+.9,fl+13.8,vv),at(tu-.9,fl+13.8,vv),dark)
  }
 }
 const apex=at(tu,th+2.6,tv)
 for(let i=0;i<4;i++){const [u1,v1]=corners[i],[u2,v2]=corners[(i+1)%4];addTri(at(tu+u1,th,tv+v1),at(tu+u2,th,tv+v2),apex,roof)}
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.computeVertexNormals();g.computeBoundingSphere()
 const m=new T.Mesh(g,oldHouseMat);m.name='Iglesia Mayor mudéjar de 1492';m.castShadow=m.receiveShadow=true;m.visible=false;scene.add(m)
 oldIglesiaMesh=m;return m
}
function applyViajeVisuals(){
 const on=!!en1492
 if(on){const oh=ensureOldHouseMesh();oh.visible=true;const oi=ensureOldIglesiaMesh();oi.visible=true}else{if(oldHouseMesh)oldHouseMesh.visible=false;if(oldIglesiaMesh)oldIglesiaMesh.visible=false}
 if(houseMesh)houseMesh.visible=!on
 for(const o of hiddenSceneObjects)if(!o.userData.visibleEn1492)o.visible=!on
 syncMuralla1492()
 syncCallesJerez()
 syncTorreBlanca()
 for(const m of houseDetailMeshes)m.visible=!on
 for(const m of streetMeshes){
  const n=m.name||''
  if(n==='Pavimento · rejilla'||n==='Cantos de acera'){m.userData.ocultoEn1492=true;m.visible=!on;continue}
  const map=on?((n==='Pavimento · plaza'||n==='Pavimento · piedra'||n==='Pavimento · compartida'||n==='Pavimento · losa'||n==='Pavimento · acera')?oldMaps.stone:oldMaps.dirt):m.userData.origMap
  m.material.map=map;m.material.color.setHex(on?0xffffff:m.userData.origColor.getHex());m.material.needsUpdate=true
 }
 for(const m of streetSigns)m.visible=!on
 if(cableMesh)cableMesh.visible=!on
 if(numbersMesh)numbersMesh.visible=!on
 if(!land.userData.origColor)land.userData.origColor=land.material.color.clone()
 land.material.map=on?oldMaps.field:null
 land.material.color.setHex(on?0xffffff:land.userData.origColor.getHex())
 land.material.needsUpdate=true
 for(const car of cars){car.root.visible=!on;if(on)car.reset()}
 if(on){usingScooter=false;playerScooter.visible=false;updateScooterUI()}
 if(scooter&&scooter.m)scooter.m.visible=false
 if(portalSprite){
  portalSprite.visible=viajeDesbloqueado()
  portalSprite.material.color.setHex(on?0x9fe7ff:0xffffff)
 }
 if(typeof document!=='undefined'&&document.body&&document.body.classList)document.body.classList.toggle('viaje-1492',on)
 if(canvas&&canvas.classList)canvas.classList.toggle('viaje-1492',on)
 const badge=$('timeTravelBadge');if(badge)badge.hidden=!on
}
function nearViaje(){return !driving&&viajeDesbloqueado()&&hypot(x-VIAJE_1492.x,z-VIAJE_1492.z)<=VIAJE_1492.r}
function viajarEnTiempo(){
 if(!viajeDesbloqueado()){msg('El viaje al tiempo se desbloquea al completar el nivel 9.');return false}
 if(driving){msg('Baja del coche para viajar al tiempo.');return false}
 en1492=!en1492
 if(en1492){
  usingScooter=false;playerScooter.visible=false;auto=false;waypoint=null;keys={};drag=null
  resetJoystick();updateScooterUI()
  timeBefore1492=lightingRig.seconds
  lightingRig.setTime(330)
 }else if(timeBefore1492!==null){
  lightingRig.setTime(timeBefore1492);timeBefore1492=null
 }
 applyViajeVisuals()
 syncLevelZones()
 refreshGrid(driving||null);plan()
 saveState()
 if(typeof journal!=='undefined'&&journal&&journal.viajeTiempo)journal.viajeTiempo(en1492)
 else msg(en1492?'Viaje al tiempo · Medina Sidonia, 1492':'De vuelta en 2027',4800)
 return true
}
function action(){
 if(open||journal.open)return
 if(driving){leaveCar();return}
 if(nearViaje()){viajarEnTiempo();return}
 const clues=investigations()
 if(clues.length){journal.investigate(clues);return}
 const item=nearby()
 if(item){journal.talk(item);return}
 if(nearOracle()){journal.oracle();return}
 const near=nearCar()
 if(near){enterCar(near);return}
 msg('Acércate a un vecino o a un coche para usar Acción.')
}
$('action').onclick=action
function driveCamera(y,dt){
 const a=yaw+viewOffset,s=sin(a),c=cos(a)
 const slope=Math.atan2(height(x+2*s,z+2*c)-height(x-2*s,z-2*c),4)
 const tilt=clamp(pitch-slope,-.42,.65)
 let d=first?0:6.5
 for(let i=.45;i<d;i+=.15){
  const u=x-s*i,v=z-c*i
  if(inside(u,v)&&solidGrid[idx(u,v)]){d=max(0,i-.27);break}
 }
 if(d<2.55){
  const eye=driving.root.position.y+1.55
  cam.position.set(x+s*.78,eye,z+c*.78)
  cam.lookAt(cam.position.x+s*9,cam.position.y-Math.tan(tilt)*9,cam.position.z+c*9)
 }else{
  // Dejar sitio a balcones, árboles y toldos en calles estrechas.
  const space=side=>{
   let limit=2.6
   for(let i=d;i>d-2.8;i-=.4){
    for(let j=.1;j<limit;j+=.2){
     const u=x-s*i+side*c*j,v=z-c*i-side*s*j
     if(inside(u,v)&&solidGrid[idx(u,v)]){limit=j;break}
    }
   }
   return limit
  }
  const left=space(1),right=space(-1)
  const target=(left-right)*.5
  shoulder=shoulder===null?target:shoulder+(target-shoulder)*(1-Math.exp(-dt*12))
  shoulder=clamp(shoulder,min(0,.3-right),max(0,left-.3))
  const u=x-s*d+shoulder*c,v=z-c*d-shoulder*s
  cam.position.set(u,underUmbrellas(u,v,max(height(u,v)+1.85,y+1.9+d*Math.tan(tilt+.135)),height),v)
  cam.lookAt(x+s*2.6,y+1.08+2.6*Math.tan(slope),z+c*2.6)
 }
}
function mapToggle(){
 open=!open;$('overlay').hidden=!open;keys={};drag=null;resetJoystick();clearSearch()
 for(const id of ['missions','tools','atlas','joystick','pedals'])$(id).inert=open
 if(open){
  const level=missions.levelInfo()
  $('mapStatus').textContent=en1492?(driving?'La ruta verde es peatonal. Puedes marcar cualquier destino de la Medina de 1492.':'Medina Sidonia en 1492. Todo el mapa abierto. Elige una calle o toca el plano.'):fullMapOpen?(driving?'La ruta verde es peatonal. Puedes marcar cualquier destino del mapa.':'Todo el mapa de Medina Sidonia abierto. Elige una calle o toca el plano.'):(driving?'La ruta verde es peatonal. Puedes marcar un destino dentro de la zona abierta.':'Nivel '+level.id+' · '+level.zona+'. Elige una calle o toca el plano dentro de la zona dorada.')
  drawMap(true);$('panel').scrollTop=0;$('close').focus({preventScroll:true})
 }else{
  $('search').blur();$('atlas').focus({preventScroll:true})
  drawMap(false);hud(performance.now())
 }
}
function cameraToggle(){first=!first;pitch=first?.04:.154;viewOffset=0;setDrivingUI()}
$('camera').onclick=cameraToggle;$('scooter').onclick=toggleScooter;$('atlas').onclick=$('close').onclick=mapToggle
$('home').onclick=()=>{spawn();mapToggle();msg('De vuelta en la Alameda')}
// Inicio, partidas, ranuras, copias JSON y códigos/enlaces de partida.
$('startContinue').onclick=()=>{
 const save=loadSlot(PRIMARY_SLOT)
 if(save){
  if(!applySnapshot(save.state)){msg('No se pudo recuperar la partida');return}
  lastSavedAt=save.savedAt||Date.now();lastSaveOk=true
 }
 finishStartScreen();clearHashLink();requestPersistence();updateSaveStatus()
}
$('startNew').onclick=()=>{
 const save=loadSlot(PRIMARY_SLOT)
 if(save&&!confirmAction('¿Empezar una partida nueva? Se sustituirá la partida principal guardada. Las ranuras manuales no se tocan.'))return
 newGame();finishStartScreen();clearHashLink();pendingLinkSave=null;pendingLinkError='';requestPersistence();msg('Comienza una nueva ruta')
}
$('startSaves').onclick=()=>openSaves()
$('startLinkLoad').onclick=()=>{if(pendingLinkSave)applyImportedSave(pendingLinkSave,'el enlace')}
$('startLinkDiscard').onclick=()=>{pendingLinkSave=null;pendingLinkError='';clearHashLink();refreshStartLink()}
$('savesBtn').onclick=()=>{if(open)mapToggle();openSaves()}
$('savesClose').onclick=closeSaves
$('exportJson').onclick=()=>exportSaveFile()
$('importJsonBtn').onclick=()=>{try{$('importFile').click()}catch{}}
$('importFile').onchange=async e=>{
 const file=e.target&&e.target.files&&e.target.files[0]
 if(!file)return
 try{
  const text=typeof file.text==='function'?await file.text():await new Response(file).text()
  const save=migrateSave(JSON.parse(text))
  if(!save)throw new Error('El archivo no contiene una partida válida')
  applyImportedSave(save,'el archivo .json')
 }catch(err){setTransferMsg('No se pudo importar: '+(err&&err.message?err.message:'archivo no válido'))}
 try{e.target.value=''}catch{}
}
$('copyCode').onclick=async()=>{
 try{
  const code=await makeCurrentSaveCode()
  const ok=await copyToClipboard(code)
  setTransferMsg(ok?'Código copiado.':'Código generado en el campo; cópialo manualmente.')
 }catch(err){setTransferMsg('No se pudo generar el código: '+(err&&err.message?err.message:'error'))}
}
$('copyLink').onclick=async()=>{
 try{
  const code=await makeCurrentSaveCode()
  const link=shareLinkBase()+'#partida='+code
  const field=$('shareText');if(field)field.value=link
  const ok=await copyToClipboard(link)
  setTransferMsg(ok?'Enlace copiado.':'Enlace generado en el campo; cópialo manualmente.')
 }catch(err){setTransferMsg('No se pudo generar el enlace: '+(err&&err.message?err.message:'error'))}
}
$('loadShare').onclick=async()=>{
 const field=$('shareText'),text=field&&field.value?field.value.trim():''
 if(!text){setTransferMsg('Pega un código MEDINA1… o un enlace con #partida=…');return}
 try{
  const save=await decodeSaveCode(text)
  applyImportedSave(save,'el código')
 }catch(err){setTransferMsg(err&&err.message?err.message:'Código de partida no válido')}
}
window.onkeydown=e=>{
 if(e.target&&typeof e.target.closest==='function'&&e.target.closest('#devPanel'))return
 let k=e.code
 if(savesOpen){if(k==='Escape'){e.preventDefault();closeSaves()}return}
 if(startOpen)return
 if(e.repeat){if(!open&&(k.startsWith('Arrow')||k==='Space'))e.preventDefault();return}
 if(journal.open){
  const tag=e.target?.tagName
  if(k==='Escape'){e.preventDefault();journal.close();return}
  if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return
  if(k==='KeyJ'){e.preventDefault();journal.close()}
  return
 }
 if(k==='KeyJ'&&!open&&!e.ctrlKey&&!e.metaKey&&!e.altKey){journal.menu();return}
 if(k==='KeyM'||k==='Escape'){mapToggle();return}
 if(open)return
 if(k.startsWith('Arrow')||k==='Space')e.preventDefault()
 if(k==='KeyE'&&!e.altKey&&!e.ctrlKey&&!e.metaKey){action();return}
 if(k==='KeyP'&&!e.altKey&&!e.ctrlKey&&!e.metaKey){toggleScooter();return}
 if(k==='KeyC')cameraToggle();if(k==='KeyR')spawn()
 if(/^Arrow|^Key[WASD]/.test(k))cancelAuto();keys[k]=true
}
window.onkeyup=e=>keys[e.code]=false;window.onblur=()=>{keys={};drag=null;resetJoystick()}
let drag=null
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(!drag)return;cancelAuto();if(driving)viewOffset-=(e.clientX-drag[0])*.005;else yaw-=(e.clientX-drag[0])*.005;pitch=clamp(pitch+(e.clientY-drag[1])*.004,driving?-.55:-1.28,.87);drag=[e.clientX,e.clientY]}
canvas.onpointercancel=canvas.onpointerup=()=>drag=null
for(let button of document.querySelectorAll('[data-k]')){
 button.onpointerdown=e=>{e.preventDefault();button.setPointerCapture(e.pointerId);cancelAuto();keys[button.dataset.k]=true}
 button.onpointercancel=button.onlostpointercapture=button.onpointerup=()=>keys[button.dataset.k]=false}
// Joystick táctil: sustituye a la antigua cruceta y controla el paseo (y el
// coche: arriba/abajo acelera o frena y los lados giran).
const joystickPad=$('joystick'),joystickKnob=$('stick'),joystick={active:false,x:0,y:0}
let joyPointer=null
function renderJoystick(){
 if(joystickKnob&&joystickKnob.style)joystickKnob.style.transform='translate('+(joystick.x*34).toFixed(1)+'px,'+(-joystick.y*34).toFixed(1)+'px)'
}
function resetJoystick(){joystick.active=false;joystick.x=0;joystick.y=0;joyPointer=null;renderJoystick()}
function updateJoystick(e){
 if(!joystickPad||typeof joystickPad.getBoundingClientRect!=='function')return
 const r=joystickPad.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,max=Math.max(1,r.width*.34)
 let dx=e.clientX-cx,dy=e.clientY-cy
 const len=hypot(dx,dy)
 if(len>max){dx=dx/len*max;dy=dy/len*max}
 joystick.x=dx/max;joystick.y=-dy/max;joystick.active=true;renderJoystick();cancelAuto()
}
if(joystickPad&&typeof joystickPad.addEventListener==='function'){
 joystickPad.addEventListener('pointerdown',e=>{e.preventDefault();joyPointer=e.pointerId;try{joystickPad.setPointerCapture(e.pointerId)}catch{};updateJoystick(e)})
 joystickPad.addEventListener('pointermove',e=>{if(joyPointer===e.pointerId)updateJoystick(e)})
 for(const name of ['pointerup','pointercancel','lostpointercapture'])joystickPad.addEventListener(name,e=>{if(joyPointer===e.pointerId)resetJoystick()})
}
const arrivalViews=new Map([
 ...castleViews,...santiagoVisits,...mayorVisits,
 [goals[4],{aim:[277,79.25],first:-.12,third:.04}],
 [puntoView,{aim:[-125.2,-467.85],first:-.07,third:-.04,photo:()=>-.54}],
 [moeveView,{aim:[-143.14,-473.96],first:-.065,third:-.03,photo:()=>-1.14}],
 [alamoDestination,{aim:[-74,-356],first:-.06,third:-.025,photo:()=>-2.86}],
 [showDestination,{aim:[-106,-419],first:-.14,third:-.11,photo:()=>-.74}],
 [saladaView,{aim:[-105,-433],first:.055,third:.08,photo:()=>-2.62}],
 [fuenteDestination,{aim:[-63.6,-395.15],first:-.245,third:-.18,photo:aspect=>aspect<1?1:1.21}],
 [arcoPastoraDestination,{aim:[-62.6,-394.1],first:-.15,third:-.11}],
 [pabellonDestination,{aim:[-224.5,-1037],first:.03,third:.02}],
 [parqueCaminilloDestination,{aim:[PARQUE_CAMINILLO.play.slide[0],PARQUE_CAMINILLO.play.slide[1]],first:.02,third:.08}],
 [torreBlancaDest,{aim:[TORRE_BLANCA.center[0],TORRE_BLANCA.center[1]],first:-.2,third:-.06}],
 [santiagoDestination,southView],[santiagoSquare,squareView],
 [santiagoTower,{aim:[-162,-265],first:-.336,third:-.2,photo:()=>-2.23}],
 [mayorView,{aim:[177,-155.8],first:-.414,third:-.27,photo:()=>1.34}],
 [belenView,{aim:[133.45,-87.7],first:-.35,third:-.25,photo:aspect=>PI-(aspect<1?.631:.456)}],
 [atahonaDestination,{aim:[32,-92.9],first:-.09,third:-.025}],
 [umbrellaDestination,{aim:[23.9,-91.7],first:.114,third:.093}],
 [arrierosDestination,{aim:stepPoint(10,0),first:-.27,third:-.22}],
 [caballerizasDestination,{aim:[135.2,-55],first:-.04,third:-.03}],
 [molinoDestination,{aim:[267.06,-76.11],first:-.065,third:-.04}],
 [iglesiaSJDDest,{aim:[-289.2,-918.65],first:-.06,third:-.03}],
 [institutoSJDDest,{aim:[-304.7,-918.8],first:-.16,third:-.09}],
 [plazuelaDescalzas,{aim:[170.7,-249.4],first:-.07,third:-.02,photo:()=>1.02}],
 [conventoDescalzas,{aim:[170.7,-249.4],first:-.09,third:-.03,photo:()=>.96}],
 [puertaDelSol,{aim:[190.1,-324.9],first:-.04,third:-.015,photo:()=>1.95}],
 [puertaJerez,{aim:[-17.4,-536.7],first:-.04,third:-.02}],
 [postiguillo,{aim:[149.4,-401.4],first:-.04,third:-.02}],
 [puertaCarniceria,{aim:[29.5,-238.9],first:-.04,third:-.02}],
 [victoriaDestination,{aim:victoriaPoint(3.2,0),first:-.57,third:-.555}],
 ...victoriaVisits,
 [monasteryDestination,{aim:[monasteryPoint(-3.65,0)[0],monasteryPoint(-3.65,0)[1]],first:-.56,third:-.55}],
 [musulmanesDestination,{aim:[100,88],first:.09,third:.08}]
])
let zoneWarnAt=0
function zoneWarn(){
 const now=typeof performance!=='undefined'?performance.now():Date.now()
 if(now<zoneWarnAt)return
 zoneWarnAt=now+2600
 const level=missions.levelInfo()
 msg('Zona bloqueada · Nivel '+level.id+': '+level.zona)
}
const driveInput={Space:false,KeyW:false,KeyS:false,KeyA:false,KeyD:false}
function joystickVector(){
 if(!joystick.active)return [0,0]
 const m=hypot(joystick.x,joystick.y)
 return m<.12?[0,0]:[joystick.x,joystick.y]
}
function move(dt){
 if(journal.open)return
 const [jx,jy]=joystickVector()
 if(driving){
  const fromX=x,fromZ=z
  driveInput.Space=!!keys.Space
  driveInput.KeyW=!!(keys.KeyW||keys.ArrowUp||jy>.18)
  driveInput.KeyS=!!(keys.KeyS||keys.ArrowDown||jy<-.18)
  driveInput.KeyA=!!(keys.KeyA||keys.ArrowLeft||jx<-.18)
  driveInput.KeyD=!!(keys.KeyD||keys.ArrowRight||jx>.18)
  drive(driving,dt,driveInput,p=>collision(p,driving,cars,residents,lanes,inZone))
  x=driving.x;z=driving.z;yaw=driving.yaw
  odometer+=hypot(x-fromX,z-fromZ)
  if(driving.blocked&&driving.blockedBy==='Límite del mapa')zoneWarn()
  if(!drag)viewOffset*=Math.exp(-dt*5)
  collect()
  return
 }
 const key=k=>keys[k]?1:0
 const keyF=key('KeyW')+key('ArrowUp')-key('KeyS')-key('ArrowDown'),keyR=key('KeyD')-key('KeyA')
 yaw+=dt*2.15*(key('ArrowLeft')-key('ArrowRight')-jx)
 let f=keyF+jy,r=keyR
 let u=sin(yaw)*f-cos(yaw)*r,v=cos(yaw)*f+sin(yaw)*r
 if(auto&&destination()){
 let k=idx(x,z),p=via[k]
 if(p<0){
  // Recalcular una vez; si sigue sin haber ruta, detener el paseo sin
  // teletransportar al jugador a la Alameda.
  plan();p=via[idx(x,z)]
  if(p<0){auto=false;msg('No hay un paso libre hasta el destino. Elige otro lugar en el mapa.');return}
 }
 let a=eastOf(p),b=southOf(p)
 u=a-x;v=b-z
 let look=p;for(let i=0;i<10;i++)look=via[look]
 let ahead=eastOf(look),southAhead=southOf(look)
 let incline=atan2(surface(ahead,southAhead)-surface(x,z),max(2,hypot(ahead-x,southAhead-z)))
 // Al llegar, orientar la cámara hacia el monumento seleccionado.
 const marketView=waypoint===marketDestination&&marketFloor(x,z)!==null
 const near=waypoint&&hypot(x-waypoint[1],z-waypoint[2])<6
 const view=near?arrivalViews.get(waypoint):null
 const lift=marketView?(first?.26:.31):0
 const targetPitch=view?(first?view.first:view.third):clamp((first?.04:.154)-incline-lift,-.55,.87)
 pitch+=(targetPitch-pitch)*min(1,dt*4)
 const lookingIn=marketView&&hypot(x-waypoint[1],z-waypoint[2])<5
 const [aimX,aimZ]=view?view.aim:[eastOf(look),southOf(look)]
 let dif=(lookingIn?marketHeading+PI:atan2(aimX-x,aimZ-z))-yaw
 yaw+=atan2(sin(dif),cos(dif))*min(1,dt*6)
 }
 // Paso rápido por defecto; Mayús reduce la marcha para mirar con calma.
 // El patín eléctrico acelera el paseo; el joystick táctil dosifica la velocidad.
 let l=hypot(u,v),speed=auto?8:usingScooter?11:key('ShiftLeft')||key('ShiftRight')?3:7
 if(!auto&&!keyF&&!keyR&&(jx||jy))speed*=max(.25,min(1,hypot(jx,jy)))
 if(l>.001&&dt>0){
 let fromX=x,fromZ=z
 let travel=min(dt*speed,auto?l:1),rise=surface(x+u*travel/l,z+v*travel/l)-surface(x,z)
 let d=travel/l*travel/hypot(travel,rise),dx=u*d,dz=v*d
 let n=Math.ceil(max(abs(dx),abs(dz))/.24),hitZone=false
 for(let j=0;j<n;j++){
  const nx=x+dx/n,nz=z+dz/n
  if(free(nx,z))x=nx
  else if(!inZone(nx,z))hitZone=true
  if(free(x,nz))z=nz
  else if(!inZone(x,nz))hitZone=true
 }
 if(hitZone)zoneWarn()
 odometer+=hypot(x-fromX,z-fromZ)
 step+=speed*dt*2.14}
 const faceTarget=auto&&arrivalViews.has(waypoint)&&hypot(x-waypoint[1],z-waypoint[2])<2
 let dir=(faceTarget?yaw:atan2(u,v))-hero.m.rotation.y
 if(l>.001)hero.m.rotation.y+=atan2(sin(dir),cos(dir))*min(1,dt*13)
 if(usingScooter&&insideBuilding(x,z)){
  usingScooter=false;auto=false;playerScooter.visible=false;updateScooterUI()
  msg('Te has bajado del patín al entrar en el edificio.')
 }
 playerScooter.visible=usingScooter
 if(usingScooter)hero.scooterPose()
 else hero.pose(step,l>.001?1:0)
 collect()
}
const mini=$('mini'),large=$('large')
function streetName(x,z){
 const insideMayorName=mayorRoom(x,z)
 if(insideMayorName)return insideMayorName
 const room=santiagoRoom(x,z)
 if(room)return room
 const vRoom=victoriaRoom(x,z)
 if(vRoom)return vRoom
 const des=descalzasStreetName(x,z)
 if(des)return des
 const sjd=sjdStreetName(x,z)
 if(sjd)return sjd
 if(hypot(x+125.2,z+467.85)<14.4)return puntoView[0]
 if(hypot(x+143.14,z+473.96)<6.3)return moeveView[0]
 if(marketFloor(x,z)!==null)return marketDestination[0]
 if(x>274&&z>42&&z<82&&castle.floor(x,z)!==null)return 'Cerro del Castillo'
 let closest=Infinity,name=''
 for(let [label,p] of plazas){
  if(!label)continue
  let hit=false
  for(let j=0;j<p.length;j++){
   let [a,b]=p[j],[u,v]=p[(j+1)%p.length]
   if((b>z)!=(v>z)&&x<a+(u-a)*(z-b)/(v-b))hit=!hit
  }
  if(hit)return label
 }
 for(let r of namedRoads)for(let j=1;j<r.p.length;j++){
  let [a,b]=r.p[j-1],u=r.p[j][0]-a,v=r.p[j][1]-b,t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v||1),0,1)
  let d=hypot(a+t*u-x,b+t*v-z)
  if(d<closest&&d<=(r.id===391412814?9:r.width/2+1.35)){closest=d;name=r.name||roadAliases[r.id]||(r.kind==='steps'?'Escaleras':'')}
 }
 return name||((x>-35&&x<30&&z<57&&z>-36)?'Plaza de España':'Medina Sidonia')
}
// Snap only to the connected grid, never through an entire block.
function snapDestination(place){
 if(!place||place.length<3)return null
 const [name,u,v]=place
 if(!Number.isFinite(u)||!Number.isFinite(v))return null
 if(!inZone(u,v))return null
 if(free(u,v))return place
 for(const r of [4,8,16,32,64]){
  const q=nearest(u,v,r)
  if(q)return [name,...q]
 }
 return null
}
// `physical` busca en toda la ciudad pavimentada sin aplicar la máscara del
// nivel: el callejero conserva todos los destinos y luego se comprueba su zona.
function nearest(u,v,radius,physical=false){
 let point=null,best=Infinity
 for(let a=max(west,Math.ceil((u-radius)*2)/2);a<=min(east,u+radius);a+=.5)
 for(let b=max(north,Math.ceil((v-radius)*2)/2);b<=min(south,v+radius);b+=.5){
  const open=physical?inside(a,b)&&!groundGrid[idx(a,b)]:free(a,b)
  if(!open)continue
  let d=hypot(a-u,b-v),cost=d+edgeCost[idx(a,b)]*.08
  if(d<=radius&&cost<best){point=[a,b];best=cost}
 }
 return point
}
const places=directory(namedRoads,plazas,[...goals,...castleViews.map(([place])=>place),marketDestination,victoriaDestination,monasteryDestination,arrierosDestination,caballerizasDestination,molinoDestination,iglesiaSJDDest,institutoSJDDest,atahonaDestination,umbrellaDestination,belenView,mayorView,santiagoDestination,santiagoSquare,santiagoTower,...santiagoVisits.map(([p])=>p),...mayorVisits.map(([p])=>p),...victoriaVisits.map(([p])=>p),puntoView,moeveView,pabellonDestination,parqueCaminilloDestination,torreBlancaDest,arcoPastoraDestination,showDestination,saladaView,fuenteDestination,alamoDestination,musulmanesDestination,plazuelaDescalzas,conventoDescalzas,puertaDelSol,puertaJerez,postiguillo,puertaCarniceria],(u,v,r)=>nearest(u,v,r,true),streetName)
mark('directorio de destinos')
const guide=createGuide(scene,footHeight),pin=createPin(scene)
const clearSearch=searchBox($('search'),$('results'),places,selectPlace)
mark('guía y buscador')
function selectPlace(place){
 clearSearch();auto=false
 if(place&&!inZone(place[1],place[2])){
  waypoint=null;plan();drawMap(true)
  $('mapStatus').textContent=blockedZoneMessage(place[0])
  return
 }
 waypoint=place?snapDestination(place):null
 $('mapStatus').textContent=place?(waypoint?'Destino marcado en el plano':'No se encontró un paso libre cerca de '+place[0]):'Elige una calle, plaza o monumento'
 plan();drawMap(true)
}
large.onclick=e=>{
 const point=mapPoint(large,e.clientX,e.clientY)
 if(!point)return
 const [u,v]=point
 if(!inZone(u,v)){
  waypoint=null;auto=false;plan();drawMap(true)
  $('mapStatus').textContent=blockedZoneMessage()
  return
 }
 const landmark=goals.find(([,a,b])=>hypot(a-u,b-v)<=6)
 if(landmark){selectPlace(landmark);return}
 if(hypot(u-santiagoTower[1],v-santiagoTower[2])<2.5){selectPlace(santiagoTower);return}
 if(torreBlancaPick(u,v)||hypot(u-torreBlancaDest[1],v-torreBlancaDest[2])<7){selectPlace(torreBlancaDest);return}
 if(mayorRoom(u,v)){
  for(const [p] of mayorVisits)if(hypot(p[1]-u,p[2]-v)<2.4){selectPlace(p);return}
  selectPlace(mayorInteriorDestination[0]);return
 }
 if(santiagoRoom(u,v)===patioVisit[0][0]){selectPlace(patioVisit[0]);return}
 if(hypot(u-santiagoSquare[1],v-santiagoSquare[2])<3){selectPlace(santiagoSquare);return}
 if(onSantiago(u,v)||hypot(u-santiagoDestination[1],v-santiagoDestination[2])<2.45){selectPlace(santiagoDestination);return}
 if(hypot(u+125.2,v+467.85)<8||hypot(u-puntoView[1],v-puntoView[2])<3){selectPlace(puntoView);return}
 if(hypot(u+143.14,v+473.96)<7||hypot(u-moeveView[1],v-moeveView[2])<3){selectPlace(moeveView);return}
 if(hypot(u-pabellonDestination[1],v-pabellonDestination[2])<6){selectPlace(pabellonDestination);return}
 if(parqueContains(u,v)){selectPlace(parqueCaminilloDestination);return}
 if(hypot(u-arcoPastoraDestination[1],v-arcoPastoraDestination[2])<3){selectPlace(arcoPastoraDestination);return}
 if(hypot(u-saladaView[1],v-saladaView[2])<1.6){selectPlace(saladaView);return}
 if(hypot(u-fuenteDestination[1],v-fuenteDestination[2])<2){selectPlace(fuenteDestination);return}
 if(hypot(u-showDestination[1],v-showDestination[2])<5||hypot(u+106,v+419)<6.5){selectPlace(showDestination);return}
 if(onArco(u,v)){selectPlace(arcoPastoraDestination);return}
 if(onMonastery(u,v)){selectPlace(monasteryDestination);return}
 if(victoriaRoom(u,v)){
  for(const [p] of victoriaVisits)if(hypot(p[1]-u,p[2]-v)<2.4){selectPlace(p);return}
  selectPlace(victoriaInteriorDestination[0]);return
 }
 if(onVictoria(u,v)){selectPlace(victoriaDestination);return}
 if(hypot(u-arrierosDestination[1],v-arrierosDestination[2])<2.6){selectPlace(arrierosDestination);return}
 if(hypot(u-caballerizasDestination[1],v-caballerizasDestination[2])<7||hypot(u-139.5,v+47)<11){selectPlace(caballerizasDestination);return}
 if(hypot(u-molinoDestination[1],v-molinoDestination[2])<6||hypot(u-MOLINO.center[0],v-MOLINO.center[1])<11){selectPlace(molinoDestination);return}
 const sjd=sjdPick(u,v)
 if(sjd){selectPlace(sjd);return}
 for(const place of [umbrellaDestination,atahonaDestination])if(hypot(u-place[1],v-place[2])<2){selectPlace(place);return}
 if(hypot(u-musulmanesDestination[1],v-musulmanesDestination[2])<2.8){selectPlace(musulmanesDestination);return}
 if(hypot(u-puertaDelSol[1],v-puertaDelSol[2])<8||hypot(u-181.26,v+338.5)<8){selectPlace(puertaDelSol);return}
 if(hypot(u-puertaJerez[1],v-puertaJerez[2])<5||hypot(u+17.4,v+536.7)<6){selectPlace(puertaJerez);return}
 if(hypot(u-postiguillo[1],v-postiguillo[2])<5||hypot(u-149.4,v+401.4)<6){selectPlace(postiguillo);return}
 if(hypot(u-puertaCarniceria[1],v-puertaCarniceria[2])<5||hypot(u-29.5,v+238.9)<6){selectPlace(puertaCarniceria);return}
 if(hypot(u-conventoDescalzas[1],v-conventoDescalzas[2])<8||hypot(u-170,v+249)<7){selectPlace(conventoDescalzas);return}
 if(hypot(u-plazuelaDescalzas[1],v-plazuelaDescalzas[2])<8||hypot(u-165,v+255)<9){selectPlace(plazuelaDescalzas);return}
 const q=nearest(u,v,8)
 if(q)selectPlace([streetName(...q),...q])
 else $('mapStatus').textContent='Sin paso cercano. Toca una calle o una plaza.'
}
$('panel').onpointerdown=e=>{
 if(!e.target.closest('.finder'))clearSearch()
}
$('guide').onchange=e=>{showGuide=e.target.checked}
$('manual').onclick=()=>{auto=false;mapToggle()}
function itinerary(){
 const dest=destination(),stats=profile($('profile'),route,(u,v)=>altitude+surface(u,v))
 $('where').textContent=dest?dest[0]:'Ruta completada'
 $('kind').textContent=driving?'Referencia del recorrido a pie':waypoint?'Destino libre':'Sin destino'
 $('stats').hidden=!stats
 $('manual').textContent=driving?'Seguir conduciendo':stats?'Caminar':'Explorar'
 if(!stats)return
 $('length').textContent=round(stats.distance)+' m'
 const metres=v=>v.toFixed(1).replace('.',',')+' m'
 $('up').textContent=metres(stats.gain)
 $('down').textContent=metres(stats.loss)
 $('startLevel').textContent='Salida · '+metres(stats.start)
 $('endLevel').textContent='Llegada · '+metres(stats.end)
}
const labels=[
 ['Arco de la Pastora',-57,-393,0],['Álamos',-67,-332,71],['El Show',-106,-419,41],
 ['Pabellón',-226,-1036,-26],['Paseo de la Feria',-205,-1015,-24],['Parque El Caminillo',-125.8,-590.7,-18],
 ['Avenida del Mar',-150,-545,67],['Avenida de Pascual Cervera',-97,-545,-68],['Calle Puerta de Jerez',-17,-612,82],['Avenida de Andalucía',-57,-692,64],['Avenida de la Sierra',25,-805,78],['Calle Salada',-99,-440,51],['El Punto',-133,-470,0],['Moeve',-161,-482,0],
 ['Santiago',-180,-271,-2],['Torreón',-219,-267,-24],['Ortega',-161,-285,82],
 ['Jesús',-183,-283,-4],['Padre Rivas',-174,-257,0],['Moritos',-116,-268,1],
 ['San Francisco de Asís',-201,-221,-65],['La Loba',-155,-209,43],
 ['San Juan',-15,-105,80],['Atahona',61,-99,-5],['Victoria',68,-145,37],['Dr. Thebussem',-30,-128,0],
 ['Arrieros',104,6,-79],['Basurto',37,-25,-13],['Ganado',65,14,76],
 ['Varos',-52,-73,65],['Hércules',-47,-124,-8],['Sidón',52,-63,73],
 ['Tartesos',158,53,80],['Tintoreros',94,-188,61],['San José',138,-222,39],
 ['Manso',52,91,0],['Bohórquez',70,-234,-4],['Cuna',132,-182,54],
 ['Misericordia',196,-229,-48],['Ducado de Medina-Sidonia',238,-143,-87],
 ['Paseo de las Civilizaciones',186,10,-78],['Maripérez',-11,84,0],
 ['Álvaro Garrido',-65,4,52],['La Loba',-83,-135,58],['Altamirano',55,-184,51],
 ['Herrete',-67,-217,26],['Dr. Thebussem',-8,-221,53],['Comedias',141,-20,78],
 ['Plateros',164,-239,-49],['P. Iglesias',28,114,77],['Romanos',120,110,-29],
 ['Musulmanes',104.7,108.8,-64],['Alcalá',247,303,-18],['Visigodos',171,175,-32],
 ['Cartaginenses',199,239,-17],['Cigarra',32,226,46],['Vejer',-18,286,5],
 ['Pasillo',97,234,-5],['Benalup',-41,199,48],['Conil',-96,195,8],
 ['Trafalgar',-121,227,82],['Barbate',-88,228,89],['Fernando Moreno',15,191,126],
 ['Descalzas',163.5,-252.5,-72],['Monjas de Arriba',166,-237.5,-58],['Caballerizas',140,-46,0],['Molino del cerro',268.5,-79.8,0],
 ['Torre de Doña Blanca',170,-120,0],
 ['Puerta del Sol',181.5,-345,0],['Alarcón',172.8,-310,71],
 ['San Juan de Dios',-343,-966,0],['Iglesia S. Juan de Dios',-299,-902,-55],
 ...MURALLA_LABELS
]
function drawMap(full){
 let map=full?large:mini,c=map.getContext('2d'),size=map.width,h=map.height,scale=full?mapView.scale(size,h):size/100
 c.fillStyle='#b8c89f';c.fillRect(0,0,size,h)
 c.save();c.translate(size/2,h/2);c.scale(scale,scale);c.translate(full?-mapView.x:-x,full?-mapView.z:-z)
 function line(p){c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b))}
 c.beginPath();for(let p of streets)trace(c,p);c.fillStyle='#fff9e2';c.fill('evenodd')
 c.beginPath();for(const p of infill)if(full||hypot(p[0][0]-x,p[0][1]-z)<160)trace(c,p);c.fill('evenodd')
 c.beginPath();trace(c,cruzPavement);c.fill()
 c.beginPath();for(const p of sanJuanRings)trace(c,p);c.fill('evenodd')
 for(const ring of [...arrierosRings,...atahonaPaving,...belenPaving,...subida,atrio,...musulmanesPaving,...saladaPaving,alamoPaving,puntoPaving,...puntoWalk]){c.beginPath();trace(c,ring);c.fill()}
 for(const ring of SJD_PAVING){c.beginPath();trace(c,ring);c.fill()}
 c.beginPath();for(const ring of CALLES_JEREZ_PAVING)trace(c,ring);c.fill()
 // The shade on the map indicates the number of storeys above ground.
 for(let [p,,floors,holes] of houses){
  if(!full&&hypot(p[0][0]-x,p[0][1]-z)>130)continue
  c.beginPath();trace(c,p);for(let hole of holes)trace(c,hole)
  c.fillStyle=floors===1?'#e1c9a8':floors===2?'#d1ac86':floors===3?'#bd8e69':'#ac7254'
  c.fill('evenodd');c.strokeStyle='#b59476';c.lineWidth=.25;c.stroke()
 }
 c.beginPath();trace(c,porch);c.fillStyle="#d1ac86";c.fill()
 marketMap(c,full)
 victoriaMap(c,full)
 monasteryMap(c,full)
 arcoMap(c,full)
 puntoMap(c)
 c.fillStyle='#8c5847';for(let p of [...monuments.slice(0,3),santiagoRing]){line(p);c.fill()}
 if(full||hypot(x+182,z+272)<140)santiagoMap(c,line)
 mayorMap(c)
 torreBlancaMap(c,line)
 if(full||hypot(x-196,z+155)<140)mayorInteriorMap(c,line)
 if(full||hypot(x-victoriaPoint(0,-13)[0],z-victoriaPoint(0,-13)[1])<140)victoriaInteriorMap(c,line)
 descalzasMap(c,line,full)
 murallaMap(c,line,trace,full)
 sjdMap(c,line,full,x,z)
 c.strokeStyle='#fff9e2';c.lineWidth=3.5
 for(let r of roads)if(r.id===289203475||r.id===334246699){line(r.p);c.stroke()}
 c.strokeStyle='#936948';c.lineWidth=2;line(walls[0]);c.stroke()
 if(full||hypot(x-287,z-75)<155)castle.draw(c,line)
 c.fillStyle='#7fa267';for(let p of parks){line(p);c.fill()}
 line(PARQUE_CAMINILLO.polygon);c.fill()
 c.strokeStyle='#b48e65';c.lineWidth=1.5;c.setLineDash([.48,.65])
 for(let r of roads)if(r.kind==='steps'&&r.id!==stairId){line(r.p);c.stroke()}
 c.setLineDash([])
 c.lineWidth=.32
 for(let s=0;s<22;s+=1.25){const d=s>14?1.7:2.55;line([stepPoint(s,-d),stepPoint(s,d)]);c.stroke()}
 // En ambos planos se ven los mismos claros que entre las copas del paseo.
 for(const [u,,v,s] of alameda.trees){
  c.beginPath();c.arc(u,v,1.75*s,0,2*PI);c.fillStyle='#779d60';c.fill()
 }
 updatePath()
 if(full)itinerary()
 else guide.update(route,showGuide&&!driving)
 if(waypoint&&full){
  c.strokeStyle='#f6aa40';c.lineWidth=full?4.8:2.5
  for(let r of namedRoads)if((r.name||roadAliases[r.id])===waypoint[0]){line(r.p);c.stroke()}
 }
 if(route.length){
  line(route);c.lineJoin='round';c.lineCap='round'
  c.strokeStyle='#fffcec';c.lineWidth=full?4.6:2.7;c.stroke()
  c.strokeStyle='#00736c';c.lineWidth=full?2.6:1.55;c.stroke()
 }
 if(full){
  c.font='600 8.3px sans-serif';c.fillStyle='#5e493a';c.strokeStyle='#fff9e2';c.lineWidth=2.1;c.lineJoin='round'
  for(let [title,u,v,angle] of labels){
   c.save();c.translate(u,v);c.rotate(angle*PI/180);c.textAlign='center'
   c.strokeText(title,0,2.4);c.fillText(title,0,2.4);c.restore()
  }
 }
 for(const car of cars)if(car!==driving){
  c.save();c.translate(car.x,car.z);c.rotate(-car.yaw)
  c.fillStyle='#15353e';c.strokeStyle='#fff7d9';c.lineWidth=.65
  c.beginPath();c.roundRect(-1.48,-2.62,2.96,5.24,.68);c.fill();c.stroke()
  c.fillStyle='#ffce72';c.fillRect(-1,.52,2,.87);c.restore()
 }
 // Personas con pregunta disponible o con pista de una pregunta activa.
 if(typeof journal!=='undefined'&&journal.markers){
  const seen=new Set()
  for(const m of journal.markers()){
   const key=m.kind+','+m.id
   if(seen.has(key))continue
   seen.add(key)
   if(!full&&hypot(m.x-x,m.z-z)>85)continue
   const r=full?4.2:2.3
   c.save();c.translate(m.x,m.z)
   c.beginPath();c.arc(0,0,r,0,2*PI)
   c.fillStyle=m.kind==='clue'?'#1c8f86':m.kind==='new'?'#d58a1f':'#a6422b'
   c.fill();c.strokeStyle='#fff9e0';c.lineWidth=full?.8:.45;c.stroke()
   c.fillStyle='#fff9e0';c.font='bold '+(full?6.2:3.4)+'px sans-serif';c.textAlign='center';c.textBaseline='middle'
   c.fillText(m.kind==='clue'?'!':'?',0,.2);c.restore()
  }
 }
 if(waypoint){
  const [,a,b]=waypoint,r=full?6:3.6
  c.save();c.translate(a,b);c.scale(r,r)
  c.beginPath();c.moveTo(0,0);c.lineTo(-.8,-1.15);c.arc(0,-1.75,1,PI*.8,PI*2.2);c.closePath()
  c.fillStyle='#bd412b';c.fill();c.lineWidth=.21;c.strokeStyle='#fffdf2';c.stroke()
  c.beginPath();c.arc(0,-1.75,.39,0,PI*2);c.fillStyle='#fffdf2';c.fill()
  c.restore()
 }
 // Zonas abiertas de los niveles desbloqueados: en el minimapa (mapa
 // superior derecho) todo lo que queda fuera se pinta en negro opaco; en el
 // plano grande se sombrea para poder seguir leyendo el callejero. El borde
 // dorado marca el límite accesible de cada zona en ambos. Con todo el mapa
 // abierto (nivel 9 completado) no se sombrea ni se dibuja borde de zona.
 if(!fullMapOpen){
  const rings=openLevelIds.flatMap(id=>levelRings(NIVELES.find(n=>n.id===id)))
  c.save()
  c.beginPath();c.rect(-700,-1300,1800,2200)
  for(const ring of rings){c.moveTo(ring[0][0],ring[0][1]);for(let i=1;i<ring.length;i++)c.lineTo(ring[i][0],ring[i][1]);c.closePath()}
  c.fillStyle=full?'#0b222a66':'#000';c.fill('evenodd')
  for(const ring of rings){
   c.beginPath();c.moveTo(ring[0][0],ring[0][1]);for(let i=1;i<ring.length;i++)c.lineTo(ring[i][0],ring[i][1]);c.closePath()
   c.strokeStyle='#ffcf70';c.lineWidth=full?2.4:1.05;c.setLineDash(full?[1.6,1.1]:[3.2,2.2]);c.stroke();c.setLineDash([])
  }
  c.restore()
 }
 if(full){
  c.save();c.translate(300,-1036);c.fillStyle='#153f46';c.textAlign='center'
  c.font='bold 10px sans-serif';c.fillText('N',0,-8)
  line([[0,-5],[-5,10],[0,6],[5,10]]);c.closePath();c.fill()
  c.strokeStyle='#153f46';c.lineWidth=1.5
  line([[-35,28],[-35,32],[15,32],[15,28]]);c.stroke()
  c.font='600 8.5px sans-serif';c.fillText('50 m',-10,26)
  c.restore()
 }
 c.translate(x,z);c.rotate(-yaw);c.beginPath();let d=full?7:5;c.moveTo(0,d);c.lineTo(-d*.8,-d);c.lineTo(0,-d*.63);c.lineTo(d*.8,-d);c.closePath();c.fillStyle='#103b50';c.lineWidth=1;c.strokeStyle='white';c.fill();c.stroke();c.restore()
}
let lightX=1e3,lightZ=1e3,prev=null,uiTime=-200,saveTime=0
let pendingStreet='',streetSince=0
function hud(t){
 updateBubbles()
 // Avoid flashing the name of a cross street for a single frame.
 let next=streetName(x,z)
 if(next!==pendingStreet){pendingStreet=next;streetSince=t}
 if(t-streetSince>=350||!$('street').innerText)$('street').innerText=next
 $('clock').textContent=lightingRig.time
 $('phase').textContent=lightingRig.name
 $('daytime').className=lightingRig.name==='Noche'?'night':lightingRig.name==='Día'?'':'twilight'
 const level=missions.levelInfo()
 const viajeCerca=!driving&&nearViaje()
 $('count').innerText=en1492?'1492':level.done+' / '+level.total
 updateScooterUI()
 const levelText='Nivel '+level.id+' · '+level.nombre
 if($('level'))$('level').textContent=en1492?'Nivel 10 · Viaje al tiempo · Medina Sidonia, 1492':levelText
 const clue=!driving&&investigations()[0]
 const item=!clue&&!driving&&nearby()
 const oracle=!driving&&!clue&&!item&&nearOracle()
 const oracleState=oracle?missions.oracleStatus(odometer):null
 const close=clue||item||oracle||(!driving&&nearCar())||viajeCerca
 $('missionCount').textContent=en1492?'1492':level.done+'/'+level.total
 const topics=item?.npc?journal.newCount(item):0
 const lead=item?.name&&journal.hasLead(item)
 $('action').classList.toggle('fresh',!!topics&&!lead)
 $('action').classList.toggle('lead',!!lead)
 $('action').classList.toggle('inspect',!!clue)
 $('action').classList.toggle('talk',!!item?.npc)
 $('action').classList.toggle('ready',!!close||!!driving)
 $('action').classList.toggle('oracle',!!oracle)
 $('action').classList.toggle('viaje',!!viajeCerca)
 $('actionText').textContent=driving?'Bajar':viajeCerca?(en1492?'Volver a 2027':'Viajar a 1492'):clue?'Investigar':item?'Hablar':oracle?'Dr. Thebussem':close?'Entrar':'Acción'
 $('task').innerText=clue?.title||(oracle?ORACLE.label:(viajeCerca?'Arco de la Pastora · Viaje al tiempo':destination()?.[0]||(en1492?'Medina Sidonia, 1492':'Descubre Medina')))
 let gear=driving?.speed<-.1?'Marcha atrás':'Conduciendo'
 if(driving?.blocked)gear=driving.blockedBy==='Peatón'?'Espera al peatón':
  (driving.blockedBy==='Límite del mapa'?'Zona bloqueada':driving.blockedBy)+(driving.blocked>0?' · Retrocede':' · Avanza')
 else if(driving&&abs(driving.speed)>.1){
  // Avisar antes de que el coche toque el límite, también marcha atrás.
  const d=Math.sign(driving.speed)*clamp(abs(driving.speed)*.75,2,6)
  if(lanes.obstacle({x:x+sin(yaw)*d,z:z+cos(yaw)*d,yaw})===sanJuanLimit)gear=sanJuanLimit
 }
 $('mode').innerText=driving?gear:viajeCerca?'Viaje al tiempo':usingScooter?'Patín eléctrico':clue?'Investiga la pista':oracle?(oracleState.ready?'Dr. Thebussem disponible':'Dr. Thebussem · faltan '+Math.ceil(oracleState.remaining)+' m'):lead?'Pregunta por la pista':topics?'Nuevas preguntas':waypoint?'Destino libre':missions.active().length?'Descubre Medina · '+missions.active().length+(missions.active().length===1?' activa':' activas'):en1492?'Medina Sidonia, 1492':'Descubre Medina'
 $('distance').innerText=driving?round(abs(driving.speed)*3.6)+' km/h':clue||topics||viajeCerca?'Acción · E':!destination()?'Explora libremente':round(routeLength)+' m'
 let f1=n=>n.toFixed(1).replace('.',',')
 $('coords').innerText='X '+f1(x)+' · Y '+f1(z)+' · Z '+f1(surface(x,z))
 $('altitude').innerText='Altitud aprox. '+f1(altitude+surface(x,z))+' m'
 $('odometer').textContent='Recorrido · '+(odometer/1000).toFixed(2).replace('.',',')+' km'
 updateSaveStatus()
 if(t>toastEnd)$('toast').classList.remove('show')
}
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(min(devicePixelRatio,1.35,Math.sqrt(1760000/(innerWidth*innerHeight))));renderer.setSize(innerWidth,innerHeight,false)}
window.onresize=resize;resize()
let worldTime=0
// Pausar también al ocultar la pestaña. El primer fotograma al volver
// establece la nueva referencia de tiempo.
const saveIfPlaying=()=>{if(!startOpen)saveState()}
document.onvisibilitychange=()=>{prev=null;if(document.hidden)saveIfPlaying()}
if(typeof window.addEventListener==='function'){
 window.addEventListener('pagehide',saveIfPlaying);window.addEventListener('beforeunload',saveIfPlaying)
}
function frameLoop(t){
 requestAnimationFrame(frameLoop)
 if(startOpen||savesOpen||open||journal.open||document.hidden){prev=null;return}
 const elapsed=prev===null?0:max(0,(t-prev)/1000)
 prev=t
 // Solo la física limita el paso. La duración del día no depende de los FPS.
 lightingRig.advance(elapsed)
 const dt=min(.08,elapsed)
 worldTime+=dt
 move(dt)
 if(t-saveTime>1000){saveTime=t;saveState()}
 let y=surface(x,z),s=sin(yaw),c=cos(yaw),time=worldTime
 updateNeighbors(x,z,time)
 hero.m.visible=!first&&!driving
 playerScooter.visible=usingScooter&&!driving
 if(driving)driveCamera(y,dt)
 else{
  hero.place(x,z)
  let dist=first?0:4.65
  for(let i=.35;i<dist;i+=.17){
   const u=x-s*i,v=z-c*i
   const lintel=hitsMarketLintel(x-s*i*cos(pitch),y+1.62+i*sin(pitch),z-c*i*cos(pitch))
   if(lintel||inside(u,v)&&(solidGrid[idx(u,v)]||(!en1492&&cars.some(car=>covers(car,u,v,.12))))){
    dist=max(.25,i-.25);break
   }
  }
  if(dist<1.09)hero.m.visible=false
  let v=dist*cos(pitch)
  const px=x-s*v,pz=z-c*v,eye=max(surface(px,pz)+.71,y+(first?1.67:1.62)+dist*sin(pitch))
  cam.position.set(px,underUmbrellas(px,pz,eye,height),pz)
  cam.lookAt(x+s*8*cos(pitch),y+(first?1.67:1.62)-8*sin(pitch)+(first?0:.62),z+c*8*cos(pitch))
 }
 const insideSantiago=santiago.update(x,z,sky.material.uniforms.night.value)
 const insideMayor=mayorInterior.update(x,z,sky.material.uniforms.night.value)
 const insideVictoria=victoria.update(x,z,sky.material.uniforms.night.value)
 muralla.update(x,z)
 molino.update(x,z)
 parqueCaminillo.update(x,z)
 callesJerez.update(x,z)
 sanJuanDios.update(x,z)
 torreBlanca.update(x,z)
 if(insideSantiago||insideMayor||insideVictoria)cam.layers.disable(1)
 else cam.layers.enable(1)
 lightingRig.headlights(driving)
 sky.position.copy(cam.position)
 pin.visible=!!waypoint
 if(pin.visible){
  const [,u,v]=waypoint
  pin.position.set(u,footHeight(u,v)+.65+.08*sin(time*3),v)
  pin.rotation.y=atan2(cam.position.x-u,cam.position.z-v)
 }
 if(hypot(x-lightX,z-lightZ)>23){lightX=x;lightZ=z;lightingRig.follow(x,y,z);renderer.shadowMap.needsUpdate=true
 for(let m of chunks){let {center:p,radius:r}=m.boundingSphere;const oculto=en1492&&(m.userData.houseDetail||m.userData.ocultoEn1492);m.visible=!oculto&&hypot(p.x-x,p.z-z)<(m.userData.range??130)+r}}
 people.forEach(({npc,x,z,r,a,offset=0},i)=>{
 const phase=time*1.14/r+i*2.1+offset,d=sin(phase)*r,u=x+sin(a)*d,v=z+cos(a)*d
 // Al llegar a un coche, invertir la marcha en el mismo punto de la acera.
 if(cars.some(car=>covers(car,u,v,.28))){people[i].offset=offset+PI-2*phase;return}
 npc.m.rotation.y=a+(cos(phase)<0?PI:0);npc.place(u,v);npc.pose(time*4.2+i,.7)})
 if(en1492)scooter.m.visible=false;else scooter.update(dt,cars,people,x,z)
 if(t-uiTime>100){drawMap(false);hud(t);uiTime=t}
 renderer.render(scene,cam);$('loading').hidden=true
}
// --- Modo desarrollador (?dev=1[&nivel=N]) ---------------------------------
// Permite saltar a cualquier nivel sin responder preguntas, completar el nivel
// actual o marcar preguntas sueltas, con una ranura de guardado propia
// (medina.partida.3.dev) para no pisar la partida real. Sin ?dev=1 no se crea
// el panel ni se llama a ninguna de estas funciones.
function devNivel(id){return NIVELES.find(n=>n.id===id)||null}
function devSalirViaje(){if(en1492){en1492=false;applyViajeVisuals()}}
function devSetCompleted(ids,{save=true}={}){
 const done=new Set((ids||[]).filter(id=>PREGUNTAS.some(q=>q.id===id)))
 const snap=missions.snapshot()
 const hints={},oracleAnswers={}
 for(const [k,v] of Object.entries(snap.hints||{}))if(!done.has(+k))hints[k]=v
 for(const [k,v] of Object.entries(snap.oracleAnswers||{}))if(!done.has(+k))oracleAnswers[k]=v
 missions.restore({completed:[...done],active:(snap.active||[]).filter(id=>!done.has(id)),hints,oracleAnswers,oracleLastUse:snap.oracleLastUse})
 syncLevelZones()
 if(save)saveState()
 return done
}
function devTeleport(level){
 const start=level&&level.inicio
 if(!Array.isArray(start)||!Number.isFinite(start[0])||!Number.isFinite(start[1]))return false
 if(driving){driving=null;setDrivingUI()}
 for(const car of cars)car.reset()
 let px=start[0],pz=start[1]
 if(!free(px,pz)){const q=nearest(px,pz,8);if(q){px=q[0];pz=q[1]}}
 x=px;z=pz;yaw=Number.isFinite(start[2])?start[2]:.36;pitch=.154;first=false
 auto=false;keys={};drag=null;viewOffset=0;shoulder=null;resetJoystick()
 waypoint=null;step=0;usingScooter=false;playerScooter.visible=false;updateScooterUI()
 refreshGrid();plan();hero.m.rotation.y=yaw
 return true
}
function devJumpToLevel(id,{save=true}={}){
 const level=devNivel(id)
 if(!level)return false
 devSalirViaje()
 const done=[]
 for(const lv of NIVELES){if(lv.id<id)done.push(...lv.preguntas);else break}
 devSetCompleted(done,{save:false})
 devTeleport(level)
 if(save)saveState()
 devRenderPanel()
 return true
}
function devCompleteCurrentLevel(){
 const info=missions.levelInfo(),level=devNivel(info.id)
 const done=new Set(missions.snapshot().completed)
 for(const id of level?level.preguntas||[]:[])done.add(id)
 devSetCompleted([...done])
 const now=missions.levelInfo()
 msg('Nivel '+info.id+' completado (dev) · Nivel actual: '+now.id+' · '+now.nombre)
 devRenderPanel()
 return now
}
function devOpenAll(){
 devSalirViaje()
 devSetCompleted(NIVELES.flatMap(n=>n.preguntas))
 msg('Todos los niveles abiertos (dev)')
 devRenderPanel()
 return missions.levelInfo()
}
function devResetSession(){
 en1492=false
 newGame()
 devRenderPanel()
 msg('Partida de desarrollo reiniciada')
 return true
}
function devToggleQuestion(id){
 const q=PREGUNTAS.find(x=>x.id===id)
 if(!q)return false
 const done=new Set(missions.snapshot().completed)
 if(done.has(id))done.delete(id);else done.add(id)
 devSetCompleted([...done])
 devRenderPanel()
 return true
}
function devViajar(){
 // El viaje no mueve al personaje: cambia de época en la ubicación actual.
 if(!viajeDesbloqueado())devOpenAll()
 if(driving){driving=null;setDrivingUI()}
 auto=false;keys={};resetJoystick();waypoint=null
 const ok=viajarEnTiempo();devRenderPanel();return ok
}
function devPanelEl(){
 return typeof document!=='undefined'&&typeof document.getElementById==='function'?document.getElementById('devPanel'):null
}
function devEnsurePanel(){
 if(typeof document==='undefined'||!document.body||typeof document.createElement!=='function')return null
 let panel=devPanelEl()
 if(panel)return panel
 panel=document.createElement('aside');panel.id='devPanel'
 panel.innerHTML='<div class="dev-head"><strong>🛠 Depuración</strong><span id="devActual"></span><button type="button" id="devCollapse" title="Plegar">▾</button></div>'+
  '<div class="dev-body"><label class="dev-row">Nivel <select id="devSelect" aria-label="Ir a un nivel"></select></label>'+
  '<div class="dev-btns"><button type="button" id="devCompletar">✓ Completar nivel</button><button type="button" id="devTodo">Abrir todos</button><button type="button" id="devViaje">Viaje 1492</button><button type="button" id="devReiniciar">↺ Reiniciar</button></div>'+
  '<ul id="devPreguntas"></ul><p class="dev-nota">Ranura dev · no toca tu partida real · <code>?dev=1&amp;nivel=N</code></p></div>'
 document.body.append(panel)
 const style=document.createElement('style');style.id='devStyle'
 style.textContent='#devPanel{position:fixed;right:12px;bottom:12px;z-index:9999;width:min(370px,calc(100vw - 24px));max-height:min(72vh,560px);display:flex;flex-direction:column;background:#0e1f24f2;color:#eaf5f2;border:1px solid #f0c66a99;border-radius:12px;font:13px/1.35 system-ui,sans-serif;box-shadow:0 8px 28px #0008;overflow:hidden}'+
  '#devPanel.plegado .dev-body{display:none}'+
  '#devPanel .dev-head{display:flex;align-items:center;gap:8px;padding:8px 10px;background:#15343cdd;border-bottom:1px solid #f0c66a44}'+
  '#devPanel .dev-head strong{white-space:nowrap}#devPanel #devActual{flex:1;font-size:11.5px;opacity:.85;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
  '#devPanel #devCollapse{border:0;background:transparent;color:#ffcf70;font-size:15px;cursor:pointer;padding:0 4px}'+
  '#devPanel .dev-body{display:flex;flex-direction:column;gap:7px;padding:9px 10px 8px;overflow:auto}'+
  '#devPanel .dev-row{display:flex;align-items:center;gap:8px;font-size:12px;opacity:.95}'+
  '#devPanel select{flex:1;min-width:0;background:#0b191d;color:#eaf5f2;border:1px solid #ffffff33;border-radius:7px;padding:4px 6px;font:inherit}'+
  '#devPanel .dev-btns{display:flex;flex-wrap:wrap;gap:5px}'+
  '#devPanel button{background:#1d4a45;color:#f3fbf8;border:1px solid #64bfa866;border-radius:7px;padding:4px 8px;font:inherit;cursor:pointer}'+
  '#devPanel button:hover{background:#28615a}'+
  '#devPanel #devPreguntas{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:3px;overflow:auto}'+
  '#devPanel #devPreguntas label{display:flex;align-items:flex-start;gap:6px;font-size:12px;cursor:pointer}'+
  '#devPanel #devPreguntas input{margin-top:2px;flex:none}'+
  '#devPanel .dev-nota{margin:0;font-size:10.5px;opacity:.65}'
 ;(document.head||document.body).append(style)
 panel.addEventListener('change',ev=>{
  const t=ev.target
  if(t&&t.id==='devSelect'){const id=Number(t.value);if(devJumpToLevel(id))msg('Nivel '+id+' abierto (dev)')}
  else if(t&&t.dataset&&t.dataset.q)devToggleQuestion(Number(t.dataset.q))
 })
 panel.addEventListener('click',ev=>{
  const t=ev.target&&typeof ev.target.closest==='function'?ev.target.closest('button'):null
  if(!t)return
  if(t.id==='devCollapse'){panel.classList.toggle('plegado');t.textContent=panel.classList.contains('plegado')?'▸':'▾'}
  else if(t.id==='devCompletar')devCompleteCurrentLevel()
  else if(t.id==='devTodo')devOpenAll()
  else if(t.id==='devViaje')devViajar()
  else if(t.id==='devReiniciar'){if(confirmAction('¿Reiniciar la partida de desarrollo?'))devResetSession()}
 })
 return panel
}
function devRenderPanel(){
 const panel=devPanelEl()
 if(!panel||typeof panel.querySelector!=='function')return
 const level=missions.levelInfo()
 const actual=panel.querySelector('#devActual')
 if(actual)actual.textContent='Nivel '+level.id+' · '+level.nombre+' · '+level.done+'/'+level.total
 const sel=panel.querySelector('#devSelect')
 if(sel){
  sel.replaceChildren()
  for(const n of NIVELES){
   const info=missions.levelInfo(n.id)
   const opt=document.createElement('option')
   opt.value=String(n.id);opt.textContent=n.id+' · '+n.nombre+' ('+info.done+'/'+info.total+')'
   if(n.id===level.id)opt.selected=true
   sel.append(opt)
  }
 }
 const list=panel.querySelector('#devPreguntas')
 if(list){
  list.replaceChildren()
  const levelDef=devNivel(level.id)
  for(const id of (levelDef?levelDef.preguntas:[])){
   const q=PREGUNTAS.find(x=>x.id===id);if(!q)continue
   const li=document.createElement('li'),lab=document.createElement('label')
   const cb=document.createElement('input');cb.type='checkbox';cb.checked=missions.has(id);cb.dataset.q=String(id)
   const txt=document.createElement('span');txt.textContent=id+' · '+q.pregunta
   lab.title='Respuesta canónica: '+q.respuesta_canonica
   lab.append(cb,txt);li.append(lab);list.append(li)
  }
 }
}
function iniciarModoDesarrollador(restored){
 if(!devMode)return false
 finishStartScreen()
 if(devQuery.nivel)devJumpToLevel(devQuery.nivel)
 else if(restored){
  if(typeof dress==='function')dress()
  updateSaveStatus();devRenderPanel()
 }else newGame()
 devEnsurePanel();devRenderPanel()
 if(typeof window!=='undefined')window.__medinaDev={
  teleport(tx,tz,tyaw=.36){if(!free(tx,tz)){const q=nearest(tx,tz,24);if(q){tx=q[0];tz=q[1]}}x=tx;z=tz;yaw=tyaw;auto=false;keys={};waypoint=null;refreshGrid();plan();uiTime=-200},
  viaje:viajarEnTiempo,
  estado:()=>({x,z,en1492,fullMapOpen,nivel:missions.levelInfo().id})
 }
 msg('Modo desarrollador · nivel '+missions.levelInfo().id+' · añade &nivel=N para abrir otro')
 return true
}
mark('listo')
showPerfPanel()
const restoredAtStart=restoreState()
showStartScreen()
decodeHashLink()
iniciarModoDesarrollador(restoredAtStart)
if(typeof location!=='undefined'&&typeof window.addEventListener==='function'){
 // Precarga escalonada tras mostrar la pantalla inicial: el primer fotograma
 // llega antes y los interiores quedan listos sin bloquear la entrada.
 const prewarm=()=>{
  try{const r=santiago.ensureInterior();if(r&&typeof r.then==='function')r.catch(err=>console.warn('Precarga:',err))}
  catch(err){console.warn('Precarga:',err)}
  setTimeout(()=>{
   try{const r=mayorInterior.ensure();if(r&&typeof r.then==='function')r.catch(err=>console.warn('Precarga:',err))}
   catch(err){console.warn('Precarga:',err)}
   setTimeout(()=>{
    try{const r=victoria.ensureInterior();if(r&&typeof r.then==='function')r.catch(err=>console.warn('Precarga:',err))}
    catch(err){console.warn('Precarga:',err)}
    setTimeout(()=>{
     try{const r=ensureMuralla();if(r&&typeof r.then==='function')r.catch(err=>console.warn('Precarga:',err))}
     catch(err){console.warn('Precarga:',err)}
     setTimeout(()=>{
      try{const r=ensureMolino();if(r&&typeof r.then==='function')r.catch(err=>console.warn('Precarga:',err))}
      catch(err){console.warn('Precarga:',err)}
      setTimeout(()=>{
       try{const r=ensureSanJuanDios();if(r&&typeof r.then==='function')r.catch(err=>console.warn('Precarga:',err))}
       catch(err){console.warn('Precarga:',err)}
       setTimeout(()=>{
        try{const r=ensureParqueCaminillo();if(r&&typeof r.then==='function')r.catch(err=>console.warn('Precarga:',err))}
        catch(err){console.warn('Precarga:',err)}
        setTimeout(()=>{
         try{const r=ensureCallesJerez();if(r&&typeof r.then==='function')r.catch(err=>console.warn('Precarga:',err))}
         catch(err){console.warn('Precarga:',err)}
         setTimeout(()=>{
          try{const r=ensureTorreBlanca();if(r&&typeof r.then==='function')r.catch(err=>console.warn('Precarga:',err))}
          catch(err){console.warn('Precarga:',err)}
         },200)
        },200)
       },200)
      },200)
     },200)
    },200)
   },180)
  },180)
 }
 setTimeout(prewarm,350)
}
if(typeof location!=='undefined'&&typeof window.addEventListener==='function'&&typeof navigator!=='undefined'&&'serviceWorker' in navigator&&/^https?:$/.test(location.protocol)&&window.__MEDINA_PWA__){
 window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('Service worker:',err))})
}
if(typeof window.addEventListener==='function')window.addEventListener('hashchange',decodeHashLink)
requestAnimationFrame(frameLoop)
