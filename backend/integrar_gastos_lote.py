
import ast
import re
from pathlib import Path

# ==================================================
# BOVIMEC V2 - INTEGRACIÓN SEGURA DE GASTOS POR LOTE
# ==================================================

archivo = Path("config/schema.py")
modulo = Path("finanzas/gastos_lote_graphql_v2.py")

nombre_modulo = "finanzas.gastos_lote_graphql_v2"

integraciones = {
    "Query": "ConsultasGastosLoteV2",
    "Mutation": "MutacionesGastosLoteV2",
}

if not archivo.is_file():
    raise SystemExit(
        "ERROR: No se encontró config/schema.py"
    )

if not modulo.is_file():
    raise SystemExit(
        "ERROR: Falta finanzas/gastos_lote_graphql_v2.py"
    )

original = archivo.read_text(encoding="utf-8-sig")
contenido = original

# Analizar estructura real, sin reemplazar
# otras clases ni operaciones GraphQL.

arbol = ast.parse(contenido)

for clase, mixin in integraciones.items():

    declaraciones = [
        nodo
        for nodo in arbol.body
        if isinstance(nodo, ast.ClassDef)
        and nodo.name == clase
    ]

    if len(declaraciones) != 1:
        raise SystemExit(
            f"ERROR: Se esperaba una clase {clase}. "
            f"Encontradas: {len(declaraciones)}"
        )

# Agregar solo las herencias faltantes.

for clase, mixin in integraciones.items():

    arbol_actual = ast.parse(contenido)

    declaracion = next(
        nodo
        for nodo in arbol_actual.body
        if isinstance(nodo, ast.ClassDef)
        and nodo.name == clase
    )

    heredado = any(
        isinstance(base, ast.Name)
        and base.id == mixin
        for base in declaracion.bases
    )

    if heredado:
        print(f"OK: {clase} ya incluye {mixin}")
        continue

    patron = re.compile(
        rf"(?m)^class[ \t]+{clase}[ \t]*\("
    )

    coincidencia = patron.search(contenido)

    if coincidencia:
        posicion = coincidencia.end()

        contenido = (
            contenido[:posicion]
            + f"\n    {mixin},"
            + contenido[posicion:]
        )

    else:
        patron_simple = re.compile(
            rf"(?m)^class[ \t]+{clase}[ \t]*:"
        )

        if not patron_simple.search(contenido):
            raise SystemExit(
                f"ERROR: No se pudo modificar {clase}"
            )

        contenido = patron_simple.sub(
            f"class {clase}({mixin}):",
            contenido,
            count=1,
        )

    print(f"AGREGADO: {clase} -> {mixin}")

# Revisar imports sin duplicarlos.

arbol_actual = ast.parse(contenido)

faltantes = []

for mixin in integraciones.values():

    importado = any(
        isinstance(nodo, ast.ImportFrom)
        and nodo.module == nombre_modulo
        and any(
            alias.name == mixin
            and alias.asname in (None, mixin)
            for alias in nodo.names
        )
        for nodo in arbol_actual.body
    )

    if not importado:
        faltantes.append(mixin)

if faltantes:

    nuevo_import = (
        "from finanzas.gastos_lote_graphql_v2 import (\n"
        + "".join(
            f"    {nombre},\n"
            for nombre in faltantes
        )
        + ")\n"
    )

    # Mantener al principio las importaciones __future__
    # y el posible encabezado del archivo.

    arbol_actual = ast.parse(contenido)
    insertar_despues = 0

    if (
        arbol_actual.body
        and isinstance(arbol_actual.body[0], ast.Expr)
        and isinstance(
            arbol_actual.body[0].value,
            ast.Constant,
        )
        and isinstance(
            arbol_actual.body[0].value.value,
            str,
        )
    ):
        insertar_despues = (
            arbol_actual.body[0].end_lineno
        )

    for nodo in arbol_actual.body:
        if (
            isinstance(nodo, ast.ImportFrom)
            and nodo.module == "__future__"
        ):
            insertar_despues = max(
                insertar_despues,
                nodo.end_lineno,
            )

    lineas = contenido.splitlines(keepends=True)
    lineas.insert(insertar_despues, nuevo_import)

    contenido = "".join(lineas)

    print("AGREGADOS IMPORTS:", ", ".join(faltantes))

# Comprobar sintaxis antes de modificar el archivo.

ast.parse(contenido)
compile(contenido, str(archivo), "exec")

if contenido != original:

    respaldo = Path(
        "config/schema.py.bak_gastos_lote"
    )

    if not respaldo.exists():
        respaldo.write_bytes(archivo.read_bytes())

    archivo.write_text(
        contenido,
        encoding="utf-8",
    )

    print("Respaldo:", respaldo)
    print("OK: Esquema actualizado.")

else:
    print("OK: El esquema ya estaba integrado.")

print("INTEGRACIÓN TERMINADA")
