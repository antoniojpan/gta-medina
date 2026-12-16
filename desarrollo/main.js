import * as T from 'three'
import {houses,roads,bounds,paving as streets,plazas,parks,monuments,walls,trees} from './barrio.json'
const $=s=>document.getElementById(s),{sin,cos,hypot,PI,abs,round,floor,max,min,atan2}=Math,clamp=(n,a,b)=>min(b,max(a,n)), V=T.Vector3
let seed=7307; const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),pick=a=>a[floor(rand()*a.length)]
const scene=new T.Scene(),cam=new T.PerspectiveCamera(63,1,.09,1150)
const canvas=$('view'),gl=canvas.getContext('webgl2',{antialias:true,alpha:false})
if(!gl){$('loading').innerHTML='Este juego necesita WebGL 2.<br>Prueba a abrirlo con Chrome o Firefox y aceleración gráfica.';throw Error('WebGL2')}
const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false
scene.background=new T.Color(0xffebce);scene.fog=new T.FogExp2(0xfde5cb,.0054)
let sun=new T.DirectionalLight(0xffe6ba,2.1)
sun.castShadow=true;sun.shadow.mapSize.set(1536,1536)
Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,near:1,far:240});sun.shadow.normalBias=.035;sun.shadow.bias=-.0002
scene.add(sun,sun.target,new T.HemisphereLight(0xfffaff,0xffdac2,1.54))
const sky=new T.Mesh(new T.SphereGeometry(860,40,22),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 dir;
void main(){vec3 n=normalize(dir);float l=max(dot(n,normalize(vec3(0.7,.45,.6))),0.);vec3 c=mix(vec3(1.,.865,.67),vec3(.23,.66,.92),pow(clamp(n.y*1.65,0.,1.),.52));c+=vec3(.31,.18,.04)*pow(l,8.)+.7*pow(l,850.);gl_FragColor=vec4(c,1.);}`}))
scene.add(sky)
// Approximate relief. Keep the Alameda level, with two rises to the east.
const height=(x,z)=>clamp((x-26)*.181,0,45)+clamp((-z-43)*.068,0,9)-clamp((-x-26)*.073,0,6)
const [west,north,east,south]=bounds
const W=(east-west)*2+3,H=(south-north)*2+3
const idx=(x,z)=>round((x-west)*2)+1+W*(round((z-north)*2)+1)
const eastOf=k=>west+(k%W-1)/2,southOf=k=>north+(floor(k/W)-1)/2
const inside=(x,z)=>x>=west&&x<=east&&z>=north&&z<=south
// Half-metre cells. Fill the same even-odd polygon used by both maps.
const grid=new Uint8Array(W*H).fill(1),solidGrid=new Uint8Array(W*H)
for(let z=north;z<=south;z+=.5){
 let cuts=[]
 for(let p of streets)for(let i=0;i<p.length;i++){
  let [x,a]=p[i],[u,b]=p[(i+1)%p.length]
  if((a>z)!=(b>z))cuts.push(x+(z-a)*(u-x)/(b-a))
 }
 cuts.sort((a,b)=>a-b)
 for(let i=0;i<cuts.length;i+=2)
  grid.fill(0,idx(Math.ceil(cuts[i]*2)/2,z),idx(Math.ceil(cuts[i+1]*2)/2,z))
}
function poly(p,pad=.47,holes=[]){
 const rings=[p,...holes]
 let xs=p.map(a=>a[0]),zs=p.map(a=>a[1])
 for(let x=max(west,floor(min(...xs))-1);x<=min(east,max(...xs)+1);x+=.5)for(let z=max(north,floor(min(...zs))-1);z<=min(south,max(...zs)+1);z+=.5){
 let inP=false,edge=false
 for(let ring of rings)ring.forEach(([a,b],i)=>{let [c,d]=ring[(i+1)%ring.length],u=c-a,v=d-b,t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v||1),0,1)
 if((b>z)!=(d>z)&&x<a+u*(z-b)/v)inP=!inP
 if((a+t*u-x)**2+(b+t*v-z)**2<pad*pad)edge=true})
 if(inP||edge)solidGrid[idx(x,z)]=grid[idx(x,z)]=1}}
function block(x,z,w,d,a=0){poly([[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+i*w/2*cos(a)+j*d/2*sin(a),z-i*w/2*sin(a)+j*d/2*cos(a)]))}
const free=(x,z)=>inside(x,z)&&!grid[idx(x,z)]
const mat=new T.MeshLambertMaterial({side:T.DoubleSide}),unit=new T.BoxGeometry(),ball=new T.DodecahedronGeometry(1,0),tube=new T.CylinderGeometry(.5,.5,1,10),cone=new T.CylinderGeometry(.05,.5,1,10),meshData=new Map(),tmp=new T.Object3D()
function piece(g,x,y,z,w,h,d,c,a=0,tilt=0,roll=0){
 tmp.position.set(x,y,z);tmp.rotation.set(tilt,a,roll,'YXZ');tmp.scale.set(w,h,d);tmp.updateMatrix()
 let key=[floor(x/36),floor(z/36),g.id].join('/');if(!meshData.has(key))meshData.set(key,{g,arr:[]})
 meshData.get(key).arr.push([tmp.matrix.clone(),new T.Color(c)])}
const box=(...a)=>piece(unit,...a),orb=(x,y,z,w,h,d,c)=>piece(ball,x,y,z,w,h,d,c,rand()*6),cyl=(x,y,z,w,h,c)=>piece(tube,x,y,z,w,h,w,c)
function frame(x,z,a,y=height(x,z)){return(u,v,f,w,h,d,c,roll=0)=>box(x+cos(a)*u+sin(a)*f,y+v,z-sin(a)*u+cos(a)*f,w,h,d,c,a,0,roll)}
const cream=0xfff5dc,iron=0x253c42,clay=0xc56943,stone=0xc4996f,ink=0x273c48,green=0x276453,ochre=0xe6a13d
function paintTex(size,draw,repeat){let e=document.createElement('canvas');e.width=e.height=size;let ctx=e.getContext('2d');draw(ctx);let t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(repeat,repeat);t.anisotropy=4;return t}
function paving(plaza){
 return paintTex(512,c=>{c.fillStyle=plaza?'#a38b73':'#908270';c.fillRect(0,0,512,512)
 let w=plaza?64:32,h=plaza?64:16
 for(let j=0;j<512/h;j++)for(let i=-1;i<512/w;i++){
 let x=i*w+(j%2&&!plaza?16:0),y=j*h,light=plaza?((i+j)%2?81:74):65
 c.fillStyle='hsl('+(30+rand()*9)+' 23% '+(light+rand()*7)+'%)';c.fillRect(x+1,y+1,w-1.6,h-1.6)
 c.fillStyle='#fffae14d';c.fillRect(x+1,y+1,w-2,1)}
 if(plaza){c.strokeStyle='#657876';c.lineWidth=7;c.strokeRect(4,4,504,504);c.lineWidth=2;c.strokeRect(13,13,486,486)}
 for(let i=0;i<15000;i++){c.fillStyle=rand()<.5?'#ffebc927':'#53371912';c.fillRect(rand()*512,rand()*512,2,2)}
 },1)}
const pathTex=paving(false),plazaTex=paving(true)
function terrain(w,d,x,z,step,tex,color,lift=0,alphaMap=null){
 let g=new T.PlaneGeometry(w,d,Math.ceil(w/step),Math.ceil(d/step));g.rotateX(-PI/2);g.translate(x,0,z)
 let p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setY(i,height(p.getX(i),p.getZ(i))+lift)
 g.computeVertexNormals();if(tex)tex.repeat.set(w/5,d/5)
 let m=new T.Mesh(g,new T.MeshLambertMaterial({map:tex,color,alphaMap,alphaTest:alphaMap ? .5 : 0}));m.receiveShadow=true;scene.add(m)}
// Draw the actual pedestrian surface on the hillside, including the plaza outlines.
function trace(c,p){
 c.moveTo(...p[0]);for(let j=1;j<p.length;j++)c.lineTo(...p[j]);c.closePath()
}
function pavementMask(rings){
 return paintTex(2048,c=>{
 c.fillStyle='black';c.fillRect(0,0,2048,2048)
 c.scale(4,4);c.translate(136,319)
 c.fillStyle='white';c.beginPath();for(let p of rings)trace(c,p);c.fill('evenodd')
 },1)
}
terrain(970,930,100,-80,8,null,0x98a161,-.35)
terrain(512,512,120,-63,2,null,0x97a563,-.08)
terrain(512,512,120,-63,2,pathTex,0xfff8ef,0,pavementMask(streets))
terrain(512,512,120,-63,2,plazaTex,0xfffbee,.034,pavementMask(plazas.map(t=>t[1])))
for(let i=0;i<56;i++){let a=i*2.4,r=380+rand()*240;orb(110+r*cos(a),-48,-80+r*sin(a),120+rand()*100,65+rand()*85,140,pick([0x648671,0x79916a,0x6d8d85]))}
let verts=[],colors=[]
function tri(a,b,c,k){verts.push(...a,...b,...c);let col=new T.Color(k);for(let i=0;i<3;i++)colors.push(col.r,col.g,col.b)}
function flush(){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();let m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}));m.castShadow=m.receiveShadow=true;scene.add(m);verts=[];colors=[]}
function sign(x,y,z,a,title,w,h){
 let tex=paintTex(512,c=>{c.scale(1,w/h);let d=512*h/w;c.fillStyle='#163e54';c.fillRect(0,0,512,d);c.strokeStyle='#f9ddad';c.lineWidth=4;c.strokeRect(7,7,498,d-14);c.fillStyle='#fff4db';c.font='bold '+Math.floor(d*.52)+'px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText(title,256,d*.52,470)},1)
 let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));m.position.set(x,y,z);m.rotation.y=a;scene.add(m)}
// Each cadastral part has its own floor count. Keep courtyards open in
// the roof mesh, inside walls, camera collision mask and map.
const styles=new Map()
for(let [p,fac,floors,holes,id] of houses){
 poly(p,.47,holes)
 let rings=[p,...holes],points=rings.flat(),foot=points.map(([x,z])=>height(x,z))
 let base=max(...foot),top=base+floors*3.25+.35
 if(!styles.has(id))styles.set(id,{
  wall:pick([0xfff8e9,0xfffdf4,0xfff4dd,0xf6f1e4,0xfffaf0,0xf7dfb0,0xfff5e8]),
  trim:pick([0xcc9356,0xe8c89d,0xf4eee2,0xd3c2a8,0xbca68e]),
  door:pick([green,0x6a4330,0x416174,0x6b3930]),roof:pick([clay,0xb45132,0xda8055,0xd8b898])})
 let {wall,trim,door,roof}=styles.get(id)
 let [outer,...inner]=rings.map(r=>r.map(([x,z])=>new T.Vector2(x,z)))
 for(let face of T.ShapeUtils.triangulateShape(outer,inner))
  tri(...face.map(n=>[points[n][0],top,points[n][1]]),roof)
 for(let ring of rings)ring.forEach(([x,z],i)=>{
 let [X,Z]=ring[(i+1)%ring.length],b=min(...foot)-.7
 tri([x,b,z],[x,top,z],[X,b,Z],wall);tri([X,b,Z],[x,top,z],[X,top,Z],wall)
 if(ring!==p||!fac.includes(i))return
 let a=PI+atan2(z-Z,X-x),w=hypot(x-X,z-Z),f=frame((x+X)/2,(z+Z)/2,a,0)
 f(0,top-.12,.07,w+.12,.23,.33,trim);f(0,top+.07,.05,w+.2,.17,.4,roof)
 let n=max(1,floor(w/2.95)),entry=floor(rand()*n)
 for(let j=0;j<n;j++){
 let q=w*((j+.5)/n-.5),y=height((x+X)/2+cos(a)*q,(z+Z)/2-sin(a)*q)
 f(q,y+.03,.02,w/n,1.03,.095,trim)
 for(let l=0;l<floors;l++){
 let isDoor=j===entry&&!l,bal=l&&rand()<.55,v=l?top-(floors-l)*3.25+1.25:y+(isDoor?1.09:1.67),h=isDoor?2.45:bal?2.07:1.37,d=isDoor?1.24:1.04
 f(q,v,.06,d+.28,h+.24,.14,trim);f(q,v,.146,d,h,.075,isDoor?door:ink)
 f(q,v,.202,.045,h,.055,isDoor?iron:cream)
 if(isDoor){f(q+.29,v,.22,.11,.11,.07,ochre);f(q,v+.87,.21,d,.065,.05,iron)}
 else{f(q,v+.24,.205,d,.045,.035,cream);f(q,v-h/2,.22,d+.32,.105,.36,cream)
 if(bal){f(q,v-1,.37,1.65,.14,.83,trim);f(q,v-.18,.78,1.58,.075,.07,iron);for(let k=-3;k<=3;k++)f(q+k*.245,v-.59,.78,.038,.82,.04,iron)
 if(rand()<.43){f(q,v-.62,.64,.84,.29,.27,clay);f(q,v-.42,.64,.92,.17,.29,pick([0xc03251,0xef5350,green]))}}
 else if(!l)for(let k=-2;k<=2;k++)f(q+k*.2,v,.24,.035,h,.048,iron)
 }
 }
 }
 })
}
flush()
function arch(f,u,v,r,h,d,color,open=false){
 for(let i of [-1,1]){f(u+i*(r+.18),v+h/2,d,.36,h,.48,color);f(u+i*(r+.18),v+h,d,.56,.24,.63,cream)}
 if(!open)f(u,v+h/2,d-.23,r*2,h,.21,0x443336)
 for(let i=0;i<18;i++){let a=PI*(i+.5)/18
 f(u+(r+.16)*cos(a),v+h+(r+.16)*sin(a),d,.35,(r+.35)*.177,.49,i%3===0?cream:color,a)
 if(!open)f(u+r*cos(a)*.5,v+h+r*sin(a)*.5,d-.23,r*abs(cos(a))+.09,r*sin(a),.18,0x443336)}
}
// Town hall
{
 // The westernmost arch is the passage from Plaza de España to Plaza de la Libertad.
 let a=PI+.314,x=21.56,z=59.51,front=frame(x,z,a,0)
 let f=(u,v,d,w,h,l,c,r)=>front(.8*u,v,.82*d,.8*w,h,.82*l,c,r)
 let pier=(u,w)=>{f(u,2,0,w,5.6,18,0xf5dfb9);block(x+.8*u*cos(a),z-.8*u*sin(a),.8*w,14.76,a)}
 pier(-3,25);pier(14.8,1.4)
 f(0,9.78,0,31,10.05,18,0xf5dfb9)
 for(let v of [.17,5.54,10.36,14.68]){f(0,v,9.12,31.7,.32,.94,0xaf794e);f(0,v+.23,9.12,31.95,.15,1.04,cream)}
 for(let i=-2;i<=2;i++){let u=i*5.89
 arch(f,u,0,i===0?2.54:2.27,2.52,9.36,stone,i===2)
 f(u,7.96,9.09,2.6,3.8,.22,stone);f(u,7.88,9.23,2.04,3.29,.17,green)
 f(u,7.88,9.35,.085,3.29,.14,cream);f(u,9.87,9.36,3.08,.24,.56,cream)
 if(i){f(u,12.65,9.15,2.1,2.45,.42,stone);f(u,12.65,9.4,1.6,2,.17,ink);f(u,12.65,9.54,.12,2,.12,cream)}
 f(u,5.84,9.72,5.9,.26,1.64,cream);f(u,6.91,10.48,5.92,.1,.11,iron)
 for(let k=-8;k<=8;k++)f(u+k*.34,6.4,10.48,.055,.96,.06,iron)
 }
 for(let i=-2.5;i<3;i++){f(i*5.89,8,9.31,.64,4.23,.62,cream);f(i*5.89,15.45,9,.65,1.3,.73,stone)}
 for(let i=-1;i<=1;i++){f(i*3,9.1,10.51,.075,4.8,.08,iron);for(let j=-1;j<=1;j++)f(i*3+.97,10.56+j*.42,10.52,1.92,.425,.046,[j?green:cream,j?0xbd3038:0xffbc28,j?0x3074a4:cream][i+1])}
 for(let i=0;i<32;i++){let b=i*PI/16;f(cos(b)*1.25,12.71+sin(b)*1.25,9.42,.24,.3,.28,iron,b);f(cos(b)*.6,12.71+sin(b)*.6,9.31,1.2,.26,.24,cream,b)}
 f(.32,12.83,9.59,.77,.081,.08,iron,.38);f(-.19,13.07,9.6,.083,.9,.09,iron,.52)
 sign(x+9.1*sin(a),5.46,z+9.1*cos(a),a,'MEDINA SIDONIA',5.9,.8)
}
// Stone gate with a real passage
{
 let x=130.25,z=-81.9,a=-1.145,f=frame(x,z,a)
 for(let i of [-1,1]){
  f(2.94*i,2.52,0,1.94,7.65,2.16,0xba8d62)
  block(x+2.94*i*cos(a),z-2.94*i*sin(a),1.94,2.16,a)
  for(let j=0;j<8;j++)f(i*2.7,j*.74+.28,0,1.3,.68,2.36,j%3?stone:0xc9a67c)}
 for(let j=-15;j<=15;j++){let u=j*.13,y=2.54+Math.sqrt(max(0,2**2-u*u));f(u,(6.4+y)/2,0,.135,6.4-y,2.15,stone)}
 for(let i of [-1,1])arch(f,0,-.7,1.96,3.24,1.15*i,0xd7b68a,true)
 f(0,6.56,0,8.2,.35,2.6,0xb8784a);f(0,7.2,0,2.2,1.1,1,cream);f(0,7.87,0,2.6,.28,1.4,clay)
 f(0,5.64,1.2,1.32,1.54,.16,cream);f(0,5.64,1.3,.89,1.13,.14,0x356893)
}
// Stone treads follow only the segments tagged as stairs.
for(let {kind,p,width} of roads)if(kind==='steps')for(let j=1;j<p.length;j++){
 let [x,z]=p[j-1],dx=p[j][0]-x,dz=p[j][1]-z,n=Math.ceil(hypot(dx,dz)/.54)
 for(let k=0;k<n;k++){
  let u=x+dx*(k+.5)/n,v=z+dz*(k+.5)/n
  box(u,height(u,v)-.04,v,width*.91,.205,.48,stone,atan2(dx,dz))
 }
}
// Church of Santa Maria, campanile and rose window
{
 let x=196,z=-155,a=-.755,y=height(x,z),base=frame(x,z,a,y)
 let f=(u,v,t,w,h,d,c,r)=>base(u,v,t*1.35,w,h,d*1.35,c,r)
 function solid(u,v,w,d,h,c){f(u,h/2-3,v,w,h+6,d,c);block(x+u*cos(a)+1.35*v*sin(a),z-u*sin(a)+1.35*v*cos(a),w,1.35*d,a)}
 solid(0,0,23,42,12,0xd5b182);solid(0,0,11,42.4,16,0xe2be8b)
 for(let i of [-1,1]){f(3*i,16.9,0,6.8,.46,43,clay,-i*.34);f(8.7*i,12.75,0,6.74,.39,43,clay,-i*.26)
 for(let k=-19;k<=19;k+=6)f(11.6*i,5.1,k,2,15,1.45,stone)}
 arch(f,0,-1,2.35,5.8,21.64,0xa47749)
 for(let i=0;i<24;i++){let b=PI*i/12;f(2.07*cos(b),11.5+2.07*sin(b),21.57,.48,.56,.55,stone,b);f(cos(b),11.5+sin(b),21.4,2,.56,.3,ink,b);f(cos(b),11.5+sin(b),21.77,2,.079,.13,cream,b)}
 solid(-14,-6,7.2,5.4,25,0xcba278)
 for(let v of [13,19,25])f(-14,v,-6,8,.6,6,cream)
 for(let i of [-1,1]){arch(f,-14,20,1.41,2,-6+2.82*i,cream);f(-14+i*3.69,21.87,-6,.32,3.7,2.7,ink)}
 f(-14,26.8,-6,5.8,3.36,4.3,stone)
 piece(cone,x-14*cos(a)-8.1*sin(a),y+31,z+14*sin(a)-8.1*cos(a),7,6,7,0x367373)
 f(-14,34,-6,.19,2.85,.19,iron);f(-14,34.41,-6,1.55,.18,.19,iron)
}
// City wall at Belén and the two mapped lines of the castle ruins.
for(let [index,p] of walls.entries())for(let j=1;j<p.length;j++){
 let [x,z]=p[j-1],u=p[j][0]-x,v=p[j][1]-z,L=hypot(u,v),n=Math.ceil(L/4),a=atan2(-v,u)
 for(let k=0;k<n;k++){
  let X=x+u*(k+.5)/n,Z=z+v*(k+.5)/n,y=height(X,Z),h=index?1.3+rand()*2.9:6.1
  box(X,y+h/2-.6,Z,L/n+.12,h+1.2,1.35,index&&k%2?0xb68b67:stone,a)
  block(X,Z,L/n,1.35,a)
 }
 if(index===1&&j%3===0){box(x,height(x,z)+2,z,4.6,7,4.6,0xb68b67);block(x,z,4.6,4.6)}
}
function tree(x,z,s=1){
 let y=height(x,z);block(x,z,.8,.8)
 cyl(x,y+.13,z,2.15*s,.32,0xad8060);cyl(x,y+1.86*s,z,.34*s,3.8*s,0x745039)
 for(let k=0;k<8;k++){let a=k*2.39,r=k<6?1.24:.41
 orb(x+r*cos(a)*s,y+(k<6?3.81:5)*s,z+r*sin(a)*s,1.65*s,1.53*s,1.61*s,pick([0x4a793b,0x649238,0x366b42,0x71933d]))}
 for(let i=0;i<17;i++){let a=i*2.39;orb(x+cos(a)*2.46*s,y+(3.23+rand()*1.23)*s,z+sin(a)*2.46*s,.14,.15,.14,0xff8824)}
}
function lamp(x,z){let y=height(x,z);cyl(x,y+1.93,z,.136,3.9,iron);cyl(x,y+.47,z,.3,.95,iron);cyl(x,y+3.84,z,.58,.13,iron);box(x,y+4.26,z,.47,.8,.47,0xffe6a3);piece(cone,x,y+4.86,z,.96,.56,.96,iron);orb(x,y+5.17,z,.105,.17,.1,iron)}
// The two rows of trees converge at the southern end of the Alameda.
for(let [side,p] of trees.entries()){
 let i=side?1:-1
 for(let j=1;j<p.length;j++){
  let [x,z]=p[j-1],dx=p[j][0]-x,dz=p[j][1]-z,n=round(hypot(dx,dz)/8)
  for(let k=0;k<n;k++){
   let t=(k+.32)/n,u=x+t*dx,v=z+t*dz
   tree(u,v,.82+rand()*.16)
   if(k%2===0)lamp(u-1.42*i,v+1.3)
   else{
    let a=atan2(dx,dz)-i*PI/2,b=frame(u-1.75*i,v,a);block(u-1.75*i,v,2.6,.65,a)
    for(let k=-1;k<=1;k++)b(0,.57,.23*k,2.65,.105,.207,0x954d2c)
    for(let k=0;k<3;k++)b(0,.75+k*.18,-.34,2.65,.14,.08,0x954d2c)
    for(let k of [-1,1])b(k*.97,.57,-.15,.095,1.07,.4,iron)
   }
  }
 }
}
for(let [x,z] of [[144,-99],[149,-110],[164,-116],[168,-108],[27,83],[212,-99],[225,-115],[214,-51],[222,-18],[223,16],[205,24],[212,49],[267,-102],[283,-70],[299,-33],[183,-213],[196,-229]])if(!free(x,z)&&!solidGrid[idx(x,z)])tree(x,z)
for(let {p,width} of roads)if(width>=4.5)for(let j=1;j<p.length;j++){
 let [x,z]=p[j-1],u=p[j][0]-x,v=p[j][1]-z,L=hypot(u,v)
 if(L<14||hypot(x,z)<48)continue
 let a=x+u/2+v/L*(width/2-.55),b=z+v/2-u/L*(width/2-.55)
 if(free(a,b))lamp(a,b)
}
const chunks=[]
for(let {g,arr} of meshData.values()){
 let m=new T.InstancedMesh(g,mat,arr.length);arr.forEach(([matrix,col],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,col)})
 m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();scene.add(m);chunks.push(m)}
meshData.clear()
function model(parent,g,x,y,z,w,h,d,c){
 let m=new T.Mesh(g,new T.MeshLambertMaterial({color:c}));m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m}
function group(parent,x=0,y=0,z=0){let m=new T.Group();m.position.set(x,y,z);parent.add(m);return m}
function person(shirt,skin,player){
 let m=group(scene),body=group(m),limbs=[]
 let B=(...a)=>model(body,unit,...a),O=(...a)=>model(body,ball,...a)
 B(0,1.05,0,.49,.59,.32,shirt);B(0,.78,0,.45,.17,.3,ink)
 B(0,1.39,0,.2,.17,.2,skin);O(0,1.6,.02,.236,.272,.231,skin);O(0,1.72,-.028,.25,.19,.25,0x462e29)
 B(0,1.57,-.169,.345,.19,.121,0x462e29)
 for(let s of [-1,1]){
 let arm=group(body,.315*s,1.28,0),leg=group(body,.132*s,.78,0)
 model(arm,unit,0,-.08,0,.162,.26,.23,shirt);model(arm,unit,0,-.351,.014,.134,.32,.156,skin);model(arm,ball,0,-.54,.04,.078,.115,.092,skin)
 model(leg,unit,0,-.312,0,.206,.647,.24,0x324965);model(leg,unit,0,-.663,.05,.22,.155,.365,cream);model(leg,unit,0,-.744,.05,.232,.064,.38,ink)
 B(s*.094,1.61,.224,.036,.048,.036,ink);limbs.push([arm,leg,s])
 }
 if(player){O(0,1.81,-.011,.287,.143,.278,0xaf3828);B(0,1.77,.237,.4,.042,.28,0xbe422a)
 for(let s of [-1,1])B(s*.165,1.18,0,.062,.409,.394,0x6a4830)
 B(0,1.08,-.234,.402,.47,.216,0x8c4c28);B(0,1.14,-.27,.376,.377,.22,0xde8b38);B(0,1.23,-.387,.39,.148,.055,0xf1ad52);B(0,1.16,-.42,.082,.135,.05,0x77412a)
 }
 let shadow=new T.Mesh(new T.CircleGeometry(.44,16),new T.MeshBasicMaterial({transparent:true,opacity:.26,color:0x37291b,depthWrite:false}));shadow.rotation.x=-PI/2;shadow.position.y=.095;m.add(shadow)
 return {m,pose:(p,v)=>{for(let [arm,leg,s] of limbs){arm.rotation.x=sin(p)*.57*s*v;leg.rotation.x=-sin(p)*.67*s*v}body.position.y=.025+abs(sin(p))*.084*v}}
}
const hero=person(0x137677,0xe29d6e,true),people=[];hero.m.rotation.y=.36
for(let [x,z,r,a] of [[-2,-12,9,.31],[4,2,9,.29],[-4,-55,8,.235],[24,-93,9,1.78],[106,-1,6,-.19],[150,-128,4,-.79],[239,-112,7,.18],[51,91,9,1.57]]){
 if(Array.from({length:41},(_,j)=>r*(j/20-1)).every(d=>free(x+sin(a)*d,z+cos(a)*d)))
  people.push({npc:person(pick([0xc3403c,0x39659b,0xeba432,0xe4d6c6]),0xcf8d62,false),x,z,r,a})
}
const goals=[['Ayuntamiento',18,46],['La Alameda',-7,-23],['Arco de Belén',130,-81.5],['Santa María',161,-148],['El castillo',271,78]]
const coins=goals.map(([name,x,z])=>{
 let root=group(scene,x,height(x,z)+1.4,z),m=group(root)
 model(m,tube,0,0,0,1.12,.18,1.12,0xffaf12).rotation.x=PI/2
 for(let s of [-1,1]){model(m,tube,0,0,s*.105,.9,.047,.9,0xf58516).rotation.x=PI/2
 for(let a of [0,PI/4])model(m,unit,0,0,s*.14,.45,.45,.04,0xffef91).rotation.z=a}
 let ring=new T.Mesh(new T.TorusGeometry(1.13,.052,6,36),new T.MeshBasicMaterial({color:0xffc12d}));ring.rotation.x=PI/2;ring.position.y=-1.24;root.add(ring)
 return {root,m,ring}})
let x=2,z=4,yaw=.36,pitch=.154,first=false,auto=false,open=false,step=0,keys={},collected=new Set(),goal=-1,via,route=[],toastEnd=0,audio
const spawn=()=>{x=2;z=4;yaw=.36;pitch=.154;auto=false;keys={}}
// Cost in units of 5 cm. Prefer the interior of a street to skimming walls.
// Dial's algorithm uses cyclic buckets, since all edge weights are integers <= 22.
const steps=[1,-1,W,-W,W+1,W-1,1-W,-1-W]
const edgeCost=new Uint8Array(W*H)
for(let k=0;k<grid.length;k++)if(!grid[k]){
 for(let step of steps){
  if(grid[k+step]){edgeCost[k]=8;break}
  if(grid[k+2*step])edgeCost[k]=2
 }
}
function plan(){
 goal=goals.findIndex((g,i)=>!collected.has(i))
 via=new Int32Array(W*H);via.fill(-1);if(goal<0){auto=false;return}
 const [,gx,gz]=goals[goal],start=idx(gx,gz)
 const costs=new Int32Array(W*H).fill(2147483647),buckets=Array.from({length:23},()=>[])
 costs[start]=0;via[start]=start;buckets[0].push(start)
 let pending=1,d=0
 while(pending){
  while(!buckets[d%23].length)d++
  let a=buckets[d%23].pop();pending--
  if(costs[a]!==d)continue
  for(let step of steps){
   let p=a+step,diagonal=abs(step)>1&&abs(step)!==W
   if(grid[p]||costs[p]<=d)continue
   if(diagonal&&(grid[a+Math.sign(step)*W]||grid[p-Math.sign(step)*W]))continue
   let cost=d+(diagonal?14:10)+edgeCost[p]
   if(cost>=costs[p])continue
   costs[p]=cost;via[p]=a;buckets[cost%23].push(p);pending++
  }
 }
}
function updatePath(){
 route=[];if(goal<0)return
 let k=idx(x,z)
 for(let t=0;t<3000&&k>=0;t++){route.push([eastOf(k),southOf(k)]);if(via[k]===k)break;k=via[k]}
}
plan()
// Seal tiny isolated cells between facades left by rasterisation.
for(let k=0;k<grid.length;k++)if(via[k]<0)grid[k]=1
function msg(s,d=3100){$('toast').textContent=s;$('toast').classList.add('show');toastEnd=performance.now()+d}
function ding(){
 try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume()
 for(let [i,h] of (goal<0?[523,659,784,1046,1318]:[659,988]).entries()){
 let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.111;o.frequency.value=h;g.gain.setValueAtTime(.065,t);g.gain.exponentialRampToValueAtTime(.001,t+.45);o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+.5)}}catch{}
}
function collect(){
 goals.forEach(([s,a,b],i)=>{if(collected.has(i)||hypot(a-x,b-z)>2.05)return
 collected.add(i);coins[i].root.visible=false;plan();ding();msg(goal<0?'¡Ruta completa! Ya tienes los cinco sellos.':s+'  ·  Sello conseguido',goal<0?6400:2600)})
}
function follow(){
 if(goal<0){collected.clear();coins.forEach(c=>c.root.visible=true);spawn();plan();msg('Comienza una nueva ruta');return}
 auto=!auto;keys={};if(auto){pitch=.197;msg('Paseo automático. Usa las flechas para tomar el control.')}
}
function mapToggle(){open=!open;$('overlay').hidden=!open;keys={};if(open)drawMap(true)}
function cameraToggle(){first=!first;pitch=first?.04:.154;$('camera').innerText=first?'3ª persona':'1ª persona'}
$('walk').onclick=follow;$('camera').onclick=cameraToggle;$('atlas').onclick=$('close').onclick=mapToggle
$('home').onclick=()=>{spawn();mapToggle();msg('De vuelta en la Alameda')}
$('again').onclick=()=>{collected.clear();spawn();plan();coins.forEach(c=>c.root.visible=true);mapToggle()}
window.onkeydown=e=>{
 let k=e.code;if(k.startsWith('Arrow')||k==='Space')e.preventDefault()
 if(e.repeat)return;if(k==='KeyM'||k==='Escape'){mapToggle();return}if(open)return
 if(k==='KeyG')follow();if(k==='KeyC')cameraToggle();if(k==='KeyR')spawn()
 if(/^Arrow|^Key[WASD]/.test(k))auto=false;keys[k]=true
}
window.onkeyup=e=>keys[e.code]=false;window.onblur=()=>{keys={};drag=null}
let drag=null
canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(!drag)return;auto=false;yaw-=(e.clientX-drag[0])*.005;pitch=clamp(pitch+(e.clientY-drag[1])*.004,-.55,.87);drag=[e.clientX,e.clientY]}
canvas.onpointercancel=canvas.onpointerup=()=>drag=null
for(let button of document.querySelectorAll('[data-k]')){
 button.onpointerdown=e=>{e.preventDefault();button.setPointerCapture(e.pointerId);auto=false;keys[button.dataset.k]=true}
 button.onpointercancel=button.onlostpointercapture=button.onpointerup=()=>keys[button.dataset.k]=false}
function move(dt){
 const key=k=>keys[k]?1:0
 yaw+=dt*2.15*(key('ArrowLeft')-key('ArrowRight'))
 let f=key('KeyW')+key('ArrowUp')-key('KeyS')-key('ArrowDown'),r=key('KeyD')-key('KeyA')
 let u=sin(yaw)*f-cos(yaw)*r,v=cos(yaw)*f+sin(yaw)*r
 if(auto&&goal>=0){
 let k=idx(x,z),p=via[k]
 if(p<0){spawn();msg('Reanudamos desde la Alameda');auto=true;return}
 let a=eastOf(p),b=southOf(p)
 u=a-x;v=b-z
 let look=p;for(let i=0;i<10;i++)look=via[look]
 let incline=height(x+8*sin(yaw),z+8*cos(yaw))-height(x,z);pitch+=((first?.04:.154)-incline*.118-(goal===3?.16:0)-pitch)*min(1,dt*4)
 let dif=atan2(eastOf(look)-x,southOf(look)-z)-yaw
 yaw+=atan2(sin(dif),cos(dif))*min(1,dt*6)
 }
 let l=hypot(u,v),speed=auto?5.8:key('ShiftLeft')||key('ShiftRight')?8:4.25
 if(l>.001){let d=min(dt*speed,auto?l:1)/l,dx=u*d,dz=v*d
 let n=Math.ceil(max(abs(dx),abs(dz))/.24)
 for(let j=0;j<n;j++){if(free(x+dx/n,z))x+=dx/n;if(free(x,z+dz/n))z+=dz/n}
 step+=speed*dt*2.14}
 let dir=atan2(u,v)-hero.m.rotation.y
 if(l>.001)hero.m.rotation.y+=atan2(sin(dir),cos(dir))*min(1,dt*13)
 hero.pose(step,l>.001?1:0);collect()
}
const mini=$('mini'),large=$('large')
function streetName(x,z){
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
 for(let r of roads)for(let j=1;j<r.p.length;j++){
  let [a,b]=r.p[j-1],u=r.p[j][0]-a,v=r.p[j][1]-b,t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v||1),0,1)
  let d=hypot(a+t*u-x,b+t*v-z)
  if(d<closest&&d<=(r.id===391412814?9:r.width/2+1.35)){closest=d;name=r.name||({
   289203475:'Pasadizo del Ayuntamiento',186301292:'Plaza de España',
   1320132830:'Camino del castillo',1047701564:'Acceso al castillo'
  })[r.id]||(r.kind==='steps'?'Escaleras':'')}
 }
 return name||((x>-35&&x<30&&z<57&&z>-36)?'Plaza de España':'Medina Sidonia')
}
const labels=[
 ['San Juan',-15,-105,80],['Atahona',61,-99,-5],['Victoria',68,-145,37],
 ['Arrieros',104,6,-79],['Basurto',37,-25,-13],['Ganado',65,14,76],
 ['Varos',-52,-73,65],['Hércules',-47,-124,-8],['Sidón',52,-63,73],
 ['Tartesos',158,53,80],['Tintoreros',94,-188,61],['San José',138,-222,39],
 ['Manso',52,91,0],['Bohórquez',70,-234,-4],['Cuna',132,-182,54],
 ['Misericordia',196,-229,-48],['Ducado de Medina-Sidonia',238,-143,-87],
 ['Paseo de las Civilizaciones',186,10,-78],['Maripérez',-11,84,0],
 ['Álvaro Garrido',-65,4,52],['La Loba',-83,-135,58],['Altamirano',55,-184,51],
 ['Herrete',-67,-217,26],['Dr. Thebussem',-8,-221,53],['Comedias',141,-20,78],
 ['Plateros',164,-239,-49],['P. Iglesias',28,114,77],['Romanos',120,110,-29]
]
function drawMap(full){
 let map=full?large:mini,c=map.getContext('2d'),size=map.width,h=map.height,scale=full?min(size/452,h/414):size/100
 c.fillStyle='#b8c89f';c.fillRect(0,0,size,h)
 c.save();c.translate(size/2,h/2);c.scale(scale,scale);c.translate(full?-120:-x,full?63:-z)
 function line(p){c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b))}
 c.beginPath();for(let p of streets)trace(c,p);c.fillStyle='#fff9e2';c.fill('evenodd')
 // The shade on the map indicates the number of storeys above ground.
 for(let [p,,floors,holes] of houses){
  if(!full&&hypot(p[0][0]-x,p[0][1]-z)>130)continue
  c.beginPath();trace(c,p);for(let hole of holes)trace(c,hole)
  c.fillStyle=floors===1?'#e1c9a8':floors===2?'#d1ac86':floors===3?'#bd8e69':'#ac7254'
  c.fill('evenodd');c.strokeStyle='#b59476';c.lineWidth=.25;c.stroke()
 }
 c.fillStyle='#8c5847';for(let p of monuments.slice(0,3)){line(p);c.fill()}
 c.strokeStyle='#fff9e2';c.lineWidth=3.5
 for(let r of roads)if(r.id===289203475||r.id===334246699){line(r.p);c.stroke()}
 c.strokeStyle='#936948';c.lineWidth=2;for(let p of walls){line(p);c.stroke()}
 c.fillStyle='#7fa267';for(let p of parks){line(p);c.fill()}
 c.strokeStyle='#b48e65';c.lineWidth=1.5;c.setLineDash([.48,.65])
 for(let r of roads)if(r.kind==='steps'){line(r.p);c.stroke()}
 c.setLineDash([])
 for(let p of trees){line(p);c.strokeStyle='#93b47b';c.lineWidth=2.3;c.stroke()}
 updatePath()
 if(route.length){line(route);c.strokeStyle='#07757c';c.lineWidth=full?2.45:1.55;c.stroke()}
 if(full){
  c.font='600 7.6px sans-serif';c.fillStyle='#5e493a';c.strokeStyle='#fff9e2';c.lineWidth=2.1;c.lineJoin='round'
  for(let [title,u,v,angle] of labels){
   c.save();c.translate(u,v);c.rotate(angle*PI/180);c.textAlign='center'
   c.strokeText(title,0,2.4);c.fillText(title,0,2.4);c.restore()
  }
 }
 goals.forEach(([s,a,b],i)=>{
 c.beginPath();c.arc(a,b,full?5:3.3,0,2*PI);c.fillStyle=collected.has(i)?'#168578':i===goal?'#ed811c':'#f6bc32';c.fill();c.strokeStyle='#fff';c.lineWidth=1.1;c.stroke()
 if(full){c.fillStyle='#213944';c.font='bold 8px sans-serif';c.lineWidth=2;c.strokeStyle='#fff8dc';let u=a+[7,7,9,-59,8][i],v=b+[2,12,8,-2,2][i];c.strokeText(s,u,v);c.fillText(s,u,v)}
 })
 c.translate(x,z);c.rotate(-yaw);c.beginPath();let d=full?7:5;c.moveTo(0,d);c.lineTo(-d*.8,-d);c.lineTo(0,-d*.63);c.lineTo(d*.8,-d);c.closePath();c.fillStyle='#103b50';c.lineWidth=1;c.strokeStyle='white';c.fill();c.stroke();c.restore()
}
let lightX=1e3,lightZ=1e3,prev=0,uiTime=-200
let pendingStreet='',streetSince=0
function hud(t){
 // Avoid flashing the name of a cross street for a single frame.
 let next=streetName(x,z)
 if(next!==pendingStreet){pendingStreet=next;streetSince=t}
 if(t-streetSince>=350||!$('street').innerText)$('street').innerText=next
 $('count').innerText=collected.size+' / 5';$('walk').innerText=goal<0?'Jugar otra vez':auto?'Detener paseo':'Paseo automático'
 $('task').innerText=goal<0?'Ruta completada':goals[goal][0]
 $('distance').innerText=goal<0?'Explora libremente':Math.round(route.reduce((n,[x,z],i)=>i?n+hypot(x-route[i-1][0],z-route[i-1][1]):0,0))+' m'
 if(t>toastEnd)$('toast').classList.remove('show')
}
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(min(devicePixelRatio,1.35,Math.sqrt(1760000/(innerWidth*innerHeight))));renderer.setSize(innerWidth,innerHeight,false)}
window.onresize=resize;resize()
function frameLoop(t){
 requestAnimationFrame(frameLoop)
 let dt=min(.08,(t-prev)/1000);prev=t;if(open)return
 move(dt)
 let y=height(x,z),s=sin(yaw),c=cos(yaw),time=t/1000
 hero.m.position.set(x,y+.045,z);hero.m.visible=!first
 let dist=first?0:4.65
 for(let i=.35;i<dist;i+=.17)if(inside(x-s*i,z-c*i)&&solidGrid[idx(x-s*i,z-c*i)]){dist=max(.25,i-.25);break}
 if(dist<1.09)hero.m.visible=false
 let v=dist*cos(pitch)
 cam.position.set(x-s*v,max(height(x-s*v,z-c*v)+.71,y+(first?1.67:1.62)+dist*sin(pitch)),z-c*v)
 cam.lookAt(x+s*8*cos(pitch),y+(first?1.67:1.62)-8*sin(pitch)+(first?0:.62),z+c*8*cos(pitch))
 sky.position.copy(cam.position)
 if(hypot(x-lightX,z-lightZ)>23){lightX=x;lightZ=z;sun.position.set(x+62,y+87,z-46);sun.target.position.set(x,y,z);renderer.shadowMap.needsUpdate=true
 for(let m of chunks){let {center:p,radius:r}=m.boundingSphere;m.visible=hypot(p.x-x,p.z-z)<130+r}}
 coins.forEach(({m,ring},i)=>{m.rotation.y=time*2.1;m.position.y=.2*sin(time*3+i);ring.scale.setScalar(1+sin(time*4)*.11)})
 people.forEach(({npc,x,z,r,a},i)=>{let phase=time*1.14/r+i*2.1,d=sin(phase)*r,u=x+sin(a)*d,v=z+cos(a)*d
 npc.m.position.set(u,height(u,v)+.048,v);npc.m.rotation.y=a+(cos(phase)<0?PI:0);npc.pose(time*4.2+i,.7)})
 if(t-uiTime>100){drawMap(false);hud(t);uiTime=t}
 renderer.render(scene,cam);$('loading').hidden=true
}
requestAnimationFrame(frameLoop)
