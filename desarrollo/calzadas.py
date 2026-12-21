"""Recorte métrico del pavimento. Ejecutar en desarrollo/ con Shapely 2.1 y Node."""
import json
import math
import subprocess
from collections import defaultdict
from pathlib import Path
from shapely import (Polygon, LineString, box, make_valid, union_all, get_parts,
                     orient_polygons, set_precision, line_merge, STRtree)

# Leer las mismas áreas que usan las escenas, sin copiar sus vértices.
imports = """
import {santiagoRing} from './santiago.js'
import {footprint,carriageway} from './rasanteSantiago.js'
import {alamoPaving} from './alamo.js'
import {saladaPaving} from './pastora.js'
import {musulmanesPaving} from './musulmanes.js'
import {subida,atrio} from './mayor.js'
import {belenPaving} from './belen.js'
import {atahonaPaving} from './atahona.js'
import {arrierosRings} from './arrieros.js'
import {sanJuanRings} from './sanjuan.js'
import {cruzPavement} from './victoria.js'
import {puntoPaving,puntoWalk,puntoRoads} from './punto.js'
import {junctionRings,alamedaRoadRings} from './anillos.js'
console.log(JSON.stringify({carriageway,puntoRoads,junctionRings,alamedaRoadRings,
 special:[santiagoRing,footprint,alamoPaving,...saladaPaving,...musulmanesPaving,
 ...subida,atrio,...belenPaving,...atahonaPaving,...arrierosRings,...sanJuanRings,
 cruzPavement,puntoPaving,...puntoWalk]}))
"""
bundle = subprocess.check_output(['node_modules/.bin/esbuild','--bundle','--platform=node'],input=imports.encode())
areas = json.loads(subprocess.check_output(['node'],input=bundle))
b = json.loads(Path('barrio.json').read_text())
roads = b['roads'] + areas['puntoRoads']

def polygons(shape):
    for p in get_parts(shape):
        if p.geom_type=='Polygon' and p.area>1e-7:
            yield p
        elif p.geom_type in ('GeometryCollection','MultiPolygon'):
            yield from polygons(p)

def clean(shape):
    return set_precision(union_all(list(polygons(make_valid(shape)))),.001)

def rings(items):
    return union_all([clean(Polygon(p)) for p in items])

p = b['paving']
space = clean(Polygon(p[0],p[1:]))
outer,inner = areas['alamedaRoadRings']
loop = clean(Polygon(outer,[inner]))
# El polígono de Santiago engloba las dos calles de Torreón. Dejar que
# el acerado general continúe alrededor del patio y por ambas aceras opuestas.
squares = rings([p for name,p in b['plazas'] if name!='Plazuela de Santiago'])
alameda = clean(Polygon(next(p for n,p in b['plazas'] if n=='La Alameda')))
cross = rings(areas['junctionRings'])
custom = union_all([rings(areas['special']),loop,squares,cross])
# El fondo cubre el milímetro de tolerancia del recorte en las uniones.
# Huecos estrechos entre el borde estimado y el frente del Catastro.
# Limitar el cierre a 1.10 m por lado, sin atravesar casas ni escenas propias.
houses = union_all([make_valid(Polygon(p,h)) for p,_,n,h,k in b['houses']])
closing = space.buffer(1.1,quad_segs=3).buffer(-1.1,quad_segs=3)
# Completar también el último metro hasta una fachada próxima, sin
# ampliar la zona jugable por el exterior del recorte de barrio.py.
fronts = space.buffer(1.12,quad_segs=3) & houses.buffer(1.12,quad_segs=3)
built = space | houses
contact = built.buffer(.64,quad_segs=3).buffer(-.64,quad_segs=3) & fronts
gaps = clean(((closing | contact) - built - custom) & box(*b['bounds']))
infill = [p for p in polygons(gaps) if p.area>.12 and not p.interiors and not p.buffer(-.06).is_empty]
space = union_all([space,*infill])
town = space - custom
layers = {'fondo':space & custom, 'plaza':squares-alameda, 'paseo':alameda,
          'anillo':loop-alameda,'cruce':cross}
# Clasificación orientativa donde no se ha construido el tramo a mano.
# El ancho del eje importado incluye ambas aceras. Las calles peatonales
# y de coexistencia llevan fajas de losa enrasadas, sin escalón.
def profile(r):
    kind,w = r['kind'],r['width']
    if kind=='path': return 'albero',w/2
    if kind in ('steps','footway'): return 'losa',w/2
    if kind in ('pedestrian','living_street'): return 'compartida',min(1.47,w*.32)
    if kind=='service': return 'servicio',w/2
    x,z = r['p'][0]
    asphalt = z < -430 or z>125 or r['id'] in {
        188035978,180537341,334240151,228366783,228366784,186301286,
        186301311,186301303,186301317,180537354,188035971,188035977,371157530}
    return ('asfalto' if asphalt else 'piedra'),max(1.48,w/2-(.89 if w>=6 else .82))

bands = defaultdict(list)
lines, angles = [], []
for r in roads:
    line = LineString(r['p'])
    group, radius = profile(r)
    bands[group].append(line.buffer(radius,quad_segs=6))
    for (x,z),(u,v) in zip(r['p'],r['p'][1:]):
        if math.hypot(u-x,v-z)>.1:
            lines.append(LineString([(x,z),(u,v)]))
            angles.append(round(math.atan2(v-z,u-x)%math.pi,4))
axes = STRtree(lines)
def merge(*keys):
    return set_precision(union_all([g for k in keys for g in bands[k]]),.001)

# Rellenar las esquinas cóncavas ANTES de extraer bordes: ninguna pieza
# atraviesa una bocacalle. Reservar también los accesos peatonales.
drive = merge('asfalto','piedra','servicio').buffer(.78).buffer(-.78).simplify(.015)
# El eje OSM puede ir descentrado. Ajustar cada lado a sus fachadas
# manteniendo el ancho de paso en estrechamientos. Suavizar los entrantes.
room = space.buffer(-.71,quad_segs=3).buffer(-.9,quad_segs=3).buffer(.9,quad_segs=3)
minimum = union_all([LineString(r['p']).buffer(1.23,quad_segs=5) for r in roads
                     if profile(r)[0] in ('asfalto','piedra','servicio')])
drive = clean(((drive & room) | minimum).buffer(.85).buffer(-.85).simplify(.07))
drive = drive | clean(Polygon(areas['carriageway']))
flat = merge('compartida','losa','albero')
motor = town & drive
layers['asfalto'] = motor & merge('asfalto','servicio').buffer(.12).simplify(.015)
layers['piedra'] = motor - layers['asfalto']
rest = town - drive
# El paso enrasado se prolonga lateralmente hasta la fachada en calles estrechas.
side = (rest & drive.buffer(3.65).simplify(.025)) - flat
side = union_all([p for p in polygons(side) if p.area>.06 and not p.buffer(-.075).is_empty])
layers['acera'] = side
rest = rest-side
for typ in ('albero','compartida'):
    layers[typ] = rest & merge(typ)
    rest = rest - layers[typ]
layers['losa'] = rest

# Contornos exteriores e interiores orientados con la acera a la izquierda.
# Conservar el sentido al recortar la rigola por el borde de la calzada.
def xy(line):
    return [[round(x,3),round(z,3)] for x,z in line.coords]

edges, walls = [], []
for poly in polygons(orient_polygons(side)):
    for ring in [poly.exterior,*poly.interiors]:
        walls.append(xy(ring))
        near = line_merge(LineString(ring) & drive.boundary.buffer(.003))
        for seg in get_parts(near):
            if seg.length<.35: continue
            # Los dos puntos de comprobación evitan inversiones en el cierre.
            a,bp = seg.interpolate(.09),seg.interpolate(.15)
            d = ring.project(bp)-ring.project(a)
            if (d<0) != (abs(d)>ring.length/2):
                seg = seg.reverse()
            edges.append(xy(seg.simplify(.009)))

# Celdas cortas reducen la triangulación de anillos largos sobre el MDT.
# Separar los agujeros por una línea que los atraviese, sin rellenar patios.
def simple(poly):
    if not poly.interiors:
        yield poly
        return
    x = Polygon(poly.interiors[0]).representative_point().x
    for part in (box(-500,-1200,x,400),box(x,-1200,500,400)):
        for piece in polygons(poly & part):
            yield from simple(piece)

def tiles(shape):
    for poly in polygons(shape):
        x,z,u,v = poly.bounds
        for i in range(math.floor(x/20),math.ceil(u/20)):
            for j in range(math.floor(z/20),math.ceil(v/20)):
                cell=box(i*20,j*20,i*20+20,j*20+20)
                for part in polygons(poly & cell):
                    for piece in simple(part):
                        yield [angles[axes.nearest(piece.representative_point())],xy(piece.exterior)[:-1]]

output = dict(walls=walls,edges=edges,infill=[xy(p.exterior)[:-1] for p in infill])
print(len(infill),'remates,',round(sum(p.area for p in infill)),'m²')
for name,shape in layers.items():
    output[name]=list(tiles(shape))
    print(name,len(output[name]),round(shape.area,1),'m²')
print(len(roads),'tramos,',len(edges),'bordillos,',round(sum(LineString(e).length for e in edges)),'m')
# Verificar las líneas completas, incluidos los ramales del Punto que
# prolongan barrio.json. La tolerancia compensa el redondeo a milímetros.
assert (space-union_all(list(layers.values()))).area < .5
surface = (space | custom).buffer(.002)
for r in roads:
    line = LineString(r['p'])
    assert (line - surface).length < .01, ('Sin pavimento',r['id'])
    assert not line.intersects(side), ('Acera sobre el eje',r['id'])
Path('calzadas.json').write_text(json.dumps(output,separators=(',',':'))+'\n')
