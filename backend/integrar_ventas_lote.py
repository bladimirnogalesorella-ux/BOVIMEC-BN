
import ast
import re
from pathlib import Path

# ==========================================
# BOVIMEC-V2
# REPARAR CONSULTA DE VENTAS POR LOTE
# ==========================================

archivo = Path("config/schema.py")
modulo = Path(
    "comercial/ventas_lote_graphql_v2.py"
)

nombre_modulo = "comercial.ventas_lote_graphql_v2"
nombre_clase = "ConsultasVentasLoteV2"

if not archivo.is_file():
    raise SystemExit(
        "ERROR: No existe config/schema.py"
    )

if not modulo.is_file():
    raise SystemExit(
        "ERROR: No existe "
        "comercial/ventas_lote_graphql_v2.py"
    )

original = archivo.read_text(
    encoding="utf-8-sig"
)

contenido = original

arbol = ast.parse(contenido)

queries = [
    nodo
    for nodo in arbol.body
    if isinstance(nodo, ast.ClassDef)
    and nodo.name == "Query"
]

if len(queries) != 1:
    raise SystemExit(
        "ERROR: No se encontró una única clase Query."
    )

query = queries[0]

# ==========================================
# 1. REVISAR HERENCIA DE QUERY
# ==========================================

heredado = any(
    isinstance(base, ast.Name)
    and base.id == nombre_clase
    for base in query.bases
)

if not heredado:

    patron = re.compile(
        r"(?m)^class[ \t]+Query[ \t]*\("
    )

    coincidencia = patron.search(contenido)

    if coincidencia:

        posicion = coincidencia.end()

        contenido = (
            contenido[:posicion]
            + f"\n    {nombre_clase},"
            + contenido[posicion:]
        )

    else:

        contenido, cantidad = re.subn(
            r"(?m)^class[ \t]+Query[ \t]*:",
            f"class Query({nombre_clase}):",
            contenido,
            count=1,
        )

        if cantidad != 1:
            raise SystemExit(
                "ERROR: No se pudo modificar Query."
            )

    print(
        "AGREGADA HERENCIA:",
        nombre_clase,
    )

else:
    print(
        "OK: Query ya incluye",
        nombre_clase,
    )

# ==========================================
# 2. REVISAR IMPORT
# ==========================================

arbol = ast.parse(contenido)

importado = any(
    isinstance(nodo, ast.ImportFrom)
    and nodo.module == nombre_modulo
    and any(
        alias.name == nombre_clase
        and alias.asname in (None, nombre_clase)
        for alias in nodo.names
    )
    for nodo in arbol.body
)

if not importado:

    query = next(
        nodo
        for nodo in arbol.body
        if isinstance(nodo, ast.ClassDef)
        and nodo.name == "Query"
    )

    linea = min(
        [query.lineno]
        + [
            decorador.lineno
            for decorador in query.decorator_list
        ]
    )

    lineas = contenido.splitlines(
        keepends=True
    )

    lineas.insert(
        linea - 1,
        (
            f"from {nombre_modulo} "
            f"import {nombre_clase}\n\n"
        ),
    )

    contenido = "".join(lineas)

    print("AGREGADO IMPORT DE VENTAS")

else:
    print("OK: El import ya existe.")

# ==========================================
# 3. VALIDAR SINTAXIS
# ==========================================

ast.parse(contenido)

compile(
    contenido,
    str(archivo),
    "exec",
)

# ==========================================
# 4. RESPALDAR Y GUARDAR
# ==========================================

if contenido != original:

    respaldo = Path(
        "config/schema.py.bak_antes_ventas_lote"
    )

    if not respaldo.exists():
        respaldo.write_bytes(
            archivo.read_bytes()
        )

    archivo.write_text(
        contenido,
        encoding="utf-8",
    )

    print("RESPALDO:", respaldo)
    print("OK: schema.py guardado correctamente.")

else:
    print("OK: No había cambios pendientes.")

print("INTEGRACION DE VENTAS FINALIZADA")
