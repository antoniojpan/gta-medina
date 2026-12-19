import {arrierosEnd,arrierosOrigin,arrierosAxis} from './arrieros.js'
import * as T from 'three'
import {tiledSurface} from './sanjuan.js'
const {cos,sin,hypot,atan2}=Math
// El origen sigue en el eje del paso de Cilla. +d mira a Arrieros.
const x=130.25,z=-81.9,a=-Math.atan2(14.27,6.47)
export function belenPoint(u,d){
 return [x+u*cos(a)+d*sin(a),z-u*sin(a)+d*cos(a)]
}
// Contornos de fachada a fachada. Cada cambio de aparejo comparte una
// arista con el tramo siguiente. Se conserva libre la salida de las escaleras.
const planters=[[-15.56,-11,-.81,3.12],[-11,-6.5,-.63,2.52],[-6.5,-3.15,-.31,1.97]]
const garden=planters.flatMap(([l,h,,d])=>[belenPoint(l,d),belenPoint(h,d)])
const turn=[119.95,-84.32],corner=[124.31,-74.32],fork=garden.at(-1)
const west=[arrierosEnd[0],[105.26,-22.35],[106.7,-27.93],[109.33,-38.75],
 [111.71,-46.75],[116.37,-60.28],[119.85,-70.34],[120.18,-84.02],turn]
const east=[arrierosEnd[1],[111.65,-21.4],[116.69,-41.53],[117.16,-41.53],
 [119.07,-51.6],[120.1,-56.49],[121.31,-62.28],[122.16,-65.08],[123.04,-65.1],
 [124.07,-72.23],corner]
const victoriaLeft=[turn,[114.74,-91.3],[108.02,-101.74]]
const victoriaRight=[...garden.slice().reverse(),[115.7,-101.8],[114.93,-102.91]]
const cillaLeft=[fork,belenPoint(-3.15,.82),belenPoint(-1.275,.82),
 belenPoint(-1.275,-.82),belenPoint(-2.2,-.82),[132.05,-86.36],[134.33,-89.07]]
const cillaRight=[corner,[127.22,-77.06],[132.35,-78.67],[131.58,-81.3],[137.08,-85.71],[138.78,-87.08]]
const bendLeft=[cillaLeft.at(-1),[135.22,-90.5],[136.1,-92.65]]
const bendRight=[cillaRight.at(-1),[139.42,-86.36],[142.33,-87.69],[141.43,-91.29],[140.25,-91.16],[140.53,-92.5]]
const upperLeft=[bendLeft.at(-1),[135.97,-94.11],[132.47,-109.51]]
const upperRight=[bendRight.at(-1),[140.3,-94.94],[136.77,-110.44]]
const strip=(left,right)=>[...left,...right.slice().reverse()]
export const belenPaving=[
 strip([...west,fork],east),strip(victoriaLeft,victoriaRight),
 strip(cillaLeft,cillaRight),strip(bendLeft,bendRight),strip(upperLeft,upperRight)
]

// El MDT de 2 m mezcla la ladera con el pie de las jardineras.
// Limitar el peralte en el borde de Victoria, sin tocar el umbral del arco.
export function gradeVictoria(limit,spacing){
 for(let X=118;X<=128;X+=spacing)for(let Z=-98;Z<=-84;Z+=spacing){
  const u=(X-x)*cos(a)-(Z-z)*sin(a),d=(X-x)*sin(a)+(Z-z)*cos(a)
  if(d>=-.55&&d<=4.8&&u>=-19&&u<=-2.8)
   limit(X,Z,23.3+.11*u+.065*(4-d)+.002*Math.max(0,u+8)**2)
 }
}

function pave(ctx,stones){
 const axes=[arrierosAxis,[.812,-.584],[.64,.768],[.903,.43],[.975,-.222]]
 const road=tiledSurface(ctx,belenPaving,stones,.049,(i,X,Z)=>{
  const [dx,dz]=axes[i],[ox,oz]=arrierosOrigin
  return [((X-ox)*dx+(Z-oz)*dz)/4,((X-ox)*dz-(Z-oz)*dx)/4]
 })
 road.name='Adoquines de Belén'
 // Cintas de piedra de 22 cm. Las juntas de cada hilada se miden en
 // metros sobre su propio eje, también en las curvas y en las bocacalles.
 const bands=[],lines=[]
 function band(points,side=0){
  const seg=points.slice(1).map(([X,Z],i)=>{
   const [u,v]=points[i],L=hypot(X-u,Z-v)
   return [(X-u)/L,(Z-v)/L,L]
  })
  const edge=(i,w)=>{
   const [X,Z]=points[i],[ax,az]=seg[i-1]||seg[i],[bx,bz]=seg[i]||seg[i-1]
   const scale=w/(1+ax*bx+az*bz)
   return [X-(az+bz)*scale,Z+(ax+bx)*scale]
  }
  let s=0
  for(const [i,[dx,dz,L]] of seg.entries()){
   const lo=.11*(side-1),hi=.11*(side+1)
   bands.push([edge(i,lo),edge(i+1,lo),edge(i+1,hi),edge(i,hi)])
   lines.push([...points[i],dx,dz,s,lo]);s+=L
  }
 }
 band([...west,...victoriaLeft.slice(1)],1)
 band(east.slice(1,9),-1)
 band([east[9],...cillaRight,...bendRight.slice(1,3)],-1)
 band([...bendRight.slice(3),...upperRight.slice(1)],-1)
 band([...victoriaRight.slice().reverse(),...cillaLeft.slice(1,3)],1)
 band([...cillaLeft.slice(3),...bendLeft.slice(1),...upperLeft.slice(1)],1)
 const sides=bands.length
 for(const line of [[corner,fork],[turn,fork],[cillaLeft.at(-1),cillaRight.at(-1)],
    [bendLeft.at(-1),bendRight.at(-1)],[upperLeft.at(-1),upperRight.at(-1)],
    [victoriaLeft.at(-1),victoriaRight.at(-1)]])band(line)
 const trim=ctx.paintTex(256,c=>{
  c.fillStyle='#726b5e';c.fillRect(0,0,256,256)
  for(let i=0;i<4;i++){
   c.fillStyle=['#b6ae9f','#aaa292','#c3b9a8','#b5aa99'][i]
   c.fillRect(i*64+1,1,62,30)
   c.fillStyle='#fff9e449';c.fillRect(i*64+1,1,62,1.4)
  }
  for(let j=0;j<680;j++){
   c.fillStyle=j%2?'#fff5dc38':'#4a37292e'
   c.fillRect(256*(j*.61803%1),32*(j*.17967%1),1.2,1.2)
  }
 },1)
 // Separar los planos en los encuentros de dos cintas.
 const lift=i=>i<sides?.06:i===sides?.067:.064
 const edges=tiledSurface(ctx,bands,trim,lift,(i,X,Z)=>{
  const [u,v,dx,dz,s,lo]=lines[i]
  return [(s+(X-u)*dx+(Z-v)*dz)/2.12,1-((Z-v)*dx-(X-u)*dz-lo)/(.22*8)]
 })
 edges.name='Cintas de piedra de Belén'
 return [road,edges]
}

function masonry(paintTex){
 return paintTex(512,c=>{
  let seed=139
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#695443';c.fillRect(0,0,512,512)
  for(let i=0;i<32;i++){
   let l=-rnd()*37
   while(l<512){
    const w=12+38*rnd(),y=i*16+rnd()*3,h=11+4*rnd()
    const outline=[[l,y+3],[l+w*.21,y-2*rnd()],[l+w-5,y+rnd()*3],[l+w-1,y+h*.4],[l+w-2,y+h-3],[l+w*.56,y+h],[l+4,y+h-2],[l+1,y+h*.65]]
    c.fillStyle='hsl('+(26+14*rnd())+' '+(12+24*rnd())+'% '+(40+32*rnd())+'%)'
    c.beginPath();c.moveTo(...outline[0])
    for(const pt of outline.slice(1))c.lineTo(...pt)
    c.closePath();c.fill()
    c.strokeStyle='#ffedc384';c.lineWidth=1.7;c.beginPath();c.moveTo(...outline[0]);c.lineTo(...outline[1]);c.lineTo(...outline[2]);c.stroke()
    l+=w
   }
  }
  for(let j=0;j<17500;j++){
   c.fillStyle=j%2?'#36201251':'#ffefd258'
   c.fillRect(rnd()*512,rnd()*512,1+3*rnd(),1+2*rnd())
  }
 },1)
}
export function buildBelen({scene,paintTex,height,spacing,frame,block,piece,ball,tube,walls,stones}){
 const y=height(x,z),f=frame(x,z,a,y),meshes=[]
 const pos=[],uv=[]
 function face(A,B,C,D,w,h,s=0,t=0){
  for(const [p,u,v] of [[A,s,t],[B,s+w,t],[C,s+w,t+h],[A,s,t],[C,s+w,t+h],[D,s,t+h]]){
   pos.push(...p);uv.push(u/5,v/5)
  }
 }
 function wall(A,B,depth,base,top){
  const [X,Z]=A,[U,V]=B,L=hypot(U-X,V-Z),angle=atan2(Z-V,U-X)
  const end=([i,j],d,h)=>[i+sin(angle)*d,y+h,j+cos(angle)*d]
  const r=depth/2
  for(const i of [-r,r]){
   face(end(A,i,base),end(B,i,base),end(B,i,top),end(A,i,top),L,top-base,0,base)
  }
  for(const P of [A,B])face(end(P,-r,base),end(P,r,base),end(P,r,top),end(P,-r,top),depth,top-base,0,base)
  face(end(A,r,top),end(B,r,top),end(B,-r,top),end(A,-r,top),L,depth)
  block((X+U)/2,(Z+V)/2,L,depth,angle,'Muralla')
 }
 const r=1.275,depth=.82,top=6.14,start=3.48,rise=.56
 wall(walls[0][2],belenPoint(-r,0),2*depth,-3.3,top)
 wall(belenPoint(r,0),belenPoint(3.9,0),2*depth,-2,top)
 const crest=(u,d)=>{const [X,Z]=belenPoint(u,d);return [X,y+top,Z]}
 face(crest(-r,depth),crest(r,depth),crest(r,-depth),crest(-r,-depth),2*r,2*depth)
 // Bóveda de segmento circular. La rosca y el intradós comparten curva.
 function arc(u,radius,base,h,d,thickness,span,passage){
  const R=(radius**2+h**2)/(2*h),limit=Math.asin(radius/R),n=passage?39:31
  const point=(angle,b,v)=>[u+(R+b)*sin(angle),base+h-R+(R+b)*cos(angle),v]
  const world=([s,t,v])=>{const [i,j]=belenPoint(s,v);return [i,y+t,j]}
  for(let i=0;i<n;i++){
   const l=limit*(2*i/n-1),q=l+2*limit/n,b=(l+q)/2
   const [s,t]=point(b,thickness/2,d)
   f(s,t,d,(R+thickness*.5)*(q-l)*.94,thickness,span,[0x967151,0xc09869,0xb9926e,0xb78960,0xd1ae7c][i%5],-b)
   if(!passage)continue
   const A=point(l,0,depth),B=point(q,0,depth)
   for(let v of [-depth,depth]){
    const line=(p,h)=>world([p[0],h,v])
    // UV continuas entre las dovelas.
    const add=(p,k)=>{pos.push(...line(p,k));uv.push(p[0]/5,k/5)}
    add(A,A[1]);add(B,B[1]);add(B,top);add(A,A[1]);add(B,top);add(A,top)
   }
   face(world(point(l,0,-depth)),world(point(q,0,-depth)),world(B),world(A),R*(q-l),2*depth,R*l,0)
  }
 }
 arc(0,r,start,rise,0,.24,2*depth+.064,true)
 arc(-6.62,1.56,1.03,.86,.841,.29,.1,false)
 for(const i of [-1,1]){
  for(let j=0;j<46;j++){
   const w=.34+.048*sin(j*77)
   // Ladrillo a soga con juntas alternas visibles desde la subida.
   const n=j%2?7:6,L=(depth*2+.09)/6
   for(let k=0;k<n;k++){
    const lo=Math.max(0,k-(j%2)*.5),hi=Math.min(6,k+1-(j%2)*.5)
    const c=[0xb4997d,0xc5ac86,0xb89c7c,0xccb28f,0xa58b70,0xb59878][(k*7+j*5+j*k)%6]
    f(i*(r+w/2-.023+.006*sin(77*k+9*j)),start-.05-j*.1,L*((lo+hi)/2-3),w,.091,(hi-lo)*L-.009,c)
   }
  }
  for(let v of [-1,1])for(let j=0;j<2;j++)f(i*(r+.18),1.08+j*.17,v*(depth+.04),.47,.15,.13,0xe3dccb)
 }
 // Panel de interpretación al pie de la muralla.
 f(-2.02,.52,1.01,.26,2.12,.09,0x684930)
 f(-2.02,.52,1.065,.24,1.83,.03,0xd1b877)
 f(-2.02,1.27,1.09,.24,.34,.024,0xb73c27)
 // Jardineras escalonadas al borde de la cuesta de la Victoria.
 const green=[0x3e5629,0x354c27,0x5c7034,0x496332]
 function bush(u,d,base,size){
  const [X,Z]=belenPoint(u,d)
  for(let j=0;j<9;j++){
   const k=2.4*j,b=j?size*.54:0
   piece(ball,X+b*cos(k),y+base+size*(j?.47:.91),Z+b*sin(k),
    size*.59,size*(.58+.18*sin(k)),size*.56,green[j%4],k)
  }
 }
 for(const [l,h,v,d] of planters){
  wall(belenPoint(l,d),belenPoint(h,d),.2,-3,v)
  for(const u of [l,h])wall(belenPoint(u,.81),belenPoint(u,d),.19,-3,v)
  f((l+h)/2,v-.13,(d+.82)/2,h-l,.2,d-.82,0x594934)
  for(let j=l+.44;j<h-.24;j+=.84)bush(j,d-.42,v,.32+.17*(1+sin(j*3)))
 }
 // Yucas de varias copas. Los limbos doblados comparten una malla.
 const leaves=[],colors=[]
 function crown(X,Y,Z,s){
  for(let j=0;j<104;j++){
   const k=j*2.4,t=j/104,r=s*(.2+.65*sin(2.55*t)),h=s*(.81-1.6*t),w=.044*s
   const pt=(d,v,l)=>[X+cos(k)*d-sin(k)*l,Y+v,Z+sin(k)*d+cos(k)*l]
   const root=pt(0,0,0),tip=pt(r,h,0),mid=h*.64+.21*s
   const left=pt(r*.59,mid,-w),right=pt(r*.59,mid,w)
   const color=new T.Color(t>.84?0x937244:[0x65772c,0x87963b,0x424e1b,0x576522][j%4])
   for(const p of [root,left,right,right,left,tip]){
    leaves.push(...p);colors.push(color.r,color.g,color.b)
   }
  }
 }
 function yucca(u,d,base,s){
  const [X,Z]=belenPoint(u,d),Y=y+base
  piece(tube,X,Y+1.6*s,Z,.25*s,3.3*s,.25*s,0x74533a)
  for(const [b,h,k] of [[-1,4.35,.67],[1,4.66,.47],[0,5.86,.22]]){
   const tilt=atan2(k,h-3)
   piece(tube,X+b*k*s/2,Y+(3+h)*s/2,Z,.14*s,s*hypot(h-3,k),.14*s,0x805f42,0,-(b?0:tilt),-b*tilt)
   crown(X+b*k*s,Y+h*s,Z-(b?0:k*s),s*.81)
  }
 }
 yucca(-3.64,1.44,-.38,1)
 yucca(-11.68,2.1,-.82,.83)
 yucca(-10.73,2.27,-.67,.67)
 const foliage=new T.BufferGeometry()
 foliage.setAttribute('position',new T.Float32BufferAttribute(leaves,3))
 foliage.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 foliage.computeVertexNormals();foliage.computeBoundingSphere()
 const plants=new T.Mesh(foliage,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 plants.boundingSphere=foliage.boundingSphere;plants.castShadow=plants.receiveShadow=true
 scene.add(plants);meshes.push(plants)
 meshes.push(...pave({scene,height,spacing,paintTex},stones))
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.computeVertexNormals();g.computeBoundingSphere()
 const m=new T.Mesh(g,new T.MeshLambertMaterial({map:masonry(paintTex),side:T.DoubleSide}))
 m.name='Puerta de Belén';m.boundingSphere=g.boundingSphere;m.castShadow=m.receiveShadow=true;scene.add(m);meshes.push(m)
 return meshes
}
