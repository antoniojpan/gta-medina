// Pavimento y colisiones del conjunto de San Juan de Dios. La plaza se abre
// al arrancar para que el jugador llegue desde Calle San Juan de Dios y el
// cuaderno pueda llevar a Rosa y a los destinos; las huellas de los edificios
// se registran como obstáculos. La geometría visual vive en sanJuanDios.js.
import {SJD_PLAZA,SJD_COLLISION} from './sjdDatos.js'

export function openSJDPavement(openPavement){
 openPavement([SJD_PLAZA])
}
export function sjdCollision({poly}){
 for(const ring of SJD_COLLISION)poly(ring,.22,[],true,'San Juan de Dios')
}
