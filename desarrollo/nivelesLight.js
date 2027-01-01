// Datos de la versión light de depuración: plan completo de niveles,
// desbloqueos y paquetes de preguntas. Los paquetes (5 preguntas curadas por
// nivel) salen de la columna «nivel» de preguntas.xlsx a través de
// nivelesPreguntas.js, igual que el paquete oficial del nivel 1 en el 3D.
// Los niveles 1–9 están implantados como zonas del juego 3D (0.64.0, 0.69.0
// y 0.71.0).
import {PREGUNTAS_POR_NIVEL} from './nivelesPreguntas.js'

const zona=(nombre,detalle)=>({tipo:'zona',nombre,detalle})
const habilidad=(nombre,detalle,base=false)=>({tipo:'habilidad',nombre,detalle,...base?{base:true}:{}})

// Ideas de desbloqueo aún sin nivel asignado. Se muestran siempre como futuro.
export const DESBLOQUEOS_FUTUROS=[
 habilidad('Viaje al tiempo','Nivel 10: en el juego 3D ya se puede viajar a la Medina Sidonia de 1728 al completar el nivel 9 desde el Arco de la Pastora. Preguntas del nivel 10 por definir.'),
 habilidad('Máquina de teletransporte','Para viajar entre puntos del mapa sin ir andando. Idea futura, todavía sin nivel asignado.')
]

export const NIVELES_LIGHT=[
 {
  id:1,nombre:'La Alameda',zona:'La Alameda y alrededores',estado:'implantado',
  nota:'Paquete oficial implantado en el juego 3D: 5 preguntas curadas de dificultad 1.',
  preguntas:[...PREGUNTAS_POR_NIVEL[1]],
  desbloqueos:[
   zona('La Alameda y alrededores','Zona inicial: La Alameda, Plaza de España/Ayuntamiento, Plaza de la Libertad y Plaza de Abastos.'),
   habilidad('Coche','Conducción básica ya disponible en el juego 3D desde el inicio.',true)
  ]
 },
 {
  id:2,nombre:'Calle San Juan e Iglesia de la Victoria',zona:'Calle San Juan e Iglesia de la Victoria',estado:'implantado',
  nota:'Paquete oficial implantado en el juego 3D (0.64.0): 5 preguntas curadas que se abren al resolver las 5 del nivel 1.',
  preguntas:[...PREGUNTAS_POR_NIVEL[2]],
  desbloqueos:[
   zona('Calle San Juan e Iglesia de la Victoria','Calle San Juan, Plaza de la Cruz e Iglesia de la Victoria.')
  ]
 },
 {
  id:3,nombre:'La Iglesia Mayor y el Arco de Belén',zona:'La Iglesia Mayor y el Arco de Belén',estado:'implantado',
  nota:'Paquete oficial implantado en el juego 3D (0.69.0): 5 preguntas curadas que se abren al resolver las 5 del nivel 2. Desbloquea el patinete eléctrico.',
  preguntas:[...PREGUNTAS_POR_NIVEL[3]],
  desbloqueos:[
   zona('La Iglesia Mayor y el Arco de Belén','Entorno de Santa María la Coronada, Cilla y el Arco de Belén.'),
   habilidad('Patinete eléctrico','Se activa con el botón táctil Patín o la tecla P desde el nivel 3; se desactiva al entrar en un edificio.')
  ]
 },
 {
  id:4,nombre:'Convento de las Descalzas y Puerta del Sol',zona:'Convento de las Descalzas y Puerta del Sol',estado:'implantado',
  nota:'Paquete oficial implantado en el juego 3D (0.71.0): 5 preguntas curadas que se abren al resolver las 5 del nivel 3.',
  preguntas:[...PREGUNTAS_POR_NIVEL[4]],
  desbloqueos:[
   zona('Convento de las Descalzas y Puerta del Sol','Convento de Jesús, María y José (Monjas de Arriba), Calle Alarcón y Puerta del Sol.')
  ]
 },
 {
  id:5,nombre:'Iglesia de Santiago',zona:'Iglesia de Santiago',estado:'implantado',
  nota:'Paquete oficial implantado en el juego 3D (0.71.0): 5 preguntas curadas que se abren al resolver las 5 del nivel 4.',
  preguntas:[...PREGUNTAS_POR_NIVEL[5]],
  desbloqueos:[
   zona('Iglesia de Santiago','Plazuela e Iglesia de Santiago el Mayor.')
  ]
 },
 {
  id:6,nombre:'El Castillo',zona:'El Castillo',estado:'implantado',
  nota:'Paquete oficial implantado en el juego 3D (0.71.0): 5 preguntas curadas que se abren al resolver las 5 del nivel 5.',
  preguntas:[...PREGUNTAS_POR_NIVEL[6]],
  desbloqueos:[
   zona('El Castillo','Cerro del Castillo, murallas, cisternas y molino de viento.')
  ]
 },
 {
  id:7,nombre:'Arco de la Pastora',zona:'Arco de la Pastora',estado:'implantado',
  nota:'Paquete oficial implantado en el juego 3D (0.71.0): 5 preguntas curadas que se abren al resolver las 5 del nivel 6.',
  preguntas:[...PREGUNTAS_POR_NIVEL[7]],
  desbloqueos:[
   zona('Arco de la Pastora','Arco de la Pastora, Fuente Salada, Calle Álamos, El Show de Tapas y Plaza del Punto.')
  ]
 },
 {
  id:8,nombre:'El Caminillo',zona:'El Caminillo',estado:'implantado',
  nota:'Paquete oficial implantado en el juego 3D (0.71.0): 5 preguntas curadas que se abren al resolver las 5 del nivel 7.',
  preguntas:[...PREGUNTAS_POR_NIVEL[8]],
  desbloqueos:[
   zona('El Caminillo','Avenida del Mar, Paseo de la Feria, Parque El Caminillo, biblioteca pública y Pabellón Barucio Caropo.')
  ]
 },
 {
  id:9,nombre:'Iglesia de San Juan de Dios y el Instituto',zona:'Iglesia de San Juan de Dios y el Instituto',estado:'implantado',
  nota:'Paquete oficial implantado en el juego 3D (0.71.0): 5 preguntas curadas que se abren al resolver las 5 del nivel 8. Al completar el nivel 9 se abre todo el mapa de Medina Sidonia y se desbloquea el viaje al tiempo a 1728 (nivel 10, implantado en el 3D en 0.74.0; sin preguntas todavía).',
  preguntas:[...PREGUNTAS_POR_NIVEL[9]],
  desbloqueos:[
   zona('Iglesia de San Juan de Dios y el Instituto','Iglesia de San Juan de Dios, IES y plaza, en el extremo noroeste del mapa.')
  ]
 }
]

// Estado de la versión light a partir de las preguntas completadas.
// Un nivel se abre cuando todos los anteriores están completos. Los desbloqueos
// de un nivel (zonas/mapas y habilidades) se obtienen al llegar a ese nivel.
export function estadoLight(completadas=[],niveles=NIVELES_LIGHT){
 const hechas=new Set(completadas)
 const info=[];let anteriorCompleto=true
 for(const n of niveles){
  const total=n.preguntas.length
  const done=n.preguntas.filter(id=>hechas.has(id)).length
  const completa=total>0&&done>=total
  const desbloqueos=n.desbloqueos||[]
  info.push({
   ...n,desbloqueos,total,hechas:done,completa,
   desbloqueado:anteriorCompleto,
   soloHabilidad:desbloqueos.length>0&&desbloqueos.every(d=>d.tipo==='habilidad')
  })
  anteriorCompleto=anteriorCompleto&&completa
 }
 const desbloqueados=[],pendientes=[]
 for(const n of info)for(const d of n.desbloqueos){
  const item={...d,nivelId:n.id,nivelNombre:n.nombre}
  if(n.desbloqueado)desbloqueados.push(item);else pendientes.push(item)
 }
 const idxAbierto=info.findIndex(n=>n.desbloqueado&&!n.completa)
 const indiceActual=idxAbierto<0?info.length-1:idxAbierto
 return {
  niveles:info,
  actual:info[indiceActual]||null,
  indiceActual,
  todoCompleto:info.length>0&&info.every(n=>n.completa),
  totalPreguntas:info.reduce((s,n)=>s+n.total,0),
  totalHechas:info.reduce((s,n)=>s+n.hechas,0),
  nivelesCompletos:info.filter(n=>n.completa).length,
  desbloqueados,pendientes,
  futuro:DESBLOQUEOS_FUTUROS
 }
}
