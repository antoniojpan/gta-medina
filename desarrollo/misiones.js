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

// El diario y los diálogos llaman al mismo planificador que el callejero.
export function createJournal({$,bag,progress,nextPatch,travel,finish,ring,pause}){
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
  for(const [name,fn] of options){
   const b=document.createElement('button')
   b.textContent=name;b.onclick=fn;buttons.append(b)
  }
  if(!panel.open)panel.showModal()
  panel.scrollTop=0;buttons.children[0]?.focus({preventScroll:true})
 }
 function route(label,item){
  return [label,()=>{close();travel(item?.place)}]
 }
 function gather(){
  return bag.count===bunch?route('Vender la maceta · Ir a ver a Lola',buyer):
   route('Buscar espárragos · '+bag.count+' de '+bunch,nextPatch())
 }
 function bakeries(){
  return shops.map(shop=>route(shop.place[0]+' · '+shop.address.replace(', ', ', '),shop))
 }
 function shopList(){
  show('Misión 2   /   Alfajores de Medina','Elige una pastelería',
   'Cada alfajor cuesta '+price+' €. Te marco el camino hasta el mostrador. Allí pulsa Hablar para comprar.',
   [...bakeries(),['Volver a misiones',menu]])
 }
 function menu(){
  const {seals,driving}=progress()
  const step=bag.count===bunch?'Lleva la maceta a Lola, en el patio de la Plaza de Abastos.':
   bag.cash>=price?'Ya puedes comprar alfajores. También puedes volver al camino del castillo para reunir otra maceta.':
   'Recoge '+bunch+' espárragos en el camino del castillo. Lola te dará '+sale+' € por la maceta en la Plaza de Abastos.'
  const tasks=[gather(),['Comprar alfajores · '+price+' €',shopList]]
  if(bag.cash>=price&&bag.count<bunch)tasks.reverse()
  if(seals<5)tasks.push(route('Tutorial · Los cinco sellos   '+seals+'/5',null))
  else tasks.push(['Tutorial completado · 5/5 sellos',close])
  show('Medina Sidonia   /   '+bag.sold+(bag.sold===1?' maceta vendida':' macetas vendidas'),'Misiones',
   step+(driving?' Al elegir un destino verás la ruta en el mapa.':' Elige un destino para ir a pie con el paseo automático.'),tasks)
 }
 function talk(person){
  if(person===buyer){
   const full=bag.count===bunch,left=bunch-bag.count
   show('Plaza de Abastos   /   Frutería','Lola',full?
    '¡Qué buena maceta! Te doy '+sale+' € por los '+bunch+' espárragos. ¿Hacemos trato?':
    'Te compro la maceta entera por '+sale+' €. '+(left===1?'Te falta un espárrago.':'Te faltan '+left+' espárragos.')+' Búscalos junto al camino del castillo.',
    [full?['Vender la maceta   +'+sale+' €',()=>{
     if(!bag.sell())return
     finish(buyer);ring()
     show('Misión 1 completada   /   +'+sale+' €','¡Maceta vendida!',
      'Gracias, me vienen de maravilla para el revuelto. Si te apetece un alfajor, ¿a qué pastelería vas a ir?',bakeries())
    }]:gather(),['Preguntar por los alfajores',shopList]])
  }else if(shops.includes(person)){
   const canBuy=bag.cash>=price
   show(person.place[0],person.name,canBuy?
    '¡Buenas! Son '+price+' € por alfajor. ¿Te envuelvo uno?':
    'El alfajor cuesta '+price+' €. Si necesitas dinero, Lola compra macetas de espárragos en la Plaza de Abastos.',
    [canBuy?['Comprar un alfajor   −'+price+' €',()=>{
     if(!bag.buy())return
     finish(person);ring()
     show('Misión 2 completada   /   −'+price+' €','¡Que lo disfrutes!',
      'Te llevas un alfajor de '+person.place[0]+'. Te quedan '+bag.cash+' €.',
      [...(bag.cash>=price?[['Pedir otro',()=>talk(person)]]:[]),['Ver misiones',menu]])
    }]:gather(),['Preguntar por la otra pastelería',shopList]])
  }else{
   const [name,hint]=neighbours[person.index%neighbours.length]
   show('Conversación   /   '+person.street,name,hint,[gather(),['¿Dónde venden alfajores?',shopList],['Ver misiones',menu]])
  }
 }
 $('missions').onclick=menu;$('dismiss').onclick=close
 return {menu,talk,close,get open(){return !!panel.open}}
}
