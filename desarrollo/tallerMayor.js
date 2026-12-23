// Geometría por lotes para el interior de Santa María. Coordenadas locales:
// x = u (Evangelio - / Epístola +), y hacia arriba, z = v (pies +).
import * as T from 'three'
import {axis,X,Z,point} from './plantaMayor.js'
const {cos,sin,PI,hypot,max,min}=Math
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
 function vertex(x,y,z,c,strength,tu,tv){
  pos.push(x,y,z)
  color.set(c)
  rgb.push(color.r*strength,color.g*strength,color.b*strength)
  if(map&&tu!==undefined)uv.push(tu,tv)
 }
 function shape(geo,x,y,z,w,h,d,c,yaw=0,pitch=0,roll=0){
  temp.position.set(x,y,z);temp.rotation.set(pitch,yaw,roll,'YXZ')
  temp.scale.set(w,h,d);temp.updateMatrix();matrix.copy(temp.matrix)
  normal.getNormalMatrix(matrix)
  const {position:p,normal:a}=geo.attributes,idx=geo.index?.array,offset=pos.length/3
  const factor=light*(.8+.14*min(1,y*.45)+.08*max(0,min(1,-x*.1)))
  for(let j=0;j<p.count;j++){
   v.fromBufferAttribute(p,j).applyMatrix4(matrix)
   n.fromBufferAttribute(a,j).applyMatrix3(normal).normalize()
   const shade=.65+.27*n.y-.2*Math.abs(n.x)-.08*n.z
   const bounce=.62+.38*min(1,max(0,y*.9))
   vertex(v.x,v.y,v.z,c,factor*shade*bounce,
    grain?.53*v.x+.49*v.z:undefined,grain?.64*v.y+.17*v.z:undefined)
  }
  for(let j=0;j<(idx?.length??p.count);j++)indices.push(offset+(idx?idx[j]:j))
 }
 function quad(points,c,values=[1,1,1,1],tex=[0,1,1,1,1,0,0,0],uvs=null){
  const i=pos.length/3
  for(let j=0;j<4;j++){
   const t=uvs?uvs[j*2]:tex[j*2],w=uvs?uvs[j*2+1]:tex[j*2+1]
   vertex(...points[j],c,light*values[j],map?(uvs?t:undefined):undefined,w)
   if(map&&!uvs)uv.push(t,w)
  }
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
  f.arch=(x,y,r,w,h,t,d,c,segments=22,from=0,to=PI)=>{
   for(let j=0;j<segments;j++){
    const a=from+(to-from)*j/segments,b=from+(to-from)*(j+1)/segments
    f.line(x+w*cos(a),y+h*sin(a),x+w*cos(b),y+h*sin(b),r,t,d,c)
   }
  }
  return f
 }
 function finish(place=true,base=0){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  if(map)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices);g.computeBoundingSphere()
  const m=new T.Mesh(g,mat)
  if(place){const [x,z]=point(0);m.position.set(x,base,z);m.rotation.y=axis}
  m.name=name;m.updateMatrixWorld(true);scene.add(m)
  return m
 }
 return {frame,quad,rod,shape,finish,mat,pos,rgb,indices}
}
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
