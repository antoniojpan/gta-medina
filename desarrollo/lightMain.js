// Versión light de depuración (0.73.0): solo preguntas, validador real y
// desbloqueos por nivel. Se compila a ../light.html con build.py.
import {PREGUNTAS} from './preguntas.js'
import {comprobarRespuesta} from './misiones.js'
import {NIVELES_LIGHT,DESBLOQUEOS_FUTUROS,estadoLight} from './nivelesLight.js'

const STORE_KEY='medina.light.1'
const $=s=>document.querySelector(s)
const byId=new Map(PREGUNTAS.map(q=>[q.id,q]))
const idsValidos=new Set(NIVELES_LIGHT.flatMap(n=>n.preguntas))
const borradores=new Map()
let completadas=cargar()
let estado=estadoLight([...completadas])
let ocultarAviso=0

function cargar(){
 try{
  const data=JSON.parse(localStorage.getItem(STORE_KEY))
  if(data&&data.v===1&&Array.isArray(data.completadas))
   return new Set(data.completadas.filter(id=>idsValidos.has(id)))
 }catch{}
 return new Set()
}
function guardar(){
 try{localStorage.setItem(STORE_KEY,JSON.stringify({v:1,completadas:[...completadas]}))}catch{}
}
function el(tag,className,text){
 const n=document.createElement(tag)
 if(className)n.className=className
 if(text!=null)n.textContent=text
 return n
}
function plural(n,singular,plural_){return n===1?singular:plural_}
function aviso(texto){
 const n=$('#aviso')
 n.textContent=texto;n.classList.add('visible')
 clearTimeout(ocultarAviso)
 ocultarAviso=setTimeout(()=>n.classList.remove('visible'),2800)
}
function etiquetaTipo(d){return d.tipo==='zona'?'Mapa / zona':d.tipo==='habilidad'?'Habilidad':d.tipo}
function chipDesbloqueo(d,clase='abierto'){
 const c=el('span','chip '+clase+(d.tipo==='habilidad'?' skill':'')+(d.base?' base':''))
 c.append(el('b',null,etiquetaTipo(d)),document.createTextNode(d.nombre))
 if(d.detalle)c.title=d.detalle
 return c
}
function chipPendiente(d){
 const c=el('span','chip pendiente'+(d.tipo==='habilidad'?' skill':''))
 c.append(el('b',null,'Nivel '+d.nivelId),document.createTextNode(d.nombre))
 if(d.detalle)c.title=d.detalle
 return c
}
function chipFuturo(d){
 const c=el('span','chip futuro')
 c.append(el('b',null,'Futuro'),document.createTextNode(d.nombre))
 if(d.detalle)c.title=d.detalle
 return c
}
function formatoRespuestas(respuestas){
 if(!Array.isArray(respuestas)||!respuestas.length)return '—'
 return respuestas.map(r=>Array.isArray(r)?'todas: '+r.join(' + '):String(r)).join(' · ')
}

// --- Resumen, estado y niveles ------------------------------------------------

function renderResumen(){
 const e=estado,a=e.actual
 $('#resumen-nivel').textContent=e.todoCompleto?'Todos completados · '+a.nombre:'Nivel '+a.id+' · '+a.nombre
 $('#resumen-preguntas').textContent=e.totalHechas+' / '+e.totalPreguntas
 $('#resumen-niveles').textContent=e.nivelesCompletos+' / '+e.niveles.length
 $('#barra-total').style.width=(e.totalPreguntas?Math.round(100*e.totalHechas/e.totalPreguntas):0)+'%'
}

function renderEstado(){
 const e=estado
 $('#estado-actual').textContent=e.todoCompleto?'Todos los niveles completados':
  'Nivel actual: '+e.actual.id+' de '+e.niveles.length+' · '+e.actual.nombre
 const abierto=$('#estado-abierto');abierto.replaceChildren()
 if(!e.desbloqueados.length)abierto.append(el('span','nota','Nada todavía.'))
 for(const d of e.desbloqueados)abierto.append(chipDesbloqueo(d,'abierto'))
 const pend=$('#estado-pendiente');pend.replaceChildren()
 for(const d of e.pendientes)pend.append(chipPendiente(d))
 for(const d of e.futuro)pend.append(chipFuturo(d))
 if(!e.pendientes.length&&!e.futuro.length)pend.append(el('span','nota','Nada pendiente.'))
 const sig=$('#estado-siguiente');sig.replaceChildren()
 if(e.todoCompleto){
  sig.append('Has completado todos los niveles de esta versión light. Al completar el nivel 9 se abre todo el mapa. El siguiente nivel será el viaje al tiempo, todavía sin implementar. Quedan como ideas futuras: ')
  for(const d of DESBLOQUEOS_FUTUROS)sig.append(chipFuturo(d))
  return
 }
 const idx=e.niveles.findIndex(n=>n.id===e.actual.id)
 const next=e.niveles[idx+1]
 if(!next){
  sig.append('El nivel '+e.actual.id+' es el último de esta versión light. Al completarlo se abre todo el mapa y queda apuntado como siguiente nivel el viaje al tiempo, todavía sin implementar.')
  return
 }
 const falta=Math.max(0,e.actual.total-e.actual.hechas)
 sig.append('Al completar el nivel '+e.actual.id+' (faltan '+falta+' '+plural(falta,'pregunta','preguntas')+') se abre el nivel '+next.id+': ')
 sig.append(el('strong',null,next.nombre))
 sig.append(next.soloHabilidad?'. Ese nivel es solo de habilidad y desbloquea: ':'. Al llegar se desbloquea: ')
 for(const d of next.desbloqueos)sig.append(chipDesbloqueo(d,'abierto'))
}

function tarjetaPregunta(nivel,q,indice){
 const hecha=completadas.has(q.id)
 const art=el('article','pregunta'+(hecha?' completada':''))
 art.dataset.id=String(q.id)
 const head=el('div','pregunta-head')
 const left=el('div')
 left.append(el('div','pregunta-id','Pregunta '+(indice+1)+' de '+nivel.total+' · ID '+q.id))
 left.append(el('div','pregunta-meta',q.lugar+' · Dificultad '+q.dificultad+' · X '+q.coords[0]+' · Y '+q.coords[1]))
 head.append(left,el('span','estado-pill',hecha?'✓ Completada':'Pendiente'))
 art.append(head)
 art.append(el('p','enunciado',q.pregunta))
 let input=null
 if(hecha){
  const p=el('p','respuesta-correcta')
  p.append('✓ Respuesta: ',el('strong',null,q.respuesta_canonica))
  art.append(p)
 }else{
  const form=el('form','respuesta-form')
  form.autocomplete='off';form.noValidate=true
  input=el('input')
  input.type='text';input.name='respuesta';input.placeholder='Escribe tu respuesta…'
  input.autocomplete='off';input.spellcheck=false
  input.setAttribute('aria-label','Respuesta a la pregunta '+q.id)
  input.value=borradores.get(q.id)||''
  input.addEventListener('input',()=>{
   if(input.value.trim())borradores.set(q.id,input.value);else borradores.delete(q.id)
  })
  const btn=el('button',null,'Comprobar');btn.type='submit'
  form.append(input,btn)
  form.addEventListener('submit',ev=>{ev.preventDefault();responder(nivel,q,art,input)})
  art.append(form)
  const fb=el('p','feedback');fb.setAttribute('role','status');fb.setAttribute('aria-live','polite')
  art.append(fb)
 }
 const det=el('details','debug-q')
 det.append(el('summary',null,'Ver solución y datos de depuración'))
 const dl=el('dl')
 const add=(k,v)=>{
  dl.append(el('dt',null,k))
  const dd=el('dd');dd.textContent=v==null||v===''?'—':String(v);dl.append(dd)
 }
 add('Respuesta canónica',q.respuesta_canonica)
 add('Respuestas aceptadas',formatoRespuestas(q.respuestas))
 add('Opciones descartadas',(q.descartes||[]).length?q.descartes.join(' · '):'—')
 add('Pista 1',q.pista)
 add('Pista 2',q.pista2)
 add('Lugar',q.lugar)
 add('Coordenadas','X '+q.coords[0]+' · Y '+q.coords[1])
 add('Dificultad',q.dificultad)
 add('Orden original',q.orden)
 det.append(dl)
 const acciones=el('div','debug-actions')
 if(!hecha){
  const usar=el('button','secundario','Usar respuesta canónica');usar.type='button'
  usar.addEventListener('click',()=>{
   if(!input)return
   input.value=q.respuesta_canonica;borradores.set(q.id,q.respuesta_canonica)
   const fb=art.querySelector('.feedback');if(fb){fb.textContent='';fb.className='feedback'}
   input.focus();input.select()
  })
  acciones.append(usar)
 }else{
  const des=el('button','secundario','Desmarcar (depuración)');des.type='button'
  des.addEventListener('click',()=>{
   completadas.delete(q.id);borradores.delete(q.id);guardar();render()
   aviso('Pregunta '+q.id+' desmarcada.')
  })
  acciones.append(des)
 }
 det.append(acciones)
 art.append(det)
 return art
}

function renderNiveles(){
 const cont=$('#niveles');cont.replaceChildren()
 estado.niveles.forEach((n,idx)=>{
  const clases=['nivel']
  if(n.completa)clases.push('completa')
  if(!n.desbloqueado)clases.push('bloqueada')
  if(n.id===estado.actual.id&&!estado.todoCompleto)clases.push('actual')
  const sec=el('section',clases.join(' '))
  sec.id='nivel-'+n.id
  const head=el('div','nivel-head')
  const info=el('div','nivel-info')
  const idRow=el('div','nivel-id')
  idRow.append(el('span','etiqueta','Nivel '+n.id))
  idRow.append(el('span','tag '+(n.estado==='implantado'?'':'borrador'),n.estado==='implantado'?'Implantado en el juego':'Borrador de depuración'))
  if(n.id===estado.actual.id&&!estado.todoCompleto)idRow.append(el('span','tag actual','Nivel actual'))
  if(n.completa)idRow.append(el('span','tag ok','✓ Completado'))
  info.append(idRow)
  info.append(el('h2',null,n.nombre))
  info.append(el('p','nivel-zona','Zona / mapa: '+n.zona))
  head.append(info)
  const prog=el('div','progreso')
  prog.append(el('strong',null,n.hechas+' / '+n.total),el('span',null,'preguntas'))
  const bar=el('div','barra'),fill=el('i')
  fill.style.width=(n.total?Math.round(100*n.hechas/n.total):0)+'%'
  bar.append(fill);prog.append(bar)
  head.append(prog)
  sec.append(head)
  const dl=el('div','nivel-desbloqueos')
  dl.append(el('span',null,n.soloHabilidad?'Solo habilidad: ':'Al llegar aquí: '))
  for(const d of n.desbloqueos)dl.append(chipDesbloqueo(d,'abierto'))
  sec.append(dl)
  if(n.nota)sec.append(el('p','nivel-nota',n.nota))
  if(!n.desbloqueado){
   const prev=estado.niveles[idx-1]
   const falta=prev?Math.max(0,prev.total-prev.hechas):1
   const box=el('div','bloqueo')
   box.textContent=prev
    ?'🔒 Bloqueado. Completa el nivel '+prev.id+' ('+prev.hechas+'/'+prev.total+'); faltan '+falta+' '+plural(falta,'pregunta','preguntas')+' para abrirlo.'
    :'🔒 Bloqueado.'
   sec.append(box)
   cont.append(sec)
   return
  }
  if(n.completa){
   const next=estado.niveles[idx+1]
   sec.append(el('div','completa-aviso',next
    ?'✓ Nivel completado. El nivel '+next.id+' · '+next.nombre+' ya está abierto.'
    :'✓ Nivel completado. No hay más niveles en esta versión light.'))
  }
  const lista=el('div','preguntas')
  n.preguntas.forEach((id,i)=>{
   const q=byId.get(id)
   if(q)lista.append(tarjetaPregunta(n,q,i))
  })
  sec.append(lista)
  cont.append(sec)
 })
}

function renderDepuracion(){
 const sel=$('#salto');sel.replaceChildren()
 estado.niveles.forEach(n=>{
  const o=document.createElement('option')
  o.value=String(n.id);o.textContent='Nivel '+n.id+' · '+n.nombre+' ('+n.hechas+'/'+n.total+')'
  if(n.id===estado.actual.id)o.selected=true
  sel.append(o)
 })
}

function render(){
 estado=estadoLight([...completadas])
 renderResumen();renderEstado();renderNiveles();renderDepuracion()
}

// --- Respuesta y celebración --------------------------------------------------

function responder(nivel,q,art,input){
 const texto=input.value
 const fb=art.querySelector('.feedback')
 if(!texto.trim()){
  input.focus()
  if(fb){fb.textContent='Escribe una respuesta antes de comprobar.';fb.className='feedback error'}
  return
 }
 if(!comprobarRespuesta(q,texto)){
  if(fb){fb.textContent='✗ El validador no acepta esta respuesta. Prueba otra vez o abre «Ver solución y datos de depuración».';fb.className='feedback error'}
  art.classList.remove('fallo');void art.offsetWidth;art.classList.add('fallo')
  return
 }
 const antes=estado
 const nivelAntes=antes.niveles.find(n=>n.id===nivel.id)
 completadas.add(q.id);borradores.delete(q.id);guardar();render()
 const nivelDespues=estado.niveles.find(n=>n.id===nivel.id)
 if(nivelAntes&&!nivelAntes.completa&&nivelDespues&&nivelDespues.completa){
  const idx=estado.niveles.findIndex(n=>n.id===nivel.id)
  mostrarCelebracion(nivelDespues,estado.niveles[idx+1]||null)
 }else{
  const sec=$('#nivel-'+nivel.id)
  const pendiente=sec?.querySelector('.pregunta:not(.completada) input')
  if(pendiente&&(!window.matchMedia||window.matchMedia('(pointer:fine)').matches))pendiente.focus({preventScroll:true})
 }
}

function lanzarConfeti(){
 const fiesta=$('#fiesta');fiesta.replaceChildren()
 const colores=['#ffcf70','#1d6b52','#a53d32','#2c6fa8','#f0913a','#8b5fbf']
 for(let i=0;i<30;i++){
  const c=el('i','confeti')
  c.style.left=(Math.random()*100)+'%'
  c.style.background=colores[i%colores.length]
  c.style.animationDelay=(Math.random()*.55)+'s'
  c.style.animationDuration=(1.5+Math.random()*.8)+'s'
  fiesta.append(c)
 }
}

function mostrarCelebracion(nivel,siguiente){
 const dlg=$('#celebracion')
 $('#celebra-eyebrow').textContent='Nivel '+nivel.id+' completado · '+nivel.nombre
 $('#celebra-titulo').textContent=siguiente?'¡Bien! Ya puedes ver el nivel '+siguiente.id:'¡Has completado todos los niveles!'
 const texto=$('#celebra-texto');texto.replaceChildren()
 const cont=$('#celebra-desbloqueos');cont.replaceChildren()
 const ver=$('#celebra-ver'),cerrar=$('#celebra-cerrar')
 if(siguiente){
  texto.append('Has respondido las '+nivel.total+' preguntas del nivel '+nivel.id+' ('+nivel.nombre+'). ')
  if(siguiente.soloHabilidad){
   texto.append('El nivel '+siguiente.id+' es un nivel de habilidad: se desbloquea lo siguiente.')
  }else{
   texto.append('Se abre el nivel '+siguiente.id+': '+siguiente.nombre+(siguiente.zona&&siguiente.zona!==siguiente.nombre?' ('+siguiente.zona+')':'')+'. Al llegar se desbloquea:')
  }
  for(const d of siguiente.desbloqueos)cont.append(chipDesbloqueo(d,'abierto'))
  ver.hidden=false;ver.textContent='Ver el nivel '+siguiente.id
  dlg.dataset.destino=String(siguiente.id)
  cerrar.hidden=false;cerrar.textContent='Seguir aquí'
 }else{
  texto.append('Has respondido las '+nivel.total+' preguntas del nivel '+nivel.id+' y los '+estado.niveles.length+' niveles de esta versión light están completos. En el juego 3D se abre todo el mapa. El siguiente nivel será el viaje al tiempo, todavía sin implementar; la máquina de teletransporte sigue apuntada como idea futura.')
  ver.hidden=false;ver.textContent='Ver mi estado'
  dlg.dataset.destino='0'
  cerrar.hidden=true
 }
 lanzarConfeti()
 if(typeof dlg.showModal==='function')dlg.showModal();else dlg.setAttribute('open','')
 ver.focus()
}

function cerrarCelebracion(){
 const dlg=$('#celebracion')
 if(typeof dlg.close==='function')dlg.close();else dlg.removeAttribute('open')
}
function irDesdeCelebracion(){
 const dlg=$('#celebracion')
 const destino=Number(dlg.dataset.destino||0)
 cerrarCelebracion()
 if(destino>0){
  const sec=$('#nivel-'+destino)
  if(sec){
   sec.scrollIntoView({behavior:'smooth',block:'start'})
   setTimeout(()=>sec.querySelector('.pregunta:not(.completada) input')?.focus({preventScroll:true}),380)
  }
 }else{
  $('#estado').scrollIntoView({behavior:'smooth',block:'start'})
 }
}

// --- Arranque -----------------------------------------------------------------

function iniciar(){
 $('#celebracion').addEventListener('close',()=>$('#fiesta').replaceChildren())
 $('#celebracion').addEventListener('click',ev=>{if(ev.target===$('#celebracion'))cerrarCelebracion()})
 $('#celebra-cerrar').addEventListener('click',cerrarCelebracion)
 $('#celebra-ver').addEventListener('click',irDesdeCelebracion)
 $('#salto').addEventListener('change',ev=>{
  const id=Number(ev.target.value)
  const idx=estado.niveles.findIndex(n=>n.id===id)
  if(idx<0)return
  for(let i=0;i<idx;i++)for(const qid of estado.niveles[i].preguntas)completadas.add(qid)
  guardar();render()
  aviso('Nivel '+id+' abierto para depurar; los niveles anteriores quedan marcados como completados.')
  $('#nivel-'+id)?.scrollIntoView({behavior:'smooth',block:'start'})
 })
 $('#completar-todo').addEventListener('click',()=>{
  for(const n of NIVELES_LIGHT)for(const id of n.preguntas)completadas.add(id)
  guardar();render();aviso('Todas las preguntas marcadas como completadas (depuración).')
 })
 $('#reiniciar').addEventListener('click',()=>{
  if(typeof confirm==='function'&&!confirm('¿Borrar todo el progreso de la versión light?'))return
  completadas=new Set();borradores.clear()
  try{localStorage.removeItem(STORE_KEY)}catch{}
  guardar();render();aviso('Progreso reiniciado.')
  window.scrollTo({top:0,behavior:'smooth'})
 })
 render()
}

iniciar()
