"""Genera la fuente jugable de preguntas desde el libro maestro preguntas.xlsx.

El libro maestro `preguntas.xlsx` (hoja «preguntas») es la única fuente editable:
contiene las 390 preguntas jugables con sus enunciados, respuestas aceptadas,
descartes, pistas, dificultad, lugar, coordenadas e imagen. La columna `nivel`
alimenta los paquetes del juego y de la versión light (1-9 o «Sin asignar»).
Este script lee el libro, valida los campos y escribe `preguntas.js` (banco
completo) y `nivelesPreguntas.js` (IDs de cada nivel en el orden de la hoja),
que consumen tanto el juego 3D como la versión light a través de
nivelesDatos.js y nivelesLight.js. No se editan a mano: se sobrescriben al
regenerar.

El libro original `antiguo tridonia/TrivialMedina.xlsx` se conserva intacto como
fuente histórica y no lo usa este script.
"""
import json
from pathlib import Path

from openpyxl import load_workbook

HERE = Path(__file__).resolve().parent
SOURCE = HERE / "preguntas.xlsx"
OUTPUT = HERE / "preguntas.js"
NIVELES_OUTPUT = HERE / "nivelesPreguntas.js"
HOJA = "preguntas"

CAMPOS = [
    "nivel",
    "id",
    "pregunta",
    "respuesta_canonica",
    "respuestas",
    "descartes",
    "pista",
    "pista2",
    "dificultad",
    "lugar",
    "coords_x",
    "coords_z",
    "imagen",
    "autorfoto",
]


def texto(valor):
    if valor is None:
        return ""
    if isinstance(valor, float) and valor.is_integer():
        return str(int(valor))
    return str(valor).strip()


def entero(valor, campo, fila):
    if isinstance(valor, bool) or valor is None or texto(valor) == "":
        raise ValueError(f"Fila {fila}: «{campo}» debe ser un número entero")
    if isinstance(valor, (int, float)):
        if isinstance(valor, float) and not valor.is_integer():
            raise ValueError(f"Fila {fila}: «{campo}» debe ser entero (valor: {valor!r})")
        return int(valor)
    try:
        return int(texto(valor))
    except ValueError as exc:
        raise ValueError(f"Fila {fila}: «{campo}» debe ser entero (valor: {valor!r})") from exc


def numero(valor, campo, fila):
    if isinstance(valor, bool) or valor is None or texto(valor) == "":
        raise ValueError(f"Fila {fila}: «{campo}» debe ser un número")
    if isinstance(valor, (int, float)):
        n = valor
    else:
        try:
            n = float(texto(valor).replace(",", "."))
        except ValueError as exc:
            raise ValueError(f"Fila {fila}: «{campo}» debe ser un número (valor: {valor!r})") from exc
    if isinstance(n, float) and n.is_integer():
        return int(n)
    return n


def parsear_respuestas(valor, fila):
    raw = texto(valor)
    if not raw:
        raise ValueError(f"Fila {fila}: «respuestas» no puede estar vacío")
    opciones = []
    for trozo in raw.split("|"):
        alt = trozo.strip()
        if not alt:
            raise ValueError(f"Fila {fila}: hay una alternativa vacía en «respuestas»: {raw!r}")
        if alt.startswith("[") or "]" in alt or "[" in alt:
            if not (alt.startswith("[") and alt.endswith("]")) or alt.count("[") != 1 or alt.count("]") != 1:
                raise ValueError(
                    f"Fila {fila}: usa [parte1+parte2] para una respuesta compuesta o palabra clave: {alt!r}"
                )
            partes = [p.strip() for p in alt[1:-1].split("+")]
            if not partes or any(not p for p in partes):
                raise ValueError(f"Fila {fila}: grupo entre corchetes vacío o con parte vacía: {alt!r}")
            opciones.append(partes)
        else:
            if "+" in alt:
                raise ValueError(
                    f"Fila {fila}: las partes de una respuesta compuesta van entre corchetes: {alt!r} → [{alt}]"
                )
            opciones.append(alt)
    return opciones


def parsear_descartes(valor, fila):
    raw = texto(valor)
    if not raw:
        raise ValueError(f"Fila {fila}: «descartes» no puede estar vacío")
    salida = []
    for trozo in raw.split("|"):
        d = trozo.strip()
        if not d:
            raise ValueError(f"Fila {fila}: hay un descarte vacío en «descartes»: {raw!r}")
        if "[" in d or "]" in d:
            raise ValueError(f"Fila {fila}: «descartes» no usa corchetes: {d!r}")
        salida.append(d)
    return salida


def main():
    if not SOURCE.exists():
        raise SystemExit(f"No existe el libro maestro: {SOURCE}")
    wb = load_workbook(SOURCE, data_only=True, read_only=True)
    if HOJA not in wb.sheetnames:
        raise SystemExit(f"El libro maestro no tiene la hoja «{HOJA}»: {wb.sheetnames}")
    ws = wb[HOJA]
    filas = list(ws.iter_rows(values_only=True))
    if not filas:
        raise SystemExit("La hoja «preguntas» está vacía")
    cabecera = [texto(c) for c in filas[0]]
    while cabecera and cabecera[-1] == "":
        cabecera.pop()
    faltan = [c for c in CAMPOS if c not in cabecera]
    sobran = [c for c in cabecera if c and c not in CAMPOS]
    if faltan or sobran:
        msg = []
        if faltan:
            msg.append("faltan columnas: " + ", ".join(faltan))
        if sobran:
            msg.append("sobran columnas: " + ", ".join(sobran))
        raise SystemExit("Cabecera incorrecta en preguntas.xlsx: " + "; ".join(msg))
    if len(set(cabecera)) != len(cabecera):
        raise SystemExit("Cabecera con columnas duplicadas en preguntas.xlsx")
    idx = {c: cabecera.index(c) for c in CAMPOS}
    items = []
    vistos = set()
    por_nivel = {}
    ids_por_nivel = {}
    sin_asignar = 0
    for n, raw in enumerate(filas[1:], start=2):
        valores = list(raw) + [None] * max(0, len(cabecera) - len(raw))
        if all(texto(v) == "" for v in valores[:len(cabecera)]):
            continue
        get = lambda campo: valores[idx[campo]] if idx[campo] < len(valores) else None
        nivel_txt = texto(get("nivel"))
        if nivel_txt == "" or nivel_txt.lower() == "sin asignar":
            nivel = None
        else:
            nivel = entero(get("nivel"), "nivel", n)
            if nivel < 1:
                raise ValueError(f"Fila {n}: «nivel» debe ser un entero positivo o «Sin asignar» (valor: {nivel_txt!r})")
        if nivel is None:
            sin_asignar += 1
        else:
            por_nivel[nivel] = por_nivel.get(nivel, 0) + 1
        row_id = entero(get("id"), "id", n)
        if row_id in vistos:
            raise ValueError(f"Fila {n}: id duplicado {row_id}")
        vistos.add(row_id)
        if nivel is not None:
            ids_por_nivel.setdefault(nivel, []).append(row_id)
        pregunta = texto(get("pregunta"))
        canonica = texto(get("respuesta_canonica"))
        pista = texto(get("pista"))
        pista2 = texto(get("pista2"))
        lugar = texto(get("lugar"))
        dificultad = entero(get("dificultad"), "dificultad", n)
        if dificultad not in (1, 2, 3, 4):
            raise ValueError(f"Fila {n}: «dificultad» debe estar entre 1 y 4 (valor: {dificultad})")
        for campo, valor in (("pregunta", pregunta), ("respuesta_canonica", canonica),
                             ("pista", pista), ("pista2", pista2), ("lugar", lugar)):
            if not valor:
                raise ValueError(f"Fila {n}: «{campo}» no puede estar vacío")
        coords = [numero(get("coords_x"), "coords_x", n), numero(get("coords_z"), "coords_z", n)]
        imagen = texto(get("imagen")) or None
        autorfoto = texto(get("autorfoto")) or None
        items.append({
            "id": row_id,
            "pregunta": pregunta,
            "respuestas": parsear_respuestas(get("respuestas"), n),
            "pista": pista,
            "pista2": pista2,
            "dificultad": dificultad,
            "lugar": lugar,
            "coords": coords,
            "imagen": imagen,
            "autorfoto": autorfoto,
            "respuesta_canonica": canonica,
            "descartes": parsear_descartes(get("descartes"), n),
        })
    if not items:
        raise SystemExit("No hay preguntas en la hoja «preguntas»")
    items.sort(key=lambda q: (q["dificultad"], q["id"]))
    for order, item in enumerate(items, 1):
        item["orden"] = order
    js = ("// Generado por preparar_preguntas.py desde preguntas.xlsx.\n"
          "// No editar a mano: cambia el libro maestro o preparar_preguntas.py y vuelve a ejecutarlo.\n"
          "export const PREGUNTAS = " + json.dumps(items, ensure_ascii=False, indent=1) + "\n")
    OUTPUT.write_text(js, encoding="utf-8")
    niveles = {n: ids_por_nivel.get(n, []) for n in range(1, 10)}
    for n in sorted(ids_por_nivel):
        if n not in niveles:
            niveles[n] = ids_por_nivel[n]
    niveles_js = ("// Generado por preparar_preguntas.py desde la columna nivel de preguntas.xlsx.\n"
                  "// No editar a mano: cambia el libro maestro o preparar_preguntas.py y vuelve a ejecutarlo.\n"
                  "export const PREGUNTAS_POR_NIVEL = " + json.dumps(niveles, ensure_ascii=False) + "\n")
    NIVELES_OUTPUT.write_text(niveles_js, encoding="utf-8")
    print(f"{len(items)} preguntas jugables generadas en {OUTPUT.name} y {len(niveles)} niveles en {NIVELES_OUTPUT.name}")
    print("por dificultad:", {d: sum(1 for q in items if q["dificultad"] == d) for d in (1, 2, 3, 4)})
    print("por nivel:", dict(sorted(por_nivel.items())), "sin asignar:", sin_asignar)
    print("con imagen localizada:", sum(1 for q in items if q["imagen"]))


if __name__ == "__main__":
    main()
