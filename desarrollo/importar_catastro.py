"""Recorta las partes de edificio INSPIRE de Medina y las sitúa en el plano del juego."""
import json
import math
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from zipfile import ZipFile
from collections import defaultdict
from shapely import Polygon, box, union_all, make_valid, get_parts
from ruta_pabellon import corridor
from arco_pastora import arco_area

# ETRS89 / UTM 30N (EPSG:25830), elipsoide GRS80. Serie de Mercator transversa
# en la zona de Medina. El eje vertical del plano del juego crece hacia el sur.
A=6378137.
E2=0.00669438002290

def utm30(lon,lat):
    phi=math.radians(lat)
    t=math.tan(phi)**2
    c=E2/(1-E2)*math.cos(phi)**2
    n=A/math.sqrt(1-E2*math.sin(phi)**2)
    a=math.cos(phi)*math.radians(lon+3)
    m=A*((1-E2/4-3*E2**2/64-5*E2**3/256)*phi
         -(3*E2/8+3*E2**2/32+45*E2**3/1024)*math.sin(2*phi)
         +(15*E2**2/256+45*E2**3/1024)*math.sin(4*phi)
         -35*E2**3/3072*math.sin(6*phi))
    east=500000+.9996*n*(a+(1-t+c)*a**3/6+(5-18*t+t*t+72*c-58*E2/(1-E2))*a**5/120)
    north=.9996*(m+n*math.tan(phi)*(a*a/2+(5-t+9*c+4*c*c)*a**4/24+
                     (61-58*t+t*t+600*c-330*E2/(1-E2))*a**6/720))
    return east,north

def local_plane(lon,lat):
    # Invert the local Jacobian to account for UTM convergence and scale.
    x,y=utm30(lon,lat)
    p=math.radians(lat)
    q=1-E2*math.sin(p)**2
    east=math.degrees(math.sqrt(q)/(A*math.cos(p)))
    south=math.degrees(q**1.5/(A*(1-E2)))
    a,b=utm30(lon+east,lat)
    c,d=utm30(lon,lat-south)
    a,b,c,d=a-x,b-y,c-x,d-y
    det=a*d-b*c
    def convert(u,v):
        return ((d*(u-x)-c*(v-y))/det,(a*(v-y)-b*(u-x))/det)
    return convert

def extract(source,origin):
    to_local=local_plane(*origin)
    # El área antigua conserva sus identificadores locales; el resto se añade
    # después para no romper las referencias de los modelos existentes.
    old_area=box(-107,-273,348,147)
    previous=box(-107,-273,348,340)
    existing=previous.union(box(-254,-314,-16,34))
    current=existing.union(corridor())
    area=current.union(arco_area())
    raw=[]
    with ZipFile(source) as z, z.open('A.ES.SDGC.BU.11023.buildingpart.gml') as f:
        for _,e in ET.iterparse(f):
            if not e.tag.endswith('}BuildingPart'):
                continue
            floors=int(e.findtext('{*}numberOfFloorsAboveGround'))
            if floors>0:
                key=e.findtext('.//{*}localId').split('_part')[0]
                for surface in e.findall('.//{*}Surface'):
                    if not surface.get('srsName','').endswith('::25830'):
                        raise ValueError('Se esperaba EPSG:25830')
                    for patch in surface.findall('.//{*}PolygonPatch'):
                        rings=[]
                        for line in patch.findall('.//{*}posList'):
                            vals=iter(map(float,line.text.split()))
                            rings.append([to_local(u,v) for u,v in zip(vals,vals)])
                        poly=Polygon(rings[0],rings[1:])
                        if area.intersects(poly):
                            raw.append((key,floors,make_valid(poly)))
            e.clear()
    def grouped(within):
        groups=defaultdict(list)
        for key,n,poly in raw:
            if within.intersects(poly):groups[key,n].append(poly.intersection(within))
        return groups
    groups=grouped(area)
    if not groups:
        raise ValueError('Sin cobertura en el centro de Medina')
    # Las parcelas ya importadas conservan exactamente su geometría anterior;
    # solo las claves nuevas del arco se recortan con el área ampliada.
    existing_groups=grouped(existing)
    current_groups=grouped(current)
    for item,polys in current_groups.items():
        if item not in existing_groups:groups[item]=polys
    for item,polys in existing_groups.items():groups[item]=polys
    def ring(r):
        return [[round(x,2),round(z,2)] for x,z in list(r.coords)[:-1]]
    old_groups=grouped(old_area)
    def pieces(polys):
        return [p for p in get_parts(union_all(polys)) if p.area>=.5 and p.geom_type=='Polygon']
    old_ids={}
    for (key,n),polys in sorted(old_groups.items()):
        if pieces(polys):old_ids.setdefault(key,len(old_ids))
    ids=dict(old_ids)
    # Conservar también los IDs 382 en adelante de la ampliación sur.
    for (key,n),polys in sorted(grouped(previous).items()):
        if pieces(polys):ids.setdefault(key,len(ids))
    for (key,n),polys in sorted(existing_groups.items()):
        if pieces(polys):ids.setdefault(key,len(ids))
    # Conservar los IDs ya asignados a la ruta del pabellón antes de añadir
    # los edificios nuevos del entorno del arco.
    for (key,n),polys in sorted(current_groups.items()):
        if pieces(polys):ids.setdefault(key,len(ids))
    parts=[]
    for (key,n),polys in sorted(groups.items()):
        for p in pieces(polys):
            if key not in ids:ids[key]=len(ids)
            parts.append([ids[key],n,ring(p.exterior),[ring(r) for r in p.interiors]])
    return dict(source='Dirección General del Catastro · INSPIRE BU 11023',origin=origin,parts=parts)

if __name__=='__main__':
    origin=json.loads(Path('centro.json').read_text())['origin']
    result=extract(sys.argv[1],origin)
    Path('edificios.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':')))
    print(len(result['parts']),'partes de',len(set(p[0] for p in result['parts'])),'edificios')
