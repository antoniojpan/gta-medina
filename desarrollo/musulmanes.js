import * as T from 'three'
import {tiledSurface} from './sanjuan.js'
import {lit,windowPane} from './luz.js'

const {sin,cos,hypot,PI,atan2,abs,min,max,round,ceil}=Math
let pieceGlobal=null
export const musulmanesRoadIds=[186301305,370727136]
// Llegada al tramo alto, mirando cuesta abajo hacia el cruce de Arrieros.
export const musulmanesDestination=['Calle Musulmanes',109,119]

// La reforma municipal de 2025-26 convirtió la calle en plataforma única.
// Los anillos proceden de barrio.json (paving recortado al corredor de
// Musulmanes, con 5,8 m de holgura) y se separan en calzada y aceras.
const road=[[[144.86,182.95],[141.14,175.8],[110.54,118.66],[109.43,116.07],[108.46,112.99],[103.57,91.01],[103.42,90.57],[102.32,88.2],[101.87,87.57],[99.94,85.69],[99.32,85.27],[96.81,84.15],[93.59,83.06],[89.28,81.98],[88.73,81.92],[88.17,82.0],[87.65,82.23],[87.22,82.57],[86.88,83.03],[86.67,83.55],[86.61,84.1],[86.69,84.66],[86.92,85.18],[87.26,85.61],[87.72,85.95],[88.24,86.16],[92.47,87.22],[95.15,88.12],[97.21,89.04],[98.59,90.37],[99.42,92.17],[104.28,114.02],[105.36,117.47],[106.62,120.44],[142.6,187.63],[167.29,259.42],[168.73,263.14],[170.18,266.0],[170.38,266.32],[172.06,268.52],[172.29,268.78],[211.02,305.6],[216.14,309.75],[222.07,313.96],[222.56,314.23],[223.11,314.35],[223.67,314.33],[224.21,314.16],[224.68,313.87],[225.06,313.45],[225.33,312.96],[225.45,312.41],[225.43,311.85],[225.26,311.31],[224.97,310.84],[224.55,310.46],[218.68,306.29],[213.92,302.42],[175.38,265.78],[173.92,263.87],[172.69,261.48],[171.34,257.98],[146.61,186.07],[146.48,185.75],[144.95,182.9]]]
const walks=[[[100.93,99.97],[98.7,100.7],[99.07,103.07],[100.12,106.61],[101.37,110.57],[107.16,128.29],[106.15,128.57],[116.38,147.67],[116.73,147.53],[117.39,147.54],[118.02,147.7],[118.61,147.99],[119.11,148.42],[119.52,148.93],[120.56,150.67],[127.17,163.7],[125.43,164.56],[126.75,167.04],[128.43,166.19],[135.41,179.97],[134.05,180.67],[138.7,189.34],[163.27,260.8],[164.76,264.67],[165.46,266.11],[169.76,270.07],[190.53,289.64],[205.02,303.22],[203.76,304.56],[208.47,309.01],[213.68,313.22],[219.61,317.43],[221.08,318.21],[222.71,318.58],[224.38,318.52],[225.98,318.03],[227.39,317.14],[228.53,315.91],[229.31,314.44],[229.68,312.81],[229.62,311.14],[229.13,309.54],[228.24,308.13],[227.01,306.99],[221.25,302.9],[220.96,302.66],[219.13,302.08],[217.24,301.11],[216.18,300.49],[214.56,299.36],[213.67,298.59],[192.83,279.12],[194.14,277.75],[191.86,275.59],[190.53,277.02],[175.74,263.08],[177.38,261.32],[176.58,259.74],[175.33,256.52],[170.77,243.27],[169.03,243.74],[166.34,236.24],[168.19,235.76],[166.56,231.02],[164.61,231.75],[153.37,201.38],[156.03,200.4],[155.05,197.54],[153.34,198.51],[149.26,190.88],[152.21,189.29],[150.63,184.69],[150.22,183.75],[148.74,180.97],[144.95,182.9],[146.48,185.75],[146.61,186.07],[171.34,257.98],[172.69,261.48],[173.92,263.87],[175.38,265.78],[213.92,302.42],[218.68,306.29],[224.55,310.46],[224.97,310.84],[225.26,311.31],[225.43,311.85],[225.45,312.41],[225.33,312.96],[225.06,313.45],[224.68,313.87],[224.21,314.16],[223.67,314.33],[223.11,314.35],[222.56,314.23],[222.07,313.96],[216.14,309.75],[211.15,305.71],[172.29,268.78],[172.06,268.52],[170.38,266.32],[170.18,266.0],[168.73,263.14],[167.29,259.42],[142.6,187.63],[106.7,120.61],[105.43,117.67],[104.28,114.02],[99.42,92.17],[98.59,90.37],[97.21,89.04],[95.15,88.12],[92.47,87.22],[88.24,86.16],[87.72,85.95],[87.26,85.61],[86.92,85.18],[86.69,84.66],[86.61,84.1],[86.67,83.55],[86.88,83.03],[87.22,82.57],[87.65,82.23],[88.17,82.0],[88.73,81.92],[89.28,81.98],[93.75,83.11],[96.61,84.07],[99.32,85.27],[99.94,85.69],[101.87,87.57],[102.32,88.2],[103.42,90.57],[103.57,91.01],[108.46,112.99],[109.43,116.07],[110.54,118.66],[141.14,175.8],[111.6,118.96],[116.39,116.55],[116.4,116.43],[115.99,114.12],[115.08,111.22],[114.32,107.8],[110.06,109.12],[103.27,87.5],[102.39,79.2],[102.11,79.01],[99.6,77.89],[98.79,77.58],[95.93,76.62],[95.26,76.42],[90.95,75.34],[88.61,75.07],[87.23,75.28],[87.08,76.65],[83.87,76.56],[82.29,77.81],[80.89,79.7],[80.03,81.88],[79.95,82.58],[80.86,88.02],[80.75,88.02],[81.04,88.7],[82.5,90.54],[84.39,91.94],[86.57,92.8],[90.54,93.79],[92.66,94.5],[92.95,94.64],[93.02,94.94],[99.57,95.19]]]
export const musulmanesPaving=[...road,...walks]
const roadRings=road,walkRings=walks
const centre=[[88.76,84.07],[93.07,85.15],[95.93,86.11],[98.44,87.23],[100.37,89.11],[101.47,91.48],[106.38,113.55],[107.41,116.82],[108.6,119.59],[144.58,186.77],[165.55,247.76],[169.32,258.72],[170.73,262.36],[172.09,265.02],[173.77,267.22],[212.5,304.04],[217.38,308.0],[223.31,312.21]]
const origin=[100,89],axis=(()=>{const dx=16.32-2,dz=45-0,l=hypot(dx,dz);return [dx/l,dz/l]})()

function closestCu(u,z){
 let best=null,d=Infinity
 for(let i=1;i<centre.length;i++){
  const [a,b]=centre[i-1],[c,e]=centre[i],dx=c-a,dz=e-b,t=max(0,min(1,((u-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)))
  const x=a+t*dx,y=b+t*dz,k=hypot(u-x,z-y)
  if(k<d){d=k;best=[x,y]}
 }
 return best
}
const distCentre=(x,z)=>{const q=closestCu(x,z);return hypot(x-q[0],z-q[1])}

// Las fachadas singulares sustituyen sólo las aristas que dan a la calle.
export function musulmanesFront(id,floors,i,p,fac){
 const explicit=id===224&&((floors===2&&p.length===24&&[0,1,2,3,13].includes(i))||(floors===1&&((p.length===10&&i===5)||(p.length===5&&i===0))))||
  id===223&&floors===2&&p.length===4&&i===2||
  id===222&&floors===2&&p.length===8&&i===0||
  id===258&&floors===2&&p.length===5&&i===4||
  id===266&&((floors===2&&i===1)||(floors===3&&(i===0||i===3)))||
  id===257&&floors===2&&(i===1||i===2)||
  id===256&&floors===2&&i===1||
  id===255&&floors===2&&i===1
 if(explicit)return true
 if(!fac||!fac.includes(i))return false
 const A=p[i],B=p[(i+1)%p.length],mx=(A[0]+B[0])/2,mz=(A[1]+B[1])/2
 return mz>128&&hypot(B[0]-A[0],B[1]-A[1])>2.5&&distCentre(mx,mz)<5.1
}

function insideRing(ring,x,z){
 let hit=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[u,v]=ring[j]
  if((b>z)!=(v>z)&&x<a+(u-a)*(z-b)/(v-b))hit=!hit
 }
 return hit
}
const inCorridor=(x,z)=>musulmanesPaving.some(r=>insideRing(r,x,z))

function paving(ctx){
 const {paintTex,height,groundFrame}=ctx
 // Adoquín gris azulado en hiladas alternas, como la reforma de 2026.
 const pavers=paintTex(512,c=>{
  c.fillStyle='#4e5052';c.fillRect(0,0,512,512)
  const cols=18,rows=36,w=512/cols,h=512/rows
  for(let j=0;j<rows;j++){
   const off=(j%2)*w/2,y=j*h
   for(let i=-1;i<=cols;i++){
    const x=i*w+off,l=47+6*sin(i*2.3+j*1.7)+2.3*sin(i*j*.73+j)
    c.fillStyle='hsl('+round(207+7*sin(i*1.9+j*2.2))+', '+round(5+2.5*sin(i*3.1+j*.8))+'%, '+round(l)+'%)'
    c.fillRect(x+1.05,y+1.05,w-2.1,h-2.1)
    c.fillStyle='#ffffff1e';c.fillRect(x+1.15,y+1.15,w-2.3,1.05)
    c.fillStyle='#00000022';c.fillRect(x+1.15,y+h-2.2,w-2.3,1.05)
   }
  }
  for(let k=0;k<15000;k++){
   c.fillStyle=k%2?'#ffffff22':'#11111124'
   c.fillRect((k*197.31)%512,(k*83.17)%512,1.3+((k*7)%3),1.3)
  }
  for(let k=0;k<20;k++){
   c.fillStyle='#20242a18';c.beginPath();c.ellipse((k*173.3)%512,(k*97.7)%512,20+((k*13)%28),10+((k*7)%16),(k*.7)%3,0,6.3);c.fill()
  }
 },1)
 // Acera de losas claras con juntas y cortes diagonales.
 const slabs=paintTex(512,c=>{
  c.fillStyle='#b9b4a8';c.fillRect(0,0,512,512)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const x=i*128+1.6,y=j*128+1.6
   c.fillStyle='hsl('+round(40+2*sin(i*13+j*29))+', '+round(8+2*sin(i+j*3))+'%, '+round(76+1.8*sin(i*17+j*31))+'%)'
   c.fillRect(x,y,124.8,124.8)
   c.strokeStyle='#a9a396';c.lineWidth=1.8
   c.beginPath();c.moveTo(x+6,y+118);c.lineTo(x+118,y+6);c.stroke()
   c.beginPath();c.moveTo(x+48,y+6);c.lineTo(x+6,y+48);c.stroke()
   c.beginPath();c.moveTo(x+122,y+80);c.lineTo(x+80,y+122);c.stroke()
   c.fillStyle='#ffffff55';c.fillRect(x,y,124.8,1.4)
   c.fillStyle='#5b554b26';c.fillRect(x,y+123.2,124.8,1.5)
  }
  for(let k=0;k<12000;k++){
   c.fillStyle=k%2?'#ffffff30':'#4b41352a'
   c.fillRect((k*173.17)%512,(k*61.39)%512,1.5,1.5)
  }
 },1)
 const uv=(i,x,z)=>{
  const [ox,oz]=origin,[dx,dz]=axis
  return [((x-ox)*dx+(z-oz)*dz)/4,((x-ox)*dz-(z-oz)*dx)/4]
 }
 const road= tiledSurface(ctx,roadRings,pavers,.053,uv)
 road.name='Calzada de Musulmanes'
 const walks= tiledSurface(ctx,walkRings,slabs,.05,uv)
 walks.name='Aceras de Musulmanes'

 // Banda de encuentro y puntos metálicos entre acera y calzada.
 const sample=(s)=>{
  let left=s
  for(let i=1;i<centre.length;i++){
   const [a,b]=centre[i-1],[c,d]=centre[i],L=hypot(c-a,d-b)
   if(left<=L+.0001){
    const t=left/L,dx=(c-a)/L,dz=(d-b)/L
    return [a+dx*left,b+dz*left,atan2(-dz,dx),dx,dz]
   }
   left-=L
  }
  const i=centre.length-1,[a,b]=centre[i-2],[c,d]=centre[i-1],L=hypot(c-a,d-b),dx=(c-a)/L,dz=(d-b)/L
  return [c,d,atan2(-dz,dx),dx,dz]
 }
 const total=centre.slice(1).reduce((s,p,i)=>s+hypot(p[0]-centre[i][0],p[1]-centre[i][1]),0)
 function stud(s,d,big=false){
  const [x,z,a,dx,dz]=sample(s),nx=-dz,nz=dx,X=x+nx*d,Z=z+nz*d
  if(!inCorridor(X,Z))return
  const g=groundFrame(X,Z,a,.25)
  if(big)g(0,.061,0,.72,.022,.15,0xbcb5a5)
  else{
   g(0,.064,0,.075,.022,.075,0xe3ded0)
   g(0,.077,0,.028,.012,.028,0x8f8b82)
  }
 }
 for(let s=.4;s<total;s+=.72){stud(s,2.27,true);stud(s,-2.27,true)}
 for(let s=.8;s<total;s+=1.08){stud(s,2.16);stud(s,-2.16)}
 // Rejillas de drenaje y tapas de registro.
 for(const [s,d] of [[9.4,1.48],[22.8,-1.5],[36.1,1.5],[50.4,-1.46],[73.5,1.48],[96,-1.5],[118.4,1.5],[141,-1.46],[164,1.48],[187,-1.5],[210.5,1.48],[234,-1.46],[258,1.5],[281,-1.48],[302,1.45]]){
  const [x,z,a,dx,dz]=sample(s),nx=-dz,nz=dx,X=x+nx*d,Z=z+nz*d
  if(!inCorridor(X,Z))continue
  const g=groundFrame(X,Z,a,.3)
  g(0,.062,0,.54,.022,.28,0x383b3b)
  for(let j=-3;j<=3;j++)g(j*.068,.076,0,.034,.012,.22,0x202323)
 }
 for(const [s,d] of [[16.2,.35],[30.4,-.6],[43.4,.55],[68,.35],[92,-.55],[116,.4],[140,-.5],[166,.45],[191,-.4],[216,.35],[242,-.45],[268,.4],[291,-.35]]){
  const [x,z,a,dx,dz]=sample(s),X=x-dz*d,Z=z+dx*d
  if(!inCorridor(X,Z))continue
  const y=height(X,Z)+.064
  ctx.piece(ctx.tube,X,y,Z,.68,.016,.68,0x46443f)
  ctx.piece(ctx.tube,X,y+.011,Z,.55,.011,.55,0x59564e)
  for(let j=0;j<8;j++){
   const a=j*PI/4
   ctx.piece(ctx.unit,X+sin(a)*.16,y+.019,Z+cos(a)*.16,.045,.008,.26,0x393834,a)
  }
  ctx.piece(ctx.tube,X,y+.023,Z,.11,.008,.11,0x393834)
 }
 return [road,walks]
}

const white=0xfffdf6,cream=0xf4eee2,iron=0x232426,wood=0x53372b,shutterWhite=0xece7dc
const stonePalette=[0xd7ccb6,0xcabda7,0xbfb199,0xd2c5ae,0xb9ab93,0xc7b9a1,0xdcd2bf]

function face(ctx,A,B,inner,top,floors){
 const [ax,az]=A,[bx,bz]=B,mx=(ax+bx)/2,mz=(az+bz)/2
 let [x,z]=A,[X,Z]=B,a=atan2(z-Z,X-x)
 if(sin(a)*(inner[0]-mx)+cos(a)*(inner[1]-mz)>0){[x,X]=[X,x];[z,Z]=[Z,z];a=atan2(z-Z,X-x)}
 const c=cos(a),s=sin(a),f=ctx.frame(x,z,a,0)
 f.point=(u,d=0)=>[x+c*u+s*d,z-s*u+c*d]
 f.floor=(u,d)=>ctx.height(...f.point(u,d))+.06
 f.angle=a;f.top=top;f.floors=floors
 f.disc=(u,y,d,r,t,col)=>{const [p,q]=f.point(u,d);ctx.piece(ctx.tube,p,y,q,r*2,t,r*2,col,a,PI/2)}
 return f
}
function shell(f,w,top,opt={}){
 const base=min(f.floor(0),f.floor(w*.25),f.floor(w*.5),f.floor(w*.75),f.floor(w))-1
 f(w/2,(top+base)/2,.001,w,top-base,.028,opt.wall??white)
 f(w/2,top-.16,.11,w+.14,.32,.32,opt.trim??0xffffff)
 f(w/2,top+.05,.17,w+.34,.15,.62,opt.roof??0xc45c38)
 const nt=max(1,round(w/.44))
 for(let k=0;k<nt;k++)f(w*((k+.5)/nt-.5),top+.07,.46,w/nt*.78,.11,.12,k%2?(opt.roof??0xc45c38):0x8f3d27)
}
function plinth(f,w,h=.78){
 let u=0,k=0
 while(u<w-.04){
  const bw=min(w-u,.36+.3*(.5+.5*sin(k*2.71+u*1.31)))
  if(bw<.08)break
  const uc=u+bw/2,base=f.floor(uc,.05),bh=h*(.91+.09*sin(k*1.7+u))
  f(uc,base+bh/2,.04,bw-.012,bh,.065,stonePalette[(k*3+round(u*5))%stonePalette.length])
  f(uc,base+bh-.025,.076,bw-.01,.035,.02,0xf1ece0)
  u+=bw;k++
 }
}
function ashlar(f,w,h=1.55,rows=3){
 const bh=h/rows
 for(let r=0;r<rows;r++){
  let u=(r%2)*-.24,k=r*7
  while(u<w-.05){
   const bw=min(w-u,.56+.34*(.5+.5*sin(k*2.7+r*1.3)))
   if(bw<.1)break
   const uc=u+bw/2,base=f.floor(uc,.032),y=base+r*bh+bh/2
   f(uc,y,.03,bw-.016,bh-.014,.05,stonePalette[(k*5+r*2)%stonePalette.length])
   f(uc,y+bh/2-.022,.056,bw-.012,.026,.022,0xf4eee2)
   f(uc,y-bh/2+.012,.052,bw-.03,.014,.014,0x6f655640)
   u+=bw;k++
  }
 }
}
function grille(f,u,y,w,h,balcony=false){
 const d=balcony?.405:.185,n=ceil(w/.115)
 for(let j=0;j<=n;j++)f(u+w*(j/n-.5),y,d,.023,h,.024,iron)
 for(const v of [-1,0,1])f(u,y+v*(h-.02)/2,d,w+.04,.027,.034,iron)
 for(const s of [-1,1])for(const v of [-1,1])f(u+s*w/2,y+v*(h-.02)/2,d/2,.028,.028,d,iron)
}
function window(f,u,y,w=1.02,h=1.45,opt={}){
 const arch=opt.arch??false,shutter=opt.shutter??false,bars=opt.bars??!shutter
 f(u,y,.05,w+.15,h+.15,.06,opt.frame??0xe2dcd1)
 if(shutter){
  f(u,y,.104,w,h,.05,opt.shutterColor??shutterWhite)
  const slats=max(4,round(h/.16))
  for(let k=0;k<slats;k++)f(u,y-h/2+(k+.5)*h/slats,.14,w*.94,.016,.018,0xb8b0a2)
  f(u,y-h/2+.065,.158,w*.3,.05,.025,0x8e897f)
 }else f(u,y,.097,w,h,.04,windowPane(0x46525b,u,y))
 if(arch){f.disc(u,y+h/2,.055,w*.55,.035,0xe7e1d6);f.disc(u,y+h/2,.084,w*.49,.022,bars?0xb9b2a5:0xece7dc)}
 for(const s of [-1,1])f(u+s*(w-.025)/2,y,.132,.055,h,.055,opt.frame??0xe7e1d6)
 f(u,y,.132,.04,h,.055,opt.frame??0xe7e1d6)
 f(u,y+h/2-.015,.13,w+.04,.048,.055,opt.frame??0xe7e1d6)
 f(u,y-h/2-.035,.17,w+.19,.075,.27,0xe8e2d7)
 f(u,y-h/2-.085,.15,w+.11,.04,.2,0xcfc8bb)
 if(bars)grille(f,u,y,w+.025,h+.025)
 if(opt.pot){
  const px=u+(opt.pot.side??1)*(w/2+.19),py=f.floor(px)+.09
  plant(f,px,py,opt.pot.col??0x9f563a)
 }
}
function plant(f,u,y,col=0x9c5439){
 const [x,z]=f.point(u,.2)
 pieceGlobal('pot',x,y,z,col)
}
function door(f,u,w=1.06,h=2.22,opt={}){
 const y=f.floor(u)+.028,arched=opt.arch??false,double=opt.double??false,wd=opt.wood??wood
 f(u,y+h/2,.055,w+.31,h+.34,.115,0xf1ede4)
 f(u,y+h/2,.122,w+.075,h+.08,.05,double?0x2c211c:wd)
 const n=double?2*ceil(w/.21):ceil(w/.19)
 for(let j=0;j<n;j++){
  const t=u+w*((j+.5)/n-.5)
  f(t,y+h/2,.166,w/n-(double?.018:.012),h-.045,.043,j%3?wd:0x432c24)
  if(j%2===0)f(t,y+h*.62,.191,w/n*.74,h*.22,.018,0x3a2620)
  if(j%2===0)f(t,y+h*.3,.191,w/n*.74,h*.24,.018,0x3a2620)
 }
 for(const v of [.55,1.55])f(u,y+v,.18,w*.64,.028,.027,0x3e2a22)
 f(u,y+h*.47,.2,.024,h,.03,0x2a1d19)
 f.disc(u-w*.31,y+1.04,.208,.038,.036,0xcaa968)
 if(double)f.disc(u+w*.31,y+1.04,.208,.038,.036,0xcaa968)
 if(arched){f.disc(u,y+h*.88,.13,w*.535,.095,0x3a2822);f.disc(u,y+h*.88,.18,w*.42,.03,0x8a7962)}
 f(u,y-.068,.18,w+.22,.12,.36,0xd9d3c8)
 if(opt.steps){
  for(let j=0;j<2;j++)f(u,y-.095-j*.145,.24+j*.11,w+.2,.15,.44+j*.2,opt.stepsCol??0xdcd5c8)
  f(u,y-.215,.47,w+.22,.018,.03,0xb7af9f)
 }
 const [px,pz]=f.point(u-w*.3,.25)
 pieceGlobal('handle',px,y+1.03,pz)
 if(opt.plants)for(const s of [-1,1])plant(f,u+s*(w/2+.27),f.floor(u+s*(w/2+.27))+.02,0x9e5439)
}
function balcony(f,u,y,w=1.55,opt={}){
 f(u,y-.11,.2,w+.18,.125,.47,0xd6cfc2)
 f(u,y-.03,.23,w+.26,.06,.54,0xf3efe7)
 f(u,y+1.04,.03,w+.08,2.1,.06,0xe8e2d7)
 const n=opt.two?2:1
 for(let i=0;i<n;i++){
  const k=n===1?u:u+(i?1:-1)*(w*.24),ww=n===1?w-.16:(w-.28)/2
  f(k,y+1.02,.078,ww+.12,2.02,.045,0xe4ded3)
  f(k,y+1.04,.112,ww,1.86,.038,windowPane(0x434f58,k,y+1))
  for(const s of [-1,1])f(k+s*ww/2,y+1.04,.145,.062,1.9,.04,shutterWhite)
  f(k,y+2.02,.15,ww+.16,.06,.06,0xe8e2d7)
 }
 f(u,y+1.01,.43,w+.05,.045,.055,iron)
 f(u,y+.12,.43,w+.05,.032,.04,iron)
 const cnt=ceil(w/.14)
 for(let j=0;j<=cnt;j++)f(u+w*(j/cnt-.5),y+.56,.43,.025,1,.026,iron)
 for(const s of [-1,1]){
  for(let j=0;j<4;j++)f(u+s*w/2,y+.56,.12+.085*j,.025,1,.026,iron)
  for(const v of [.08,1.01])f(u+s*w/2,y+v,.23,.03,.036,.44,iron)
  f(u+s*w*.3,y-.22,.19,.075,.22,.34,0xcfc6b7)
 }
 if(opt.pot)plant(f,u+w*.3,y-.02,0x9b533a)
}
function lamp(f,u,opt={}){
 const y=f.floor(u)+(opt.y??2.93),a=opt.color??iron
 f(u,y+.23,.19,.045,.045,.44,a)
 f(u,y+.34,.31,.21,.035,.2,a)
 f(u,y,.37,.15,.27,.165,lit(0xffe9bc,'sconce'))
 f(u,y+.158,.37,.235,.052,.225,a)
 f(u,y-.15,.37,.19,.045,.18,a)
 for(const s of [-1,1])f(u+s*.082,y,.435,.017,.255,.017,a)
 f(u,y+.21,.39,.065,.07,.065,a)
 f(u,y+.42,.29,.07,.045,.07,a)
 f(u,y-.04,.27,.032,.18,.28,a)
 f(u,y-.37,.27,.06,.06,.06,a)
}
function pipe(f,u,top,col=0xd1cfc8){
 const y=f.floor(u)+.04
 f(u,(top+y)/2,.105,.075,top-y,.075,col)
 f(u,y+.7,.112,.1,1.2,.11,0x6d7c86)
 for(const v of [1.2,2.9,4.6])if(y+v<top)f(u,y+v,.116,.13,.04,.13,iron)
}
function ac(f,u,y){
 f(u,y,.17,.86,.55,.32,0xe3e1da)
 f(u,y,.35,.68,.38,.035,0xc7c5be)
 for(let j=-4;j<=4;j++)f(u+j*.068,y,.375,.022,.32,.02,0x8f9190)
 f(u,y-.31,.3,.95,.055,.42,0xbfb9ad)
}
function tallPanel(f,u,y,w=.62,h=3.1){
 f(u,y,.05,w+.24,h+.24,.065,0xf3efe6)
 f(u,y,.108,w,h,.055,0x343b3e)
 f(u,y,.136,w-.15,h-.16,.02,windowPane(0x3e4a51,u,y))
 for(const s of [-1,1])f(u+s*(w-.02)/2,y,.148,.065,h,.06,0xe8e3d8)
 f(u,y+h/2-.02,.15,w+.08,.07,.06,0xe8e3d8)
 f(u,y-h/2-.04,.19,w+.2,.07,.23,0xd8d1c4)
}
function makeSign(scene,text,x,y,z,a,w){
 const e=document.createElement('canvas');e.width=512;e.height=112
 const c=e.getContext('2d');c.clearRect(0,0,512,112)
 c.fillStyle='#2a2724';c.font='bold 78px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText(text,256,59,492)
 const tex=new T.CanvasTexture(e);tex.colorSpace=T.SRGBColorSpace
 const m=new T.Mesh(new T.PlaneGeometry(w,w*112/512),new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide,depthWrite:false}))
 m.position.set(x,y,z);m.rotation.y=a;m.name='Rótulo de Musulmanes';scene.add(m)
 return m
}

function decorate(ctx,f,info){
 const {id,floors,i,w,top}=info
 const g=u=>f.floor(u)
 // Casas encaladas del lado oeste y tramo alto.
 function house(opt){
  shell(f,w,top,{wall:opt.wall??white,trim:opt.trim??0xffffff,roof:opt.roof??0xc45c38})
  plinth(f,w,opt.plinth??.76)
  for(const o of opt.ground??[]){
   if(o.kind==='door')door(f,o.u,o.w??1.06,o.h??2.2,{arch:o.arch,double:o.double,wood:o.wood,steps:o.steps,plants:o.plants})
   else window(f,o.u,g(o.u)+(o.y??1.58),o.w??1.02,o.h??1.44,{bars:o.bars,shutter:o.shutter,arch:o.arch,pot:o.pot})
  }
  for(const o of opt.upper??[]){
   if(o.kind==='balcony')balcony(f,o.u,top-1.98-(o.dy??0),o.w??1.55,{two:o.two,pot:o.pot})
   else window(f,o.u,top-1.78-(o.dy??0),o.w??1.02,o.h??1.48,{shutter:o.shutter,bars:o.bars,arch:o.arch,pot:o.pot})
  }
  for(const o of opt.mid??[]){
   const y=top-1.78-3.25-(o.dy??0)
   if(o.kind==='balcony')balcony(f,o.u,y-.2,o.w??1.55,{two:o.two,pot:o.pot})
   else window(f,o.u,y,o.w??1.02,o.h??1.48,{shutter:o.shutter,bars:o.bars,arch:o.arch,pot:o.pot})
  }
  for(const l of opt.lamps??[])lamp(f,l.u,{y:l.y})
  for(const p of opt.pipes??[])pipe(f,p,top)
  for(const a of opt.acs??[])ac(f,a.u,g(a.u)+(a.y??2.0))
  for(const p of opt.plants??[])plant(f,p.u,g(p.u)+.03,p.col)
 }
 if(id===224&&floors===2&&i===1){
  house({plinth:.72,ground:[{kind:'door',u:1.28,w:1.08,h:2.2,plants:true},{u:3.48,w:1,h:1.42,bars:true}],upper:[{u:1.36,w:1.02,h:1.45,shutter:true},{u:3.55,w:1,h:1.45,shutter:true}],lamps:[{u:2.45}],pipes:[{u:4.75}]})
 }else if(id===224&&floors===2&&i===0){
  house({plinth:.74,ground:[{u:1.3,w:1.02,h:1.42,bars:true},{kind:'door',u:3.72,w:1.08,h:2.22,plants:true},{u:6.2,w:1.02,h:1.44,bars:true},{u:8.25,w:1,h:1.4,bars:true}],upper:[{u:1.4,w:1.02,h:1.46,shutter:true},{kind:'balcony',u:3.9,w:1.55,pot:true},{u:6.4,w:1.02,h:1.46,shutter:true},{u:8.35,w:1,h:1.44,shutter:true}],lamps:[{u:2.55},{u:7.35}],pipes:[{u:9.3}],acs:[{u:6.3,y:3.35}]})
 }else if(id===224&&floors===1&&i===0){
  house({plinth:.56,ground:[{kind:'door',u:.98,w:1.02,h:2.12,plants:true},{u:2.62,w:.98,h:1.32,bars:true}],lamps:[{u:1.82,y:2.86}],pipes:[{u:3.28}]})
 }else if(id===224&&floors===2&&i===2){
  house({plinth:.72,ground:[{u:1.17,w:.96,h:1.38,bars:true}],upper:[{u:1.17,w:.98,h:1.44,shutter:true}],pipes:[{u:.28}],lamps:[{u:1.95,y:2.95}]})
 }else if(id===224&&floors===2&&i===3){
  house({plinth:.72,ground:[{u:1.2,w:.98,h:1.4,bars:true}],upper:[{u:1.2,w:1,h:1.44,shutter:true}],acs:[{u:1.2,y:2.42}],pipes:[{u:2.18}]})
 }else if(id===224&&floors===1&&i===5){
  house({plinth:.54,ground:[{kind:'door',u:1.02,w:1.02,h:2.12,plants:true},{u:2.72,w:.98,h:1.3,bars:true}],lamps:[{u:1.88,y:2.86}],pipes:[{u:3.45}]})
 }else if(id===224&&floors===2&&i===13){
  house({plinth:.73,ground:[{u:.95,w:.98,h:1.4,bars:true},{kind:'door',u:2.92,w:1.02,h:2.18,plants:true}],upper:[{u:1.18,w:.98,h:1.44,shutter:true},{u:3.05,w:.98,h:1.44,shutter:true}],lamps:[{u:2.02,y:3.02}],pipes:[{u:.22}]})
 }else if(id===223&&i===2){
  house({plinth:.8,ground:[{kind:'door',u:1.5,w:1.12,h:2.24,plants:true},{u:4.15,w:1.04,h:1.46,bars:true},{kind:'door',u:6.85,w:1.08,h:2.22},{u:9.75,w:1.04,h:1.46,bars:true}],upper:[{u:1.5,w:1.02,h:1.46,shutter:true},{kind:'balcony',u:4.28,w:1.62,pot:true},{u:7.05,w:1.02,h:1.46,shutter:true},{u:9.8,w:1.02,h:1.46,shutter:true}],lamps:[{u:2.9},{u:8.15}],pipes:[{u:12.15}],acs:[{u:11.1,y:2.25}]})
 }else if(id===222&&i===0){
  house({plinth:.74,ground:[{kind:'door',u:1.22,w:1.06,h:2.21,plants:true},{u:4.35,w:1.02,h:1.44,bars:true}],upper:[{kind:'balcony',u:3.05,w:1.55,pot:true}],lamps:[{u:2.65}],pipes:[{u:5.98}]})
 }
 // Fachada larga de 266: zócalo de sillería y huecos altos y estrechos.
 else if(id===266&&floors===2&&i===1){
  shell(f,w,top,{wall:white})
  ashlar(f,w,1.5,3)
  const pos=[2.0,5.4,8.8,12.2]
  for(const u of pos)tallPanel(f,u,top-2.68,.62,3.1)
  for(const u of [2.72,10.9])lamp(f,u,{y:2.7})
  const [sx,sz]=f.point(3.78,.14)
  info.sign=[sx,g(3.78)+2.16,sz,f.angle,1.72]
  pipe(f,w-.25,top)
 }else if(id===258&&i===4){
  house({plinth:.78,ground:[{kind:'door',u:1.4,w:1.05,h:2.2,plants:true},{u:4.42,w:1.02,h:1.44,bars:true},{u:6.1,w:.98,h:1.4,bars:true}],upper:[{kind:'balcony',u:3.4,w:1.6,pot:true},{u:6.0,w:1.02,h:1.46,shutter:true}],lamps:[{u:2.55}],pipes:[{u:6.95}]})
 }else if(id===266&&floors===3&&i===3){
  house({plinth:.88,ground:[{kind:'door',u:1.75,w:1.08,h:2.22,plants:true},{u:4.45,w:1.02,h:1.44,bars:true},{u:6.95,w:.98,h:1.4,bars:true}],mid:[{kind:'balcony',u:3.3,w:1.65,pot:true},{u:6.5,w:1.02,h:1.46,shutter:true}],upper:[{u:1.8,w:1.02,h:1.46,shutter:true},{u:4.85,w:1.02,h:1.46,shutter:true},{u:7.0,w:1,h:1.44,shutter:true}],lamps:[{u:2.8},{u:5.95}],pipes:[{u:7.85}]})
 }else if(id===266&&floors===3&&i===0){
  shell(f,w,top,{wall:white})
  ashlar(f,w,1.68,3)
  for(const u of [1.55,4.22,6.9])tallPanel(f,u,top-2.95,.6,3.45)
  for(const u of [1.9,6.5])lamp(f,u,{y:2.78})
  pipe(f,w-.28,top)
 }
 // Casa de la esquina con Romanos y fila blanca de dos plantas.
 else if(id===257&&i===1){
  house({plinth:.86,ground:[{kind:'door',u:1.45,w:1.1,h:2.28,arch:true,double:false,plants:true},{u:4.55,w:1.02,h:1.46,bars:true}],upper:[{u:1.5,w:1.02,h:1.48,shutter:true},{u:4.58,w:1.02,h:1.48,shutter:true}],lamps:[{u:3.05}],pipes:[{u:6.45}]})
 }else if(id===257&&i===2){
  house({plinth:.86,ground:[{kind:'door',u:1.95,w:1.06,h:2.22,steps:true,plants:true},{u:4.9,w:1.02,h:1.44,bars:true},{u:7.25,w:.98,h:1.4,bars:true}],upper:[{kind:'balcony',u:3.35,w:1.65,pot:true},{u:6.55,w:1.02,h:1.46,shutter:true}],lamps:[{u:1.25},{u:6.15}],pipes:[{u:7.9}]})
 }else if(id===256&&i===1){
  house({plinth:.86,ground:[{kind:'door',u:1.3,w:1.04,h:2.19,plants:true},{u:4.42,w:1.02,h:1.44,bars:true}],upper:[{u:1.35,w:1.02,h:1.46,shutter:true},{kind:'balcony',u:4.18,w:1.5,pot:true}],lamps:[{u:2.7}],acs:[{u:5.72,y:2.3}],pipes:[{u:6.2}]})
 }else if(id===255&&i===1){
  house({plinth:.86,ground:[{kind:'door',u:1.52,w:1.08,h:2.22,plants:true},{u:4.7,w:1.02,h:1.44,bars:true}],upper:[{kind:'balcony',u:3.25,w:1.62,pot:true}],lamps:[{u:2.55}],pipes:[{u:6.48}]})
 }
 // Tramo hasta Calle Alcalá: fachadas blancas con huecos repartidos de forma
 // determinista según el ancho, las plantas y la parcela catastral.
 else{
  const rnd=k=>{const v=sin(id*12.9898+i*78.233+k*37.719)*43758.5453;return v-Math.floor(v)}
  const n=max(1,round(w/3.05)),bay=w/n,opt={plinth:floors===1?.56:.78,ground:[],upper:[],mid:[],lamps:[],pipes:[],acs:[]}
  let hasDoor=false
  for(let j=0;j<n;j++){
   const u=bay*(j+.5),r1=rnd(j+11),r2=rnd(j+23),r3=rnd(j+41)
   if(((j===0&&n>=2)||(!hasDoor&&j===n-1)||r1<.28)&&(!hasDoor||r1<.23)){
    opt.ground.push({kind:'door',u,w:min(1.06,bay*.46),h:floors===1?2.12:2.2,arch:r2<.16,double:r3<.12,plants:r3<.3});hasDoor=true
   }else opt.ground.push({u,w:min(1.0,bay*.44),h:1.42,bars:r1<.72,shutter:r1>=.84,pot:r3<.11?{side:j%2?1:-1}:null})
   if(floors>=2){
    if(r2<.2&&n>=2)opt.upper.push({kind:'balcony',u,w:min(1.55,bay*.76),pot:r3<.5})
    else opt.upper.push({u,w:min(1.0,bay*.44),h:1.46,shutter:r2<.6,bars:r2>.86})
   }
   if(floors>=3){
    if(r2>.82&&n>=2)opt.mid.push({kind:'balcony',u,w:min(1.55,bay*.76),pot:r3<.4})
    else opt.mid.push({u,w:min(1.0,bay*.44),h:1.46,shutter:r2<.55})
   }
  }
  if(!hasDoor)opt.ground[0]={kind:'door',u:bay*.5,w:min(1.04,bay*.46),h:floors===1?2.12:2.18,plants:true}
  const spans=max(1,ceil(w/7.5))
  for(let k=1;k<=spans;k++)opt.lamps.push({u:w*k/(spans+1),y:floors===1?2.8:2.95})
  if(w>4)opt.pipes.push({u:w-.22})
  if(w>6.2&&rnd(77)<.65)opt.acs.push({u:bay*max(.5,n-.4),y:2.25})
  house(opt)
 }
}

export function buildMusulmanes(ctx){
 const {scene,height,spacing,houses,piece,tube,ball}=ctx
 const meshes=paving(ctx)
 // Piezas pequeñas compartidas (macetas, flores y tiradores) en el lote instanciado.
 const pot=new T.CylinderGeometry(.5,.32,1,10)
 pieceGlobal=(kind,x,y,z,col,a=0)=>{
  if(kind==='pot'){
   piece(pot,x,y,z,.24,.245,.24,col)
   piece(pot,x,y+.095,z,.265,.055,.265,col)
   for(let k=0;k<3;k++){
    const px=x+.11*(k-1),py=y+.3+.06*sin(k*2.2+x),pz=z+.03*(k-1)
    piece(ball,px,py,pz,.165,.08,.11,k===1?0x38502a:0x2b4524,k*2.1,.15,(k-1)*.5)
    for(let j=0;j<4;j++){
     const b=k*1.8+j*PI/2
     piece(ball,px+.052*cos(b),py+.055,pz-.052*sin(b),.085,.028,.05,j%2?0xc9162b:0xe61a31,b,.1,-.24+.18*cos(j+k))
    }
   }
  }else if(kind==='flower'){
   piece(ball,x,y,z,.17,.07,.11,0x35502a,a)
  }else if(kind==='handle'){
   piece(tube,x,y,z,.045,.13,.045,0xc8a968)
  }
 }
 let signInfo=null
 for(const [ring,fac,floors,holes,id] of houses){
  if(!fac.some(i=>musulmanesFront(id,floors,i,ring,fac)))continue
  const rings=[ring,...holes],points=rings.flat(),foot=points.map(([x,z])=>height(x,z))
  for(const rg of rings)rg.forEach(([x,z],j)=>{
   const [X,Z]=rg[(j+1)%rg.length],n=ceil(hypot(X-x,Z-z)/spacing)
   for(let k=1;k<n;k++)foot.push(height(x+(X-x)*k/n,z+(Z-z)*k/n))
  })
  const top=max(...foot)+floors*3.25+.35
  let cx=0,cz=0
  for(const [px,pz] of ring){cx+=px;cz+=pz}
  cx/=ring.length;cz/=ring.length
  for(let i=0;i<ring.length;i++){
   if(!musulmanesFront(id,floors,i,ring,fac))continue
   const A=ring[i],B=ring[(i+1)%ring.length],w=hypot(B[0]-A[0],B[1]-A[1])
   if(w<.25)continue
   const mx=(A[0]+B[0])/2,mz=(A[1]+B[1])/2
   let inner=[cx,cz]
   if(mz>128){const q=closestCu(mx,mz);inner=[2*mx-q[0],2*mz-q[1]]}
   const f=face(ctx,A,B,inner,top,floors)
   const info={id,floors,i,w,top}
   decorate(ctx,f,info)
   if(info.sign)signInfo=info.sign
  }
 }
 if(signInfo)makeSign(scene,'MUSULMANES',...signInfo)
 // Cables aéreos entre ambos lados, como en las fotos de la reforma.
 const cable=[]
 const span=(a,b,sag=.24,n=12)=>{
  for(let i=0;i<n;i++){
   const t0=i/n,t1=(i+1)/n,p=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-sag*4*t*(1-t),a[2]+(b[2]-a[2])*t]
   cable.push(...p(t0),...p(t1))
  }
 }
 for(const [a,b,sag] of [
  [[99.62,height(99.62,95.15)+5.35,95.15],[106.9,height(106.9,95.3)+5.9,95.3],.3],
  [[100.72,height(100.72,101.2)+5.45,101.2],[108.3,height(108.3,101.5)+6.2,101.5],.34],
  [[103.3,height(103.3,116.4)+5.35,116.4],[111.75,height(111.75,118.9)+5.65,118.9],.36],
  [[106.4,height(106.4,125.4)+5.15,125.4],[114.55,height(114.55,124.75)+5.85,124.75],.3],
  [[123.5,height(123.5,146.5)+5.5,146.5],[130.5,height(130.5,145.6)+6.1,145.6],.32],
  [[146.1,height(146.1,190.4)+5.45,190.4],[154.1,height(154.1,188.6)+6.2,188.6],.34],
  [[168.9,height(168.9,267.3)+5.15,267.3],[177.2,height(177.2,263.3)+5.75,263.3],.3],
  [[195.2,height(195.2,294.5)+4.85,294.5],[214.5,height(214.5,298.9)+5.45,298.9],.38]
 ])span(a,b,sag)
 if(cable.length){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(cable,3))
  scene.add(new T.LineSegments(g,new T.LineBasicMaterial({color:0x2d2f31,transparent:true,opacity:.8})))
 }
 return meshes
}
