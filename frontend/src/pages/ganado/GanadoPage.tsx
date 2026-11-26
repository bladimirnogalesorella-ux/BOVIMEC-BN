
import { useEffect, useMemo, useState } from 'react'

import {
  AlertCircle,
  ArrowRightLeft,
  Beef,
  Eye,
  ListFilter,
  LoaderCircle,
  Plus,
  RefreshCw,
  Search,
} from 'lucide-react'

import {
  obtenerGanadoAdministrativo,
  type GanadoAdministrativo,
} from '../../services/ganadoService'

import FormularioGanado from '../../components/ganado/FormularioGanado'
import DetalleGanado from '../../components/ganado/DetalleGanado'
import FormularioMovimientoGanado from '../../components/ganado/FormularioMovimientoGanado'
import EnlaceVolver from '../../components/layout/EnlaceVolver'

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

function etiquetaEstado(estado: string) {
  const estilos: Record<string, string> = {
    DISPONIBLE: 'bg-emerald-100 text-emerald-800',
    RESERVADO: 'bg-amber-100 text-amber-800',
    VENDIDO: 'bg-blue-100 text-blue-800',
    NO_DISPONIBLE: 'bg-slate-200 text-slate-700',
  }

  const nombres: Record<string, string> = {
    DISPONIBLE: 'Disponible',
    RESERVADO: 'Reservado',
    VENDIDO: 'Vendido',
    NO_DISPONIBLE: 'No disponible',
  }

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        estilos[estado] ?? 'bg-slate-100 text-slate-700'
      }`}
    >
      {nombres[estado] ?? estado}
    </span>
  )
}

export default function GanadoPage() {
  const [animales, setAnimales] = useState<GanadoAdministrativo[]>([])

  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('TODOS')
  const [filtroPublicado, setFiltroPublicado] = useState('TODOS')

  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [mensajeExito, setMensajeExito] = useState('')
  const [recarga, setRecarga] = useState(0)

  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [ganadoSeleccionado, setGanadoSeleccionado] = useState<number | null>(
    null,
  )

  const [animalMovimiento, setAnimalMovimiento] =
    useState<GanadoAdministrativo | null>(null)

  useEffect(() => {
    const controlador = new AbortController()

    async function cargarGanado() {
      setCargando(true)
      setError('')

      try {
        const datos = await obtenerGanadoAdministrativo(
          controlador.signal,
        )

        if (!controlador.signal.aborted) {
          setAnimales(datos)
        }
      } catch (err) {
        if (controlador.signal.aborted) return

        setAnimales([])
        setError(
          err instanceof Error
            ? err.message
            : 'No fue posible consultar el ganado.',
        )
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false)
        }
      }
    }

    void cargarGanado()

    return () => controlador.abort()
  }, [recarga])

  const animalesFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLocaleLowerCase('es')

    return animales.filter((animal) => {
      const coincideBusqueda =
        animal.codigo.toLocaleLowerCase('es').includes(texto) ||
        animal.nombreIdentificador
          .toLocaleLowerCase('es')
          .includes(texto) ||
        animal.raza.toLocaleLowerCase('es').includes(texto)

      const coincideEstado =
        filtroEstado === 'TODOS' ||
        animal.estado === filtroEstado

      const coincidePublicado =
        filtroPublicado === 'TODOS' ||
        (filtroPublicado === 'PUBLICADO' && animal.publicado) ||
        (filtroPublicado === 'NO_PUBLICADO' && !animal.publicado)

      return (
        coincideBusqueda &&
        coincideEstado &&
        coincidePublicado
      )
    })
  }, [animales, busqueda, filtroEstado, filtroPublicado])

  function registroCompletado() {
    setMostrarFormulario(false)
    setMensajeExito('Animal registrado correctamente.')
    setRecarga((actual) => actual + 1)
  }

  function movimientoCompletado() {
    setAnimalMovimiento(null)
    setMensajeExito(
      'Movimiento registrado correctamente. El historial fue actualizado.',
    )

    setRecarga((actual) => actual + 1)
  }

  function abrirDetalle(id: string) {
    const numero = Number(id)

    if (!Number.isSafeInteger(numero) || numero <= 0) {
      setError('El identificador del animal no es válido.')
      return
    }

    setGanadoSeleccionado(numero)
  }

  function abrirMovimiento(animal: GanadoAdministrativo) {
    const numero = Number(animal.id)

    if (!Number.isSafeInteger(numero) || numero <= 0) {
      setError('El identificador del animal no es válido.')
      return
    }

    if (animal.estado === 'VENDIDO') {
      setError('No se pueden realizar movimientos de un animal vendido.')
      return
    }

    setMensajeExito('')
    setAnimalMovimiento(animal)
  }

  return (
    <div className="space-y-6">
      <EnlaceVolver />
      {/* ENCABEZADO */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-700">
            <Beef size={18} />
            Administración ganadera
          </div>

          <h1 className="text-3xl font-bold text-slate-900">
            Gestión de ganado
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Administra los animales, sus lotes y el historial de movimientos.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setRecarga((actual) => actual + 1)}
            disabled={cargando}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          >
            <RefreshCw
              size={18}
              className={cargando ? 'animate-spin' : ''}
            />
            Actualizar
          </button>

          <button
            type="button"
            onClick={() => setMostrarFormulario((actual) => !actual)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            <Plus size={18} />
            {mostrarFormulario ? 'Ocultar formulario' : 'Registrar animal'}
          </button>
        </div>
      </div>

      {/* MENSAJES */}
      {mensajeExito && (
        <div
          role="status"
          className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800"
        >
          {mensajeExito}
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

      {/* FORMULARIO DE REGISTRO */}
      {mostrarFormulario && (
        <FormularioGanado
          onCerrar={() => setMostrarFormulario(false)}
          onRegistrado={registroCompletado}
        />
      )}

      {/* DETALLE E HISTORIAL */}
      {ganadoSeleccionado !== null && (
        <DetalleGanado
          ganadoId={ganadoSeleccionado}
          onCerrar={() => setGanadoSeleccionado(null)}
        />
      )}

      {/* FORMULARIO DE MOVIMIENTO */}
      {animalMovimiento !== null && (
        <FormularioMovimientoGanado
          ganadoId={Number(animalMovimiento.id)}
          codigoGanado={animalMovimiento.codigo}
          loteActual={animalMovimiento.loteActual}
          onCerrar={() => setAnimalMovimiento(null)}
          onCompletado={movimientoCompletado}
        />
      )}

      {/* INDICADORES */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Total de animales
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-900">
            {cargando || error ? '—' : animales.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Disponibles
          </p>
          <p className="mt-2 text-3xl font-bold text-emerald-700">
            {cargando || error
              ? '—'
              : animales.filter(
                  (animal) => animal.estado === 'DISPONIBLE',
                ).length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Publicados
          </p>
          <p className="mt-2 text-3xl font-bold text-blue-700">
            {cargando || error
              ? '—'
              : animales.filter(
                  (animal) => animal.publicado,
                ).length}
          </p>
        </div>
      </div>

      {/* TABLA */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-5">
          <div className="mb-5 flex items-center gap-2">
            <ListFilter size={20} className="text-emerald-700" />
            <h2 className="text-lg font-bold text-slate-900">
              Listado de animales
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-3.5 text-slate-400"
              />

              <input
                type="search"
                value={busqueda}
                onChange={(evento) => setBusqueda(evento.target.value)}
                placeholder="Código, nombre o raza"
                aria-label="Buscar ganado"
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-emerald-600"
              />
            </div>

            <select
              value={filtroEstado}
              onChange={(evento) => setFiltroEstado(evento.target.value)}
              aria-label="Filtrar por estado"
              className="rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-emerald-600"
            >
              <option value="TODOS">Todos los estados</option>
              <option value="DISPONIBLE">Disponible</option>
              <option value="RESERVADO">Reservado</option>
              <option value="VENDIDO">Vendido</option>
              <option value="NO_DISPONIBLE">No disponible</option>
            </select>

            <select
              value={filtroPublicado}
              onChange={(evento) => setFiltroPublicado(evento.target.value)}
              aria-label="Filtrar por publicación"
              className="rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-emerald-600"
            >
              <option value="TODOS">Todas las publicaciones</option>
              <option value="PUBLICADO">Publicados</option>
              <option value="NO_PUBLICADO">No publicados</option>
            </select>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            {cargando
              ? 'Consultando animales...'
              : `${animalesFiltrados.length} de ${animales.length} animales`}
          </p>
        </div>

        {cargando ? (
          <div className="flex items-center justify-center gap-3 p-16 text-slate-500">
            <LoaderCircle
              size={24}
              className="animate-spin text-emerald-700"
            />
            Cargando ganado...
          </div>
        ) : !error && animalesFiltrados.length === 0 ? (
          <div className="p-12 text-center">
            <Beef size={36} className="mx-auto text-slate-300" />
            <p className="mt-4 font-semibold text-slate-700">
              No se encontraron animales
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Comprueba los filtros o registra un nuevo animal.
            </p>
          </div>
        ) : !error ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1200px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  {[
                    'Código',
                    'Nombre',
                    'Raza',
                    'Sexo',
                    'Precio',
                    'Estado',
                    'Lote',
                    'Publicación',
                    'Acciones',
                  ].map((titulo) => (
                    <th
                      key={titulo}
                      className="px-5 py-4 font-semibold"
                    >
                      {titulo}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {animalesFiltrados.map((animal) => (
                  <tr
                    key={animal.id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 font-semibold text-slate-900">
                      {animal.codigo}
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {animal.nombreIdentificador}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {animal.raza}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {animal.sexo === 'MACHO'
                        ? 'Macho'
                        : animal.sexo === 'HEMBRA'
                          ? 'Hembra'
                          : animal.sexo}
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-900">
                      {formatearPrecio(animal.precio)}
                    </td>

                    <td className="px-5 py-4">
                      {etiquetaEstado(animal.estado)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {animal.loteActual ?? 'Sin lote'}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          animal.publicado
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {animal.publicado
                          ? 'Publicado'
                          : 'No publicado'}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => abrirDetalle(animal.id)}
                          className="inline-flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                        >
                          <Eye size={16} />
                          Ver detalle
                        </button>

                        <button
                          type="button"
                          onClick={() => abrirMovimiento(animal)}
                          disabled={animal.estado === 'VENDIDO'}
                          title={
                            animal.estado === 'VENDIDO'
                              ? 'No se pueden mover animales vendidos'
                              : 'Ingresar, trasladar o retirar del lote'
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800 hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <ArrowRightLeft size={16} />
                          Mover ganado
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>
    </div>
  )
}
