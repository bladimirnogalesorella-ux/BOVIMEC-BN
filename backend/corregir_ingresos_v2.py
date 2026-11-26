
from pathlib import Path

# BOVIMEC-V2
# Corregir el estado de Venta en el módulo de cobros.

archivo = Path("comercial/cobros_lote_graphql_v2.py")

if not archivo.is_file():
    raise SystemExit(
        "ERROR: No existe cobros_lote_graphql_v2.py"
    )

original = archivo.read_text(encoding="utf-8-sig")

buscar = "Venta.Estado.CONFIRMADA"
reemplazar = '"CONFIRMADA"'

cantidad = original.count(buscar)

print("Referencias incorrectas encontradas:", cantidad)

if cantidad > 0:
    corregido = original.replace(buscar, reemplazar)

    # Comprobar sintaxis antes de guardar.
    compile(corregido, str(archivo), "exec")

    respaldo = archivo.with_name(
        archivo.name + ".bak_estado"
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

    print("OK: Referencias corregidas:", cantidad)
    print("Respaldo:", respaldo)
else:
    print(
        "No se encontraron referencias incorrectas "
        "en este archivo."
    )

print("VERIFICACIÓN TERMINADA")
