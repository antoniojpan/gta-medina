// Lienzos originales para los retablos laterales. La iconografía y el color
// sirven para distinguir escenas a escala de juego; no se calcan obras.
const {PI,cos,sin}=Math
export function lienzos(paintTex){
 return paintTex(1024,c=>{
  const oval=(x,y,w,h,t,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,t,0,2*PI);c.fill()}
  const poly=(color,w,...p)=>{
   c.beginPath();c.moveTo(p[0],p[1])
   for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1])
   if(w){c.lineWidth=w;c.strokeStyle=color;c.stroke()}
   else{c.closePath();c.fillStyle=color;c.fill()}
  }
  let seed=4517
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const robes=['#8d3526','#2e4f6e','#7d5b2b','#5b3d63','#3c6657','#9b4a2c','#b08a42','#54312a']
  for(let k=0;k<16;k++){
   const X=k%4*256,Y=Math.floor(k/4)*256
   const dark=['#2b201c','#352722','#241e25','#3a2a20'][k%4]
   c.fillStyle=dark;c.fillRect(X,Y,256,256)
   // Fondo arquitectónico o paisaje.
   for(let j=0;j<7;j++){
    c.fillStyle=j%2?'#c99c5a12':'#1c141640'
    c.fillRect(X+j*38,Y+20+32*sin(j+k),34,190)
   }
   oval(X+128,Y+78,92,106,0,k%3===0?'#c6a66c28':'#5b6d8126')
   // Cuerpo y manto.
   const cx=X+128,cy=Y+80
   const main=robes[k%8],second=robes[(k+3)%8],skin='#d8a372'
   if(k%4===0||k%4===2){
    // Virgen o santa con niño / manto.
    poly(main,0,cx-34,cy+18,cx-48,cy+120,cx-72,cy+170,cx+6,cy+184,cx+46,cy+156,cx+26,cy+98,cx+22,cy+36)
    poly(second,0,cx-38,cy+10,cx-70,cy+96,cx-78,cy+164,cx-22,cy+120,cx-8,cy+48)
    oval(cx,cy-16,23,27,0,skin)
    poly('#3b2118',0,cx-25,cy-22,cx-30,cy+14,cx-12,cy-12,cx+26,cy+12,cx+28,cy-22,cx,cy-53)
    oval(cx,cy-37,30,12,0,'#e8c36f')
    oval(cx+5,cy-18,3,2,0,'#2a1714');oval(cx-5,cy-18,3,2,0,'#2a1714')
    if(k%4===2){
     oval(cx+34,cy+64,20,27,0,'#f2e3c6');oval(cx+34,cy+43,13,14,0,skin)
     poly('#e8c36f',3,cx-20,cy+60,cx+22,cy+110)
    }
    poly('#f4d58b',4,cx-16,cy+36,cx+5,cy+86,cx+22,cy+126)
   }else if(k%4===1){
    // Cristo o santo crucificado / en pie.
    if(k%8===1||k===5){
     poly('#5a3826',10,cx-65,cy+8,cx+68,cy+8);poly('#5a3826',10,cx-4,cy-68,cx+4,cy+158)
     poly('#e2b186',0,cx-22,cy+6,cx-10,cy+122,cx+10,cy+122,cx+22,cy+6)
     poly('#fff0d0',0,cx-23,cy+66,cx-34,cy+104,cx+2,cy+118,cx+28,cy+98,cx+22,cy+64)
     oval(cx+2,cy-4,17,21,0,skin)
     poly('#4b2b17',0,cx-12,cy-7,cx-5,cy+16,cx+8,cy+14,cx+16,cy-8,cx+2,cy-21)
     poly('#f0cb78',6,cx-25,cy+3,cx+26,cy+3)
    }else{
     // San Pedro / San Pablo con libro o llave.
     poly(main,0,cx-30,cy+20,cx-48,cy+154,cx+28,cy+180,cx+44,cy+150,cx+26,cy+80,cx+22,cy+26)
     poly(second,0,cx-34,cy+28,cx-64,cy+110,cx-42,cy+168,cx-16,cy+110)
     oval(cx,cy-6,23,27,0,skin)
     poly('#efe4cd',0,cx-28,cy-16,cx-24,cy+24,cx+22,cy+24,cx+26,cy-16,cx-2,cy-46)
     oval(cx,cy-39,27,11,0,'#d8c39e')
     poly('#d1a45f',0,cx+24,cy+88,cx+66,cy+112,cx+62,cy+122,cx+22,cy+100)
     poly('#f3ead2',0,cx-36,cy+90,cx-10,cy+76,cx-10,cy+114,cx-40,cy+120)
    }
   }else{
    // Ánimas o escena con varias figuras.
    for(let j=0;j<3;j++){
     const x=cx-76+j*72,y=cy+22+j%2*16
     poly(robes[(k+j)%8],0,x-16,y,x-25,y+118,x+22,y+148,x+22,y+42)
     oval(x,y-10,15,19,0,skin)
     poly(j===1?'#f1e4c8':'#3a231a',0,x-17,y-12,x-19,y+18,x+16,y+18,x+18,y-12,x,y-34)
    }
    oval(cx,cy-72,38,30,0,'#caa45d33')
   }
   // Marco sobrio oscuro.
   c.strokeStyle='#1b1110';c.lineWidth=8;c.strokeRect(X+4,Y+4,248,248)
   c.strokeStyle='#8d6933';c.lineWidth=3;c.strokeRect(X+10,Y+10,236,236)
   for(let j=0;j<260;j++)c.fillRect(X+rand()*256,Y+rand()*256,rand()*3,rand()*3)
  }
 },1)
}
