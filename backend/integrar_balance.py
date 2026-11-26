
import ast
import re
from pathlib import Path

archivo = Path("config/schema.py")

if not archivo.exists():
    raise SystemExit("ERROR: No existe schema.py")

original = archivo.read_text(encoding="utf-8-sig")
contenido = original

modulo = "finanzas.balance_lote_graphql_v2"
clase = "ConsultasBalanceLoteV2"

arbol = ast.parse(contenido)

queries = [
    nodo for nodo in arbol.body
    if isinstance(nodo, ast.ClassDef)
    and nodo.name == "Query"
]

if len(queries) != 1:
    raise SystemExit(
        "ERROR: No se encontró una única clase Query."
    )

# 1. Revisar si Query ya hereda del balance.
query = queries[0]

heredado = any(
    isinstance(base, ast.Name)
    and base.id == clase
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
            + f"\n    {clase},"
            + contenido[posicion:]
        )
    else:
        contenido, cambios = re.subn(
            r"(?m)^class[ \t]+Query[ \t]*:",
            f"class Query({clase}):",
            contenido,
            count=1,
        )

        if cambios != 1:
            raise SystemExit(
                "ERROR: No se pudo modificar Query."
            )

    print("OK: Herencia del balance agregada.")
else:
    print("OK: La herencia ya estaba presente.")

# 2. Comprobar el import.
arbol = ast.parse(contenido)

importado = any(
    isinstance(nodo, ast.ImportFrom)
    and nodo.module == modulo
    and any(
        alias.name == clase
        and alias.asname in (None, clase)
        for alias in nodo.names
    )
    for nodo in arbol.body
)

if not importado:

    query = next(
        nodo for nodo in arbol.body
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

    lineas = contenido.splitlines(keepends=True)

    lineas.insert(
        linea - 1,
        f"from {modulo} import {clase}\n\n"
    )

    contenido = "".join(lineas)

    print("OK: Import del balance agregado.")
else:
    print("OK: El import ya estaba presente.")

# 3. Validar sintaxis antes de guardar.
ast.parse(contenido)
compile(contenido, str(archivo), "exec")

# 4. Crear respaldo y guardar realmente en disco.
if contenido != original:
    respaldo = Path(
        "config/schema.py.bak_antes_balance"
    )

    if not respaldo.exists():
        respaldo.write_bytes(archivo.read_bytes())

    archivo.write_text(
        contenido,
        encoding="utf-8",
    )

    print("Respaldo:", respaldo)
    print("OK: Cambios guardados en disco.")
else:
    print("OK: No había cambios pendientes.")

print("INTEGRACIÓN DEL BALANCE FINALIZADA")
