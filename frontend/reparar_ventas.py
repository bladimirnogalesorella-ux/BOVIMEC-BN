
from pathlib import Path

ruta = Path("src/pages/ventas/VentasPage.tsx")

if not ruta.exists():
    raise SystemExit("ERROR: No se encontró VentasPage.tsx")

original = ruta.read_text(encoding="utf-8")

# Crear respaldo.
respaldo = ruta.with_name("VentasPage.respaldo.txt")

if not respaldo.exists():
    respaldo.write_text(original, encoding="utf-8")

# Detectar el fragmento incorrecto.
inicio = original.find(
    "      {/* FORMULARIO DE VENTA DESDE RESERVA */}"
)

if inicio == -1:
    raise SystemExit(
        "ERROR: No se encontró el formulario. "
        "No se modificó el archivo."
    )

# Extraer el componente que quedó fuera del return.
fragmento = original[inicio:original.rfind("}")].rstrip()

# Comprobar que tiene el cierre esperado.
if not fragmento.endswith(")}"):
    raise SystemExit(
        "ERROR: El cierre del formulario es diferente. "
        "No se modificó el archivo."
    )

# Eliminar el fragmento mal ubicado.
codigo = original[:inicio].rstrip()

# Localizar el cierre del return.
cierre = """    </div>
  );"""

if codigo.count(cierre) < 1:
    raise SystemExit(
        "ERROR: No se encontró el cierre del return."
    )

# Insertar el formulario ANTES del cierre del return.
posicion = codigo.rfind(cierre)

codigo = (
    codigo[:posicion]
    + fragmento
    + "\n\n"
    + codigo[posicion:]
)

# Verificar que la función termine correctamente.
if not codigo.rstrip().endswith(");"):
    raise SystemExit(
        "ERROR: Estructura inesperada. "
        "No se modificó el archivo."
    )

codigo += "\n}\n"

ruta.write_text(codigo, encoding="utf-8")

print("FORMULARIO CORREGIDO")
print("VentaReservadaModal ahora está dentro del return.")
print("Respaldo creado:", respaldo)
