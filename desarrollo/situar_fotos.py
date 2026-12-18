"""Proyecta los GPS EXIF de FOTOS al plano X,Z del juego, sin copiar las fotos."""
import json
from math import cos, isfinite, radians
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent


def degrees(values, ref, hemispheres, limit):
    if ref not in hemispheres or not values or len(values) != 3:
        raise ValueError
    d, m, s = map(float, values)
    if not all(map(isfinite, (d, m, s))) or d < 0 or not (0 <= m < 60 and 0 <= s < 60):
        raise ValueError
    result = d + m / 60 + s / 3600
    if result > limit:
        raise ValueError
    return result if ref == hemispheres[0] else -result


def position(gps, origin):
    lat = degrees(gps.get(2), gps.get(1), ('N', 'S'), 90)
    lon = degrees(gps.get(4), gps.get(3), ('E', 'W'), 180)
    # Mismos radios WGS84 y sentido de los ejes que en importar_osm.py.
    x0, y0 = origin
    c = cos(radians(y0))
    e2 = .00669437999
    q = 1 - e2 * (1 - c*c)
    return (radians(lon-x0) * 6378137 * c / q**.5,
            radians(y0-lat) * 6378137 * (1-e2) / q**1.5)


if __name__ == '__main__':
    origin = json.loads((ROOT / 'centro.json').read_text())['origin']
    west, north, east, south = json.loads((ROOT / 'barrio.json').read_text())['bounds']
    for path in sorted((ROOT.parent / 'FOTOS').iterdir()):
        if path.suffix.lower() not in {'.jpeg', '.jpg', '.png', '.webp', '.tiff', '.tif'}:
            continue
        try:
            with Image.open(path) as image:
                gps = image.getexif().get_ifd(34853)
            x, z = position(gps, origin)
            if west <= x <= east and north <= z <= south:
                print(path.name, f'X {x:.1f} · Z {z:.1f}')
            else:
                print(path.name, 'Fuera del mapa')
        except (TypeError, ValueError, ZeroDivisionError, OverflowError):
            print(path.name, 'Sin GPS EXIF válido')
        except OSError:
            print(path.name, 'No se pudo leer la imagen')
