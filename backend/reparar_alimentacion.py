
from pathlib import Path
import ast
import re
import shutil

# ============================================================
# BOVIMEC V2 - REPARACION COMPLETA DE ALIMENTACION
# ============================================================

raiz = Path(__file__).resolve().parent

archivo_schema = raiz / "config" / "schema.py"
archivo_alimentos = raiz / "alimentacion" / "graphql_v2.py"

# Verificar que existan ambos archivos.

for archivo in (archivo_schema, archivo_alimentos):
    if not archivo.is_file():
        raise SystemExit(
            f"ERROR: No se encontró el archivo: {archivo}"
        )

schema = archivo_schema.read_text(encoding="utf-8-sig")
alimentos = archivo_alimentos.read_text(encoding="utf-8-sig")


# ============================================================
# 1. CORREGIR QUERY Y MUTATION
# ============================================================

importacion = (
    "from alimentacion.graphql_v2 import (\n"
    "    ConsultasAlimentacionV2,\n"
    "    MutacionesAlimentacionV2,\n"
    ")\n"
)

if "from alimentacion.graphql_v2 import" not in schema:
    schema = importacion + "\n" + schema


for clase, dependencia in (
    ("Query", "ConsultasAlimentacionV2"),
    ("Mutation", "MutacionesAlimentacionV2"),
):
    patron = re.compile(
        rf"(?m)^(class {clase}\(\n)(.*?)(^\):)",
        re.DOTALL,
    )

    coincidencias = list(patron.finditer(schema))

    if len(coincidencias) != 1:
        raise SystemExit(
            f"ERROR: Se esperaba una clase {clase}. "
            f"Se encontraron {len(coincidencias)}."
        )

    def agregar_herencia(coincidencia, nombre=dependencia):
        bases = coincidencia.group(2)

        if not re.search(
            rf"(?m)^\s*{nombre}\s*,?\s*$",
            bases,
        ):
            bases += f"    {nombre},\n"

        return (
            coincidencia.group(1)
            + bases
            + coincidencia.group(3)
        )

    schema = patron.sub(
        agregar_herencia,
        schema,
        count=1,
    )


# ============================================================
# 2. CORREGIR ARGUMENTOS DE RESULTADOALIMENTACIONV2
# ============================================================

arbol = ast.parse(alimentos)
lineas = alimentos.splitlines(keepends=True)

inicios = [0]

for linea in lineas:
    inicios.append(inicios[-1] + len(linea))


def posicion(nodo):
    return inicios[nodo.lineno - 1] + nodo.col_offset


inserciones = []

for nodo in ast.walk(arbol):
    if (
        isinstance(nodo, ast.Call)
        and isinstance(nodo.func, ast.Name)
        and nodo.func.id == "ResultadoAlimentacionV2"
        and len(nodo.args) == 2
        and not nodo.keywords
    ):
        inserciones.extend([
            (posicion(nodo.args[0]), "exito="),
            (posicion(nodo.args[1]), "mensaje="),
        ])

for indice, prefijo in sorted(inserciones, reverse=True):
    alimentos = (
        alimentos[:indice]
        + prefijo
        + alimentos[indice:]
    )


# ============================================================
# 3. VALIDAR ALIMENTOS DUPLICADOS
# ============================================================

arbol = ast.parse(alimentos)

clases = [
    nodo
    for nodo in arbol.body
    if (
        isinstance(nodo, ast.ClassDef)
        and nodo.name == "MutacionesAlimentacionV2"
    )
]

if len(clases) != 1:
    raise SystemExit(
        "ERROR: No se encontró MutacionesAlimentacionV2."
    )

crear = next(
    (
        nodo
        for nodo in clases[0].body
        if (
            isinstance(nodo, ast.FunctionDef)
            and nodo.name == "crear_alimento_v2"
        )
    ),
    None,
)

if crear is None:
    raise SystemExit(
        "ERROR: No se encontró crear_alimento_v2."
    )

segmento = ast.get_source_segment(alimentos, crear) or ""

if "nombre__iexact=nombre" not in segmento:
    bloque = (
        "        if Alimento.objects.filter("
        "nombre__iexact=nombre).exists():\n"
        "            return ResultadoAlimentacionV2(\n"
        "                exito=False,\n"
        "                mensaje='Ese alimento ya existe. "
        "Selecciónalo para registrar una entrada.',\n"
        "            )\n\n"
    )

    intento = next(
        (
            nodo
            for nodo in crear.body
            if isinstance(nodo, ast.Try)
        ),
        None,
    )

    if intento is None:
        raise SystemExit(
            "ERROR: No se encontró el bloque de registro."
        )

    lineas = alimentos.splitlines(keepends=True)
    lineas.insert(intento.lineno - 1, bloque)

    alimentos = "".join(lineas)


# ============================================================
# 4. MOSTRAR MENSAJE AMIGABLE AL DETECTAR DUPLICADOS
# ============================================================

arbol = ast.parse(alimentos)

auxiliar = next(
    (
        nodo
        for nodo in arbol.body
        if (
            isinstance(nodo, ast.FunctionDef)
            and nodo.name == "_resultado_error"
        )
    ),
    None,
)

if auxiliar is None:
    raise SystemExit(
        "ERROR: No se encontró _resultado_error."
    )

segmento = ast.get_source_segment(alimentos, auxiliar) or ""

if "alimento_nombre_ci_unico" not in segmento:
    bloque = (
        "    if any('alimento_nombre_ci_unico' in str(m) "
        "for m in error.messages):\n"
        "        return ResultadoAlimentacionV2(\n"
        "            exito=False,\n"
        "            mensaje='Ese alimento ya existe. "
        "Selecciónalo en Bodega.',\n"
        "        )\n\n"
    )

    retorno = next(
        (
            nodo
            for nodo in auxiliar.body
            if isinstance(nodo, ast.Return)
        ),
        None,
    )

    if retorno is None:
        raise SystemExit(
            "ERROR: No se encontró el resultado de error."
        )

    lineas = alimentos.splitlines(keepends=True)
    lineas.insert(retorno.lineno - 1, bloque)

    alimentos = "".join(lineas)


# ============================================================
# 5. VALIDAR SINTAXIS ANTES DE MODIFICAR LOS ARCHIVOS
# ============================================================

compile(schema, str(archivo_schema), "exec")
compile(alimentos, str(archivo_alimentos), "exec")


# ============================================================
# 6. HACER RESPALDOS AUTOMATICOS
# ============================================================

for archivo in (archivo_schema, archivo_alimentos):
    respaldo = archivo.with_name(
        archivo.name + ".bak_alimentacion"
    )

    if not respaldo.exists():
        shutil.copy2(archivo, respaldo)


# ============================================================
# 7. APLICAR CORRECCIONES
# ============================================================

archivo_schema.write_text(
    schema,
    encoding="utf-8",
)

archivo_alimentos.write_text(
    alimentos,
    encoding="utf-8",
)


print("=" * 55)
print("BOVIMEC V2 - CORRECCION FINALIZADA")
print("=" * 55)
print("OK - Query incluye consultas de Alimentacion.")
print("OK - Mutation incluye operaciones de Alimentacion.")
print("OK - Resultados Strawberry corregidos.")
print("OK - Validacion de alimentos duplicados corregida.")
print("OK - Respaldos creados.")
print("No se modifico ninguna tabla de PostgreSQL.")
print("=" * 55)
