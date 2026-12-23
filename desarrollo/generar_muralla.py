"""Genera los datos de la muralla urbana completa y las casas que faltaban.

Uso:
  python3 generar_muralla.py /ruta/A.ES.SDGC.BU.11023.zip /ruta/oldtown.json

El ZIP es el conjunto INSPIRE BU de Medina Sidonia (Catastro) y oldtown.json
es el extracto de Overpass de las calles del casco viejo (véase README).
Escribe murallaTrazado.json, murallaCasas.json y murallaRed.json junto a este script.
"""
import json, math, sys, zipfile, xml.etree.ElementTree as ET
from pathlib import Path
from shapely.geometry import Polygon, LineString, box, Point
from shapely.geometry.polygon import orient
from shapely.ops import unary_union, substring
from shapely import make_valid, get_parts, set_precision
from collections import defaultdict

HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
from importar_catastro import local_plane, utm30

CATASTRO=Path(sys.argv[1]) if len(sys.argv)>1 else Path('/tmp/opencode/catastro.zip')
OSM=Path(sys.argv[2]) if len(sys.argv)>2 else Path('/tmp/opencode/oldtown.json')
origin=json.loads((HERE/'centro.json').read_text())['origin']
to_local=local_plane(*origin)
centro=json.loads((HERE/'centro.json').read_text())
barrio=json.loads((HERE/'barrio.json').read_text())
old=json.loads(OSM.read_text())
els=old['elements']
nodes={e['id']:(e['lon'],e['lat']) for e in els if e['type']=='node'}
ways={e['id']:e for e in els if e['type']=='way'}
def osm_ll(lon,lat): return to_local(*utm30(lon,lat))
jer_line=LineString([osm_ll(*nodes[i]) for i in ways[173948110]['nodes'] if i in nodes])

def way_pts(i):
    p=centro['ways'][str(i)]['p']; out=[]
    for q in p:
        if not out or math.hypot(q[0]-out[-1][0],q[1]-out[-1][1])>.05: out.append(q)
    return out
def r2(p): return [[round(x,2),round(z,2)] for x,z in p]
def rndline(l):
    out=[]
    for x,z in l.coords:
        q=[round(x,2),round(z,2)]
        if not out or math.hypot(q[0]-out[-1][0],q[1]-out[-1][1])>.05: out.append(q)
    return out
def trim(line,a,b=0):
    L=line.length
    a=max(0,min(a,L)); end=max(a,L-b)
    return substring(line,a,end)

# ---- Trazado -------------------------------------------------------------
# Lado oeste: la muralla va por el borde exterior de Calle Muro y por el
# borde intramuros de Calle Tintoreros (documentado en el estudio de 2013).
tin_line=LineString(way_pts(188035972)).parallel_offset(3.3,'left',join_style=2)
muro_line=LineString(way_pts(180537355)).parallel_offset(3.3,'left',join_style=2)
fuente=[(-65,-394),(-63,-398),(-70,-417),(-79,-426),(-90,-434),(-100,-442),(-109,-441)]
norte_line=LineString([(-109,-441),(-88,-468),(-62,-498),(-42,-519),(-20,-535),(8,-553),(30,-561),(44,-563),(62,-556),(84,-530),(104,-492),(124,-452),(142,-414),(149.4,-401.4)])
jerez_pt=norte_line.intersection(jer_line)
s_jerez=norte_line.project(jerez_pt)
norte_a=rndline(substring(norte_line,0,s_jerez-2.0))
norte_b=rndline(substring(norte_line,s_jerez+2.0,norte_line.length-1.3))
post_line=LineString([(149.4,-401.4),(154,-393.5),(159.1,-384.6),(164.2,-375.7),(169.8,-359.2)])
post_tramo=rndline(substring(post_line,1.3,post_line.length))
sol_line=LineString([(169.8,-359.2),(174.1,-352.4),(176.4,-343.7),(177.9,-341.8),(181.5,-338.5),(183.5,-334.3),(184.0,-333.1),(193.3,-326.3),(207.2,-318.5),(219.8,-306.8)])
sol_tramo=rndline(sol_line)
este_line=LineString([(219.8,-306.8),(222,-295),(221,-282),(220,-270),(215.5,-260),(215.5,-250),(215,-240),(213,-230),(213,-212),(219,-202),(225,-192),(228.5,-182),(229.5,-173),(229,-170)])
este_tramo=rndline(este_line)
sup_line=LineString([(229,-170),(209,-149),(187,-129),(166,-138),(160,-120),(156,-103),(156,-100),(149.7,-92.9),(141.7,-90),(137.2,-89.5),(133.6,-84.8),(130,-82)])
sup_tramo=rndline(sup_line)
belen_line=LineString([(130,-82),(128.4,-84.4),(125.8,-91.2),(123.8,-96.2),(121.5,-115.8),(120.3,-135.5)])
belen_tramo=rndline(belen_line)
# Tintoreros: enlaza el extremo de wall0 con el borde oeste de la calle
tin_rev=list(tin_line.coords)[::-1]
idx=min(range(len(tin_rev)),key=lambda i: math.hypot(tin_rev[i][0]-120.8,tin_rev[i][1]+150))
tin_line2=LineString([(120.3,-135.5)]+tin_rev[idx:]+[(29.5,-238.9)])
tin_tramo=rndline(trim(tin_line2,0,1.5))
muro_full=LineString(list(muro_line.coords)[::-1]+[(-63.8,-385.9)])
muro_tramo=rndline(trim(muro_full,1.5,0))
# corregir: muro desde Llanete hasta Pastora (muro_line va de Pastora a Llanete)
muro_full=LineString([(29.5,-238.9)]+list(muro_line.coords)[::-1])
muro_tramo=rndline(trim(muro_full,1.5,0))
tramos=[
 {'id':'fuente','nombre':'Tramo de la Fuente Salada','tipo':'existente','solido':False,'puntos':fuente},
 {'id':'norte_a','nombre':'Muralla norte · de la Fuente Salada a Puerta de Jerez','tipo':'nueva','solido':True,'altura':2.8,'puntos':norte_a},
 {'id':'norte_b','nombre':'Muralla norte · de Puerta de Jerez al Postiguillo','tipo':'nueva','solido':True,'altura':2.8,'puntos':norte_b},
 {'id':'postiguillo','nombre':'Muralla noreste · del Postiguillo a Puerta del Sol','tipo':'nueva','solido':True,'altura':2.8,'puntos':post_tramo},
 {'id':'sol','nombre':'Puerta del Sol y lienzos anejos','tipo':'existente','solido':False,'altura':0,'puntos':sol_tramo},
 {'id':'este','nombre':'Muralla este · tras las Descalzas y el convento','tipo':'nueva','solido':True,'altura':2.6,'puntos':este_tramo},
 {'id':'supuesto','nombre':'Lienzo supuesto · iglesia Mayor y Cilla','tipo':'supuesta','solido':False,'altura':0,'puntos':sup_tramo},
 {'id':'belen','nombre':'Arco de Belén y muralla aneja','tipo':'existente','solido':False,'puntos':belen_tramo},
 {'id':'tintoreros','nombre':'Muralla oeste · Calle Tintoreros','tipo':'nueva','solido':True,'altura':2.4,'puntos':tin_tramo},
 {'id':'muro','nombre':'Muralla oeste · Calle Muro','tipo':'nueva','solido':True,'altura':2.4,'puntos':muro_tramo},
]
# circuito completo para el plano (sin huecos en las puertas)
circuit=[*fuente[:-1],*rndline(norte_line)[1:],*post_tramo[1:],*rndline(sol_line)[1:],*este_tramo[1:],*sup_tramo[1:],*belen_tramo[1:],*tin_tramo[1:],*muro_tramo[1:]]
poly=Polygon(rndline(LineString([*fuente,*rndline(norte_line)[1:],*post_tramo[1:],*rndline(sol_line)[1:],*este_tramo[1:],*sup_tramo[1:],*belen_tramo[1:],*tin_tramo[1:],*muro_tramo[1:]]))).buffer(0)
trazado={'circuito':rndline(LineString([*fuente,*rndline(norte_line)[1:],*post_tramo[1:],*rndline(sol_line)[1:],*este_tramo[1:],*sup_tramo[1:],*belen_tramo[1:],*tin_tramo[1:],*muro_tramo[1:]])),
 'tramos':tramos}

# ---- Casas que faltan dentro del recinto --------------------------------
widths=dict(residential=5.7,pedestrian=4.6,living_street=4.5,tertiary=7.2,service=4.0,steps=2.7,footway=2.4)
road_ids=[334246700,186300249,186300250,186300251,186300255,186300259,186300260,334246702,1047701559,1047683511,1047683508,173948110]
roads=[]
for rid in road_ids:
    w=ways[rid]; t=w['tags']; kind=t['highway']; name=(t.get('name') or '').replace('San Augustín','San Agustín')
    if rid==173948110:
        cut=jer_line.intersection(box(-400,-550,400,-455))
        p=list(max(get_parts(cut),key=lambda g:g.length).coords)
    else:
        p=[osm_ll(*nodes[i]) for i in w['nodes'] if i in nodes]
    p=[[round(x,2),round(z,2)] for x,z in p]
    roads.append({'id':rid,'name':name,'kind':kind,'width':widths[kind],'p':p})
lane_clip=unary_union([LineString(r['p']).buffer(1.3,quad_segs=4) for r in roads])
def outline(p): return [[round(x,2),round(z,2)] for x,z in list(p.exterior.coords)[:-1]]
existing_house_polys=[make_valid(Polygon(h[0],h[3])) for h in barrio['houses']]
p801=Polygon([[185.82,-273.0],[161.31,-273.0],[161.01,-273.17],[176.17,-307.15],[192.27,-299.71],[203.42,-312.89],[212.54,-304.04]])
existing_house_polys.append(p801)
existing_occupied=unary_union(existing_house_polys)
for m in barrio['monuments'][:4]: existing_occupied=existing_occupied.union(Polygon(m).buffer(0))
existing_walk=Polygon(barrio['paving'][0],barrio['paving'][1:]).buffer(0)
# Los tramos nuevos se cortan donde una calle actual atraviesa la cerca:
# allí la muralla está desmontada o soterrada y no debe bloquear el paso.
for tr in tramos:
    if tr['tipo']=='nueva':
        diff=LineString(tr['puntos']).difference(existing_walk.buffer(.28))
        parts=[]
        for g in (get_parts(diff) if not diff.is_empty else []):
            if g.geom_type=='LineString' and g.length>.5: parts.append(rndline(g))
        tr['piezas']=parts
bbox=box(-150,-620,270,-45)
raw=[]
with zipfile.ZipFile(CATASTRO) as z, z.open('A.ES.SDGC.BU.11023.buildingpart.gml') as f:
    for _,e in ET.iterparse(f):
        if not e.tag.endswith('}BuildingPart'): continue
        floors=int(e.findtext('{*}numberOfFloorsAboveGround') or 0)
        if floors<=0: e.clear(); continue
        key=e.findtext('.//{*}localId').split('_part')[0]
        for surface in e.findall('.//{*}Surface'):
            for patch in surface.findall('.//{*}PolygonPatch'):
                rings=[]
                for line in patch.findall('.//{*}posList'):
                    vals=iter(map(float,line.text.split()))
                    rings.append([to_local(u,v) for u,v in zip(vals,vals)])
                if rings:
                    p=Polygon(rings[0],rings[1:])
                    if bbox.intersects(p): raw.append((key,floors,make_valid(p)))
        e.clear()
groups=defaultdict(list)
for k,n,p in raw: groups[k].append((n,p))
new_groups={}
for k,arr in groups.items():
    u=unary_union([p for n,p in arr])
    if not poly.intersects(u): continue
    if u.intersection(existing_occupied).area>0.25*u.area: continue
    c=u.centroid
    if abs(c.x-197)<28 and abs(c.y+160)<45: continue   # iglesia Mayor, ya modelada
    if p801.intersects(u) and u.intersection(p801).area>0.2*u.area: continue  # casa 801
    new_groups[k]=arr
new_houses=[]; new_house_polys=[]
for k,arr in sorted(new_groups.items()):
    parts=[]
    for n,p in arr:
        q=p.difference(existing_occupied.buffer(.04)).difference(existing_walk.buffer(.04)).difference(lane_clip).simplify(.04)
        for part in get_parts(set_precision(q,.1)):
            if part.geom_type=='Polygon' and part.area>=2.0:
                part=orient(part,1)
                parts.append([outline(part),n]); new_house_polys.append(part)
    if parts:
        c=unary_union([Polygon(x[0]) for x in parts]).centroid
        new_houses.append({'k':k,'cx':round(c.x,1),'cz':round(c.y,1),'parts':parts})
print('casas nuevas',len(new_houses),'partes',sum(len(h['parts']) for h in new_houses))

# ---- Calles nuevas y pavimento -------------------------------------------
new_occupied=unary_union(new_house_polys) if new_house_polys else Polygon()
all_occupied=existing_occupied.union(new_occupied)
line=unary_union([LineString(r['p']).buffer(r['width']/2,quad_segs=5) for r in roads])
lanes=unary_union([LineString(r['p']).buffer(1.15,quad_segs=4) for r in roads])
street_walk=unary_union([line,lanes]).intersection(poly.buffer(-0.15)).difference(all_occupied.buffer(0.03)).intersection(poly.buffer(0.4))
allwalk=unary_union([street_walk,existing_walk])
comps=get_parts(allwalk)
main=max(comps,key=lambda g:g.area)
street_walk2=street_walk.intersection(main.buffer(0.001))
if street_walk2.geom_type!='Polygon':
    parts=sorted(get_parts(street_walk2),key=lambda g:g.area,reverse=True)
    street_walk2=parts[0]
paving=[outline(street_walk2)]+[outline(Polygon(r)) for r in street_walk2.interiors if Polygon(r).area>.2]
print('pavimento',round(street_walk2.area),'m2, anillos',len(paving))

(HERE/'murallaTrazado.json').write_text(json.dumps(trazado,ensure_ascii=False,separators=(',',':')))
(HERE/'murallaCasas.json').write_text(json.dumps({'source':'Dirección General del Catastro · INSPIRE BU 11023 (edición 2026-08-21)','casas':new_houses},ensure_ascii=False,separators=(',',':')))
(HERE/'murallaRed.json').write_text(json.dumps({'source':'© OpenStreetMap contributors · ODbL 1.0','roads':roads,'paving':paving},ensure_ascii=False,separators=(',',':')))
print('escrito',HERE)
