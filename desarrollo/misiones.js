import {PREGUNTAS} from './preguntas.js'
import {CIUDADANOS,FRASES} from './ciudadanos.js'
import {NIVEL_1,NIVELES,nivelActual,nivelesDesbloqueados} from './nivelesDatos.js'
export {PREGUNTAS}

// ---------------------------------------------------------------------------
// Vecinos fijos en los comercios del pueblo. Ya no hay recados ni monedero:
// solo conversan y participan en la vida del cuaderno.
// ---------------------------------------------------------------------------
export const buyer={name:'Lola',place:['Lola · Frutería del mercado',-26.5,-63.5],x:-25,z:-64,shirt:0x9b442f}
export const shops=[
 {name:'Carmen',place:['Nuestra Señora de la Paz',-20,-145],x:-17.95,z:-145,shirt:0x166a64,address:'San Juan, 14'},
 {name:'Rafael',place:['Sobrina de las Trejas',17.5,10],x:19.1,z:10,shirt:0x703046,address:'Plaza de España, 3'}
]
export const traders=[buyer,...shops]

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
// Los nombres de lugar y las respuestas breves suelen llevar delante una
// preposición o un artículo («En la Plaza de España» / «Plaza de España»,
// «En 1898» / «1898»). Se comparan ambas formas sin ese arranque.
function stripStart(s){return s.replace(/^(?:(?:en|por|a|de)\s+(?:la|el|los|las)\s+|(?:en|por|a|de|del|al)\s+|(?:la|el|los|las|un|una|unos|unas|siglo|siglos|ano)\s+)+/,'')}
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
function strictMatch(a,b){
 const x=normalizar(a),y=normalizar(b)
 if(!x||!y)return false
 if(x===y)return true
 const sx=stripStart(x),sy=stripStart(y)
 if(sx===sy)return true
 const ax=stripArticle(sx),ay=stripArticle(sy)
 if(ax===ay)return true
 const nx=aNumero(sx),ny=aNumero(sy)
 return nx!==null&&ny!==null&&nx===ny
}
function igualTexto(a,b){
 const x=normalizar(a),y=normalizar(b)
 if(!x||!y)return false
 if(x===y||stripArticle(x)===stripArticle(y))return true
 const sx=stripStart(x),sy=stripStart(y)
 if(sx===sy)return true
 const nx=aNumero(sx),ny=aNumero(sy)
 if(nx!==null&&ny!==null)return nx===ny
 const xx=stripArticle(sx),yy=stripArticle(sy)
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
 // Un acierto exacto (incluidas las variantes sin conector/artículo) manda.
 for(const opcion of pregunta.respuestas||[])
  if(!Array.isArray(opcion)&&strictMatch(texto,opcion))return true
 // Las opciones incorrectas originales no pueden colarse por la tolerancia a
 // errores (por ejemplo «Siglo XIX» frente a «Siglo XX» o un año vecino), ni
 // siquiera escribiendo solo el trozo que las distingue («20 a.C.» dentro de
 // «Alrededor del 20 a.C»).
 const entrada=stripStart(normalizar(texto))
 if(Array.isArray(pregunta.descartes)&&pregunta.descartes.some(d=>{
  if(strictMatch(texto,d))return true
  const mal=stripStart(normalizar(d))
  return entrada.length>=2&&mal.includes(entrada)
 }))return false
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
 'Caballerizas del Duque':[134,-47.6],'Calle Atahona':[45.5,-97],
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
 'Puerta del Sol':[179.2,-333.5],'Molino del cerro del Castillo':[267.06,-76.11],
 'San Juan de Dios':[-288,-912]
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
const ASKER_OVERRIDE={304:'Ana',305:'Miriam',306:'Rosa'}
// Pregunton y pista explícitos. En el nivel 1 todos son vecinos de la zona
// abierta; en el nivel 8 se usan los tres vecinos del Pabellón y del Paseo de
// la Feria para que las pistas no obliguen a entrar en San Juan de Dios, que
// todavía pertenece al nivel 9.
const ROLE_OVERRIDES={
 320:['Paco','José'],321:['Andrés','Inés'],390:['José','María'],
 325:['Celia','Luis'],338:['Lucía','Antonia'],
 327:['Fernando','Patricia'],380:['Cristina','Patricia'],247:['Fernando','Cristina'],
 323:['Patricia','Cristina'],287:['Cristina','Fernando']
}
for(const q of PREGUNTAS){
 const [qx,qz]=q.coords
 const near=personaPool.map(p=>({p,d:Math.hypot(p.x-qx,p.z-qz)})).sort((a,b)=>a.d-b.d)
 const pool=near.slice(0,Math.min(5,near.length)).map(e=>e.p)
 const h=hash(q.id,17)
 let asker=pool[h%pool.length]
 let clue=pool[(h%pool.length+1+((h>>>5)%Math.max(1,pool.length-1)))%pool.length]
 const forced=ASKER_OVERRIDE[q.id]&&personaPool.find(p=>p.name===ASKER_OVERRIDE[q.id])
 if(forced)asker=forced
 const lvlRole=ROLE_OVERRIDES[q.id]
 if(lvlRole){
  asker=personaPool.find(p=>p.name===lvlRole[0])||asker
  clue=personaPool.find(p=>p.name===lvlRole[1])||clue
 }
 if(clue.name===asker.name)clue=pool.find(p=>p.name!==asker.name)||pool[(pool.indexOf(asker)+1)%pool.length]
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
// El oráculo del Doctor Thebussem: primera consulta gratis al llegar al busto;
// después hay que recorrer 1 km (a pie o en coche) entre consultas.
export const ORACLE_COOLDOWN_M=1000
// Paquete del nivel 1 (se conserva como export histórico); el nivel activo y
// su paquete se calculan a partir de las preguntas completadas.
export const PREGUNTAS_NIVEL_1=NIVEL_1.preguntas.map(id=>PREGUNTAS.find(q=>q.id===id)).filter(Boolean)

// ---------------------------------------------------------------------------
// Sistema de preguntas activas: solo preguntas, sin tutoriales ni recados.
// ---------------------------------------------------------------------------
export const outfits=[['base','Camiseta original','#137677']]

const STORE_KEY='medina.descubre.1'
export function missionStore(){
 const completed=new Set(),active=[],hints={},oracleAnswers={}
 let outfit='base',gold=false,oracleLastUse=null
 const question=id=>PREGUNTAS.find(q=>q.id===id)
 const questionsDone=()=>PREGUNTAS.reduce((n,q)=>n+(completed.has(q.id)?1:0),0)
 const levelQuestionsFor=nivel=>nivel.preguntas.map(question).filter(Boolean)
 const currentLevel=()=>nivelActual(completed)
 const unlockedIds=()=>nivelesDesbloqueados(completed)
 const doneIn=nivel=>nivel.preguntas.reduce((n,id)=>n+(completed.has(id)?1:0),0)
 const revealedFor=(nivel,done=doneIn(nivel))=>Math.min(nivel.preguntas.length,MAX_ACTIVE+done)
 const isUnlocked=q=>{
  if(!q)return false
  const nivel=currentLevel()
  const list=levelQuestionsFor(nivel)
  const i=list.findIndex(item=>item.id===q.id)
  return i>=0&&i<revealedFor(nivel)
 }
 // Preguntas abiertas ahora mismo: las ya reveladas del nivel activo que aún
 // no están resueltas (activas o disponibles). Nunca son más de tres.
 const oracleOpen=()=>{
  const nivel=currentLevel(),n=revealedFor(nivel)
  return levelQuestionsFor(nivel).slice(0,n).filter(q=>!completed.has(q.id))
 }
 const oracleStatusFor=(distance=0)=>{
  const d=Number.isFinite(distance)?distance:0
  const remaining=oracleLastUse===null?0:Math.max(0,ORACLE_COOLDOWN_M-Math.max(0,d-oracleLastUse))
  const open=oracleOpen()
  return {ready:remaining<=0,remaining,cooldown:ORACLE_COOLDOWN_M,lastUse:oracleLastUse,
   candidates:open.filter(q=>!oracleAnswers[q.id]),open:open.length,
   answered:open.filter(q=>!!oracleAnswers[q.id]).length}
 }
 function load(){
  try{
   const data=JSON.parse(localStorage.getItem(STORE_KEY))
   if(!data||data.v!==1)return
   if(Array.isArray(data.completed))for(const id of data.completed){
    if(question(id))completed.add(id)
   }
   if(Array.isArray(data.active))for(const id of data.active){
    const q=question(id)
    if(q&&!completed.has(id)&&!active.includes(id)&&active.length<MAX_ACTIVE&&isUnlocked(q))active.push(id)
   }
   if(data.hints&&typeof data.hints==='object')for(const [id,n] of Object.entries(data.hints)){
    if(question(+id)&&Number.isInteger(n)&&n>0)hints[+id]=Math.min(2,n)
   }
   if(typeof data.oracleLastUse==='number'&&Number.isFinite(data.oracleLastUse))oracleLastUse=data.oracleLastUse
   if(data.oracleAnswers&&typeof data.oracleAnswers==='object')for(const [id,ans] of Object.entries(data.oracleAnswers)){
    const q=question(+id);if(q&&typeof ans==='string'&&ans&&!completed.has(+id))oracleAnswers[+id]=ans
   }
  }catch{}
 }
 function save(){
  try{localStorage.setItem(STORE_KEY,JSON.stringify({
   v:1,completed:[...completed],active:[...active],hints,outfit,gold,
   oracleLastUse,oracleAnswers:{...oracleAnswers}
  }))}catch{}
 }
 load()
 const api={
  totalQuestions:()=>currentLevel().preguntas.length,
  questionDoneCount:questionsDone,
  pendingCount:()=>{const lv=currentLevel();return lv.preguntas.length-doneIn(lv)},
  levelQuestions:()=>levelQuestionsFor(currentLevel()),
  levelPosition:id=>{
   for(const nivel of NIVELES){const i=nivel.preguntas.indexOf(id);if(i>=0)return i+1}
   return 0
  },
  levelInfo(id){
   const level=id==null?currentLevel():(NIVELES.find(n=>n.id===id)||currentLevel())
   const total=level.preguntas.length,done=doneIn(level)
   const isCurrent=level.id===currentLevel().id
   return {id:level.id,nombre:level.nombre,zona:level.zona,novedades:level.novedades||[],total,done,pending:total-done,
    revealed:isCurrent?revealedFor(level,done):total,complete:done>=total}
  },
  unlockedLevels:()=>unlockedIds(),
  oracleStatus:distance=>oracleStatusFor(distance),
  oracleAnswer:id=>oracleAnswers[id]||null,
  oracleAsk(id,distance=0){
   const d=Number.isFinite(distance)?distance:0
   const status=oracleStatusFor(d)
   if(!status.ready)return null
   const q=status.candidates.find(x=>x.id===id)
   if(!q)return null
   oracleLastUse=d
   oracleAnswers[id]=q.respuesta_canonica
   save()
   return {id:q.id,answer:q.respuesta_canonica,cooldown:ORACLE_COOLDOWN_M,remaining:ORACLE_COOLDOWN_M}
  },
  futureQuestion(offset=0){
   const pool=levelQuestionsFor(currentLevel()).filter(q=>!completed.has(q.id))
   return pool.length?pool[Math.abs(offset)%pool.length]:null
  },
  has:id=>completed.has(id),
  count:()=>completed.size,
  active:()=>active.slice(),
  activeQuestions:()=>active.map(question).filter(Boolean),
  availableQuestions:()=>{
   const lv=currentLevel(),n=revealedFor(lv)
   return levelQuestionsFor(lv).slice(0,n).filter(q=>!completed.has(q.id)&&!active.includes(q.id))
  },
  heard:id=>active.includes(id)||completed.has(id),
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
   delete hints[id];delete oracleAnswers[id];save();return true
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
  reset(){completed.clear();active.length=0;for(const k in hints)delete hints[k];for(const k in oracleAnswers)delete oracleAnswers[k];oracleLastUse=null;outfit='base';gold=false;save()},
  snapshot(){return {completed:[...completed],active:[...active],hints:{...hints},outfit,gold,oracleLastUse,oracleAnswers:{...oracleAnswers}}},
  restore(data){
   if(!data||typeof data!=='object')return false
   completed.clear();active.length=0;for(const k in hints)delete hints[k];for(const k in oracleAnswers)delete oracleAnswers[k];oracleLastUse=null
   if(Array.isArray(data.completed))for(const id of data.completed)if(question(id))completed.add(id)
   if(Array.isArray(data.active))for(const id of data.active){
    const q=question(id)
    if(q&&!completed.has(id)&&!active.includes(id)&&active.length<MAX_ACTIVE&&isUnlocked(q))active.push(id)
   }
   if(data.hints&&typeof data.hints==='object')for(const [id,n] of Object.entries(data.hints))
    if(question(+id)&&Number.isInteger(n)&&n>0)hints[+id]=Math.min(2,n)
   if(typeof data.oracleLastUse==='number'&&Number.isFinite(data.oracleLastUse))oracleLastUse=data.oracleLastUse
   if(data.oracleAnswers&&typeof data.oracleAnswers==='object')for(const [id,ans] of Object.entries(data.oracleAnswers)){
    const q=question(+id);if(q&&typeof ans==='string'&&ans&&!completed.has(+id))oracleAnswers[+id]=ans
   }
   outfit='base';gold=false;save();return true
  }
 }
 return api
}
// ---------------------------------------------------------------------------
// Cuaderno, conversaciones y formulario de respuesta por teclado.
// ---------------------------------------------------------------------------
export function createJournal({$,missions,travel,ring,pause,save=()=>{},clock=()=>'12:00',distance=()=>0}){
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
  const level=missions.levelInfo(),done=level.done
  const future=missions.futureQuestion(done+idx+turno)
  const frase=FRASES[(idx+turno*3+done)%FRASES.length]
  const zona=person.street||future?.lugar||level.nombre
  let curiosidad
  if(future&&!missions.has(future.id)&&!level.complete){
   const modelos=[
    `Oye, me ha picado la curiosidad: «${future.pregunta}». Dicen que en ${future.lugar} hay quien lo sabe.`,
    `El otro día me quedé dándole vueltas a esto: «${future.pregunta}». Si vas por ${future.lugar}, fíjate a ver si lo averiguas.`,
    `Por ${future.lugar} se cuentan muchas historias. Una que me tiene intrigado: «${future.pregunta}».`
   ]
   curiosidad=modelos[(idx+done+turno)%modelos.length]
  }else curiosidad=level.complete?
   (level.id===NIVELES[NIVELES.length-1].id?'¡Has completado todos los niveles! Ya puedes recorrer todo el mapa de Medina Sidonia. Pronto podrás viajar al tiempo.':'¡Has completado el nivel '+level.id+'! Pronto habrá más rincones que descubrir.') :
   'Cada rincón de Medina tiene su historia; yo preguntaría a la gente del barrio.'
  // Recordatorio de ayuda disponible: en vez de un aviso al recargarse,
  // los vecinos recuerdan el busto del Dr. Thebussem cuando hay preguntas abiertas.
  const dist=typeof distance==='function'?Number(distance())||0:0
  if(missions.unlockedLevels().includes(2)&&missions.oracleStatus(dist).open>0)
   curiosidad+='\n\nSi estás perdido, visita la estatua del Dr. Thebussem en Calle San Juan: puede darte la respuesta exacta de una pregunta abierta.'
  const opciones=[
   ['Otra charla',()=>talk(person)],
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
  $('purse').textContent=''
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
 function goAsker(q){close();travel([q.askerZone,...q.askerAt])}
 function stats(){
  const level=missions.levelInfo(),done=level.done,total=level.total,pending=level.pending
  const ranks=[[0,'Visitante'],[1,'Curioso'],[5,'Callejero'],[10,'Vecino']]
  const rank=ranks.filter(([n])=>n<=done).at(-1)[1],next=ranks.find(([n])=>n>done)
  return {rank,done,total,pending,active:missions.active().length,
   next:level.complete?'Nivel '+level.id+' completado · Próximos niveles en camino':next?'Siguiente rango · '+next[1]+' ('+done+'/'+next[0]+')':'Sigue explorando'}
 }
 function questionSummary(q){
  const hint=missions.hintLevel(q.id),oracle=missions.oracleAnswer(q.id)
  return 'Activa · '+q.asker+' · '+truncate(q.pregunta)+(hint?' · pista recibida':' · pista: '+q.clue+' en '+q.clueZone)+(oracle?' · Dr. Thebussem: '+oracle:'')
 }
 // Diálogo del oráculo (busto del Doctor Thebussem en Calle San Juan).
 function oracle(){
  const d=typeof distance==='function'?Number(distance())||0:0
  const status=missions.oracleStatus(d)
  const label='Dr. Thebussem'
  if(!status.ready){
   const falta=Math.ceil(status.remaining)
   show(label,'El Doctor Thebussem aún descansa',
    'El busto del Doctor Thebussem permanece en silencio. Para volver a consultarlo tienes que recorrer más kilómetros por Medina: te faltan '+falta+' m (se recarga cada '+Math.round(status.cooldown/1000)+' km).\n\nLlevas '+(d/1000).toFixed(2).replace('.',',')+' km recorridos.',
    [['Seguir explorando',close],['Ver cuaderno',menu]])
   return
  }
  const open=status.candidates
  if(!open.length){
   const msg=status.open>0
    ?'Ya te he dado la respuesta de todas las preguntas abiertas que tienes ahora mismo. Ve a contestarlas; cuando tengas nuevas preguntas, vuelve a consultarme.'
    :'No te quedan preguntas abiertas en este nivel. Cuando desbloquees otras, podrás preguntarme por ellas.'
   show(label,'El Doctor Thebussem calla',msg,[['Seguir explorando',close],['Ver cuaderno',menu]])
   return
  }
  const options=open.map(q=>{
   const activa=missions.active().includes(q.id)
   return ['Preguntar por: '+truncate(q.pregunta,48)+' ('+(activa?'activa':'disponible')+')',()=>{
    const res=missions.oracleAsk(q.id,d)
    if(!res){oracle();return}
    save()
    show(label,'La respuesta del Doctor Thebussem',
     'Pregunta: «'+q.pregunta+'»\n\nRespuesta exacta: '+res.answer+'\n\nAnótala: cuando te la vuelvan a preguntar, contéstala así. El Doctor Thebussem volverá a estar disponible cuando recorras '+Math.round(res.cooldown/1000)+' km más por Medina.',
     [['Ver cuaderno',menu],['Seguir explorando',close]])
   }]
  })
  options.push(['Seguir explorando',close])
  show(label,'Pregunta al Doctor Thebussem',
   'El busto del Doctor Thebussem cobra vida un instante: «Llevas '+(d/1000).toFixed(2).replace('.',',')+' km recorridos por Medina. Elige una de las preguntas abiertas y te daré su respuesta exacta; después tendrás que recorrer '+Math.round(status.cooldown/1000)+' km para volver a consultarme.»',
   options)
 }
 function showQuestion(q,opts={}){
  const err=opts.error||''
  const hint=missions.hintLevel(q.id)
  const lines=[]
  if(err)lines.push(err,'')
  lines.push('«'+q.pregunta+'»','')
  if(opts.mode==='ask')lines.push('Te la ha preguntado '+q.asker+' ('+q.askerZone+'). Si no la sabes, busca a '+q.clue+' cerca de '+q.clueZone+'.')
  else lines.push('Pregunta de '+q.asker+' ('+q.askerZone+') · pista: '+q.clue+' en '+q.clueZone+'.')
  const oracleAns=missions.oracleAnswer(q.id)
  if(oracleAns)lines.push('El Doctor Thebussem te dijo: '+oracleAns,'')
  if(hint>=1)lines.push('Pista de '+q.clue+': '+q.pista)
  if(hint>=2)lines.push('Segunda pista: '+q.pista2)
  lines.push('','Escribe la respuesta y pulsa Enter. No distingue mayúsculas, tildes ni el orden de las partes.')
  const level=missions.levelInfo()
  const info='Nivel '+level.id+' · '+level.done+'/'+level.total+' · Activas '+missions.active().length+'/3'
  const options=[['Dejar en espera',()=>{missions.deactivate(q.id);save();menu()}],['Volver al cuaderno',menu],['Seguir explorando',close]]
  show('Descubre Medina · '+q.asker,'Pregunta '+missions.levelPosition(q.id)+' de '+level.total,lines.join('\n'),options)
  banner(info,'Responde cuando lo sepas',level.done,level.total)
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
  const before=missions.levelInfo()
  missions.completeQuestion(q.id)
  save();ring()
  const after=missions.levelInfo()
  const nextLevel=after.id!==before.id?after:null
  const level=nextLevel?missions.levelInfo(before.id):after
  const done=level.done,total=level.total,pending=level.pending
  const next=nextLevel?null:missions.availableQuestions()[0]
  const novedades=nextLevel?(nextLevel.novedades||[]):[]
  const extra=nextLevel?'¡Nivel '+before.id+' completado! Se ha abierto el nivel '+nextLevel.id+': '+nextLevel.nombre+' ('+nextLevel.zona+').'+(novedades.length?'\nNovedades: '+novedades.join(' · '):'')+'\nHabla con sus vecinos: ya tienes 3 preguntas disponibles.':
   next?'Nueva pregunta disponible: habla con '+next.asker+' en '+next.askerZone+'.':
   level.complete?(level.id===NIVELES[NIVELES.length-1].id?'¡Has completado el nivel '+level.id+'! Has terminado los '+NIVELES.length+' niveles disponibles y se ha abierto todo el mapa de Medina Sidonia. El siguiente nivel será un viaje al tiempo.':'¡Nivel '+level.id+' completado! Los siguientes niveles se añadirán en próximas versiones.'):'Ya tienes tres preguntas activas; responde alguna para abrir otra.'
  show('¡Correcto! · Descubre Medina',nextLevel?'¡Nivel '+nextLevel.id+' desbloqueado!':'Pregunta '+missions.levelPosition(q.id)+' resuelta',
   'Respuesta: '+q.respuesta_canonica+'\n\nNivel '+level.id+' · '+done+'/'+total+' completadas · '+pending+' pendientes · Activas '+missions.active().length+'/3\n\n'+extra,
   [['Ver cuaderno',menu],['Seguir explorando',close]])
  banner('Nivel '+level.id+' · '+done+'/'+total,'Completadas · '+pending+' pendientes',done,total)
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
  show('Completada · '+q.asker,'Pregunta '+missions.levelPosition(q.id)+' de '+missions.levelInfo().total,
   '«'+q.pregunta+'»\n\nRespuesta: '+q.respuesta_canonica+'\nPista: '+q.pista,
   [['Volver a completadas',()=>archive('completed')],['Volver al cuaderno',menu]])
 }
 function archive(kind){
  const level=missions.levelInfo()
  if(kind==='completed'){
   const list=missions.levelQuestions().filter(q=>missions.has(q.id)).reverse()
   if(!list.length)return show('Completadas','Todavía no hay respuestas','Cuando aciertes una pregunta aparecerá aquí para repasarla.',[['Volver al cuaderno',menu]])
   show('Completadas · '+level.done,'Preguntas resueltas',
    'Nivel '+level.id+' · '+level.nombre+'. Llevas '+level.done+' de '+level.total+' preguntas del nivel.',
    [...list.map(q=>['✓ '+truncate(q.pregunta,44)+' · '+q.respuesta_canonica,()=>reviewQuestion(q),{className:'mission-card completed'}]),
     ['Volver al cuaderno',menu]])
  }else{
   const hidden=Math.max(0,level.pending-missions.active().length)
   show('Pendientes · '+level.pending,'Preguntas pendientes',
    'Nivel '+level.id+' · '+level.nombre+'. Tienes '+missions.active().length+' preguntas activas y '+hidden+' por descubrir. Habla con los vecinos que llevan un signo ? dorado para escuchar una nueva.',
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
  const level=missions.levelInfo()
  tasks.push(['Completadas · '+level.done,()=>archive('completed'),{className:'mission-quick'}])
  tasks.push(['Pendientes · '+level.pending,()=>archive('pending'),{className:'mission-quick'}])
  const summary='Nivel '+level.id+' · '+level.nombre+'. Llevas '+st.done+' de '+st.total+' preguntas del nivel. Quedan '+st.pending+' pendientes y tienes '+st.active+' activas de 3. '+
   (level.complete?(level.id===NIVELES[NIVELES.length-1].id?'¡Has completado todos los niveles! Todo el mapa de Medina Sidonia queda abierto.':'¡Nivel completado! Los siguientes niveles se añadirán en próximas versiones.'):'Responde o pide pistas para liberar nuevas preguntas.')
  show('Descubre Medina · Cuaderno','Descubre Medina',summary,tasks)
  banner('Nivel '+level.id+' · '+st.done+'/'+st.total,st.pending+' pendientes · '+st.active+'/3 activas',st.done,st.total)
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
    show('Pista de '+name+' · '+q.clueZone,'Pregunta '+missions.levelPosition(q.id),text,
     [['Responder ahora',()=>showQuestion(q)],['Seguir buscando',close]])
   },{className:'lead'}])
  }
  return options
 }
 function talk(person){
  const name=person.name??person.index%3
  const askable=missions.availableQuestions().find(q=>q.asker===name)
  if(askable){askAvailable(askable);return}
  const activeAsk=missions.activeQuestions().find(q=>q.asker===name)
  if(activeAsk){showQuestion(activeAsk,{mode:'ask'});return}
  const clueQs=missions.activeQuestions().filter(q=>q.clue===name)
  if(clueQs.length){
   const q=clueQs[0],level=missions.markHint(q.id);save()
   const extra=clueQs.slice(1).map(other=>['Otra pista · '+truncate(other.pregunta,34),()=>{
    const lv=missions.markHint(other.id);save()
    show('Pista de '+name+' · '+other.clueZone,'Pregunta '+missions.levelPosition(other.id),
     (lv>=2?other.pista+'\n\n'+other.pista2:other.pista)+'\n\nSeguro que con esto das con ello.',
     [['Responder ahora',()=>showQuestion(other)],['Seguir buscando',close]])
   }])
   show('Pista de '+name+' · '+q.clueZone,'Pregunta '+missions.levelPosition(q.id),
    (level>=2?q.pista+'\n\n'+q.pista2:q.pista)+'\n\nSeguro que con esto das con ello.',
    [['Responder ahora',()=>showQuestion(q)],...extra,['Seguir buscando',close]])
   return
  }
  mostrarCharla(person)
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
 function viajeTiempo(enPasado){
  if(enPasado){
   show('Viaje al tiempo · Medina Sidonia','Año 1728',
    'Estás en Medina Sidonia en el año 1728. La villa mantiene el título de Ciudad concedido en 1472 y la muralla y sus puertas siguen en pie. Ya se han levantado la Iglesia Mayor (torre acabada en 1623), Santiago, la Victoria (1709), San Juan de Dios, San Cristóbal, las Descalzas y las Caballerizas del Duque; el Ayuntamiento acaba de recibir el nuevo plano de ampliación. Todavía no existen la Plaza de Abastos, la Puerta del Sol actual ni el paseo de la Alameda. Para volver a 2027, acércate al Arco de la Pastora y pulsa Acción.',
    [['Explorar la Medina de 1728',close]])
  }else{
   show('Viaje al tiempo · Medina Sidonia','De vuelta en 2027',
    'El Arco de la Pastora te devuelve al presente. Medina Sidonia recupera sus calles, sus coches y su mapa completo.',
    [['Seguir explorando',close]])
  }
 }
 $('missions').onclick=menu;$('dismiss').onclick=close
 return {menu,talk,close,newCount,hasLead,stats,markers,reviewQuestion,showQuestion,contacts,oracle,viajeTiempo,
  get open(){return !!panel.open},
  investigate(){
   show('Descubre Medina','Pista en el entorno',
    'Lee el cartel o fíjate en el lugar. Cuando tengas la respuesta, ábrela en el cuaderno (J) y escríbela.',
    [['Ver cuaderno',menu],['Seguir explorando',close]])
  }
 }
}
