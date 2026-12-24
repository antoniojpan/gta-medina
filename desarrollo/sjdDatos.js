// Datos ligeros del conjunto de San Juan de Dios: antiguo convento-hospital
// (hoy IES San Juan de Dios) e iglesia. Huellas OSM 1049122680 (instituto),
// 1049122679 (pabellón oeste), 1049122682 y 1049122683 (anexos) y 1049122677
// (iglesia), en el plano local del juego (origen en la Alameda; X este, Z sur).
// La plaza transitable parte del atrio OSM 1049395481 y se amplía con un
// apeadero hasta la puerta del instituto, recortado contra las huellas.
export const SJD_IGLESIA=[
 [-297.9,-941.25],[-307.3,-935.71],[-299.2,-922.12],[-296.09,-916.91],
 [-295.07,-915.2],[-283.34,-922.12],[-286.53,-927.47],[-288.86,-926.09]
]
export const SJD_INSTITUTO=[
 [-373.83,-927.73],[-360.49,-935.94],[-363.64,-941.58],[-348.44,-951.49],
 [-342.46,-943.35],[-340.11,-944.47],[-335.99,-937.64],[-316.46,-949.21],
 [-313.01,-942.88],[-302.6,-949.17],[-297.9,-941.25],[-307.3,-935.71],
 [-299.2,-922.12],[-310.11,-915.61],[-323.78,-907.2],[-318.04,-897.46],
 [-320.5,-895.69],[-323.96,-900.58],[-325.6,-900.2],[-328.49,-904.79],
 [-331.46,-903.55],[-332.72,-904.59],[-338.9,-915.98],[-342.46,-913.73],
 [-342.06,-912.52],[-343.35,-912.35],[-350.14,-910.19],[-350.46,-913.56],
 [-347.31,-914.85],[-356.94,-930.15],[-364.21,-926.04],[-355.39,-911.06],
 [-363.16,-907.37],[-370.68,-921.05],[-368.5,-922.18],[-371.16,-926.37],
 [-373.02,-925.8]
]
export const SJD_PABELLON=[
 [-427.56,-944.38],[-417.58,-916.9],[-407.76,-920.44],[-412.44,-933.3],
 [-406.27,-935.52],[-405.62,-933.76],[-388.9,-939.78],[-394.85,-956.16]
]
export const SJD_ANEXO_NORTE=[
 [-374.24,-896.82],[-370.18,-883.39],[-366.22,-884.58],[-368.18,-891.02],
 [-370.29,-898.0]
]
export const SJD_ANEXO_PATIO=[
 [-354.35,-906.4],[-352.28,-898.49],[-339.16,-902.58],[-341.4,-910.91]
]
export const SJD_PLAZA=[
 [-301.08,-915.62],[-301.39,-914.39],[-300.85,-913.31],[-299.75,-912.81],
 [-298.52,-913.17],[-295.74,-909.61],[-277.94,-894.89],[-274.38,-897.43],
 [-274.97,-898.95],[-279.86,-921.29],[-283.34,-922.12],[-295.07,-915.2],
 [-299.0,-921.69],[-309.87,-915.21],[-307.74,-911.65]
]
export const SJD_PAVING=[SJD_PLAZA]
export const SJD_COLLISION=[SJD_IGLESIA,SJD_INSTITUTO,SJD_PABELLON,SJD_ANEXO_NORTE,SJD_ANEXO_PATIO]
export const SJD_CENTER=[-350,-928]
// Árboles y farol de la plaza (solo exterior; los troncos y el poste son obstáculos).
export const SJD_TREES=[[-283.6,-916.6,2.1],[-292.3,-913.6,1.35]]
export const SJD_LAMP=[-283.2,-909.3]
export const iglesiaSJDDestination=['Iglesia de San Juan de Dios',-275.5,-902]
export const institutoSJDDestination=['Instituto San Juan de Dios',-290,-910.5]
export const SJD_PLACES=[iglesiaSJDDestination,institutoSJDDestination]

export function inRing(ring,x,z){
 let hit=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [ax,az]=ring[i],[bx,bz]=ring[j]
  if((az>z)!==(bz>z)&&x<ax+(bx-ax)*(z-az)/(bz-az))hit=!hit
 }
 return hit
}
export function onSJDInstituto(x,z){
 return inRing(SJD_INSTITUTO,x,z)||inRing(SJD_PABELLON,x,z)||
  inRing(SJD_ANEXO_NORTE,x,z)||inRing(SJD_ANEXO_PATIO,x,z)
}
export function onSJDPlaza(x,z){return inRing(SJD_PLAZA,x,z)}
export function onSJD(x,z){return onSJDInstituto(x,z)||inRing(SJD_IGLESIA,x,z)||onSJDPlaza(x,z)}
export function sjdStreetName(x,z){
 return onSJD(x,z)?'San Juan de Dios':null
}
export function sjdPick(x,z){
 if(inRing(SJD_IGLESIA,x,z))return iglesiaSJDDestination
 if(onSJDInstituto(x,z))return institutoSJDDestination
 if(onSJDPlaza(x,z)){
  const di=Math.hypot(x-iglesiaSJDDestination[1],z-iglesiaSJDDestination[2])
  const dn=Math.hypot(x-institutoSJDDestination[1],z-institutoSJDDestination[2])
  return di<=dn?iglesiaSJDDestination:institutoSJDDestination
 }
 const di=Math.hypot(x-iglesiaSJDDestination[1],z-iglesiaSJDDestination[2])
 const dn=Math.hypot(x-institutoSJDDestination[1],z-institutoSJDDestination[2])
 if(di<4&&di<=dn)return iglesiaSJDDestination
 if(dn<4)return institutoSJDDestination
 return null
}
// Dibujo del plano: mismas huellas que las colisiones, sin interiores.
export function sjdMap(c,line,full,x=0,z=0){
 if(!full&&Math.hypot(x-SJD_CENTER[0],z-SJD_CENTER[1])>175)return
 const blocks=[
  [SJD_INSTITUTO,2],[SJD_PABELLON,3],[SJD_ANEXO_NORTE,1],[SJD_ANEXO_PATIO,1]
 ]
 for(const [ring,floors] of blocks){
  line(ring);c.fillStyle=floors===3?'#bd8e69':floors===2?'#d1ac86':'#e1c9a8'
  c.fill();c.strokeStyle='#b59476';c.lineWidth=.25;c.stroke()
 }
 line(SJD_IGLESIA);c.fillStyle='#8c5847';c.fill()
 c.strokeStyle='#6f4538';c.lineWidth=.25;c.stroke()
}
