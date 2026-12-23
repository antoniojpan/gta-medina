// Colisiones del interior de la Victoria, registradas al arrancar.
import {point,pierU,pierSize,pierRows,pews,sideAltars,chapels,pulpit,font,benditera,retablo} from './plantaVictoria.js'

export function victoriaInteriorCollision({poly}){
 const hit=(u,d,wu,wd,name,pad=.3)=>poly([
  [u-wu/2,d-wd/2],[u+wu/2,d-wd/2],[u+wu/2,d+wd/2],[u-wu/2,d+wd/2]
 ].map(([a,b])=>point(a,b)),pad,[],true,name)
 for(const side of [-1,1]){
  for(const d of pierRows)hit(side*pierU,d,pierSize,pierSize,'Pilar de la Victoria')
  hit(side*2.175,-9.55,2.35,11.3,'Bancos de la Victoria')
 }
 for(const a of sideAltars)hit(a.side*7.38,a.d,.9,a.widthD,'Altar lateral de la Victoria')
 for(const ch of chapels)hit(ch.side*7.38,ch.d,1.0,2.6,'Capilla de la Victoria')
 hit(0,-26.18,retablo.widthU,1.1,'Retablo de la Victoria')
 hit(pulpit.u,pulpit.d,1.25,1.25,'Púlpito de la Victoria')
 hit(font.u,font.d,.92,.92,'Pila bautismal de la Victoria')
 hit(benditera.u,benditera.d,.6,.6,'Pila de agua bendita de la Victoria')
}
