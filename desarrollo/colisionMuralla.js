// Colisiones de la muralla completa y de las casas que faltaban. Se registran
// al arrancar, igual que las de los interiores diferidos; la geometría visual
// vive en muralla.js y se construye al acercarse el jugador.
import {MURALLA_CASAS,MURALLA_RED,MURALLA_TRAZADO,desplazarPolilinea} from './murallaDatos.js'

export function openMurallaPavement(openPavement){
 openPavement(MURALLA_RED.paving)
}

export function murallaCollision({poly}){
 for(const h of MURALLA_CASAS.casas)
  for(const [ring] of h.parts)poly(ring,.47,[],true,'Casa de la muralla')
 for(const tr of MURALLA_TRAZADO.tramos){
  if(tr.tipo!=='nueva'||!tr.solido)continue
  for(const puntos of tr.piezas||[]){
   if(puntos.length<2)continue
   const {left,right}=desplazarPolilinea(puntos,.8)
   for(let i=1;i<puntos.length;i++)
    poly([left[i-1],left[i],right[i],right[i-1]],.3,[],true,tr.nombre)
  }
 }
}
