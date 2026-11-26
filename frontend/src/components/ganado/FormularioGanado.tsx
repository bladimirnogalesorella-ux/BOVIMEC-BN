
import { useEffect, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  Beef,
  CheckCircle2,
  LoaderCircle,
  Save,
  X,
} from 'lucide-react'

import {
  crearGanado,
  obtenerOpcionesRegistroGanado,
  type OpcionesRegistroGanado,
  type RegistroGanadoInput,
} from '../../services/ganadoService'

interface FormularioGanadoProps {
  onCerrar: () => void
  onRegistrado: () => void
}

interface CamposFormulario {
  codigo: string
  nombreIdentificador: string
  razaId: string
  sexo: 'MACHO' | 'HEMBRA'
  precio: string
  fechaNacimiento: string
  loteId: string
  publicado: boolean
}

const valoresIniciales: CamposFormulario = {
  codigo: '',
  nombreIdentificador: '',
  razaId: '',
  sexo: 'MACHO',
  precio: '',
  fechaNacimiento: '',
  loteId: '',
  publicado: false,
}

export default function FormularioGanado({
  onCerrar,
  onRegistrado,
}: FormularioGanadoProps) {
  const [campos, setCampos] = useState<CamposFormulario>(
    valoresIniciales,
  )

  const [opciones, setOpciones] =
    useState<OpcionesRegistroGanado>({
      razas: [],
      lotes: [],
    })

  const [cargandoOpciones, setCargandoOpciones] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')
  const [exito, setExito] = useState('')

  useEffect(() => {
    const controlador = new AbortController()

    async function cargarOpciones() {
      try {
        const datos = await obtenerOpcionesRegistroGanado(
          controlador.signal,
        )

        if (!controlador.signal.aborted) {
          setOpciones(datos)
        }
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : 'No se pudieron cargar las razas y lotes.',
          )
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargandoOpciones(false)
        }
      }
    }

    void cargarOpciones()

    return () => controlador.abort()
  }, [])

  function actualizarCampo<K extends keyof CamposFormulario>(
    campo: K,
    valor: CamposFormulario[K],
  ) {
    setCampos((actual) => ({
      ...actual,
      [campo]: valor,
    }))
  }

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()

    if (guardando || cargandoOpciones) return

    setError('')
    setExito('')

    const codigo = campos.codigo.trim()
    const nombre = campos.nombreIdentificador.trim()
    const precio = Number(campos.precio)

    if (!codigo || !nombre) {
      setError('El código y el nombre son obligatorios.')
      return
    }

    const razaId = Number(campos.razaId)

    if (
      !Number.isInteger(razaId) ||
      !opciones.razas.some((raza) => Number(raza.id) === razaId)
    ) {
      setError('Selecciona una raza válida.')
      return
    }

    if (
      campos.precio.trim() === '' ||
      !Number.isFinite(precio) ||
      precio < 0 ||
      !/^\d+(\.\d{1,2})?$/.test(campos.precio.trim())
    ) {
      setError('Ingresa un precio válido con máximo dos decimales.')
      return
    }

    const loteId = campos.loteId
      ? Number(campos.loteId)
      : null

    if (
      loteId !== null &&
      !opciones.lotes.some((lote) => Number(lote.id) === loteId)
    ) {
      setError('Selecciona un lote válido.')
      return
    }

    const hoy = new Date()
    const fechaMaxima = [
      hoy.getFullYear(),
      String(hoy.getMonth() + 1).padStart(2, '0'),
      String(hoy.getDate()).padStart(2, '0'),
    ].join('-')

    if (
      campos.fechaNacimiento &&
      campos.fechaNacimiento > fechaMaxima
    ) {
      setError('La fecha de nacimiento no puede ser futura.')
      return
    }

    const datos: RegistroGanadoInput = {
      codigo,
      nombreIdentificador: nombre,
      razaId,
      sexo: campos.sexo,
      precio: campos.precio.trim(),
      fechaNacimiento: campos.fechaNacimiento || null,
      loteId,
      publicado: campos.publicado,
    }

    setGuardando(true)

    try {
      const resultado = await crearGanado(datos)

      if (!resultado.exito) {
        setError(resultado.mensaje)
        return
      }

      setExito(resultado.mensaje)

      // Actualizar el listado de ganado.
      onRegistrado()
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Ocurrió un error al registrar el ganado.',
      )
    } finally {
      setGuardando(false)
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-lg">
      <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-6">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <Beef size={18} />
            Registro ganadero
          </div>

          <h2 className="text-2xl font-bold text-slate-900">
            Registrar nuevo animal
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Completa los datos para incorporar un animal a BoviMec.
          </p>
        </div>

        <button
          type="button"
          onClick={onCerrar}
          disabled={guardando}
          aria-label="Cerrar formulario"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
        >
          <X size={22} />
        </button>
      </div>

      <form onSubmit={guardar} className="space-y-6 p-6">
        {error && (
          <div
            role="alert"
            className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={20} className="shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {exito && (
          <div
            role="status"
            className="flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
          >
            <CheckCircle2 size={20} className="shrink-0" />
            <p>{exito}</p>
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label
              htmlFor="ganado-codigo"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Código del animal *
            </label>
            <input
              id="ganado-codigo"
              required
              value={campos.codigo}
              onChange={(e) => actualizarCampo('codigo', e.target.value)}
              placeholder="Ej. BOV-002"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label
              htmlFor="ganado-nombre"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Nombre identificador *
            </label>
            <input
              id="ganado-nombre"
              required
              value={campos.nombreIdentificador}
              onChange={(e) =>
                actualizarCampo('nombreIdentificador', e.target.value)
              }
              placeholder="Ej. Toro Brahman"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label
              htmlFor="ganado-raza"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Raza *
            </label>
            <select
              id="ganado-raza"
              required
              disabled={cargandoOpciones || guardando}
              value={campos.razaId}
              onChange={(e) => actualizarCampo('razaId', e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600 disabled:bg-slate-50"
            >
              <option value="">Selecciona una raza</option>

              {opciones.razas.map((raza) => (
                <option key={raza.id} value={raza.id}>
                  {raza.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="ganado-sexo"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Sexo *
            </label>
            <select
              id="ganado-sexo"
              value={campos.sexo}
              onChange={(e) =>
                actualizarCampo(
                  'sexo',
                  e.target.value as 'MACHO' | 'HEMBRA',
                )
              }
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600"
            >
              <option value="MACHO">Macho</option>
              <option value="HEMBRA">Hembra</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="ganado-fecha"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Fecha de nacimiento
            </label>
            <input
              id="ganado-fecha"
              type="date"
              value={campos.fechaNacimiento}
              onChange={(e) =>
                actualizarCampo('fechaNacimiento', e.target.value)
              }
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label
              htmlFor="ganado-precio"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Precio de venta (Bs) *
            </label>
            <input
              id="ganado-precio"
              required
              type="number"
              min="0"
              step="0.01"
              value={campos.precio}
              onChange={(e) => actualizarCampo('precio', e.target.value)}
              placeholder="Ej. 6500.00"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600"
            />
          </div>

          <div className="md:col-span-2">
            <label
              htmlFor="ganado-lote"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Lote de destino
            </label>
            <select
              id="ganado-lote"
              disabled={cargandoOpciones || guardando}
              value={campos.loteId}
              onChange={(e) => actualizarCampo('loteId', e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600 disabled:bg-slate-50"
            >
              <option value="">Sin lote</option>

              {opciones.lotes.map((lote) => (
                <option key={lote.id} value={lote.id}>
                  {lote.codigo} — {lote.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <input
            type="checkbox"
            checked={campos.publicado}
            onChange={(e) =>
              actualizarCampo('publicado', e.target.checked)
            }
            className="mt-1 h-4 w-4 accent-emerald-700"
          />

          <span>
            <span className="block text-sm font-semibold text-slate-800">
              Publicar en el catálogo
            </span>

            <span className="mt-1 block text-xs text-slate-500">
              Si activas esta opción, el animal estará visible
              en el catálogo público mientras permanezca disponible.
            </span>
          </span>
        </label>

        <p className="text-xs text-slate-500">
          * Campos obligatorios. El animal se registra inicialmente
          como disponible. Si seleccionas un lote, BoviMec registrará
          automáticamente su movimiento de ingreso.
        </p>

        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCerrar}
            disabled={guardando}
            className="rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Cancelar
          </button>

          <button
            type="submit"
            disabled={
              guardando ||
              cargandoOpciones ||
              opciones.razas.length === 0
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {guardando ? (
              <LoaderCircle className="animate-spin" size={19} />
            ) : (
              <Save size={19} />
            )}
            {guardando ? 'Guardando...' : 'Registrar animal'}
          </button>
        </div>
      </form>
    </div>
  )
}
