
import ast
import re
from pathlib import Path

# ============================================
# BOVIMEC V2 - INTEGRAR REPORTES GRAPHQL
# ============================================

archivo = Path("config/schema.py")
modulo = Path("ganado/reportes_graphql_v2.py")

nombre_clase = "ConsultasReportesV2"
nombre_modulo = "ganado.reportes_graphql_v2"

if not archivo.exists():
    raise SystemExit("ERROR: No existe config/schema.py")

if not modulo.exists():
    raise SystemExit(
        "ERROR: No existe ganado/reportes_graphql_v2.py"
    )

contenido = archivo.read_text(encoding="utf-8-sig")
arbol = ast.parse(contenido)

query = [
    nodo
    for nodo in arbol.body
    if isinstance(nodo, ast.ClassDef)
    and nodo.name == "Query"
]

if len(query) != 1:
    raise SystemExit(
        "ERROR: No se encontró una única clase Query."
    )

# 1. Comprobar import existente

importado = any(
    isinstance(nodo, ast.ImportFrom)
    and nodo.module == nombre_modulo
    and any(
        alias.name == nombre_clase
        for alias in nodo.names
    )
    for nodo in arbol.body
)

# 2. Comprobar herencia existente

heredado = any(
    isinstance(base, ast.Name)
    and base.id == nombre_clase
    for base in query[0].bases
)

if importado and heredado:
    print("OK: Reportes ya figura en Query.")
else:
    if not heredado:
        patron = re.compile(
            r"(?m)^class[ \t]+Query[ \t]*\("
        )

        coincidencia = patron.search(contenido)

        if coincidencia:
            posicion = coincidencia.end()

            contenido = (
                contenido[:posicion]
                + "\n    ConsultasReportesV2,\n"
                + contenido[posicion:]
            )
        else:
            patron_simple = re.compile(
                r"(?m)^class[ \t]+Query[ \t]*:"
            )

            if not patron_simple.search(contenido):
                raise SystemExit(
                    "ERROR: No se pudo localizar Query."
                )

            contenido = patron_simple.sub(
                "class Query(ConsultasReportesV2):",
                contenido,
                count=1,
            )

    if not importado:
        arbol_actual = ast.parse(contenido)

        lineas = contenido.splitlines(keepends=True)

        imports = [
            nodo.end_lineno
            for nodo in arbol_actual.body
            if isinstance(nodo, (ast.Import, ast.ImportFrom))
        ]

        posicion = max(imports, default=0)

        lineas.insert(
            posicion,
            f"from {nombre_modulo} import {nombre_clase}\n"
        )

        contenido = "".join(lineas)

    # Validar sintaxis antes de escribir
    ast.parse(contenido)

    respaldo = Path("config/schema.py.bak_reportes")

    if not respaldo.exists():
        respaldo.write_bytes(archivo.read_bytes())

    archivo.write_text(
        contenido,
        encoding="utf-8",
    )

    print("OK: Import y herencia de Query revisados.")
    print("Respaldo:", respaldo)

print("Verificación terminada.")
