// Geometría local para el interior. Agrupar por material permite ocultar todo
// el mobiliario a distancia, sin miles de objetos ni luces puntuales.
import * as T from 'three'
import {point,axis,base} from './plantaSantiago.js'
const {cos,sin,PI,hypot,max,min,exp}=Math
const box=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,8,6)
const pipe=new T.CylinderGeometry(.5,.5,1,10)
const shapes=new Map()
export function turning(profile,n=12){
 const key=n+'/'+profile.join('/')
 if(!shapes.has(key))shapes.set(key,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),n))
 return shapes.get(key)
}
export function batch(scene,name,map=null,light=1,grain=false){
 const pos=[],rgb=[],uv=[],indices=[]
 const mat=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,map})
 const matrix=new T.Matrix4(),normal=new T.Matrix3(),temp=new T.Object3D()
 const v=new T.Vector3(),n=new T.Vector3(),color=new T.Color()
 function vertex(x,y,z,c,strength){
  pos.push(x,y,z)
  color.set(c)
  rgb.push(color.r*strength,color.g*strength,color.b*strength)
 }
 function shape(geo,x,y,z,w,h,d,c,yaw=0,pitch=0,roll=0){
  temp.position.set(x,y,z);temp.rotation.set(pitch,yaw,roll,'YXZ')
  temp.scale.set(w,h,d);temp.updateMatrix();matrix.copy(temp.matrix)
  normal.getNormalMatrix(matrix)
  const {position:p,normal:a}=geo.attributes,idx=geo.index?.array,offset=pos.length/3
  const factor=light*(.84+.19*min(1,y*.75)+.2*max(0,min(1,(x-23)*.2)))
  for(let j=0;j<p.count;j++){
   v.fromBufferAttribute(p,j).applyMatrix4(matrix)
   n.fromBufferAttribute(a,j).applyMatrix3(normal).normalize()
   const shade=.69+.26*n.y-.19*n.x-.11*n.z+.17*max(0,-n.x+n.y)
   const bounce=.64+.36*min(1,max(0,v.y*1.52))
   vertex(v.x,v.y,v.z,c,factor*shade*bounce)
   if(grain)uv.push(.53*v.x+.49*v.z,.64*v.y+.17*v.z)
  }
  for(let j=0;j<(idx?.length??p.count);j++)indices.push(offset+(idx?idx[j]:j))
 }
 function quad(points,c,values=[1,1,1,1],tex=[0,0,1,0,1,1,0,1]){
  const i=pos.length/3
  for(let j=0;j<4;j++)vertex(...points[j],c,light*values[j])
  if(grain)for(const [x,y,z] of points)uv.push(.53*x+.49*z,.64*y+.17*z)
  else if(map)uv.push(...tex)
  indices.push(i,i+1,i+2,i,i+2,i+3)
 }
 function rod(p,q,w,c,geo=pipe){
  const [x,y,z]=p,dx=q[0]-x,dy=q[1]-y,dz=q[2]-z
  shape(geo,x+dx/2,y+dy/2,z+dz/2,w,hypot(dx,dy,dz)+.004,w,c,
   Math.atan2(dx,dz),Math.atan2(hypot(dx,dz),dy))
 }
 function frame(u=0,v=0,theta=0){
  const C=cos(theta),S=sin(theta)
  const pt=(s,y,r)=>[u+s*C+r*S,y,v-s*S+r*C]
  const f=(s,y,r,w,h,d,c,roll=0)=>shape(box,...pt(s,y,r),w,h,d,c,theta,0,roll)
  f.point=pt
  f.shape=(g,s,y,r,w,h,d,c,roll=0)=>shape(g,...pt(s,y,r),w,h,d,c,theta,0,roll)
  f.orb=(s,y,r,w,h,d,c,roll=0)=>f.shape(sphere,s,y,r,w,h,d,c,roll)
  f.col=(s,y,r,w,h,c)=>f.shape(pipe,s,y,r,w,h,w,c)
  f.line=(s,y,t,b,r,w,d,c)=>f((s+t)/2,(y+b)/2,r,hypot(t-s,b-y)+.005,w,d,c,Math.atan2(b-y,t-s))
  f.rod=(p,q,w,c)=>rod(pt(...p),pt(...q),w,c)
  f.arch=(x,y,r,w,h,t,d,c,segments=22)=>{
   for(let j=0;j<segments;j++){
    const a=PI*j/segments,b=PI*(j+1)/segments
    f.line(x+w*cos(a),y+h*sin(a),x+w*cos(b),y+h*sin(b),r,t,d,c)
   }
  }
  return f
 }
 function finish(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  if(map)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices);g.computeBoundingSphere()
  const m=new T.Mesh(g,mat),[x,z]=point(0)
  m.position.set(x,base,z);m.rotation.y=axis;m.updateMatrixWorld(true);m.name=name
  scene.add(m)
  return m
 }
 return {frame,quad,rod,finish}
}

// Grandes losas claras y negras con vetas finas y uniones desgastadas.
export function marble(scene,paintTex,bays,rows){
 let seed=23
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const texture=paintTex(512,c=>{
  c.fillStyle='#817771';c.fillRect(0,0,512,512)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const x=i*128,y=j*128,k=(i+j)%2
   c.fillStyle=(k?['#505058','#47454a','#3e4148']:['#efe3cb','#f6eedc','#e4dacb'])[Math.floor(rand()*3)]
   c.fillRect(x+1,y+1,126.6,126.6)
   c.strokeStyle='#fff9ea48';c.lineWidth=1.3;c.strokeRect(x+2,y+2,124,124)
   for(let z=0;z<80;z++){
    const t=x+rand()*120
    c.strokeStyle=rand()<.5?'#fff5dc16':'#3224380f';c.lineWidth=.2+rand()*1.7
    c.beginPath();c.moveTo(t,y+2)
    c.bezierCurveTo(t-12+rand()*24,y+31,t-23+rand()*46,y+91,x+rand()*126,y+126);c.stroke()
   }
  }
 },1)
 const b=batch(scene,'Santiago · mármol del damero',texture)
 function ao(u,v){
  const z=Math.abs(v),col=bays.reduce((d,x)=>min(d,(x-u)**2),100)
  const pew=rows.reduce((d,x)=>min(d,(x-u)**2),100)
  const edge=max(.51,min(1,(7.7-z)*.85,u*.8))
  const lamp=.27*exp(-(v*v+(u-24)**2)*.22)+.38*exp(-(v*v+(u-3)**2)*.16)
  const patch=.37*exp(-((u-1.6*v-13)**2+v*v*.35)*.37)
  return (.74+lamp+patch)*edge*(1-.66*exp(-2.2*(col+(z-3.55)**2)))*
   (1-.55*exp(-5*pew-5*max(0,Math.abs(z-2)-1)**2))
 }
 for(let i=0;i<85;i++)for(let j=-19;j<19;j++){
  const corners=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([x,z])=>[.4*x,0,.4*z])
  b.quad(corners,0xffffff,corners.map(([x,,z])=>ao(x,z)),
   corners.flatMap(([x,,z])=>[(x+.33)/2.64,(z+.33)/2.64]))
 }
 return b.finish()
}

// Desgaste mate. Una sola textura sin dependencias externas para yesería y talla.
export function patina(paintTex){
 return paintTex(256,c=>{
  let seed=12676
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  c.fillStyle='#fffeff';c.fillRect(0,0,256,256)
  for(let i=0;i<228;i++){
   c.fillStyle=i%2?'#826e5b08':'#64584f06'
   c.beginPath();c.ellipse(rand()*256,rand()*256,2+rand()*18,3+rand()*9,rand()*PI,0,2*PI);c.fill()
  }
  for(let j=0;j<8000;j++){
   c.fillStyle=j%3?'#7a65541a':'#5f585a10'
   c.fillRect(rand()*256,rand()*256,1,1+rand())
  }
 },1)
}
