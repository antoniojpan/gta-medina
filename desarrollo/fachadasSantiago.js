// Desde Torreón se ve el costado de un cuerpo transversal. Su hastial corto
// da al patio. Las medidas se estiman a partir de las cuatro vistas locales.
import {point,axis,base,gate,leaf,grille,patio,garden,rectangle} from './plantaSantiago.js'
import {nazareno} from './pinturaSantiago.js'
import {lit} from './luz.js'

const {cos,sin,PI}=Math
const white=0xfaf9f4,grey=0xdedbd2,cream=0xeed999,gold=0xd2ae58,clay=0x9b6c4e
const chalk=0xece7dd,iron=0x28272a,dark=0x94836d,sand=0xcab899,pale=0xe0d1b3
const both=[-1,1]
const westBay=6.24
const apronWidth=17.84

export function facades(ctx){
 const {face,quad}=ctx
 const wall=(u,v,a=0)=>face(u,v-8.15,a,base)
 const w=wall(0,0,-PI/2),s=wall(0,8.15)
 // Muros con espesor y dintel de paso. El testero oeste cierra hasta el suelo.
 w(0,3.33,-.31,16.3,11.94,.62,white)
 s(19.175,3,-16,38.35,11.38,.6,white)
 for(const [x,y] of [[0,gate-leaf],[gate+leaf,38.35]])
  s((x+y)/2,2.1,-.30,y-x,9.12,.6,white)
 s(gate,5.51,-.3,2*leaf,2.3,.6,white)
 s(36.17,2.09,-8.15,4.36,9.28,16.3,white)
 s(36.17,7.665,-12.225,4.36,1.966,8.15,white)
 const e=wall(38.35,0,PI/2)
 quad(e.point(-8.15,6.6,0),e.point(0,12.32,0),e.point(8.15,8.65,0),e.point(8.15,6.6,0),white)

 roofs(ctx,wall)
 westWall(ctx,w)
 courtyard(ctx,wall,s)
 portal(ctx,wall(gate,8.15))
 ctx.lantern(wall(apronWidth,patio),.49,3.79)
}

function roofs({slope,hip,quad,tube,piece},wall){
 // Las limas y las tejas de santiago.js toman alturas respecto de la sacristía.
 const p=(u,y,v)=>[u,y+base+13,v-8.15]
 const a=p(westBay/2,12.32,0),b=p(38.56,12.32,0)
 hip(a,b)
 for(const i of both){
  const h=i>0?6.74:8.77
  slope(p(westBay/2,h,i*8.46),p(38.56,h,i*8.46),b,a)
  const f=wall(0,i*8.15)
  for(const [dh,d,c] of [[-.31,.14,grey],[-.18,.21,white],[-.072,.272,chalk]])
   f(22.36,h+dh,0,32.33,.124,2*d,c)
  for(let j=0;j<147;j++){
   const x=6.22+.22*j
   // Las canales de la cubierta se distinguen desde la calle, a ras de alero.
   const run=8.46,rise=12.32-h
   piece(tube,...f.point(x,h+rise/2,-i*3.92),.151,Math.hypot(run,rise),.151,
    [0x917455,0x9f8463,0x997c5b,0xb0926b,0xa18762][j%5],axis,-i*Math.atan2(run,rise))
   f.disc(x,h,.358*i,.143,.132,j%4?0xb38a5f:0x9b765b)
   f.disc(x,h-.024,.383*i,.095,.082,0x523c31)
  }
  const end=wall(0,8.15*i)
  end(3.12,7.82,-.22*i,westBay,2.96,.44,white)
  quad(end.point(0,9.3,0),end.point(3.12,12.32,0),end.point(westBay,9.3,0),end.point(westBay,9.29,0),white)
  for(const k of both)end.line(3.12,12.29,3.12+3.22*k,9.27,.018*i,.14,.22,white)
  for(const [y,h,r,c] of [[8.9,.13,.115,grey],[9.03,.15,.154,white],[9.18,.116,.18,white]])
   end(3.12,y,0,westBay+.14,h,2*r,c)
  const x=i<0?-.2:6.42
  slope(p(x,9.3,-8.32),p(x,9.3,8.32),p(3.12,12.32,8.32),p(3.12,12.32,-8.32))
 }
 hip(p(3.12,12.34,-8.37),p(3.12,12.34,8.37))
 // El tejado transversal remata por encima del faldón de la Epístola.
 const side=wall(westBay,0,PI/2)
 for(const i of both){
  const v=i*8.15,h=i>0?6.6:8.65
  quad(side.point(-v,h,0),side.point(-4.46*i,9.31,0),side.point(-v,9.31,0),side.point(-v,9.28,0),white)
 }
 const w=wall(0,0,-PI/2)
 for(let j=0;j<74;j++){
  const t=-8.13+.222*j
  w.disc(t,9.297,.214,.16,.13,j%3?clay:0x805436)
  piece(tube,...w.point(t,10.81,-1.46),.163,4.485,.163,j%3?0xa38564:0x8c704e,
   axis-PI/2,-Math.atan2(3.32,3.02))
 }
}

// Cuatro paños de poniente con pilastras de fábrica vista y frontones ocres.
function westWall({height,bars},w){
 const bay=3.88,stone=[0xb6a287,0xc3b194,0xbca385,0x9e8d78,0xb5a089,0xcab194]
 for(const [y,h,r,c] of [[1.13,.094,.084,0x8d755c],[1.23,.118,.074,chalk],
  [8.17,.088,.082,0xb8996e],[8.31,.154,.172,grey],[8.44,.15,.21,white],[9.17,.16,.24,white]])
  w(0,y,r/2,16.39,h,r,c)
 for(let j=-2;j<=2;j++){
  const t=j*bay,[x,,z]=w.point(t,0,.24),low=height(x,z)-base-.25
  const top=8.24
  w(t,(top+low)/2,.1,.79,top-low,.2,0x97816a)
  for(let k=0;k<46;k++){
   const y=top-.114-.242*k
   if(y<low)break
   const l=k%3===0?.31:k%3===1?.49:.774
   w(t-.39+l/2,y,.166,l-.012,.23,.118,stone[(7*k+3*j+6)%6])
   if(l<.76)w(t+l/2,y,.168,.758-l,.23,.12,stone[(k+5*j+14)%6])
  }
  w(t,.98,.145,.864,.21,.286,dark)
  w(t,1.105,.171,.915,.094,.326,sand)
  w(t,8.19,.137,.89,.158,.246,pale)
 }
 for(let j=0;j<4;j++){
  const t=(j-1.5)*bay
  bars(w,t,5.66,.895,1.96,.115)
  w(t,6.657,.105,2.12,.125,.211,cream)
  for(const i of both){
   for(let k=0;k<10;k++)
    w(t+i*.847,4.16+.252*k,.063,.527,.245,.134,stone[(k+j+3*i+6)%6])
   w(t+i*.847,4.018,.074,.612,.137,.164,sand)
   w.line(t+i*1.168,6.671,t,7.676,.113,.154,.213,gold)
   w.line(t+i*1.139,6.595,t,7.573,.087,.082,.177,0xab844b)
  }
  w(t,6.738,.147,2.37,.115,.222,gold)
  w(t,3.14,.026,.477,.77,.076,grey)
  w(t,3.14,.066,.397,.68,.054,0xf1ebda)
  if(j===2){
   // Postigo bajo de servicio, cerrado.
   const [x,,z]=w.point(t,0,.1),low=height(x,z)-base-.027
   w(t,low+1.052,.041,1.173,2.12,.09,0x43332a)
   for(let k=-3;k<=3;k++)w(t+.152*k,low+1.037,.102,.144,2.074,.042,k%2?0x59402f:0x4c382b)
   for(const h of [.31,1.67])w(t,low+h,.139,1.03,.052,.04,iron)
  }else{
   const [x,,z]=w.point(t,0,.1)
   bars(w,t,height(x,z)-base+1.38,.313,.594,.10)
  }
 }
}

// El pasillo de baldosas conecta la cancelita abierta y el umbral. La reja
// queda recogida sobre las dos caras laterales, fuera del paso de los batientes.
function courtyard(ctx,wall,s){
 const {block,poly,ball,tube,cone,mesh,quad}=ctx
 const fence=wall(0,patio),turn=wall(.12,8.15,-PI/2)
 const bottom=patio-8.15
 s(8.92,-.92,bottom/2,apronWidth,1.8,bottom-.034,white)
 s(gate,-.084,-.254,2*leaf,.18,.68,pale)
 s(gate,-.092,bottom,grille*2,.184,.236,sand)
 const vertices=[],uv=[],colors=[]
 function flag(x,z,a,d,y,c){
  const rgb=[(c>>16)/255,(c>>8&255)/255,(c&255)/255].map(t=>t**2.2)
  for(const [u,v] of [[x,z],[x,z+d],[x+a,z+d],[x,z],[x+a,z+d],[x+a,z]]){
   vertices.push(...s.point(u,y,v));uv.push(u,v);colors.push(...rgb)
  }
 }
 flag(0,0,apronWidth,bottom,-.01,0x897864)
 const stone=[0xc9bca6,0xc0ad94,0xcebca3,0xddcdb3,0xcdbca3]
 for(let j=0;j<6;j++)for(let k=0;k<34;k++){
  const w=apronWidth/34,d=bottom/6
  flag(w*k+.004,d*j+.004,w-.008,d-.008,0,stone[(7*j+3*k+k*j)%5])
 }
 mesh('Santiago · losas del patio',vertices,uv,null,colors)
 for(const i of both){
  const t=gate+i*(grille+.176)
  // La hoja oeste se recoge un poco más para dar acceso al jardín.
  const open=i===1?.06:.28,yaw=-i*(PI/2+open)
  block(...point(t-i*.155+i*.789*sin(open),patio-.789*cos(open)),1.584,.105,axis+yaw,'Reja del patio')
  const hinge=wall(t-i*.155,patio,yaw)
  for(const y of [.22,.328,1.23])hinge(-i*.789,y,0,1.582,.05,.077,iron)
  hinge(-i*.789,.166,0,1.583,.267,.048,iron)
  for(let k=0;k<=11;k++){
   const x=-i*(.054+.133*k),h=1.47-.018*k
   hinge(x,h/2+.061,0,.026,h-.068,.031,iron)
   hinge.shape(cone,x,h+.078,0,.068,.162,.065,iron)
   hinge.shape(ball,x,h-.019,0,.045,.049,.045,iron)
   hinge.shape(ball,x,.738,0,.039,.079,.039,iron)
  }
 }
 // Celosías de cemento blanco. Las cruces tienen huecos reales, visibles por ambas caras.
 function post(f,x){
  f(x,.10,0,.337,3.54,.337,0xe3cd91)
  for(const [y,w,h,c] of [[.13,.418,.31,cream],[.319,.389,.072,cream],[1.76,.382,.089,cream],
    [1.84,.422,.073,0xf6e6b5],[1.908,.305,.068,cream]])
   f(x,y,0,w,h,w,c)
  f.shape(ball,x,2.084,0,.177,.182,.177,white)
 }
 function screen(f,start,end,n){
  const span=(end-start)/n
  for(let j=0;j<n;j++){
   const x=start+j*span,t=x+span/2
   post(f,x)
   f(t,-.46,0,span-.32,2.68,.22,white)
   f(t,.831,0,span-.315,.082,.281,cream)
   f(t,1.742,0,span-.301,.105,.26,cream)
   const count=Math.round((span-.28)/.372),step=(span-.29)/count
   for(let k=0;k<count;k++)for(let row=0;row<2;row++){
    const u=x+.145+(k+.5)*step,y=1.076+row*.416
    f(u,y,0,.088,.436,.135,chalk)
    f(u,y,0,step+.008,.092,.135,chalk)
    f(u,y,0,.202,.202,.142,white,PI/4)
    for(const i of both)f(u,y+.19*i,0,.144,.051,.146,white)
   }
  }
  post(f,end)
 }
 const left=gate-grille-.176,right=gate+grille+.176
 screen(turn,0,bottom,1)
 screen(fence,.12,left,5)
 screen(fence,right,apronWidth-.16,1)
 poly(rectangle(0,8.15,.29,bottom),.4,[],true,'Tapia oeste del patio')
 for(const [a,b] of [[0,left],[right,apronWidth]])
  poly(rectangle(a-.12,patio-.18,b-a+.25,.38),.39,[],true,'Tapia sur del patio')
 // Arco en el cuerpo de poniente y óculo ciego junto al azulejo.
 s.disc(3.14,2.048,.025,.86,.873,iron)
 s(3.14,1.018,.032,.862,2.073,.056,iron)
 for(let j=-3;j<=3;j++)s(3.14+j*.113,1.12,.09,.028,2.15,.024,0x413b32)
 for(const i of both)s(3.14+i*.453,1.078,.051,.056,2.17,.102,chalk)
 s.disc(8.79,3.94,.014,.964,.972,chalk)
 s.disc(8.79,3.94,.041,.86,.884,white)
 s.disc(8.79,3.94,.058,.536,.556,0xcdbfa4)
 s(3.145,10.314,.037,.045,.243,.03,iron)
 for(const x of garden){
  const v=9.24
  block(...point(x,v),1.12,1.066,axis,'Alcorque del patio')
  s(x,.029,v-8.15,1.083,.062,1.161,0x654637)
  for(const i of both){
   s(x+i*.581,.065,v-8.15,.105,.135,1.362,sand)
   s(x,.065,v-8.15+i*.632,1.067,.135,.097,sand)
  }
  const pine=x===garden[1],h=pine?11.31:x<2?10.27:9.66
  s.shape(tube,x,.45*h,1.09,.191,.909*h,.191,0x5e4936)
  // Los verticilos separados distinguen la araucaria de los dos cipreses.
  for(let k=0;k<11;k++){
   const y=1.306+(h-1.46)*k/11,r=pine?2.135*(1-k/12):.865*(1-.062*k)
   for(let j=0;j<7;j++){
    const a=2*PI*j/7+k*1.117,d=r*(.86+.158*sin(17*a))
    if(pine){
     // Ramillas a los dos lados de cada rama de la araucaria.
     for(let q=1;q<=12;q++)for(const side of both){
      const b=d*q/12,l=.35*(1-q/16)
      const tip=(t,o,h)=>s.point(x+t*cos(a)-o*sin(a),y+.366*(t/d)**2+h,1.09+.38*t*sin(a)+o*cos(a))
      quad(tip(b-.21,0,-.116),tip(b+.057,0,.165),tip(b+.101,l*side,.052),tip(b-.067,l*side,-.027),
       [0x364929,0x34461c,0x263e22][(k+j+q)%3])
     }
     for(let q=1;q<=4;q++){
      const b=d*q/4,t=y+.27*(q/4)**2-.03
      s.shape(ball,x+b*cos(a),t,1.09+.38*b*sin(a),.33*d,.134*(1.08-k*.05),.105*d,
       [0x34472d,0x233d21,0x455b2f,0x475332][(j+q+k)%4])
     }
    }else{
     for(let q=0;q<12;q++){
      const t=a+q*.17,r=d*(1.02+.31*sin(t*16+j)),h=y+.49*sin(11*t)
      const p=(u,v,w)=>s.point(x+r*cos(t)-u*sin(t)+w*cos(t),h+v,1.09+.79*r*sin(t)+u*cos(t)+w*sin(t))
      quad(p(-.136,-.146,-.076),p(.02,.42,.091),p(.095,.224,.069),p(.133,-.22,-.13),
       [0x25391d,0x21391c,0x38482a,0x2d461d][(j*5+k+q)%4])
     }
     s.shape(ball,x+d*cos(a)*.58,y+.16*sin(a*8),1.09+d*sin(a)*.55,
      d*.76,1.47-.084*k,d*.73,[0x263e27,0x2d4525,0x3e512d,0x2e492b][(j*5+k)%4])
    }
   }
  }
  s.shape(cone,x,h-.68,1.09,.41,1.61,.39,0x39462c)
 }
}

// Portada adintelada de piedra. Despiece de jambas y friso, frontón
// partido, dos escudos y relieve ecuestre bajo la cruz.
function portal({ball,cone,mesh,paintTex,block,cross,quad},f){
 const stones=[0xd4c3a6,0xbfae92,0xccbda3,0xdecdaf,0xc1b499,0xcab596]
 for(const i of both){
  const x=i*(leaf+.535)
  block(...point(gate+x,8.395),.82,.52,axis,'Jamba de la portada')
  f(i*(leaf+.494),2.235,.118,.993,4.47,.247,0xa49582)
  for(let k=0;k<11;k++){
   const t=stones[(k+3+i)%6]
   f(i*(leaf+.492),.204+.403*k,.134,.976,.395,.262,t)
   f(i*(leaf+.147),.204+.403*k,.269,.268,.396,.13,stones[(k+2)%6])
   f(x,.204+.403*k,.275,.384,.395,.227,stones[(10-k)%6])
  }
  for(const [y,w,h,d,c] of [[.22,.563,.44,.53,sand],[.486,.581,.093,.554,pale],
    [.575,.514,.074,.467,dark],[.661,.46,.104,.438,pale],[4.102,.473,.101,.452,sand],
    [4.215,.543,.124,.473,pale],[4.311,.582,.068,.516,dark],[4.414,.629,.139,.528,pale]])
   f(x,y,d/2,w,h,d,c)
  f(i*(leaf+.289),2.329,.366,.057,3.921,.069,pale)
  f(i*(leaf+.765),2.348,.215,.062,3.972,.127,sand)
  f(i*(leaf+.978),2.364,.152,.068,4.121,.156,pale)
  f(i*(leaf+.049),2.226,-.261,.107,4.442,.683,dark)
 }
 f(0,4.524,.13,4.55,.322,.281,dark)
 for(let k=-4;k<=4;k++){
  f(k*.503,4.586,.174,.494,.431,.309,stones[(k+6)%6])
  f(k*.501,5.057,.195,.494,.388,.369,stones[(k+9)%6])
 }
 for(const [y,w,h,d,c] of [[4.39,2.96,.104,.4,pale],[4.763,4.45,.077,.445,sand],
   [4.855,4.504,.093,.502,pale],[5.234,4.638,.074,.553,sand],
   [5.312,4.765,.082,.582,dark],[5.409,4.947,.123,.656,pale]])
  f(0,y,d/2,w,h,d,c)
 f(0,4.611,.375,.327,.357,.14,sand)
 f.shape(ball,0,4.61,.447,.114,.132,.066,dark)
 cross(f,0,4.609,.511,.137,pale)
 for(const i of both){
  f.line(2.31*i,5.491,1.16*i,6.615,.265,.27,.54,dark)
  f.line(2.407*i,5.588,1.238*i,6.737,.342,.166,.671,pale)
  f.line(2.174*i,5.514,1.125*i,6.553,.276,.063,.563,sand)
  const x=i*.789
  f(x,5.777,.263,.645,.588,.334,sand)
  f.shape(ball,x,6.036,.268,.325,.428,.182,sand)
  f.shape(ball,x,5.829,.442,.259,.346,.083,dark)
  f.shape(ball,x,5.847,.481,.219,.311,.071,pale)
  cross(f,x,5.873,.549,.226,sand)
  f(x,6.203,.455,.299,.068,.111,pale)
  for(const k of both){
   f.line(x+k*.239,5.99,x+k*.207,5.767,.526,.049,.052,sand)
   f.line(x+k*.207,5.767,x,5.569,.536,.052,.049,sand)
   f.line(x,6.198,x+k*.253,6.018,.502,.055,.081,pale)
   for(let j=0;j<3;j++)f.shape(ball,x+k*(.284-.029*j),6.026-.13*j,.48,.042,.053,.041,pale)
  }
  f(x,6.444,.275,.202,.136,.256,dark)
 }
 f(0,5.978,.216,.824,1.11,.417,dark)
 f(0,6.494,.251,.81,.128,.511,sand)
 f(0,6.621,.242,.53,.152,.439,pale)
 f(0,6.775,.249,.294,.158,.333,dark)
 cross(f,0,7.168,.233,.493,sand)
 const relief=(s,y,w,h,t=0)=>f.shape(ball,s,y,.461,w,h,.067,pale,t)
 relief(-.034,5.802,.263,.117,.12);relief(.159,5.94,.075,.16,-.45)
 relief(.24,6.022,.119,.052,-.31);relief(-.051,6.021,.096,.162,.21);relief(-.065,6.245,.067,.077)
 for(const [x,y,t,h] of [[-.23,5.81,-.32,5.6],[-.17,5.78,-.17,5.535],[.14,5.784,.28,5.545],[.059,5.791,.305,5.749],
   [-.076,6.081,-.24,6.162],[-.24,6.139,-.358,6.416],[-.01,6.017,.151,5.965]])
   f.line(x,y,t,h,.488,.046,.048,pale)
 // Azulejo a la izquierda según se mira desde la calle, coronado por la orla.
 const x=-3.64
 f(x,3.266,.045,1.669,2.318,.104,0x2f3955)
 const tile=[]
 for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])
  tile.push(...f.point(x+i*.81,3.267+j*1.137,.103))
 mesh('Azulejo del Nazareno',tile,[0,0,1,0,1,1,0,0,1,1,0,1],nazareno(paintTex))
 for(const i of both){
  f.line(x+.827*i,4.423,x,4.64,.073,.064,.071,0x263858)
  quad(f.point(x+i*.811,4.4,.052),f.point(x,4.64,.052),f.point(x,4.4,.052),f.point(x,4.38,.052),0x46628a)
  for(let j=1;j<=6;j++)f.shape(ball,x+i*.112*j,4.459-.047*(j-1),.101,.061,.041,.036,0xecc883)
 }
 f.disc(x,4.588,.103,.371,.36,0x344569)
 f.disc(x,4.588,.135,.204,.205,0xe6b051)
 f.disc(x,2.115,.084,.524,.355,0x395076)
 cross(f,x,4.669,.144,.188,0x9c3031)
 cross(f,x,2.091,.122,.138,0xba4229)
 for(const i of both){
  const t=x+1.013*i
  f(t,2.713,.077,.078,.592,.121,iron)
  f.line(t,2.37,t+i*.094,2.746,.141,.052,.077,iron)
  f(t,2.712,.219,.053,.054,.416,iron)
  f(t,2.962,.363,.19,.289,.188,lit(0xffe6a3,'sconce'))
  for(const k of both)f(t+k*.091,2.963,.469,.027,.311,.028,iron)
  for(const y of [2.802,3.121])f(t,y,.353,.269,.048,.246,iron)
  f.shape(cone,t,3.205,.359,.301,.148,.307,iron)
  f.shape(ball,t,3.308,.359,.034,.054,.035,iron)
 }
}
