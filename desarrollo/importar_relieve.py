"""Recorta el MDT02 del IGN y lo expresa en el mismo plano local que el Catastro."""
import base64
import hashlib
import json
from pathlib import Path
import sys

import numpy as np
import shapely
from PIL import Image
from scipy.ndimage import gaussian_filter, gaussian_filter1d, map_coordinates

from importar_catastro import local_plane, utm30

# Ejes del núcleo de 1408 m y del margen de paisaje. Comparten la primera fila de borde.
CENTER = (16, -380)
HALF = 702
STEP = 2
MARGIN = 32
OUTER_STEP = 8
SIGMA = 1.5  # metros


def fit_streets(heights, x, z, roads):
    # Un talud o muro vecino puede inclinar toda una calle estrecha. Conservamos
    # el perfil longitudinal y atenuamos la pendiente lateral solo en la vía.
    total = np.zeros_like(heights)
    weight = np.zeros_like(heights)
    for road in roads:
        line = shapely.LineString(road['p'])
        radius = road['width']/2
        a, b, c, d = line.bounds
        reach = radius + 3
        near = (x >= a-reach) & (x <= c+reach) & (z >= b-reach) & (z <= d+reach)
        points = shapely.points(x[near], z[near])
        dist = shapely.distance(line, points)
        along = shapely.line_locate_point(line, points)
        positions = np.linspace(0, line.length, int(np.ceil(line.length*2))+1)
        px, pz = shapely.get_coordinates(shapely.line_interpolate_point(line, positions)).T
        profile = map_coordinates(heights, [MARGIN+(pz-CENTER[1]+HALF)/STEP,
                                            MARGIN+(px-CENTER[0]+HALF)/STEP], order=1)
        sigma = 1.5 if road['kind'] == 'steps' else 3
        profile = gaussian_filter1d(profile, sigma/positions[1], mode='nearest')
        fade = np.clip((reach-dist)/3, 0, 1)
        w = fade**2 * (3-2*fade)
        total[near] += w*np.interp(along, positions, profile)
        weight[near] += w
    # Promedio en los cruces. La transición termina a 3 m del borde nominal.
    fitted = heights + (total-weight*heights)/np.maximum(1, weight)
    # Suaviza las uniones entre vías cercanas sin modificar el paisaje exterior.
    return fitted + np.minimum(1, weight)*(gaussian_filter(fitted, 1.2/STEP)-fitted)


def extract(source, origin, roads):
    e, n = utm30(*origin)
    local = local_plane(*origin)
    inverse = np.linalg.inv(np.array([local(e+1, n), local(e, n+1)]).T)
    outer = HALF + OUTER_STEP * np.arange(1, MARGIN+1)
    axis = np.r_[-outer[::-1], np.arange(-HALF, HALF+1, STEP), outer]
    x, z = np.meshgrid(axis + CENTER[0], axis + CENTER[1])
    de, dn = inverse @ np.array([x.ravel(), z.ravel()])
    with Image.open(source) as image:
        tags = image.tag_v2
        keys = tags[34735]
        geo = {keys[i]: keys[i+3] for i in range(4, len(keys), 4)}
        if geo.get(3072) != 25830 or geo.get(1025) != 2 or tags[33550][:2] != (2., 2.):
            raise ValueError('Se esperaba MDT02 en EPSG:25830 con muestras puntuales cada 2 m')
        # PixelIsPoint. El punto de anclaje es una muestra, sin desfase de medio píxel.
        i, j, _, east, north, _ = tags[33922]
        col = i + (e + de - east)/2
        row = j + (north - n - dn)/2
        pad = int(np.ceil(4*SIGMA/2)) + 1
        left, top = int(np.floor(col.min()))-pad, int(np.floor(row.min()))-pad
        right, bottom = int(np.ceil(col.max()))+pad+1, int(np.ceil(row.max()))+pad+1
        if left < 0 or top < 0 or right > image.width or bottom > image.height:
            raise ValueError('La hoja no cubre el escenario completo')
        dem = np.asarray(image.crop((left, top, right, bottom)), dtype=float)
        if not np.isfinite(dem).all() or np.any(dem == float(tags.get(42113, -32767))):
            raise ValueError('Faltan cotas en la zona de juego')
    smooth = gaussian_filter(dem, SIGMA/2)
    heights = map_coordinates(smooth, [row-top, col-left], order=1).reshape(x.shape)
    heights = fit_streets(heights, x, z, roads)
    ref = round(float(heights[(x == 0) & (z == 0)].item()), 2)
    cm = np.rint(100*heights) - round(100*ref)
    if cm.min() < -32768 or cm.max() > 32767:
        raise ValueError('Relieve fuera del intervalo de 16 bits')
    with source.open('rb') as f:
        digest = hashlib.file_digest(f, 'sha256').hexdigest()
    return dict(source=source.name, sha256=digest, origin=origin, altitude=ref,
                center=CENTER, half=HALF, step=STEP, margin=MARGIN, outerStep=OUTER_STEP,
                sigma=SIGMA, cm=base64.b64encode(cm.astype('<i2').tobytes()).decode('ascii'))


if __name__ == '__main__':
    origin = json.loads(Path('centro.json').read_text())['origin']
    roads = json.loads(Path('barrio.json').read_text())['roads']
    data = extract(Path(sys.argv[1]), origin, roads)
    Path('relieve.json').write_text(json.dumps(data, separators=(',', ':')) + '\n')
    print('Cota del origen de la Alameda en metros', data['altitude'])
