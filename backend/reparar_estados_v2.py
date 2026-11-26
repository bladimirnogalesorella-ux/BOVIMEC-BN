
from pathlib import Path
import ast
import re

# ==========================================
# BOVIMEC-V2
# REPARAR REFERENCIAS A ESTADOS INEXISTENTES
# ==========================================

ARCHIVOS = [
    Path("ganado/mortalidad_graphql_v2.py"),
    Path("ganado/tratamientos_graphql_v2.py"),
    Path("ganado/conversion_graphql_v2.py"),
    Path("ganado/reportes_graphql_v2.py"),
    Path("comercial/cobros_lote_graphql_v2.py"),
    Path("comercial/ventas_lote_graphql_v2.py"),
    Path("finanzas/balance_lote_graphql_v2.py"),
]

ESTADOS_VALIDOS = {
    "Ganado": {
        "DISPONIBLE",
        "RESERVADO",
        "VENDIDO",
    },
    "Venta": {
        "PENDIENTE",
        "CONFIRMADA",
        "CANCELADA",
    },
}

PATRON = re.compile(
    r"\b(Ganado|Venta)\.Estado\.([A-Za-z_][A-Za-z_0-9]*)\b"
)

cambios = []
desconocidos = []

print("=" * 55)
print("BOVIMEC-V2 - REPARACION DE ESTADOS")
print("=" * 55)

for archivo in ARCHIVOS:

    if not archivo.is_file():
        print("OMITIDO:", archivo)
        continue

    original = archivo.read_text(
        encoding="utf-8-sig"
    )

    coincidencias = list(
        PATRON.finditer(original)
    )

    if not coincidencias:
        print("SIN CAMBIOS:", archivo)
        continue

    def reemplazar(coincidencia):
        modelo = coincidencia.group(1)
        estado = coincidencia.group(2)

        if estado not in ESTADOS_VALIDOS[modelo]:
            desconocidos.append(
                f"{archivo}: {modelo}.Estado.{estado}"
            )
            return coincidencia.group(0)

        return f'"{estado}"'

    corregido = PATRON.sub(
        reemplazar,
        original,
    )

    # Comprobar sintaxis antes de guardar.
    ast.parse(corregido)

    if corregido != original:
        cambios.append(
            (archivo, original, corregido)
        )

# No modificar ningún archivo cuando
# hay estados desconocidos que requieren revisión.

if desconocidos:

    print("\nESTADOS NO RECONOCIDOS:")

    for elemento in desconocidos:
        print(" -", elemento)

    raise SystemExit(
        "\nNo se realizaron cambios. "
        "Revisa los estados indicados."
    )

# Guardar respaldos y aplicar los cambios.

for archivo, original, corregido in cambios:

    respaldo = archivo.with_name(
        archivo.name + ".bak_estados_v2"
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

    for coincidencia in PATRON.finditer(original):
        modelo = coincidencia.group(1)
        estado = coincidencia.group(2)

        print(
            f'  {modelo}.Estado.{estado}'
            f' -> "{estado}"'
        )

print("\nARCHIVOS MODIFICADOS:", len(cambios))
print("REPARACION FINALIZADA")


