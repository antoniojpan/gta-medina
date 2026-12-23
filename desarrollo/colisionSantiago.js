// Colisiones del interior de Santiago, separadas de la geometría diferida.
import {point,axis,gate,leaf,bays,aisle} from './plantaSantiago.js'

export function santiagoInteriorCollision({block}){
 const sides=[-1,1]
 for(const i of sides){
  const v=i*2.01
  for(const [start,finish] of [[6,11.75],[14.4,i<0?19:22.45]])
   block(...point((start+finish)/2,v),finish-start+.54,2.02,axis,'Bancos de Santiago')
 }
 block(...point(21.5,-2.63),1.2,1.21,axis,'Púlpito de hierro')
 block(...point(20.64,-3.35),1.25,1.65,axis,'Escalera del púlpito')
 for(const i of sides){
  block(...point(27.1,i*2.7),1.76,1.86,axis,'Lateral del presbiterio')
  block(...point(30.31,i*aisle),7.32,.48,axis,'Capilla mayor')
  block(...point(gate+i*leaf,8.02-leaf/2),.16,leaf,axis,'Puerta de Santiago')
  for(const x of bays)block(...point(x,i*aisle),.91,.91,axis,'Columna de Santiago')
  for(let j=0;j<3;j++){
   const rear=i>0&&j===1,u=7.996+j*7.68
   if(rear)block(...point(1.1),.84,2.56,axis,'Crucifijo')
   else block(...point(u,i*7.13),2.64,.976,axis,'Altar lateral')
  }
  block(...point(1.086,i*5.47),.886,3.27,axis,'Sillería')
 }
 block(...point(29.27),1.28,3.53,axis,'Mesa de altar')
 block(...point(33),1.57,6.61,axis,'Retablo de Santiago')
 block(...point(31.7,-5.58),4.3,3.86,axis,'Camarín del Nazareno')
 block(...point(32.95,5.56),2.17,3.79,axis,'Inmaculada')
 block(...point(3.763,-5.65),1.234,1.234,axis,'Pila bautismal')
}
