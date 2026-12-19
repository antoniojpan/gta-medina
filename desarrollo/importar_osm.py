"""Extrae sólo geometría y etiquetas públicas del centro de Medina Sidonia."""
import json
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from math import cos, radians
from shapely import LineString, Polygon, box
from ruta_pabellon import corridor, ROUTE_WAY_IDS
from arco_pastora import arco_area, ARCO_WAY_IDS

def extract(source):
    osm = ET.parse(source)
    nodes = {a.get('id'): (float(a.get('lon')), float(a.get('lat')))
             for a in osm.findall('node')}
    def points(way):
        return [nodes[n.get('ref')] for n in way.findall('nd')]

    plaza = osm.find("way[@id='186301296']")
    lon, lat = Polygon(points(plaza)).centroid.coords[0]
    # Radios de curvatura del elipsoide WGS84 en la latitud de la Alameda.
    phi = radians(lat)
    q = 1 - .00669437999 * (1 - cos(phi)**2)
    east = radians(6378137 * cos(phi) / q**.5)
    south = radians(6378137 * (1-.00669437999) / q**1.5)
    base = box(-110, -270, 340, 340).union(box(-251, -315, -20, 32))
    access = corridor()
    arco = arco_area()
    ways = {}
    for way in osm.findall('way'):
        t = {a.get('k'): a.get('v') for a in way.findall('tag')}
        if not (set(t) & {'building','highway','historic'} or
                t.get('natural') == 'tree_row' or t.get('leisure') == 'park' or
                t.get('barrier') in ('city_wall','wall')):
            continue
        p = [[round((x-lon)*east,2), round((lat-y)*south,2)] for x,y in points(way)]
        if len(p)<2:
            continue
        line = LineString(p)
        if not (base.intersects(line) or (way.get('id') in ROUTE_WAY_IDS and access.intersects(line))
                or (way.get('id') in ARCO_WAY_IDS and arco.intersects(line))):
            continue
        ways[way.get('id')] = {**{k:t[k] for k in ('name','highway','area','width',
            'building','historic','barrier','tunnel','access','natural','leisure') if k in t}, 'p':p}
    assert {'186301300','1047701573','186300262','186301308','1320132830'} <= ways.keys()
    return dict(source='© OpenStreetMap contributors · https://www.openstreetmap.org/copyright',
                license='ODbL 1.0', origin=[lon,lat], ways=ways)

if __name__ == '__main__':
    data = extract(sys.argv[1])
    Path('centro.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('},"','},\n"')+'\n')
