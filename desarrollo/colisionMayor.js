// Colisiones del interior de Santa María, registradas al arrancar para que la
// rejilla y el planificador sean estables aunque la geometría se cree después.
import {point,axis,rows,pierU,coro,pews,wallRects} from './plantaMayor.js'

export function mayorInteriorCollision({block,poly}){
 for(const r of wallRects)
  poly([[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]].map(([u,v])=>point(u,v)),.47,[],true,'Muros de Santa María')
 for(const s of [-1,1])block(...point(s*4.42,-19.425),.42,16.8,axis,'Muros de Santa María')
 for(const i of [-1,1])for(const v of rows)block(...point(i*pierU,v),.9,.9,axis,'Pilar de Santa María')
 block(...point(0,(18.8+27.85)/2),8.5,9.07,axis,'Coro de Santa María')
 for(const i of [-1,1])block(...point(i*2.45,(pews.v0+pews.v1)/2),2.4,pews.v1-pews.v0,axis,'Bancos de Santa María')
 block(...point(-3.5,-4.4),1.3,1.3,axis,'Púlpito de Santa María')
 block(...point(-3.95,-2.7),.86,3.4,axis,'Escalera del púlpito')
 block(...point(-3.92,14.12),.55,.55,axis,'Pila de agua bendita')
 block(...point(0,-21.55),7.1,.16,axis,'Cancel de la capilla mayor')
 block(...point(0,-17.4),.55,.55,axis,'Facistol')
 block(...point(0,-23.45),2.9,1.1,axis,'Altar mayor')
 for(const [i,vC,width] of [[-1,-7.7,3.1],[-1,5.125,3.4],[-1,16.65,2.5],
  [1,-23.625,3.2],[1,-15.2,3.3],[1,-7.7,3.1],[1,-1.225,3.3],[1,5.125,3.4],[1,11.4,3.4],[1,16.65,2.5],[1,23.325,3.0]]){
  const ru=i*(10.85-1.62),half=width*.47
  block(...point(ru,vC),.16,half*2,axis,'Cancel de capilla')
 }
 block(...point(-9.55,24.8),.85,.85,axis,'Pila bautismal')
}
