import {batch,turning} from './tallerSantiago.js'
import {canvases} from './pinturaSantiago.js'
import {axis,point,gate} from './plantaSantiago.js'
const {cos,sin,PI}=Math
const sides=[-1,1]
const walnut=0x66371e,cedar=0x8c4f2b,shadow=0x3c201a,brass=0xb98041,gold=0xf3cb76
const linen=0xfff9e8,silver=0xdedbcf,iron=0x292527,wine=0x861b38,clay=0x93492f,skin=0xe7ad7f
const shafts=turning([[0,0],[.57,0],[.57,.055],[.45,.063],[.5,.1],[.45,.15],[.39,.81],[.43,.84],[.56,.91],[.53,.97],[.6,1],[0,1]])
const gown=turning([[0,0],[.244,0],[.225,.07],[.19,.25],[.156,.52],[.137,.63],[.18,.74],[.112,.8],[0,.8]],14)
function carving(f,x,y,r,k,c,mantle,kind='virgen'){
 const naz=kind==='nazareno',saint=kind==='santiago',beard=naz||saint,mary=kind==='dolorosa'||kind==='virgen'
 f.shape(gown,x,y,r,k,k,k,c)
 for(let j=-4;j<=4;j++){
  const t=j*.339
  f.rod([x+k*.216*sin(t),y+.034*k,r+k*.217*cos(t)],
   [x+k*.123*sin(t),y+k*(.57+j*.008),r+k*.123*cos(t)],.027*k,j%3?c:mantle)
 }
 for(const i of sides){
  const u=x+i*k*.17
  f.orb(u,y+.45*k,r-.012*k,.092*k,.367*k,.163*k,mantle,i*.133)
  const elbow=[x+i*.217*k,y+.528*k,r+.114*k]
  f.rod([u,y+.711*k,r+.053*k],elbow,.127*k,c)
  f.orb(...elbow,.064*k,.068*k,.072*k,c)
  f.rod(elbow,[x+i*.065*k,y+(.64-i*.047)*k,r+.212*k],.104*k,c)
  f.orb(x+i*.062*k,y+(.655-i*.048)*k,r+.217*k,.052*k,.032*k,.04*k,skin,-i*.56)
  f.line(u,y+.493*k,x+i*.226*k,y+.54*k,r+.217*k,.018*k,.02*k,gold)
  f.line(x+i*.184*k,y+.746*k,x,y+.615*k,r+.171*k,.02*k,.023*k,gold)
  f.orb(x+i*.087*k,y+.862*k,r,.044*k,.127*k,.088*k,shadow)
  if(mary){
   f.orb(x+i*.121*k,y+.831*k,r-.016*k,.054*k,.193*k,.142*k,mantle,.18*i)
   f.line(x+i*.111*k,y+.929*k,x+i*.154*k,y+.721*k,r+.107*k,.011*k,.014*k,gold)
  }
 }
 f.orb(x,y+.86*k,r+.03*k,.093*k,.119*k,.089*k,skin)
 f.orb(x,y+.943*k,r,.114*k,.064*k,.113*k,shadow)
 if(mary){
  f.orb(x,y+.989*k,r-.015*k,.147*k,.048*k,.143*k,mantle)
  f.arch(x,y+.913*k,r+.119*k,.109*k,.079*k,.012*k,.019*k,gold,14)
  for(let i=-2;i<=2;i++)f.orb(x+i*.037*k,y+.988*k,r+.117*k,.01*k,.019*k,.009*k,gold)
 }
 for(const i of sides){
  f.line(x+i*.019*k,y+.903*k,x+i*.057*k,y+.901*k,r+.119*k,.006*k,.008*k,walnut)
  f.orb(x+i*.067*k,y+.85*k,r+.097*k,.016*k,.013*k,.005*k,0xd78b68)
 }
 f.orb(x,y+.865*k,r+.122*k,.011*k,.025*k,.016*k,skin)
 for(const i of sides)f.orb(x+i*.037*k,y+.881*k,r+.117*k,.014*k,.006*k,.006*k,shadow,-i*.13)
 f.orb(x,y+.832*k,r+.119*k,.022*k,.005*k,.006*k,0x743325)
 if(beard)f.orb(x,y+.789*k,r+.067*k,.077*k,.067*k,.053*k,shadow)
 f.orb(x,y+.547*k,r,.168*k,.026*k,.166*k,brass)
 for(let j=-3;j<=3;j++){
  const t=j*.358
  f.orb(x+.22*k*sin(t),y+.066*k,r+.221*k*cos(t),.012*k,.019*k,.012*k,gold)
 }
 if(naz||saint){
  f.line(x-.168*k,y+.716*k,x+.17*k,y+.718*k,r+.163*k,.015*k,.019*k,gold)
  for(const i of sides)f.line(x,y+.62*k,x+i*.114*k,y+.785*k,r+.17*k,.016*k,.012*k,gold)
 }
 if(naz){
  // Visto de frente el larguero descansa en el hombro, sin cruzar el rostro.
  f.line(x+.104*k,y+.325*k,x+.226*k,y+1.224*k,r+.262*k,.052*k,.062*k,shadow)
  f.line(x+.089*k,y+.985*k,x+.367*k,y+.928*k,r+.258*k,.054*k,.063*k,shadow)
  f.line(x+.125*k,y+.324*k,x+.242*k,y+1.217*k,r+.296*k,.011*k,.014*k,brass)
  f.orb(x+.145*k,y+.603*k,r+.302*k,.045*k,.041*k,.025*k,skin)
  for(const i of [-1,0,1])f.line(x+i*.064*k,y+.96*k,x+i*.12*k,y+1.087*k,r+.003*k,.027*k,.03*k,gold)
 }else{
  f.orb(x,y+.9*k,r-.079*k,.173*k,.177*k,.023*k,brass)
  for(let j=0;j<=14;j++){
   const a=j*PI/14
   f.line(x+.16*k*cos(a),y+k*(.89+.16*sin(a)),x+.207*k*cos(a),y+k*(.89+.218*sin(a)),r-.078*k,.018*k,.017*k,gold)
  }
  if(saint){
   f.col(x-.31*k,y+.535*k,r+.07*k,.034*k,1.08*k,brass)
   f.orb(x-.31*k,y+1.081*k,r+.07*k,.041*k,.044*k,.042*k,gold)
  }
 }
}
function cornice(f,x,y,r,w){
 for(const [dy,h,d,c,l] of [[-.102,.067,.18,cedar,-.055],[-.046,.058,.22,brass,0],[.019,.09,.26,walnut,.04],[.079,.046,.33,gold,.1]])
  f(x,y+dy,r,w+l,h,d,c)
}
function column(f,x,y,r,w,h){
 f.shape(shafts,x,y,r,w,h,w,brass)
 for(const i of sides)f(x,y+h/2+i*h*.47,r,w*1.41,.102,w*1.4,gold)
 f.col(x,y+h*.192,r,w*.968,.042,gold)
 f.col(x,y+h*.813,r,w*.91,.048,gold)
}
function curtain(f,x,y,r,w,h){
 for(let j=-4;j<=4;j++){
  f(x+j*w/9,y,r+.045*(j%2),w*.121,h,.112,j%2?wine:0x660d28)
 }
 f(x,y+h/2,r,w+.184,.076,.183,brass)
}
function bouquet(f,x,y,r,k){
 f.col(x,y+.136*k,r,.22*k,.26*k,brass);f.col(x,y+.26*k,r,.28*k,.06*k,gold)
 for(let j=0;j<12;j++){
  const dx=.21*cos(j*2.35)*k,dz=.18*sin(j*2.35)*k,h=y+(.385+j%4*.07)*k
  f.rod([x,y+.22*k,r],[x+dx,h,r+dz],.034*k,0x41602c)
  f.orb(x+dx,h,r+dz,.088*k,.074*k,.083*k,[0xe9dbbc,0xcd7097,0x9a3670,0x6a4887][j%4])
 }
}
export function altars(ctx,grit){
 const {scene,paintTex,block}=ctx
 const b=batch(scene,'Santiago · retablos y sillería',grit,.84,true)
 const pic=batch(scene,'Santiago · lienzos',canvases(paintTex))
 const fire=batch(scene,'Santiago · cirios',null,2.1)
 function candle(f,x,y,r,k=1){
  for(const [h,w,d,c] of [[.031,.176,.062,brass],[.18,.046,.28,gold],[.214,.081,.099,brass],[.341,.14,.046,gold],[.565,.047,.45,linen]])
   f.col(x,y+h*k,r,w*k,d*k,c)
  fire.frame().orb(...f.point(x,y+.838*k,r),.027*k,.065*k,.027*k,0xffd06a)
 }
 function painting(f,x,y,r,w,h,k){
  f(x,y,r-.035,w+.138,h+.143,.062,shadow)
  for(let i of sides){
   f(x+i*(w/2+.033),y,r,w*.041,h+.079,.067,brass)
   f(x,y+i*(h/2+.035),r,w+.085,.05,.07,gold)
  }
  const u=k%4/4+.003,v=1-Math.floor(k/4)/4-.003
  pic.quad([[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>f.point(x+i*w/2,y+j*h/2,r+.009)),
   0xfff9e9,[.83,.77,1.04,1],[u,v-.244,u+.244,v-.244,u+.244,v,u,v])
 }
 const front=b.frame(33.54,0,-PI/2)
 front(0,4.608,-.045,6.2,7.23,.226,walnut)
 for(const h of [1.12,2.24,4.17,6.15,8.17])cornice(front,0,h,.17,6.28)
 for(const i of sides){
  for(let j=0;j<3;j++){
   const y=2.28+j*1.97
   for(let p=0;p<3;p++){
    const x=i*(.645+p*1.165)
    column(front,x,y,.223,.142,1.87)
    for(let n=0;n<6;n++)front(x,y+.48+n*.172,.29,.062,.062,.051,gold,PI/4)
   }
  }
  front(i*1.03,8.382,.162,1.32,.164,.34,cedar)
  front.line(i*.034,8.66,i*.82,8.31,.191,.079,.26,gold)
  for(let j=0;j<5;j++)front(i*(.188+j*.118),8.33,.217,.132,.52-.096*j,.145,brass)
  curtain(b.frame(0,3.297*i,i<0?0:PI),i<0?31.84:-31.84,3.14,.085,1.36,4.06)
  const wall=b.frame(0,3.297*i,i<0?0:PI)
  painting(wall,-i*29.12,4.89,.081,1.07,1.62,8+(i+1)*2)
  for(let j=0;j<7;j++){
   wall(-i*(27.46+j*.84),1.75,.073,.83,1.55,.138,walnut)
   wall(-i*(27.46+j*.84),1.75,.143,.668,1.29,.073,cedar)
  }
  wall(-i*30,2.563,.124,5.98,.089,.29,shadow)
 }
 // Doce lienzos de las calles laterales y tres escenas en el banco.
 for(const [j,x] of [-2.397,-1.23,1.23,2.397].entries()){
  for(const [r,y] of [7.174,5.155,3.184].entries())
   painting(front,x,y,.149,.907,1.566,r*4+j)
 }
 for(let j=-1;j<2;j++)painting(front,1.92*j,1.683,.139,1.66,.714,13+j)
 for(const [j,y] of [2.28,4.245,6.227].entries()){
  front(0,y+.668,.143,1.076,1.34,.172,j?shadow:0x561228)
  front.orb(0,y+1.26,.152,.532,.524,.078,j?shadow:0x561228)
  front.arch(0,y+1.26,.254,.529,.515,.066,.094,gold)
  for(let i of sides)front(i*.532,y+.638,.252,.067,1.29,.091,gold)
  front(0,y+.057,.413,1.04,.086,.588,brass)
  if(j===0){
   front(0,y+.362,.49,.59,.56,.446,gold);front(0,y+.361,.729,.398,.43,.039,0xe6c79a)
   front.orb(0,y+.663,.501,.319,.189,.247,brass)
   front(0,y+.895,.5,.041,.33,.041,gold);front(0,y+.951,.5,.203,.033,.039,gold)
  }else if(j===1)carving(front,0,y+.096,.475,1.47,0x80462a,0xd39844,'santiago')
  else carving(front,0,y+.124,.46,1.38,0x973b27,0x506075,'virgen')
 }
 // Mesa exenta, frontal morado y puntilla.
 const table=b.frame(29.27,0,-PI/2)
 table(0,1.434,0,3.23,.984,1.16,cedar)
 table(0,1.456,.59,3.12,.857,.034,0x4c183e)
 table(0,1.962,0,3.51,.113,1.26,linen)
 table(0,1.836,.64,3.49,.182,.047,linen)
 for(let i=-21;i<=21;i++){
  table.orb(i*.081,1.74,.65,.045,.055,.012,linen)
  table(i*.081,1.834,.671,.054,.054,.009,0xc9bbab,PI/4)
 }
 for(let i of sides){
  table(i*.518,1.365,.627,.019,.708,.012,brass)
  table(0,1.38+i*.327,.638,2.953,.018,.024,brass)
 }
 for(let j=0;j<16;j++){
  const t=j*PI/8
  table.line(.104*cos(t),1.378+.104*sin(t),.187*cos(t),1.378+.187*sin(t),.649,.012,.013,gold)
 }
 table(0,1.371,.653,.03,.254,.024,gold)
 table(0,1.411,.653,.159,.025,.023,gold)
 for(let i of sides){
  table(1.48*i,1.433,.619,.048,.946,.044,brass)
  for(let j=0;j<3;j++)candle(front,i*(1.02+j*.68),2.354,.43,1.05-j*.124)
  candle(table,1.327*i,2.013,-.27,.85)
  bouquet(front,2.632*i,.954,4.46,1.05)
  bouquet(front,2.262*i,0,7.58,1.16)
 }
 block(...point(29.27),1.28,3.53,axis,'Mesa de altar')
 block(...point(33),1.57,6.61,axis,'Retablo de Santiago')
 // Camarín del Nazareno. Exedra facetada, mármoles y tres imágenes.
 const chapel=b.frame(32.716,-5.58,-PI/2)
 for(let j=-3;j<=3;j++){
  const a=j*.392
  const p=b.frame(31.59+1.75*cos(a),-5.58+1.75*sin(a),-PI/2-a)
  p(0,3.05,0,.756,5.94,.17,j%2?0xa38b68:0xc2a576)
  p(0,1.125,.173,.759,2.21,.214,clay)
  p(0,1.211,.29,.676,1.715,.08,0xb77b5d)
  column(p,-.329,2.167,.211,.105,2.59)
  for(const h of [.72,1.911,2.119,4.83,5.076])p(0,h,.18,.805,.102,.331,h===4.83?brass:silver)
 }
 chapel.arch(0,4.82,.796,1.716,1.47,.224,.37,0xdbc699)
 chapel.arch(0,4.82,.958,1.566,1.279,.044,.105,brass)
 for(const i of sides){
  column(chapel,i*1.625,.05,.843,.243,4.77)
  chapel(i*.987,2.161,.57,.829,.3,.792,brass)
  carving(chapel,i*.986,2.324,.596,1.59,i<0?0xeed6aa:0x1d5a48,i<0?0x283249:0x842b32,i<0?'dolorosa':'juan')
  candle(chapel,i*1.367,1.697,1.064,1.42)
  bouquet(chapel,i*1.076,.8,1.745,.93)
 }
 for(let j=0;j<4;j++)chapel(0,2.137+j*.116,.394,1.136-.112*j,.118,.818,j%2?silver:0xbd9c6e)
 carving(chapel,0,2.562,.471,1.834,0x532353,0x441d51,'nazareno')
 for(const i of sides){
  column(chapel,i*.433,.795,1.471,.069,.877)
  chapel.line(0,1.896,i*.521,1.659,1.475,.058,.103,silver)
 }
 chapel(0,1.217,1.029,.926,1.357,.68,0x994937)
 chapel(0,1.273,1.39,.634,.97,.077,silver)
 chapel(0,1.319,1.459,.288,.407,.053,brass)
 chapel(0,1.344,1.512,.036,.305,.046,silver)
 chapel(0,1.403,1.512,.205,.036,.046,silver)
 chapel(0,.541,2.53,2.52,1.08,.97,0xe3dbc6);chapel(0,1.127,2.53,2.676,.108,1.126,linen)
 for(const i of sides){
  candle(chapel,i*.922,1.184,2.61,1.18)
  for(let j=0;j<4;j++)chapel.line(i*(j*.296),.882,i*(j+.5)*.296,.557,3.025,.02,.023,0xb6aaa0)
  for(let j=0;j<4;j++)chapel.line(i*(j+1)*.296,.882,i*(j+.5)*.296,.557,3.025,.02,.023,0xb6aaa0)
 }
 chapel(0,.898,3.025,2.54,.038,.033,silver)
 chapel(0,.504,3.025,2.54,.038,.033,silver)
 chapel.col(0,1.237,2.519,.336,.092,silver)
 chapel.col(0,1.729,2.519,.054,.928,silver)
 chapel(0,1.967,2.519,.557,.056,.055,silver)
 chapel.orb(0,1.419,2.519,.099,.113,.087,brass)
 block(...point(31.7,-5.58),4.3,3.86,axis,'Camarín del Nazareno')
 // Retablos de madera dorada y capillas menores de las dos naves.
 function shrine(f,w,tint,mantle,back){
  f(0,2.46,0,w*1.82,4.95,.215,shadow)
  f(0,3.38,.13,w*1.32,2.52,.19,walnut)
  f.orb(0,4.421,.089,w*.822,w*.823,.065,shadow)
  for(let k=0;k<9;k++){
   const t=k*PI/8
   f.line(.18*w*cos(t),4.456+.18*w*sin(t),w*.572*cos(t),4.456+w*.572*sin(t),.189,.028,.034,brass)
  }
  f.orb(0,4.482,.218,.153,.149,.066,gold)
  f.arch(0,3.095,.291,w*.439,.621,.074,.11,brass)
  for(const i of sides)for(let k=0;k<6;k++){
   const s=k*.243
   f.orb(i*(w*.449+.086*sin(s*10)),1.809+s,.387,.057,.089,.057,gold,i*.65)
  }
  f.arch(0,4.43,.15,w*.838,w*.82,.272,.404,walnut)
  for(let k=0;k<4;k++)f.arch(0,4.43,.29,w*(.613+k*.092),w*(.59+k*.09),.068,.17,k%2?gold:brass)
  if(back>=0)painting(f,0,3.327,.243,w*1.12,2.33,back)
  for(const i of sides){
   column(f,i*w*.737,.34,.284,w*.139,4.093)
   column(f,i*w*.515,1.491,.309,w*.083,2.168)
   f.line(0,4.371,i*w*.644,3.859,.422,.093,.194,gold)
   for(let k=0;k<7;k++)f.orb(i*w*.735,1.49+k*.361,.386,.092,.145,.041,brass,k*.7*i)
   candle(f,i*w*.646,1.109,.688,1.032)
   bouquet(f,i*w*.354,1.084,.755,.706)
  }
  f(0,.516,.471,w*1.68,1.032,.771,clay)
  f(0,.533,.878,w*1.411,.771,.058,0xdfc9a6)
  f(0,1.04,.454,w*1.74,.126,.989,linen)
  cornice(f,0,1.324,.349,w*1.118)
  cornice(f,0,3.842,.369,w*1.103)
  carving(f,0,1.452,.514,1.959,tint,mantle)
 }
 shrine(b.frame(33.06,5.56,-PI/2),1.97,0xcdb89c,0x384665,-1)
 block(...point(32.95,5.56),2.17,3.79,axis,'Inmaculada')
 for(const i of sides){
  for(let j=0;j<3;j++){
   // El crucifijo queda a los pies, en la pared cerrada que mira al altar.
   const rear=i>0&&j===1,u=7.996+j*7.68
   const f=rear?b.frame(.78,0,PI/2):b.frame(u,7.394*i,i<0?0:PI)
   if(j===1){
    painting(f,0,3.254,.099,2.48,3.3,i<0?13:14)
    f(0,1.091,.342,2.561,.153,.804,walnut)
    f(0,.521,.298,2.39,1.02,.643,cedar)
    f(0,.511,.631,2.22,.791,.048,walnut)
    if(i>0){
     f(0,3.371,.26,.159,3.696,.129,shadow);f(0,4.425,.26,1.88,.159,.131,shadow)
     f.orb(0,4.11,.436,.152,.169,.138,walnut,.36)
     f.orb(0,3.61,.425,.183,.464,.13,0xc0956e,.097)
     f(0,3.17,.423,.433,.273,.324,0xbdb6a6,.141)
     for(const k of sides){
      f.line(k*.125,3.929,k*.814,4.43,.409,.117,.094,0xc0956e)
      f.line(k*.124,3.099,k*.027,2.226,.419,.142,.133,0xad815d)
     }
    }
   }else shrine(f,1.34,j?0xb2874a:0x765034,i<0?0x803533:0x415566,j===2?10:9)
   if(rear)block(...point(1.1),.84,2.56,axis,'Crucifijo')
   else block(...point(u,i*7.13),2.64,.976,axis,'Altar lateral')
  }
  // Cuadros pequeños y asientos del coro a los pies.
  for(let j=0;j<3;j++){
   const f=b.frame(i>0&&j===1?gate-3.52:4.14+j*7.68,i*7.503,i<0?0:PI)
   painting(f,0,2.017,.063,.583,.819,8+(j+i+1)%7)
   f(0,2.64,.096,.053,.27,.078,brass);f(0,2.68,.102,.17,.047,.074,brass)
  }
  const f=b.frame(.78,5.47*i,PI/2)
  for(let j=-2;j<=2;j++){
   f(j*.643,1.01,0,.669,1.976,.105,walnut)
   f(j*.643,1.166,.089,.523,1.29,.093,cedar)
   f(j*.643,.49,.352,.658,.112,.617,cedar)
   f(j*.643+.3,.648,.31,.069,.481,.453,walnut)
   f.orb(j*.643,2,.079,.291,.129,.072,cedar)
  }
  block(...point(1.086,i*5.47),.886,3.27,axis,'Sillería')
 }
 const font=turning([[0,0],[.473,0],[.47,.12],[.31,.189],[.163,.42],[.211,.605],[.478,.745],[.612,.884],
  [.632,1.031],[.549,1.056],[.412,.846],[.219,.739],[0,.704]],18)
 const nave=b.frame()
 nave.shape(font,3.763,0,-5.65,1,1,1,0xe0d4c3)
 nave.col(3.763,.947,-5.65,.915,.017,0x78999b)
 block(...point(3.763,-5.65),1.234,1.234,axis,'Pila bautismal')
 const rear=b.frame(.76,0,PI/2)
 painting(rear,0,6.89,.075,2.21,2.53,10)
 for(const i of sides){
  rear(i*2.566,1.435,.142,.752,1.036,.134,walnut)
  rear(i*2.566,1.435,.215,.658,.943,.017,0xf2e5ca)
  for(let j=0;j<9;j++)rear(i*2.566,1.135+j*.072,.236,j%3?.369:.47,.018,.02,brass)
 }
 return [b.finish(),pic.finish(),fire.finish()]
}

// Arañas de dos coronas, cadenas y tulipas. Los cirios conservan su brillo
// con independencia del mapa de farolas de las calles.
export function lights(scene){
 const b=batch(scene,'Santiago · arañas y lámparas colgantes'),f=b.frame()
 function lamp(x,z,y,k,n,c,roof){
  const pos=(a,r,h)=>[x+k*r*cos(a),y+k*h,z+k*r*sin(a)]
  f.col(x,(roof+y)/2,z,.028*k,roof-y,c)
  for(const [h,r] of [[-.49,.117],[.1,.084],[.417,.159],[.85,.106],[1.56,.068]]){
   f.orb(x,y+h*k,z,r*k,r*1.398*k,r*k,c)
  }
  for(let j=0;j<n;j++){
   const t=2*PI*j/n,p=t+2*PI/n
   for(const [d,h,r] of [[.962,0,.625],[.617,.56,.446]]){
    b.rod(pos(t,d,h),pos(p,d,h),.043*k,c)
    b.rod(pos(t,d,h),pos(t,d+.113,h+.112),.031*k,c)
    f.col(...pos(t,d+.113,h+.119),.203*k,.054*k,c)
    f.col(...pos(t,d+.113,h+.235),.059*k,.211*k,0xffdb8b)
    f.orb(...pos(t,d+.113,h+.367),.032*k,.083*k,.032*k,0xfff8cc)
    if(j%2===0){
     b.rod(pos(t,d,h),pos(t,r,h-.306),.039*k,c)
     b.rod(pos(t,r,h-.306),pos(t,0,h-.162),.033*k,c)
    }
   }
   if(j%2===0){
    b.rod(pos(t,.962,0),pos(t,.617,.56),.028*k,c)
    b.rod(pos(t,.617,.56),pos(t,0,1.56),.021*k,c)
   }
  }
 }
 for(const x of [8.44,18.994,24.338])lamp(x,0,x<24?5.684:6.16,x===24.338?.84:.77,12,iron,11.38)
 for(const i of sides){
  lamp(29.051,i*2.636,5.441,.318,8,brass,9.102)
  for(const x of [8.23,18.686])lamp(x,i*5.464,5.043,.467,8,brass,9.14)
  lamp(29.14,i*5.53,4.76,.46,8,gold,7.27)
 }
 return b.finish()
}
