// Datos de la versión light de depuración (0.60.0): plan completo de niveles,
// desbloqueos y paquetes de preguntas. El nivel 1 reutiliza el paquete oficial
// de nivelesDatos.js; los niveles 2-9 son un BORRADOR para depurar preguntas
// y progresión en light.html, no el paquete definitivo del juego 3D.
import {NIVEL_1} from './nivelesDatos.js'

const zona=(nombre,detalle)=>({tipo:'zona',nombre,detalle})
const habilidad=(nombre,detalle,base=false)=>({tipo:'habilidad',nombre,detalle,...base?{base:true}:{}})

// Ideas de desbloqueo aún sin nivel asignado. Se muestran siempre como futuro.
export const DESBLOQUEOS_FUTUROS=[
 habilidad('Máquina de teletransporte','Para viajar entre puntos del mapa sin ir andando. Idea futura, todavía sin nivel asignado.')
]

export const NIVELES_LIGHT=[
 {
  id:1,nombre:'La Alameda',zona:'La Alameda y alrededores',estado:'implantado',
  nota:'Paquete oficial implantado en el juego 3D (0.59.0): 10 preguntas de dificultad 1.',
  preguntas:[...NIVEL_1.preguntas],
  desbloqueos:[
   zona('La Alameda y alrededores','Zona inicial: La Alameda, Plaza de España/Ayuntamiento, Plaza de la Libertad y Plaza de Abastos.'),
   habilidad('Coche','Conducción básica ya disponible en el juego 3D desde el inicio.',true)
  ]
 },
 {
  id:2,nombre:'Calle San Juan e Iglesia de la Victoria',zona:'Calle San Juan e Iglesia de la Victoria',estado:'borrador',
  nota:'Borrador: 10 preguntas de la Iglesia de la Victoria y la Calle San Juan.',
  preguntas:[331,349,326,344,259,277,254,240,80,236],
  desbloqueos:[
   zona('Calle San Juan e Iglesia de la Victoria','Calle San Juan, Plaza de la Cruz e Iglesia de la Victoria.')
  ]
 },
 {
  id:3,nombre:'La Iglesia Mayor y el Arco de Belén',zona:'La Iglesia Mayor y el Arco de Belén',estado:'borrador',
  nota:'Borrador: 10 preguntas de la Portada de la Iglesia Mayor y el Arco de Belén.',
  preguntas:[303,307,309,359,365,370,373,391,264,281],
  desbloqueos:[
   zona('La Iglesia Mayor y el Arco de Belén','Entorno de Santa María la Coronada, Cilla y el Arco de Belén.')
  ]
 },
 {
  id:4,nombre:'Convento de las Descalzas y Puerta del Sol',zona:'Convento de las Descalzas y Puerta del Sol',estado:'borrador',
  nota:'Borrador temático: ninguna pregunta tiene lugar propio en las Descalzas o la Puerta del Sol; se proponen 10 relacionadas con el convento de Jesús, María y José, la Puerta del Sol y el palacio del Duque.',
  preguntas:[47,104,162,179,184,197,255,366,378,188],
  desbloqueos:[
   zona('Convento de las Descalzas y Puerta del Sol','Convento de Jesús, María y José (Monjas de Arriba), Calle Alarcón y Puerta del Sol.')
  ]
 },
 {
  id:5,nombre:'Iglesia de Santiago',zona:'Iglesia de Santiago',estado:'borrador',
  nota:'Borrador: 10 preguntas de la Iglesia y la Plazuela de Santiago. Al llegar a este nivel se desbloquea el patinete eléctrico.',
  preguntas:[308,310,329,347,348,257,266,234,238,106],
  desbloqueos:[
   zona('Iglesia de Santiago','Plazuela e Iglesia de Santiago el Mayor.'),
   habilidad('Patinete eléctrico','Sustituye al control de caminar despacio (Mayús) cuando se implante en el juego 3D. Se desbloquea al llegar al nivel 5.')
  ]
 },
 {
  id:6,nombre:'El Castillo',zona:'El Castillo',estado:'borrador',
  nota:'Borrador: 10 preguntas del castillo y el molino; revisar las que estaban asignadas por la palabra «asidonense».',
  preguntas:[304,313,324,355,357,379,384,241,244,292],
  desbloqueos:[
   zona('El Castillo','Cerro del Castillo, murallas, cisternas y molino de viento.')
  ]
 },
 {
  id:7,nombre:'Arco de la Pastora',zona:'Arco de la Pastora',estado:'borrador',
  nota:'Borrador: 10 preguntas del Arco de la Pastora, la Fuente Salada y la Plaza del Punto.',
  preguntas:[314,341,367,368,386,389,305,268,300,336],
  desbloqueos:[
   zona('Arco de la Pastora','Arco de la Pastora, Fuente Salada, Calle Álamos, El Show de Tapas y Plaza del Punto.')
  ]
 },
 {
  id:8,nombre:'El Caminillo',zona:'El Caminillo',estado:'borrador',
  nota:'Borrador: 10 preguntas del Caminillo y el Pabellón Barucio Caropo (zona todavía sin delimitar en el mapa).',
  preguntas:[327,363,380,383,385,323,377,247,251,287],
  desbloqueos:[
   zona('El Caminillo','Parque El Caminillo, biblioteca pública y Pabellón Barucio Caropo (delimitación pendiente).')
  ]
 },
 {
  id:9,nombre:'Iglesia de San Juan de Dios y el Instituto',zona:'Iglesia de San Juan de Dios y el Instituto',estado:'borrador',
  nota:'Borrador: 10 preguntas de San Juan de Dios, la iglesia y el instituto.',
  preguntas:[306,318,361,362,369,35,78,90,124,125],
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
