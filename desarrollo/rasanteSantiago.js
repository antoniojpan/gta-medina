// Planta de la plataforma, en metros en los ejes de plantaSantiago.
// El ramal bajo discurre por el norte. El vértice occidental enlaza con la
// cuesta junto a los contenedores. El llano empieza antes del primer árbol.
import {point,local} from './plantaSantiago.js'
const {min,max}=Math
export const level=-15.95,landing=-15.05
export const northEdge=u=>-1.42-.404*u
export const southEdge=u=>9.04+.164*(u+17.5)
export const top=u=>level+min(0,(u-landing)*.207)
export const crest=[[-21.74,northEdge(-21.74)],[0,northEdge(0)]]
export const kerb=[[-21.74,southEdge(-21.74)],[-8.91,southEdge(-8.91)],
 [-8.69,10.55],[-8.35,11.86],[-8.15,12.12],[-7.88,12.22],[0,12.22]]
export const nose=[[-21.96,8.205],[-22.12,8.012],[-22.11,7.752],[-21.975,7.54]]
export const terrace=[...crest,...kerb.slice().reverse(),...nose]
export const footprint=terrace.map(p=>point(...p))

// En OSM el perímetro de la plazuela incluye dos calzadas y el cruce ante
// el patio. Delimitar la franja rodada, sin cortar las aceras de enfrente.
// calzadas.py descuenta la plataforma y la iglesia de esta superficie.
export const carriageway=[[-32.15,9.12],[-3.14,-3.18],[-.83,-2.61],[-.78,.07],[-.78,12.22],
 [36.7,12.22],[40.73,8.13],[40.73,4.1],[41.4,4.1],[41.31,9.55],[36.83,15.95],
 [12.87,15.5],[1.04,16.98],[-8,16.84],[-11.2,15.85],[-20.31,12.43],[-31.82,10.79]]
 .map(p=>point(...p))

// Ajuste local de las muestras de 2 m bajo el relleno y el carril alto.
// Conservar la vaguada del otro ramal. Ambos lados de la calzada, las casas,
// los neumáticos y la malla de terreno siguen muestreando el mismo MDT.
export function gradeSantiago(set,height,spacing){
 const clamp=t=>min(1,max(0,t))
 for(let x=-226;x<=-186;x+=spacing)for(let z=-274;z<=-250;z+=spacing){
  const [u,v]=local(x,z),h=height(x,z)
  const mix=clamp(min((u+26)/4,(12-u)/6,(19-v)/4,(v-4)/4.3,(v-northEdge(u)+.5)/3))
  const road=level-.10+min(0,(u+13.2)*.162)+max(0,u-.45)*.109
  let y=h+(road-h)*mix
  if(u>=-16&&u<=1.9&&v>0&&v<13)y=min(y,level-.099+max(0,u-.45)*.109)
  if(y!==h)set(x,z,y)
 }
}

// La cota es la de la cara acabada. La calle baja queda fuera incluso a
// centímetros del muro. Se usa también para el postigo de la fachada oeste.
export function insideTerrace(u,v){
 let inside=false,[a,b]=terrace.at(-1)
 for(const [c,d] of terrace){
  if((b>v)!==(d>v)&&u<a+(v-b)*(c-a)/(d-b))inside=!inside
  a=c;b=d
 }
 return inside
}
export function terraceFloor(x,z){
 if(x< -222||x> -198||z< -274||z> -258)return null
 const [u,v]=local(x,z)
 if(u>0||u< -22.12||v<northEdge(u)||v>12.22)return null
 return insideTerrace(u,v)?top(u):null
}
