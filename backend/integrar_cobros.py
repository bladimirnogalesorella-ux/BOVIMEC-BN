
import ast
import re
from pathlib import Path

# BOVIMEC-V2
# Integrar consultas y mutaciones de cobros.

archivo = Path("config/schema.py")
modulo = Path("comercial/cobros_lote_graphql_v2.py")

if not archivo.exists() or not modulo.exists():
    raise SystemExit(
        "ERROR: Falta schema.py o cobros_lote_graphql_v2.py"
    )

original = archivo.read_text(encoding="utf-8-sig")
contenido = original

clases = {
    "Query": "ConsultasCobrosLoteV2",
    "Mutation": "MutacionesCobrosLoteV2",
}

# Verificar las clases principales.
arbol = ast.parse(contenido)

for nombre in clases:
    encontradas = [
        nodo for nodo in arbol.body
        if isinstance(nodo, ast.ClassDef)
        and nodo.name == nombre
    ]

    if len(encontradas) != 1:
        raise SystemExit(
            f"ERROR: No se encontró una única clase {nombre}"
        )

# Agregar las herencias faltantes.
for nombre, mixin in clases.items():

    arbol = ast.parse(contenido)

    clase = next(
        nodo for nodo in arbol.body
        if isinstance(nodo, ast.ClassDef)
        and nodo.name == nombre
    )

    existe = any(
        isinstance(base, ast.Name)
        and base.id == mixin
        for base in clase.bases
    )

    if existe:
        print(f"OK: {nombre} ya contiene {mixin}")
        continue

    patron = rf"(?m)^class\s+{nombre}\s*\("
    coincidencia = re.search(patron, contenido)

    if coincidencia:
        posicion = coincidencia.end()

        contenido = (
            contenido[:posicion]
            + f"\n    {mixin},"
            + contenido[posicion:]
        )
    else:
        patron = rf"(?m)^class\s+{nombre}\s*:"

        contenido, cantidad = re.subn(
            patron,
            f"class {nombre}({mixin}):",
            contenido,
            count=1,
        )

        if cantidad != 1:
            raise SystemExit(
                f"ERROR: No se pudo integrar {nombre}"
            )

    print(f"AGREGADO: {nombre} -> {mixin}")

# Revisar los imports.
arbol = ast.parse(contenido)

faltantes = []

for mixin in clases.values():
    existe = any(
        isinstance(nodo, ast.ImportFrom)
        and nodo.module == "comercial.cobros_lote_graphql_v2"
        and any(
            alias.name == mixin
            and alias.asname in (None, mixin)
            for alias in nodo.names
        )
        for nodo in arbol.body
    )

    if not existe:
        faltantes.append(mixin)

if faltantes:

    importacion = (
        "from comercial.cobros_lote_graphql_v2 import (\n"
        + "".join(
            f"    {nombre},\n"
            for nombre in faltantes
        )
        + ")\n\n"
    )

    clase_query = next(
        nodo for nodo in arbol.body
        if isinstance(nodo, ast.ClassDef)
        and nodo.name == "Query"
    )

    primera_linea = min(
        [clase_query.lineno]
        + [
            decorador.lineno
            for decorador in clase_query.decorator_list
        ]
    )

    lineas = contenido.splitlines(keepends=True)
    lineas.insert(primera_linea - 1, importacion)

    contenido = "".join(lineas)

    print("AGREGADO: import de Cobros")

# Comprobar que el código tenga sintaxis válida.
ast.parse(contenido)
compile(contenido, str(archivo), "exec")

if contenido != original:

    respaldo = Path("config/schema.py.bak_antes_cobros")

    if not respaldo.exists():
        respaldo.write_bytes(archivo.read_bytes())

    archivo.write_text(
        contenido,
        encoding="utf-8",
    )

    print("Respaldo creado:", respaldo)
    print("OK: schema.py actualizado.")
else:
    print("OK: Las conexiones ya estaban agregadas.")

print("INTEGRACIÓN FINALIZADA")
