"""Genera la fuente jugable de preguntas a partir del TrivialMedina original.

Conserva el número de fila de Excel como identificador. Las preguntas que
dependían de opciones se reescriben incrustando las opciones en el enunciado;
las respuestas compuestas se guardan como partes que deben aparecer todas,
en cualquier orden. El libro original no se modifica.
"""
import json
import re
import unicodedata
from pathlib import Path

import openpyxl

HERE = Path(__file__).resolve().parent
SOURCE = HERE.parent / "antiguo tridonia" / "TrivialMedina.xlsx"
OUTPUT = HERE / "preguntas.js"

# Lugares del juego para orientar la pista y situar a los personajes.
LUGARES = {
    "Ayuntamiento": (18, 46),
    "La Alameda": (-7, -23),
    "Plaza de Abastos": (-27, -62.5),
    "Portada de la Iglesia Mayor": (151.9, -161.7),
    "Plaza de la Iglesia Mayor": (160, -139),
    "Iglesia de Santiago": (-184.19, -254.81),
    "Plazuela de Santiago": (-209.83, -262.03),
    "Patio de Santiago": (-184.59, -261.85),
    "Campanario de Santiago": (-151.5, -254.6),
    "Iglesia de la Victoria": (-13.5, -182.5),
    "Monasterio de San Cristóbal y Santa Rita": (-15, -118),
    "Arco de Belén": (128.5, -79),
    "Vista de Belén · Iglesia Mayor": (128.5, -79),
    "Arco de la Pastora": (-57.5, -389),
    "Fuente Salada": (-89, -414),
    "El Show de Tapas": (-99, -427),
    "Caballerizas del Duque": (134.0, -47.6),
    "Calle Atahona": (45.5, -97),
    "Calle San Juan": (2, -60),
    "Calle Musulmanes": (109, 119),
    "Plaza del Punto": (-116.06, -483.82),
    "Gasolinera Moeve": (-124, -483),
    "Pabellón Barucio Caropo": (-238.5, -1001.5),
    "El castillo": (271, 78),
    "Molino del cerro del Castillo": (267.06, -76.11),
    "San Juan de Dios": (-288, -912),
    "Calle Cilla": (128, -82),
    "Calle Álamo": (-67, -331),
    "Calle Ortega": (-158, -261),
    "Calle Herrete": (-162, -257),
    "Calle Torreón": (-210, -260),
    "Calle Doctor Thebussem": (-8, -221),
    "Plaza de España": (-1, -33),
    "Plaza de la Libertad": (20, 80),
    "Calle Comedias": (141, -20),
    "Calle Romanos": (120, 110),
    "Calle Ducado de Medina-Sidonia": (238, -143),
    "Calle Misericordia": (196, -229),
    "Calle Cuna": (132, -182),
    "Paseo de la Feria": (-205, -1015),
    "Calle Fermín Salvochea": (30, -110),
    "Calle Altamirano": (55, -184),
}

FALLBACK = [
    "La Alameda", "Ayuntamiento", "Calle San Juan", "Plaza de Abastos",
    "Portada de la Iglesia Mayor", "Iglesia de Santiago", "Plazuela de Santiago",
    "Iglesia de la Victoria", "Arco de la Pastora", "Fuente Salada",
    "El castillo", "Calle Musulmanes", "Plaza del Punto", "Arco de Belén",
    "Caballerizas del Duque", "Calle Atahona",
    "Monasterio de San Cristóbal y Santa Rita", "Pabellón Barucio Caropo",
]

KEYWORDS = [
    (r"castillo|cerro|romano|romana|calzada|cloaca|cisterna|asido|castellum|"
     r"fortificaci|foro|arqueolog|moneda|delf|retrato|ficha de barro", "El castillo"),
    (r"santiago|nazareno|plazuela de santiago|torre.n", "Iglesia de Santiago"),
    (r"victoria|plaza de la cruz", "Iglesia de la Victoria"),
    (r"bel.n|cilla", "Arco de Belén"),
    (r"pastora", "Arco de la Pastora"),
    (r"salada", "Fuente Salada"),
    (r"caballeriza", "Caballerizas del Duque"),
    (r"mercado|abastos|lola|alfajor|esp.rrago|fruter", "Plaza de Abastos"),
    (r"atahona|paraguas|telef.nica", "Calle Atahona"),
    (r"monasterio|san crist.bal|santa rita|monjas|agustina", "Monasterio de San Cristóbal y Santa Rita"),
    (r"san juan de dios", "San Juan de Dios"),
    (r"san juan", "Calle San Juan"),
    (r"musulman|alcal.|tartesos|arrieros", "Calle Musulmanes"),
    (r"punto|moeve|gasoliner|rotonda|togado", "Plaza del Punto"),
    (r"pabell.n|feria", "Pabellón Barucio Caropo"),
    (r"ayuntamiento|consistorial|plaza de espa.a|archivo|privilegio|padr.n", "Ayuntamiento"),
    (r"iglesia mayor|santa mar.a|coronada|portada|roset.n|mayor la", "Portada de la Iglesia Mayor"),
    (r"alameda|plaza de la libertad", "La Alameda"),
    (r"torre.n|torre del", "Calle Torreón"),
    (r"duque|ducado|guzm.n", "Calle Ducado de Medina-Sidonia"),
    (r"comedias|teatro|mihura", "Calle Comedias"),
    (r"misericordia", "Calle Misericordia"),
    (r"cuna", "Calle Cuna"),
]

# Las 20 filas con imagen se llevan al lugar del modelo 3D que las explica.
IMAGE_PLACES = {
    189: "Ayuntamiento", 237: "Portada de la Iglesia Mayor",
    238: "Iglesia de Santiago", 239: "El castillo",
    240: "Iglesia de la Victoria", 303: "Portada de la Iglesia Mayor",
    304: "El castillo", 305: "Fuente Salada", 306: "San Juan de Dios",
    307: "Portada de la Iglesia Mayor", 308: "Iglesia de Santiago",
    309: "Portada de la Iglesia Mayor", 310: "Iglesia de Santiago",
    311: "Ayuntamiento", 330: "Fuente Salada", 382: "El castillo",
    383: "La Alameda", 384: "El castillo", 385: "La Alameda",
    386: "Arco de la Pastora",
}

# Reescrituras leves y respuestas aceptadas. Una lista interior significa
# que todas sus partes deben aparecer, en cualquier orden.
OVERRIDES = {
    4: {"pregunta": "Entre «Puebla de Mujeres», «El día que nací yo» y «Las cosas del querer», ¿cuál NO se rodó en Medina Sidonia?", "respuestas": ["Las cosas del querer"]},
    21: {"pregunta": "De Badalejos, Yeguada y San José de Malcocinado, ¿cuál NO es una pedanía de Medina Sidonia?", "respuestas": ["Yeguada"]},
    25: {"pregunta": "¿Qué pueblo saqueó Medina en la Edad Media (siglo IX): los ingleses, los franceses o los normandos?", "respuestas": ["Los normandos o vikingos", "Los normandos", "Los vikingos"]},
    53: {"pregunta": "Entre Puerto Real, Conil de la Frontera y Vejer de la Frontera, ¿con cuál NO limita Medina Sidonia?", "respuestas": ["Conil de la Frontera"]},
    55: {"pregunta": "Entre la Cañada Real de Algeciras, la Cañada de La Mesa y el Padrón de Maluza, ¿cuál es la vía pecuaria más importante de Medina Sidonia?", "respuestas": ["Cañada Real de Algeciras"]},
    58: {"pregunta": "¿Cuál de estos montes NO pertenece a Medina Sidonia: Berrueco, Atalaya o Montero?", "respuestas": ["Montero"]},
    98: {"pregunta": "¿Cuál de estos personajes asidonenses fue obispo católico: Itiza, Felix o Pimenio?", "respuestas": ["Pimenio"]},
    119: {"pregunta": "¿Cuál de estos barrios NO pertenece a Medina Sidonia: Santa Catalina, San Diego o Huerto de Carlos III?", "respuestas": ["San Diego"]},
    180: {"pregunta": "Entre San José del Valle, Alcalá de los Gazules y Los Barrios, ¿con cuál NO limita Medina Sidonia?", "respuestas": ["San José del Valle"]},
    186: {"pregunta": "¿Qué uso NO han tenido las Caballerizas del Duque: cuartel de la vigilancia de contrabando, matadero y carnicería o reñidero de gallos?", "respuestas": ["Reñidero de gallos"]},
    248: {"pregunta": "¿Cuál de estas fuentes NO está en Medina Sidonia: Comendador, Limones o Canaleja?", "respuestas": ["Limones"]},
    249: {"pregunta": "¿Cuál de estas órdenes NO tuvo convento en Medina Sidonia: Mínimos, Carmelitas descalzos o Jesuitas?", "respuestas": ["Jesuitas"]},
    251: {"pregunta": "Entre Vejer de la Frontera, Barbate y Tarifa, ¿con cuál NO limita Medina Sidonia?", "respuestas": ["Barbate"]},
    262: {"pregunta": "¿Qué uso NO han tenido las Caballerizas del Duque: Archivo Municipal, Casa de Comedias o Cuartel de la Guarnición Real?", "respuestas": ["Archivo Municipal"]},
    303: {"pregunta": "¿Qué iglesia es esta?", "respuestas": ["La Iglesia Mayor", "Iglesia Mayor", "Santa María la Coronada", "La Iglesia de Santa María la Coronada", "Iglesia de Santa María la Coronada"]},
    304: {"pregunta": "¿Qué era la torre cilíndrica de mampostería que se conserva en lo alto del cerro del Castillo: un molino de viento, una iglesia o una torre vigía?", "respuestas": ["Un molino", "Un molino de viento", "Molino", "Molino de viento"], "lugar": "Molino del cerro del Castillo"},
    305: {"pregunta": "¿Cómo se llama la fuente pública que nace al pie de la muralla de la Salada, junto al Arco de la Pastora: Fuente Salada, Fuente Chica o Fuente Grande?", "respuestas": ["Fuente Salada", "La Fuente Salada", "Fuente de la Salada"]},
    306: {"pregunta": "¿Cómo se llama el instituto que ocupa este antiguo convento-hospital, junto a la iglesia?", "respuestas": ["instituto San Juan", "Instituto San Juan", "Instituto San Juan de Dios", "IES San Juan de Dios", "Instituto de Educación Secundaria San Juan de Dios"], "lugar": "San Juan de Dios", "pista": "Rosa señala el instituto que ocupa el antiguo convento-hospital, junto a la iglesia. Descarta «instituto Sidón» y «El llano de la feria».", "pista2": "La respuesta empieza por «I» y tiene 3 palabras."},
    308: {"pregunta": "¿Qué monumento NO se ve en esta foto: el Arco de la Pastora, la Iglesia de Santiago o la Iglesia de la Victoria?", "respuestas": ["La Iglesia de Santiago", "Iglesia de Santiago"]},
    314: {"pregunta": "¿Cuál de estas ciudades está al norte de Medina Sidonia: Jerez de la Frontera, Tarifa o Vejer de la Frontera?", "respuestas": ["Jerez de la Frontera"]},
    329: {"pregunta": "¿Qué NO tiene Medina Sidonia: monumentos históricos, playas o biblioteca pública?", "respuestas": ["Playas"]},
    330: {"pregunta": "¿Qué nombre recibe la fuente pública que nace al pie de la muralla de la Salada, junto al Arco de la Pastora: Fuente Salada, Fuente Chica o Fuente Grande?", "respuestas": ["La Fuente Salada", "Fuente Salada", "Fuente de la Salada"]},
    352: {"pregunta": "¿Cuál de estas vírgenes es la Patrona de Medina Sidonia: la Virgen de la Paz, la de los Dolores o el Cristo de los Llanos?", "respuestas": ["Virgen de la Paz", "La Virgen de la Paz"]},
    22: {"respuestas": ["No, porque fue destruido", "No porque fue destruido", "No, fue destruido"]},
    61: {"respuestas": ["En ninguno, no existe", "En ninguno", "No existe"]},
    92: {"respuestas": [["orden de santiago", "santa maria"], ["santiago", "santa maria"]]},
    93: {"respuestas": [["san pedro", "san pablo", "santa maria"]]},
    100: {"respuestas": ["don José de Mena y Cela", "José de Mena y Cela"]},
    121: {"respuestas": [["1810", "1812"]]},
    162: {"respuestas": ["convento de Jesús, María y José", "Jesús, María y José"]},
    179: {"respuestas": ["convento de Jesús, María y José", "Jesús, María y José"]},
    183: {"pregunta": "Donde está hoy el edificio de la Cabeza del Toro (hotel Medina Sidonia), ¿qué había: escuelas y viviendas, una iglesia y hospital o un mercado de abastos?", "respuestas": ["Escuelas y viviendas"]},
    184: {"respuestas": ["convento de Jesús, María y José", "Jesús, María y José"]},
    193: {"respuestas": [["1871", "1876"]]},
    197: {"respuestas": ["Convento de Jesús, María y José", "Jesús, María y José"]},
    200: {"respuestas": ["Cal y cerro", "Cal y Cerro"]},
    225: {"pregunta": "En el solar del actual hotel Medina Sidonia (Cabeza del Toro), ¿qué había antes: una iglesia y hospital, la antigua plaza de abastos o la carnicería vieja?", "respuestas": ["La carnicería vieja", "Carnicería vieja"]},
    259: {"respuestas": ["el convento de Jesús, María y José", "Jesús, María y José"]},
    260: {"respuestas": [["1810", "1812"]]},
    99: {"pregunta": "El mercado semanal otorgado por Alfonso X en 1268 se celebraba: ¿todos los lunes, todos los jueves o todos los sábados?", "respuestas": ["Todos los jueves"]},
    272: {"pregunta": "El mercado semanal otorgado por Alfonso X en 1268 se celebraba: ¿en la Plaza de la Iglesia Mayor, junto a la Puerta del Sol o en la calle Paseo del Mercado?", "respuestas": ["En la Plaza de la Iglesia Mayor"]},
    311: {"respuestas": [["muy noble", "muy leal", "medina sidonia"]]},
    312: {"respuestas": [["roja", "azul"]]},
    358: {"respuestas": [["arco pastora", "arco belen", "puerta del sol"]]},
    364: {"respuestas": [["salon de actos", "exposiciones"]]},
    371: {"respuestas": [["plenos", "actos solemnes"]]},
    388: {"respuestas": [["avenida de andalucia", "calle tahivilla"]]},
    389: {"respuestas": [["aniceto alcala zamora", "calle correos", "calle muro"]]},
    138: {"respuestas": ["La madre del Duque Don Alonso Pérez de Guzmán", "La madre del duque Alonso Pérez de Guzmán", "La madre del duque"]},
    171: {"respuestas": ["Es una virgen realizada en alabastro", "Una virgen de alabastro", "Virgen de alabastro"]},
    221: {"respuestas": ["El vicario Francisco de Paula Siñigo", "Francisco de Paula Siñigo"]},
    216: {"respuestas": ["La vida en Medina Sidonia a finales del siglo XIX", "La vida en Medina a finales del siglo XIX"]},
    298: {"respuestas": ["Maripérez fue un bienhechor seglar del siglo XVII", "Un bienhechor seglar del siglo XVII", "Maripérez, bienhechor seglar"]},
    230: {"respuestas": ["Una mujer que se hizo monja en Medina", "Una mujer que se hizo monja"]},
    274: {"respuestas": ["Juan María Villavicencio de la Serna", "Juan María Villavicencio"]},
    158: {"respuestas": ["Las beatas que iban a los entierros", "Las beatas de los entierros"]},
    321: {
        "pregunta": "¿Por qué recibe La Alameda ese nombre: por los álamos que la rodean, por el alcalde Miguel Alameda o por Jesús Alameda?",
        "respuestas": [["álamos"]],
        "canonica": "Por los álamos",
        "lugar": "La Alameda",
        "pista": "Descarta que el nombre venga de un alcalde o de una persona llamada Alameda. Fíjate en los árboles que rodean la plaza.",
        "pista2": "La respuesta menciona el nombre de esos árboles.",
    },
}
RETIRED = {246}  # duplicado exacto de la fila 36


def clean(value):
    if value is None:
        return ""
    if isinstance(value, float) and value.is_integer():
        value = int(value)
    return re.sub(r"\s+", " ", str(value)).strip()


def fold(value):
    text = unicodedata.normalize("NFD", value)
    text = "".join(c for c in text if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", " ", text.lower()).strip()


def tidy(text):
    text = re.sub(r"\s+", " ", text).strip()
    reps = {r"\bCúal\b": "Cuál", r"\bCual\b": "Cuál", r"Vírgen": "Virgen",
            r"Jesuítas": "Jesuitas", r"^Donde\b": "Dónde", r"^En que\b": "En qué",
            r"^Que\b": "Qué", r"^Cuantas\b": "Cuántas", r"^Cuantos\b": "Cuántos"}
    for a, b in reps.items():
        text = re.sub(a, b, text)
    if text.endswith("?") and not text.startswith("¿"):
        text = "¿" + text
    if "?" not in text and re.match(r"^(qué|cuál|quién|cómo|dónde|cuándo|cuánto|cuántos|cuántas|en qu|nombre de|oficialmente|medina sidonia no|las tropas|don diego|el mercado)\b", text, re.I):
        text = "¿" + text[0].upper() + text[1:] + "?"
    return text


def split_parts(answer):
    # Listas separadas por comas o conjunciones; nunca parte cifras como 1.810.
    if "," in answer or re.search(r"\s+y\s+|\s+e\s+", answer, re.I):
        parts = [p.strip(" .;)(") for p in re.split(r"\s*,\s*|\s+y\s+|\s+e\s+", answer, flags=re.I) if p.strip(" .;)(")]
        if len(parts) >= 2:
            return parts
    return None


def place_for(row_id, question):
    if row_id in IMAGE_PLACES:
        return IMAGE_PLACES[row_id]
    folded = fold(question)
    for pattern, place in KEYWORDS:
        if re.search(pattern, folded):
            return place
    return FALLBACK[row_id % len(FALLBACK)]


def main():
    wb = openpyxl.load_workbook(SOURCE, data_only=True, read_only=True)
    ws = wb.active
    rows = list(ws.iter_rows(min_row=2, values_only=True))
    items = []
    for offset, raw in enumerate(rows):
        row_id = offset + 2
        if row_id in RETIRED:
            continue
        raw = tuple(raw) + (None,) * max(0, 8 - len(raw))
        question = clean(raw[0])
        options = [clean(raw[1]), clean(raw[2]), clean(raw[3])]
        idx = int(raw[4]) - 1
        answer = options[idx]
        difficulty = int(raw[5]) if raw[5] not in (None, "") else 4
        override = OVERRIDES.get(row_id, {})
        question = tidy(override.get("pregunta", question))
        if "respuestas" in override:
            answers = override["respuestas"]
        else:
            parts = split_parts(answer)
            answers = [parts] if parts else [answer]
        wrong = [options[i] for i in range(3) if i != idx]
        canonical = override.get("canonica", answer)
        place = override.get("lugar", place_for(row_id, question))
        coords = LUGARES[place]
        first = re.sub(r"[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]", "", canonical)[:1].upper() or "?"
        words = len(canonical.split())
        numeric = bool(re.fullmatch(r"\d+(?:[.,]\d+)?", canonical))
        if override.get("pista"):
            hint = override["pista"]
            hint2 = override.get("pista2", hint)
        elif raw[6]:
            hint = f"Ve a {place} y fíjate en lo que allí se conserva o se ve. Descarta «{wrong[0]}» y «{wrong[1]}»."
            hint2 = f"La respuesta empieza por «{first}» y tiene {words} palabra{'s' if words != 1 else ''}."
        elif numeric:
            hint = f"Descarta {wrong[0]} y {wrong[1]}. Es un número de {len(answer.replace('.', '').replace(',', ''))} cifras."
            hint2 = f"Empieza por {first} y tiene {len(canonical.replace('.', '').replace(',', ''))} cifras."
        else:
            hint = f"Descarta «{wrong[0]}» y «{wrong[1]}». La respuesta empieza por «{first}» y tiene {words} palabra{'s' if words != 1 else ''}."
            hint2 = f"La respuesta empieza por «{first[:2]}» y contiene {len(canonical.replace(' ', ''))} letras."
        items.append({
            "id": row_id,
            "pregunta": question,
            "respuestas": answers,
            "pista": hint,
            "pista2": hint2,
            "dificultad": difficulty,
            "lugar": place,
            "coords": coords,
            "imagen": clean(raw[6]) or None,
            "autorfoto": clean(raw[7]) or None,
            "respuesta_canonica": canonical,
        })
    items.sort(key=lambda q: (q["dificultad"], q["id"]))
    for order, item in enumerate(items, 1):
        item["orden"] = order
    js = ("// Generado por preparar_preguntas.py desde TrivialMedina.xlsx.\n"
          "// No editar a mano: cambia el libro o preparar_preguntas.py y vuelve a ejecutarlo.\n"
          "export const PREGUNTAS = " + json.dumps(items, ensure_ascii=False, indent=1) + "\n")
    OUTPUT.write_text(js, encoding="utf-8")
    print(f"{len(items)} preguntas jugables generadas en {OUTPUT.name}")
    print("por dificultad:", {d: sum(1 for q in items if q["dificultad"] == d) for d in (1, 2, 3, 4)})
    print("con imagen localizada:", sum(1 for q in items if q["imagen"]))


if __name__ == "__main__":
    main()
