import * as T from 'three'

// Paletas artísticas. Dirección en coordenadas del juego (X este, Z sur).
const modes=[
 {name:'Día',dir:[62,87,-46],sun:0xfff2dc,power:2.45,sky:0xf5f9ff,ground:0xf2efea,fill:1.86,
  mist:0xd4e6f7,density:.0032,horizon:0xd9edff,mid:0x75baf0,zenith:0x296bb8,cloud:0xfffafa,light:0},
 {name:'Atardecer',dir:[-95,33,-26],sun:0xffad67,power:3.85,sky:0xbacbff,ground:0xffb49a,fill:1.12,
  mist:0xe9a597,density:.004,horizon:0xffbc83,mid:0xcb8198,zenith:0x434b8a,cloud:0xffcca2,light:.46},
 {name:'Noche',dir:[36,40,99],sun:0xa8caff,power:.4,sky:0x90baff,ground:0x9384b3,fill:.43,
  mist:0x1d2b50,density:.0048,horizon:0x384771,mid:0x15244a,zenith:0x050b21,cloud:0x7584a3,light:1}
]
const lamps={lantern:0xffedb2,sconce:0xffde90,shop:0xffcb82,home:0xffb162,curtain:0xe89550}
export const lit=(color,kind)=>({color,kind})
export function windowPane(color,x,z){
 // Estable incluso si se regeneran los edificios o se reinicia una partida.
 const h=Math.sin(x*12.9898+z*78.233)*43758.55,t=h-Math.floor(h)
 return t<.47?color:lit(color,t<.76?'home':'curtain')
}

const skyFragment=`
varying vec3 dir;
uniform vec3 horizon,midTone,zenith,cloud,source;
uniform float night,dusk;
uniform sampler2D noiseMap;
void main(){
 vec3 n=normalize(dir);
 float h=max(0.,n.y);
 vec3 c=mix(horizon,midTone,smoothstep(-.05,.34,h));
 c=mix(c,zenith,smoothstep(.22,.91,h));
 float r=length(n-source);
 vec3 glow=mix(vec3(1.,.71,.37),vec3(.39,.61,1.),night);
 c+=glow*(.21+.23*dusk-.12*night)*exp(-r*3.1);
 if(night>.5){
   // Proyección estereográfica, sin costura al girar la cámara.
   vec2 st=n.xz/(1.+h)*240.;
   float rnd=textureLod(noiseMap,(floor(st)+.5)/256.,0.).r;
   float star=1.-smoothstep(.0,.32,length(fract(st)-.5));
   c+=vec3(.84,.9,1.)*smoothstep(.955,1.,rnd)*star*smoothstep(.06,.32,h);
 }
 float radius=mix(.018,.034,night);
 float disk=1.-smoothstep(radius-.0015,radius+.0015,r);
 c+=glow*.52*exp(-r*22.);
 c=mix(c,mix(vec3(1.,.97,.78),vec3(.95,.97,1.),night),disk);
 // Nubes en un plano alto. La misma textura periódica sirve para las estrellas.
 vec2 p=n.xz/max(.08,h+.06)*vec2(.015,.033);
 float f=.52*texture2D(noiseMap,p).r+.27*texture2D(noiseMap,p*2.15).r
        +.14*texture2D(noiseMap,p*4.4).r+.07*texture2D(noiseMap,p*9.).r;
 c=mix(c,cloud,smoothstep(.54,.78,f)*smoothstep(.02,.23,h)*(.54-.38*night));
 gl_FragColor=vec4(c,1.);
}`

// Los colores de este shader de fondo ya están en el espacio de pantalla.
function skyDome(){
 let seed=327
 const noise=Uint8Array.from({length:256*256},()=>((seed=Math.imul(seed,1664525)+1013904223)>>>24))
 const tex=new T.DataTexture(noise,256,256,T.RedFormat)
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.needsUpdate=true
 const uniforms={noiseMap:{value:tex},source:{value:new T.Vector3()},night:{value:0},dusk:{value:0}}
 for(const k of ['horizon','midTone','zenith','cloud'])uniforms[k]={value:new T.Color()}
 return new T.Mesh(new T.SphereGeometry(860,40,22),new T.ShaderMaterial({
  uniforms,side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:skyFragment
 }))
}

// Un mapa de 0,5 m por texel almacena la luz de todas las calles.
// R y G son la luz a ras del suelo y en las paredes. B ilumina monumentos.
// A guarda la cota local del terreno en las zonas iluminadas.
function bake(points,height,cx,cz,half){
 const size=1024,step=2*half/size,left=cx-half,top=cz-half
 const data=new Uint8Array(size*size*4)
 function pool(x,z,r,ground,wall,stone=0){
  const u=(x-left)/step-.5,v=(z-top)/step-.5,w=r/step
  for(let j=Math.max(0,Math.ceil(v-w));j<=Math.min(size-1,v+w);j++){
   for(let i=Math.max(0,Math.ceil(u-w));i<=Math.min(size-1,u+w);i++){
    const d=((i-u)**2+(j-v)**2)/(w*w)
    if(d>=1)continue
    const a=255*(1-d)**2/(1+3*d),k=4*(j*size+i)
    data[k]=Math.min(255,data[k]+a*ground)
    data[k+1]=Math.min(255,data[k+1]+a*wall)
    data[k+2]=Math.min(255,data[k+2]+a*stone)
    data[k+3]=T.MathUtils.clamp(Math.round(2*height(left+(i+.5)*step,top+(j+.5)*step))+64,0,255)
   }
  }
 }
 for(const {x,z,kind} of points){
  if(kind==='sconce')pool(x,z,4.6,.33,.84)
  else if(kind==='lantern')pool(x,z,9.5,.53,.42)
  else if(kind==='shop')pool(x,z,10.5,.108,.073)
 }
 // Baño de luz en la piedra del Ayuntamiento, el Arco de Belén y Santa María.
 for(const u of [-10,-5,0,5,10])pool(19.2+.951*u,52.3-.309*u,6,.12,.08,.92)
 for(const [x,z,r] of [[130,-82,6],[176,-134,14],[180,-151,15],[191,-171,13],[205,-163,14]])
  pool(x,z,r,.1,.05,1)
 const tex=new T.DataTexture(data,size,size)
 tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true
 return tex
}

function illuminate(material,uniforms){
 material.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,uniforms)
  shader.vertexShader='varying vec3 vTown;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   vec4 townPoint=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    townPoint=instanceMatrix*townPoint;
   #endif
   vTown=(modelMatrix*townPoint).xyz;
   #include <project_vertex>`)
  shader.fragmentShader='varying vec3 vTown; uniform vec4 headlamps; uniform vec2 beam; uniform sampler2D streetMap; uniform vec3 townBounds; uniform float evening;\n'+
   shader.fragmentShader.replace('#include <opaque_fragment>',`
    if(evening>0.){
     vec2 gridUV=(vTown.xz-townBounds.xy)*townBounds.z+.5;
     vec4 pool=texture2D(streetMap,gridUV);
     float h=max(0.,vTown.y-(pool.a*255.-64.)*.5);
     float wall=smoothstep(.2,2.9,h)*(1.-smoothstep(3.,7.6,h));
     float power=pool.r*(1.-smoothstep(.1,3.2,h))+pool.g*wall;
     power+=pool.b*(.4+.6*smoothstep(0.,5.,h))*(1.-smoothstep(13.,35.,h));
     outgoingLight+=diffuseColor.rgb*vec3(1.,.515,.19)*power*evening;
     if(headlamps.w>0.){
      vec3 rel=vTown-headlamps.xyz;
      float along=dot(rel.xz,beam);
      float side=abs(dot(rel.xz,vec2(beam.y,-beam.x)));
      float span=.65+.26*along;
      float cone=smoothstep(.0,1.6,along)*(1.-smoothstep(3.,16.,along));
      float crossfall=1.-smoothstep(.15,.95,abs(side-.6)/max(.1,span));
      float elevation=1.-smoothstep(.65,2.4,abs(rel.y+.07*along));
      outgoingLight+=diffuseColor.rgb*vec3(1.,.91,.68)*cone*crossfall*elevation*evening;
     }
    }
    #include <opaque_fragment>`)
 }
}

// Una sola llamada para las aureolas. La prueba de profundidad las oculta tras los muros.
function lanternGlow(points,evening){
 const g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1))
 const centers=[]
 for(const {x,y,z,kind} of points){
  if(kind==='lantern'||kind==='sconce')centers.push(x,y,z,kind==='lantern'?3.6:1.25)
 }
 g.instanceCount=centers.length/4
 g.setAttribute('bulb',new T.InstancedBufferAttribute(new Float32Array(centers),4))
 const m=new T.Mesh(g,new T.ShaderMaterial({
  uniforms:{evening},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec4 bulb;varying vec2 p;varying float fade;
   void main(){
    vec4 center=modelViewMatrix*vec4(bulb.xyz,1.);
    float d=-center.z;
    fade=smoothstep(.6,2.,d)*(1.-smoothstep(52.,110.,d));
    center.xy+=position.xy*bulb.w;center.z+=bulb.w*.105;
    gl_Position=projectionMatrix*center;p=position.xy*2.;
   }`,
  fragmentShader:`uniform float evening;varying vec2 p;varying float fade;
   void main(){float r=dot(p,p);gl_FragColor=vec4(1.,.61,.24,evening*fade*(.39*exp(-6.*r)+.52*exp(-46.*r)));}`
 }))
 m.frustumCulled=false
 return m
}

export function lighting({scene,sun,renderer,height,cx,cz,half,points,bulbs,coins,walkers}){
 const hemi=new T.HemisphereLight(),sky=skyDome(),evening={value:0}
 const glow=lanternGlow(points,evening)
 const headlamps={value:new T.Vector4(0,0,0,0)},beam={value:new T.Vector2()}
 const uniforms={headlamps,beam,streetMap:{value:bake(points,height,cx,cz,half)},townBounds:{value:new T.Vector3(cx,cz,1/(2*half))},evening}
 const materials=new Set()
 scene.traverse(m=>{if(m.material?.isMeshLambertMaterial)materials.add(m.material)})
 for(const material of materials)illuminate(material,uniforms)
 scene.add(hemi,sky,glow)
 const u=sky.material.uniforms
 let index=0
 function set(i){
  index=i
  const p=modes[i]
  sun.color.setHex(p.sun);sun.intensity=p.power
  hemi.color.setHex(p.sky);hemi.groundColor.setHex(p.ground);hemi.intensity=p.fill
  scene.fog.color.setHex(p.mist);scene.fog.density=p.density
  u.source.value.set(...p.dir).normalize();u.night.value=+(i===2);u.dusk.value=+(i===1)
  for(const key of ['horizon','zenith','cloud'])u[key].value.setHex(p[key]).convertLinearToSRGB()
  u.midTone.value.setHex(p.mid).convertLinearToSRGB()
  evening.value=p.light;glow.visible=p.light>0
  for(const [kind,m] of bulbs){
   m.emissive.setHex(lamps[kind]);m.emissiveIntensity=p.light*(kind==='lantern'||kind==='sconce'?2.3:.89)
  }
  // Una suave luz de relleno conserva la silueta durante la noche.
  for(const {m} of walkers)m.traverse(obj=>{
   if(obj.material?.isMeshLambertMaterial){
    obj.receiveShadow=true
    obj.material.emissive.copy(obj.material.color).multiplyScalar(p.light*p.light*.135)
   }
  })
  for(const {m} of coins)m.traverse(obj=>{
   if(obj.material)obj.material.emissive.copy(obj.material.color).multiplyScalar(p.light*.76)
  })
  sun.position.copy(sun.target.position).addScaledVector(u.source.value,116)
  renderer.shadowMap.needsUpdate=true
 }
 set(0)
 return {sky,glow,get name(){return modes[index].name},next(){set((index+1)%modes.length)},
  headlights(car){
   if(!car){headlamps.value.w=0;return}
   const s=Math.sin(car.yaw),c=Math.cos(car.yaw)
   headlamps.value.set(car.x+car.nose*s,car.root.position.y+.69,car.z+car.nose*c,1)
   beam.value.set(s,c)
  },
  follow(x,y,z){sun.target.position.set(x,y,z);sun.position.copy(sun.target.position).addScaledVector(u.source.value,116)}}
}
