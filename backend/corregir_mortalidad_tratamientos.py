
from pathlib import Path
import re

from ganado.models import Ganado


# ============================================
# BOVIMEC-V2
# CORREGIR MORTALIDAD Y TRATAMIENTOS
# ============================================

ARCHIVOS = [
    Path("ganado/mortalidad_graphql_v2.py"),
    Path("ganado/tratamientos_graphql_v2.py"),
]

PATRON = re.compile(
    r"\bGanado\.Estado\.([A-Z][A-Z0-9_]*)\b"
)

# Leer los estados directamente del modelo.
estados_validos = {
    valor
    for valor, descripcion in (
        Ganado._meta.get_field("estado").choices
    )
}

print("=" * 55)
print("BOVIMEC-V2 - REPARAR ESTADOS DEL GANADO")
print("=" * 55)

print("Estados válidos:", estados_validos)

cambios = []
errores = []

for archivo in ARCHIVOS:

    if not archivo.exists():
        errores.append(
            f"No existe: {archivo}"
        )
        continue

    original = archivo.read_text(
        encoding="utf-8-sig"
    )

    coincidencias = list(
        PATRON.finditer(original)
    )

    print("\nARCHIVO:", archivo)
    print(
        "Referencias encontradas:",
        len(coincidencias),
    )

    for coincidencia in coincidencias:
        estado = coincidencia.group(1)

        if estado not in estados_validos:
            errores.append(
                f"{archivo}: estado desconocido {estado}"
            )

    def reemplazar(coincidencia):
        estado = coincidencia.group(1)
        return f'"{estado}"'

    corregido = PATRON.sub(
        reemplazar,
        original,
    )

    # No guardar código con errores de sintaxis.
    compile(
        corregido,
        str(archivo),
        "exec",
    )

    if corregido != original:
        cambios.append(
            (archivo, original, corregido)
        )

# Detenerse si aparecen estados no reconocidos.
if errores:

    print("\nERRORES DETECTADOS:")

    for error in errores:
        print(" -", error)

    raise SystemExit(
        "No se modificaron archivos."
    )

# Crear respaldos antes de modificar.
for archivo, original, corregido in cambios:

    respaldo = archivo.with_name(
        archivo.name + ".bak_corregido"
    )

    if not respaldo.exists():
        respaldo.write_text(
            original,
            encoding="utf-8",
        )

    archivo.write_text(
        corregido,
        encoding="utf-8",
    )

    print("\nCORREGIDO:", archivo)
    print("RESPALDO:", respaldo)

print("\n===================================")
print("ARCHIVOS MODIFICADOS:", len(cambios))

for archivo in ARCHIVOS:

    contenido = archivo.read_text(
        encoding="utf-8"
    )

    restantes = [
        (numero, linea.strip())
        for numero, linea in enumerate(
            contenido.splitlines(),
            start=1,
        )
        if "Ganado.Estado" in linea
    ]

    if restantes:
        print("\nREVISAR REFERENCIAS EN:", archivo)

        for numero, linea in restantes:
            print(numero, linea)
    else:
        print("OK SIN REFERENCIAS:", archivo)

print("\nREPARACION FINALIZADA")
