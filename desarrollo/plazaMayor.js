// Portada que da a la plaza. s crece hacia Belén y d sale hacia la plaza.
// El origen está en la cara exterior de la nave lateral de mayor.js.
import * as T from 'three'
import {lit} from './luz.js'
import {tiledSurface} from './sanjuan.js'
const {cos,sin,PI,hypot,atan2}=Math
const a=-.755-PI/2,C=cos(a),S=sin(a),X=196+11.5*S,Z=-155+11.5*C
const lime=0xfffef9,iron=0x20232a,shadow=0x53463c,ochre=0xa18b71,sand=0xc6b399,ivory=0xe0d4bc
const stone=[0xae9a80,0x998674,0xb19d83,0xc3b093,0x928371]
const sideSteps=[37.58,37.68,37.78,37.88,37.98]
const top=40.65,front=7.6,steps=13,run=.30,rise=.176,door=11.4
export const tower={s:1.35,d:5.72,lift:7.85}
export const mayorView=['Portada de la Iglesia Mayor',151.9,-161.7]
export const plazaPoint=(s,d)=>[X+s*C+d*S,Z-s*S+d*C]
const annex=[-6.4,8.75,9.3,17.5],bastion=[31.67,1.25,2.45,3.15],portal=[door,.77,7.26,1.55]
const squareBlocks=[[tower.s,tower.d,6.23,6.08],annex,bastion,portal]
export function mayorMap(c){
 c.save()
 c.translate(X,Z);c.rotate(-a)
 c.fillStyle='#8c5847'
 for(const [s,d,w,l] of squareBlocks)c.fillRect(s-w/2,d-l/2,w,l)
 c.fillStyle='#dec7a2';c.fillRect(4.5,1.55,13.5,front-1.55)
 c.fillStyle='#ac845f'
 for(let i=0;i<steps;i+=2)c.fillRect(door-2.1,front+i*run,4.2,.26)
 c.restore()
}
export function mayorFloor(x,z){
 if(x<160||x>198||z< -184||z> -137)return null
 const s=(x-X)*C-(z-Z)*S,d=(x-X)*S+(z-Z)*C
 if(Math.abs(s-29.48)<.91&&d>0&&d<=4.8)return sideSteps[4-Math.min(4,Math.ceil(d/.96)-1)]
 if(s< -2.7||s>18||d<0)return null
 if(d<=front)return top
 if(Math.abs(s-door)>2.1||d>=front+steps*run)return null
 return top-rise*Math.ceil((d-front)/run)
}

export function buildSquare(ctx,rubble,ring){
 const {scene,frame,height,block,piece,ball,tube,cone,paintTex,lanes}=ctx
 const f=frame(X,Z,a,top)
 function at(s,h,d){const [x,z]=plazaPoint(s,d);return [x,top+h,z]}
 const shaft=(s,h,d,w,l,c)=>piece(tube,...at(s,h,d),w,l,w,c,a)
 const bead=(s,h,d,r,c)=>piece(ball,...at(s,h,d),r,r,r,c)
 const stop=(s,d,w,l,label='Santa María')=>block(...plazaPoint(s,d),w,l,a,label)
 const bar=(s,h,t,k,d,w,c)=>f((s+t)/2,(h+k)/2,d,hypot(t-s,k-h),w,w,c,atan2(k-h,t-s))
 // Las caras de mampostería comparten una sola malla con UV en metros.
 const pos=[],uv=[]
 function masonry(s,d,w,l,b,h,scale=6,solid=true){
  if(solid)f(s,(b+h)/2,d,w,h-b,l,ochre)
  for(const i of [-1,1])for(const end of [true,false]){
   const len=end?w:l
   for(const [j,y] of [[-1,b],[1,b],[1,h],[-1,b],[1,h],[-1,h]]){
    pos.push(...at(s+i*(end?j*w/2:w/2+.012),y,d+i*(end?l/2+.012:-j*l/2)))
    uv.push((j+1)*len/(2*scale),y/scale)
   }
  }
 }
 // Campanario y anexo encalado al fondo de la plaza.
 const {s:ts,d:td,lift}=tower
 masonry(ts,td,6.23,6.08,-3.3,22.83+lift,6.2,false)
 f(ts,5,1.35,6.22,12,2.77,lime)
 stop(ts,1.35,6.22,2.77)
 for(const i of [-1,1]){
  f(ts+i*2.72,10.48,td+3.1,.42,21.42,.27,ochre)
  for(let k=0;k<28;k++)f(ts+i*2.72,.1+k*.75,td+3.26,.45,.72,.1,stone[k%5])
 }
 for(const h of [1.71,8.61,15.23,15.66,15.25+lift,15.66+lift,22.16+lift,22.66+lift,23.06+lift])
  f(ts,h,td,6.63,.19,6.55,sand)
 f(-6.4,2.15,8.75,9.3,10.2,17.5,lime)
 stop(...annex)
 f(-6.4,7.29,8.75,9.46,.18,17.64,ivory)
 // Fachada del anexo perpendicular a la iglesia.
 const side=frame(...plazaPoint(-1.75,0),a+PI/2,top)
 side(-9.85,1.57,.02,2.24,3.14,.16,shadow)
 side(-9.85,1.46,.14,1.92,2.92,.1,0x684636)
 side(-9.85,3.39,.13,2.88,.27,.39,sand)
 side(-14.97,1.48,.06,2.05,2.62,.21,shadow)
 for(let i=-4;i<=4;i++)side(-14.97+i*.22,1.52,.23,.052,2.66,.08,iron)
 for(let y of [.13,2.9])side(-14.97,y,.18,2.43,.2,.39,sand)
 side(-12.4,3.56,.36,.33,.62,.34,lit(0xffe6bd,'sconce'))
 side(-12.4,3.94,.34,.54,.11,.55,iron)

 // Rellano ante el anexo y pretil de cal con señal circular.
 f(.325,-1.7,11.1,4.15,3.4,7,lime)
 f(2.4,-1.18,11.1,.24,3.72,7.18,lime)
 f(.325,-1.18,14.6,4.18,3.72,.24,lime)
 stop(.325,11.1,4.15,7,'Anexo')
 f(.325,.69,14.6,4.39,.11,.34,ivory)
 f(2.4,.69,11.1,.34,.11,7.21,ivory)
 piece(tube,...at(2.548,-.27,12.37),.68,.06,.68,0xac2826,a,0,PI/2)
 piece(tube,...at(2.589,-.27,12.37),.52,.04,.52,0x1e4282,a,0,PI/2)
 side(-12.37,-.27,4.39,.61,.077,.05,0xac2826,-.93)
 for(let j=0;j<4;j++)side(-14.97,.64+j*.54,.251,2.07,.051,.07,iron)
 for(let i of [-1,1])side(-14.97+i*.53,3.16,.22,1.29,.17,.27,sand,-i*.45)
 for(let j=0;j<6;j++)side(-10.68+j*.33,1.37,.22,.306,2.7,.06,0x613a29)
 // Ventanales con dos luces, óculos y sucesivas arquivoltas.
 function arc(s,h,d,r,w,c,n=18){
  for(let j=0;j<n;j++){
   const t=PI*(j+.5)/n
   f(s+r*cos(t),h+r*sin(t),d,w,(r+w/2)*PI/n+.01,.19,c??stone[j%5],t)
  }
 }
 function recess(s,b,d,r,l,c){
  f(s,b+l/2,d,2*r,l,.12,c)
  for(let j=-9;j<=9;j++){
   const h=r*Math.sqrt(1-(j/9.5)**2)
   f(s+j*r/9.5,b+l+h/2,d,r/9.5+.01,h,.12,c)
  }
 }
 function loop(s,h,d,r,w,c){
  for(let j=0;j<12;j++){
   const t=j*PI/6
   f(s+r*cos(t),h+r*sin(t),d,w,.55*r,.09,c,t)
  }
 }
 for(const [s,r,c] of [[17.55,1.16,0x2a2a3a],[24.25,1.44,0x777878]]){
  recess(s,8.03,.12,r,2.02,c)
  for(const [dr,w,d,col] of [[.06,.22,.21,shadow],[.27,.26,.29,null],[.46,.13,.36,ochre]]){
   arc(s,10.05,d,r+dr,w,col)
   for(const i of [-1,1])f(s+i*(r+dr),9.04,d,w,2.06,.2,col??sand)
  }
  f(s,7.9,.26,2*r+1.18,.23,.68,sand)
  f(s,8.87,.29,.12,1.64,.15,ochre)
  for(const i of [-1,1])arc(s+i*r*.48,9.61,.3,r*.48,.105,sand,10)
  loop(s,10.48,.32,r*.39,.115,sand)
  if(s<20)for(let k=0;k<2;k++)loop(s,8.43+k*.75,.34,.33,.08,sand)
 }
 // Galería calada y remates sobre el muro de cal.
 for(const [h,w,d,c] of [[7.65,.13,.27,ochre],[13.88,.28,.66,ochre],[14.12,.22,.76,sand],[15.34,.21,.69,ochre]])
  f(15.28,h,.12,25.9,w,d,c)
 f(15.28,14.02,.16,25.9,.55,1.25,ochre)
 for(let k=0;k<38;k++){
  const s=2.86+k*.665
  for(const i of [-1,1]){
   bar(s-.32,14.74+i*.51,s+.32,14.74-i*.51,.17,.105,stone[k%5])
   bar(s,15.39,s+i*.32,15.72,.19,.075,ochre)
  }
  bead(s+.32,15.79,.19,.092,sand)
  f(s,14.73,.19,.072,1.13,.14,ochre)
  bead(s,14.71,.23,.112,sand)
 }
 for(const s of [5.9,14.81,20.72,27.87]){
  masonry(s,.53,1.11,1.24,-2.8,15.84,7)
  stop(s,.55,1.14,1.27)
  for(const i of [-1,1])shaft(s+i*.37,9.27,1.17,.23,10.18,ochre)
  for(const [h,w] of [[.27,1.63],[2.28,1.48],[4,1.46],[7.56,1.45],[13.84,1.44],[15.92,1.39]]){
   f(s,h,.6,w,.24,w,ochre);f(s,h+.18,.6,w+.08,.13,w+.08,sand)
  }
  piece(cone,...at(s,16.56,.58),1.04,1.04,1.04,sand,a)
  bead(s,17.12,.58,.15,ochre)
 }
 // Portada de dos cuerpos. Los relieves y las figuras son aproximaciones.
 // El vano queda abierto para entrar al interior desde la plaza.
 const portalRadius=1.68,portalSpring=4.12,portalApex=portalSpring+portalRadius
 for(const i of [-1,1])masonry(door+i*(portalRadius+(3.6-portalRadius)/2),.6,3.6-portalRadius,1.14,-.38,7.71,7)
 masonry(door,.6,portalRadius*2,1.14,portalApex,7.71,7)
 for(const i of [-1,1])for(let j=0;j<7;j++){
  const y0=portalSpring+j*portalRadius/7,y1=portalSpring+(j+1)*portalRadius/7,ym=(y0+y1)/2
  const open=Math.sqrt(Math.max(0,portalRadius*portalRadius-(ym-portalSpring)**2))
  const w=portalRadius-open
  if(w>.025)masonry(door+i*(open+w/2),.6,w,1.14,y0,y1,7)
 }
 stop(door-2.665,.77,1.93,1.55)
 stop(door+2.665,.77,1.93,1.55)
 for(const i of [-1,1]){
  for(const [off,r,c] of [[1.87,.48,sand],[2.25,.25,ochre],[3.32,.37,sand]]){
   const s=door+i*off
   shaft(s,3.54,1.45,r,5.83,c)
   for(const h of [.46,.73,4.09,6.27,6.53])f(s,h,1.43,r+.22,.19,.68,c)
  }
  f(door+2.76*i,4.98,1.25,.85,1.79,.15,shadow)
 }
 for(const [r,w,d,c] of [[1.73,.19,1.48,ochre],[1.99,.36,1.6,sand],[2.23,.13,1.66,ivory]])
  arc(door,4.09,d,r,w,c,24)
 for(const [h,w,c] of [[6.66,7.46,shadow],[6.91,7.64,sand],[7.63,7.82,ochre],[7.88,8.07,sand],[8.95,6.15,ochre],[9.19,6.38,sand],[13.17,5.4,ochre],[13.43,5.65,sand]])
  f(door,h,1.02,w,.24,1.68,c)
 for(let j=-8;j<=8;j++)f(door+j*.425,7.25,1.65,.23,.47,.47,stone[(j+8)%5])
 masonry(door,.87,4.85,1.04,7.97,13.07,6)
 for(let i of [-1,1]){
  for(const off of [1.97,2.38]){
   shaft(door+i*off,11.12,1.51,.35,3.83,sand)
   for(const h of [9.58,12.86])f(door+i*off,h,1.48,.57,.27,.68,ochre)
  }
  for(const h of [13.44,13.74])bar(door+i*2.83,h,door,h+1.12,1.51,.25,h<13.5?shadow:sand)
  for(const [s,h] of [[2.48,13.93],[0,14.95],[3.32,8.56]]){
   if(s===0&&i===1)continue
   f(door+i*s,h,1.41,.4,.65,.41,ochre)
   piece(cone,...at(door+i*s,h+.66,1.42),.51,.81,.51,sand)
  }
 }
 for(let j=0;j<10;j++)f(door,13.58+j*.108,1.1,5.35-.53*j,.12,.58,ochre)
 function figure(s,h,d,r){
  recess(s,h,d,.74*r,1.96*r,0x393330)
  arc(s,h+1.96*r,d+.09,.81*r,.18*r,ochre)
  piece(cone,...at(s,h+.88*r,d+.28),.92*r,1.79*r,.71*r,ivory)
  piece(ball,...at(s,h+1.51*r,d+.29),.38*r,.53*r,.29*r,sand)
  bead(s,h+2.09*r,d+.32,.244*r,ivory)
  for(let i of [-1,1])bar(s+.34*i*r,h+1.68*r,s-.12*i*r,h+1.32*r,d+.59*r,.134*r,ivory)
  f(s,h,d+.26,1.46*r,.18,.72,sand)
 }
 figure(door,9.52,1.49,1.05)
 for(const i of [-1,1])figure(door+2.78*i,1.02,1.29,.57)

 // Terraza y escalinata. La cota de cada huella se comparte con los pies.
 lanes.reserve([[-3,0],[18,0],[18,front],[13.5,front],[13.5,front+steps*run],[9.3,front+steps*run],[9.3,front],[-3,front]].map(p=>plazaPoint(...p)),'Escalinata de la Mayor')
 f(7.65,-1.7,front/2,20.7,3.4,front,lime)
 for(let j=0;j<steps;j++){
  const d=front+run*(j+.5),h=-(j+1)*rise
  f(door,h-.57,d,4.2,1.14,run+.009,stone[j%5])
  f(door,h-.028,d,4.22,.056,run+.043,sand)
 }
 function fence(s,t,d){
  const n=Math.ceil((t-s)/3.2)
  stop((s+t)/2,d,t-s,.26,'Pretil de la Mayor')
  f((s+t)/2,.028,d,t-s,.16,.51,sand)
  for(const h of [.19,1.29])f((s+t)/2,h,d,t-s,.05,.058,iron)
  for(let j=1;j<(t-s)/.155;j++)f(s+j*.155,.74,d,.027,1.11,.031,iron)
  for(let j=0;j<=n;j++){
   const u=s+j*(t-s)/n
   f(u,-.76,d,.36,4.55,.37,ochre)
   for(const h of [-2.09,-1.82,.15,1.45])f(u,h,d,.51,.18,.57,sand)
   bead(u,1.77,d,.185,ivory)
  }
 }
 fence(4.46,door-2.1,front);fence(door+2.1,18,front)
 for(const i of [-1,1])stop(door+2.13*i,front+steps*run/2,.12,steps*run,'Escalinata de la Mayor')
 stop(18,front/2,.28,front,'Pretil de la Mayor')
 f(18,-1.02,front/2,.27,3.27,front,lime)
 // El pretil desciende hacia la esquina y deja libre el acceso al sello.
 const angle=atan2(3.55,9.6),len=hypot(3.55,9.6)
 block(...plazaPoint(22.8,5.825),len,.27,a+angle,'Pretil de la Mayor')
 const wall=frame(...plazaPoint(18,front),a+angle,top)
 for(let j=0;j<42;j++){
  const h=.83-(j+.5)*3.04/42
  wall((j+.5)*len/42,(h-3.5)/2,0,len/42+.006,h+3.5,.28,lime)
 }
 wall(len/2,-.68,0,hypot(len,3.04),.12,.32,lime,-atan2(3.04,len))
 masonry(...bastion,-3.6,6.25)
 stop(...bastion,'Muro de piedra')
 f(31.67,2.29,2.91,1.58,.89,.15,shadow)
 f(31.67,2.29,3.01,1.42,.73,.081,ivory)

 // Paso entre el estribo y el lienzo de piedra. El sendero de Cilla
 // queda por fuera de este pequeño muro.
 for(const [j,y] of sideSteps.entries()){
  const d=4.32-j*.96
  f(29.48,y-top-.22,d,1.82,.44,.966,stone[j])
  f(29.48,y-top-.031,d+.41,1.84,.062,.17,sand)
 }
 lanes.reserve([[28.57,0],[30.39,0],[30.39,4.8],[28.57,4.8]].map(p=>plazaPoint(...p)),'Escalinata lateral')
 for(let j=0;j<11;j++){
  const t=2.4*j
  piece(ball,...at(31.62+.6*sin(t),-1.68+j*.087,3.39+.32*cos(t)),.52,.59,.56,[0x647632,0x384f22,0x546423][j%3],t)
 }
 stop(31.62,3.3,1.92,.88,'Jardinera')
 // Farola de cuatro brazos y dos hileras de macetones.
 const s0=16.33,d0=17.39
 const ground=(s,d)=>height(...plazaPoint(s,d))-top+.064
 const y=ground(s0,d0)
 stop(s0,d0,.72,.72,'Farola')
 f(s0,y+.51,d0,.73,1.07,.73,ochre)
 f(s0,y+1.03,d0,.88,.12,.88,sand)
 for(const [h,w,l] of [[1.27,.53,.42],[1.86,.34,.92],[3.67,.16,3.36],[5.4,.28,.46]])shaft(s0,y+h,d0,w,l,iron)
 for(let j=0;j<4;j++){
  const t=PI*j/2+.24,u=s0+1.06*cos(t),v=d0+1.06*sin(t)
  const arm=frame(...plazaPoint(s0,d0),a-t,top+y)
  arm(.53,5.17,0,1.13,.087,.09,iron,-.23)
  for(let k=0;k<12;k++){
   const angle=PI*k/6
   arm(.45+.28*cos(angle),4.97+.28*sin(angle),0,.044,.16,.058,iron,angle)
  }
  arm(.87,5.19,0,.49,.075,.08,iron,.62)
  shaft(u,y+5.52,v,.071,.51,iron)
  shaft(u,y+5.96,v,.35,.55,lit(0xffefd7,'lantern'))
  for(let i=0;i<4;i++)shaft(u+.175*cos(i*PI/2),y+5.96,v+.175*sin(i*PI/2),.024,.56,iron)
  for(let h of [5.66,6.25])shaft(u,y+h,v,.44,.066,iron)
  piece(cone,...at(u,y+6.37,v),.5,.23,.5,iron)
  bead(u,y+6.52,v,.061,iron)
 }
 for(const [s,d] of [[6.9,18.1],[10,18.1],[13.1,18.1],[19.5,17.92],[22.5,17.92],[25.4,17.92],[4.5,11.3],[7.5,10.4],[15.4,10.2],[19.6,9.8]]){
  const h=ground(s,d),tree=d>=16||s<8
  stop(s,d,.85,.85,'Macetón')
  for(let j=0;j<5;j++)shaft(s,h+.039+j*.066,d,.49+.147*j,.078,0x493a33)
  shaft(s,h+.341,d,.98,.04,0x83624a)
  if(tree){
   shaft(s,h+.95,d,.081,1.33,0x725336)
   for(let i of [-1,1])bar(s,h+1.05,s+i*.32,h+1.69,d,.049,0x74533a)
  }
  for(let j=0;j<28;j++){
   const t=j*2.4+s,r=.25+.18*sin(j*4)
   bead(s+r*cos(t),h+.42,d+r*sin(t),.082,j%3===0?0xc84350:0x6f812f)
   if(tree){
    const l=.34+.091*sin(9*j)
    piece(ball,...at(s+l*cos(t),h+1.73+.28*sin(j*5),d+l*sin(t)),.131,.163,.137,[0x485324,0x737738,0x81983d,0x506925][j%4],t)
    bead(s+.49*cos(t),h+1.77+.295*sin(j*5),d+.49*sin(t),.063,j%3?0x869541:0x486026)
   }
  }
 }
 for(const s of [5.3,7.4,15.2,17.4,19.65,21.8,24,26.2]){
  const d=s<18?8.7:8.7-(s-18)*.37,h=ground(s,d)
  bead(s,h+.21,d,.251,lime);stop(s,d,.39,.39,'Bolardo')
 }
 // Brotes en el pie del muro exterior, sin invadir el paso por Cilla.
 for(let i=0;i<12;i++){
  const s=32.92+.19*cos(2*i),d=2.35+sin(i*2.39)*.58
  bead(s,ground(s,d)+.47+(i%4)*.21,d,.54,i%2?0x566723:0x4c5726)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.computeVertexNormals();g.computeBoundingSphere()
 const walls=new T.Mesh(g,new T.MeshLambertMaterial({map:rubble,color:0xfff5e5,side:T.DoubleSide}))
 walls.boundingSphere=g.boundingSphere;walls.castShadow=walls.receiveShadow=true
 walls.name='Sillería de la Mayor';scene.add(walls)
 const slabs=paintTex(512,c=>{
  c.fillStyle='#e2d9cf';c.fillRect(0,0,512,512)
  for(let j=0;j<12;j++)for(let i=-1;i<6;i++){
   const x=(i+(j%2)*.5)*512/6,y=j*512/12
   c.fillStyle=['#a19a91','#a79f96','#a69e96','#9f988f','#a59d93'][(i*7+j*j+10)%5]
   c.fillRect(x+1.35,y+1.25,82.6,40.2)
  }
 },1)
 const square=tiledSurface(ctx,[ring],slabs,.061,(_,x,z)=>[((x-X)*C-(z-Z)*S)/4.3,((x-X)*S+(z-Z)*C)/4.3])
 square.name='Plaza de la Iglesia Mayor'
 return [square,walls]
}
