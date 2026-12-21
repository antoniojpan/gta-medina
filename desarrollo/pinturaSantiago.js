// Miniaturas originales. La iconografía y el color sirven para distinguir
// escenas a escala de juego. No se calcan las obras ni se descargan imágenes.
const {PI,cos,sin}=Math
function brush(c){
 function oval(x,y,w,h,t,color){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,t,0,2*PI);c.fill()
 }
 function path(color,w,...p){
  c.beginPath();c.moveTo(p[0],p[1])
  for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1])
  if(w){c.lineWidth=w;c.strokeStyle=color;c.stroke()}
  else{c.closePath();c.fillStyle=color;c.fill()}
 }
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 return {oval,path,rect}
}
export function canvases(paintTex){
 return paintTex(1024,c=>{
  const {oval,path,rect}=brush(c)
  let seed=1479
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const robe=['#af4830','#99733f','#374659','#8a3624','#45605a','#b18546','#662d27','#a18e76']
  const skin='#d49560',ivory='#ffdd9e'
  for(let k=0;k<16;k++){
   const X=k%4*256,Y=Math.floor(k/4)*256
   rect(X,Y,256,256,['#3d231b','#261c1c','#442b21','#2c2321'][k%4])
   for(let j=0;j<20;j++){
    const a=20-j
    oval(X+115,Y+88,29+4*a,38+2*a,0,k%3?'#dda85f09':'#eec9860c')
   }
   for(let j=0;j<23;j++)oval(X+53+rand()*149,Y+34+rand()*59,25+rand()*24,4+rand()*11,rand()-.5,j%3?'#dfb28812':'#5f332849')
   path('#261a19',0,X,Y+119,X+30,Y+87,X+99,Y+164,X+220,Y+122,X+256,Y+89,X+256,Y+256,X,Y+256)
   for(let j=0;j<2;j++){
    const x=X+15+j*206
    rect(x,Y+24,22,171,'#2016109d');rect(x+1,Y+24,3,171,'#99694475')
    rect(x-5,Y+21,31,9,'#432c1d');rect(x-5,Y+28,31,2,'#b9955e')
   }
   function saint(x,y,r,side,gown,veil,halo=true){
    const R=r*side
    function line(color,w,...p){
     path(color,w*r,...p.map((a,j)=>j%2?y+r*a:x+R*a))
    }
    function daub(a,b,w,h,t,col){oval(x+R*a,y+r*b,w*r,h*r,side*t,col)}
    if(halo){
     daub(-2,-4,39,24,-.31,'#efc47766')
     daub(-2,-3,36,22,-.31,'#59422b')
    }
    daub(-4,1,25,24,-.24,'#2c1913')
    daub(1,1,17,17,.15,skin);daub(6,1,12,12,-.3,'#ecba80')
    line('#482518',0,-16,3,2,9,20,7,10,23,-7,29)
    line('#482518',2,3,0,9,1,18,0);line('#fff2ba',2,11,0,13,5,8,6)
    daub(-6,-13,21,6,-.49,'#341d16')
    line(gown,0,-12,16,5,21,31,31,45,57,20,76,45,129,67,155,8,165,-28,154,-65,168,-43,108,-34,79,-54,47,-39,31)
    line(veil,0,-11,19,-34,34,-42,66,-10,72,32,55,17,89,-28,133,-64,166,-41,109,-42,78,-59,54,-48,32)
    line('#21171994',0,4,36,12,58,-32,102,-44,129,-17,110,12,71)
    for(let j=0;j<6;j++){
     const a=-42+j*14
     line(j%2?'#341b1c8b':'#f9d59b68',2+j%3,a*.35,82,a*.76,124+j%3*3,a,154)
    }
    line('#ecc37a',2,-19,20,-7,35,6,37,15,27)
    line(veil,16,-42,47,-36,65,-4,56)
    line('#ffcf89a8',3,-49,48,-38,75,1,60)
    daub(2,56,11,5,-.35,skin)
    line(gown,15,23,36,40,58,66,34)
    daub(66,32,6,10,.63,skin)
    line('#ffe2a65e',3,23,26,34,41,43,59,57,45)
   }
   if(k<8){
    const s=k%2?-1:1
    saint(X+129,Y+56,1.08,s,robe[k],robe[(k+3)%8])
    if(k%3===0){
     path('#c19550',5,X+129+s*70,Y+36,X+129+s*62,Y+231)
     oval(X+129+s*70,Y+34,8,9,0,'#dfa450')
    }else{
     rect(X+117,Y+99,45,25,'#61341e');rect(X+119,Y+100,42,19,'#d7ad72')
     path('#5d2f19',2,X+138,Y+101,X+138,Y+121)
    }
   }else{
    const x=X+127,y=Y+44
    for(let j=0;j<13;j++){
     const a=(j-6)*.18
     path('#f7da8855',1.8,x,y,x+103*sin(a),y+105*cos(a))
    }
    if(k%2===0)saint(x,Y+65,.61,k===8?-1:1,'#e1c392',robe[k-7])
    else{
     path('#f8df99',4,x-10,y,x+10,y);path('#f8df99',4,x,y-9,x,y+12)
    }
    for(const dir of [-1,1]){
     saint(x+dir*41,Y+132-.2*(k-8)*dir,.53,-dir,robe[(k-dir)%8],robe[(k+2)%8])
     saint(x+dir*72,Y+95+12*dir,.73,-dir,robe[(k+4)%8],robe[(k+dir)%8],false)
    }
    if(k%2){
     oval(x,Y+174,35,13,-.1,'#bb8142')
     oval(x,Y+168,28,8,-.1,'#ffe7ba')
     oval(x-23,Y+165,7,6,0,skin)
    }
   }
   for(let j=0;j<950;j++)rect(X+6+rand()*236,Y+rand()*248,rand()*6,rand()*5,j%2?'#2614101e':'#ffce8213')
   for(let j=0;j<7;j++){
    c.strokeStyle='#1d0d1163';c.lineWidth=4;c.strokeRect(X+2*j+2,Y+2*j+2,252-4*j,252-4*j)
   }
  }
 },1)
}
// Cobalto, ocre y manganeso sobre loza blanca. Dibujado a tamaño de atlas
// para que se lean de cerca la orla, el rostro, las potencias y las juntas.
export function nazareno(paintTex){
 return paintTex(512,c=>{
  const {oval,path,rect}=brush(c)
  rect(0,0,512,512,'#182d5c')
  for(let i=0;i<4;i++){
   const t=i*PI/2
   for(let j=0;j<12;j++){
    const u=(j-5.5)*39
    for(const s of [-1,1]){
     const x=256+(u+8*s)*cos(t)-233*sin(t),y=256+(u+8*s)*sin(t)+233*cos(t)
     oval(x,y,11,5,t+s*.6,'#82b2d8');oval(x,y,6,2,t+s*.6,'#f3db8e')
    }
    oval(256+u*cos(t)-232*sin(t),256+u*sin(t)+232*cos(t),5,7,t,'#c38b28')
   }
  }
  for(const [d,color] of [[37,'#d49c3b'],[43,'#fffae7'],[50,'#325684'],[54,'#ecdfb0']])rect(d,d,512-2*d,512-2*d,color)
  oval(256,222,184,158,0,'#97733d');oval(256,222,180,154,0,'#fffada')
  oval(256,222,175,149,0,'#6b8eb0')
  for(let i=0;i<25;i++)oval(235,174,144-i*3,98-i*2,0,'#fffadc0a')
  path('#38211e',39,138,353,374,100);path('#925833',18,143,354,380,102)
  path('#301c16',31,270,99,406,206);path('#885238',16,273,97,411,206)
  path('#f3d37c',6,359,97,381,111);path('#eac168',6,411,192,396,209)
  for(const a of [-.61,0,.61])for(let i=-2;i<=2;i++){
   const t=a+i*.038
   path('#ffd779',4,211+sin(t)*43,163-cos(t)*43,211+sin(t)*78,163-cos(t)*78)
  }
  path('#381638',0,196,171,269,192,318,264,285,352,243,374,180,364,130,332,125,287,145,215)
  path('#642755',0,183,181,209,211,272,216,245,251,189,315,144,332,147,237)
  for(let i=0;i<8;i++)path(i%2?'#451535':'#995180',5,171+i*11,218,156+i*13,279,140+i*18,325)
  path('#501a4c',46,145,230,177,270,271,211)
  path('#c4874a',25,259,218,296,187);path('#f2c079',10,266,214,296,185)
  path('#f5c168',6,144,232,174,256,213,238,251,210,265,233)
  path('#f1c56e',4,275,236,300,256,266,314,288,340)
  oval(211,162,50,43,.22,'#412119')
  oval(205,167,34,36,.2,'#c18450');oval(196,166,22,21,.24,'#edb974')
  path('#391d17',0,169,140,188,128,222,140,241,175,222,160,197,143)
  path('#3c1b15',0,174,173,196,187,209,181,236,164,218,202,199,217,180,201)
  path('#48231b',4,175,155,190,157);path('#48231b',4,204,161,219,161)
  path('#723929',3,195,160,188,174,199,175)
  path('#e8b060',4,164,144,194,136,246,158)
  for(let i=0;i<8;i++)path('#83713c',3,170+i*9,130+i*2,178+i*9,151+i*2)
  path('#a02c20',0,256,375,269,388,261,405,286,395,300,403,285,413,261,408,256,451,251,408,227,413,212,403,226,395,251,405,244,388)
  for(const x of [100,412]){
   oval(x,406,27,17,0,'#305589');oval(x,406,19,11,0,'#d3a643')
  }
  for(let i=1;i<6;i++)rect(i*512/6,0,1.65,512,'#48402a73')
  for(let i=1;i<8;i++)rect(0,i*64,512,1.4,'#48402a73')
 },1)
}
