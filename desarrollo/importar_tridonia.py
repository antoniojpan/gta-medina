"""Extrae las preguntas originales de TrivialMedina.xlsx sin modificar el libro.

El libro original se conserva como referencia en `antiguo tridonia/`. Este
script genera una fuente de trabajo con el identificador de fila original,
el enunciado, la respuesta correcta, la dificultad y las marcas de revisión.
"""
import hashlib
import json
import re
import unicodedata
from collections import defaultdict
from pathlib import Path

import openpyxl

HERE = Path(__file__).resolve().parent
SOURCE = HERE.parent / "antiguo tridonia" / "TrivialMedina.xlsx"
OUTPUT = HERE / "tridonia_original.json"

# Fórmulas que solo se entienden mirando las opciones originales o que
# preguntan por una negación. Se revisarán a mano antes de publicar.
OPTION_DEPENDENT = re.compile(
    r"(cual de (las|estas|estos)|cual de las|de las siguientes|de estos|"
    r"de estas|no fue|no han|no tiene|no pertenece|no esta|no se ve|"
    r"no es|que uso no|cual no|siguiente imagen|esta foto|la foto|"
    r"que monumento no|ninguna|excepto|salvo)",
    re.I,
)
TRUNCATED = re.compile(
    r"(^[^¿]*$|se llama asi por$|^donde |^en que |^cual |^que |^quien |"
    r"^como |^cuando |^cuanto )",
    re.I,
)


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


def main():
    if not SOURCE.exists():
        raise SystemExit(f"No existe el libro original: {SOURCE}")
    original = SOURCE.read_bytes()
    sha = hashlib.sha256(original).hexdigest()
    workbook = openpyxl.load_workbook(SOURCE, data_only=True, read_only=True)
    sheet = workbook.active
    rows = list(sheet.iter_rows(min_row=1, values_only=True))
    header = [clean(cell) for cell in rows[0]]
    expected = ["enunciado", "respuesta1", "respuesta2", "respuesta3",
                "correcto", "dificultad", "imagen", "autorfoto"]
    if header[:8] != expected:
        raise SystemExit(f"Cabeceras inesperadas: {header}")

    questions = []
    duplicate_groups = defaultdict(list)
    for row_number, row in enumerate(rows[1:], start=2):
        if not any(cell not in (None, "") for cell in row[:8]):
            continue
        row = tuple(row) + (None,) * max(0, 8 - len(row))
        question = clean(row[0])
        options = [clean(row[1]), clean(row[2]), clean(row[3])]
        try:
            correct_index = int(row[4])
        except (TypeError, ValueError):
            raise SystemExit(f"Fila {row_number}: correcto inválido {row[4]!r}")
        if correct_index not in (1, 2, 3):
            raise SystemExit(f"Fila {row_number}: correcto fuera de rango {correct_index!r}")
        answer = options[correct_index - 1]
        if not question or not answer:
            raise SystemExit(f"Fila {row_number}: pregunta o respuesta vacía")
        difficulty = int(row[5]) if row[5] not in (None, "") else None
        image = clean(row[6]) or None
        author = clean(row[7]) or None
        flags = []
        folded = fold(question)
        if OPTION_DEPENDENT.search(question):
            flags.append("opcion_dependiente")
        if not question.rstrip().endswith("?") or TRUNCATED.search(question):
            flags.append("redaccion")
        if re.fullmatch(r"\d+(?:[.,]\d+)?", answer):
            flags.append("numerica")
        if re.search(r"(,|;|\by\b|\bentre\b.*\by\b)", answer, re.I):
            flags.append("compuesta")
        if len(answer) > 35:
            flags.append("larga")
        if image:
            flags.append("imagen")
        item = {
            "id": row_number,
            "enunciado": question,
            "respuesta": answer,
            "dificultad": difficulty,
            "imagen": image,
            "autorfoto": author,
            "flags": flags,
        }
        questions.append(item)
        duplicate_groups[folded].append(row_number)

    for group in duplicate_groups.values():
        if len(group) > 1:
            first = group[0]
            for row_number in group:
                item = next(q for q in questions if q["id"] == row_number)
                item["flags"].append("duplicada")
                if row_number != first:
                    item["duplicado_de"] = first

    payload = {
        "fuente": {
            "archivo": "antiguo tridonia/TrivialMedina.xlsx",
            "sha256": sha,
            "preguntas": len(questions),
            "columnas_originales": header,
        },
        "preguntas": questions,
    }
    OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n")
    assert SOURCE.read_bytes() == original, "El libro original no debe modificarse"
    counts = defaultdict(int)
    for item in questions:
        for flag in item["flags"]:
            counts[flag] += 1
    print(f"{len(questions)} preguntas extraídas en {OUTPUT.name}")
    print("sha256 original:", sha)
    print("marcas:", dict(sorted(counts.items())))
    grouped = defaultdict(list)
    for item in questions:
        for flag in item["flags"]:
            grouped[flag].append(item["id"])
    for flag, ids in sorted(grouped.items()):
        print(f"  {flag}: {ids}")


if __name__ == "__main__":
    main()
