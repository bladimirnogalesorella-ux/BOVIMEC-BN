
import { useEffect, useState } from 'react'
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Beef,
  CalendarDays,
  ClipboardList,
  LoaderCircle,
  MapPin,
  RefreshCw,
  Tag,
  UserRound,
  X,
} from 'lucide-react'

import {
  obtenerDetalleGanado,
  type DetalleGanadoAdministrativo,
  type MovimientoGanado,
} from '../../services/ganadoService'

interface DetalleGanadoProps {
  ganadoId: number
  onCerrar: () => void
}

function formatearPrecio(valor: string): string {
  const numero = Number(valor)

  if (!Number.isFinite(numero)) {
    return 'No disponible'
  }

  return new Intl.NumberFormat('es-BO', {
    style: 'currency',
    currency: 'BOB',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numero)
}

function formatearFecha(valor: string | null): string {
  if (!valor) return 'No registrada'

  // Las fechas de nacimiento vienen como YYYY-MM-DD.
  // Se evita convertirlas a UTC para no cambiar el día.
  if (/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    const [anio, mes, dia] = valor.split('-')
    return `${dia}/${mes}/${anio}`
  }

  const fecha = new Date(valor)

  if (Number.isNaN(fecha.getTime())) {
    return 'Fecha no disponible'
  }

  return new Intl.DateTimeFormat('es-BO', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/La_Paz',
  }).format(fecha)
}

function nombreEstado(estado: string): string {
  const nombres: Record<string, string> = {
    DISPONIBLE: 'Disponible',
    RESERVADO: 'Reservado',
    VENDIDO: 'Vendido',
    NO_DISPONIBLE: 'No disponible',
  }

  return nombres[estado] ?? estado
}

function estiloEstado(estado: string): string {
  const estilos: Record<string, string> = {
    DISPONIBLE: 'bg-emerald-100 text-emerald-800',
    RESERVADO: 'bg-amber-100 text-amber-800',
    VENDIDO: 'bg-blue-100 text-blue-800',
    NO_DISPONIBLE: 'bg-slate-100 text-slate-700',
  }

  return estilos[estado] ?? 'bg-slate-100 text-slate-700'
}

function nombreMovimiento(tipo: string): string {
  const nombres: Record<string, string> = {
    INGRESO: 'Ingreso al lote',
    TRASLADO: 'Traslado entre lotes',
    SALIDA: 'Salida del lote',
  }

  return nombres[tipo] ?? tipo
}

function estiloMovimiento(tipo: string): string {
  const estilos: Record<string, string> = {
    INGRESO: 'bg-emerald-100 text-emerald-800',
    TRASLADO: 'bg-blue-100 text-blue-800',
    SALIDA: 'bg-amber-100 text-amber-800',
  }

  return estilos[tipo] ?? 'bg-slate-100 text-slate-700'
}

function CampoDetalle({
  titulo,
  valor,
}: {
  titulo: string
  valor: string
}) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-xs font-medium text-slate-500">
        {titulo}
      </p>
      <p className="mt-2 break-words text-sm font-semibold text-slate-800">
        {valor}
      </p>
    </div>
  )
}

function TarjetaMovimiento({
  movimiento,
}: {
  movimiento: MovimientoGanado
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            estiloMovimiento(movimiento.tipoMovimiento)
          }`}
        >
          {nombreMovimiento(movimiento.tipoMovimiento)}
        </span>

        <span className="flex items-center gap-2 text-xs text-slate-500">
          <CalendarDays size={15} />
          {formatearFecha(movimiento.fechaMovimiento)}
        </span>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
        <div className="rounded-lg bg-slate-100 px-3 py-2 text-slate-700">
          {movimiento.loteOrigen ?? 'Sin lote de origen'}
        </div>

        <ArrowRight size={18} className="text-emerald-700" />

        <div className="rounded-lg bg-emerald-50 px-3 py-2 font-medium text-emerald-800">
          {movimiento.loteDestino ?? 'Sin lote de destino'}
        </div>
      </div>

      <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
        <p className="flex items-start gap-2 text-sm text-slate-600">
          <ClipboardList size={16} className="mt-0.5 shrink-0" />
          <span>
            <strong>Motivo:</strong> {movimiento.motivo}
          </span>
        </p>

        <p className="flex items-center gap-2 text-sm text-slate-600">
          <UserRound size={16} />
          <span>
            <strong>Registrado por:</strong> {movimiento.usuario}
          </span>
        </p>
      </div>
    </article>
  )
}

export default function DetalleGanado({
  ganadoId,
  onCerrar,
}: DetalleGanadoProps) {
  const [detalle, setDetalle] =
    useState<DetalleGanadoAdministrativo | null>(null)

  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [recarga, setRecarga] = useState(0)

  useEffect(() => {
    const controlador = new AbortController()

    async function cargarDetalle() {
      setCargando(true)
      setError('')
      setDetalle(null)

      try {
        const datos = await obtenerDetalleGanado(
          ganadoId,
          controlador.signal,
        )

        if (!controlador.signal.aborted) {
          setDetalle(datos)
        }
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : 'No fue posible cargar el detalle del ganado.',
          )
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false)
        }
      }
    }

    void cargarDetalle()

    return () => controlador.abort()
  }, [ganadoId, recarga])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-detalle-ganado"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 sm:p-6"
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Encabezado */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5 sm:p-6">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <Beef size={18} />
              Administración ganadera
            </p>

            <h2
              id="titulo-detalle-ganado"
              className="mt-2 text-2xl font-bold text-slate-900"
            >
              Detalle del animal
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Información general e historial de movimientos.
            </p>
          </div>

          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar detalle"
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={22} />
          </button>
        </div>

        {/* Contenido desplazable */}
        <div className="overflow-y-auto p-5 sm:p-6">
          {cargando && (
            <div
              role="status"
              className="flex items-center justify-center gap-3 py-16 text-slate-600"
            >
              <LoaderCircle
                size={24}
                className="animate-spin text-emerald-700"
              />
              Consultando información del animal...
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={20} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {detalle && !cargando && (
            <div className="space-y-8">
              {/* Identificación */}
              <section>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {detalle.animal.nombreIdentificador}
                    </h3>

                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                      <Tag size={15} />
                      {detalle.animal.codigo}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-2 text-xs font-semibold ${
                      estiloEstado(detalle.animal.estado)
                    }`}
                  >
                    {nombreEstado(detalle.animal.estado)}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <CampoDetalle
                    titulo="Código"
                    valor={detalle.animal.codigo}
                  />

                  <CampoDetalle
                    titulo="Raza"
                    valor={detalle.animal.raza}
                  />

                  <CampoDetalle
                    titulo="Sexo"
                    valor={
                      detalle.animal.sexo === 'MACHO'
                        ? 'Macho'
                        : detalle.animal.sexo === 'HEMBRA'
                          ? 'Hembra'
                          : detalle.animal.sexo
                    }
                  />

                  <CampoDetalle
                    titulo="Fecha de nacimiento"
                    valor={formatearFecha(
                      detalle.animal.fechaNacimiento,
                    )}
                  />

                  <CampoDetalle
                    titulo="Precio de venta"
                    valor={formatearPrecio(detalle.animal.precio)}
                  />

                  <CampoDetalle
                    titulo="Lote actual"
                    valor={detalle.animal.loteActual ?? 'Sin lote'}
                  />

                  <CampoDetalle
                    titulo="Publicación"
                    valor={
                      detalle.animal.publicado
                        ? 'Publicado en catálogo'
                        : 'No publicado'
                    }
                  />

                  <CampoDetalle
                    titulo="Fecha de registro"
                    valor={formatearFecha(
                      detalle.animal.fechaRegistro,
                    )}
                  />
                </div>
              </section>

              {/* Historial */}
              <section>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                      <Activity
                        size={22}
                        className="text-emerald-700"
                      />
                      Historial de movimientos
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Ingresos, traslados y salidas registrados.
                    </p>
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">
                    {detalle.movimientos.length} movimientos
                  </span>
                </div>

                {detalle.movimientos.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                    <MapPin
                      size={32}
                      className="mx-auto text-slate-400"
                    />

                    <p className="mt-3 font-semibold text-slate-700">
                      Sin movimientos registrados
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                      Este animal todavía no tiene movimientos
                      de lotes en su historial.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {detalle.movimientos.map((movimiento) => (
                      <TarjetaMovimiento
                        key={movimiento.id}
                        movimiento={movimiento}
                      />
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}
        </div>

        {/* Pie de la ventana */}
        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 bg-slate-50 p-4 sm:p-5">
          <button
            type="button"
            onClick={() => setRecarga((actual) => actual + 1)}
            disabled={cargando}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={cargando ? 'animate-spin' : ''}
            />
            Actualizar
          </button>

          <button
            type="button"
            onClick={onCerrar}
            className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  )
}
