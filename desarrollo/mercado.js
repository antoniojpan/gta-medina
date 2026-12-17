import * as T from 'three'
import {lit} from './luz.js'

// Origen en el centro de la verja. u crece hacia Atahona, d hacia San Juan.
// El retranqueo real entre los vértices 6 y 9 mide 7,2 por 4,2 metros.
const {PI,sin,cos,abs,hypot,atan2}=Math
const a=PI/2+.191,sa=sin(a),ca=cos(a),x0=-13.53,z0=-65.275,floorY=.9
export const marketPoint=(u,d)=>[x0+ca*u+sa*d,z0-sa*u+ca*d]
export const marketHeading=a
export const marketDestination=['Plaza de Abastos',...marketPoint(0,-13.85).map(v=>Math.round(2*v)/2)]
const corners=ps=>ps.map(p=>marketPoint(...p))
export const marketPatio=corners([[-1.42,.3],[1.42,.3],[1.42,-4.2],[10.5,-4.2],[10.5,-24.4],[-10.5,-24.4],[-10.5,-4.2],[-1.42,-4.2]])
// En tercera persona la cámara puede quedar por encima del dintel aunque
// los pies pasen por el hueco. Mantener el tramo de visión bajo la puerta.
export function hitsMarketLintel(x,y,z){
 if(y<floorY+2.35||x< -19||x> -16||z< -68||z> -62)return false
 const d=(x-x0)*sa+(z-z0)*ca
 return abs(d+4.09)<.35&&abs((x-x0)*ca-(z-z0)*sa)<1.86
}
export function marketFloor(x,z){
 if(x< -43||x> -12||z< -79||z> -48)return null
 const u=abs((x-x0)*ca-(z-z0)*sa),d=(x-x0)*sa+(z-z0)*ca
 if(d<=-4.2&&d>=-24.4&&u<=10.5)return floorY
 if(d<=.3&&d> -4.2&&u<=1.42)return floorY-(d+4.2)*.05
 return null
}
export function marketMap(c,full){
 c.beginPath();marketPatio.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z))
 c.closePath();c.fillStyle='#ffefd0';c.fill()
 if(full){
  const [,x,z]=marketDestination
  c.save();c.textAlign='center';c.font='bold 6px sans-serif';c.lineWidth=1.6
  c.strokeStyle='#fff9e2';c.fillStyle='#79442e'
  c.strokeText('Abastos',x,z+2);c.fillText('Abastos',x,z+2);c.restore()
 }
}

export function buildMarket({scene,frame,piece,cyl,ball,block,poly,tri,paintTex,height,bench,lamp,crowns},ring){
 const pt=marketPoint,f=frame(x0,z0,a,floorY)
 const white=0xfffcf4,sand=0xe1c7a2,stone=0xc6a785,iron=0x203036,wood=0x915335
 const pos=(u,y,d)=>{let [x,z]=pt(u,d);return [x,floorY+y,z]}
 const stop=(u,d,w,h)=>block(...pt(u,d),w,h,a)
 const rod=(u,y,d,w,h,c)=>cyl(...pos(u,y,d),w,h,c)
 const fruit=(u,y,d,w,h,r,c,angle=0)=>piece(ball,...pos(u,y,d),w,h,r,c,a+angle)
 let seed=1871
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function panel(g,m,u,v,d,angle=0){
  const o=new T.Mesh(g,m)
  o.position.set(...pos(u,v,d));o.rotation.y=a+angle;o.receiveShadow=true;scene.add(o)
  return o
 }
 function inscription(text,u,v,d,w,h,bg,color,angle=0){
  const e=document.createElement('canvas');e.width=1024;e.height=128
  const c=e.getContext('2d')
  c.fillStyle=bg;c.fillRect(0,0,1024,128)
  c.textAlign='center';c.fillStyle=color;c.font='bold 82px Georgia, serif'
  c.fillText(text,512,92,965)
  const map=new T.CanvasTexture(e);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  panel(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map}),u,v,d,angle)
 }
 // El contorno de atrás sigue la manzana catastral. La azotea deja libre
 // el rectángulo de la cubierta acristalada y el zaguán de San Juan.
 const perimeter=[...ring.slice(9),...ring.slice(0,7)]
 const roof=[...perimeter,...corners([[3.6,-4.24],[9.6,-4.24],[9.6,-23.45],[-9.6,-23.45],[-9.6,-4.24],[-3.6,-4.24]])]
 const top=5.28
 for(const face of T.ShapeUtils.triangulateShape(roof.map(p=>new T.Vector2(...p)),[]))
  tri(...face.map(i=>[roof[i][0],top,roof[i][1]]),0xc89b78)
 for(let j=1;j<perimeter.length;j++){
  const [x,z]=perimeter[j-1],[X,Z]=perimeter[j]
  tri([x,-1,z],[x,top,z],[X,top,Z],white);tri([x,-1,z],[X,top,Z],[X,-1,Z],white)
 }
 poly([...perimeter,...marketPatio.slice(1),marketPatio[0]],.47,[],true,'Mercado')
 const tiles=paintTex(512,c=>{
  c.fillStyle='#ad9f8c';c.fillRect(0,0,512,512)
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   c.fillStyle=['#e3d8c6','#e6d9c6','#eddfc9','#efe2d1','#dbcebc'][Math.floor(rand()*5)]
   c.fillRect(i*64+1,j*64+1,63,63)
  }
  for(let k=0;k<22000;k++){
   c.fillStyle=k%2?'#875e4220':'#fff9e533'
   c.fillRect(rand()*512,rand()*512,1+rand()*2,1.5)
  }
 },5)
 const floor=panel(new T.PlaneGeometry(24,22),new T.MeshLambertMaterial({map:tiles}),0,0,-15.2)
 floor.rotation.order='YXZ';floor.rotation.x=-PI/2
 const slope=panel(new T.PlaneGeometry(7.25,4.5*hypot(1,.05)),new T.MeshLambertMaterial({map:tiles.clone()}),0,-.1125,-1.95)
 slope.material.map.repeat.set(1.5,1);slope.rotation.order='YXZ';slope.rotation.x=-PI/2+Math.atan(.05)
 // Un único lote transparente. No proyecta una sombra opaca sobre los puestos.
 const panes=[]
 function glass(A,B,C,D){for(const p of [A,B,C,A,C,D])panes.push(...pos(...p))}
 const front=(l,r,b,t,d)=>glass([l,b,d],[r,b,d],[r,t,d],[l,t,d])
 const beam=(g,l,y,r,v,d,w,h,c=iron)=>g((l+r)/2,(y+v)/2,d,hypot(r-l,y-v),w,h,c,atan2(v-y,r-l))
 function plant(u,d,y,s){
  rod(u,y+.19*s,d,.65*s,.38*s,0xa34e33)
  rod(u,y+.39*s,d,.79*s,.13*s,0xd58455)
  for(let j=0;j<13;j++){
   const t=j*2.4,r=s*rand()*.32
   fruit(u+r*cos(t),y+.54*s,d+r*sin(t),s*.17,s*(.14+rand()*.37),s*.16,j%2?0x427446:0x688d36,t)
  }
 }
 // Fachada histórica. Huecos de forja enmarcados en piedra y pretil de azotea.
 for(const side of [-1,1]){
  const L=side<0?11.45:15.32,u=side*(3.6+L/2)
  f(u,1.73,-.22,L,5.28,.45,white)
  f(u,-.24,.045,L,1.45,.12,0xe3d7c3)
  for(const [v,h,b] of [[3.69,.13,.23],[3.85,.16,.35],[4.32,.16,.28]])f(u,v,.035,L+.06,h,b,white)
  for(let j=0;j<=8;j++){
   let x=u+L*(j/8-.5)*.972
   f(x,4.53,0,.37,.31,.4,white);f(x,4.73,0,.45,.12,.49,0xeee7d7)
  }
  f(u,5.04,-2.14,L-.35,1.32,3.54,white)
  f(u,5.36,-.35,L-.57,.55,.055,0x5e808b)
  f(u,5.78,-.46,L-.24,.16,.43,white)
  for(let j=-5;j<=5;j++)f(u+j*(L-.65)/10,5.34,-.305,.047,.62,.06,iron)
  front(u-L/2,u+L/2,4.38,4.99,-.12)
  f(u,5,-.12,L,.044,.05,iron)
  f(side*3.74,2,-2.11,.29,4.92,4.25,white)
  for(let j=-1;j<=1;j++){
   const q=u+j*L*.315,w=j?1.32:2.48,base=j?.64:-.78,t=j?2.74:2.89
   f(q,(base+t)/2,.12,w,t-base,.075,0x273333)
   for(let s of [-1,1])f(q+s*(w/2+.112),(t+base)/2,.16,.22,t-base,.23,sand)
   f(q,t+.13,.16,w+.46,.26,.23,sand)
   f(q,t+.31,.16,w+.69,.105,.36,0xf0dfc4)
   if(j)f(q,base,.22,w+.33,.16,.34,sand)
   else{
    f(q,3.65,.18,3.3,1.07,.42,white)
    f(q,4.25,.18,3.62,.16,.61,sand)
    inscription(side>0?'AÑO DE 1871':'MERCADO',q,3.69,.4,2.52,.38,'#fff6df','#504537')
    for(let k=-4;k<=4;k++){
     const x=k*.31
     f(q+x,2.92-.18*x*x,.205,.317,.41,.19,stone,-.33*x)
    }
   }
   for(let k=-w/2+.08;k<w/2;k+=.14)f(q+k,(t+base)/2,.205,.029,t-base,.036,iron)
   for(let y=base+.27;y<t;y+=.69)f(q,y,.22,w,.053,.045,iron)
  }
  // Verja baja, pilastras y hojas correderas abiertas.
  for(let i=0;i<5;i++){
   const x=side*(4.17+i*1.22)
   const [X,Z]=pt(x,4.85)
   const y=height(X,Z)-floorY+.065
   f(x,y,4.85,1.215,.024,.22,0x555d5c)
   for(let j=-4;j<=4;j++)f(x+j*.129,y+.016,4.85,.063,.014,.148,0x172125)
  }
  const q=2.58*side
  f(q,.05,0,2.1,1,.4,0xbca88e);f(q,.58,0,2.14,.11,.5,sand)
  for(const x of [1.59,3.47]){
   f(x*side,.61,0,.33,1.94,.39,stone);f(x*side,1.63,0,.45,.14,.53,sand)
  }
  for(let j=0;j<11;j++){
   const x=q+(j-5)*.15
   f(x,1.1,0,.032,1,.035,iron);f(x,1.63,0,.085,.085,.055,iron,PI/4)
  }
  for(let y of [.72,1.45])f(q,y,0,1.95,.049,.05,iron)
  plant(side*1.98,.83,height(...pt(side*1.98,.83))-floorY+.04,1.15)
  stop(side*1.98,.83,.62,.62)
  f(q,.48,-2.85,.56,1.17,.54,0x147168);f(q,1.1,-2.85,.63,.1,.59,iron)
  front(side*1.46,side*3.61,0,2.51,-4.08)
  for(const x of [1.46,1.58,2.46,3.55])f(x*side,1.25,-4.08,.055,2.58,.089,iron)
  for(const y of [.09,1.13,2.45])f(q,y,-4.08,2.16,.065,.09,iron)
 }
 // Pizarra a la entrada del café de San Juan.
 const yCafe=height(...pt(-3.28,1.56))-floorY+.065
 f(-3.28,yCafe+.67,1.56,.82,1.34,.12,wood)
 f(-3.28,yCafe+.72,1.56,.73,1.09,.15,0x244341)
 for(const [i,t] of ['CAFÉ','Y','TAPAS'].entries())inscription(t,-3.28,yCafe+.99-.26*i,1.645,.68,.18,'#244341','#fff2c6')
 stop(-3.28,1.56,.81,.21)
 // Pórtico acristalado y cerchas a dos aguas.
 const R=9.6,mid=-13.85,entry=mid+R,back=mid-R,bay=2*R/5
 const eaves=7.65,ridge=10.12,roofY=u=>ridge-abs(u)*(ridge-eaves)/R
 f(0,2.77,-4.09,7.37,.57,.29,iron)
 inscription('P L A Z A   D E   A B A S T O S',0,2.78,-3.93,6.91,.52,'#233236','#eee9da')
 front(-3.6,3.6,3.03,eaves,entry)
 for(let j=-3;j<=3;j++)f(j*1.2,(3+roofY(j*1.2))/2,entry,.061,roofY(j*1.2)-3,.11,iron)
 for(let v of [4.52,6.16,eaves])f(0,v,entry,7.28,.074,.1,iron)
 for(const s of [-1,1]){
  const u=s*R
  glass([0,ridge,entry],[u,eaves,entry],[u,eaves,back],[0,ridge,back])
  for(let d of [entry,back])glass([0,eaves,d],[u,eaves,d],[0,ridge,d],[0,ridge,d])
  for(let i=0;i<8;i++)f(s*i*1.2,roofY(i*1.2),mid,.063,.078,R*2+.16,iron)
  f(s*6.64,5.94,entry+.05,6.02,3.42,.18,white)
  f(s*6.57,6.07,entry-.065,5.23,1.77,.06,0x729da7)
 }
 for(let j=0;j<=10;j++){
  const d=entry-bay*j/2
  for(let s of [-1,1])beam(f,0,ridge,s*R,eaves,d,j%2?.084:.17,.14)
  if(j%2)continue
  f(0,eaves,d,R*2,.115,.15,iron)
  for(let i=-3;i<=3;i++){
   const u=2.4*i
   f(u,(roofY(u)+eaves)/2,d,.072,roofY(u)-eaves,.086,iron)
   beam(f,u,eaves,u+(i<0?-2.4:2.4),roofY(u+(i<0?-2.4:2.4)),d,.06,.076)
  }
  beam(f,0,eaves,-2.4,roofY(2.4),d,.06,.076)
 }
 const glassGeo=new T.BufferGeometry()
 glassGeo.setAttribute('position',new T.Float32BufferAttribute(panes,3));glassGeo.computeVertexNormals()
 scene.add(new T.Mesh(glassGeo,new T.MeshPhongMaterial({color:0x9bd5de,specular:0xffffff,
  shininess:36,opacity:.23,transparent:true,side:T.DoubleSide,depthWrite:false})))

 // Arcos rebajados con intradós real. La imposta y el arco de piedra
 // sobresalen de las enjutas de cal, sin rellenar de blanco el vano.
 function archShape(trim){
  const g=new T.Shape(),r=bay/2
  const y=trim?3.04:3.33
  g.moveTo(-r,y);g.quadraticCurveTo(0,y+1.48,r,y)
  if(trim){g.lineTo(r,3.35);g.quadraticCurveTo(0,4.83,-r,3.35)}
  else{g.lineTo(r,4.36);g.lineTo(-r,4.36)}
  g.closePath()
  return new T.ExtrudeGeometry(g,{depth:trim?.56:.4,curveSegments:16,bevelEnabled:false})
 }
 const arch=archShape(false),voussoir=archShape(true)
 const names=[['FRUTERÍA','PESCADERÍA','PANADERÍA','CARNICERÍA','BAR · CAFÉ'],
  ['HORNO','CHARCUTERÍA','LA CANTINA','VERDURAS','MARISCOS'],
  [],['PESCADOS','DULCES','CARNES','BODEGA','LA HUERTA']]
 const signs=['#285848','#275470','#985628','#853c32','#265958']
 const shades=[0xc9ae7b,0x689ea2,0xdfb66f,0xbe7860,0x65a494]
 for(let side=0;side<4;side++){
  // Cada galería mira hacia el centro.
  const b=side*PI/2,c=cos(b),s=sin(b)
  const point=(u,d)=>[u*c+d*s,mid-u*s+d*c]
  const at=(u,v,d)=>pos(u*c+d*s,v,mid-u*s+d*c)
  const g=frame(...pt(...point(0,0)),a+b,floorY)
  // El acceso principal es más ancho que un vano de la galería.
  const pitch=side===2?3:bay
  for(let i=0;i<5;i++){
   const u=side===2?Math.sign(i-2)*(3.6+pitch*(abs(i-2)-.5)):(i-2)*bay
   if(side!==2||i!==2){
    piece(arch,...at(u,0,-R-.2),pitch/bay,1,1,white,a+b)
    piece(voussoir,...at(u,0,-R-.28),pitch/bay,1,1,sand,a+b)
   }
   const x=side===2&&i===2?-3.6:u-pitch/2
   for(const [y,w,h,color] of [[.23,.65,.46,stone],[.5,.57,.12,sand],[1.75,.41,2.42,0xecd5b6],
    [2.91,.54,.11,stone],[3.025,.61,.12,sand],[3.13,.77,.1,0xf5dfc2]])g(x,y,-R,w,h,w,color)
   stop(...point(x,-R),.63,.63)
   if(side===2){
    if(abs(i-2)===1){
     const x=Math.sign(u)*6.66
     g(x,2,-R-.42,6.08,4.98,.36,white)
     g(x,.42,-R-.215,6.08,.87,.08,0xe6d7bd)
     g(x,.91,-R-.15,6.08,.11,.14,stone)
    }
    continue
   }
   const type=(i+2*side)%5
   g(u,1.87,-12,bay,4.5,.25,0x423930)
   g(u,3.09,-10.51,bay-.11,.8,.085,0xe9c999)
   for(let j=0;j<10;j++)g(u+(j-4.5)*.367,2.72,-10.46,.366,.15,.13,j%2?0xf9e6c1:shades[type])
   const [U,D]=point(u,-10.393)
   inscription(names[side][i],U,3.09,D,2.73,.46,signs[type],'#fff4d4',b)
   // Los mostradores se distinguen también de cerca por su mercancía.
   const shelf=[0x658153,0x58959b,0xb47d43,0x934839,0x396667][type]
   g(u,1.83,-11.86,bay-.12,1.87,.074,shelf)
   for(let k=0;k<3;k++){
    if(type===3&&k>0)continue
    g(u,1.26+k*.42,-11.6,bay-.16,.075,.68,wood)
    for(let n=-4;n<=4;n++){
     const x=u+n*.36,y=1.44+k*.42
     if(type===4){
      const tint=[0x293f31,0xc2833a,0x683629][(n+k+6)%3]
      g(x,y-.04,-11.55,.118,.26,.12,tint)
      g(x,y+.119,-11.55,.057,.12,.064,tint)
      g(x,y-.04,-11.478,.12,.115,.019,0xffe6bc)
     }else if(type===1){
      if(n%2!==0)continue
      g(x,y,-11.58,.66,.28,.46,0xcae1de)
      g(x,y,-11.344,.29,.054,.03,0x356572)
     }else{
      const tint=type===2?(k%2?0xd59349:0xebb96b):[0xbb4b26,0xe5ab36,0x7d9132,0xd95327][(n+4+k)%4]
      piece(ball,...at(x,y,-11.55),.166,.16,type===2?.32:.166,tint,a+b)
     }
    }
   }
   if(type===3)for(let k=-3;k<=3;k++){
    const x=u+k*.45
    g(x,2.31,-11.42,.057,.62,.045,0xdeb47d)
    piece(ball,...at(x,1.99+rand()*.16,-11.42),.182,.35,.15,0x953a2b,a+b,0,-.17)
    g(x,2.28,-11.42,.174,.11,.16,0xfcdb9d)
   }
   g(u,2.65,-10.81,2.67,.08,.23,lit(0xffedce,'shop'))
   g(u,.43,-10.92,bay-.08,.86,1.18,shelf)
   g(u,.89,-10.92,bay-.04,.11,1.35,0xf6e9d7)
   g(u,.09,-10.31,bay-.08,.16,.12,0x49392e)
   for(let n=-6;n<=6;n++)g(u+n*.28,.51,-10.319,.031,.65,.062,type===1?0xeedfc3:wood)
   for(let k=-1;k<=1;k++){
    const q=u+k*1.18
    g(q,1.01,-10.85,1.14,.18,.91,0x98633f)
    g(q,1.016,-10.37,1.12,.105,.05,0xd19c63)
    const tint=[[0xe2a622,0xca3621,0x779834],[0x9bbbc5,0xd9dede,0x87a5ac],[0xc6813c,0xe7ac56,0xecc78d],
     [0xce7160,0xb54732,0xda8872],[0xe0c289,0x7d4227,0xf0dda9]][type][k+1]
    for(let n=0;n<12;n++){
     const fish=type===1
     piece(ball,...at(q+(n%4-1.5)*.255,1.126+rand()*.07,-10.8+(Math.floor(n/4)-1)*.26),
      fish?.084:.138,.098,fish?.208:.139,tint,a+b+rand()*.4)
    }
   }
   if(i%2===0){
    g(u,3.23,-8.84,.025,2.2,.025,iron)
    g(u,2.69,-8.84,.42,.13,.42,iron)
    g(u,2.58,-8.84,.3,.13,.3,lit(0xffe6a8,'lantern'))
   }
  }
  if(side!==2){
   g(0,5.98,-R-.14,19.37,3.36,.3,0xa0c9cc)
   g(0,6.36,-R+.034,19.22,1.46,.055,0x58808d)
  }
  for(const [y,w,h,color] of [[4.29,.88,.18,sand],[4.45,1.02,.16,white],[4.62,.76,.17,stone],
   [4.78,.6,.18,white],[5.65,.17,.086,iron],[7.12,.17,.094,iron],[7.43,.5,.28,white],[7.64,.52,.15,iron]]){
   if(side===2)for(let s of [-1,1])g(s*6.65,y,-R,6.1,h,w,color)
   else g(0,y,-R,R*2+.1,h,w,color)
  }
  for(let j=-8;j<=8;j++)if(side!==2||abs(j)>3)g(j*1.2,6.03,-R+.1,.061,2.49,.1,iron)
 }
 // Tablones de pizarra en la galería de acceso.
 for(let s of [-1,1]){
  const u=s*5.07
  f(u,1.99,entry+.077,1.72,1.78,.11,wood)
  f(u,1.99,entry+.005,1.59,1.66,.08,0x244341)
  inscription(s>0?'DE LA HUERTA':'DE LA BAHÍA',u,2.43,entry-.05,1.51,.23,'#244341','#f8e6ab',PI)
  for(let i=0;i<3;i++)inscription((s>0?['Tomates','Naranjas','Aceitunas']:['Atún','Caballas','Chocos'])[i],u,2.1-.27*i,entry-.05,1.38,.2,'#244341','#f4f0e2',PI)
  plant(s*7.63,entry-.81,0,1.3);stop(s*7.63,entry-.81,.74,.74)
 }
 // Mesas de degustación. Dejar libre la visual desde la calle hasta el fondo.
 function table(u,d,tint){
  stop(u,d,2.4,1.14)
  rod(u,.41,d,.12,.8,iron);rod(u,.06,d,.63,.1,iron)
  f(u,.81,d,1.25,.079,1.17,white)
  f(u,.862,d,.56,.035,1.18,tint)
  for(let s of [-1,1]){
   const x=u+s*.99
   f(x,.47,d,.5,.067,.52,tint)
   for(let h of [-1,1]){
    f(x+s*.205,.465,d+h*.208,.044,.93,.045,iron)
    f(x-s*.205,.234,d+h*.208,.044,.47,.045,iron)
   }
   for(let j=0;j<3;j++)f(x+s*.21,.65+j*.126,d,.06,.098,.5,tint)
   rod(u+s*.405,.88,d,.275,.04,white)
  }
  rod(u,.99,d,.133,.23,0x33746b)
  for(let j=0;j<5;j++)fruit(u+.09*cos(j*2.4),1.16+rand()*.1,d+.09*sin(j*2.4),.072,.075,.075,j%2?0xc64e41:0xf9cd7a)
 }
 for(let s of [-1,1]){
  for(let d of [-7,-20.3]){plant(s*7.8,d,0,1.55);stop(s*7.8,d,1,1)}
  for(let j=0;j<3;j++)table(s*5,-9.6-j*4.32,[0x579b99,0xf5ebd4,0x6392aa][(j+s+1)%3])
  bench(...pt(s*7,1.37),a)
  bench(...pt(s*12.3,1.37),a)
  lamp(...pt(s*4.22,2.79))
  stop(s*4.22,2.79,.24,.24)
 }
 // Copas recortadas de San Juan, con el mismo follaje que la Alameda.
 const row=[-14,-9.55,-5.7,5.7,10.38,14.67]
 const leaf=new T.InstancedMesh(crowns.geometry,crowns.material,row.length)
 row.forEach((u,i)=>{
  const d=3.47,[x,z]=pt(u,d),y=height(x,z)
  stop(u,d,.65,.65)
  f(u,y-floorY+.043,d,1.36,.055,1.36,0x5c5547)
  cyl(x,y+1.22,z,.215,2.44,0x634737)
  const o=new T.Object3D()
  o.position.set(x,y+2.03,z);o.rotation.y=i*1.83;o.scale.set(.88,.7,.88);o.updateMatrix()
  leaf.setMatrixAt(i,o.matrix)
 })
 leaf.castShadow=leaf.receiveShadow=true;leaf.computeBoundingSphere();scene.add(leaf)
 return leaf
}
