// Interior visitable de la Iglesia Mayor de Santa María la Coronada.
import {axis,point,local,floor as FLOOR,inside,door,presb,platform,wallRects,openRects} from './plantaMayor.js'
import {batch,patina} from './tallerMayor.js'
import {lienzos} from './pinturaMayor.js'
import {outerWalls,windows,piers,arcadeWall,transverseArchWall,ribVault,SPR,NAVE_SPRING,NAVE_RISE,PRESB_SPRING,PRESB_RISE,AISLE_SPRING,AISLE_RISE,A_ROWS,C_ROWS,chalk,white,stone,stoneLight,stoneDark,walnut,oak,darkWood,iron,gold,goldDeep,cloth,ivory} from './obraMayor.js'
import {retabloMayor,presbytery} from './retabloMayor.js'
import {coro} from './coroMayor.js'
import {pewsMayor,pulpitoMayor,pilaBendita,angelesMayor,lamparasMayor} from './naveMayor.js'
import {capillasMayor,claustroPortal,entryPortal} from './capillasMayor.js'
const {PI,sin,cos,min,max,hypot}=Math
const sides=[-1,1]

function floorTexture(paintTex){
 return paintTex(512,c=>{
  const N=4,s=512/N
  let seed=912
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){
   const dark=(i+j)%2===0
   c.fillStyle=dark?['#737a82','#68717c','#7b8087'][Math.floor(rand()*3)]:['#ebe4d6','#f1ebde','#e3dbcc'][Math.floor(rand()*3)]
   c.fillRect(i*s+.6,j*s+.6,s-1.2,s-1.2)
   for(let k=0;k<10;k++){
    c.strokeStyle=dark?'#d7d5d022':'#7f6d5822';c.lineWidth=.4+rand()*1.1
    const x=i*s+rand()*s,y=j*s+rand()*s
    c.beginPath();c.moveTo(x,y);c.lineTo(x+rand()*16-8,y+rand()*16-8);c.stroke()
   }
  }
  c.strokeStyle='#4f4a4455';c.lineWidth=2.2;c.strokeRect(1,1,510,510)
 },1)
}
function slabTexture(paintTex){
 return paintTex(512,c=>{
  let seed=78
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#c8b89d';c.fillRect(0,0,512,512)
  const rows=5
  for(let j=0;j<rows;j++){
   const y=j*512/rows,h=512/rows
   const cols=3+(j%2)
   for(let i=-1;i<=cols;i++){
    const x=i*512/cols+(j%2)*512/cols*.5,w=512/cols
    c.fillStyle=['#eadfc9','#f0e6d3','#e2d5be','#e7dac4'][Math.floor(rand()*4)]
    c.fillRect(x+2,y+2,w-4,h-4)
    for(let k=0;k<5;k++){
     c.strokeStyle='#9a877066';c.lineWidth=.8
     const px=x+3+rand()*(w-6),py=y+3+rand()*(h-6)
     c.beginPath();c.moveTo(px,py);c.lineTo(px+rand()*24-12,py+rand()*14-7);c.stroke()
    }
   }
  }
 },1)
}

function floorMesh(scene,name,tex){
 const b=batch(scene,name,tex,1,false)
 function quad(u0,v0,u1,v1,y,rot=true,val=1,scale=1.4){
  const pts=[[u0,y,v0],[u1,y,v0],[u1,y,v1],[u0,y,v1]]
  const uv=pts.flatMap(([u,,v])=>rot?[(u+v)/scale,(u-v)/scale]:[u/scale,v/scale])
  b.quad(pts,0xffffff,[val,val,val*.96,val*.96],null,uv)
 }
 return {finish:base=>b.finish(true,base),quad,mat:b.mat}
}

function gates(scene,grit,base){
 const uPlane=door.uOuter+.36,height=door.spring,lw=1.56
 const make=(name,hingeV,dir)=>{
  const b=batch(scene,name,grit,1,true),f=b.frame()
  const zc=dir*lw/2
  f(0,height/2,zc,.115,height,lw,walnut)
  for(const face of [-1,1]){
   const x=face*.068
   for(let col=0;col<2;col++)for(let row=0;row<4;row++){
    const z=dir*(col+.5)*lw/2, y=.42+row*.96
    f(x/1,y,z,.045,.82,lw/2-.14,row%2?darkWood:0x4a2c1f)
    f.orb(x+face*.035,y+.36,z,.035,.035,.035,goldDeep)
   }
   for(const zz of [.08,lw-.08])f(x,height/2,dir*zz,.04,height-.08,.1,oak)
  }
  const m=b.finish(false)
  const [hx,hz]=point(uPlane,hingeV)
  m.position.set(hx,FLOOR,hz);m.rotation.y=axis
  m.updateMatrixWorld(true)
  return m
 }
 return [make('Santa María · hoja izquierda',door.v-door.r+.04,1),
  make('Santa María · hoja derecha',door.v+door.r-.04,-1)]
}

export function buildMayorInterior(ctx){
 const {scene,paintTex,block,height,poly}=ctx
 const base=height(175,-133)-.4,y0=FLOOR-base
 const grit=patina(paintTex)
 const b=batch(scene,'Santa María · interior',grit,1.02,true)
 const br=batch(scene,'Santa María · retablo',grit,1.14,true)
 const bw=batch(scene,'Santa María · ventanas',null,1)
 const bl=batch(scene,'Santa María · luces',null,1.45)
 const bp=batch(scene,'Santa María · lienzos',lienzos(paintTex),1,false)
 const bf=floorMesh(scene,'Santa María · piso',floorTexture(paintTex))
 const bsf=floorMesh(scene,'Santa María · presbiterio',slabTexture(paintTex))
 // Suelo de las naves, crucero y capilla bautismal.
 bf.quad(-10.85,-27.85,10.85,27.85,y0,true,.97,1.4)
 // Suelo del túnel de entrada.
 bf.quad(door.uOuter,door.v-door.r,inside.u0,door.v+door.r,y0,true,.92,1.4)
 // Plataforma del presbiterio con losas claras.
 bsf.quad(-4.3,presb.v0,4.3,presb.stepStart-presb.steps*presb.tread,y0+platform,false,.99,2.2)
 // Arquitectura.
 outerWalls(b,y0)
 piers(b,y0,block,point,axis)
 const f=b.frame()
 // Muros laterales del presbiterio.
 for(const s of sides){
  f(s*4.42,y0+6.6,-19.425,.34,13.2,16.85,0xf4eee1)
  block(...point(s*4.42,-19.425),.42,16.8,axis,'Muros de Santa María')
  // Pilastras y cornisa del presbiterio.
  for(const v of [-11.35,-19.4,-27.55]){
   f(s*4.22,y0+6.5,v,.28,13.0,.55,stoneLight)
   f(s*4.2,y0+1.25,v,.32,.5,.66,stone)
   f(s*4.2,y0+12.8,v,.36,.32,.7,stone)
  }
  f(s*4.22,y0+12.6,-19.4,.26,.2,16.4,stoneLight)
 }
 // Puerta gótica de la sacristía en el muro de la Epístola y marco opuesto.
 const sacV=-24.7
 f(4.2,y0+platform+2.15,sacV,.09,4.1,1.9,darkWood)
 for(let k=0;k<14;k++){
  const a=PI*k/14
  b.rod([4.17,y0+platform+3.25+sin(a)*.95,sacV+cos(a)*.95],[4.17,y0+platform+3.25+sin(a+PI/14)*.95,sacV+cos(a+PI/14)*.95],.2,stoneLight)
 }
 for(const s of [-1,1])f(4.17,y0+platform+1.65,sacV+s*1.02,.4,3.5,.22,stoneLight)
 f(4.17,y0+platform+4.35,sacV,.42,.28,.4,goldDeep)
 // Pinturas y marco en el muro del Evangelio del presbiterio.
 f(-4.2,y0+platform+2.3,-24.4,.12,4.2,2.0,0x4b2a1b)
 // Arcadas y bóvedas.
 for(const i of sides)for(let j=0;j<5;j++)arcadeWall(b,i,A_ROWS[j+2],A_ROWS[j+3],y0)
 for(const v of [-11,-4.4])transverseArchWall(b,v,y0,SPR,2.7,NAVE_SPRING,chalk)
 // Nave central, coro y crucero.
 const naveBays=[[-4.4,1.95],[1.95,8.3],[8.3,14.5],[14.5,18.8],[18.8,27.85]]
 for(const [v0,v1] of naveBays)
  ribVault(b,{u0:-4.45,u1:4.45,v0,v1,spring:y0+NAVE_SPRING,rise:NAVE_RISE,web:0xb79e7b,rib:0xd8c5a3})
 ribVault(b,{u0:-4.45,u1:4.45,v0:-11,v1:-4.4,spring:y0+NAVE_SPRING,rise:NAVE_RISE+.06,web:0xe8e1d2,rib:0xd0bfa3,keys:0xcfc0a7,star:true})
 // Presbiterio: dos tramos de bóveda plateresca blanca.
 for(const [v0,v1] of [[-19.4,-11],[-27.85,-19.4]])
  ribVault(b,{u0:-4.45,u1:4.45,v0,v1,spring:y0+PRESB_SPRING,rise:PRESB_RISE,web:0xeee8dc,rib:0xd9cbb3,keys:0xcdbca0,star:true})
 // Naves laterales: bóvedas de crucería llana.
 for(const i of sides)for(let j=0;j<A_ROWS.length-1;j++){
  const u0=Math.min(i*4.45,i*10.85),u1=Math.max(i*4.45,i*10.85)
  ribVault(b,{u0,u1,v0:A_ROWS[j],v1:A_ROWS[j+1],spring:y0+AISLE_SPRING,rise:AISLE_RISE,
   web:0xdcd1bd,rib:0xbca886,thin:true})
 }
 // Ventanas altas y sus recercados de piedra.
 windows(bw,y0)
 function recercado(u,y,v,hw,h){
  f(u,y+ h/2+.08,v,.11,.1,hw*2+.32,stoneLight)
  f(u,y-h/2-.06,v,.13,.08,hw*2+.32,stone)
  for(const s of [-1,1])f(u,y,v+s*(hw+.06),.1,h+.16,.1,stoneLight)
 }
 for(const i of sides){
  for(let j=1;j<C_ROWS.length-1;j++){
   const vc=(C_ROWS[j-1]+C_ROWS[j])/2
   recercado(i*4.12,y0+12.35,vc,.42,1.45)
  }
  for(const v of [-23.5,-16.2])recercado(i*4.21,y0+10.55,v,.42,1.55)
 }
 // Mobiliario y retablos.
 pewsMayor(b,y0,block,point,axis)
 pulpitoMayor(b,y0,block,point,axis)
 pilaBendita(b,y0,block,point,axis)
 angelesMayor(b,y0)
 lamparasMayor(b,bl,y0)
 retabloMayor(br,y0)
 presbytery(b,bl,y0,block,point,axis)
 coro(b,y0,block,point,axis)
 capillasMayor(b,bp,bl,y0,block,point,axis)
 claustroPortal(b,y0)
 entryPortal(b,y0)
 // Colisiones de los muros perimetrales.
 for(const r of wallRects)
  poly([[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]].map(([u,v])=>point(u,v)),.47,[],true,'Muros de Santa María')
 const main=b.finish(true,base),retablo=br.finish(true,base),win=bw.finish(true,base),lights=bl.finish(true,base),paint=bp.finish(true,base),floor=bf.finish(base),slab=bsf.finish(base)
 const [leafL,leafR]=gates(scene,grit,base)
 const tint=[main,retablo,floor,slab,paint,leafL,leafR]
 const all=[main,retablo,win,lights,paint,floor,slab,leafL,leafR]
 const update=(x,z,night)=>{
  const [u,v]=local(x,z)
  const dist=hypot(u-(door.uOuter+.36),v-door.v)
  const p=min(1,max(0,(7.5-dist)/3.6)),s=p*p*(3-2*p)
  leafL.rotation.y=axis+1.82*s
  leafR.rotation.y=axis-1.82*s
  const insideNow=u>inside.u0&&u<inside.u1&&v>inside.v0&&v<inside.v1
  const visible=insideNow||dist<24
  for(const m of all)m.visible=visible
  if(visible){
   for(const m of tint)m.material.color.setRGB(1-.42*night,1-.56*night,1-.67*night)
   win.material.color.setRGB(1-.82*night,1-.78*night,1-.62*night)
   lights.material.color.setRGB(1-.16*night,1-.2*night,1-.24*night)
  }
  return insideNow&&p===0
 }
 return {update,meshes:all}
}
