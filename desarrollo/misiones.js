import {stories} from './historias.js'
// Cada destino se sitúa en una celda transitable. La esparraguera crece en
// la cuneta contigua. El jugador puede recogerla sin salir del camino.
export const bunch=6,sale=6,price=2
export const patches=[
 [256,26,254.85,26],[260,34,261.25,34],[263,42,261.35,42],
 [261.5,51,259.85,51],[263,59,261.8,59],[272,64,273.18,64],
 [270.5,72,269.35,72],[272,84,273.2,84]
].map(([u,v,x,z],i)=>({id:i,place:['Espárragos · '+(i+1),u,v],x,z}))
export const buyer={name:'Lola',place:['Lola · Frutería del mercado',-26.5,-63.5],x:-25,z:-64,shirt:0x9b442f}
export const shops=[
 {name:'Carmen',place:['Nuestra Señora de la Paz',-20,-145],x:-17.95,z:-145,shirt:0x166a64,address:'San Juan, 14'},
 {name:'Rafael',place:['Sobrina de las Trejas',17.5,10],x:19.1,z:10,shirt:0x703046,address:'Plaza de España, 3'}
]
export const traders=[buyer,...shops]
export const errands=[...traders,...patches]
export const errandAt=place=>place&&errands.find(item=>item.place===place)
export const neighbours=[
 ['Inés','¿Conoces el camino del castillo? En las dos cunetas asoman espárragos. Busca los rombos verdes.'],
 ['Paco','Si juntas seis espárragos, ya tienes una maceta. Lola te la compra en la Plaza de Abastos.'],
 ['María','Para comprar alfajores tienes Nuestra Señora de la Paz en San Juan y Sobrina de las Trejas en la Alameda.'],
 ['Manuel','A Lola la verás con un delantal en el patio del mercado. Entra por la verja de San Juan.'],
 ['Ana','Sube al castillo con la mochila vacía y vuelve con una buena maceta. Yo empiezo por la primera curva.'],
 ['Juan','Yo me guardaría un par de euros para un alfajor al volver. ¿Te marco las pastelerías?'],
 ['Rosario','¿Vas por espárragos? Cuando veas el rombo verde, acércate a la mata y pulsa Recoger.'],
 ['Pepe','Las flechas del suelo te llevan al siguiente recado. Puedes cambiar de destino en Misiones.'],
 ['Rosa','Lola anda por el patio. Si le traes una maceta entera, te paga seis euros.'],
 ['José','¿Ya has vendido la maceta? Con lo que te da Lola te llega para tres alfajores.']
]

// El saldo se deduce de los intercambios completados, también al recargar.
export function inventory(){
 const key='medina.recados.1',picked=new Set()
 let sold=0,bought=0
 try{
  const data=JSON.parse(localStorage.getItem(key))
  if(data&&Number.isSafeInteger(data.sold)&&data.sold>=0&&Number.isSafeInteger(data.sold*sale)
    &&Number.isSafeInteger(data.bought)&&data.bought>=0&&data.bought*price<=data.sold*sale
    &&Array.isArray(data.picked)&&data.picked.length<=bunch&&data.picked.every(i=>Number.isInteger(i)&&patches[i])){
   sold=data.sold;bought=data.bought;data.picked.forEach(i=>picked.add(i))
  }
 }catch{} // El almacenamiento de archivos locales puede estar desactivado.
 function save(){
  try{localStorage.setItem(key,JSON.stringify({sold,bought,picked:[...picked]}))}catch{}
  return true
 }
 return {
  get count(){return picked.size},get sold(){return sold},get bought(){return bought},
  get cash(){return sold*sale-bought*price},
  available:p=>picked.size<bunch&&!picked.has(p.id),
  pick(p){
   if(!patches.includes(p)||!this.available(p))return false
   picked.add(p.id);return save()
  },
  sell(){
   if(picked.size!==bunch)return false
   picked.clear();sold++;return save()
  },
  buy(){
   if(this.cash<price)return false
   bought++;return save()
  },
  reset(){picked.clear();sold=bought=0;save()}
 }
}

// Cuaderno de misiones. Las misiones nuevas se añaden a este array y el
// cuaderno las coloca solas; el cupo evita abrir demasiadas a la vez.
export const MAX_OPEN_MISSIONS=3
export const MISSIONS=[
 {
  id:'recado-lola',order:1,title:'El recado de Lola',zone:'Plaza de Abastos',
  summary:'Lola necesita seis espárragos del camino del castillo para su frutería.',
  reward:'Desbloquea la misión 2 · El paseo del fotógrafo.',
  steps:[{type:'errand',name:'Espárragos y maceta',
   hint:'Los espárragos crecen junto al camino del castillo. Cuando reúnas seis, lleva la maceta a Lola, en el patio de la Plaza de Abastos.'}]
 },
 {
  id:'postales',order:2,title:'El paseo del fotógrafo',zone:'Belén y la Mayor',
  requires:'recado-lola',
  summary:'Visita dos miradores para descubrir Medina con calma y ver sus encuadres en primera persona.',
  reward:'Desbloquea la misión 3 · Visita iglesias.',
  steps:[
   {type:'visit',name:'Vista de Belén',place:'Vista de Belén · Iglesia Mayor',
    hint:'Busca «Vista de Belén» en el mapa (M) y elige Paseo automático.'},
   {type:'visit',name:'Portada de la Iglesia Mayor',place:'Portada de la Iglesia Mayor',
    hint:'Busca «Portada» en el mapa (M) y elige Paseo automático.'}
  ]
 },
 {
  id:'visita-iglesias',order:3,title:'Visita iglesias',zone:'Victoria, Santiago y la Mayor',
  requires:'postales',
  summary:'Visita las tres iglesias con modelo propio de Medina Sidonia: la Victoria, Santiago el Mayor y la Mayor de Santa María la Coronada.',
  reward:'Título: Peregrino de Medina.',
  steps:[
   {type:'visit',name:'Iglesia de la Victoria',place:'Iglesia de la Victoria',
    hint:'Busca «Iglesia de la Victoria» en el mapa (M) y elige Paseo automático.'},
   {type:'visit',name:'Iglesia de Santiago el Mayor',place:'Iglesia de Santiago',
    hint:'Busca «Iglesia de Santiago» en el mapa (M) y elige Paseo automático.'},
   {type:'visit',name:'Iglesia Mayor de Santa María la Coronada',place:'Portada de la Iglesia Mayor',
    hint:'Busca «Portada» en el mapa (M) y elige Paseo automático.'}
  ]
 }
]
for(const m of stories){
 m.order=MISSIONS.length+1
 for(const step of m.steps)if(step.type==='ask')step.place=traders.find(t=>t.name===step.person).place[0]
 MISSIONS.push(m)
}
const missionKey='medina.misiones.1'

// Progreso persistente e independiente de la mochila y de la posición.
export function missionStore(){
 const completed=new Set(),progress={},heard=new Set(),active=new Set()
 const find=id=>MISSIONS.find(m=>m.id===id)
 const openMain=m=>!m.question&&!completed.has(m.id)&&(!m.requires||completed.has(m.requires))
 const slots=()=>MAX_OPEN_MISSIONS-MISSIONS.filter(openMain).length-active.size
 try{
  const data=JSON.parse(localStorage.getItem(missionKey))
  if(data&&data.v===1&&Array.isArray(data.completed)){
   for(const id of data.completed)if(find(id))completed.add(id)
   if(Array.isArray(data.heard))for(const id of data.heard){
    if(find(id)?.question&&!completed.has(id))heard.add(id)
   }
   if(Array.isArray(data.active))for(const id of data.active){
    if(heard.has(id)&&slots()>0)active.add(id)
   }
   if(data.progress&&typeof data.progress==='object')for(const [id,n] of Object.entries(data.progress)){
    const m=find(id)
    if(m&&(heard.has(id)||openMain(m))&&Number.isInteger(n)&&n>=0&&n<m.steps.length)progress[id]=n
   }
  }
 }catch{}
 function save(){
  try{localStorage.setItem(missionKey,JSON.stringify({v:1,completed:[...completed],progress,heard:[...heard],active:[...active]}))}catch{}
 }
 return {
  has:id=>completed.has(id),
  count:()=>completed.size,
  progress:id=>progress[id]||0,
  unlocked:m=>completed.has(m.id)||openMain(m)||active.has(m.id),
  heard:id=>heard.has(id),
  slots,
  hear(id){
   if(!find(id)?.question||completed.has(id)||heard.has(id))return false
   heard.add(id);save();return true
  },
  start(id){
   if(!heard.has(id)||active.has(id)||slots()<=0)return false
   active.add(id);save();return true
  },
  pause(id){
   if(!active.delete(id))return false
   save();return true
  },
  setProgress(id,n){
   const m=find(id)
   if(!m||completed.has(id)||!this.unlocked(m)||!Number.isInteger(n)||n<0||n>=m.steps.length)return false
   progress[id]=n;save();return true
  },
  complete(id){
   const m=find(id)
   if(!m||completed.has(id)||!this.unlocked(m)||this.progress(id)!==m.steps.length-1)return false
   completed.add(id);active.delete(id);heard.delete(id);delete progress[id];save();return true
  },
  reset(){completed.clear();heard.clear();active.clear();for(const k in progress)delete progress[k];save()}
 }
}
export function missionPoint(step,resolvePlace){
 if(Array.isArray(step.point))return step.point
 const p=resolvePlace&&resolvePlace(step.place)
 return p?[p[1],p[2]]:null
}
// Devuelve los cambios para avisar por pantalla. Solo procesa un objetivo
// por llamada para que una misión recién desbloqueada no se complete sola.
export function updateMissions({store,x,z,bag,resolvePlace}){
 if(!store.has('recado-lola')&&bag.sold>0){
  store.complete('recado-lola')
  return [{kind:'complete',id:'recado-lola'}]
 }
 for(const m of MISSIONS){
  if(store.has(m.id)||!store.unlocked(m))continue
  const steps=m.steps||[],i=store.progress(m.id),step=steps[i]
  if(!step||step.type!=='visit')continue
  const pt=missionPoint(step,resolvePlace)
  if(!pt)continue
  if(Math.hypot(x-pt[0],z-pt[1])<=(step.radius??2.6)){
   if(i+1>=steps.length){store.complete(m.id);return [{kind:'complete',id:m.id}]}
   store.setProgress(m.id,i+1);return [{kind:'step',id:m.id,step:i+1}]
  }
 }
 return []
}

// El diario y los diálogos llaman al mismo planificador que el callejero.
export function createJournal({$,bag,missions,resolvePlace,goMission,progress,nextPatch,travel,finish,ring,pause}){
 const panel=$('journal')
 function close(){
  panel.close();$('missions').focus({preventScroll:true})
 }
 function show(label,title,text,options){
  pause()
  $('speaker').textContent=label;$('chapter').textContent=title;$('story').textContent=text
  $('purse').textContent=bag.count+'/'+bunch+' espárragos   ·   '+bag.cash+' €   ·   '+bag.bought+' alfajor'+(bag.bought===1?'':'es')
  const buttons=$('choices')
  buttons.replaceChildren()
  for(const [name,fn,opt={}] of options){
   const b=document.createElement('button')
   b.textContent=name
   if(opt.html)b.innerHTML=opt.html
   if(opt.className)b.className=opt.className
   if(opt.disabled)b.disabled=true
   b.onclick=fn;buttons.append(b)
  }
  if(!panel.open)panel.showModal()
  panel.scrollTop=0
  const first=[...buttons.children].find(b=>!b.disabled)
  ;(first||buttons.children[0])?.focus({preventScroll:true})
 }
 function route(label,item){
  return [label,()=>{close();travel(item?.place)}]
 }
 function gather(){
  return bag.count===bunch?route('Vender la maceta · Ir a ver a Lola',buyer):
   route('Buscar espárragos · '+bag.count+' de '+bunch,nextPatch())
 }
 function quickGather(){
  const item=bag.count===bunch?buyer:nextPatch()
  close();travel(item?.place)
 }
 function bakeries(){
  return shops.map(shop=>route(shop.place[0]+' · '+shop.address.replace(', ', ', '),shop))
 }
 function shopList(){
  show('Recado   /   Alfajores de Medina','Elige una pastelería',
   'Cada alfajor cuesta '+price+' €. Te marco el camino hasta el mostrador. Allí pulsa Hablar para comprar.',
   [...bakeries(),['Volver a misiones',menu]])
 }
 function missionStatus(m){
  if(missions.has(m.id))return 'completed'
  if(missions.unlocked(m))return 'available'
  return missions.heard(m.id)?'saved':'locked'
 }
 function current(m){return m.steps[missions.progress(m.id)]}
 function objective(m){
  const step=current(m)
  return step.type==='ask'?'Habla con '+step.person+' · '+step.place:'Investiga en '+step.place
 }
 function showStory(m){
  const done=missions.has(m.id),active=!done&&missions.unlocked(m)
  const n=done?m.steps.length:missions.progress(m.id)+1
  const lines=[m.summary],options=[]
  if(done)lines.push(m.ending,'Recuerdo · '+m.reward)
  else{
   lines.push(...m.steps.slice(0,n).map((s,i)=>(i+1)+'. '+s.hint))
   lines.push(objective(m)+' · Pulsa '+(current(m).type==='ask'?'Hablar':'Investigar')+' al llegar.')
   if(active){
    options.push(['Ir al objetivo',()=>{close();goMission(m)}],
     ['Dejar para después',()=>{finish({place:resolvePlace(current(m).place)});missions.pause(m.id);menu()}])
   }else if(missions.slots()>0){
    options.push([n>1?'Retomar la misión':'Aceptar la misión',()=>{if(missions.start(m.id))ring();showStory(m)}])
   }else lines.push('Ya tienes tres misiones en curso. Esta pista queda anotada. Termina una o déjala para después en el cuaderno.')
  }
  options.push(['Volver a misiones',menu])
  show(done?'Historia resuelta':active?'En curso · Pista '+n:'Rumor anotado',m.title,lines.join('\n\n'),options)
 }
 function advance(m,step){
  if(missionStatus(m)!=='available'||current(m)!==step)return
  const next=missions.progress(m.id)+1
  const person=traders.find(t=>t.name===step.person)
  finish(person||{place:resolvePlace(step.place)})
  ring()
  if(next===m.steps.length){
   missions.complete(m.id)
   show('Misión completada · '+m.title,m.reward,m.ending,
    [...(person?questions(person):[]),['Ver misiones',menu],['Seguir paseando',close]])
  }else{
   missions.setProgress(m.id,next)
   show((step.person||step.place)+' · Nueva pista',m.title,current(m).hint,
    [['Ir al objetivo',()=>{close();goMission(m)}],['Repasar las pistas',()=>showStory(m)],
     ...(person?[['Seguir hablando con '+person.name,()=>talk(person)]]:[]),['Seguir paseando',close]])
  }
 }
 function investigate(clues){
  if(clues.length===1)return inspect(clues[0])
  show('Pistas en este lugar','¿Qué quieres investigar?','Tienes varias historias abiertas aquí.',
   clues.map(m=>[m.title,()=>inspect(m)]))
 }
 function inspect(m,retry=false){
  if(missionStatus(m)!=='available'||current(m).type!=='inspect')return
  const step=current(m)
  const options=step.options.map((label,i)=>[label,()=>i===step.correct?advance(m,step):inspect(m,true)])
  show('Investigar · '+step.place,m.title,step.text+(retry?'\n\n'+step.retry:''),
   [...options,['Volver a mirar',close],['Repasar las pistas',()=>showStory(m)]])
 }
 function questions(person){
  const source=person.name??person.index%3
  const name=person.name??neighbours[person.index%neighbours.length][0]
  const options=[]
  for(const m of stories){
   const step=current(m)
   if(missionStatus(m)==='available'&&step.type==='ask'&&step.person===name){
    options.push([step.action,()=>advance(m,step),{className:'lead'}])
   }
  }
  for(const m of stories){
   if(m.source!==source||missionStatus(m)!=='locked')continue
   options.push([m.question,()=>{
    missions.hear(m.id)
    const accept=missions.slots()>0
    show(name+' · Rumor anotado',m.title,m.summary+'\n\n'+current(m).hint+
     (accept?'':'\n\nYa tienes tres misiones en curso. La pista queda en el cuaderno.'),
     [...(accept?[['Aceptar la misión',()=>{if(missions.start(m.id))ring();showStory(m)}]]:[]),
      ['Seguir hablando con '+name,()=>talk(person)],['Ver misiones',menu]])
   },{className:'question'}])
  }
  return options
 }
 function missionObjective(m){
  if(m.id==='recado-lola'){
   if(bag.sold>0)return {text:'Completada',hint:''}
   if(bag.count<bunch)return {text:'Recoge espárragos · '+bag.count+'/'+bunch,
    hint:m.steps[0].hint}
   return {text:'Vende la maceta a Lola en la Plaza de Abastos',
    hint:'Entra al mercado por San Juan y busca a Lola en el patio.'}
  }
  const i=missions.progress(m.id),step=m.steps&&m.steps[i]
  if(!step)return {text:'Completada',hint:''}
  return {text:step.name+(m.steps.length>1?' · paso '+(i+1)+' de '+m.steps.length:''),hint:step.hint||''}
 }
 function showMission(m){
  const status=missionStatus(m),objective=missionObjective(m),lines=[m.summary,'']
  if(m.steps&&m.steps[0].type==='visit')m.steps.forEach((step,i)=>{
   const done=missions.has(m.id)||i<missions.progress(m.id)
   lines.push((done?'✓':'○')+' '+(i+1)+'. '+step.name)
  })
  lines.push('Objetivo: '+objective.text)
  if(objective.hint)lines.push('Pista: '+objective.hint)
  lines.push('Recompensa: '+m.reward)
  if(status==='completed')lines.push('','Misión completada.')
  const options=[]
  if(status==='available')options.push(['Ir al objetivo',()=>{close();goMission(m)}])
  options.push(['Volver a misiones',menu])
  show('Misión '+m.order+' · '+m.zone,m.title,lines.join('\n'),options)
  const visit=m.steps&&m.steps[0].type==='visit'
  const stepsDone=visit?(missions.has(m.id)?m.steps.length:missions.progress(m.id))+'/'+m.steps.length:'recado'
  $('purse').textContent='Estado: '+(status==='completed'?'completada':status==='available'?'disponible':'bloqueada')+
   '   ·   Progreso: '+stepsDone
 }
 function menu(){
  const {seals}=progress(),total=MISSIONS.length,done=missions.count()
  const hidden=stories.filter(m=>missionStatus(m)==='locked').length
  const available=MISSIONS.filter(m=>missionStatus(m)==='available').length
  const summary='Llevas '+done+' de '+total+' misiones completadas. '+(hidden?
   'Habla con distintos vecinos y comerciantes. Te quedan '+hidden+(hidden===1?' historia por descubrir.':' historias por descubrir.'):
   done===total?'¡Has resuelto todas las historias de Medina!':'Has descubierto todas las historias del barrio.')
  const tasks=[]
  for(const status of ['available','saved','locked','completed'])for(const m of MISSIONS){
   if(missionStatus(m)!==status||(m.question&&status==='locked'))continue
   const prev=MISSIONS.find(q=>q.id===m.requires)
   const detail=status==='completed'?'Completada · '+(m.question?m.reward:m.zone):
    status==='saved'?'Para después · '+objective(m):
    status==='available'?(m.question?objective(m):missionObjective(m).text):
    'Bloqueada · Completa la misión '+prev.order
   const label='Misión '+m.order+' · '+m.title+' — '+detail
   const html='<span class="mission-num">'+(status==='completed'?'✓':m.question?'?':m.order)+'</span>'+
    '<span class="mission-body"><strong>'+m.title+'</strong><small>'+detail+'</small></span>'
   tasks.push([label,()=>{if(status!=='locked')m.question?showStory(m):showMission(m)},
    {html,className:'mission-card '+status,disabled:status==='locked'}])
  }
  tasks.push(['Buscar espárragos · '+bag.count+'/'+bunch,quickGather,{className:'mission-quick'}])
  tasks.push(['Comprar alfajores · '+price+' €',shopList,{className:'mission-quick'}])
  if(seals<5)tasks.push(['Tutorial · Los cinco sellos · '+seals+'/5',()=>{close();travel(null)},{className:'mission-quick'}])
  else tasks.push(['Tutorial completado · 5/5 sellos',close,{className:'mission-quick'}])
  show('Medina Sidonia · Cuaderno de misiones','Misiones',summary,tasks)
  $('purse').innerHTML='<div class="mission-summary"><span><b>'+done+'/'+total+'</b> misiones completadas</span>'+
   '<span>'+available+'/'+MAX_OPEN_MISSIONS+' en curso</span></div>'+
   '<div class="mission-bar" aria-hidden="true"><i style="width:'+(total?Math.round(100*done/total):0)+'%"></i></div>'
 }
 function talk(person){
  const topics=questions(person)
  if(person===buyer){
   const full=bag.count===bunch,left=bunch-bag.count
   show('Plaza de Abastos   /   Frutería','Lola',full?
    '¡Qué buena maceta! Te doy '+sale+' € por los '+bunch+' espárragos. ¿Hacemos trato?':
    'Te compro la maceta entera por '+sale+' €. '+(left===1?'Te falta un espárrago.':'Te faltan '+left+' espárragos.')+' Búscalos junto al camino del castillo.',
    [...topics,full?['Vender la maceta   +'+sale+' €',()=>{
     if(!bag.sell())return
     finish(buyer);ring()
     show('Venta   /   +'+sale+' €','¡Maceta vendida!',
      'Gracias, me vienen de maravilla para el revuelto. Si te apetece un alfajor, ¿a qué pastelería vas a ir?',bakeries())
    }]:gather(),['Preguntar por los alfajores',shopList]])
  }else if(shops.includes(person)){
   const canBuy=bag.cash>=price
   show(person.place[0],person.name,canBuy?
    '¡Buenas! Son '+price+' € por alfajor. ¿Te envuelvo uno?':
    'El alfajor cuesta '+price+' €. Si necesitas dinero, Lola compra macetas de espárragos en la Plaza de Abastos.',
    [...topics,canBuy?['Comprar un alfajor   −'+price+' €',()=>{
     if(!bag.buy())return
     finish(person);ring()
     show('Compra   /   −'+price+' €','¡Que lo disfrutes!',
      'Te llevas un alfajor de '+person.place[0]+'. Te quedan '+bag.cash+' €.',
      [...(bag.cash>=price?[['Pedir otro',()=>talk(person)]]:[]),['Ver misiones',menu]])
    }]:gather(),['Preguntar por la otra pastelería',shopList]])
  }else{
   const [name,hint]=neighbours[person.index%neighbours.length]
   show('Conversación   /   '+person.street,name,hint,[...topics,gather(),['¿Dónde venden alfajores?',shopList],['Ver misiones',menu]])
  }
 }
 $('missions').onclick=menu;$('dismiss').onclick=close
 return {menu,talk,investigate,close,get open(){return !!panel.open}}
}
