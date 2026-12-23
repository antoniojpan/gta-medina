import {PREGUNTAS} from './preguntas.js'
import {CIUDADANOS,FRASES} from './ciudadanos.js'
export {PREGUNTAS}

// ---------------------------------------------------------------------------
// Recados de siempre: espárragos, maceta, Lola y las dos pastelerías.
// ---------------------------------------------------------------------------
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
 ['Inés','¿Conoces el camino del castillo? En las cunetas crecen espárragos silvestres.'],
 ['Paco','Con seis espárragos se hace una buena maceta; Lola la compra en la Plaza de Abastos.'],
 ['María','Para alfajores, Nuestra Señora de la Paz en San Juan y Sobrina de las Trejas en la Alameda.'],
 ['Manuel','A Lola la verás con delantal en el patio del mercado, junto a la verja de San Juan.'],
 ['Ana','Subir al castillo temprano es un gusto; yo suelo ir por la primera curva.'],
 ['Juan','Un alfajor de vez en cuando no viene mal; yo guardo unos euros para el paseo.'],
 ['Rosario','Si vas por espárragos, fíjate bien en las cunetas del camino.'],
 ['Pepe','Cada recado te lleva a un rincón distinto del pueblo.'],
 ['Rosa','Lola es muy apañada; si le llevas una maceta entera, te paga seis euros.'],
 ['José','Con lo que da Lola por una maceta te llega para unos cuantos alfajores.']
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
 }catch{}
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
  reset(){picked.clear();sold=bought=0;save()},
  snapshot(){return {sold,bought,picked:[...picked]}},
  restore(data){
   if(!data||!Number.isSafeInteger(data.sold)||data.sold<0||!Number.isSafeInteger(data.bought)
     ||data.bought<0||!Array.isArray(data.picked))return false
   picked.clear();for(const i of data.picked)if(Number.isInteger(i)&&patches[i])picked.add(i)
   sold=data.sold;bought=data.bought;save();return true
  }
 }
}

// ---------------------------------------------------------------------------
// Respuestas cortas: normalización, números en palabra y tolerancia razonable.
// ---------------------------------------------------------------------------
const UNITS={cero:0,uno:1,un:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,
 once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,
 veinte:20,veintiuno:21,veintiun:21,veintiuna:21,veintidos:22,veintitres:23,veinticuatro:24,
 veinticinco:25,veintiseis:26,veintisiete:27,veintiocho:28,veintinueve:29}
const TENS={treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90}
const HUNDREDS={cien:100,ciento:100,doscientos:200,doscientas:100*2,trescientos:300,trescientas:300,
 cuatrocientos:400,cuatrocientas:400,quinientos:500,quinientas:500,seiscientos:600,seiscientas:600,
 setecientos:700,setecientas:700,ochocientos:800,ochocientas:800,novecientos:900,novecientas:900}

export function normalizar(value){
 return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  .replace(/(\d)[.,](\d{3})(?!\d)/g,'$1$2')
  .replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ')
}
function stripArticle(s){return s.replace(/^(el|la|los|las|un|una|unos|unas|de|del)\s+/,'')}
function palabrasNumero(text){
 const tokens=normalizar(text).split(' ').filter(Boolean)
 if(!tokens.length)return null
 let total=0,current=0,seen=false
 for(const token of tokens){
  if(token in UNITS){current+=UNITS[token];seen=true}
  else if(token in TENS){current+=TENS[token];seen=true}
  else if(token in HUNDREDS){current+=HUNDREDS[token];seen=true}
  else if(token==='mil'){current=(current||1)*1000;total+=current;current=0;seen=true}
  else if(token==='millon'||token==='millones'){current=(current||1)*1000000;total+=current;current=0;seen=true}
  else if(token==='y')continue
  else return null
 }
 return seen?total+current:null
}
function aNumero(text){
 const t=normalizar(text)
 if(/^\d+$/.test(t))return Number(t)
 return palabrasNumero(t)
}
function distancia(a,b){
 if(a===b)return 0
 if(!a.length)return b.length
 if(!b.length)return a.length
 let prev=Array.from({length:b.length+1},(_,i)=>i)
 for(let i=1;i<=a.length;i++){
  const row=[i]
  for(let j=1;j<=b.length;j++)
   row[j]=Math.min(prev[j]+1,row[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1))
  prev=row
 }
 return prev[b.length]
}
function tolerancia(len){return len<=4?0:len<=7?1:len<=12?2:3}
function igualTexto(a,b){
 const x=normalizar(a),y=normalizar(b)
 if(!x||!y)return false
 if(x===y||stripArticle(x)===stripArticle(y))return true
 const nx=aNumero(x),ny=aNumero(y)
 if(nx!==null&&ny!==null)return nx===ny
 const xx=stripArticle(x),yy=stripArticle(y)
 if(xx===yy)return true
 if(xx.length<4||yy.length<4)return false
 const max=Math.max(xx.length,yy.length),min=Math.min(xx.length,yy.length)
 if(min/max<.72)return false
 return distancia(xx,yy)<=tolerancia(max)
}
function numerosEnTexto(texto){
 const t=normalizar(texto),out=[]
 for(const token of t.split(' '))if(/^\d+$/.test(token))out.push(Number(token))
 const total=palabrasNumero(t)
 if(total!==null)out.push(total)
 // Números compuestos dentro de una frase ("entre 1810 y 1812", "siglo xix").
 for(const m of t.matchAll(/\b\d+\b/g))out.push(Number(m[0]))
 const seq=t.split(/\s+/);let i=0
 while(i<seq.length){
  for(let n=Math.min(6,seq.length-i);n>=1;n--){
   const v=palabrasNumero(seq.slice(i,i+n).join(' '))
   if(v!==null){out.push(v);i+=n-1;break}
  }
  i++
 }
 return [...new Set(out)]
}
function parteEnTexto(texto,parte){
 const input=normalizar(texto),target=normalizar(parte)
 if(!input||!target)return false
 if(input.includes(target))return true
 const inputWords=input.split(' '),targetWords=target.split(' ')
 const targetNum=aNumero(target)
 if(targetNum!==null&&numerosEnTexto(input).includes(targetNum))return true
 if(targetWords.length===1){
  return inputWords.some(w=>w.length>=4&&distancia(w,target)<=tolerancia(Math.max(w.length,target.length)))
 }
 for(let i=0;i+targetWords.length<=inputWords.length;i++){
  const slice=inputWords.slice(i,i+targetWords.length).join(' ')
  if(igualTexto(slice,target))return true
 }
 return false
}
export function comprobarRespuesta(pregunta,texto){
 if(!pregunta||!String(texto??'').trim())return false
 for(const opcion of pregunta.respuestas||[]){
  if(Array.isArray(opcion)){
   if(opcion.length&&opcion.every(parte=>parteEnTexto(texto,parte)))return true
  }else if(igualTexto(texto,opcion))return true
 }
 return false
}

// ---------------------------------------------------------------------------
// Reparto estable de quién pregunta y quién da la pista.
// ---------------------------------------------------------------------------

const ZONAS={
 'Ayuntamiento':[18,46],'La Alameda':[-7,-23],'Plaza de Abastos':[-27,-62.5],
 'Portada de la Iglesia Mayor':[151.9,-161.7],'Plaza de la Iglesia Mayor':[160,-139],
 'Iglesia de Santiago':[-184.19,-254.81],'Plazuela de Santiago':[-209.83,-262.03],
 'Patio de Santiago':[-184.59,-261.85],'Campanario de Santiago':[-151.5,-254.6],
 'Iglesia de la Victoria':[-13.5,-182.5],'Monasterio de San Cristóbal y Santa Rita':[-15,-118],
 'Arco de Belén':[128.5,-79],'Vista de Belén · Iglesia Mayor':[128.5,-79],
 'Arco de la Pastora':[-57.5,-389],'Fuente Salada':[-89,-414],'El Show de Tapas':[-99,-427],
 'Escalera de las Caballerizas del Duque':[103.5,6.5],'Calle Atahona':[45.5,-97],
 'Calle San Juan':[2,-60],'Calle Musulmanes':[109,119],'Plaza del Punto':[-116.06,-483.82],
 'Gasolinera Moeve':[-124,-483],'Pabellón Barucio Caropo':[-238.5,-1001.5],
 'El castillo':[271,78],'Calle Cilla':[128,-82],'Calle Álamo':[-67,-331],
 'Calle Ortega':[-158,-261],'Calle Herrete':[-162,-257],'Calle Torreón':[-210,-260],
 'Calle Doctor Thebussem':[-8,-221],'Plaza de España':[-1,-33],'Plaza de la Libertad':[20,80],
 'Calle Comedias':[141,-20],'Calle Romanos':[120,110],
 'Calle Ducado de Medina-Sidonia':[238,-143],'Calle Misericordia':[196,-229],
 'Calle Cuna':[132,-182],'Paseo de la Feria':[-205,-1015],
 'Calle Fermín Salvochea':[30,-110],'Calle Altamirano':[55,-184],
 'Plazuela de las Descalzas':[166,-250],'Convento de las Descalzas · Monjas de Arriba':[165.8,-252.5],
 'Puerta del Sol':[179.2,-333.5]
}
const ZONAS_LIST=Object.entries(ZONAS)
function zonaDe(p){
 let best='Medina Sidonia',d=Infinity
 for(const [name,[u,v]] of ZONAS_LIST){
  const k=Math.hypot(p.x-u,p.z-v)
  if(k<d){d=k;best=name}
 }
 return best
}
const personaPool=CIUDADANOS.filter(c=>!c.fixed).map(p=>({name:p.name,x:p.x,z:p.z}))
function hash(n,k=0){
 let h=Math.imul((n|0)+0x9e3779b9+k*374761393,2654435761)>>>0
 h^=h>>>15;h=Math.imul(h,2246822519)>>>0;h^=h>>>13
 return h>>>0
}
for(const q of PREGUNTAS){
 const [qx,qz]=q.coords
 const near=personaPool.map(p=>({p,d:Math.hypot(p.x-qx,p.z-qz)})).sort((a,b)=>a.d-b.d)
 const pool=near.slice(0,Math.min(5,near.length)).map(e=>e.p)
 const h=hash(q.id,17)
 const asker=pool[h%pool.length]
 let clue=pool[(h%pool.length+1+((h>>>5)%Math.max(1,pool.length-1)))%pool.length]
 if(clue.name===asker.name)clue=pool[(pool.indexOf(asker)+1)%pool.length]
 q.asker=asker.name;q.clue=clue.name
 q.askerAt=[asker.x,asker.z];q.clueAt=[clue.x,clue.z]
 q.askerZone=zonaDe(asker);q.clueZone=zonaDe(clue)
}
// main.js coloca a cada vecino en el primer hueco libre cercano a su punto de
// paso. Cuando ya existen, las preguntas, pistas y destinos del cuaderno deben
// apuntar a esa posición real para no llevar el paseo a una celda bloqueada.
export function bindPeople(people){
 const byName=new Map()
 for(const p of people||[])if(p&&p.name)byName.set(p.name,p)
 for(const q of PREGUNTAS){
  const asker=byName.get(q.asker),clue=byName.get(q.clue)
  if(asker){q.askerAt=[asker.x,asker.z];q.askerZone=zonaDe(asker)}
  if(clue){q.clueAt=[clue.x,clue.z];q.clueZone=zonaDe(clue)}
 }
}
export const TOTAL_PREGUNTAS=PREGUNTAS.length
export const MAX_ACTIVE=3
export const MAX_OPEN_MISSIONS=MAX_ACTIVE

// ---------------------------------------------------------------------------
// Dos tutoriales y el sistema de preguntas activas.
// ---------------------------------------------------------------------------
export const TUTORIALS=[
 {
  id:'recado-lola',order:1,title:'El recado de Lola',zone:'Plaza de Abastos',
  summary:'Lola necesita seis espárragos del camino del castillo para su frutería.',
  reward:'Aprende a usar el mapa y el monedero.',
  steps:[{type:'errand',name:'Espárragos y maceta',
   hint:'Los espárragos crecen junto al camino del castillo. Cuando reúnas seis, lleva la maceta a Lola, en el patio de la Plaza de Abastos.'}]
 },
 {
  id:'postales',order:2,title:'El paseo del fotógrafo',zone:'Belén y la Mayor',
  requires:'recado-lola',
  summary:'Visita dos miradores para descubrir Medina con calma y ver sus encuadres en primera persona.',
  reward:'Aprende a usar M y el paseo automático.',
  steps:[
   {type:'visit',name:'Vista de Belén',place:'Vista de Belén · Iglesia Mayor',
    hint:'Busca «Vista de Belén» en el mapa (M) y elige Paseo automático.'},
   {type:'visit',name:'Portada de la Iglesia Mayor',place:'Portada de la Iglesia Mayor',
    hint:'Busca «Portada» en el mapa (M) y elige Paseo automático.'}
  ]
 }
]
export const MISSIONS=TUTORIALS
export const outfits=[['base','Camiseta original','#137677']]

const STORE_KEY='medina.descubre.1'
export function missionStore(){
 const completed=new Set(),active=[],hints={},progress={}
 let outfit='base',gold=false
 const question=id=>PREGUNTAS.find(q=>q.id===id)
 const tutorial=id=>TUTORIALS.find(m=>m.id===id)
 const questionsDone=()=>PREGUNTAS.reduce((n,q)=>n+(completed.has(q.id)?1:0),0)
 const unlockedCount=()=>Math.min(PREGUNTAS.length,MAX_ACTIVE+questionsDone())
 const isUnlocked=q=>{const i=PREGUNTAS.indexOf(q);return i>=0&&i<unlockedCount()}
 function load(){
  try{
   const data=JSON.parse(localStorage.getItem(STORE_KEY))
   if(!data||data.v!==1)return
   if(Array.isArray(data.completed))for(const id of data.completed){
    if(question(id)||tutorial(id))completed.add(id)
   }
   if(Array.isArray(data.active))for(const id of data.active){
    const q=question(id)
    if(q&&!completed.has(id)&&!active.includes(id)&&active.length<MAX_ACTIVE&&isUnlocked(q))active.push(id)
   }
   if(data.hints&&typeof data.hints==='object')for(const [id,n] of Object.entries(data.hints)){
    if(question(+id)&&Number.isInteger(n)&&n>0)hints[+id]=Math.min(2,n)
   }
   if(data.progress&&typeof data.progress==='object')for(const [id,n] of Object.entries(data.progress)){
    const m=tutorial(id)
    if(m&&Number.isInteger(n)&&n>=0&&n<m.steps.length)progress[id]=n
   }
  }catch{}
 }
 function save(){
  try{localStorage.setItem(STORE_KEY,JSON.stringify({
   v:1,completed:[...completed],active:[...active],hints,progress,outfit,gold
  }))}catch{}
 }
 load()
 const api={
  totalQuestions:()=>PREGUNTAS.length,
  questionDoneCount:questionsDone,
  pendingCount:()=>PREGUNTAS.length-questionsDone(),
  has:id=>completed.has(id),
  count:()=>completed.size,
  active:()=>active.slice(),
  activeQuestions:()=>active.map(question).filter(Boolean),
  availableQuestions:()=>{
   const n=unlockedCount()
   return PREGUNTAS.slice(0,n).filter(q=>!completed.has(q.id)&&!active.includes(q.id))
  },
  unlocked:m=>m&&m.id?(question(m.id)?isUnlocked(question(m.id)):!!tutorial(m.id)&&(!m.requires||completed.has(m.requires))):false,
  heard:id=>active.includes(id)||!!progress[id]||completed.has(id),
  progress:id=>progress[id]||0,
  slots:()=>MAX_ACTIVE-active.length,
  activate(id){
   const q=question(id)
   if(!q||completed.has(id)||active.includes(id)||active.length>=MAX_ACTIVE||!isUnlocked(q))return false
   active.push(id);save();return true
  },
  deactivate(id){
   const i=active.indexOf(id);if(i<0)return false
   active.splice(i,1);save();return true
  },
  hintLevel:id=>hints[id]||0,
  markHint(id){
   if(!active.includes(id))return 0
   hints[id]=Math.min(2,(hints[id]||0)+1);save();return hints[id]
  },
  completeQuestion(id){
   const q=question(id);if(!q||completed.has(id)||!isUnlocked(q))return false
   completed.add(id);const i=active.indexOf(id);if(i>=0)active.splice(i,1)
   delete hints[id];save();return true
  },
  completeTutorial(id){
   if(!tutorial(id)||completed.has(id))return false
   completed.add(id);delete progress[id];save();return true
  },
  setProgress(id,n){
   const m=tutorial(id)
   if(!m||completed.has(id)||!Number.isInteger(n)||n<0||n>=m.steps.length)return false
   progress[id]=n;save();return true
  },
  answer(id,text){
   const q=question(id)
   if(!q||completed.has(id))return false
   if(!comprobarRespuesta(q,text))return false
   return this.completeQuestion(id)
  },
  outfit:()=>'base',
  gold:()=>false,
  earned:id=>id==='base',
  wear:id=>id==='base',
  toggleCap:()=>false,
  reset(){completed.clear();active.length=0;for(const k in hints)delete hints[k];for(const k in progress)delete progress[k];outfit='base';gold=false;save()},
  snapshot(){return {completed:[...completed],active:[...active],hints:{...hints},progress:{...progress},outfit,gold}},
  restore(data){
   if(!data||typeof data!=='object')return false
   completed.clear();active.length=0;for(const k in hints)delete hints[k];for(const k in progress)delete progress[k]
   if(Array.isArray(data.completed))for(const id of data.completed)if(question(id)||tutorial(id))completed.add(id)
   if(Array.isArray(data.active))for(const id of data.active){
    const q=question(id)
    if(q&&!completed.has(id)&&!active.includes(id)&&active.length<MAX_ACTIVE&&isUnlocked(q))active.push(id)
   }
   if(data.hints&&typeof data.hints==='object')for(const [id,n] of Object.entries(data.hints))
    if(question(+id)&&Number.isInteger(n)&&n>0)hints[+id]=Math.min(2,n)
   if(data.progress&&typeof data.progress==='object')for(const [id,n] of Object.entries(data.progress)){
    const m=tutorial(id);if(m&&Number.isInteger(n)&&n>=0&&n<m.steps.length)progress[id]=n
   }
   outfit='base';gold=false;save();return true
  }
 }
 return api
}
export function missionPoint(step,resolvePlace){
 if(Array.isArray(step.point))return step.point
 const p=resolvePlace&&resolvePlace(step.place)
 return p?[p[1],p[2]]:null
}
export function updateMissions({store,x,z,bag,resolvePlace}){
 if(!store.has('recado-lola')&&bag.sold>0){
  store.completeTutorial('recado-lola')
  return [{kind:'complete',id:'recado-lola'}]
 }
 for(const m of TUTORIALS){
  if(m.id!=='postales'||store.has(m.id)||(m.requires&&!store.has(m.requires)))continue
  const steps=m.steps,i=store.progress(m.id),step=steps[i]
  if(!step||step.type!=='visit')continue
  const pt=missionPoint(step,resolvePlace)
  if(!pt)continue
  if(Math.hypot(x-pt[0],z-pt[1])<=(step.radius??2.6)){
   if(i+1>=steps.length){store.completeTutorial(m.id);return [{kind:'complete',id:m.id}]}
   store.setProgress(m.id,i+1);return [{kind:'step',id:m.id,step:i+1}]
  }
 }
 return []
}

// ---------------------------------------------------------------------------
// Cuaderno, conversaciones y formulario de respuesta por teclado.
// ---------------------------------------------------------------------------
export function createJournal({$,bag,missions,resolvePlace,goMission,nextPatch,travel,finish,ring,pause,save=()=>{},dress=()=>{},clock=()=>'12:00'}){
 const panel=$('journal')
 const byId=id=>PREGUNTAS.find(q=>q.id===id)
 const truncate=(s,n=58)=>s.length>n?s.slice(0,n-1).trimEnd()+'…':s
 const chats=new Map()
 function saludo(){
  const hh=parseInt(String(clock()).slice(0,2),10)||12
  return hh<12?'Buenos días':hh<20?'Buenas tardes':'Buenas noches'
 }
 function charla(person){
  const name=person.name||'Vecino',idx=person.index??0
  const turno=chats.get(name)||0;chats.set(name,turno+1)
  const done=missions.questionDoneCount(),unlocked=Math.min(PREGUNTAS.length,MAX_ACTIVE+done)
  const future=PREGUNTAS[Math.min(PREGUNTAS.length-1,unlocked+10+(idx%3))]
  const frase=FRASES[(idx+turno*3+done)%FRASES.length]
  const zona=person.street||future?.lugar||'Medina'
  let curiosidad
  if(future&&!missions.has(future.id)&&unlocked<PREGUNTAS.length){
   const modelos=[
    `Oye, me ha picado la curiosidad: «${future.pregunta}». Dicen que en ${future.lugar} hay quien lo sabe.`,
    `El otro día me quedé dándole vueltas a esto: «${future.pregunta}». Si vas por ${future.lugar}, fíjate a ver si lo averiguas.`,
    `Por ${future.lugar} se cuentan muchas historias. Una que me tiene intrigado: «${future.pregunta}».`
   ]
   curiosidad=modelos[(idx+done+turno)%modelos.length]
  }else curiosidad=done>=PREGUNTAS.length?
   '¡Qué buen día hace para pasear por Medina sin prisa!' :
   'Cada rincón de Medina tiene su historia; yo preguntaría a la gente del barrio.'
  const opciones=[
   ['Otra charla',()=>talk(person)],
   gather(),
   ['¿Dónde venden alfajores?',shopList],
   ['Ver cuaderno',menu],
   ['Seguir paseando',close]
  ]
  return {saludo:saludo(),zona,frase,curiosidad,opciones}
 }
 function mostrarCharla(person){
  const c=charla(person)
  show('Conversación   /   '+c.zona,person.name||'Vecino',
   c.saludo+'. '+c.frase+'\n\n'+c.curiosidad,c.opciones)
 }
 function close(){panel.close();$('missions').focus({preventScroll:true})}
 function show(label,title,text,options=[]){
  pause()
  $('speaker').textContent=label;$('chapter').textContent=title;$('story').textContent=text
  $('purse').textContent=bag.count+'/'+bunch+' espárragos   ·   '+bag.cash+' €   ·   '+bag.bought+' alfajor'+(bag.bought===1?'':'es')
  const buttons=$('choices');buttons.replaceChildren()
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
 function banner(label,info,n,total){
  const pct=total?Math.round(100*n/total):0
  $('purse').innerHTML='<div class="mission-summary"><span><b>'+label+'</b></span><span>'+info+'</span></div>'+
   '<div class="mission-bar" aria-hidden="true"><i style="width:'+pct+'%"></i></div>'
 }
 function route(label,item){return [label,()=>{close();travel(item?.place)}]}
 function goAsker(q){close();travel([q.askerZone,...q.askerAt])}
 function gather(){
  return bag.count===bunch?route('Vender la maceta · Ir a ver a Lola',buyer):
   route('Buscar espárragos · '+bag.count+' de '+bunch,nextPatch())
 }
 function quickGather(){const item=bag.count===bunch?buyer:nextPatch();close();travel(item?.place)}
 function bakeries(){return shops.map(shop=>route(shop.place[0]+' · '+shop.address.replace(', ', ', '),shop))}
 function shopList(){
  show('Recado   /   Alfajores de Medina','Elige una pastelería',
   'Cada alfajor cuesta '+price+' €. Te marco el camino hasta el mostrador. Allí pulsa Hablar para comprar.',
   [...bakeries(),['Volver al cuaderno',menu]])
 }
 function tutorialObjective(m){
  if(m.id==='recado-lola'){
   if(bag.sold>0)return {text:'Completada',hint:''}
   if(bag.count<bunch)return {text:'Recoge espárragos · '+bag.count+'/'+bunch,hint:m.steps[0].hint}
   return {text:'Vende la maceta a Lola en la Plaza de Abastos',hint:'Entra al mercado por San Juan y busca a Lola en el patio.'}
  }
  const i=missions.progress(m.id),step=m.steps[i]
  if(!step)return {text:'Completada',hint:''}
  return {text:step.name+(m.steps.length>1?' · paso '+(i+1)+' de '+m.steps.length:''),hint:step.hint||''}
 }
 function showTutorial(m){
  const done=missions.has(m.id),obj=tutorialObjective(m)
  const lines=[m.summary,'']
  if(m.steps[0].type==='visit')m.steps.forEach((step,i)=>{
   const ok=done||i<missions.progress(m.id)
   lines.push((ok?'✓':'○')+' '+(i+1)+'. '+step.name)
  })
  lines.push('Objetivo: '+obj.text)
  if(obj.hint)lines.push('Pista: '+obj.hint)
  lines.push('Recompensa: '+m.reward)
  if(done)lines.push('','Tutorial completado.')
  const options=[]
  if(!done)options.push(['Ir al objetivo',()=>{close();goMission(m)}])
  options.push(['Volver al cuaderno',menu])
  show('Tutorial · '+m.zone,m.title,lines.join('\n\n'),options)
 }
 function stats(){
  const done=missions.questionDoneCount(),total=missions.totalQuestions(),pending=total-done
  const ranks=[[0,'Visitante'],[1,'Curioso'],[5,'Callejero'],[10,'Vecino'],[25,'Guía de Medina'],
   [50,'Cronista'],[100,'Memoria del barrio'],[250,'Maestro de preguntas'],[390,'Leyenda asidonense']]
  const rank=ranks.filter(([n])=>n<=done).at(-1)[1],next=ranks.find(([n])=>n>done)
  return {rank,done,total,pending,active:missions.active().length,
   next:next?'Siguiente rango · '+next[1]+' ('+done+'/'+next[0]+')':'Has completado Medina'}
 }
 function questionSummary(q){
  const hint=missions.hintLevel(q.id)
  return 'Activa · '+q.asker+' · '+truncate(q.pregunta)+(hint?' · pista recibida':' · pista: '+q.clue+' en '+q.clueZone)
 }
 function showQuestion(q,opts={}){
  const err=opts.error||''
  const hint=missions.hintLevel(q.id)
  const lines=[]
  if(err)lines.push(err,'')
  lines.push('«'+q.pregunta+'»','')
  if(opts.mode==='ask')lines.push('Te la ha preguntado '+q.asker+' ('+q.askerZone+'). Si no la sabes, busca a '+q.clue+' cerca de '+q.clueZone+'.')
  else lines.push('Pregunta de '+q.asker+' ('+q.askerZone+') · pista: '+q.clue+' en '+q.clueZone+'.')
  if(hint>=1)lines.push('Pista de '+q.clue+': '+q.pista)
  if(hint>=2)lines.push('Segunda pista: '+q.pista2)
  lines.push('','Escribe la respuesta y pulsa Enter. No distingue mayúsculas, tildes ni el orden de las partes.')
  const info='Completadas '+missions.questionDoneCount()+'/'+missions.totalQuestions()+' · Activas '+missions.active().length+'/3'
  const options=[['Dejar en espera',()=>{missions.deactivate(q.id);save();menu()}],['Volver al cuaderno',menu],['Seguir explorando',close]]
  show('Descubre Medina · '+q.asker,'Pregunta '+q.orden+' de '+missions.totalQuestions(),lines.join('\n'),options)
  banner(info,'Responde cuando lo sepas',missions.questionDoneCount(),missions.totalQuestions())
  // Formulario de respuesta corta.
  const form=document.createElement('form');form.className='answer-form';form.autocomplete='off'
  const input=document.createElement('input')
  input.type='text';input.name='respuesta';input.placeholder='Escribe tu respuesta…';input.autocomplete='off';input.spellcheck=false
  input.setAttribute?.('aria-label','Respuesta a la pregunta')
  const button=document.createElement('button');button.type='submit';button.textContent='Responder'
  form.append(input);form.append(button)
  form.onsubmit=e=>{
   e?.preventDefault?.()
   const value=String(input.value||'')
   if(!value.trim()){input.focus?.();return}
   submitAnswer(q,value)
  }
  const choices=$('choices')
  if(choices.insertBefore)choices.insertBefore(form,choices.firstChild||null)
  else choices.append(form)
  input.focus?.({preventScroll:true})
 }
 function submitAnswer(q,value){
  const ok=comprobarRespuesta(q,value)
  if(!ok){
   showQuestion(q,{mode:'answer',error:'No es exactamente. Sigue investigando o pide una pista a '+q.clue+' ('+q.clueZone+').'})
   return false
  }
  missions.completeQuestion(q.id)
  save();dress();ring()
  const done=missions.questionDoneCount(),total=missions.totalQuestions(),pending=total-done
  const next=missions.availableQuestions()[0]
  const extra=next?'Nueva pregunta disponible: habla con '+next.asker+' en '+next.askerZone+'.':
   done>=total?'¡Has completado todas las preguntas de Medina!':'Ya tienes tres preguntas activas; responde alguna para abrir otra.'
  show('¡Correcto! · Descubre Medina','Pregunta '+q.orden+' resuelta',
   'Respuesta: '+q.respuesta_canonica+'\n\nCompletadas '+done+'/'+total+' · Pendientes '+pending+' · Activas '+missions.active().length+'/3\n\n'+extra,
   [['Ver cuaderno',menu],['Seguir explorando',close]])
  banner(done+'/'+total,'Completadas · '+pending+' pendientes',done,total)
  return true
 }
 function askAvailable(q){
  if(missions.slots()<=0){
   show('Descubre Medina · '+q.asker,'Tres preguntas activas',
    'Ya tienes tres preguntas activas. Responde alguna o deja una en espera desde el cuaderno (J) para poder escuchar esta.',
    [['Ver cuaderno',menu],['Seguir explorando',close]])
   return
  }
  missions.activate(q.id)
  save()
  showQuestion(q,{mode:'ask'})
 }
 function reviewQuestion(q){
  show('Completada · '+q.asker,'Pregunta '+q.orden,
   '«'+q.pregunta+'»\n\nRespuesta: '+q.respuesta_canonica+'\nPista: '+q.pista,
   [['Volver a completadas',()=>archive('completed')],['Volver al cuaderno',menu]])
 }
 function archive(kind){
  if(kind==='completed'){
   const list=PREGUNTAS.filter(q=>missions.has(q.id)).slice(-30).reverse()
   if(!list.length)return show('Completadas','Todavía no hay respuestas','Cuando aciertes una pregunta aparecerá aquí para repasarla.',[['Volver al cuaderno',menu]])
   show('Completadas · '+missions.questionDoneCount(),'Preguntas resueltas',
    'Puedes repasar las últimas respuestas. El contador general es '+missions.questionDoneCount()+'/'+missions.totalQuestions()+'.',
    [...list.map(q=>['✓ '+truncate(q.pregunta,44)+' · '+q.respuesta_canonica,()=>reviewQuestion(q),{className:'mission-card completed'}]),
     ['Volver al cuaderno',menu]])
  }else{
   const hidden=missions.pendingCount()-missions.active().length
   show('Pendientes · '+missions.pendingCount(),'Preguntas pendientes',
    'Tienes '+missions.active().length+' preguntas activas y '+hidden+' por descubrir. Habla con los vecinos que llevan un signo ? dorado para escuchar una nueva.',
    [['¿A quién preguntar?',contacts],['Volver al cuaderno',menu]])
  }
 }
 function contacts(){
  const available=missions.availableQuestions(),active=missions.activeQuestions()
  const clues=active.map(q=>[q,'Pista de '+q.clue+' · '+q.clueZone+(missions.hintLevel(q.id)?' (leída)':'')])
  const options=[]
  for(const q of available)options.push(['Hablar con '+q.asker+' · '+q.askerZone,()=>goAsker(q)])
  for(const [q,label] of clues)options.push([label,()=>showQuestion(q)])
  show('Descubre Medina','¿A quién preguntar?',
   options.length?'Estas son las personas y pistas que tienes localizadas. El signo ? dorado marca a quien aún no te ha preguntado; el ! verde, a quien puede darte una pista de una pregunta activa.':
   'No hay preguntas disponibles ahora mismo. Responde alguna de las activas para liberar nuevas.',
   [...options,['Volver al cuaderno',menu]])
 }
 function menu(){
  const st=stats()
  const active=missions.activeQuestions(),available=missions.availableQuestions()
  const tasks=[]
  for(const q of active)tasks.push([questionSummary(q),()=>showQuestion(q),{className:'mission-card available'}])
  for(const q of available)tasks.push(['Disponible · Habla con '+q.asker+' en '+q.askerZone,
   ()=>show('Pregunta por escuchar','Habla con '+q.asker+' en '+q.askerZone,
    'Todavía no has escuchado esta pregunta. Ve a buscar a '+q.asker+' para que te la haga y quede anotada entre tus tres preguntas activas.',
    [['Ir a la zona',()=>goAsker(q)],['Volver al cuaderno',menu]]),
   {className:'mission-card saved'}])
  tasks.push(['¿A quién preguntar?',contacts])
  for(const m of TUTORIALS)tasks.push(['Tutorial · '+m.title+(missions.has(m.id)?' · ✓':''),()=>showTutorial(m),{className:'mission-card'+(missions.has(m.id)?' completed':'')}])
  tasks.push(['Completadas · '+missions.questionDoneCount(),()=>archive('completed'),{className:'mission-quick'}])
  tasks.push(['Pendientes · '+missions.pendingCount(),()=>archive('pending'),{className:'mission-quick'}])
  tasks.push(['Cambiar de ropa',()=>show('Vestuario','Camiseta original','Solo tienes la camiseta original.',[['Volver al cuaderno',menu]]),{className:'mission-quick'}])
  tasks.push(['Buscar espárragos · '+bag.count+'/'+bunch,quickGather,{className:'mission-quick'}])
  tasks.push(['Comprar alfajores · '+price+' €',shopList,{className:'mission-quick'}])
  const summary='Llevas '+st.done+' de '+st.total+' preguntas respondidas. Quedan '+st.pending+' pendientes y tienes '+st.active+' activas de 3. '+
   (st.done>=st.total?'¡Has completado Medina!':'Responde o pide pistas para liberar nuevas preguntas.')
  show('Descubre Medina · Cuaderno','Descubre Medina',summary,tasks)
  banner(st.done+'/'+st.total,st.pending+' pendientes · '+st.active+'/3 activas',st.done,st.total)
 }
 function talkQuestionOptions(person){
  const name=person.name
  const options=[]
  for(const q of missions.availableQuestions()){
   if(q.asker===name)options.push(['Escuchar la pregunta de '+name,()=>askAvailable(q),{className:'question'}])
  }
  for(const q of missions.activeQuestions()){
   if(q.asker===name)options.push(['Repetir la pregunta · '+truncate(q.pregunta,38),()=>showQuestion(q,{mode:'ask'}),{className:'question'}])
   if(q.clue===name)options.push(['Pedir pista sobre: '+truncate(q.pregunta,38),()=>{
    const level=missions.markHint(q.id);save()
    const text=(level>=2?q.pista+'\n\n'+q.pista2:q.pista)+'\n\nSeguro que con esto das con ello.'
    show('Pista de '+name+' · '+q.clueZone,'Pregunta '+q.orden,text,
     [['Responder ahora',()=>showQuestion(q)],['Seguir buscando',close]])
   },{className:'lead'}])
  }
  return options
 }
 function talk(person){
  const name=person.name??person.index%3
  const roleOptions=person.name?talkQuestionOptions(person):[]
  if(person===buyer){
   const full=bag.count===bunch,left=bunch-bag.count
   show('Plaza de Abastos   /   Frutería','Lola',full?
    '¡Qué buena maceta! Te doy '+sale+' € por los '+bunch+' espárragos. ¿Hacemos trato?':
    'Te compro la maceta entera por '+sale+' €. '+(left===1?'Te falta un espárrago.':'Te faltan '+left+' espárragos.')+' Búscalos junto al camino del castillo.',
    [...roleOptions,full?['Vender la maceta   +'+sale+' €',()=>{
     if(!bag.sell())return
     finish(buyer);ring()
     show('Venta   /   +'+sale+' €','¡Maceta vendida!',
      'Gracias, me vienen de maravilla para el revuelto. Si te apetece un alfajor, ¿a qué pastelería vas a ir?',bakeries())
    }]:gather(),['Preguntar por los alfajores',shopList],['Volver al cuaderno',menu]])
  }else if(shops.includes(person)){
   const canBuy=bag.cash>=price
   show(person.place[0],person.name,canBuy?
    '¡Buenas! Son '+price+' € por alfajor. ¿Te envuelvo uno?':
    'El alfajor cuesta '+price+' €. Si necesitas dinero, Lola compra macetas de espárragos en la Plaza de Abastos.',
    [...roleOptions,canBuy?['Comprar un alfajor   −'+price+' €',()=>{
     if(!bag.buy())return
     finish(person);ring()
     show('Compra   /   −'+price+' €','¡Que lo disfrutes!',
      'Te llevas un alfajor de '+person.place[0]+'. Te quedan '+bag.cash+' €.',
      [...(bag.cash>=price?[['Pedir otro',()=>talk(person)]]:[]),['Volver al cuaderno',menu]])
    }]:gather(),['Preguntar por la otra pastelería',shopList],['Volver al cuaderno',menu]])
  }else{
   const askable=missions.availableQuestions().find(q=>q.asker===name)
   if(askable){askAvailable(askable);return}
   const activeAsk=missions.activeQuestions().find(q=>q.asker===name)
   if(activeAsk){showQuestion(activeAsk,{mode:'ask'});return}
   const clueQs=missions.activeQuestions().filter(q=>q.clue===name)
   if(clueQs.length){
    const q=clueQs[0],level=missions.markHint(q.id);save()
    const extra=clueQs.slice(1).map(other=>['Otra pista · '+truncate(other.pregunta,34),()=>{
     const lv=missions.markHint(other.id);save()
     show('Pista de '+name+' · '+other.clueZone,'Pregunta '+other.orden,
      (lv>=2?other.pista+'\n\n'+other.pista2:other.pista)+'\n\nSeguro que con esto das con ello.',
      [['Responder ahora',()=>showQuestion(other)],['Seguir buscando',close]])
    }])
    show('Pista de '+name+' · '+q.clueZone,'Pregunta '+q.orden,
     (level>=2?q.pista+'\n\n'+q.pista2:q.pista)+'\n\nSeguro que con esto das con ello.',
     [['Responder ahora',()=>showQuestion(q)],...extra,['Seguir buscando',close]])
    return
   }
   mostrarCharla(person)
  }
 }
 function newCount(person){
  if(!person?.name)return 0
  return missions.availableQuestions().filter(q=>q.asker===person.name).length
 }
 function hasLead(person){
  if(!person?.name)return false
  return missions.activeQuestions().some(q=>q.asker===person.name||q.clue===person.name)
 }
 function markers(){
  const out=[]
  for(const q of missions.activeQuestions()){
   out.push({x:q.askerAt[0],z:q.askerAt[1],kind:'ask',id:q.id})
   out.push({x:q.clueAt[0],z:q.clueAt[1],kind:'clue',id:q.id})
  }
  for(const q of missions.availableQuestions())out.push({x:q.askerAt[0],z:q.askerAt[1],kind:'new',id:q.id})
  return out
 }
 $('missions').onclick=menu;$('dismiss').onclick=close
 return {menu,talk,close,newCount,hasLead,stats,markers,reviewQuestion,showQuestion,contacts,
  get open(){return !!panel.open},
  investigate(){
   show('Descubre Medina','Pista en el entorno',
    'Lee el cartel o fíjate en el lugar. Cuando tengas la respuesta, ábrela en el cuaderno (J) y escríbela.',
    [['Ver cuaderno',menu],['Seguir explorando',close]])
  }
 }
}
