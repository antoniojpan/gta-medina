"""Arco de la Pastora (Puerta de la Salada) y su plaza.

Las vías de OpenStreetMap que forman el conjunto se incorporan de forma
acotada alrededor de la Plaza de la Pastora, enlazando con las escaleras que
suben desde Calle Salada. El resto de calles laterales queda fuera.
"""
from functools import lru_cache

from shapely import box

# Vías OSM del conjunto: plaza, escaleras, paso, arco y murallas inmediatas.
ARCO_WAY_IDS = {
    '1047683509',  # Plaza de la Pastora (calle)
    '1047683510',  # Plaza de la Pastora (área peatonal)
    '1049395483',  # escaleras desde Calle Salada
    '1049395484',  # Arco de la Pastora (way building=yes historic=city_gate)
    '1320132836',  # paso peatonal por el arco
    '1320132837',  # peldaños interiores del arco
    '1320132838',  # lienzo blanco almenado
    '188035973',   # Murallas de la Fuente Salada
}


@lru_cache(maxsize=1)
def arco_area():
    """Recorte acotado para el arco, la plaza y los muros inmediatos."""
    return box(-96, -420, -38, -376)
