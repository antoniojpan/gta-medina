// Santa María la Mayor. Frente suroeste visto desde la Puerta de Belén.
// Coordenadas en metros desde el eje de la nave, +v hacia la portada.
import * as T from 'three'
import {tower} from './plazaMayor.js'
import {tiledSurface} from './sanjuan.js'
const {cos,sin,PI,hypot,atan2}=Math
const plaster=0xfffdf6,ash=0xa29785,pale=0xd6cbb7,deep=0x665e56,iron=0x343032
const shades=[0xa99d8d,0xc0b29d,0x928779,0xb7ae9f,0xaca394]
export function buildMayor({frame,piece,block,height,ball,tube,cone,arch}){
 const x=196,z=-155,a=-.755,y=height(175,-133)-.4,f=frame(x,z,a,y)
 const at=(u,h,v)=>[x+u*cos(a)+v*sin(a),y+h,z-u*sin(a)+v*cos(a)]
 const column=(u,h,v,d,l,c)=>piece(tube,...at(u,h,v),d,l,d,c,a)
 const sphere=(u,h,v,r,c)=>piece(ball,...at(u,h,v),r,r,r,c)
 function solid(u,v,w,d,h,c){
  f(u,h/2-5,v,w,h+10,d,c)
  const [X,,Z]=at(u,0,v);block(X,Z,w,d,a,'Santa María')
 }
 // Cáscara hueca: se conservan las caras exteriores y se abre el paso del
 // portal de la plaza en la nave del Evangelio (u negativa).
 const shell=(u,v,w,d,y0,h,c)=>f(u,y0+h/2,v,w,h,d,c),fl=40.65-y,doorHalf=1.68,doorTop=fl+5.8
 shell(-11.3,(-28.35+11.4-doorHalf)/2,.4,11.4-doorHalf+28.35,-5,19.74,plaster)
 shell(-11.3,(11.4+doorHalf+28.35)/2,.4,28.35-11.4-doorHalf,-5,19.74,plaster)
 shell(-11.3,11.4,.4,doorHalf*2,doorTop,14.74-doorTop,plaster)
 shell(11.3,0,.4,56.7,-5,19.74,plaster)
 shell(0,28.175,23,.35,-5,19.74,plaster)
 shell(0,-28.175,23,.35,-5,19.74,plaster)
 for(const i of [-1,1])f(i*8.6,14.74-.15,0,5.8,.3,56.7,plaster)
 shell(-5.525,0,.35,57,14.4,18.42-14.4,plaster)
 shell(5.525,0,.35,57,14.4,18.42-14.4,plaster)
 shell(0,28.325,11.4,.35,-5,23.42,plaster)
 shell(0,-28.325,11.4,.35,-5,23.42,plaster)
 f(0,18.42-.15,0,11.4,.3,57,plaster)
 f(0,15.46,28,23,1.68,.7,plaster)
 f(0,19.46,28.11,11.4,2.18,.78,plaster)
 for(const i of [-1,1]){
  f(i*2.9,19.36,-.45,6.45,.42,56,0xa75236,-i*.34)
  f(i*8.6,15.57,-.44,6.64,.42,56,0xbe6949,-i*.28)
  for(let k=-26;k<(i<0?-4:28);k+=6){
   f(11.57*i,6.8,k,1.58,19.3,1.55,ash)
   f(11.57*i,16.34,k,1.9,.26,1.88,pale)
  }
  // Contrafuertes, ventanas abocinadas y cornisas de las dos naves laterales.
  for(const u of [i*11,i*5.65]){
   f(u,6.86,28.5,.72,18.55,.66,pale)
   for(let j=0;j<20;j++)f(u,1.08+j*.75,28.84,.77,.71,.12,shades[j%5])
   f(u,16.4,28.6,1.03,.34,.97,ash)
   sphere(u,16.94,28.58,.29,pale)
  }
  f(i*8.52,16.36,28.44,6,.35,.76,ash)
  f(i*8.52,16.65,28.46,6,.19,.91,pale)
  arch(f,8.52*i,10.76,1.18,2.38,28.69,ash)
  for(let j=-3;j<=3;j++)f(8.52*i+.29*j,11.95,28.74,.043,2.35,.07,iron)
  f(8.52*i,10.63,28.64,3.54,.28,.96,pale)
  f(8.52*i,1.26,28.38,5.25,4.7,.26,ash)
 }
 // Pretil calado que oculta el caballete de la cubierta desde la cuesta.
 for(const [h,w,d,c] of [[20.05,11.66,.72,ash],[20.33,12.05,.94,pale],[20.58,11.94,.83,deep],[21.69,11.97,.78,ash]])
  f(0,h,28.51,w,.23,d,c)
 for(let j=-12;j<=12;j++){
  const u=j*.462,b=j%4===0
  f(u,21.13,28.51,b?.36:.138,1.1,b?.67:.32,b?ash:pale)
  if(b){f(u,21.85,28.52,.51,.23,.6,pale);sphere(u,22.17,28.53,.21,ash)}
 }
 // Rosetón con derrame, tracería radial y óculo central.
 const cy=16.48
 const disc=(r,v,c)=>piece(new T.CylinderGeometry(.5,.5,1,48),...at(0,cy,v),r*2,.09,r*2,c,a,PI/2)
 disc(2.44,28.6,0x302f35)
 for(let j=0;j<40;j++){
  const b=j*PI/20
  for(const [r,w,d,v,c] of [[2.52,.36,.33,28.7,shades[j%5]],[2.28,.19,.36,28.74,deep],[2.09,.16,.29,28.75,ash],[.62,.12,.19,28.81,pale]])
   f(r*cos(b),cy+r*sin(b),v,w,r*.162,d,c,b)
 }
 for(let j=0;j<16;j++){
  const b=j*PI/8
  f(1.33*cos(b),cy+1.33*sin(b),28.77,1.46,.078,.18,0x948b7f,b)
  sphere(1.82*cos(b),cy+1.82*sin(b),28.79,.138,ash)
 }
 disc(.54,28.79,0xd3cfc5)
 // Portada de piedra. Puerta de cuarterones, columnas pareadas y frontón.
 arch(f,0,-.55,1.95,4.55,28.94,deep)
 for(let j=-5;j<=5;j++)f(j*.344,1.94,28.88,.322,4.17,.085,0x593a2e)
 for(let i of [-1,1]){
  for(let j=0;j<4;j++)f(i*.96,.48+j*1.03,28.97,1.47,.76,.11,0x493027)
  sphere(.38*i,1.47,29.06,.105,0xb3874e)
  for(const u of [2.41*i,3.01*i]){
   f(u,1,29,.54,3.4,.74,ash)
   column(u,4.18,29,.49,4.89,pale)
   for(let h of [1.73,2,6.37,6.64])f(u,h,29,.74,.19,.89,ash)
  }
  for(const h of [7.6,7.99])f(1.61*i,h+.67,29,3.66,.26,.88,h===7.6?deep:pale,-i*.4)
  f(2.86*i,8.38,29,.38,1.95,.49,ash)
  sphere(2.86*i,9.52,29,.28,pale)
 }
 for(const [h,w,c] of [[6.94,7.08,deep],[7.24,6.84,ash],[7.53,7.39,pale]])f(0,h,28.97,w,.29,1.21,c)
 f(0,9.72,29,.18,2.02,.16,iron);f(0,10.04,29,1.16,.16,.16,iron)
 // La torre nace en el costado de la plaza, detrás del hastial de Belén.
 const u=-11.5-tower.d,v=tower.s,lift=tower.lift
 solid(u,v,6.08,6.23,23.64+lift,ash)
 for(const i of [-1,1]){
  f(u+i*2.7,6.97,v+3.16,.5,17.92,.28,pale)
  for(let k=0;k<23;k++)f(u+i*2.72,k*.77-1.42,v+3.32,.56,.739,.17,shades[k%5])
 }
 for(const h of [2.4,9.3])f(u,h,v,6.34,.27,6.59,pale)
 for(const h of [5.4,12.7]){f(u,h,v+3.13,.46,1.44,.21,deep);f(u,h,v+3.26,.17,1.15,.06,iron)}
 for(const h of [15.91,16.34,15.91+lift,16.34+lift,22.82+lift,23.33+lift,23.73+lift]){
  f(u,h,v,6.93,.29,7.04,h===16.34||h===23.73+lift?pale:deep)
 }
 for(let j=0;j<4;j++){
  const [X,Y,Z]=at(u,lift,v),side=frame(X,Z,a+j*PI/2,Y)
  for(let i of [-1,1]){
   side(i*2.45,19.55,3.17,.59,6.32,.52,pale)
   for(let k=0;k<8;k++)side(i*2.45,16.86+.76*k,3.43,.61,.725,.15,shades[(j+k)%5])
   side(i*2.62,24.13,2.62,.54,.88,.54,ash)
   side(i*2.62,24.8,2.62,.29,.62,.29,pale)
  }
  arch(side,0,17.35,1.08,2.64,3.37,pale)
  side(0,19.15,3.34,.14,1.55,.16,iron)
  piece(cone,X+sin(a+j*PI/2)*3.49,Y+18.55,Z+cos(a+j*PI/2)*3.49,1.08,1.28,1.08,0x547662)
  side(0,18.42,3.57,.82,.78,.49,0x52705b)
  side(0,18.02,3.57,1.21,.17,.56,0x344c3f)
 }
 column(u,24.99+lift,v,4.73,2.62,pale)
 for(let j=0;j<8;j++){
  const b=j*PI/4,[X,Y,Z]=at(u,lift,v)
  arch(frame(X,Z,a+b,Y),0,24.06,.5,1.16,2.52,ash)
 }
 column(u,26.42+lift,v,5.48,.31,ash)
 for(let k=0;k<9;k++){
  const t=(k+.5)/9
  column(u,26.6+lift+k*.25,v,4.92*Math.sqrt(1-t*t),.3,k%3===0?0xc1aa88:0xe1ceac)
 }
 column(u,28.97+lift,v,1.25,.84,pale)
 piece(cone,...at(u,29.79+lift,v),1.52,1.04,1.52,ash)
 sphere(u,30.36+lift,v,.27,pale)
 f(u,31.0+lift,v,.11,1.55,.11,iron);f(u,31.28+lift,v,.91,.11,.11,iron)
}

// El pavimento continúa por la curva de Vicario Martínez y desemboca en la plaza.
const west=[[132.47,-109.51],[131.92,-111.93],[132.55,-115.28],[134.71,-119.55],[145.39,-126.43],[153.75,-134.68],[157.78,-139.96],[159.34,-144.18],[159.6,-151.06]]
const east=[[136.77,-110.44],[136.69,-113.49],[138.52,-116.43],[148.61,-123.15],[156.86,-131.21],[162.27,-137.36],[166.58,-138.24],[164.37,-144.34],[164.73,-150.7]]
export const subida=[west.concat(east.slice().reverse())]
// Espacio peatonal entre la torre y la puerta. La piedra clara llega
// hasta el zócalo por debajo de las pilastras. No alarga la calzada.
export const atrio=[[166.7,-142.86],[185.64,-125.05],[181.09,-121.35],[170.7,-129.28],[164.3,-135.45],[162.27,-137.36]]
export function garden(ctx,map,stone,slabs){
 const {scene,height,block,piece,ball,box}=ctx
 const road=tiledSurface(ctx,subida,map,.051,[134,-112],[.795,.607])
 road.name='Subida de la Mayor'
 const plaza=tiledSurface(ctx,[atrio],slabs,.059,(_,x,z)=>[
  (.728*x+.685*z)/(4*slabs.repeat.x),(.685*x-.728*z)/(4*slabs.repeat.y)])
 plaza.name='Atrio de Santa María'
 const vertices=[],uv=[]
 let seed=295
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function shrub(x,z,s){
  const y=height(x,z)
  for(let i=0;i<6;i++){
   const k=i*2.4,r=i===0?0:s*.55
   piece(ball,x+r*cos(k),y+s*(i?.46:.81),z+r*sin(k),s*.61,s*(.55+rand()*.45),s*.6,
    [0x52632e,0x657a37,0x435025,0x79843d,0x384a23,0x646e31][i],k)
  }
  for(let i=0;i<5;i++){
   const k=i*2.4
   piece(ball,x+s*.84*cos(k),y+s*(.64+.35*rand()),z+s*.84*sin(k),.096,.088,.096,i%2?0xc4786a:0xe9d499)
  }
 }
 function terrace(points,h){
  let run=0
  for(let j=1;j<points.length;j++){
   const [x,z]=points[j-1],[u,v]=points[j],L=hypot(u-x,v-z),a=atan2(z-v,u-x)
   const n=Math.ceil(L/.92)
   block((u+x)/2,(v+z)/2,L,.34,a,'Jardín')
   const point=(k,d,l)=>{const X=x+(u-x)*k/n,Z=z+(v-z)*k/n
    return [X+sin(a)*d,height(X,Z)+h+l,Z+cos(a)*d]}
   for(let k=0;k<n;k++){
    const A=point(k,0,0),B=point(k+1,0,0),rise=B[1]-A[1]
    for(const d of [-.16,.16])for(const [i,t] of [[0,-2],[1,-2],[1,0],[0,-2],[1,0],[0,0]]){
     vertices.push(...point(k+i,d,t))
     uv.push((run+(k+i)*L/n)/3.4,t/3.4)
    }
    for(const i of [0,1]){
     if((i===0&&k!==0)||(i===1&&k!==n-1))continue
     for(const [d,t] of [[-.16,-2],[.16,-2],[.16,0],[-.16,-2],[.16,0],[-.16,0]]){
      vertices.push(...point(k+i,d,t))
      uv.push(d/3.4,t/3.4)
     }
    }
    const [X,,Z]=point(k+.5,0,.03)
    box(X,(A[1]+B[1])*.5+.03,Z,hypot(L/n,rise)+.016,.115,.45,shades[k%5],a,0,atan2(rise,L/n))
   }
   run+=L
  }
 }
 terrace([[140.99,-92.79],[139.02,-103.16],[137.47,-111.04],[138.06,-113.38],[139.92,-115.66],[149.66,-122.41],[157.77,-130.48],[160.21,-134.46]],.71)
 terrace([[140.99,-92.79],[142.62,-92.92],[147.67,-94.62],[150.92,-97.26],[153.05,-101.28],[153.88,-104.05]],.59)
 terrace([[140.61,-98.38],[145.19,-98.98],[149.27,-100.5],[153.06,-103.27]],.75)
 terrace([[139.27,-106.98],[146,-107.42],[151.2,-109.38],[156.24,-114.3]],.69)
 terrace([[143.32,-116.29],[149.13,-116.8],[154.07,-119.29],[158.53,-124.14]],.65)
 for(const [x,z,s] of [[141.87,-94.5,.87],[144.03,-94.74,.81],[145,-96,.84],[148.1,-97,1.12],[151.36,-100.4,.85],[142,-100.4,1.24],[144,-100.65,.9],[146.2,-102.3,1.48],[150.4,-104.6,1.03],[143.76,-105,.78],[140.24,-109.2,1.22],[142.51,-109.2,1.5],[147,-109.8,1.06],[150.7,-112.2,1.53],[153.4,-114.5,.9],[141.41,-114.33,.75],[147.73,-118.63,1.36],[151,-120,.97],[155,-122.7,1.44],[157.06,-126.32,1.06],[160,-110,1.25],[165,-115,1.48],[163.8,-119.75,1.47]])shrub(x,z,s)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.computeVertexNormals();g.computeBoundingSphere()
 const walls=new T.Mesh(g,new T.MeshLambertMaterial({side:T.DoubleSide,map:stone,color:0xdfdbd9}))
 walls.boundingSphere=g.boundingSphere;walls.castShadow=walls.receiveShadow=true
 walls.name='Bancales de Cilla';scene.add(walls)
 return [road,walls,plaza]
}
