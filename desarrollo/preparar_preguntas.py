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
# Segunda tanda de correcciones (revisión completa de preguntas, 0.58.0):
# bloqueantes, preguntas de dificultad 1 y variedad de respuestas y pistas.
OVERRIDES.update({
    48: {
        "pregunta": "¿En qué año fue elegida la Virgen de la Paz patrona de la ciudad?",
        "respuestas": ["800", "año 800", "el año 800"],
        "canonica": "800",
        "pista": "Descarta los años 648 y 874. La respuesta es un año de tres cifras que empieza por 8.",
        "pista2": "La respuesta es 800.",
    },
    56: {
        "pregunta": "Pérez Vedelin fue arcipreste de las iglesias de Medina Sidonia en...",
        "respuestas": ["siglo XX", "XX", "En el siglo XX"],
        "canonica": "siglo XX",
        "pista": "Descarta los siglos XVIII y XIX. La respuesta es el siglo XX.",
        "pista2": "La respuesta es «siglo XX» (también vale «XX» o «En el siglo XX»).",
    },
    73: {
        "pregunta": "¿Qué ponía en la inscripción de la ermita de Medina Sidonia: «Lepero re vonit sed sacru», «Veni, vidi, vici» o «Si vis pacem bellum»?",
        "respuestas": [["lepero"]],
        "canonica": "Lepero re vonit sed sacru",
        "pista": "No es ninguna de las dos frases latinas famosas. La opción correcta empieza por «Lepero».",
        "pista2": "La respuesta contiene la palabra «Lepero».",
    },
    92: {
        "respuestas": [["santiago", "santa maria"], ["santiago", "sta m"]],
        "canonica": "Orden de Santiago y Santa María",
        "pista": "Descarta «Orden de San Juan y Sta Mª» y «Orden Ducal y de Santiago». La respuesta nombra Santiago y Santa María.",
        "pista2": "La respuesta es «Orden de Santiago y Santa María»; también se acepta «Sta Mª».",
    },
    93: {
        "respuestas": [["san pedro", "san pablo", "santa maria"], ["san pedro", "san pablo", "sta m"]],
        "canonica": "San Pedro, San Pablo y Santa María",
        "pista": "Descarta «San Pedro y San Juan» y «San Pedro, San Juan y Sta Mª». Son San Pedro, San Pablo y Santa María.",
        "pista2": "La respuesta incluye San Pedro, San Pablo y Santa María (o Sta Mª).",
    },
    101: {
        "respuestas": ["1810", "año 1810"],
        "canonica": "1810",
        "pista": "Descarta 1800 y 1821. La respuesta es el año 1810.",
        "pista2": "La respuesta es 1810.",
    },
    106: {
        "pregunta": "¿Qué es el torreón de Doña Blanca: una torre albarrana, un convento o una escuela?",
        "respuestas": ["Una torre albarrana", "Torre albarrana", "Albarrana", "Es una torre albarrana"],
        "canonica": "Una torre albarrana",
        "pista": "Descarta «Es un convento» y «Es una escuela». Es una torre defensiva de la muralla.",
        "pista2": "La palabra correcta es «albarrana».",
    },
    136: {
        "respuestas": ["5 de agosto de 2013", "5 de agosto", "agosto de 2013", "2013"],
        "canonica": "5 de agosto de 2013",
        "pista": "Descarta diciembre de 2013 y marzo de 2013. Fue en agosto de 2013.",
        "pista2": "La respuesta es 5 de agosto de 2013.",
    },
    146: {
        "respuestas": ["1864", "año 1864"],
        "canonica": "1864",
        "pista": "Descarta 1843 y 1856. Fue en 1864.",
        "pista2": "La respuesta es 1864.",
    },
    148: {
        "respuestas": ["23 de julio de 1909", "julio de 1909", "23 de julio", "1909"],
        "canonica": "23 de julio de 1909",
        "pista": "Descarta 1917 y 1912. Murió en julio de 1909.",
        "pista2": "La respuesta es 23 de julio de 1909.",
    },
    183: {
        "pregunta": "¿Qué había en el solar del actual hotel Medina Sidonia (Cabeza del Toro): escuelas y viviendas, una iglesia y hospital o un mercado de abastos?",
        "respuestas": ["Escuelas y viviendas", "Había escuelas y viviendas", "Unas escuelas y viviendas"],
        "canonica": "Escuelas y viviendas",
        "pista": "Descarta la iglesia y hospital y el mercado de abastos. Eran escuelas y viviendas.",
        "pista2": "La respuesta es «Escuelas y viviendas».",
    },
    214: {
        "pregunta": "¿Qué ocupaba el lugar donde actualmente se encuentra el colegio «Nuestra Señora de la Paz» en el siglo XIV: una ermita, un hospital o ambas cosas?",
        "respuestas": ["Ambas son correctas", "Ambas", "Las dos", "Ambas cosas"],
        "canonica": "Ambas son correctas",
        "pista": "No es solo una ermita ni solo un hospital: las dos opciones son correctas.",
        "pista2": "La respuesta es «Ambas son correctas».",
    },
    225: {
        "pregunta": "¿Qué había en el solar del actual hotel Medina Sidonia (Cabeza del Toro): una iglesia y hospital, la antigua plaza de abastos o la carnicería vieja?",
        "respuestas": ["La carnicería vieja", "Carnicería vieja", "Estaba la carnicería vieja"],
        "canonica": "La carnicería vieja",
        "pista": "Descarta la iglesia y hospital y la antigua plaza de abastos. Era la carnicería vieja.",
        "pista2": "La respuesta es la carnicería vieja.",
    },
    272: {
        "pregunta": "El mercado semanal otorgado por Alfonso X en 1268 se celebraba: ¿en la Plaza de la Iglesia Mayor, junto a la Puerta del Sol o en la calle Paseo del Mercado?",
        "respuestas": ["Plaza de la Iglesia Mayor", "La Plaza de la Iglesia Mayor", "En la Plaza de la Iglesia Mayor"],
        "canonica": "Plaza de la Iglesia Mayor",
        "pista": "Descarta la Puerta del Sol y la calle Paseo del Mercado. Se celebraba en la Plaza de la Iglesia Mayor.",
        "pista2": "La respuesta menciona la Plaza de la Iglesia Mayor.",
    },
    326: {
        "lugar": "Calle San Juan",
        "pregunta": "¿Dónde se quema la Bruja Piti: en la alameda, en la Plaza de España o en ambas?",
        "respuestas": ["Ambas son correctas", "En ambas", "Ambas", "Las dos"],
        "canonica": "Ambas son correctas",
        "pista": "No es solo en la alameda ni solo en la Plaza de España: las dos opciones son correctas.",
        "pista2": "La respuesta es «Ambas son correctas».",
    },
    381: {
        "pregunta": "¿Qué día se celebra la patrona de Medina Sidonia?",
        "respuestas": ["24 de enero", "24 enero", "24 de enero de 2019", "El 24 de enero"],
        "canonica": "24 de enero",
        "pista": "Descarta el 24 de febrero y el 15 de agosto. Es el 24 de enero.",
        "pista2": "La respuesta es 24 de enero.",
    },
    # Preguntas de dificultad 1: opciones incrustadas y respuestas cortas.
    299: {
        "lugar": "Calle Musulmanes",
        "pregunta": "¿Cómo se llama la ermita situada a las afueras de Medina Sidonia: Ermita de los Santos Mártires, Ermita de San Cristóbal o Ermita Santa Ana?",
        "respuestas": [["santos martires"]],
        "canonica": "Ermita de los Santos Mártires",
        "pista": "Descarta la de San Cristóbal y la de Santa Ana. La respuesta es la Ermita de los Santos Mártires.",
        "pista2": "La respuesta incluye «Santos Mártires».",
    },
    303: {
        "pregunta": "¿Qué iglesia es la de la Plaza de la Iglesia Mayor: la Iglesia Mayor, la Iglesia San Juan de Dios o la Iglesia Victoria?",
        "respuestas": [["iglesia mayor"], ["santa maria la coronada"]],
        "canonica": "La Iglesia Mayor",
        "pista": "Descarta la Iglesia San Juan de Dios y la Iglesia Victoria. Es la Iglesia Mayor.",
        "pista2": "La respuesta es «La Iglesia Mayor» (también vale «Santa María la Coronada»).",
    },
    307: {
        "pregunta": "¿En qué iglesia encontramos la estatua de la portada principal: en la iglesia Victoria, en la Iglesia Mayor o en la iglesia Drake?",
        "respuestas": [["iglesia mayor"]],
        "canonica": "En la Iglesia Mayor",
        "pista": "Descarta la iglesia Victoria y la iglesia Drake. La estatua está en la Iglesia Mayor.",
        "pista2": "La respuesta es «Iglesia Mayor» (también vale «En la Iglesia Mayor»).",
    },
    310: {
        "pregunta": "¿En qué iglesia se encuentra la imagen del Nazareno: en la Iglesia de Santiago, en la Iglesia Mayor o en la Iglesia de la Victoria?",
        "respuestas": [["iglesia de santiago"], ["iglesia santiago"], ["santiago"]],
        "canonica": "Iglesia de Santiago",
        "pista": "Descarta la Iglesia Mayor y la Iglesia de la Victoria. Está en la Iglesia de Santiago.",
        "pista2": "La respuesta es «Iglesia de Santiago».",
    },
    311: {
        "respuestas": [["muy noble", "muy leal"], ["muy noble", "muy leal", "medina sidonia"]],
        "pista": "Lee la inscripción de la fachada del Ayuntamiento. Descarta las variantes «Muy Nuestra y Muy Libre» y «Más Nueva y Más Limpia».",
        "pista2": "La inscripción empieza por «La Muy Noble y Muy Leal…» y termina en «…Ciudad de Medina Sidonia».",
    },
    318: {
        "lugar": "San Juan de Dios",
        "pregunta": "¿Junto a qué iglesia se encuentra el instituto I.E.S San Juan de Dios: San Juan de Dios, Santiago o la Iglesia Mayor?",
        "respuestas": [["san juan de dios"]],
        "canonica": "San Juan de Dios",
        "pista": "Descarta Santiago y la Iglesia Mayor. La respuesta es San Juan de Dios.",
        "pista2": "La respuesta es «San Juan de Dios».",
    },
    320: {
        "lugar": "Ayuntamiento",
        "pregunta": "¿Dónde se encuentra el ayuntamiento de Medina Sidonia: en la calle San Juan, en la Plaza de España o en ninguna de las dos?",
        "respuestas": [["plaza", "españa"]],
        "canonica": "Plaza de España",
        "pista": "Está en la plaza principal, junto al Ayuntamiento. Descarta la calle San Juan y las respuestas que dicen que ninguna es correcta.",
        "pista2": "La respuesta es «Plaza de España» (también vale «En la Plaza de España»).",
    },
    325: {
        "lugar": "Ayuntamiento",
        "pregunta": "¿Qué dulce típico es el más conocido de Medina Sidonia: Tortas Pardas, Alfajores o Amarguillos?",
        "respuestas": [["alfajores"]],
        "canonica": "Alfajores",
        "pista": "Descarta las Tortas Pardas y los Amarguillos. La respuesta son los Alfajores.",
        "pista2": "La respuesta es «Alfajores».",
    },
    327: {
        "lugar": "Plaza de Abastos",
        "pregunta": "¿Dónde se encuentra la Biblioteca Pública Municipal: en el Parque El Caminillo, en La Alameda o en la calle San Juan?",
        "respuestas": [["caminillo"]],
        "canonica": "En el Parque El Caminillo",
        "pista": "Descarta La Alameda y la calle San Juan. Está en el Parque El Caminillo.",
        "pista2": "La respuesta incluye «El Caminillo».",
    },
    333: {
        "pregunta": "¿Qué colegio tiene el sobrenombre de «Las Monjas»: Colegio Nuestra Señora del Rosario, Colegio Nuestra Señora del Pilar o Colegio Nuestra Señora de la Paz?",
        "respuestas": [["nuestra senora de la paz"]],
        "canonica": "Colegio Nuestra Señora de la Paz",
        "pista": "Descarta el del Rosario y el del Pilar. Es el Colegio Nuestra Señora de la Paz.",
        "pista2": "La respuesta incluye «Nuestra Señora de la Paz».",
    },
    335: {
        "lugar": "Plaza de Abastos",
        "pregunta": "¿De qué cultura es típico el alfajor: romana, árabe o cristiana?",
        "respuestas": [["arabe"]],
        "canonica": "árabe",
        "pista": "Ni romano ni cristiano: el alfajor llegó con la cultura árabe.",
        "pista2": "La respuesta es «árabe».",
    },
    337: {
        "pregunta": "El número de muertes por la peste fue escaso en Medina Sidonia. ¿A quién dieron las gracias los asidonenses: al Duque de Medina Sidonia, a los centros de salud o a la Virgen de la Paz?",
        "respuestas": [["virgen de la paz"]],
        "canonica": "A la Virgen de la Paz",
        "pista": "Descarta al Duque y a los centros de salud. Dieron las gracias a la Virgen de la Paz.",
        "pista2": "La respuesta incluye «Virgen de la Paz».",
    },
    340: {
        "pregunta": "¿Qué reina consorte de Castilla estuvo encerrada en una torre de Medina por orden de su esposo el rey Pedro I: Doña Urraca, Doña Blanca de Borbón o Juana la Loca?",
        "respuestas": [["blanca de borbon"]],
        "canonica": "Doña Blanca de Borbón",
        "pista": "Descarta Doña Urraca y Juana la Loca. Es Doña Blanca de Borbón.",
        "pista2": "La respuesta incluye «Blanca de Borbón».",
    },
    341: {
        "pregunta": "¿Cuál de los arcos de la muralla es el más antiguo: la Puerta del Sol, el Arco de Belén o el Arco de la Pastora?",
        "respuestas": [["arco de la pastora"]],
        "canonica": "Arco de la Pastora",
        "lugar": "Arco de la Pastora",
        "pista": "Descarta la Puerta del Sol y el Arco de Belén. El más antiguo es el Arco de la Pastora.",
        "pista2": "La respuesta es «Arco de la Pastora».",
    },
    344: {
        "lugar": "Calle San Juan",
        "pregunta": "¿Qué barrio de Medina fue desalojado por movimientos de tierra: Barrio de Santiago, Barrio de San Juan de Dios o Barrio de Santa Catalina?",
        "respuestas": [["santa catalina"]],
        "canonica": "Barrio de Santa Catalina",
        "pista": "Descarta Santiago y San Juan de Dios. Fue el Barrio de Santa Catalina.",
        "pista2": "La respuesta incluye «Santa Catalina».",
    },
    345: {
        "pregunta": "¿Cuál es el término municipal más grande de la provincia de Cádiz: Jerez de la Frontera, Arcos de la Frontera o Medina Sidonia?",
        "respuestas": [["jerez"]],
        "canonica": "Jerez de la Frontera",
        "pista": "Descarta Arcos de la Frontera y Medina Sidonia. Es Jerez de la Frontera.",
        "pista2": "La respuesta empieza por «Jerez».",
    },
    346: {
        "lugar": "Portada de la Iglesia Mayor",
        "pregunta": "¿Con qué sobrenombre es conocida la ciudad de Medina Sidonia: Cuna del Retinto, Balcón de la Bahía o Casa del Retinto?",
        "respuestas": [["balcon de la bahia"]],
        "canonica": "Balcón de la Bahía",
        "pista": "Descarta la Cuna del Retinto y la Casa del Retinto. Es el Balcón de la Bahía.",
        "pista2": "La respuesta es «Balcón de la Bahía».",
    },
    350: {
        "pregunta": "¿Cómo se llama el cerro situado detrás del Ambulatorio: Cerro el Castillo, Cerro de las Madres o Cerro del Toro?",
        "respuestas": [["cerro de las madres"]],
        "canonica": "Cerro de las Madres",
        "pista": "Descarta el Cerro el Castillo y el Cerro del Toro. Es el Cerro de las Madres.",
        "pista2": "La respuesta es «Cerro de las Madres».",
    },
    351: {
        "pregunta": "¿Por qué es conocida Medina Sidonia: por su gastronomía, por sus ciudadanos o por la limpieza de sus calles?",
        "respuestas": [["gastronomia"]],
        "canonica": "Su gastronomía",
        "pista": "Descarta sus ciudadanos y la limpieza de las calles. La respuesta es «su gastronomía».",
        "pista2": "La respuesta es «Su gastronomía».",
    },
    352: {
        "respuestas": ["Virgen de la Paz", "La Virgen de la Paz"],
        "canonica": "Virgen de la Paz",
    },
    359: {
        "pregunta": "¿Dónde se refleja el máximo exponente de la arquitectura religiosa de Medina Sidonia: en el Ayuntamiento, en las Caballerizas del Duque o en la Iglesia de Santa María la Coronada?",
        "respuestas": [["santa maria la coronada"], ["iglesia mayor"]],
        "canonica": "Iglesia de Santa María la Coronada",
        "lugar": "Portada de la Iglesia Mayor",
        "pista": "Descarta el Ayuntamiento y las Caballerizas. Es la Iglesia de Santa María la Coronada, la Iglesia Mayor.",
        "pista2": "La respuesta incluye «Santa María la Coronada» (también vale «Iglesia Mayor»).",
    },
    360: {
        "lugar": "La Alameda",
        "pregunta": "¿Hacia qué imagen había gran devoción en Medina Sidonia: la Virgen de la Salud, la Virgen de la Paz o el Nazareno?",
        "respuestas": [["virgen de la salud"], ["nuestra senora de la salud"]],
        "canonica": "Virgen de la Salud",
        "pista": "Descarta la Virgen de la Paz y el Nazareno. La respuesta es la Virgen de la Salud.",
        "pista2": "La respuesta incluye «Virgen de la Salud».",
    },
    366: {
        "pregunta": "¿Por qué la Puerta del Sol recibe ese nombre: porque da el sol de lleno, porque está orientada hacia el este o porque hay un sol dibujado en la cornisa?",
        "respuestas": [["orientada hacia el este"], ["hacia el este"]],
        "canonica": "Está orientada hacia el este",
        "pista": "Descarta que dé el sol de lleno y que haya un sol dibujado. Está orientada hacia el este.",
        "pista2": "La respuesta incluye «hacia el este».",
    },
    368: {
        "pregunta": "¿Qué salió a la luz tras las obras en el Arco de la Pastora en 1990: un acueducto del siglo XVII, piedras preciosas del siglo XVII o el alcantarillado del siglo XVII?",
        "respuestas": [["alcantarillado"]],
        "canonica": "Alcantarillado del siglo XVII",
        "pista": "Descarta el acueducto y las piedras preciosas. Salió a la luz el alcantarillado del siglo XVII.",
        "pista2": "La respuesta incluye «alcantarillado».",
    },
    370: {
        "pregunta": "¿Dónde se situaba el antiguo Arco de Belén: en la casa contigua al arco actual, cerca de la iglesia o en San Juan de Dios?",
        "respuestas": [["casa contigua"]],
        "canonica": "En la casa contigua al actual arco",
        "pista": "Descarta cerca de la iglesia y San Juan de Dios. Estaba en la casa contigua al actual arco.",
        "pista2": "La respuesta incluye «casa contigua».",
    },
    371: {
        "pregunta": "¿Qué función empezó a tener el ayuntamiento de Medina Sidonia en el siglo XVIII: salón de juegos, plenos y actos solemnes o taberna?",
        "respuestas": [["plenos", "actos solemnes"]],
        "canonica": "Plenos y actos solemnes",
        "pista": "Descarta el salón de juegos y la taberna. La respuesta es «plenos y actos solemnes».",
        "pista2": "La respuesta incluye «plenos» y «actos solemnes».",
    },
    382: {
        "pregunta": "¿En qué lugar de Medina estamos: en La Alameda, en el patio de San Juan o en las cloacas de Medina?",
        "respuestas": [["cloacas"]],
        "canonica": "En las cloacas de Medina",
        "pista": "Descarta La Alameda y el patio de San Juan. Estamos en las cloacas de Medina.",
        "pista2": "La respuesta incluye «cloacas».",
    },
    390: {
        "pregunta": "¿Cómo se llama la plaza situada detrás del Ayuntamiento: Plaza de la Libertad, Plaza de España o Plaza del Cristo?",
        "respuestas": [["plaza de la libertad"], ["plaza libertad"]],
        "canonica": "Plaza de la Libertad",
        "pista": "Descarta la Plaza de España y la Plaza del Cristo. Es la Plaza de la Libertad.",
        "pista2": "La respuesta es «Plaza de la Libertad».",
    },
})

OVERRIDES.update({
    373: {
        "lugar": "Arco de Belén",
        "pregunta": "¿Cuál es el clima característico de Medina Sidonia: mediterráneo, atlántico o meridional?",
        "respuestas": [["mediterraneo"]],
        "canonica": "mediterráneo",
        "pista": "Descarta el atlántico y el meridional. La respuesta es «mediterráneo».",
        "pista2": "La respuesta es «mediterráneo».",
    },
    384: {
        "lugar": "El castillo",
        "pregunta": "¿Desde qué lugar se pueden ver las vistas del castillo y del cerro: desde la fortaleza perdida, desde las cloacas o desde el castillo?",
        "respuestas": [["castillo"]],
        "canonica": "Desde el castillo",
        "pista": "Descarta la fortaleza perdida y las cloacas. Las vistas son desde el castillo.",
        "pista2": "La respuesta incluye «castillo».",
    },
    386: {
        "lugar": "Arco de la Pastora",
        "pregunta": "¿De qué época es el Arco de la Pastora: romana, árabe o maya?",
        "respuestas": [["arabe"]],
        "canonica": "Árabe",
        "pista": "Descarta la época romana y la maya. El arco es de época árabe.",
        "pista2": "La respuesta es «Árabe».",
    },
    391: {
        "lugar": "Arco de Belén",
        "pregunta": "¿En qué calle termina la Calle Espíritu Santo, que empieza en la Calle Álamo: La Calle Caldereros, La Calzada o la Calle Torreón?",
        "respuestas": [["torreon"]],
        "canonica": "La Calle Torreón",
        "pista": "Descarta La Calle Caldereros y La Calzada. Termina en la Calle Torreón.",
        "pista2": "La respuesta incluye «Torreón».",
    },
    392: {
        "lugar": "Caballerizas del Duque",
        "pregunta": "¿Con qué calle une la Calle Cigarra a la Calle Rubiales: con la Calle Vejer, con la Calle Alcalá o con la Calle Benalup?",
        "respuestas": [["vejer"]],
        "canonica": "La Calle Vejer",
        "pista": "Descarta la Calle Alcalá y la Calle Benalup. Une con la Calle Vejer.",
        "pista2": "La respuesta incluye «Vejer».",
    },
})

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


LEADING = re.compile(r"^(?:(?:en|por|a|de)\s+(?:la|el|los|las)\s+|(?:en|por|a|de|del|al)\s+|(?:la|el|los|las|un|una|unos|unas)\s+)+", re.I)


def strip_leading(text):
    out = LEADING.sub("", text).strip()
    return out or text.strip()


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
        hint_core = strip_leading(canonical) or canonical
        place = override.get("lugar", place_for(row_id, question))
        coords = LUGARES[place]
        first = re.sub(r"[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]", "", hint_core)[:1].upper() or "?"
        words = len(hint_core.split())
        numeric = bool(re.fullmatch(r"\d+(?:[.,]\d+)?", hint_core))
        if override.get("pista"):
            hint = override["pista"]
            hint2 = override.get("pista2", hint)
        elif raw[6]:
            hint = f"Ve a {place} y fíjate en lo que allí se conserva o se ve. Descarta «{wrong[0]}» y «{wrong[1]}»."
            hint2 = f"La respuesta empieza por «{first}» y tiene {words} palabra{'s' if words != 1 else ''}."
        elif numeric:
            digits = re.sub(r"\D", "", hint_core)
            hint = f"Descarta {wrong[0]} y {wrong[1]}. Es un número de {len(digits)} cifras."
            hint2 = f"Empieza por {first} y tiene {len(digits)} cifras."
        else:
            hint = f"Descarta «{wrong[0]}» y «{wrong[1]}». La respuesta empieza por «{first}» y tiene {words} palabra{'s' if words != 1 else ''}."
            hint2 = f"La respuesta empieza por «{first[:2]}» y contiene {len(re.sub(r'[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]', '', hint_core))} letras."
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
