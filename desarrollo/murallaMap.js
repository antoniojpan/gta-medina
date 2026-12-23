// Dibujo en el plano de la muralla urbana completa, las casas nuevas y las
// calles del casco antiguo que faltaban en el recorte anterior.
import {MURALLA_TRAZADO,MURALLA_CASAS,MURALLA_RED,MURALLA_GATES} from './murallaDatos.js'

export function murallaMap(c,line,trace,full){
 // Pavimento de las calles nuevas.
 c.beginPath();for(const p of MURALLA_RED.paving)trace(c,p)
 c.fillStyle='#fff9e2';c.fill('evenodd')
 // Casas nuevas, con el mismo código de color por plantas que el resto.
 for(const h of MURALLA_CASAS.casas)for(const [p,floors] of h.parts){
  c.beginPath();trace(c,p)
  c.fillStyle=floors===1?'#e1c9a8':floors===2?'#d1ac86':floors===3?'#bd8e69':'#ac7254'
  c.fill();c.strokeStyle='#b59476';c.lineWidth=.25;c.stroke()
 }
 // Circuito aproximado de la cerca medieval.
 for(const tr of MURALLA_TRAZADO.tramos){
  if(tr.puntos.length<2)continue
  c.beginPath();tr.puntos.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z))
  if(tr.tipo==='supuesta'){c.setLineDash([1.5,1.2]);c.strokeStyle='#9b6d50';c.lineWidth=1.6}
  else if(tr.tipo==='existente'){c.setLineDash([]);c.strokeStyle='#6f4b37';c.lineWidth=1.8}
  else{c.setLineDash([]);c.strokeStyle='#8a4f33';c.lineWidth=2.2}
  c.lineCap='round';c.lineJoin='round';c.stroke()
 }
 c.setLineDash([])
 for(const g of MURALLA_GATES){
  c.beginPath();c.arc(g.x,g.z,g.tipo==='existente'?2.2:1.8,0,Math.PI*2)
  c.fillStyle=g.tipo==='existente'?'#5a3a28':'#8a4f33';c.fill()
  c.strokeStyle='#fff4d8';c.lineWidth=.7;c.stroke()
 }
}
