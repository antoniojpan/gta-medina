"""Generate the playable neighbourhood from the local OpenStreetMap extract."""
import math, json
from pathlib import Path
from shapely import Point, LineString, Polygon, box, union_all, get_parts
from shapely import make_valid, set_precision, prepare
from shapely.geometry.polygon import orient
from ruta_pabellon import corridor
from arco_pastora import arco_area


data=json.loads(Path('centro.json').read_text())
ways=data['ways']
def points(i):
    return ways[str(i)]['p']
def coords(p):
    return [[round(x,2),round(y,2)] for x,y in p.coords]
def outline(poly):
    return coords(poly.exterior)[:-1]

bounds=[-450,-1080,335,322]
# Ampliaciones acotadas: Santiago al noroeste y ruta mínima al pabellón.
extent=box(-94,-260,335,322).union(box(-236,-302,-30,20)).union(corridor()).union(arco_area()).union(box(-100,-430,60,-230))
# Widths in metres are estimates when the source has no width tag.
widths=dict(tertiary=7.2,residential=5.7,living_street=4.5,pedestrian=4.6,
            service=4,footway=2.7,path=2.4,steps=2.7)
overrides={391412814:6.5,180537345:5,334246699:4.4,289203475:3.7,
           228366783:7,228366784:7,1047701567:5,1047701564:4.5}
# Adjust only the centreline in the game. Keep junctions shared, retaining
# the unmodified OSM extract so that the two sources can be compared.
alignments={
    173948149: [(-22,-169),(-16.8,-171.7),(-5.55,-175.06),(7.96,-183.65),(11.72,-186.4)],  # San Francisco
    186301318: [(-26,-127.3),(-46,-124.4),(-63,-121.6),(-74.06,-119.3)],  # Hércules
    1047683513: [(35.4,-240.6),(49.4,-237),(62.2,-233.11),(67.52,-233.35),
                 (72.52,-234.11),(95.05,-241.84),(105.14,-245)],  # Bohórquez
    1047701566: [(122.4,-211.9),(131.4,-224)],  # Consolación
    228366789: [(169.7,-202.5),(182.7,-217.7),(219.54,-255.34)],  # Misericordia
}
# Atahona, Cuna and Altamirano. Move matching vertices on both
# sides of a junction, including side streets.
shifts={(10.47,-90.17):(10.4,-90.9),(40.58,-95.79):(40.5,-96.8),
        (42.75,-96.19):(42.65,-97.1),(50.01,-96.98):(50,-97.8),
        (63.46,-98.58):(63.4,-99.45),(83.38,-99.15):(83.3,-100),
        (91.66,-99.74):(91.6,-100.45),(142.27,-171.3):(142.7,-171.7),
        (133.31,-181.61):(133.7,-182),(65.78,-169.96):(66.6,-170.5)}
def align(i,p):
    points=[shifts.get(tuple(pt),pt) for pt in p]
    if i in alignments:
        points=[points[0],*alignments[i],points[-1]]
    if i==1049110845:
        # The blind end of Fermín Salvochea meets a one-storey building.
        points=[(32.4,-112),(37.9,-103.7),points[-1]]
    if i==186300256:
        points.insert(-1,(87,-260))
    return points

roads=[]
plazas=[]
spaces=[]
for key,t in ways.items():
    i=int(key)
    kind=t.get('highway')
    if kind not in widths or t.get('access') in ('no','private'):
        continue
    if t.get('area')=='yes':
        plazas.append([t.get('name',''), t['p'][:-1]])
        spaces.append(Polygon(t['p']))
        continue
    width=float(t.get('width',overrides.get(i,widths[kind])))
    # Recorta con margen para que los extremos queden dentro del pavimento.
    for p in get_parts(LineString(align(i,t['p'])).intersection(extent.buffer(-.75))):
        if p.length<.05: continue
        roads.append(dict(id=i,name=t.get('name',''),kind=kind,width=width,p=coords(p)))
        spaces.append(p.buffer(width/2,quad_segs=5))

# Fill the interior between the two sides of Plaza de España and the portico.
plaza=Polygon(points(228366785)+points(173948154)[1:]+points(1323816500)[1:])
spaces.extend([plaza,Polygon([(4,39),(23,31),(28.36,49.75),(5.67,57.02),(-1,43)])])
# The paved space along San Juan widens towards the market. Its eastern
# and western edges are clipped to the facades after the import below.
spaces.append(Polygon([(-24,-163),(-15,-160),(-5,-100),(11,-35),(10,-26),
                       (-30,-19),(-35,-36),(-10,-45),(-25,-118)]))
# Aceras entre la traza de Catastro y los ejes de la plazuela y Padre Rivas.
spaces.append(Polygon([(-204,-279),(-201,-256),(-187,-257),(-161,-258),
                       (-158.5,-265),(-161,-281),(-199,-281)]))
# Drop disconnected fragments of peripheral streets that reconnect outside the map.
walk=next(p for p in get_parts(union_all(spaces).intersection(extent)) if p.contains(Point(0,0)))
roads=[r for r in roads if walk.covers(LineString(r['p']).interpolate(.5,normalized=True))]
parks=[t['p'][:-1] for t in ways.values() if t.get('leisure')=='park']
monuments=[points(i)[:-1] for i in (186301300,186300262,1047701573,186301308,334252086)]
walls=[points(i) for i in (1047701574,1320132829,1320132831)]
trees=[t['p'] for t in ways.values() if t.get('natural')=='tree_row']

cad=json.loads(Path('edificios.json').read_text())
if cad['origin']!=data['origin']:
    raise ValueError('Origen distinto. Repite la importación de edificios.')
# The special 3D models replace all parts of both churches and the town hall.
models={k for k,n,p,h in cad['parts']
        if any(Polygon(p,h).covers(q) for q in (Point(21,59),Point(196,-155),Point(-182,-270)))}
assert len(models)==3
# Guarantee a narrow walking lane even where the two sources disagree.
lanes=union_all([LineString(r['p']).buffer(1.08,quad_segs=4) for r in roads])
reserved=union_all([lanes,Polygon(monuments[2]),Polygon(monuments[1]),
                    Polygon(monuments[0]).intersection(box(6,45,36,70))])
prepare(reserved)
pieces=[]
for k,n,p,h in cad['parts']:
    if k in models:continue
    footprint=make_valid(Polygon(p,h))
    if reserved.intersects(footprint):
        footprint=footprint.difference(reserved)
    for part in get_parts(set_precision(footprint,.01)):
        if part.area>=.5:
            pieces.append((k,n,part))
# Tanks and Caballerizas del Duque are missing from the above-ground parts.
extras=[(186301319,1),(1049395485,2)]
for osm_id,n in extras:
    for poly in get_parts(Polygon(points(osm_id)).difference(reserved)):
        if poly.area>1:
            pieces.append((-osm_id,n,poly))
occupied=union_all([p for k,n,p in pieces])
# Let the facades define the sides of each lane. Absorb small verge gaps
# between the approximate OSM widths and the real walls.
street=walk.buffer(1.25,quad_segs=3).intersection(occupied.buffer(1.35,quad_segs=3))
# Completar el pavimento de Basurto hasta la fachada norte. El ancho estimado
# dejaba una franja sin suelo entre la calzada y la acera junto a la Alameda.
basurto=Polygon([(10,-19),(11,-24.4),(51,-32.5),(51,-28)])
expanded=union_all([street,walk,basurto]).intersection(extent)
space=expanded.difference(occupied)
walk=next(p for p in get_parts(space) if p.contains(Point(0,0))).simplify(.045)
paving=[outline(walk)]+[coords(r)[:-1] for r in walk.interiors if Polygon(r).area>.25]
near=walk.buffer(2.1)
prepare(near)
prepare(occupied)
parts=[]
# Las nuevas fachadas consumen números aleatorios después de las anteriores.
for k,n,part in sorted(pieces,key=lambda item:item[0]>=519):
    p=orient(part.simplify(.025),1)
    ring=outline(p)
    fac=[]
    for i,(ax,az) in enumerate(ring):
        bx,bz=ring[(i+1)%len(ring)]
        d=math.hypot(ax-bx,az-bz)
        if d<2.1:continue
        pos=Point((ax+bx)/2+(bz-az)/d*.55,(az+bz)/2-(bx-ax)/d*.55)
        if near.contains(pos) and not occupied.contains(pos):fac.append(i)
    parts.append([ring,fac,n,[coords(r)[:-1] for r in p.interiors],k])
print(len({k for k,n,p in pieces if k>=0}),'buildings,',sum(k>=0 for k,n,p in pieces),'cadastral volumes,',
      sum(len(p[3]) for p in parts),'interior rings,',len(roads),'ways')
result=dict(source=data['source'],license=data['license'],buildings=cad['source'],
            bounds=bounds,houses=parts,roads=roads,paving=paving,plazas=plazas,
            parks=parks,monuments=monuments,walls=walls,trees=trees)
Path('barrio.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':')))
