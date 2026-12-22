// Guardado local v3: partida principal, ranuras manuales, migración desde v2,
// copias JSON y códigos/enlaces comprimidos con suma de comprobación.
export const SAVE_VERSION=3
export const PRIMARY_SLOT='principal'
export const SLOT_IDS=['principal','ranura-1','ranura-2','ranura-3']
export const SLOT_NAMES={principal:'Partida principal','ranura-1':'Ranura 1','ranura-2':'Ranura 2','ranura-3':'Ranura 3'}
export const SLOT_KEY_PREFIX='medina.partida.3.'
export const LEGACY_STATE_KEY='medina.estado.2'
export const LEGACY_POSE_KEY='medina.ubicacion.1'
export const CODE_PREFIX='MEDINA1.'
export const CANONICAL_URL='https://antoniojpan.github.io/gta-medina/'

function storage(){
 try{return typeof localStorage!=='undefined'?localStorage:null}catch{return null}
}
export function slotKey(id){return SLOT_KEY_PREFIX+id}

export function summarizeSave(state={}){
 const seals=Array.isArray(state.seals)?new Set(state.seals.filter(i=>Number.isInteger(i)&&i>=0&&i<5)).size:0
 const completed=Array.isArray(state.missions?.completed)?state.missions.completed:[]
 const questions=completed.filter(id=>typeof id==='number'&&Number.isInteger(id)).length
 const distance=Number.isFinite(state.distance)&&state.distance>0?state.distance:0
 const picked=Array.isArray(state.bag?.picked)?state.bag.picked.length:0
 return {seals,questions,distance,picked,sold:Number.isInteger(state.bag?.sold)?state.bag.sold:0,bought:Number.isInteger(state.bag?.bought)?state.bag.bought:0}
}

export function makeSave(state,savedAt=Date.now(),label=''){
 return {v:SAVE_VERSION,savedAt:Number.isFinite(savedAt)?savedAt:Date.now(),label,summary:summarizeSave(state),state}
}

export function migrateSave(raw){
 if(!raw||typeof raw!=='object')return null
 if(raw.v===SAVE_VERSION&&raw.state&&typeof raw.state==='object'&&!Array.isArray(raw.state)){
  return {
   v:SAVE_VERSION,
   savedAt:Number.isFinite(raw.savedAt)?raw.savedAt:0,
   label:typeof raw.label==='string'?raw.label:'',
   summary:raw.summary&&typeof raw.summary==='object'?{...summarizeSave(raw.state),...raw.summary}:summarizeSave(raw.state),
   state:raw.state
  }
 }
 // Formato v2 (versión 0.44.0 y anteriores): el estado iba suelto bajo medina.estado.2.
 if(raw.v===2&&raw.pose&&typeof raw.pose==='object'){
  const {v,...state}=raw
  return makeSave(state,Number.isFinite(raw.savedAt)?raw.savedAt:0,'migrada v2')
 }
 // Formato v1 de postura suelta: se envuelve como estado mínimo válido.
 if(raw.v===1&&Number.isFinite(raw.x)&&Number.isFinite(raw.z)){
  return makeSave({pose:raw,time:0,worldTime:0,distance:0,seals:[],bag:{picked:[],sold:0,bought:0},missions:{completed:[],active:[],hints:{},progress:{}},showGuide:true,waypoint:null},0,'migrada v1')
 }
 return null
}

export function loadSlot(id){
 const s=storage();if(!s)return null
 try{
  const raw=s.getItem(slotKey(id))
  if(raw){
   const save=migrateSave(JSON.parse(raw))
   if(save)return save
  }
  if(id===PRIMARY_SLOT){
   const old=s.getItem(LEGACY_STATE_KEY)
   if(old){
    const save=migrateSave(JSON.parse(old))
    if(save){save.migrated=true;if(!save.savedAt)save.savedAt=Date.now();writeSlot(PRIMARY_SLOT,save);return save}
   }
  }
 }catch{}
 return null
}

export function writeSlot(id,save){
 const s=storage();if(!s||!SLOT_IDS.includes(id)||!save)return null
 try{s.setItem(slotKey(id),JSON.stringify(save));return save}catch{return null}
}

export function saveToSlot(id,state,savedAt=Date.now(),label=''){
 return writeSlot(id,makeSave(state,savedAt,label))
}

export function deleteSlot(id){
 if(id===PRIMARY_SLOT)return false
 const s=storage();if(!s)return false
 try{if(typeof s.removeItem==='function')s.removeItem(slotKey(id));else s.setItem(slotKey(id),'');return true}catch{return false}
}

export function listSlots(){
 return SLOT_IDS.map(id=>({id,name:SLOT_NAMES[id],save:loadSlot(id)}))
}

export function formatAgo(timestamp,now=Date.now()){
 if(!Number.isFinite(timestamp)||timestamp<=0)return 'sin fecha'
 const diff=Math.max(0,now-timestamp)
 if(diff<10000)return 'hace unos segundos'
 if(diff<60000)return 'hace '+Math.floor(diff/1000)+' s'
 if(diff<3600000)return 'hace '+Math.floor(diff/60000)+' min'
 if(diff<86400000)return 'hace '+Math.floor(diff/3600000)+' h'
 return 'hace '+Math.floor(diff/86400000)+(diff<172800000?' día':' días')
}

export function requestPersistence(){
 try{
  if(typeof navigator!=='undefined'&&navigator.storage&&typeof navigator.storage.persist==='function')
   return navigator.storage.persist().catch(()=>false)
 }catch{}
 return Promise.resolve(false)
}

// --- Código de partida: MEDINA1.<checksum>.<c|r><base64url> -----------------
// Compresión LZW síncrona (12 bits, código de limpieza 4095) sobre UTF-8.
// Es igual en navegador y en Node y no depende de CompressionStream.
const B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
function bytesToB64url(bytes){
 let out=''
 for(let i=0;i<bytes.length;i+=3){
  const a=bytes[i],b=bytes[i+1]??0,c=bytes[i+2]??0,n=(a<<16)|(b<<8)|c
  out+=B64[(n>>>18)&63]+B64[(n>>>12)&63]
  if(i+1<bytes.length)out+=B64[(n>>>6)&63]
  if(i+2<bytes.length)out+=B64[n&63]
 }
 return out
}
function b64urlToBytes(text){
 if(!/^[A-Za-z0-9_-]*$/.test(text))throw new Error('El código contiene caracteres no válidos')
 const out=[]
 for(let i=0;i<text.length;i+=4){
  const c0=B64.indexOf(text[i]),c1=B64.indexOf(text[i+1]??''),c2=B64.indexOf(text[i+2]??''),c3=B64.indexOf(text[i+3]??'')
  if(c0<0||c1<0)throw new Error('Código incompleto')
  out.push((c0<<2)|((c1&48)>>>4))
  if(text[i+2]!==undefined)out.push(((c1&15)<<4)|((c2&60)>>>2))
  if(text[i+3]!==undefined)out.push(((c2&3)<<6)|(c3&63))
 }
 return new Uint8Array(out)
}
export function checksum32(text){
 let h=0x811c9dc5
 for(let i=0;i<text.length;i++){
  h^=text.charCodeAt(i)
  h=Math.imul(h,0x01000193)>>>0
 }
 return h>>>0
}
function checksumHex(text){return checksum32(text).toString(16).padStart(8,'0')}
const CLEAR=4095
function pack12(codes){
 const out=new Uint8Array(4+Math.ceil(codes.length*12/8))
 new DataView(out.buffer).setUint32(0,codes.length,true)
 let buf=0,bits=0,idx=4
 for(const c of codes){
  buf|=(c&4095)<<bits;bits+=12
  while(bits>=8){out[idx++]=buf&255;buf>>>=8;bits-=8}
 }
 if(bits>0)out[idx++]=buf&255
 return out.slice(0,idx)
}
function unpack12(bytes){
 if(bytes.length<4)throw new Error('El código está incompleto o dañado')
 const count=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength).getUint32(0,true)
 const codes=[];let buf=0,bits=0
 for(let i=4;i<bytes.length&&codes.length<count;i++){
  buf|=bytes[i]<<bits;bits+=8
  while(bits>=12&&codes.length<count){codes.push(buf&4095);buf>>>=12;bits-=12}
 }
 if(codes.length!==count)throw new Error('El código está incompleto o dañado')
 return codes
}
function lzwCompress(bytes){
 if(!bytes.length)return new Uint8Array()
 const dict=new Map();let next=256,w=bytes[0],codes=[]
 for(let i=1;i<bytes.length;i++){
  const k=bytes[i],key=w*256+k
  if(dict.has(key)){w=dict.get(key);continue}
  codes.push(w)
  if(next<CLEAR){dict.set(key,next++);w=k}
  else{codes.push(CLEAR);dict.clear();next=256;w=k}
 }
 codes.push(w)
 return pack12(codes)
}
function lzwDecompress(bytes){
 const codes=unpack12(bytes);if(!codes.length)return new Uint8Array()
 let dict=[],prev=null;const out=[]
 const reset=()=>{dict=[];for(let i=0;i<256;i++)dict.push([i])}
 reset()
 for(const code of codes){
  if(code===CLEAR){reset();prev=null;continue}
  let entry
  if(code<dict.length)entry=dict[code]
  else if(code===dict.length&&prev)entry=prev.concat(prev[0])
  else throw new Error('El código está dañado')
  for(const b of entry)out.push(b)
  if(prev&&dict.length<CLEAR)dict.push(prev.concat(entry[0]))
  prev=entry
 }
 return new Uint8Array(out)
}
export function encodeSaveCode(save){
 const json=JSON.stringify(save),raw=new TextEncoder().encode(json),zip=lzwCompress(raw)
 const useZip=zip.length&&zip.length<raw.length
 const bytes=useZip?zip:raw
 return CODE_PREFIX+checksumHex(json)+'.'+(useZip?'c':'r')+bytesToB64url(bytes)
}
export function extractCode(text){
 let code=String(text??'').trim().replace(/^["']|["']$/g,'')
 const marker=code.indexOf('#partida=')
 if(marker>=0){
  code=code.slice(marker+'#partida='.length)
  const amp=code.indexOf('&');if(amp>=0)code=code.slice(0,amp)
  try{code=decodeURIComponent(code)}catch{}
 }
 return code.trim()
}
export function decodeSaveCode(text){
 const code=extractCode(text)
 const m=/^MEDINA1\.([0-9a-f]{8})\.([cr])([A-Za-z0-9_-]+)$/.exec(code)
 if(!m)throw new Error('Código de partida no válido')
 let bytes=b64urlToBytes(m[3])
 if(m[2]==='c')bytes=lzwDecompress(bytes)
 const json=new TextDecoder().decode(bytes)
 if(checksumHex(json)!==m[1])throw new Error('El código está incompleto o dañado')
 let data
 try{data=JSON.parse(json)}catch{throw new Error('La partida del código no se puede leer')}
 const save=migrateSave(data)
 if(!save)throw new Error('La partida del código no es válida')
 return save
}
