// Paquete visual diferido de la muralla urbana completa: lienzos nuevos,
// torres desmochadas, restos de puertas, pavimento de las calles del casco
// antiguo y las casas del Catastro que faltaban por modelar.
import * as T from 'three'
import {MURALLA_TRAZADO,MURALLA_CASAS,MURALLA_RED,MURALLA_TORRES,MURALLA_RESTOS,desplazarPolilinea} from './murallaDatos.js'

const {PI,sin,cos,atan2,hypot,floor,ceil,max,min,abs}=Math

function rng(seed){
 let s=seed>>>0
 return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}
}

function plasterTexture(paintTex){
 return paintTex(256,c=>{
  const r=rng(119)
  c.fillStyle='#fbf8f0';c.fillRect(0,0,256,256)
  for(let i=0;i<2600;i++){
   c.fillStyle=r()<.5?'#ffffff30':'#d9d1c030'
   c.fillRect(r()*256,r()*256,1+r()*3,1+r()*2)
  }
 },1)
}

function stoneTexture(paintTex){
 return paintTex(512,c=>{
  const r=rng(733)
  c.fillStyle='#a8957a';c.fillRect(0,0,512,512)
  for(let row=0;row<22;row++){
   let x=-r()*40
   while(x<512){
    const w=26+36*r(),h=17+8*r(),y=row*23+r()*4
    c.fillStyle='hsl('+(30+12*r())+' '+(13+14*r())+'% '+(55+r()*22)+'%)'
    c.beginPath()
    for(const [a,b] of [[.06,.12],[.5,0],[.86,.08],[1,.3],[.95,.8],[.8,.96],[.14,1],[0,.65]])
     c.lineTo(x+a*w+r()*4,y+b*h+r()*4)
    c.closePath();c.fill()
    x+=w-.8
   }
  }
  for(let i=0;i<600;i++){
   c.fillStyle=r()<.5?'#5c432234':'#fff2c526'
   c.beginPath();c.ellipse(r()*512,r()*512,r()*24,r()*34,r()*PI,0,2*PI);c.fill()
  }
  for(let i=0;i<20000;i++){
   c.fillStyle=r()<.5?'#4b342138':'#fff8dd45'
   c.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)
  }
 },1)
}

function cobbleTexture(paintTex){
 return paintTex(512,c=>{
  const r=rng(410)
  c.fillStyle='#a79f91';c.fillRect(0,0,512,512)
  for(let row=0;row<12;row++){
   const y=row*512/12,h=512/12-2
   const shift=row%2?.5:0
   for(let j=-1;j<10;j++){
    const x=(j+shift)*512/9+2,w=512/9-4
    const g=54+Math.floor(r()*16)
    c.fillStyle='hsl('+(28+8*r())+' '+(6+8*r())+'% '+g+'%)'
    c.fillRect(x,y,w,h)
    c.fillStyle='#ffffff22';c.fillRect(x+2,y+2,w-4,3)
   }
  }
  for(let i=0;i<12000;i++){
   c.fillStyle=r()<.5?'#2e261c33':'#fff9e12e'
   c.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)
  }
 },1)
}

function meshFrom(positions,uvs,colors,material,name,scene,meshes,shadow=true){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 if(uvs)g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
 if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals();g.computeBoundingSphere()
 const m=new T.Mesh(g,material);m.name=name;m.boundingSphere=g.boundingSphere
 m.castShadow=shadow;m.receiveShadow=true;scene.add(m);meshes.push(m);return m
}

function buildHouses({scene,meshes,height,spacing,tex}){
 const pos=[],col=[],uv=[]
 const cTmp=new T.Color()
 const walls=[0xffffff,0xfffdf7,0xf8f4ec,0xf3eee3,0xfbf7ef,0xefe9dc]
 const roofs=[0xaa4b31,0xb35738,0x9d432c,0xbf6440,0xa64c33]
 const plinths=[0xddd6c8,0xd2cabb,0xc9c0b0,0xe2dccf]
 const doors=[0x4b3024,0x56372a,0x3f2a21,0x5a3a29]
 const shutters=[0x6f6a58,0x7d765f,0x8d7a61,0x565e57]
 function tri(a,b,c,k){
  pos.push(...a,...b,...c)
  cTmp.set(k);for(let i=0;i<3;i++)col.push(cTmp.r,cTmp.g,cTmp.b)
  const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2]
  const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,wall=Math.abs(ny)<Math.abs(nx)+Math.abs(nz)
  for(const p of [a,b,c])uv.push(wall?(p[0]+p[2])*.42:p[0]*.42,wall?p[1]*.42:p[2]*.42)
 }
 function quad(a,b,c,d,k){tri(a,b,c,k);tri(a,c,d,k)}
 function panel(A,B,y0,y1,u0,u1,off,k){
  // Rectángulo sobre una fachada, desplazado hacia fuera para evitar z-fighting.
  const dx=B[0]-A[0],dz=B[1]-A[1],L=hypot(dx,dz)||1,nx=dz/L,nz=-dx/L
  const ax=A[0]+nx*off,az=A[1]+nz*off
  const P=(t,y)=>[ax+dx*t,y,az+dz*t]
  quad(P(u0,y0),P(u1,y0),P(u1,y1),P(u0,y1),k)
 }
 for(const [hIndex,h] of MURALLA_CASAS.casas.entries()){
  const r=rng(hIndex*97+13)
  const wall=walls[hIndex%walls.length],roof=roofs[hIndex%roofs.length],plinth=plinths[hIndex%plinths.length]
  const door=doors[hIndex%doors.length],shutter=shutters[hIndex%shutters.length]
  for(const [ring,floors] of h.parts){
   const foot=[]
   for(let i=0;i<ring.length;i++){
    const [ax,az]=ring[i],[bx,bz]=ring[(i+1)%ring.length],L=hypot(bx-ax,bz-az),n=max(1,ceil(L/6))
    for(let j=0;j<=n;j++)foot.push(height(ax+(bx-ax)*j/n,az+(bz-az)*j/n))
   }
   const base=max(...foot),bottom=min(...foot)-.8,top=base+floors*3.25+.35
   // Cubierta plana de teja, como el resto de casas del Catastro.
   const outer=ring.map(([x,z])=>new T.Vector2(x,z))
   for(const face of T.ShapeUtils.triangulateShape(outer,[]))
    tri(...face.map(n=>[ring[n][0],top,ring[n][1]]),roof)
   let doorEdge=ring.length>1?Math.floor(r()*ring.length):0
   for(let i=0;i<ring.length;i++){
    const A=ring[i],B=ring[(i+1)%ring.length],[ax,az]=A,[bx,bz]=B,w=hypot(bx-ax,bz-az)
    if(w<.5)continue
    tri([ax,bottom,az],[ax,top,az],[bx,bottom,bz],wall)
    tri([bx,bottom,bz],[ax,top,az],[bx,top,bz],wall)
    const tall=top>base+4.2
    if(w<2.2)continue
    // Zócalo y huecos solo en plantas visibles.
    panel(A,B,bottom,base+.52,0,1,.035,plinth)
    if(i===doorEdge&&w>2.6){
     const dw=min(1.15,w*.28)
     panel(A,B,Math.max(bottom,base-.05),base+2.05,.5-dw/(2*w),.5+dw/(2*w),.055,door)
    }
    const nWin=max(1,floor(w/3.3)),floorsVisible=min(floors,tall?floors:floors)
    for(let l=0;l<floorsVisible;l++){
     const yc=base+1.55+l*3.25
     if(yc+1.1>top-.35)continue
     for(let j=0;j<nWin;j++){
      const u=(j+.5)/nWin,ww=min(.78,w/nWin*.42)
      const u0=u-ww/(2*w),u1=u+ww/(2*w)
      panel(A,B,yc-.55,yc+.55,u0,u1,.052,shutter)
      panel(A,B,yc-.45,yc+.45,u0+.012,u1-.012,.062,l%2?0x3d3630:0x453b32)
      panel(A,B,yc-.6,yc-.51,u0-.025,u1+.025,.07,wall)
     }
    }
   }
  }
 }
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true,map:tex})
 const m=meshFrom(pos,uv,col,mat,'Casas de la muralla',scene,meshes)
 // Las casas actuales del Catastro solo se ven en 2027; en 1492 se sustituyen
 // por el caserío antiguo (oldHouseMesh).
 m.userData.soloEn2027=true
 return m
}

function buildPaving({scene,meshes,height,tex,spacing}){
 const pos=[],uv=[],step=3.2
 function addTri(a,b,c,depth=0){
  const lab=hypot(a[0]-b[0],a[1]-b[1]),lbc=hypot(b[0]-c[0],b[1]-c[1]),lca=hypot(c[0]-a[0],c[1]-a[1])
  const m=max(lab,lbc,lca)
  if(m>step&&depth<7){
   if(lab===m){const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];addTri(a,mid,c,depth+1);addTri(mid,b,c,depth+1)}
   else if(lbc===m){const mid=[(b[0]+c[0])/2,(b[1]+c[1])/2];addTri(a,b,mid,depth+1);addTri(a,mid,c,depth+1)}
   else{const mid=[(c[0]+a[0])/2,(c[1]+a[1])/2];addTri(a,b,mid,depth+1);addTri(mid,b,c,depth+1)}
   return
  }
  for(const p of [a,c,b]){
   pos.push(p[0],height(p[0],p[1])+.06,p[1])
   uv.push(p[0]/3.8,p[1]/3.8)
  }
 }
 const rings=MURALLA_RED.paving
 if(rings.length){
  const outer=rings[0].map(([x,z])=>new T.Vector2(x,z))
  const holes=rings.slice(1).map(r=>r.map(([x,z])=>new T.Vector2(x,z)))
  const flat=[...outer,...holes.flat()]
  for(const face of T.ShapeUtils.triangulateShape(outer,holes)){
   const [a,b,c]=face.map(i=>[flat[i].x,flat[i].y])
   addTri(a,b,c)
  }
 }
 const mat=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide})
 return meshFrom(pos,uv,null,mat,'Pavimento de la muralla · calles del casco antiguo',scene,meshes,false)
}

function appendWall(pos,uv,puntos,altura,height,phase=0){
 const {left,right}=desplazarPolilinea(puntos,.8)
 let dist=0
 const topAt=i=>{const [x,z]=puntos[i];return height(x,z)+altura+.11*sin(i*1.9+phase)}
 const push=(p,y,u,v)=>pos.push(p[0],y,p[1])&&uv.push(u,v)
 function q(a,ya,ua,va,b,yb,ub,vb,c,yc,uc,vc,d,yd,ud,vd){
  for(const [P,Y,U,W] of [[a,ya,ua,va],[c,yc,uc,vc],[b,yb,ub,vb],[a,ya,ua,va],[d,yd,ud,vd],[c,yc,uc,vc]])push(P,Y,U,W)
 }
 for(let i=1;i<puntos.length;i++){
  const L0=left[i-1],R0=right[i-1],L1=left[i],R1=right[i]
  const x0=puntos[i-1][0],z0=puntos[i-1][1],x1=puntos[i][0],z1=puntos[i][1]
  const seg=hypot(x1-x0,z1-z0),u0=dist/2.4,u1=(dist+seg)/2.4
  const top0=topAt(i-1),top1=topAt(i)
  const baseAt=p=>height(p[0],p[1])-.7
  const bL0=baseAt(L0),bL1=baseAt(L1),bR0=baseAt(R0),bR1=baseAt(R1)
  q(L0,bL0,u0,bL0/2.4,L1,bL1,u1,bL1/2.4,L1,top1,u1,top1/2.4,L0,top0,u0,top0/2.4)
  q(R0,bR0,u0,bR0/2.4,R1,bR1,u1,bR1/2.4,R1,top1,u1,top1/2.4,R0,top0,u0,top0/2.4)
  q(L0,top0,u0,bL0/2.4,L1,top1,u1,bL1/2.4,R1,top1,u1,bR1/2.4,R0,top0,u0,bR0/2.4)
  dist+=seg
 }
}
function buildWall({scene,meshes,height,tex}){
 const out=[]
 for(const tr of MURALLA_TRAZADO.tramos){
  if(tr.tipo!=='nueva')continue
  const pieces=(tr.piezas||[]).map(piezas=>piezas).filter(p=>p.length>=2)
  if(!pieces.length)continue
  const altura=tr.altura||2.6,pos=[],uv=[]
  for(const puntos of pieces)appendWall(pos,uv,puntos,altura,height,tr.id.length)
  const mat=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide,color:0xf1e7d6})
  const m=meshFrom(pos,uv,null,mat,'Muralla completa · '+tr.nombre,scene,meshes)
  // Reconstrucción para 1492: en 2027 solo se ven los restos reales.
  m.userData.soloEn1492=true
  out.push(m)
 }
 return out
}
function buildRestos({scene,meshes,height,tex}){
 const pos=[],uv=[]
 for(const tr of MURALLA_RESTOS)appendWall(pos,uv,tr.puntos,tr.altura,height,tr.nombre.length)
 if(!pos.length)return null
 const mat=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide,color:0xeadfca})
 const m=meshFrom(pos,uv,null,mat,'Restos visibles de la muralla · Calle Muro',scene,meshes)
 m.userData.soloEn2027=true
 return m
}
function buildTowers({scene,meshes,height,tex}){
 const out=[]
 for(const [x,z,side,alto,deg] of MURALLA_TORRES){
  const t=tex.clone();t.needsUpdate=true;t.repeat.set(max(1,side/2.4),max(1,(alto+1)/2.4))
  const mat=new T.MeshLambertMaterial({map:t,color:0xf2e8d5})
  const m=new T.Mesh(new T.BoxGeometry(side,alto+.9,side),mat)
  m.position.set(x,height(x,z)+alto/2-.45,z);m.rotation.y=deg*PI/180
  m.name='Torre de la muralla';m.castShadow=m.receiveShadow=true;m.userData.soloEn1492=true;scene.add(m);meshes.push(m);out.push(m)
 }
 return out
}

function buildGates({scene,meshes,height,tex}){
 const out=[]
 const tramo=id=>MURALLA_TRAZADO.tramos.find(t=>t.id===id)
 const mat=new T.MeshLambertMaterial({map:tex,color:0xf1e7d6,side:T.DoubleSide})
 function makeGate(name,cx,cz,ux,uz,width,depth,alto,openW,spring){
  const yaw=atan2(-uz,ux),baseY=height(cx,cz),r=openW/2,hw=width/2
  const shape=new T.Shape()
  shape.moveTo(-hw,0);shape.lineTo(-hw,alto);shape.lineTo(hw,alto);shape.lineTo(hw,0)
  shape.lineTo(r,0);shape.lineTo(r,spring)
  const n=18
  for(let i=1;i<=n;i++){const a=i*PI/n;shape.lineTo(r*cos(a),spring+r*sin(a))}
  shape.lineTo(-r,0);shape.closePath()
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:1})
  geo.translate(0,0,-depth/2);geo.computeVertexNormals();geo.computeBoundingSphere()
  const body=new T.Mesh(geo,mat)
  body.name=name;body.position.set(cx,baseY,cz);body.rotation.y=yaw
  body.castShadow=body.receiveShadow=true;body.boundingSphere=geo.boundingSphere
  body.userData.soloEn1492=true;scene.add(body);meshes.push(body);out.push(body)
  // Almenas que rematan el portillo reconstruido.
  const mw=.62,mh=.52,md=depth*.55,count=max(1,floor((width-.6)/1.12))
  for(let i=0;i<count;i++){
   const u=-hw+.58+i*1.12
   const m=new T.Mesh(new T.BoxGeometry(mw,mh,md),mat)
   m.position.set(cx+ux*u,baseY+alto+mh/2-.03,cz+uz*u);m.rotation.y=yaw
   m.name=name+' · almena';m.castShadow=m.receiveShadow=true;m.userData.soloEn1492=true
   scene.add(m);meshes.push(m);out.push(m)
  }
  return body
 }
 const na=tramo('norte_a').puntos,nb=tramo('norte_b').puntos,po=tramo('postiguillo').puntos,ti=tramo('tintoreros').puntos,mu=tramo('muro').puntos
 // Puerta de Jerez: completa en 1492; hoy está destruida y no se dibuja.
 const jx=(na.at(-1)[0]+nb[0][0])/2,jz=(na.at(-1)[1]+nb[0][1])/2
 const jdx=nb[0][0]-na.at(-1)[0],jdz=nb[0][1]-na.at(-1)[1],jl=hypot(jdx,jdz)||1
 makeGate('Puerta de Jerez · puerta completa',jx,jz,jdx/jl,jdz/jl,6.1,2.2,4.8,2.3,2.65)
 // Postiguillo.
 const px=(nb.at(-1)[0]+po[0][0])/2,pz=(nb.at(-1)[1]+po[0][1])/2
 const pdx=nb.at(-1)[0]-nb.at(-2)[0],pdz=nb.at(-1)[1]-nb.at(-2)[1],pl=hypot(pdx,pdz)||1
 makeGate('Postiguillo · puerta completa',px,pz,pdx/pl,pdz/pl,4.3,1.9,4.0,1.8,2.4)
 // Puerta de la Carnicería, entre Tintoreros y Calle Muro.
 const cx=(ti.at(-1)[0]+mu[0][0])/2,cz=(ti.at(-1)[1]+mu[0][1])/2
 const cdx=mu[1][0]-ti.at(-1)[0],cdz=mu[1][1]-ti.at(-1)[1],cl=hypot(cdx,cdz)||1
 makeGate('Puerta de la Carnicería · puerta completa',cx,cz,cdx/cl,cdz/cl,4.1,1.9,3.8,1.9,2.35)
 return out
}

export function buildMuralla({scene,paintTex,height,spacing}){
 const meshes=[]
 const plaster=plasterTexture(paintTex)
 const stone=stoneTexture(paintTex)
 const cobble=cobbleTexture(paintTex)
 buildPaving({scene,meshes,height,tex:cobble,spacing})
 buildHouses({scene,meshes,height,spacing,tex:plaster})
 buildWall({scene,meshes,height,tex:stone})
 buildRestos({scene,meshes,height,tex:stone})
 buildTowers({scene,meshes,height,tex:stone})
 buildGates({scene,meshes,height,tex:stone})
 return {meshes}
}
