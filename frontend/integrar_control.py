
from pathlib import Path

# ============================================
# BOVIMEC V2 - INTEGRAR REPORTE DE ALIMENTACIÓN
# ============================================

archivo = Path("src/App.tsx")

reporte = Path(
    "src/components/alimentacion/ReporteAlimentacionLote.tsx"
)

if not archivo.exists():
    raise SystemExit(
        "ERROR: No se encontró src/App.tsx"
    )

if not reporte.exists():
    raise SystemExit(
        "ERROR: Falta ReporteAlimentacionLote.tsx. "
        "Primero guarda el código del componente "
        "en src/components/alimentacion/"
    )

contenido = archivo.read_text(encoding="utf-8-sig")

importacion = (
    'import ReporteAlimentacionLote from '
    '"./components/alimentacion/ReporteAlimentacionLote";'
)

if importacion not in contenido:
    contenido = importacion + "\n" + contenido

inicio = '{subControl === "pesos" ? ('
final = '        {/* GESTIÓN */}'

if contenido.count(inicio) != 1:
    raise SystemExit(
        "ERROR: No se encontró un único bloque de Control."
    )

if contenido.count(final) != 1:
    raise SystemExit(
        "ERROR: No se encontró el inicio de Gestión."
    )

if (
    '<ReporteAlimentacionLote loteId={String(lote.id)} />'
    in contenido
):
    print("El reporte ya está integrado.")
    raise SystemExit(0)

# Conserva ControlPesosV2 y ControlAlimentacionV2
# y elimina el bloque duplicado que estaba al final.

nuevo_control = '''{subControl === "pesos" ? (
              <ControlPesosV2 loteId={Number(lote.id)} />
            ) : subControl === "alimentacion" ? (
              <>
                <ControlAlimentacionV2
                  loteId={Number(lote.id)}
                />

                <div className="px-5 pb-6">
                  <ReporteAlimentacionLote
                    loteId={String(lote.id)}
                  />
                </div>
              </>
            ) : (
              <div className="p-5">
                <Vacio
                  icono={Package}
                  texto={`Registros de ${subControl} pendientes de integrar`}
                />
              </div>
            )}
          </>
        )}

'''

antes, resto = contenido.split(inicio, 1)
_, despues = resto.split(final, 1)

contenido_nuevo = (
    antes +
    nuevo_control +
    final +
    despues
)

# ============================================
# CREAR RESPALDO
# ============================================

respaldo = archivo.with_name("App.tsx.bak_control")

if not respaldo.exists():
    respaldo.write_bytes(archivo.read_bytes())

# ============================================
# GUARDAR INTEGRACIÓN
# ============================================

archivo.write_text(
    contenido_nuevo,
    encoding="utf-8"
)

print("=" * 50)
print("BOVIMEC V2")
print("Integración realizada correctamente.")
print("Pesos: conservado")
print("Alimentación: conservada")
print("Reporte por lote: integrado")
print("Bloque duplicado: corregido")
print("Ventas, Gastos, Ingresos y Gestión: conservados")
print("Respaldo:", respaldo)
print("=" * 50)
