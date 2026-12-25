"""Genera la fuente jugable de preguntas a partir del TrivialMedina original.

Conserva el número de fila de Excel como identificador. Desde la versión
0.61.0 las preguntas que dependían de opciones se responden sin mostrar
alternativas (SIN_OPCIONES); las opciones incorrectas originales se conservan
como descartes para que el validador no las acepte. Las respuestas compuestas
se guardan como partes que deben aparecer todas, en cualquier orden. El libro
original no se modifica.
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

OVERRIDES.update({
    9: {'lugar': 'San Juan de Dios', 'pregunta': '¿Dónde establecieron posteriormente la casa-hospital (antiguo San Juan de Dios)? Opciones: «actual mercadona», «actual Iglesia de la Victoria» o «actual cementerio».', 'respuestas': ['actual Iglesia de la Victoria'], 'canonica': 'actual Iglesia de la Victoria'},
    13: {'lugar': 'Arco de Belén', 'pregunta': 'La calle Cilla, antes de la Cilla, debe su nombre: ¿A Sor María de la Cilla, A un almacén de granos o A una piedra o roca grande?', 'respuestas': ['A un almacén de granos'], 'canonica': 'A un almacén de granos'},
    22: {'lugar': 'Portada de la Iglesia Mayor', 'pregunta': '¿Hay en Medina algún palacio ducal? Opciones: «Sí, pero se transformó en ayuntamiento», «No, porque fue destruido» o «No, sólo unas caballerizas».', 'respuestas': ['No, porque fue destruido', 'No porque fue destruido', 'No, fue destruido'], 'canonica': 'No, porque fue destruido'},
    23: {'lugar': 'La Alameda', 'pregunta': '¿Qué otro nombre tuvo en el pasado la Alameda? Opciones: «Plaza de Andalucía», «Plaza del Duque» o «Plaza de la Muela».', 'respuestas': ['Plaza de la Muela'], 'canonica': 'Plaza de la Muela'},
    31: {'lugar': 'Arco de Belén', 'pregunta': '¿Dónde se situaba la antigua plaza de toros de la localidad? Opciones: «En la alameda», «Junto al centro de salud» o «En el prado de la feria».', 'respuestas': ['Junto al centro de salud'], 'canonica': 'Junto al centro de salud'},
    36: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': '¿Cuál es el ducado hereditario vigente más antiguo del Reino de España? Opciones: «Ducado de Medina Sidonia», «Ducado de Arjona» o «Ducado de Alba».', 'respuestas': ['Ducado de Medina Sidonia'], 'canonica': 'Ducado de Medina Sidonia'},
    37: {'lugar': 'Ayuntamiento', 'pregunta': '¿Qué monumento es el que alberga más estilos artísticos? Opciones: «Ermita Stos. Mártires», «Iglesia Sta. Mª la Mayor» o «Ayuntamiento».', 'respuestas': ['Iglesia Sta. Mª la Mayor'], 'canonica': 'Iglesia Sta. Mª la Mayor'},
    40: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': 'El actual Duque de Medina Sidonia es el: ¿Vigésimo segundo, Trigésimo cuarto o Cuadragésimo primero?', 'respuestas': ['Vigésimo segundo'], 'canonica': 'Vigésimo segundo'},
    42: {'lugar': 'Plazuela de Santiago', 'pregunta': '¿Dónde estaba la antigua puerta de la Carnicería Vieja? Opciones: «detrás de la Iglesia Mayor», «en la calle San Agustín» o «en el Llanete de Herederos».', 'respuestas': ['en el Llanete de Herederos'], 'canonica': 'en el Llanete de Herederos'},
    43: {'lugar': 'Iglesia de la Victoria', 'pregunta': 'La superficie del término municipal de Medina Sidonia es cercana a los: ¿50 kilómetros cuadrados, 250 kilómetros cuadrados o 500 kilómetros cuadrados?', 'respuestas': ['500 kilómetros cuadrados'], 'canonica': '500 kilómetros cuadrados'},
    44: {'lugar': 'Arco de la Pastora', 'pregunta': 'La ciudad de Medina Sidonia tiene un desnivel sobre las llanuras cercanas: ¿de poco más de cien metros, de poco más de doscientos metros o de poco más de trescientos metros?', 'respuestas': ['de poco más de doscientos metros'], 'canonica': 'de poco más de doscientos metros'},
    46: {'lugar': 'El castillo', 'pregunta': 'La antigua calle de la Cárcel es hoy: ¿La calle Vicario Martínez, La calle San Isidro o La calle Porvenir?', 'respuestas': ['La calle Vicario Martínez'], 'canonica': 'La calle Vicario Martínez'},
    49: {'lugar': 'Arco de Belén', 'pregunta': 'La mayor elevación de Medina Sidonia sobre el nivel del mar: ¿es de 266 metros, es de 339 metros o es de 633 metros?', 'respuestas': ['es de 633 metros'], 'canonica': 'es de 633 metros'},
    50: {'lugar': 'Caballerizas del Duque', 'pregunta': 'La Calle Bohórquez se llama así por D. Francisco Bohórquez: ¿Ganadero de Medina Sidonia, Sacerdote de la Iglesia Mayor o Alcalde de Medina Sidonia?', 'respuestas': ['Alcalde de Medina Sidonia'], 'canonica': 'Alcalde de Medina Sidonia'},
    52: {'lugar': 'Monasterio de San Cristóbal y Santa Rita', 'pregunta': 'La calle Postiguillo debe su nombre: ¿a Don Luis Pérez de Postiguillo, a la casa de los Postiguillos o a una puerta abierta en la muralla?', 'respuestas': ['a una puerta abierta en la muralla'], 'canonica': 'a una puerta abierta en la muralla'},
    54: {'lugar': 'La Alameda', 'pregunta': 'La calle Hoces se llama así por: ¿unos hoyos que allí existían, unas herramientas de labranza o un personaje famoso?', 'respuestas': ['un personaje famoso'], 'canonica': 'un personaje famoso'},
    57: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': 'Alonso Pérez de Guzmán, el Bueno, defensor de Tarifa fue: ¿Primer Señor de Sanlúcar, Primer Conde de Tarifa o Primer Duque de Medina Sidonia?', 'respuestas': ['Primer Señor de Sanlúcar'], 'canonica': 'Primer Señor de Sanlúcar'},
    59: {'lugar': 'Iglesia de Santiago', 'pregunta': 'El Vicario Martínez nació en el: ¿Siglo XVIII, Siglo XIX o Siglo XX?', 'respuestas': ['Siglo XVIII'], 'canonica': 'Siglo XVIII'},
    60: {'lugar': 'Plazuela de Santiago', 'pregunta': 'Joaquín María Enrile y Méndez de Sotomayor era: ¿Padrino del Vicario Martínez, Confesor del Vicario Martínez o Sobrino del Vicario Martínez?', 'respuestas': ['Sobrino del Vicario Martínez'], 'canonica': 'Sobrino del Vicario Martínez'},
    61: {'lugar': 'Iglesia de la Victoria', 'pregunta': '¿Oficialmente la calle Ancha está en el barrio? Opciones: «De los Cernícalos», «De Santa María» o «En ninguno, no existe».', 'respuestas': ['En ninguno, no existe', 'En ninguno', 'No existe'], 'canonica': 'En ninguno, no existe'},
    79: {'lugar': 'San Juan de Dios', 'pregunta': '¿Quién fue el fundador del hospital de Jesús (antiguo San Juan de Dios)? Opciones: «el Padre Agustino de la Vega», «padre Fray Juan Pecador» o «Padre Fray Paco Bueno».', 'respuestas': ['padre Fray Juan Pecador'], 'canonica': 'padre Fray Juan Pecador'},
    81: {'lugar': 'Fuente Salada', 'pregunta': '¿Quién costea la remodelación del convento? Opciones: «el papa de la época», «el canónigo de la Cat. De Cádiz» o «una familia de nobles».', 'respuestas': ['el canónigo de la Cat. De Cádiz'], 'canonica': 'el canónigo de la Cat. De Cádiz'},
    95: {'lugar': 'Arco de Belén', 'pregunta': '¿La Puerta o Arco de Belén anteriormente fue conocida/o como? Opciones: «Puerta de los Cristianos», «Arco de los Moros» o «Arco de los Gitanos».', 'respuestas': ['Arco de los Gitanos'], 'canonica': 'Arco de los Gitanos'},
    96: {'lugar': 'Ayuntamiento', 'pregunta': 'El padrón vecinal de 1.747 se hace a petición del: ¿Consejo de Castilla, Consejo de Ministros o Gobernador Civil?', 'respuestas': ['Consejo de Castilla'], 'canonica': 'Consejo de Castilla'},
    100: {'lugar': 'San Juan de Dios', 'pregunta': '¿Qué médico titular del real hospital de San Juan de Dios encontramos en 1808 y 1809? Opciones: «don Manuel García», «don Juan Candón y ordoñez» o «don José de Mena y Cela».', 'respuestas': ['don José de Mena y Cela', 'José de Mena y Cela'], 'canonica': 'don José de Mena y Cela'},
    102: {'lugar': 'Plaza del Punto', 'pregunta': '¿Dónde se encontraba el hospital del Dulce nombre de Jesús? Opciones: «en la iglesia San Juan de Dios», «en la iglesia Santiago» o «en la iglesia Victoria».', 'respuestas': ['en la iglesia Victoria'], 'canonica': 'en la iglesia Victoria'},
    121: {'lugar': 'Arco de Belén', 'pregunta': 'Medina Sidonia fue ocupada por las tropas napoleónicas entre los años: ¿1810 y 1812, 1812 y 1815 o 1803 y 1806?', 'respuestas': [['1810', '1812']], 'canonica': '1810 y 1812'},
    122: {'lugar': 'Caballerizas del Duque', 'pregunta': 'La declaración del Cantón Independiente de Medina Sidonia ocurrió en: ¿1812.0, 1873.0 o 1847.0?', 'respuestas': ['1873'], 'canonica': '1873'},
    123: {'lugar': 'Calle Atahona', 'pregunta': '¿Quién fue Pascual Cervera Topete? Opciones: «Un Almirante de la Armada Española», «Un misionero muy reconocido» o «Un dictador del siglo XIX».', 'respuestas': ['Un Almirante de la Armada Española'], 'canonica': 'Un Almirante de la Armada Española'},
    126: {'lugar': 'Pabellón Barucio Caropo', 'pregunta': '¿Qué insecto es el más conocido en Medina Sidonia por sus plagas en sus huertos? (Prado de la Feria): ¿Procesionaria del Pinus Pinea, Saltamontes o Gorgojo de las palmeras?', 'respuestas': ['Procesionaria del Pinus Pinea'], 'canonica': 'Procesionaria del Pinus Pinea'},
    127: {'lugar': 'Arco de la Pastora', 'pregunta': '¿Cómo se llamaba antiguamente el Arco de la Pastora? Opciones: «Arco de los Gitanos», «Puerta de la Salada» o «Puerta del Mar».', 'respuestas': ['Puerta de la Salada'], 'canonica': 'Puerta de la Salada'},
    132: {'lugar': 'El castillo', 'pregunta': '¿En qué época se acuñó la moneda del semis? Opciones: «Alrededor del 20 a.C», «Alrededor del 50 a.C» o «Alrededor 100 d.C».', 'respuestas': ['Alrededor del 50 a.C'], 'canonica': 'Alrededor del 50 a.C'},
    138: {'lugar': 'Portada de la Iglesia Mayor', 'pregunta': '¿Quién fundó el hospital de Santa María? Opciones: «El Duque Don Alonso Pérez de Guzmán», «La hermana del Duque Don Alonso Pérez de Guzmán» o «La madre del Duque Don Alonso Pérez de Guzmán».', 'respuestas': ['La madre del Duque Don Alonso Pérez de Guzmán', 'La madre del duque Alonso Pérez de Guzmán', 'La madre del duque'], 'canonica': 'La madre del Duque Don Alonso Pérez de Guzmán'},
    139: {'lugar': 'Arco de Belén', 'pregunta': '¿Cuándo se proclamó la Virgen de la Paz como patrona de Medina Sidonia? Opciones: «El 31 de diciembre de 1803», «El 2 de Noviembre de 1801» o «El 4 de diciembre de 1802».', 'respuestas': ['El 4 de diciembre de 1802'], 'canonica': 'El 4 de diciembre de 1802'},
    151: {'lugar': 'Iglesia de la Victoria', 'pregunta': 'De entre los Municipios de la Comarca de La Janda Medina Sidonia es: ¿el segundo de más población, el  tercero de más población o el cuarto de más población?', 'respuestas': ['el cuarto de más población'], 'canonica': 'el cuarto de más población'},
    152: {'lugar': 'Calle Misericordia', 'pregunta': 'La calle Misericordia lleva este nombre por: ¿Un antiguo hospital, Una monja de las Descalzas o La mujer de Iparraguirre?', 'respuestas': ['Un antiguo hospital'], 'canonica': 'Un antiguo hospital'},
    154: {'lugar': 'Monasterio de San Cristóbal y Santa Rita', 'pregunta': 'El Convento de San Cristóbal y Santa Rita: ¿es una obra mudéjar, es una obra gótico renacentista o es una obra barroca?', 'respuestas': ['es una obra barroca'], 'canonica': 'es una obra barroca'},
    156: {'lugar': 'El castillo', 'pregunta': 'El asidonense Don Juan de Villavicencio fue: ¿Prior del Convento de San Agustín, Obispo de la Diócesis de Cádiz o Regente del  Reino de España?', 'respuestas': ['Regente del Reino de España'], 'canonica': 'Regente del Reino de España'},
    157: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': 'De los ducados vigente más antiguos de España el de Medina Sidonia es: ¿el más antiguo, el segundo más antiguo o el tercero más antiguo?', 'respuestas': ['el más antiguo'], 'canonica': 'el más antiguo'},
    158: {'lugar': 'Caballerizas del Duque', 'pregunta': 'La calle Desconsuelo se llama así por: ¿Doña Consuelo López de Aguilar, el terremoto de 1.750 o las beatas que iban a los entierros?', 'respuestas': ['Las beatas que iban a los entierros', 'Las beatas de los entierros'], 'canonica': 'las beatas que iban a los entierros'},
    159: {'lugar': 'Arco de la Pastora', 'pregunta': 'La construcción del Arco de La Pastora o Puerta de la Salada se data: ¿en el siglo VIII, en el siglo X o en el siglo XII?', 'respuestas': ['en el siglo X'], 'canonica': 'en el siglo X'},
    160: {'lugar': 'Monasterio de San Cristóbal y Santa Rita', 'pregunta': 'El agua potable en Medina Sidonia procede de: ¿del embalse de los Hurones, del embalse del Guadarranque o de los manantiales del Tempul?', 'respuestas': ['del embalse de los Hurones'], 'canonica': 'del embalse de los Hurones'},
    161: {'lugar': 'Portada de la Iglesia Mayor', 'pregunta': 'La talla del Cristo del Perdón de 1679 de la Iglesia Mayor es obra de: ¿Antonio Muñoz Molina, Pedro Roldán o Antonio Castillo Lastrucci?', 'respuestas': ['Pedro Roldán'], 'canonica': 'Pedro Roldán'},
    162: {'lugar': 'Monasterio de San Cristóbal y Santa Rita', 'pregunta': 'La monjas agustinas recoletas son las del: ¿convento de Jesús, María y José, hospital del Amor de Dios o colegio Nuestra Señora de la Paz?', 'respuestas': ['convento de Jesús, María y José', 'Jesús, María y José'], 'canonica': 'convento de Jesús, María y José'},
    164: {'lugar': 'Iglesia de Santiago', 'pregunta': 'El Torreón o Torre de Doña Blanca lleva este nombre en recuerdo de la esposa: ¿del Rey Don Pedro I, del Rey Castellano Alfonso VI o del Duque D. Alonso Pérez de Guzmán?', 'respuestas': ['del Rey Don Pedro I'], 'canonica': 'del Rey Don Pedro I'},
    165: {'lugar': 'Plaza de Abastos', 'pregunta': 'La calle Mateo de Guevara debe su nombre a Mateo de Guevara que: ¿era un rico hacendado asidonense, era un ilustre marino del siglo XVII o era comisario de la Inquisición?', 'respuestas': ['era comisario de la Inquisición'], 'canonica': 'era comisario de la Inquisición'},
    169: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': 'El título nobiliario más antiguo del Duque de Medina Sidonia es el de: ¿Señor de Sanlúcar de Barrameda, Conde de Niebla o Duque de Medina Sidonia?', 'respuestas': ['Señor de Sanlúcar de Barrameda'], 'canonica': 'Señor de Sanlúcar de Barrameda'},
    170: {'lugar': 'Arco de la Pastora', 'pregunta': 'La calle Alonso Picazo debe su nombre a Alonso Picazo que fue: ¿Capitan General de la Armada, Presbítero del Amor de Dios o Regidor del Concejo de la ciudad?', 'respuestas': ['Regidor del Concejo de la ciudad'], 'canonica': 'Regidor del Concejo de la ciudad'},
    171: {'lugar': 'Portada de la Iglesia Mayor', 'pregunta': 'La imagen más antigua de la Iglesia Mayor está en la puerta del claustro,: ¿es una virgen realizada en alabastro, es una virgen tallada en granito o es una virgen tallada en mármol?', 'respuestas': ['Es una virgen realizada en alabastro', 'Una virgen de alabastro', 'Virgen de alabastro'], 'canonica': 'es una virgen realizada en alabastro'},
    172: {'lugar': 'El castillo', 'pregunta': 'La calle Resbala es una calle: ¿de más de trescientos años, de menos de 50 años o que no existe oficialmente?', 'respuestas': ['de más de trescientos años'], 'canonica': 'de más de trescientos años'},
    174: {'lugar': 'Caballerizas del Duque', 'pregunta': 'Las denominadas Caballerizas del Duque era propiedad: ¿del Obispado de Cádiz y Ceuta, de la Casa Ducal de Medina Sidonia o siempre han sido del Ayuntamiento?', 'respuestas': ['de la Casa Ducal de Medina Sidonia'], 'canonica': 'de la Casa Ducal de Medina Sidonia'},
    175: {'lugar': 'Calle Cuna', 'pregunta': 'La Calle Cuna antes formaba parte de: ¿la Calle Rabo del Toro, la Calle Ojo del Carnero o la Calle Pata de Cabra?', 'respuestas': ['la Calle Ojo del Carnero'], 'canonica': 'la Calle Ojo del Carnero'},
    176: {'lugar': 'Caballerizas del Duque', 'pregunta': 'En extensión dentro de la provincia de Cádiz Medina Sidonia es el: ¿segundo más grande, tercero más grande o el cuarto más grande?', 'respuestas': ['tercero más grande'], 'canonica': 'tercero más grande'},
    178: {'lugar': 'Portada de la Iglesia Mayor', 'pregunta': 'La Iglesia Santa María la Mayor la Coronada se construyó: ¿sobre las ruinas del Alcázar, sobre la antigua mezquita o sobre un antiguo cementerio?', 'respuestas': ['sobre la antigua mezquita'], 'canonica': 'sobre la antigua mezquita'},
    179: {'lugar': 'Pabellón Barucio Caropo', 'pregunta': '¿La antigua ermita de la Consolación existió en el solar que es hoy? Opciones: «convento de Jesús, María y José», «centro artesanal/oficina de turismo» o «aparcamiento hotel Medina Sidonia».', 'respuestas': ['convento de Jesús, María y José', 'Jesús, María y José'], 'canonica': 'convento de Jesús, María y José'},
    181: {'lugar': 'Ayuntamiento', 'pregunta': 'La Calle Consolación pertenece: ¿al Barrio de Santiago, al Barrio de Santa María o a ningún barrio, no existe?', 'respuestas': ['al Barrio de Santa María'], 'canonica': 'al Barrio de Santa María'},
    182: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': '¿Cómo se llama el actual Duque de Medina Sidonia? Opciones: «Leoncio Alonso González de Gregorio», «Francisco de Borja Álvarez de Toledo» o «Pedro de Alcántara Pérez de Guzmán».', 'respuestas': ['Leoncio Alonso González de Gregorio'], 'canonica': 'Leoncio Alonso González de Gregorio'},
    184: {'lugar': 'Calle Misericordia', 'pregunta': '¿El hospital de la Misericordia existió en el solar que es hoy? Opciones: «convento de Jesús, María y José», «iglesia del Amor de Dios» o «aparcamiento junto Puerta del Sol».', 'respuestas': ['convento de Jesús, María y José', 'Jesús, María y José'], 'canonica': 'convento de Jesús, María y José'},
    187: {'lugar': 'Iglesia de la Victoria', 'pregunta': 'La Puerta de Jerez estaba junto: ¿a la finca de El Santísimo, a la finca del Cristo de la Sangre o al Alcázar detrás de la Iglesia Mayor?', 'respuestas': ['a la finca del Cristo de la Sangre'], 'canonica': 'a la finca del Cristo de la Sangre'},
    188: {'lugar': 'Arco de la Pastora', 'pregunta': 'El camino o carretera que pasa por delante de la Puerta del Sol: ¿se llama de Santa Ana, se llama calle Cartuja o se llama avenida de la Sierra?', 'respuestas': ['se llama avenida de la Sierra'], 'canonica': 'se llama avenida de la Sierra'},
    189: {'lugar': 'Ayuntamiento', 'pregunta': '¿Cuál fue la única obra impresa de Fray Gerónimo? Opciones: «emporio de el orbe», «imperio de el orbe» o «la casa del duque».', 'respuestas': ['emporio de el orbe'], 'canonica': 'emporio de el orbe'},
    197: {'lugar': 'Pabellón Barucio Caropo', 'pregunta': '¿Qué templo religioso tiene decorada su cúpula con un fresco sobre la vida de San Agustín? Opciones: «Convento de San Cristobal», «Convento de Jesús, María y José» o «Iglesia de Santiago».', 'respuestas': ['Convento de Jesús, María y José', 'Jesús, María y José'], 'canonica': 'Convento de Jesús, María y José'},
    203: {'lugar': 'Iglesia de Santiago', 'pregunta': 'Doctor Thebussem era el seudónimo de: ¿Jesús Rivas de Figueroa, Pedro Pardo Bazán o Mariano Pardo de Figueroa?', 'respuestas': ['Mariano Pardo de Figueroa'], 'canonica': 'Mariano Pardo de Figueroa'},
    204: {'lugar': 'Arco de la Pastora', 'pregunta': '¿Qué otro nombre recibió el "Arco de la Pastora"? Opciones: «Arco de las Pasiones», «Puerta de la Salada» o «Puerta de la Cultura».', 'respuestas': ['Puerta de la Salada'], 'canonica': 'Puerta de la Salada'},
    206: {'lugar': 'El castillo', 'pregunta': '¿Qué asidonense fue miembro de la Real Academia de la Historia y la Lengua? Opciones: «Pascual Cervera», «Guzmán el Bueno» o «Mariano Pardo de Figueroa».', 'respuestas': ['Mariano Pardo de Figueroa'], 'canonica': 'Mariano Pardo de Figueroa'},
    208: {'lugar': 'Ayuntamiento', 'pregunta': '¿Qué nombres ha recibido la Plaza de España? Opciones: «Plaza de la República», «Plaza de Pentecostés» o «Plaza del Duque».', 'respuestas': ['Plaza de la República'], 'canonica': 'Plaza de la República'},
    213: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': '¿Quién fue el primer duque de Medina Sidonia? Opciones: «Fernando III», «Don Juan de Guzmán III» o «Alfonso X».', 'respuestas': ['Don Juan de Guzmán III'], 'canonica': 'Don Juan de Guzmán III'},
    216: {'lugar': 'La Alameda', 'pregunta': '¿Qué nos muestra la Gacetilla Notarial? Opciones: «La historia de Medina Sidonia», «La vida en Medina Sidonia a finales del siglo XIX» o «La vida de la Gacetilla, un personaje muy importante en Medina Sidonia a finales del siglo XIX».', 'respuestas': ['La vida en Medina Sidonia a finales del siglo XIX', 'La vida en Medina a finales del siglo XIX'], 'canonica': 'La vida en Medina Sidonia a finales del siglo XIX'},
    219: {'lugar': 'Plaza de Abastos', 'pregunta': '¿Dónde nació Josefina, madre de Octavio Paz? Opciones: «En Medina Sidonia», «En Tijuana» o «No se sabe dónde nació».', 'respuestas': ['No se sabe dónde nació'], 'canonica': 'No se sabe dónde nació'},
    220: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': 'El actual Duque de Medina Sidonia trabaja como: ¿abogado laboralista, profesor de Historia o no tiene una profesión reconocida?', 'respuestas': ['profesor de Historia'], 'canonica': 'profesor de Historia'},
    221: {'lugar': 'Iglesia de Santiago', 'pregunta': 'La calle Siñigo se llama así por: ¿un destacado soldado asidonense, el vicario Francisco de Paula Siñigo o un alcaide y corregidor de la ciudad?', 'respuestas': ['El vicario Francisco de Paula Siñigo', 'Francisco de Paula Siñigo'], 'canonica': 'el vicario Francisco de Paula Siñigo'},
    222: {'lugar': 'Plazuela de Santiago', 'pregunta': 'La calle San Antonio pertenece al: ¿Barrio de Santiago, Barrio de Santa María o Barrio de San Juan de Dios?', 'respuestas': ['Barrio de Santa María'], 'canonica': 'Barrio de Santa María'},
    223: {'lugar': 'Iglesia de la Victoria', 'pregunta': 'El Llanete de Herederos se llama así en recuerdo de: ¿los herederos del Vicario Martinez, los herederos de la Cabeza del Toro o dos caballeros muertos en batalla?', 'respuestas': ['dos caballeros muertos en batalla'], 'canonica': 'dos caballeros muertos en batalla'},
    224: {'lugar': 'Arco de la Pastora', 'pregunta': '¿La Casa de los Niños Expósitos estaba en? Opciones: «la Calle Desconsuelo», «la Calle Misericordia» o «la Plaza de la Iglesia Mayor».', 'respuestas': ['la Plaza de la Iglesia Mayor'], 'canonica': 'la Plaza de la Iglesia Mayor'},
    226: {'lugar': 'El castillo', 'pregunta': 'La Calle Cervantes se llama así por: ¿un destacado soldado asidonense, el vicario Francisco Cervantes o el autor de El Quijote?', 'respuestas': ['un destacado soldado asidonense'], 'canonica': 'un destacado soldado asidonense'},
    230: {'lugar': 'Caballerizas del Duque', 'pregunta': '¿Quién era Simi Cohen? Opciones: «una mujer que se hizo monja en Medina», «una mujer que se hizo monja en Gibraltar» o «una mujer que fue maestra en Medina».', 'respuestas': ['Una mujer que se hizo monja en Medina', 'Una mujer que se hizo monja'], 'canonica': 'una mujer que se hizo monja en Medina'},
    237: {'lugar': 'Portada de la Iglesia Mayor', 'pregunta': '¿Dónde se encuentra este águila? Opciones: «En la iglesia Mayor», «En el Ayuntamiento» o «En la iglesia San Juan».', 'respuestas': ['En la iglesia Mayor'], 'canonica': 'En la iglesia Mayor'},
    243: {'lugar': 'Fuente Salada', 'pregunta': "¿Junto a qué famoso puente se encuentra el puente de los 'tres ojos'? Opciones: «Puente de la verdad», «Puente de tirano» o «Puente de la Hoya».", 'respuestas': ['Puente de la Hoya'], 'canonica': 'Puente de la Hoya'},
    250: {'lugar': 'Calle Musulmanes', 'pregunta': 'Tras la dictadura de Franco el primer Alcalde de la democracia fue: ¿Juan Sánchez Sánchez, Julio Moreno Diez o Agustín de la Flor Ramos?', 'respuestas': ['Julio Moreno Diez'], 'canonica': 'Julio Moreno Diez'},
    252: {'lugar': 'La Alameda', 'pregunta': 'La Calle Hoces pertenece al: ¿Barrio de Santiago, Barrio de Santa María o En ningún barrio, no existe?', 'respuestas': ['Barrio de Santa María'], 'canonica': 'Barrio de Santa María'},
    255: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': 'El Palacio del Duque de Medina Sidonia estaba junto a: ¿la calle Alcázar, la Puerta del Sol o al Llanete de Herederos?', 'respuestas': ['la Puerta del Sol'], 'canonica': 'la Puerta del Sol'},
    256: {'lugar': 'Portada de la Iglesia Mayor', 'pregunta': 'El Colegio Nuestra Señora de la Paz lo promueve: ¿los religiosos de San Agustín, el Duque de Medina Sidonia o Josefa Pardo de Figueroa?', 'respuestas': ['Josefa Pardo de Figueroa'], 'canonica': 'Josefa Pardo de Figueroa'},
    257: {'lugar': 'Iglesia de Santiago', 'pregunta': 'La calle Muro debe su nombre: ¿a la muralla medieval paralela, a los muros de la antigua iglesia o al muro de la cárcel que había allí?', 'respuestas': ['a la muralla medieval paralela'], 'canonica': 'a la muralla medieval paralela'},
    258: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': 'El Duque de Medina Sidonia es también: ¿Señor de Moguer, Marqués de Villafranca del Bierzo o Conde de Villalba?', 'respuestas': ['Marqués de Villafranca del Bierzo'], 'canonica': 'Marqués de Villafranca del Bierzo'},
    259: {'lugar': 'Iglesia de la Victoria', 'pregunta': '¿Don Diego de Iparraguirre costeó con su dinero? Opciones: «el convento de San Cristóbal», «el convento de Jesús, María y José» o «el hospital del Amor de Dios».', 'respuestas': ['el convento de Jesús, María y José', 'Jesús, María y José'], 'canonica': 'el convento de Jesús, María y José'},
    264: {'lugar': 'Portada de la Iglesia Mayor', 'pregunta': 'En la portada principal de la Iglesia Mayor hay estatuas de San Pedro y de San Pablo: ¿talladas en granito, talladas en mármol de carrara o talladas en alabastro?', 'respuestas': ['talladas en mármol de carrara'], 'canonica': 'talladas en mármol de carrara'},
    265: {'lugar': 'Arco de Belén', 'pregunta': '¿La Casa del Pueblo o sede de la Agrupación Local Socialista estaba? Opciones: «en la ermita de Santa Catalina», «en las caballerizas del Duque» o «en las antiguas oficinas de telégrafos».', 'respuestas': ['en la ermita de Santa Catalina'], 'canonica': 'en la ermita de Santa Catalina'},
    268: {'lugar': 'Arco de la Pastora', 'pregunta': 'La Plaza de La Pastora se llama así por: ¿Una imagen religiosa, Una pastora de la época musulmana o El Arco o Puerta de La Salada?', 'respuestas': ['Una imagen religiosa'], 'canonica': 'Una imagen religiosa'},
    269: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': 'El Primer Duque de Medina Sidonia se llamaba: ¿Gaspar Pérez de Guzmán, Alonso Pérez de Guzmán o Juan Alonso Pérez de Guzmán?', 'respuestas': ['Juan Alonso Pérez de Guzmán'], 'canonica': 'Juan Alonso Pérez de Guzmán'},
    274: {'lugar': 'El castillo', 'pregunta': '¿Qué ilustre asidonense llegó en 1817 a Capitán general de la Armada? Opciones: «Juan María Villavicencio de la Serna», «Manuel Montes de Oca» o «Diego Butrón y Cortés».', 'respuestas': ['Juan María Villavicencio de la Serna', 'Juan María Villavicencio'], 'canonica': 'Juan María Villavicencio de la Serna'},
    282: {'lugar': 'Portada de la Iglesia Mayor', 'pregunta': '¿Qué célebre rey medieval trajo la importante virgen de alabastro sita en la Iglesia Mayor? Opciones: «Alfonso X "El Sabio"», «Fernando III "El Santo"» o «Felipe VI "El Revolucionario"».', 'respuestas': ['Alfonso X "El Sabio"'], 'canonica': 'Alfonso X "El Sabio"'},
    283: {'lugar': 'Arco de Belén', 'pregunta': '¿De qué época datan los primeros asentamientos en el municipio? Opciones: «Paleolitico», «Época Romana» o «Edad del Bronce Final».', 'respuestas': ['Edad del Bronce Final'], 'canonica': 'Edad del Bronce Final'},
    286: {'lugar': 'Monasterio de San Cristóbal y Santa Rita', 'pregunta': 'En el año 712 la ciudad fue conquistada por: ¿Musa Ibn Nusair, Mohamed VI o Cesar Augusto?', 'respuestas': ['Musa Ibn Nusair'], 'canonica': 'Musa Ibn Nusair'},
    289: {'lugar': 'El castillo', 'pregunta': '¿Qué se ha encontrado en la calzada romana de Medina Sidonia? Opciones: «Un par de tableros de juegos», «Dientes de hoz» o «Oro».', 'respuestas': ['Un par de tableros de juegos'], 'canonica': 'Un par de tableros de juegos'},
    293: {'lugar': 'El castillo', 'pregunta': '¿Dónde se situaba el foro de la ciudad de Medina Sidonia en época romana? Opciones: «Plaza de la Muela», «Caminillo» o «Ermita Stos. Pórticos».', 'respuestas': ['Plaza de la Muela'], 'canonica': 'Plaza de la Muela'},
    298: {'lugar': 'El castillo', 'pregunta': '¿Por qué la calle cuesta de Maripérez se denomina así? Opciones: «Maripérez fue la fundadora del convento Jesús, María y José», «Maripérez fue un bienhechor seglar del siglo XVII» o «Maripérez fue un alcalde durante la II República».', 'respuestas': ['Maripérez fue un bienhechor seglar del siglo XVII', 'Un bienhechor seglar del siglo XVII', 'Maripérez, bienhechor seglar'], 'canonica': 'Maripérez fue un bienhechor seglar del siglo XVII'},
})
OVERRIDES.update({
    4: {'lugar': 'Portada de la Iglesia Mayor', 'respuestas': ['Las cosas del querer'], 'canonica': 'Las cosas del querer', 'pregunta': '¿Cuál de estas películas NO se rodó en Medina Sidonia: «Puebla de Mujeres», «El día que nací yo» o «Las cosas del querer»?', 'pista': 'Descarta «Puebla de Mujeres» y «El día que nací yo». NO se rodó aquí «Las cosas del querer».', 'pista2': 'La respuesta es «Las cosas del querer».'},
    19: {'lugar': 'Pabellón Barucio Caropo', 'respuestas': ['XIII', 'Siglo XIII', 'En el siglo XIII'], 'canonica': 'Siglo XIII', 'pregunta': '¿Desde qué siglo se celebra la Feria de Medina, una de las más antiguas de España?', 'pista': 'La Feria se celebra desde el siglo XIII.', 'pista2': 'La respuesta es «Siglo XIII» (también vale «XIII»).'},
    21: {'lugar': 'Plaza de Abastos', 'respuestas': ['Yeguada'], 'canonica': 'Yeguada', 'pregunta': '¿Cuál de estos lugares NO es una pedanía de Medina Sidonia: Badalejos, Yeguada o San José de Malcocinado?', 'pista': 'Descarta Badalejos y San José de Malcocinado. NO es pedanía Yeguada.', 'pista2': 'La respuesta es «Yeguada».'},
    30: {'lugar': 'Plaza del Punto', 'respuestas': ['5'], 'canonica': '5', 'pregunta': '¿Cuántas puertas llegó a tener el recinto amurallado de Medina?', 'pista': 'Hoy se conservan tres puertas, pero llegó a tener cinco.', 'pista2': 'La respuesta es 5 (o «cinco»).'},
    32: {'lugar': 'El castillo', 'respuestas': [['ruta de los monumentos'], ['monumentos']], 'canonica': 'Ruta de los Monumentos', 'pregunta': '¿Qué ruta destaca las iglesias, los conventos, el Conjunto Arqueológico Romano y la Calzada Romana: Ruta de los Patios, Ruta de las Exposiciones o Ruta de los Monumentos?', 'pista': 'Descarta la Ruta de los Patios y la Ruta de las Exposiciones. Es la Ruta de los Monumentos.', 'pista2': 'La respuesta incluye «Monumentos».'},
    35: {'lugar': 'San Juan de Dios', 'respuestas': ['Un hospital'], 'canonica': 'Un hospital', 'pregunta': '¿Qué era el IES San Juan de Dios antes de ser instituto?', 'pista': 'Antes de ser instituto era un hospital.', 'pista2': 'La respuesta es «Un hospital» (también vale «hospital»).'},
    38: {'lugar': 'El castillo', 'respuestas': ['Assido-Caesarina', 'Assido Caesarina', 'Asido Caesarina', 'Asido-Caesarina'], 'canonica': 'Assido-Caesarina', 'pista': 'La ciudad romana aparece con dos nombres unidos por un guion: Assido-Caesarina.', 'pista2': 'Acepta también «Assido Caesarina» y «Asido Caesarina».'},
    39: {'lugar': 'El castillo', 'pregunta': '¿De qué siglo datan las cloacas romanas: del siglo I a.C., del siglo I d.C. o del siglo III d.C.?', 'respuestas': ['Siglo I d.C.', 'I d.C.', 'I d.C', 'Siglo I después de Cristo'], 'canonica': 'Siglo I d.C.', 'pista': 'Descarta el siglo I a.C. y el siglo III d.C. Son del siglo I d.C.', 'pista2': 'La respuesta es «Siglo I d.C.» (también vale «I d.C.»).'},
    53: {'lugar': 'Pabellón Barucio Caropo', 'respuestas': ['Conil de la Frontera'], 'canonica': 'Conil de la Frontera', 'pregunta': '¿Con cuál de estos municipios NO limita Medina Sidonia: Puerto Real, Conil de la Frontera o Vejer de la Frontera?', 'pista': 'Descarta Puerto Real y Vejer de la Frontera. NO limita con Conil de la Frontera.', 'pista2': 'La respuesta es «Conil de la Frontera».'},
    55: {'lugar': 'Ayuntamiento', 'respuestas': ['Cañada Real de Algeciras'], 'canonica': 'Cañada Real de Algeciras', 'pregunta': '¿Cuál es la vía pecuaria más importante de Medina Sidonia: la Cañada Real de Algeciras, la Cañada de La Mesa o el Padrón de Maluza?', 'pista': 'Descarta la Cañada de La Mesa y el Padrón de Maluza. Es la Cañada Real de Algeciras.', 'pista2': 'La respuesta es «Cañada Real de Algeciras».'},
    63: {'lugar': 'Plaza de Abastos', 'respuestas': ['Mudéjar-plateresco', 'Múdejar-plateresco', 'Mudéjar plateresco', 'Múdejar plateresco'], 'canonica': 'Mudéjar-plateresco', 'pista': 'El estilo une dos palabras: mudéjar y plateresco.', 'pista2': 'La respuesta es «Mudéjar-plateresco» (con o sin guion).'},
    87: {'lugar': 'Calle Atahona', 'pregunta': '¿Con qué época se llamó Assidone al territorio de Medina Sidonia: 317 d.C., siglo I a.C. o 202 d.C.?', 'respuestas': ['317 d.C.', '317 d.C', 'año 317', '317'], 'canonica': '317 d.C.', 'pista': 'Descarta el siglo I a.C. y el año 202 d.C. La respuesta es 317 d.C.', 'pista2': 'La respuesta es 317 d.C.'},
    97: {'lugar': 'Iglesia de la Victoria', 'pregunta': '¿Cuántos vecinos cabezas de familia había en Medina Sidonia en el año 1747: 2378, 5343 o 10701?', 'respuestas': ['2378', '2.378', 'Eran 2378', 'Eran 2.378'], 'canonica': '2378', 'pista': 'Descarta 5343 y 10701. Eran 2378 vecinos.', 'pista2': 'La respuesta es 2378 (o 2.378).'},
    143: {'lugar': 'Pabellón Barucio Caropo', 'pregunta': '¿En qué siglo perdieron los fenicios la posesión de Medina Sidonia: en el siglo X a.C., en el siglo IV a.C. o en el siglo VI a.C.?', 'respuestas': ['Siglo VI a.C.', 'VI a.C.', 'VI a.C', 'Siglo VI antes de Cristo'], 'canonica': 'Siglo VI a.C.', 'pista': 'Descarta el siglo X a.C. y el siglo IV a.C. Fue en el siglo VI a.C.', 'pista2': 'La respuesta es «Siglo VI a.C.».'},
    153: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': '¿Hasta qué año estuvo el Ducado de Medina Sidonia en manos de los Pérez de Guzmán: hasta 1779, hasta 1821 o hasta 1936?', 'respuestas': ['1779', 'hasta 1779', 'hasta el año 1779', 'año 1779'], 'canonica': 'Hasta 1779', 'pista': 'Descarta 1821 y 1936. Estuvo en sus manos hasta 1779.', 'pista2': 'La respuesta es 1779.'},
    166: {'lugar': 'Portada de la Iglesia Mayor', 'pregunta': '¿En qué año empezó a funcionar el alumbrado público con 42 faroles: en 1799, en 1836 o en 1852?', 'respuestas': ['1799', 'año 1799', 'en 1799', 'en el año 1799'], 'canonica': '1799', 'pista': 'Descarta 1836 y 1852. Empezó en 1799.', 'pista2': 'La respuesta es 1799.'},
    167: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': '¿En qué año se acordó el nombre de la Calle Ducado de Medina Sidonia: en 1512, en 1747 o en 1990?', 'respuestas': ['1990', 'año 1990', 'el año 1990', 'en 1990'], 'canonica': '1990', 'pista': 'Descarta 1512 y 1747. Se acordó en 1990.', 'pista2': 'La respuesta es 1990.'},
    180: {'lugar': 'Calle Musulmanes', 'respuestas': ['San José del Valle'], 'canonica': 'San José del Valle', 'pregunta': '¿Con cuál de estos municipios NO limita Medina Sidonia: San José del Valle, Alcalá de los Gazules o Los Barrios?', 'pista': 'Descarta Alcalá de los Gazules y Los Barrios. NO limita con San José del Valle.', 'pista2': 'La respuesta es «San José del Valle».'},
    185: {'lugar': 'Calle Ducado de Medina-Sidonia', 'pregunta': '¿En qué fecha otorgó el rey Juan II de Castilla el ducado de Medina Sidonia: el 20 de enero de 1421, el 17 de febrero de 1445 o el 21 de marzo de 1488?', 'respuestas': ['17 de febrero de 1445', '17 de febrero', '1445'], 'canonica': '17 de febrero de 1445', 'pista': 'Descarta 1421 y 1488. Fue el 17 de febrero de 1445.', 'pista2': 'La respuesta es 17 de febrero de 1445.'},
    190: {'lugar': 'Arco de Belén', 'pregunta': '¿En qué siglo se construyó el Arco de Belén: en el siglo IX, en los siglos X-XIII o en los siglos VII-X?', 'respuestas': ['Siglos X-XIII', 'S.X-S.XIII', 'S. X-S. XIII', 'siglo X al XIII', 'siglos X al XIII'], 'canonica': 'Siglos X-XIII', 'pista': 'Descarta el siglo IX y los siglos VII-X. Se construyó entre los siglos X y XIII.', 'pista2': 'La respuesta es «Siglos X-XIII» (también vale «S.X-S.XIII»).'},
    234: {'lugar': 'Iglesia de Santiago', 'pregunta': '¿A qué siglo pertenece la Iglesia de Santiago el Mayor: finales del siglo XVI, principios del siglo XVI o finales del siglo XV?', 'respuestas': ['Principios del siglo XVI', 'Principios del XVI', 'S.XVI', 'Principios S.XVI'], 'canonica': 'Principios del siglo XVI', 'pista': 'Descarta finales del XVI y finales del XV. Es de principios del siglo XVI.', 'pista2': 'La respuesta incluye «siglo XVI».'},
    235: {'lugar': 'Caballerizas del Duque', 'pregunta': '¿En qué siglo se construyeron las Caballerizas del Duque: en el siglo XVI, en el siglo XX o en el siglo IX?', 'respuestas': ['Siglo XVI', 'XVI', 'S.XVI', 'En el siglo XVI'], 'canonica': 'Siglo XVI', 'pista': 'Descarta el siglo XX y el siglo IX. Se construyeron en el siglo XVI.', 'pista2': 'La respuesta es «Siglo XVI» (también vale «XVI»).'},
    238: {'lugar': 'Iglesia de Santiago', 'pregunta': '¿Qué iglesia es la que da nombre a la Plaza de Santiago: la iglesia Mayor, la iglesia de Santiago o la Iglesia Victoria?', 'respuestas': [['iglesia de santiago'], ['santiago']], 'canonica': 'La iglesia de Santiago', 'pista': 'Descarta la iglesia Mayor y la Iglesia Victoria. Es la iglesia de Santiago.', 'pista2': 'La respuesta incluye «iglesia de Santiago».'},
    239: {'lugar': 'El castillo', 'respuestas': ['1969'], 'canonica': '1969', 'pregunta': '¿En qué año se descubrieron las cloacas romanas de Medina Sidonia?', 'pista': 'Descarta 1959 y 1979. Se descubrieron en 1969.', 'pista2': 'La respuesta es 1969.'},
    241: {'lugar': 'El castillo', 'respuestas': [['castellum']], 'canonica': 'Castellum militar', 'pregunta': '¿Qué construcción se inicia con la llegada de los romanos a Medina Sidonia?', 'pista': 'Es un recinto militar romano cuyo nombre empieza por «Castellum».', 'pista2': 'La respuesta es «Castellum militar».'},
    251: {'lugar': 'Pabellón Barucio Caropo', 'respuestas': ['Barbate'], 'canonica': 'Barbate', 'pregunta': '¿Con cuál de estos municipios NO limita Medina Sidonia: Vejer de la Frontera, Barbate o Tarifa?', 'pista': 'Descarta Vejer de la Frontera y Tarifa. NO limita con Barbate.', 'pista2': 'La respuesta es «Barbate».'},
    253: {'lugar': 'El castillo', 'pregunta': '¿En qué año se descubrió la Calzada Romana subterránea de la calle Álamo: en 1971, en 1984 o en 1997?', 'respuestas': ['1997', 'año 1997', 'el año 1997', 'en 1997'], 'canonica': '1997', 'pista': 'Descarta 1971 y 1984. Fue en 1997.', 'pista2': 'La respuesta es 1997.'},
    260: {'lugar': 'Arco de la Pastora', 'pregunta': '¿Entre qué años ocuparon las tropas francesas Medina Sidonia: entre 1802 y 1804, entre 1806 y 1808 o entre 1810 y 1812?', 'respuestas': [['1810', '1812'], 'entre 1810 y 1812', '1810-1812', 'de 1810 a 1812'], 'canonica': 'Entre 1810 y 1812', 'pista': 'Descarta las dos primeras opciones. Fue entre 1810 y 1812.', 'pista2': 'La respuesta incluye 1810 y 1812.'},
    271: {'lugar': 'Ayuntamiento', 'pregunta': '¿En qué año llegó el agua corriente a Medina Sidonia: en 1943, en 1955 o en 1967?', 'respuestas': ['1967', 'año 1967', 'en 1967', 'el año 1967'], 'canonica': '1967', 'pista': 'Descarta 1943 y 1955. Fue en 1967.', 'pista2': 'La respuesta es 1967.'},
    278: {'lugar': 'Plaza de Abastos', 'respuestas': ['1871'], 'canonica': '1871', 'pregunta': '¿Qué año figura en el rótulo de fundación de la Plaza de Abastos?', 'pista': 'El rótulo de la Plaza de Abastos muestra el año de su fundación: 1871.', 'pista2': 'La respuesta es 1871.'},
    297: {'lugar': 'Fuente Salada', 'pregunta': '¿Qué período ocuparon las tropas napoleónicas Medina Sidonia: 1812-1814, 1811-1812 o 1810-1812?', 'respuestas': ['1810-1812', '1810 a 1812', 'entre 1810 y 1812', 'de 1810 a 1812'], 'canonica': '1810-1812', 'pista': 'Descarta los dos primeros períodos. Ocuparon la ciudad entre 1810 y 1812.', 'pista2': 'La respuesta es 1810-1812 (o «entre 1810 y 1812»).'},
    308: {'lugar': 'Iglesia de Santiago', 'pregunta': '¿Qué monumento se encuentra en la Plaza de Santiago: el Arco de la Pastora, la Iglesia de Santiago o la Iglesia de la Victoria?', 'respuestas': [['iglesia de santiago']], 'canonica': 'La Iglesia de Santiago', 'pista': 'Descarta el Arco de la Pastora y la Iglesia de la Victoria. En la Plaza de Santiago está la Iglesia de Santiago.', 'pista2': 'La respuesta incluye «Iglesia de Santiago».'},
    349: {'lugar': 'Iglesia de la Victoria', 'respuestas': ['Dr. Thebussem', 'Doctor Thebussem', 'El Dr. Thebussem'], 'canonica': 'Dr. Thebussem', 'pista': 'Descarta los otros dos nombres de la calle. La respuesta es el nombre del Doctor Thebussem.', 'pista2': 'La respuesta es «Dr. Thebussem» (también vale «Doctor Thebussem»).'},
    383: {'lugar': 'La Alameda', 'pregunta': '¿Dónde está el banco de la imagen original: en mi casa, en El Caminillo o en ningún sitio?', 'respuestas': [['caminillo']], 'canonica': 'En el Caminillo', 'pista': 'Descarta «en mi casa» y «en ningún sitio». Está en El Caminillo.', 'pista2': 'La respuesta incluye «El Caminillo».'},
    385: {'lugar': 'La Alameda', 'pregunta': '¿Qué lugar de Medina está más cerca de la Biblioteca Pública Municipal: La Alameda, El Caminillo o El castillo?', 'respuestas': [['caminillo']], 'canonica': 'El Caminillo', 'pista': 'Descarta La Alameda y El castillo. La biblioteca está en El Caminillo.', 'pista2': 'La respuesta es «El Caminillo».'},
})

OVERRIDES.update({
    20: {
        "respuestas": ["Asido Caesarina Augusta", "Asido Caesarina", "Asido Caesarina Augusta (Cádiz)"],
        "canonica": "Asido Caesarina Augusta",
        "pista": "Era el nombre completo romano de Medina Sidonia: Asido Caesarina Augusta.",
        "pista2": "La respuesta incluye «Asido Caesarina».",
    },
    37: {
        "respuestas": [["iglesia mayor"], ["santa maria la mayor"], ["iglesia de santa maria la mayor"]],
        "canonica": "Iglesia de Santa María la Mayor",
        "pista": "Descarta la Ermita de los Santos Mártires y el Ayuntamiento. Es la Iglesia de Santa María la Mayor.",
        "pista2": "La respuesta incluye «Santa María la Mayor» (también vale «Iglesia Mayor»).",
    },
    59: {
        "respuestas": ["Siglo XVIII", "XVIII", "En el siglo XVIII"],
        "canonica": "Siglo XVIII",
        "pista": "Descarta los siglos XIX y XX. Nació en el siglo XVIII.",
        "pista2": "La respuesta es «Siglo XVIII» (también vale «XVIII»).",
    },
    81: {
        "respuestas": [["canonigo"]],
        "canonica": "El canónigo de la catedral de Cádiz",
        "pista": "Descarta el papa de la época y una familia de nobles. Fue el canónigo de la catedral de Cádiz.",
        "pista2": "La respuesta incluye «canónigo».",
    },
    132: {
        "respuestas": ["Alrededor del 50 a.C.", "Alrededor del 50 a.C", "50 a.C.", "50 a.C", "Hacia el 50 a.C."],
        "canonica": "Alrededor del 50 a.C.",
        "pista": "Descarta el 20 a.C. y el 100 d.C. Fue alrededor del 50 a.C.",
        "pista2": "La respuesta es «Alrededor del 50 a.C.» (también vale «50 a.C.»).",
    },
})

OVERRIDES.update({
    15: {
        'lugar': 'Calle Musulmanes',
        'pregunta': '¿Cuál fue el último alcalde republicano de Medina Sidonia: Ángel Ruiz Enciso, Antonio Puelles o Ángel Butrón?',
        'respuestas': [['angel ruiz enciso'], ['ruiz enciso']],
        'canonica': 'Ángel Ruiz Enciso',
        'pista': 'Descarta Antonio Puelles y Ángel Butrón. Fue Ángel Ruiz Enciso.',
        'pista2': 'La respuesta incluye «Ruiz Enciso».',
    },
    47: {
        'lugar': 'Calle Musulmanes',
        'pregunta': '¿Cómo se llamaba antes la Plaza de las Descalzas: Plaza de las Monjas de Arriba, Plazuela del Duque o Plazuela de la Puerta del Sol?',
        'respuestas': [['plazuela del duque']],
        'canonica': 'Plazuela del Duque',
        'pista': 'Descarta la Plaza de las Monjas de Arriba y la Plazuela de la Puerta del Sol. Era la Plazuela del Duque.',
        'pista2': 'La respuesta incluye «Plazuela del Duque».',
    },
    56: {
        'lugar': 'Calle San Juan',
        'pregunta': '¿En qué siglo fue Pérez Vedelin arcipreste de las iglesias de Medina Sidonia?',
        'respuestas': ['siglo XX', 'XX', 'En el siglo XX'],
        'canonica': 'siglo XX',
        'pista': 'Descarta los siglos XVIII y XIX. Fue en el siglo XX.',
        'pista2': 'La respuesta es «siglo XX» (también vale «XX»).',
    },
    59: {
        'lugar': 'Iglesia de Santiago',
        'pregunta': '¿En qué siglo nació el Vicario Martínez: en el siglo XVIII, en el siglo XIX o en el siglo XX?',
        'respuestas': ['Siglo XVIII', 'XVIII', 'En el siglo XVIII'],
        'canonica': 'Siglo XVIII',
        'pista': 'Descarta los siglos XIX y XX. Nació en el siglo XVIII.',
        'pista2': 'La respuesta es «Siglo XVIII» (también vale «XVIII»).',
    },
    163: {
        'lugar': 'Ayuntamiento',
        'pregunta': '¿Cuántos municipios componen la Comarca de La Janda: cuatro, siete o nueve?',
        'respuestas': ['Siete municipios', 'Siete', '7', 'Siete municipios'],
        'canonica': 'Siete municipios',
        'pista': 'Descarta cuatro y nueve. La componen siete municipios.',
        'pista2': 'La respuesta es «siete municipios» (también vale «7»).',
    },
    192: {
        'lugar': 'Plaza del Punto',
        'pregunta': '¿Cuándo se celebró en Medina Sidonia la jornada de puertas abiertas en 2015?',
        'respuestas': ['4-8 de diciembre', 'del 4 al 8 de diciembre', '4 a 8 de diciembre'],
        'canonica': '4-8 de diciembre',
        'pista': 'Descarta el 10-14 de noviembre y el 4-8 de noviembre. Fue del 4 al 8 de diciembre.',
        'pista2': 'La respuesta es «4-8 de diciembre» (también vale «del 4 al 8 de diciembre»).',
    },
    194: {
        'lugar': 'Caballerizas del Duque',
        'pregunta': '¿Qué puesto ocupa Medina Sidonia por término municipal entre las ciudades de la provincia de Cádiz: 2.º, 3.º o 4.º?',
        'respuestas': ['3º', '3°', '3', 'tercero', 'Tercero'],
        'canonica': '3º',
        'pista': 'Descarta el 2.º y el 4.º. Ocupa el 3.º puesto.',
        'pista2': 'La respuesta es 3.º (también vale «tercero»).',
    },
    227: {
        'lugar': 'Calle Musulmanes',
        'pregunta': '¿Qué es hoy la Puerta de Jerez: una puerta de la Iglesia Mayor, una calle o un nombre antiguo perdido?',
        'respuestas': [['una calle'], ['calle']],
        'canonica': 'Una calle',
        'pista': 'Descarta una puerta de la Iglesia Mayor y un nombre antiguo perdido. Hoy es una calle.',
        'pista2': 'La respuesta es «Una calle».',
    },
    254: {
        'lugar': 'Calle San Juan',
        'pregunta': '¿Desde qué siglo se conoce a la Calle Alcázar con ese nombre: desde el siglo XVIII, desde el siglo XIX o desde el siglo XX?',
        'respuestas': ['Siglo XX', 'XX', 'El Siglo XX', 'Desde el siglo XX'],
        'canonica': 'Siglo XX',
        'pista': 'Descarta los siglos XVIII y XIX. Se conoce así desde el siglo XX.',
        'pista2': 'La respuesta es «Siglo XX» (también vale «XX»).',
    },
    261: {
        'lugar': 'Fuente Salada',
        'pregunta': 'Según el Dr. Thebussem, ¿cómo se llamaba antes la Calle Tintoreros: del Jaujar, de la Jaula o de la Jauría?',
        'respuestas': [['jaujar']],
        'canonica': 'Del Jaujar',
        'pista': 'Descarta de la Jaula y de la Jauría. Antes se llamaba del Jaujar.',
        'pista2': 'La respuesta incluye «Jaujar».',
    },
})

# Versión 0.61.0: revisión de enunciados que ofrecían opciones para elegir.
# Los enunciados ya no muestran las alternativas: se responde sin opciones a
# la vista y el validador sigue rechazando las opciones incorrectas originales.
SIN_OPCIONES = {
    4: "¿Qué película musical española de 1989, dirigida por Jaime Chávarri, no se rodó en Medina Sidonia?",
    9: "¿Dónde establecieron posteriormente la casa-hospital del antiguo San Juan de Dios?",
    13: "¿A qué debe su nombre la calle Cilla, antes llamada de la Cilla?",
    15: "¿Quién fue el último alcalde republicano de Medina Sidonia?",
    21: "¿Qué pedanía de Medina Sidonia no existe?",
    22: "¿Hay en Medina algún palacio ducal?",
    23: "¿Qué otro nombre tuvo en el pasado la Alameda?",
    25: "¿Qué pueblo saqueó Medina en la Edad Media (siglo IX)?",
    31: "¿Dónde se situaba la antigua plaza de toros de la localidad?",
    32: "¿Qué ruta destaca las iglesias, los conventos, el Conjunto Arqueológico Romano y la Calzada Romana?",
    36: "¿Cuál es el ducado hereditario vigente más antiguo del Reino de España?",
    39: "¿De qué siglo datan las cloacas romanas?",
    40: "¿Qué número de duque es el actual Duque de Medina Sidonia?",
    42: "¿Dónde estaba la antigua puerta de la Carnicería Vieja?",
    43: "¿Cuántos kilómetros cuadrados tiene aproximadamente el término municipal de Medina Sidonia?",
    44: "¿Cuál es el desnivel de Medina Sidonia sobre las llanuras cercanas?",
    46: "¿Cómo se llama hoy la antigua calle de la Cárcel?",
    47: "¿Cómo se llamaba antes la Plaza de las Descalzas?",
    49: "¿Cuál es la mayor elevación de Medina Sidonia sobre el nivel del mar?",
    50: "¿Qué cargo tenía D. Francisco Bohórquez, que da nombre a la calle Bohórquez?",
    52: "¿A qué debe su nombre la calle Postiguillo?",
    53: "¿Qué municipio costero de la provincia de Cádiz, famoso por sus playas y situado entre Chiclana y Vejer, no limita con Medina Sidonia?",
    54: "¿A qué debe su nombre la calle Hoces?",
    55: "¿Cuál es la vía pecuaria más importante de Medina Sidonia?",
    57: "¿Qué fue Alonso Pérez de Guzmán, el Bueno, defensor de Tarifa?",
    58: "¿Qué monte no pertenece a Medina Sidonia?",
    59: "¿En qué siglo nació el Vicario Martínez?",
    60: "¿Qué parentesco tenía Joaquín María Enrile y Méndez de Sotomayor con el Vicario Martínez?",
    61: "¿A qué barrio pertenece oficialmente la calle Ancha de Medina Sidonia?",
    73: "¿Qué ponía en la inscripción de la ermita de Medina Sidonia?",
    79: "¿Quién fue el fundador del hospital de Jesús (antiguo San Juan de Dios)?",
    87: "¿En qué año se llamó Assidone al territorio de Medina Sidonia?",
    95: "¿Cómo se llamaba antiguamente la Puerta o Arco de Belén?",
    96: "¿A petición de quién se hizo el padrón vecinal de 1747?",
    97: "¿Cuántos vecinos cabezas de familia había en Medina Sidonia en el año 1747?",
    98: "¿Qué personaje asidonense fue obispo católico?",
    99: "¿Qué día de la semana se celebraba el mercado semanal otorgado por Alfonso X en 1268?",
    100: "¿Qué médico titular del real hospital de San Juan de Dios encontramos en 1808 y 1809?",
    102: "¿Dónde se encontraba el hospital del Dulce Nombre de Jesús?",
    106: "¿Qué es el torreón de Doña Blanca?",
    119: "¿Qué barrio no pertenece a Medina Sidonia?",
    121: "¿Entre qué años ocuparon las tropas napoleónicas Medina Sidonia?",
    122: "¿En qué año se proclamó el Cantón Independiente de Medina Sidonia?",
    123: "¿Quién fue Pascual Cervera Topete?",
    126: "¿Qué insecto es el más conocido en Medina Sidonia por sus plagas en sus huertos, en el Prado de la Feria?",
    127: "¿Cómo se llamaba antiguamente el Arco de la Pastora?",
    138: "¿Quién fundó el hospital de Santa María?",
    139: "¿Cuándo se proclamó la Virgen de la Paz como patrona de Medina Sidonia?",
    143: "¿En qué siglo perdieron los fenicios la posesión de Medina Sidonia?",
    151: "¿Qué puesto ocupa Medina Sidonia por población entre los municipios de la Comarca de La Janda?",
    152: "¿Por qué se llama así la calle Misericordia?",
    153: "¿Hasta qué año estuvo el Ducado de Medina Sidonia en manos de los Pérez de Guzmán?",
    154: "¿De qué estilo es el Convento de San Cristóbal y Santa Rita?",
    156: "¿Qué fue el asidonense Don Juan de Villavicencio?",
    157: "¿Qué lugar ocupa el ducado de Medina Sidonia entre los ducados vigentes más antiguos de España?",
    158: "¿Por qué se llama así la calle Desconsuelo?",
    159: "¿En qué siglo se data la construcción del Arco de la Pastora o Puerta de la Salada?",
    160: "¿De dónde procede el agua potable de Medina Sidonia?",
    161: "¿De quién es obra la talla del Cristo del Perdón de 1679 de la Iglesia Mayor?",
    162: "¿En qué convento están las monjas agustinas recoletas de Medina Sidonia?",
    163: "¿Cuántos municipios componen la Comarca de La Janda?",
    164: "¿De qué rey era esposa Doña Blanca, en cuyo recuerdo lleva su nombre el Torreón de Doña Blanca?",
    165: "¿Qué cargo tenía Mateo de Guevara, que da nombre a la calle Mateo de Guevara?",
    166: "¿En qué año empezó a funcionar el alumbrado público con 42 faroles?",
    167: "¿En qué año se acordó el nombre de la Calle Ducado de Medina Sidonia?",
    169: "¿Cuál es el título nobiliario más antiguo del Duque de Medina Sidonia?",
    170: "¿Qué fue Alonso Picazo, que da nombre a la calle Alonso Picazo?",
    171: "¿Cómo es la imagen más antigua de la Iglesia Mayor, situada en la puerta del claustro?",
    172: "¿Qué antigüedad tiene la calle Resbala?",
    174: "¿De quién eran propiedad las Caballerizas del Duque?",
    175: "¿De qué calle formaba parte antes la Calle Cuna?",
    176: "¿Qué lugar ocupa Medina Sidonia por extensión entre los términos municipales de la provincia de Cádiz?",
    178: "¿Sobre qué se construyó la Iglesia de Santa María la Mayor la Coronada?",
    179: "¿Qué se levanta hoy en el solar de la antigua ermita de la Consolación?",
    180: "¿Qué municipio de la Comarca de La Janda, situado entre Jerez de la Frontera y Alcalá de los Gazules, no limita con Medina Sidonia?",
    181: "¿A qué barrio pertenece la Calle Consolación?",
    182: "¿Cómo se llama el actual Duque de Medina Sidonia?",
    183: "¿Qué había, además de viviendas, en el solar del actual hotel Medina Sidonia (Cabeza del Toro)?",
    184: "¿Qué hay hoy en el solar del antiguo hospital de la Misericordia?",
    185: "¿En qué fecha otorgó el rey Juan II de Castilla el ducado de Medina Sidonia?",
    186: "¿Qué uso relacionado con las peleas de gallos NO han tenido las Caballerizas del Duque?",
    187: "¿Junto a qué finca estaba la Puerta de Jerez?",
    188: "¿Cómo se llama el camino o carretera que pasa por delante de la Puerta del Sol?",
    189: "¿Cuál fue la única obra impresa de Fray Gerónimo?",
    190: "¿Entre qué siglos se construyó el Arco de Belén?",
    194: "¿Qué puesto ocupa Medina Sidonia por término municipal entre las ciudades de la provincia de Cádiz?",
    197: "¿Qué templo religioso tiene decorada su cúpula con un fresco sobre la vida de San Agustín?",
    203: "¿De quién era seudónimo el Doctor Thebussem?",
    204: "¿Qué otro nombre recibió el Arco de la Pastora?",
    206: "¿Qué asidonense fue miembro de la Real Academia de la Historia y de la Lengua?",
    208: "¿Qué otro nombre recibió la Plaza de España?",
    213: "¿Quién fue el primer duque de Medina Sidonia?",
    214: "¿Qué dos cosas ocupaban el lugar donde actualmente se encuentra el colegio «Nuestra Señora de la Paz» en el siglo XIV?",
    216: "¿Qué nos muestra la Gacetilla Notarial?",
    219: "¿Dónde nació Josefina, madre de Octavio Paz?",
    220: "¿A qué se dedica profesionalmente el actual Duque de Medina Sidonia?",
    221: "¿Por qué se llama así la calle Siñigo?",
    222: "¿A qué barrio pertenece la calle San Antonio?",
    223: "¿En recuerdo de qué se llama Llanete de Herederos?",
    224: "¿Dónde estaba la Casa de los Niños Expósitos?",
    225: "¿Qué había antes en el solar del actual hotel Medina Sidonia (Cabeza del Toro)?",
    226: "¿Por qué se llama así la calle Cervantes?",
    227: "¿Qué es hoy la Puerta de Jerez?",
    230: "¿Quién era Simi Cohen?",
    234: "¿A qué siglo pertenece la Iglesia de Santiago el Mayor?",
    235: "¿En qué siglo se construyeron las Caballerizas del Duque?",
    237: "¿Dónde se encuentra este águila?",
    238: "¿Qué iglesia es la que da nombre a la Plaza de Santiago?",
    243: "¿Junto a qué famoso puente se encuentra el puente de los «tres ojos»?",
    248: "¿Qué fuente no está en Medina Sidonia?",
    249: "¿Qué orden religiosa no tuvo convento en Medina Sidonia?",
    250: "¿Quién fue el primer alcalde de la democracia tras la dictadura de Franco?",
    251: "¿Qué municipio costero de la provincia de Cádiz, situado entre Vejer de la Frontera y Tarifa, no limita con Medina Sidonia?",
    252: "¿A qué barrio pertenece la Calle Hoces?",
    253: "¿En qué año se descubrió la Calzada Romana subterránea de la calle Álamo?",
    254: "¿Desde qué siglo se conoce a la Calle Alcázar con ese nombre?",
    255: "¿Junto a qué lugar estaba el Palacio del Duque de Medina Sidonia?",
    256: "¿Quién promovió el Colegio Nuestra Señora de la Paz?",
    257: "¿Por qué se llama así la calle Muro?",
    258: "¿Qué otro título nobiliario ostenta el Duque de Medina Sidonia?",
    259: "¿Qué costeó Don Diego de Iparraguirre con su dinero?",
    260: "¿Entre qué años ocuparon las tropas francesas Medina Sidonia?",
    261: "Según el Dr. Thebussem, ¿cómo se llamaba antes la Calle Tintoreros?",
    262: "¿Qué uso administrativo NO han tenido las Caballerizas del Duque?",
    264: "En la portada principal de la Iglesia Mayor hay estatuas de San Pedro y de San Pablo. ¿De qué material están talladas?",
    265: "¿Dónde estaba la Casa del Pueblo o sede de la Agrupación Local Socialista?",
    268: "¿Por qué se llama así la Plaza de la Pastora?",
    269: "¿Cómo se llamaba el Primer Duque de Medina Sidonia?",
    271: "¿En qué año llegó el agua corriente a Medina Sidonia?",
    272: "¿Dónde se celebraba el mercado semanal otorgado por Alfonso X en 1268?",
    274: "¿Qué ilustre asidonense llegó en 1817 a Capitán general de la Armada?",
    282: "¿Qué célebre rey medieval trajo la importante virgen de alabastro sita en la Iglesia Mayor?",
    283: "¿De qué época datan los primeros asentamientos en el municipio?",
    286: "¿Quién conquistó la ciudad en el año 712?",
    289: "¿Qué se ha encontrado en la calzada romana de Medina Sidonia?",
    293: "¿Dónde se situaba el foro de la ciudad de Medina Sidonia en época romana?",
    297: "¿Qué período ocuparon las tropas napoleónicas Medina Sidonia?",
    298: "¿Quién fue Maripérez, que da nombre a la calle Cuesta de Maripérez?",
    299: "¿Cómo se llama la ermita situada a las afueras de Medina Sidonia?",
    303: "¿Qué iglesia es la de la Plaza de la Iglesia Mayor?",
    304: "¿Qué era la torre cilíndrica de mampostería que se conserva en lo alto del cerro del Castillo?",
    305: "¿Cómo se llama la fuente pública que nace al pie de la muralla de la Salada, junto al Arco de la Pastora?",
    307: "¿En qué iglesia encontramos la estatua de la portada principal?",
    308: "¿Qué monumento se encuentra en la Plaza de Santiago?",
    310: "¿En qué iglesia se encuentra la imagen del Nazareno?",
    314: "¿Qué ciudad de la provincia de Cádiz está al norte de Medina Sidonia?",
    318: "¿Junto a qué iglesia se encuentra el instituto I.E.S. San Juan de Dios?",
    320: "¿Dónde se encuentra el ayuntamiento de Medina Sidonia?",
    321: "¿Por qué recibe La Alameda ese nombre?",
    325: "¿Qué dulce típico es el más conocido de Medina Sidonia?",
    326: "¿En qué dos lugares de Medina se quema la Bruja Piti?",
    327: "¿Dónde se encuentra la Biblioteca Pública Municipal?",
    329: "¿Qué atractivo de la costa le falta a Medina Sidonia?",
    330: "¿Qué nombre recibe la fuente pública que nace al pie de la muralla de la Salada, junto al Arco de la Pastora?",
    331: "¿Cuántos colegios hay en Medina Sidonia contando el de la pedanía de San José de Malcocinado?",
    333: "¿Qué colegio tiene el sobrenombre de «Las Monjas»?",
    335: "¿De qué cultura es típico el alfajor?",
    337: "El número de muertes por la epidemia conocida como «La Peste» fue escaso en Medina Sidonia. ¿A quién o quiénes dieron las gracias los asidonenses?",
    340: "¿Qué reina consorte de Castilla estuvo encerrada en una torre de Medina por orden de su esposo el rey Pedro I?",
    341: "¿Qué arco de la muralla es el más antiguo?",
    344: "¿Qué barrio de Medina fue desalojado por movimientos de tierra?",
    345: "¿Cuál es el término municipal más grande de la provincia de Cádiz?",
    346: "¿Con qué sobrenombre es conocida la ciudad de Medina Sidonia?",
    350: "¿Cómo se llama el cerro situado detrás del Ambulatorio?",
    351: "¿Por qué es conocida Medina Sidonia?",
    352: "¿Qué virgen es la Patrona de Medina Sidonia?",
    359: "¿Dónde se refleja el máximo exponente de la arquitectura religiosa de Medina Sidonia?",
    360: "¿Hacia qué imagen había gran devoción en Medina Sidonia?",
    366: "¿Por qué la Puerta del Sol recibe ese nombre?",
    368: "¿Qué salió a la luz tras las obras en el Arco de la Pastora en 1990?",
    370: "¿Dónde se situaba el antiguo Arco de Belén de Medina Sidonia?",
    371: "¿En qué siglo se empezó a usar el actual edificio del ayuntamiento?",
    373: "¿Cuál es el clima característico de Medina Sidonia?",
    382: "Estamos en unas galerías subterráneas de época romana bajo el castillo. ¿En qué lugar de Medina estamos?",
    383: "¿En qué lugar de Medina se encuentra el banco que aparece en la imagen original de esta pregunta?",
    384: "¿Desde qué lugar se pueden ver las vistas del castillo y del cerro?",
    385: "¿Qué lugar de Medina está más cerca de la Biblioteca Pública Municipal?",
    386: "¿De qué época es el Arco de la Pastora?",
    390: "¿Cómo se llama la plaza situada detrás del Ayuntamiento?",
    391: "¿En qué calle termina la Calle Espíritu Santo, que empieza en la Calle Álamo?",
    392: "¿Con qué calle une la Calle Cigarra a la Calle Rubiales?",
}

AJUSTES_SIN_OPCIONES = {
    4: {
        "pista": "Descarta «Puebla de Mujeres» y «El día que nací yo»: la película de 1989 no se rodó en Medina.",
        "pista2": "La respuesta es «Las cosas del querer».",
    },
    9: {
        "respuestas": ["La iglesia de la Victoria", "Iglesia de la Victoria", "En la iglesia de la Victoria", "actual Iglesia de la Victoria"],
        "canonica": "La iglesia de la Victoria",
        "pista": "Se trasladó a la iglesia de la Victoria.",
        "pista2": "La respuesta incluye «Victoria».",
    },
    22: {
        "pista": "No queda ninguno: el palacio ducal fue destruido.",
        "pista2": "La respuesta empieza por «No» y menciona que fue destruido.",
    },
    40: {
        "respuestas": ["Vigésimo segundo", "22", "22º", "22.º"],
        "pista2": "La respuesta es «vigésimo segundo» (también vale «22»).",
    },
    43: {
        "respuestas": ["500 kilómetros cuadrados", "500 km2", "500 km²", "500"],
        "pista": "Descarta 50 y 250 kilómetros cuadrados: ronda los 500.",
        "pista2": "La respuesta es 500 kilómetros cuadrados (también vale «500 km²»).",
    },
    44: {
        "respuestas": ["de poco más de doscientos metros", "poco más de doscientos metros", "más de doscientos metros"],
        "pista": "Descarta cien y trescientos metros: es de poco más de doscientos.",
        "pista2": "La respuesta incluye «doscientos metros».",
    },
    49: {
        "respuestas": ["es de 633 metros", "633 metros", "de 633 metros"],
        "pista": "Descarta 266 y 339 metros: es de 633 metros.",
        "pista2": "La respuesta es 633 metros.",
    },
    50: {
        "respuestas": ["Alcalde de Medina Sidonia", "Alcalde"],
        "pista": "Descarta ganadero y sacerdote: fue alcalde de Medina Sidonia.",
        "pista2": "La respuesta es «alcalde de Medina Sidonia» (también vale «alcalde»).",
    },
    60: {
        "respuestas": ["Sobrino del Vicario Martínez", "Sobrino del Vicario", "Sobrino"],
        "pista": "Era sobrino del Vicario Martínez.",
        "pista2": "La respuesta es «sobrino del Vicario Martínez» (también vale «sobrino»).",
    },
    61: {
        "respuestas": ["En ninguno, no existe", "En ninguno", "No existe", "En ningún barrio, no existe"],
        "pista": "Oficialmente no existe la calle Ancha: no está en ningún barrio.",
        "pista2": "La respuesta es «en ninguno, no existe» (también vale «no existe»).",
    },
    73: {
        "pista": "No es ninguna de las dos frases latinas famosas: la inscripción empieza por «Lepero».",
    },
    123: {
        "respuestas": ["Un Almirante de la Armada Española", "Almirante de la Armada Española", "Un almirante", "Almirante"],
        "pista": "Fue un almirante de la Armada Española.",
        "pista2": "La respuesta incluye «almirante».",
    },
    151: {
        "respuestas": ["el cuarto de más población", "cuarto de más población", "el cuarto", "cuarto"],
        "pista": "Descarta el segundo y el tercero: es el cuarto de más población.",
        "pista2": "La respuesta es «el cuarto de más población» (también vale «cuarto»).",
    },
    154: {
        "respuestas": ["Barroco", "Obra barroca", "Es una obra barroca", "Barroca"],
        "canonica": "Barroco",
        "pista": "Es una obra barroca: descarta el mudéjar y el gótico renacentista.",
        "pista2": "La respuesta es «barroco» (también vale «obra barroca»).",
    },
    165: {
        "respuestas": ["Comisario de la Inquisición", "Era comisario de la Inquisición", "Comisario"],
        "canonica": "Comisario de la Inquisición",
        "pista": "Era comisario de la Inquisición: descarta que fuera hacendado o marino.",
        "pista2": "La respuesta incluye «comisario de la Inquisición».",
    },
    171: {
        "respuestas": ["Una virgen de alabastro", "Virgen de alabastro", "De alabastro", "Alabastro", "Es una virgen realizada en alabastro"],
        "canonica": "Una virgen de alabastro",
        "pista": "Está realizada en alabastro: descarta el granito y el mármol.",
        "pista2": "La respuesta incluye «alabastro».",
    },
    172: {
        "respuestas": ["Más de trescientos años", "De más de trescientos años", "Trescientos años"],
        "canonica": "Más de trescientos años",
        "pista": "Tiene más de trescientos años: descarta menos de 50 o que no exista.",
        "pista2": "La respuesta incluye «trescientos años».",
    },
    176: {
        "respuestas": ["Tercero más grande", "El tercero más grande", "Tercero", "3º", "3"],
        "canonica": "Tercero más grande",
        "pista": "Descarta el segundo y el cuarto: es el tercero más grande.",
        "pista2": "La respuesta es «tercero más grande» (también vale «tercero»).",
    },
    187: {
        "respuestas": ["a la finca del Cristo de la Sangre", "la finca del Cristo de la Sangre", "finca del Cristo de la Sangre"],
        "pista": "Estaba junto a la finca del Cristo de la Sangre.",
        "pista2": "La respuesta incluye «Cristo de la Sangre».",
    },
    188: {
        "respuestas": ["Avenida de la Sierra", "La avenida de la Sierra", "Se llama avenida de la Sierra"],
        "canonica": "Avenida de la Sierra",
        "pista": "Descarta Santa Ana y Cartuja: es la avenida de la Sierra.",
        "pista2": "La respuesta incluye «Sierra».",
    },
    190: {
        "respuestas": ["Siglos X-XIII", "S.X-S.XIII", "S. X-S. XIII", "siglo X al XIII", "siglos X al XIII", "Entre los siglos X y XIII", "Siglos X y XIII"],
    },
    214: {
        "respuestas": [["ermita", "hospital"], "Ambas son correctas", "Ambas", "Las dos", "Ambas cosas"],
        "canonica": "Una ermita y un hospital",
        "pista": "En ese solar había una ermita y un hospital: las dos cosas.",
        "pista2": "La respuesta menciona «ermita» y «hospital».",
    },
    219: {
        "respuestas": ["No se sabe dónde nació", "No se sabe", "No se conoce"],
        "pista": "No se sabe dónde nació: descarta Medina Sidonia y Tijuana.",
    },
    220: {
        "respuestas": ["profesor de Historia", "Es profesor de Historia"],
    },
    259: {
        "pista": "Descarta el convento de San Cristóbal y el hospital del Amor de Dios: fue el convento de Jesús, María y José.",
        "pista2": "La respuesta incluye «Jesús, María y José».",
    },
    260: {
        "pista": "Fue entre 1810 y 1812: descarta los otros dos períodos.",
    },
    264: {
        "respuestas": ["Mármol de Carrara", "Mármol de carrara", "Talladas en mármol de Carrara", "De mármol de Carrara"],
        "canonica": "Mármol de Carrara",
        "pista": "Están talladas en mármol de Carrara: descarta el granito y el alabastro.",
        "pista2": "La respuesta incluye «mármol de Carrara».",
    },
    371: {
        "respuestas": ["Siglo XVIII", "XVIII", "En el siglo XVIII", "El siglo XVIII", "Siglo 18", "18"],
        "canonica": "Siglo XVIII",
        "pista": "El edificio empezó a construirse en 1673 y se empezó a usar en el siglo XVIII.",
        "pista2": "La respuesta es «siglo XVIII» (también vale «XVIII»).",
        "descartes": ["Siglo XVII", "Siglo XIX", "Siglo XX"],
    },
    320: {
        "pista": "Está en la plaza principal, presidida por el propio Ayuntamiento. Es la Plaza de España.",
    },
    326: {
        "respuestas": [["alameda", "plaza", "españa"], "En ambas", "Ambas", "Las dos", "Ambas son correctas"],
        "canonica": "En la alameda y en la Plaza de España",
        "pista": "Se quema en los dos lugares: en la alameda y en la Plaza de España.",
        "pista2": "La respuesta menciona la alameda y la Plaza de España.",
    },
    329: {
        "respuestas": ["Playas", "Playa", "No tiene playas"],
        "pista": "Medina Sidonia no tiene playas, aunque sí monumentos y biblioteca.",
        "pista2": "La respuesta es «playas».",
    },
    331: {
        "respuestas": ["5", "cinco"],
        "canonica": "5",
        "pista": "No son cuatro: hay que contar también el colegio de la pedanía de San José de Malcocinado.",
        "pista2": "La respuesta es 5 (o «cinco»).",
        "descartes": ["4", "cuatro", "6", "seis"],
    },
    382: {
        "pista": "Estamos en las cloacas romanas, bajo el castillo.",
    },
    383: {
        "pista": "El banco de la imagen original está en El Caminillo.",
    },
}

for _id, _pregunta in SIN_OPCIONES.items():
    OVERRIDES.setdefault(_id, {})["pregunta"] = _pregunta
for _id, _ajuste in AJUSTES_SIN_OPCIONES.items():
    OVERRIDES.setdefault(_id, {}).update(_ajuste)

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
    if text.endswith("?") and not text.startswith("¿") and "¿" not in text:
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


LEADING = re.compile(r"^(?:(?:en|por|a|de)\s+(?:la|el|los|las)\s+|(?:en|por|a|de|del|al)\s+|(?:la|el|los|las|un|una|unos|unas|siglo|siglos|ano)\s+)+", re.I)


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
            "descartes": override.get("descartes", [w for w in wrong if w]),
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
