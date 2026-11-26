
import { useEffect, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  ArrowRightLeft,
  LoaderCircle,
  Save,
  X,
} from 'lucide-react'

import {
  ingresarGanadoALote,
  trasladarGanadoDeLote,
  retirarGanadoDeLote,
  obtenerOpcionesRegistroGanado,
  type LoteActivo,
} from '../../services/ganadoService'

type TipoOperacion = 'INGRESO' | 'TRASLADO' | 'SALIDA'

interface FormularioMovimientoGanadoProps {
  ganadoId: number
  codigoGanado: string
  loteActual: string | null
  onCerrar: () => void
  onCompletado: () => void
}

export default function FormularioMovimientoGanado({
  ganadoId,
  codigoGanado,
  loteActual,
  onCerrar,
  onCompletado,
}: FormularioMovimientoGanadoProps) {
  const [operacion, setOperacion] = useState<TipoOperacion>(
    loteActual ? 'TRASLADO' : 'INGRESO',
  )

  const [lotes, setLotes] = useState<LoteActivo[]>([])
  const [loteDestinoId, setLoteDestinoId] = useState('')
  const [motivo, setMotivo] = useState('')

  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controlador = new AbortController()

    async function cargarLotes() {
      try {
        const opciones = await obtenerOpcionesRegistroGanado(
          controlador.signal,
        )

        if (!controlador.signal.aborted) {
          setLotes(opciones.lotes)
        }
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : 'No se pudieron consultar los lotes.',
          )
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false)
        }
      }
    }

    void cargarLotes()

    return () => controlador.abort()
  }, [])

  const tieneLote = loteActual !== null

  function cambiarOperacion(valor: TipoOperacion) {
    setOperacion(valor)
    setLoteDestinoId('')
    setMotivo('')
    setError('')
  }

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()

    if (guardando || cargando) return

    setError('')

    if (operacion === 'INGRESO' && tieneLote) {
      setError('El animal ya tiene un lote. Debes trasladarlo.')
      return
    }

    if (
      (operacion === 'TRASLADO' || operacion === 'SALIDA') &&
      !tieneLote
    ) {
      setError('El animal no pertenece a ningún lote.')
      return
    }

    if (operacion !== 'SALIDA') {
      const destino = Number(loteDestinoId)

      if (
        !loteDestinoId ||
        !Number.isSafeInteger(destino) ||
        !lotes.some((lote) => Number(lote.id) === destino)
      ) {
        setError('Selecciona un lote activo válido.')
        return
      }
    }

    if (operacion === 'SALIDA' && !motivo.trim()) {
      setError('Debes indicar el motivo de salida.')
      return
    }

    setGuardando(true)

    try {
      let resultado

      if (operacion === 'INGRESO') {
        resultado = await ingresarGanadoALote(
          ganadoId,
          Number(loteDestinoId),
        )
      } else if (operacion === 'TRASLADO') {
        resultado = await trasladarGanadoDeLote(
          ganadoId,
          Number(loteDestinoId),
        )
      } else {
        resultado = await retirarGanadoDeLote(
          ganadoId,
          motivo.trim(),
        )
      }

      if (!resultado.exito) {
        setError(resultado.mensaje)
        return
      }

      onCompletado()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo completar el movimiento.',
      )
    } finally {
      setGuardando(false)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-movimiento"
      className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/60 p-4"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 p-6">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <ArrowRightLeft size={18} />
              Gestión de lotes
            </p>

            <h2
              id="titulo-movimiento"
              className="mt-2 text-2xl font-bold text-slate-900"
            >
              Movimiento de ganado
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Animal: <strong>{codigoGanado}</strong>
            </p>
          </div>

          <button
            type="button"
            onClick={onCerrar}
            disabled={guardando}
            aria-label="Cerrar formulario"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={guardar} className="space-y-5 p-6">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={19} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">
              Lote actual
            </p>
            <p className="mt-1 font-semibold text-slate-800">
              {loteActual ?? 'Sin lote asignado'}
            </p>
          </div>

          <div>
            <label
              htmlFor="tipo-operacion"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Tipo de movimiento
            </label>

            <select
              id="tipo-operacion"
              value={operacion}
              disabled={guardando}
              onChange={(e) =>
                cambiarOperacion(e.target.value as TipoOperacion)
              }
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600"
            >
              {!tieneLote && (
                <option value="INGRESO">Ingreso a lote</option>
              )}

              {tieneLote && (
                <>
                  <option value="TRASLADO">
                    Traslado entre lotes
                  </option>
                  <option value="SALIDA">Salida de lote</option>
                </>
              )}
            </select>
          </div>

          {operacion !== 'SALIDA' && (
            <div>
              <label
                htmlFor="lote-destino"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Lote de destino
              </label>

              <select
                id="lote-destino"
                required
                value={loteDestinoId}
                disabled={cargando || guardando}
                onChange={(e) => setLoteDestinoId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600 disabled:bg-slate-50"
              >
                <option value="">
                  {cargando
                    ? 'Cargando lotes...'
                    : 'Selecciona un lote activo'}
                </option>

                {lotes.map((lote) => (
                  <option key={lote.id} value={lote.id}>
                    {lote.codigo} — {lote.nombre}
                  </option>
                ))}
              </select>
            </div>
          )}

          {operacion === 'SALIDA' && (
            <div>
              <label
                htmlFor="motivo-salida"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Motivo de salida
              </label>

              <textarea
                id="motivo-salida"
                required
                maxLength={200}
                rows={4}
                value={motivo}
                disabled={guardando}
                onChange={(e) => setMotivo(e.target.value)}
                placeholder="Ej. Cambio de manejo del animal"
                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600"
              />
            </div>
          )}

          <p className="text-xs leading-5 text-slate-500">
            El movimiento se registrará en el historial del
            animal. Esta operación no cambia automáticamente
            su estado comercial.
          </p>

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={onCerrar}
              disabled={guardando}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={guardando || cargando}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
            >
              {guardando ? (
                <LoaderCircle size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}
              {guardando ? 'Guardando...' : 'Confirmar movimiento'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
