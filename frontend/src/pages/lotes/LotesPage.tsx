
import { useEffect, useMemo, useState } from "react";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  Beef,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Layers3,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Warehouse,
  X,
} from "lucide-react";

import {
  obtenerLotesAdministrativos,
  type LoteAdministrativo,
} from "../../services/lotesService";

import FormularioLote from "../../components/lotes/FormularioLote";
import FormularioEditarLote from "../../components/lotes/FormularioEditarLote";

type FiltroEstado = "TODOS" | "ACTIVO" | "INACTIVO";

function formatearFecha(valor: string): string {
  if (!valor) return "Sin fecha";

  const fecha = new Date(valor);

  if (Number.isNaN(fecha.getTime())) {
    return "Sin fecha";
  }

  return fecha.toLocaleDateString("es-BO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function LotesPage() {
  const navegar = useNavigate();
  const [parametros] = useSearchParams();

  // ==========================================
  // DATOS REALES DESDE GRAPHQL
  // ==========================================

  const [lotes, setLotes] =
    useState<LoteAdministrativo[]>([]);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [recarga, setRecarga] = useState(0);

  // ==========================================
  // BÚSQUEDA Y FILTROS
  // ==========================================

  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] =
    useState<FiltroEstado>("TODOS");

  // ==========================================
  // FORMULARIOS
  // ==========================================

  const [formularioAbierto, setFormularioAbierto] =
    useState(false);

  const [loteEditar, setLoteEditar] =
    useState<LoteAdministrativo | null>(null);

  const [mensajeExito, setMensajeExito] =
    useState("");

  // ==========================================
  // CONSULTAR LOTES EN DJANGO
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    async function cargarLotes() {
      setCargando(true);
      setError("");

      try {
        const datos = await obtenerLotesAdministrativos(
          controller.signal
        );

        if (!controller.signal.aborted) {
          setLotes(datos);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron cargar los lotes."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargarLotes();

    return () => controller.abort();
  }, [recarga]);

  // ==========================================
  // COMPATIBILIDAD CON ENLACES ANTERIORES
  // /lotes?detalle=1
  // ==========================================

  const detalleSolicitado = parametros.get("detalle");

  useEffect(() => {
    if (!detalleSolicitado || cargando || error) {
      return;
    }

    const loteEncontrado = lotes.find(
      (lote) => String(lote.id) === detalleSolicitado
    );

    if (loteEncontrado) {
      navegar(
        `/lotes/${encodeURIComponent(
          String(loteEncontrado.id)
        )}`,
        { replace: true }
      );
    }
  }, [
    detalleSolicitado,
    lotes,
    cargando,
    error,
    navegar,
  ]);

  // ==========================================
  // ESTADÍSTICAS REALES
  // ==========================================

  const estadisticas = useMemo(() => {
    return {
      total: lotes.length,

      activos: lotes.filter(
        (lote) => lote.estado === "ACTIVO"
      ).length,

      inactivos: lotes.filter(
        (lote) => lote.estado === "INACTIVO"
      ).length,

      animales: lotes.reduce(
        (total, lote) =>
          total + Number(lote.totalAnimales || 0),
        0
      ),
    };
  }, [lotes]);

  // ==========================================
  // FILTRAR LOTES
  // ==========================================

  const lotesFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return lotes.filter((lote) => {
      const coincideBusqueda =
        lote.codigo.toLowerCase().includes(texto) ||
        lote.nombre.toLowerCase().includes(texto) ||
        (lote.descripcion ?? "")
          .toLowerCase()
          .includes(texto);

      const coincideEstado =
        filtro === "TODOS" || lote.estado === filtro;

      return coincideBusqueda && coincideEstado;
    });
  }, [lotes, busqueda, filtro]);

  // ==========================================
  // ACCIONES
  // ==========================================

  function actualizarLotes() {
    setMensajeExito("");
    setRecarga((actual) => actual + 1);
  }

  function loteCreado() {
    setFormularioAbierto(false);
    setMensajeExito(
      "El nuevo lote se registró correctamente."
    );
    setBusqueda("");
    setFiltro("TODOS");
    setRecarga((actual) => actual + 1);
  }

  function loteActualizado() {
    setLoteEditar(null);
    setMensajeExito(
      "Los cambios del lote se guardaron correctamente."
    );
    setRecarga((actual) => actual + 1);
  }

  function abrirLote(lote: LoteAdministrativo) {
    const id = String(lote.id);

    if (!id || id === "undefined" || id === "null") {
      setError("El identificador del lote no es válido.");
      return;
    }

    navegar(`/lotes/${encodeURIComponent(id)}`);
  }

  // ==========================================
  // INTERFAZ PRINCIPAL
  // ==========================================

  return (
    <div className="space-y-6">

      {/* ENCABEZADO */}
      <section className="rounded-3xl bg-amber-400 p-6 text-slate-950 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="mb-3 flex items-center gap-2">
              <Warehouse size={21} />

              <span className="text-sm font-bold">
                Mi Granja
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Mis Lotes
            </h1>

            <p className="mt-2 max-w-xl text-sm text-slate-800 sm:text-base">
              Administra tus lotes ganaderos, consulta
              los animales y lleva el control de cada
              etapa de su crianza.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setMensajeExito("");
              setFormularioAbierto(true);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white transition hover:bg-slate-800"
          >
            <Plus size={20} />
            Nuevo lote
          </button>
        </div>
      </section>

      {/* ESTADÍSTICAS */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <Layers3
            size={23}
            className="text-blue-600"
          />
          <p className="mt-4 text-3xl font-extrabold text-slate-900">
            {estadisticas.total}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Total de lotes
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <CheckCircle2
            size={23}
            className="text-emerald-600"
          />
          <p className="mt-4 text-3xl font-extrabold text-slate-900">
            {estadisticas.activos}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Lotes activos
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <Layers3
            size={23}
            className="text-amber-600"
          />
          <p className="mt-4 text-3xl font-extrabold text-slate-900">
            {estadisticas.inactivos}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Lotes inactivos
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <Beef
            size={23}
            className="text-violet-600"
          />
          <p className="mt-4 text-3xl font-extrabold text-slate-900">
            {estadisticas.animales}
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Animales en lotes
          </p>
        </div>

      </section>

      {/* MENSAJE DE ÉXITO */}
      {mensajeExito && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800"
        >
          <CheckCircle2 size={21} />

          <span className="flex-1">
            {mensajeExito}
          </span>

          <button
            type="button"
            aria-label="Cerrar mensaje"
            onClick={() => setMensajeExito("")}
          >
            <X size={19} />
          </button>
        </div>
      )}

      {/* FILTROS */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              placeholder="Buscar por nombre, código o descripción..."
              value={busqueda}
              onChange={(evento) =>
                setBusqueda(evento.target.value)
              }
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-amber-400"
            />
          </div>

          <select
            value={filtro}
            onChange={(evento) =>
              setFiltro(
                evento.target.value as FiltroEstado
              )
            }
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-amber-400"
          >
            <option value="TODOS">
              Todos los lotes
            </option>

            <option value="ACTIVO">
              Activos
            </option>

            <option value="INACTIVO">
              Inactivos
            </option>
          </select>

          <button
            type="button"
            onClick={actualizarLotes}
            disabled={cargando}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={18}
              className={cargando ? "animate-spin" : ""}
            />
            Actualizar
          </button>

        </div>
      </section>

      {/* ERROR DE GRAPHQL */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"
        >
          <CircleAlert size={21} />
          <span>{error}</span>
        </div>
      )}

      {/* CARGANDO */}
      {cargando && (
        <div className="flex min-h-52 flex-col items-center justify-center gap-3 text-slate-500">
          <RefreshCw
            size={30}
            className="animate-spin"
          />
          <p>Cargando lotes...</p>
        </div>
      )}

      {/* SIN LOTES */}
      {!cargando && !error && lotesFiltrados.length === 0 && (
        <section className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <Warehouse
            size={44}
            className="text-slate-300"
          />

          <h2 className="mt-4 text-xl font-bold text-slate-800">
            No se encontraron lotes
          </h2>

          <p className="mt-2 max-w-sm text-sm text-slate-500">
            Registra tu primer lote o modifica los
            filtros para encontrar uno existente.
          </p>

          <button
            type="button"
            onClick={() => setFormularioAbierto(true)}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800"
          >
            <Plus size={19} />
            Crear lote
          </button>
        </section>
      )}

      {/* TARJETAS DE LOTES */}
      {!cargando && !error && lotesFiltrados.length > 0 && (
        <section className="space-y-4">

          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900">
              Lotes registrados
            </h2>

            <span className="text-sm text-slate-500">
              {lotesFiltrados.length} resultados
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {lotesFiltrados.map((lote) => {
              const activo = lote.estado === "ACTIVO";

              return (
                <article
                  key={lote.id}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                >

                  {/* CABECERA DE TARJETA */}
                  <div className="flex items-start justify-between gap-3 bg-slate-50 p-5">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="rounded-2xl bg-amber-100 p-3 text-amber-800">
                        <Beef size={26} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold uppercase tracking-wide text-slate-500">
                          {lote.codigo}
                        </p>

                        <h3 className="mt-1 break-words text-lg font-extrabold text-slate-900">
                          {lote.nombre}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                        activo
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {activo ? "Activo" : "Inactivo"}
                    </span>
                  </div>

                  {/* INFORMACIÓN DEL LOTE */}
                  <div className="space-y-4 p-5">

                    <p className="min-h-10 text-sm leading-6 text-slate-600">
                      {lote.descripcion ||
                        "Lote ganadero sin descripción registrada."}
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-emerald-50 p-4">
                        <Beef
                          size={19}
                          className="text-emerald-700"
                        />

                        <p className="mt-2 text-2xl font-extrabold text-slate-900">
                          {lote.totalAnimales}
                        </p>

                        <p className="text-xs text-slate-500">
                          Animales actuales
                        </p>
                      </div>

                      <div className="rounded-2xl bg-slate-100 p-4">
                        <CalendarDays
                          size={19}
                          className="text-slate-600"
                        />

                        <p className="mt-3 text-xs font-bold text-slate-800">
                          {formatearFecha(
                            lote.fechaCreacion
                          )}
                        </p>

                        <p className="mt-2 text-xs text-slate-500">
                          Fecha de creación
                        </p>
                      </div>
                    </div>

                    {/* ACCIONES */}
                    <div className="grid grid-cols-[1fr_auto] gap-2 pt-2">

                      <button
                        type="button"
                        onClick={() => abrirLote(lote)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
                      >
                        Administrar lote
                        <ChevronRight size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setMensajeExito("");
                          setLoteEditar(lote);
                        }}
                        aria-label={`Editar lote ${lote.nombre}`}
                        title="Editar lote"
                        className="rounded-xl border border-slate-200 p-3 text-slate-700 transition hover:bg-slate-100"
                      >
                        <Pencil size={18} />
                      </button>

                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* MODAL CREAR LOTE */}
      {formularioAbierto && (
        <FormularioLote
          onCerrar={() =>
            setFormularioAbierto(false)
          }
          onGuardado={loteCreado}
        />
      )}

      {/* MODAL EDITAR LOTE */}
      {loteEditar && (
        <FormularioEditarLote
          lote={loteEditar}
          onCerrar={() =>
            setLoteEditar(null)
          }
          onGuardado={loteActualizado}
        />
      )}

    </div>
  );
}
