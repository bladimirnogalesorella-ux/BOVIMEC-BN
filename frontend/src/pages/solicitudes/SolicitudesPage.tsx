
import { useEffect, useMemo, useState } from "react";
import {
  ClipboardList,
  Clock3,
  CheckCircle2,

  Search,
  RefreshCw,
  Plus,
  Eye,
  Pencil,
  X,
  AlertCircle,
  Loader2,
  Beef,
} from "lucide-react";

import {
  obtenerSolicitudesAdministrativas,
  obtenerDetalleSolicitud,
  crearSolicitudAdministrativa,
  actualizarEstadoSolicitud,
  aprobarSolicitudCompra,
  type SolicitudAdministrativa,
  type DetalleSolicitudAdministrativa,
  type EstadoSolicitud,
} from "../../services/solicitudesService";

import {
  obtenerCompradoresAdministrativos,
  type CompradorAdministrativo,
} from "../../services/compradoresService";

import {
  obtenerGanadoAdministrativo,
} from "../../services/ganadoService";

type FiltroEstado = "TODOS" | EstadoSolicitud;

interface AnimalSeleccionable {
  id: string;
  codigo: string;
  nombreIdentificador: string;
  estado: string;
  publicado: boolean;
}

function formatearFecha(valor: string) {
  const fecha = new Date(valor);

  return Number.isNaN(fecha.getTime())
    ? "Sin fecha"
    : fecha.toLocaleString("es-BO", {
        dateStyle: "short",
        timeStyle: "short",
      });
}

function formatearPrecio(valor: string) {
  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return valor;
  }

  return new Intl.NumberFormat("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numero);
}

function colorEstado(estado: EstadoSolicitud) {
  switch (estado) {
    case "PENDIENTE":
      return "bg-amber-50 text-amber-700";
    case "REVISADA":
      return "bg-blue-50 text-blue-700";
    case "ACEPTADA":
      return "bg-emerald-50 text-emerald-700";
    case "RECHAZADA":
      return "bg-red-50 text-red-700";
    case "CANCELADA":
      return "bg-slate-100 text-slate-600";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

export default function SolicitudesPage() {
  const [solicitudes, setSolicitudes] = useState<
    SolicitudAdministrativa[]
  >([]);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<FiltroEstado>("TODOS");
  const [recarga, setRecarga] = useState(0);

  const [detalleId, setDetalleId] = useState<number | null>(
    null
  );

  const [detalle, setDetalle] = useState<
    DetalleSolicitudAdministrativa | null
  >(null);

  const [cargandoDetalle, setCargandoDetalle] = useState(false);
  const [errorDetalle, setErrorDetalle] = useState("");

  const [solicitudEditar, setSolicitudEditar] = useState<
    SolicitudAdministrativa | null
  >(null);

  const [estadoEditar, setEstadoEditar] =
    useState<EstadoSolicitud>("PENDIENTE");

  const [observacionEditar, setObservacionEditar] =
    useState("");

  const [formularioAbierto, setFormularioAbierto] =
    useState(false);

  const [compradores, setCompradores] = useState<
    CompradorAdministrativo[]
  >([]);

  const [animales, setAnimales] = useState<
    AnimalSeleccionable[]
  >([]);

  const [compradorId, setCompradorId] = useState("");
  const [animalesIds, setAnimalesIds] = useState<number[]>([]);
  const [observacionNueva, setObservacionNueva] = useState("");

  const [cargandoOpciones, setCargandoOpciones] =
    useState(false);
  const [solicitudAprobar, setSolicitudAprobar] =
    useState<SolicitudAdministrativa | null>(null);

  const [fechaAprobacion, setFechaAprobacion] = useState("");
  const [observacionAprobacion, setObservacionAprobacion] =
    useState("");
  const [guardando, setGuardando] = useState(false);
  const [errorFormulario, setErrorFormulario] = useState("");

  // ==========================================
  // LISTADO DE SOLICITUDES
  // ==========================================

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setError("");

      try {
        const resultado =
          await obtenerSolicitudesAdministrativas(
            controlador.signal
          );

        if (!controlador.signal.aborted) {
          setSolicitudes(resultado);
        }
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron cargar las solicitudes."
          );
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargar();

    return () => controlador.abort();
  }, [recarga]);

  // ==========================================
  // DETALLE DE SOLICITUD
  // ==========================================

  useEffect(() => {
    if (detalleId === null) {
      return;
    }

    const controlador = new AbortController();

    async function cargarDetalle() {
      setCargandoDetalle(true);
      setErrorDetalle("");
      setDetalle(null);

      try {
        const resultado = await obtenerDetalleSolicitud(
          detalleId!,
          controlador.signal
        );

        if (!controlador.signal.aborted) {
          setDetalle(resultado);
        }
      } catch (err) {
        if (!controlador.signal.aborted) {
          setErrorDetalle(
            err instanceof Error
              ? err.message
              : "No se pudo cargar el detalle."
          );
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargandoDetalle(false);
        }
      }
    }

    void cargarDetalle();

    return () => controlador.abort();
  }, [detalleId]);

  // ==========================================
  // ESTADÍSTICAS
  // ==========================================

  const estadisticas = useMemo(
    () => ({
      total: solicitudes.length,
      pendientes: solicitudes.filter(
        (s) => s.estado === "PENDIENTE"
      ).length,
      revisadas: solicitudes.filter(
        (s) => s.estado === "REVISADA"
      ).length,
      aceptadas: solicitudes.filter(
        (s) => s.estado === "ACEPTADA"
      ).length,
    }),
    [solicitudes]
  );

  // ==========================================
  // BUSCADOR Y FILTROS
  // ==========================================

  const filtradas = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return solicitudes.filter((s) => {
      const comprador = s.comprador;

      const coincideBusqueda = [
        s.id,
        comprador.nombres,
        comprador.apellidos,
        comprador.telefono,
        comprador.ciNit || "",
      ].some((valor) =>
        valor.toLowerCase().includes(texto)
      );

      const coincideEstado =
        filtro === "TODOS" || s.estado === filtro;

      return coincideBusqueda && coincideEstado;
    });
  }, [solicitudes, busqueda, filtro]);

  // ==========================================
  // ABRIR REGISTRO MANUAL
  // ==========================================

  async function abrirRegistro() {
    setFormularioAbierto(true);
    setErrorFormulario("");
    setCompradorId("");
    setAnimalesIds([]);
    setObservacionNueva("");
    setCargandoOpciones(true);

    try {
      const [listaCompradores, listaAnimales] =
        await Promise.all([
          obtenerCompradoresAdministrativos(),
          obtenerGanadoAdministrativo(),
        ]);

      setCompradores(
        listaCompradores.filter(
          (c) => c.estado === "ACTIVO"
        )
      );

      setAnimales(
        listaAnimales
          .filter(
            (a) =>
              a.estado === "DISPONIBLE" &&
              a.publicado
          )
          .map((a) => ({
            id: a.id,
            codigo: a.codigo,
            nombreIdentificador: a.nombreIdentificador,
            estado: a.estado,
            publicado: a.publicado,
          }))
      );
    } catch (err) {
      setErrorFormulario(
        err instanceof Error
          ? err.message
          : "No se pudieron cargar los datos."
      );
    } finally {
      setCargandoOpciones(false);
    }
  }

  function alternarAnimal(id: number) {
    setAnimalesIds((actual) =>
      actual.includes(id)
        ? actual.filter((valor) => valor !== id)
        : [...actual, id]
    );
  }

  async function guardarSolicitud(
    evento: React.FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando) return;

    setErrorFormulario("");

    const comprador = Number(compradorId);

    if (!Number.isSafeInteger(comprador) || comprador <= 0) {
      setErrorFormulario("Selecciona un comprador.");
      return;
    }

    if (animalesIds.length === 0) {
      setErrorFormulario(
        "Selecciona al menos un animal."
      );
      return;
    }

    setGuardando(true);

    try {
      const resultado = await crearSolicitudAdministrativa({
        compradorId: comprador,
        ganadoIds: animalesIds,
        observacion: observacionNueva.trim(),
      });

      if (!resultado.exito) {
        setErrorFormulario(resultado.mensaje);
        return;
      }

      setFormularioAbierto(false);
      setExito(resultado.mensaje);
      setRecarga((n) => n + 1);
    } catch (err) {
      setErrorFormulario(
        err instanceof Error
          ? err.message
          : "No se pudo registrar la solicitud."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ==========================================
  // ACTUALIZAR ESTADO
  // ==========================================

  function abrirEdicion(s: SolicitudAdministrativa) {
    setSolicitudEditar(s);
    setEstadoEditar(s.estado);
    setObservacionEditar(s.observacion || "");
    setErrorFormulario("");
  }

  async function guardarEstado(
    evento: React.FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (!solicitudEditar || guardando) {
      return;
    }

    setGuardando(true);
    setErrorFormulario("");

    try {
      const resultado = await actualizarEstadoSolicitud({
        solicitudId: Number(solicitudEditar.id),
        estado: estadoEditar,
        observacion: observacionEditar.trim(),
      });

      if (!resultado.exito) {
        setErrorFormulario(resultado.mensaje);
        return;
      }

      setSolicitudEditar(null);
      setExito(resultado.mensaje);
      setRecarga((n) => n + 1);
    } catch (err) {
      setErrorFormulario(
        err instanceof Error
          ? err.message
          : "No se pudo actualizar la solicitud."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ==========================================
  // APROBAR SOLICITUD Y GENERAR RESERVA
  // ==========================================

  function abrirAprobacion(solicitud: SolicitudAdministrativa) {
    setSolicitudAprobar(solicitud);
    setFechaAprobacion("");
    setObservacionAprobacion("");
    setErrorFormulario("");
  }

  async function confirmarAprobacion(
    evento: React.FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (!solicitudAprobar || guardando) return;

    setErrorFormulario("");

    const fecha = new Date(fechaAprobacion);

    if (
      Number.isNaN(fecha.getTime()) ||
      fecha.getTime() <= Date.now()
    ) {
      setErrorFormulario(
        "Selecciona una fecha de vencimiento futura."
      );
      return;
    }

    setGuardando(true);

    try {
      const resultado = await aprobarSolicitudCompra({
        solicitudId: Number(solicitudAprobar.id),
        fechaVencimiento: fecha.toISOString(),
        observacion: observacionAprobacion.trim(),
      });

      if (!resultado.exito) {
        setErrorFormulario(resultado.mensaje);
        return;
      }

      setSolicitudAprobar(null);
      setExito(resultado.mensaje);
      setRecarga((n) => n + 1);
    } catch (err) {
      setErrorFormulario(
        err instanceof Error
          ? err.message
          : "No se pudo aprobar la solicitud."
      );
    } finally {
      setGuardando(false);
    }
  }


  const tarjetas = [
    {
      titulo: "Total solicitudes",
      valor: estadisticas.total,
      icono: ClipboardList,
      fondo: "bg-blue-50",
      color: "text-blue-600",
    },
    {
      titulo: "Pendientes",
      valor: estadisticas.pendientes,
      icono: Clock3,
      fondo: "bg-amber-50",
      color: "text-amber-600",
    },
    {
      titulo: "Revisadas",
      valor: estadisticas.revisadas,
      icono: CheckCircle2,
      fondo: "bg-indigo-50",
      color: "text-indigo-600",
    },
    {
      titulo: "Aceptadas",
      valor: estadisticas.aceptadas,
      icono: CheckCircle2,
      fondo: "bg-emerald-50",
      color: "text-emerald-600",
    },
  ];

  return (
    <div className="space-y-7">
      {/* ENCABEZADO */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-emerald-600">
            Administración comercial
          </p>

          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Solicitudes de compra
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Consulta y gestiona las solicitudes de ganado.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setRecarga((n) => n + 1)}
            disabled={cargando}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Actualizar
          </button>

          <button
            type="button"
            onClick={() => void abrirRegistro()}
            className="flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            <Plus size={18} />
            Nueva solicitud
          </button>
        </div>
      </div>

      {/* MENSAJE DE ÉXITO */}

      {exito && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <CheckCircle2 size={19} />
          <span>{exito}</span>
          <button
            type="button"
            onClick={() => setExito("")}
            aria-label="Cerrar mensaje"
            className="ml-auto"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* ESTADÍSTICAS */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tarjetas.map((tarjeta) => {
          const Icono = tarjeta.icono;

          return (
            <div
              key={tarjeta.titulo}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  {tarjeta.titulo}
                </span>

                <span
                  className={`rounded-xl p-3 ${tarjeta.fondo} ${tarjeta.color}`}
                >
                  <Icono size={21} />
                </span>
              </div>

              <p className="mt-4 text-3xl font-bold text-slate-900">
                {tarjeta.valor}
              </p>
            </div>
          );
        })}
      </div>

      {/* LISTADO */}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Solicitudes registradas
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {filtradas.length} resultados
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-3 text-slate-400"
              />
              <input
                type="search"
                placeholder="Buscar solicitud..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm"
              />
            </div>

            <select
              value={filtro}
              onChange={(e) =>
                setFiltro(e.target.value as FiltroEstado)
              }
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
            >
              <option value="TODOS">Todos los estados</option>
              <option value="PENDIENTE">Pendientes</option>
              <option value="REVISADA">Revisadas</option>
              <option value="ACEPTADA">Aceptadas</option>
              <option value="RECHAZADA">Rechazadas</option>
              <option value="CANCELADA">Canceladas</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-5 text-sm text-red-600">
            <AlertCircle size={19} />
            {error}
          </div>
        )}

        {cargando ? (
          <div className="flex items-center justify-center gap-3 p-16 text-slate-500">
            <Loader2 size={24} className="animate-spin" />
            Cargando solicitudes...
          </div>
        ) : !error && filtradas.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            No se encontraron solicitudes de compra.
          </div>
        ) : !error ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Solicitud</th>
                  <th className="px-5 py-4">Comprador</th>
                  <th className="px-5 py-4">Fecha</th>
                  <th className="px-5 py-4">Animales</th>
                  <th className="px-5 py-4">Estado</th>
                  <th className="px-5 py-4 text-right">
                    Acciones
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filtradas.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-bold">
                      #{s.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {s.comprador.nombres}{" "}
                        {s.comprador.apellidos}
                      </p>
                      <p className="text-xs text-slate-500">
                        {s.comprador.telefono}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {formatearFecha(s.fecha)}
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-2">
                        <Beef size={16} />
                        {s.totalAnimales}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${colorEstado(s.estado)}`}
                      >
                        {s.estado}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        {(s.estado === "PENDIENTE" ||
  s.estado === "REVISADA") && (
  <button
    type="button"
    onClick={() => abrirAprobacion(s)}
    className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
  >
    <CheckCircle2 size={15} />
    Aprobar y reservar
  </button>
)}
                        <button
                          type="button"
                          onClick={() =>
                            setDetalleId(Number(s.id))
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700"
                        >
                          <Eye size={15} />
                          Detalle
                        </button>

                        <button
                          type="button"
                          onClick={() => abrirEdicion(s)}
                          disabled={
                            s.estado === "ACEPTADA" ||
                            s.estado === "RECHAZADA" ||
                            s.estado === "CANCELADA"
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Pencil size={15} />
                          Gestionar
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

      {/* DETALLE */}

      {detalleId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex justify-between">
              <h2 className="text-xl font-bold">
                Detalle de solicitud #{detalleId}
              </h2>
              <button
                type="button"
                onClick={() => setDetalleId(null)}
                aria-label="Cerrar detalle"
              >
                <X size={22} />
              </button>
            </div>

            {cargandoDetalle ? (
              <p className="py-10 text-center text-slate-500">
                Cargando detalle...
              </p>
            ) : errorDetalle ? (
              <p className="text-red-600">{errorDetalle}</p>
            ) : !detalle ? (
              <p>No se encontró la solicitud.</p>
            ) : (
              <>
                <div className="mb-6 rounded-xl bg-slate-50 p-4 text-sm">
                  <p>
                    <strong>Comprador:</strong>{" "}
                    {detalle.solicitud.comprador.nombres}{" "}
                    {detalle.solicitud.comprador.apellidos}
                  </p>
                  <p className="mt-2">
                    <strong>Teléfono:</strong>{" "}
                    {detalle.solicitud.comprador.telefono}
                  </p>
                  <p className="mt-2">
                    <strong>Estado:</strong>{" "}
                    {detalle.solicitud.estado}
                  </p>
                  <p className="mt-2">
                    <strong>Observación:</strong>{" "}
                    {detalle.solicitud.observacion || "Sin observación"}
                  </p>
                </div>

                <h3 className="mb-3 font-bold text-slate-900">
                  Animales solicitados
                </h3>

                {detalle.animales.length === 0 ? (
                  <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-700">
                    Esta solicitud no tiene animales asociados.
                  </p>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-4 py-3">Código</th>
                          <th className="px-4 py-3">Animal</th>
                          <th className="px-4 py-3">Raza</th>
                          <th className="px-4 py-3">Precio (Bs)</th>
                          <th className="px-4 py-3">Estado actual</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {detalle.animales.map((animal) => (
                          <tr key={animal.id}>
                            <td className="px-4 py-3 font-semibold">
                              {animal.codigo}
                            </td>
                            <td className="px-4 py-3">
                              {animal.nombreIdentificador}
                            </td>
                            <td className="px-4 py-3">
                              {animal.raza}
                            </td>
                            <td className="px-4 py-3">
                              {formatearPrecio(animal.precio)}
                            </td>
                            <td className="px-4 py-3">
                              {animal.estado}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* FORMULARIO DE REGISTRO */}

      {formularioAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex justify-between">
              <h2 className="text-xl font-bold">
                Nueva solicitud
              </h2>
              <button
                type="button"
                disabled={guardando}
                onClick={() => setFormularioAbierto(false)}
                aria-label="Cerrar formulario"
              >
                <X size={22} />
              </button>
            </div>

            {cargandoOpciones ? (
              <p className="py-8 text-center text-slate-500">
                Cargando compradores y animales...
              </p>
            ) : (
              <form onSubmit={guardarSolicitud} className="space-y-4">
                <label className="block text-sm font-medium">
                  Comprador
                  <select
                    required
                    value={compradorId}
                    onChange={(e) => setCompradorId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
                  >
                    <option value="">Selecciona un comprador</option>
                    {compradores.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nombres} {c.apellidos}
                      </option>
                    ))}
                  </select>
                </label>

                <div>
                  <p className="mb-2 text-sm font-medium">
                    Animales disponibles y publicados
                  </p>

                  <div className="max-h-48 space-y-2 overflow-y-auto rounded-xl border border-slate-200 p-3">
                    {animales.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        No hay animales disponibles y publicados.
                      </p>
                    ) : (
                      animales.map((animal) => {
                        const id = Number(animal.id);

                        return (
                          <label
                            key={animal.id}
                            className="flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50"
                          >
                            <input
                              type="checkbox"
                              checked={animalesIds.includes(id)}
                              onChange={() => alternarAnimal(id)}
                            />
                            <span className="text-sm">
                              {animal.codigo} —{" "}
                              {animal.nombreIdentificador}
                            </span>
                          </label>
                        );
                      })
                    )}
                  </div>
                </div>

                <label className="block text-sm font-medium">
                  Observación
                  <textarea
                    rows={3}
                    value={observacionNueva}
                    onChange={(e) =>
                      setObservacionNueva(e.target.value)
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
                  />
                </label>

                {errorFormulario && (
                  <p role="alert" className="text-sm text-red-600">
                    {errorFormulario}
                  </p>
                )}

                <div className="flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    disabled={guardando}
                    onClick={() => setFormularioAbierto(false)}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm"
                  >
                    Cancelar
                  </button>

                  <button
                    type="submit"
                    disabled={guardando || animales.length === 0}
                    className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                  >
                    {guardando
                      ? "Guardando..."
                      : "Registrar solicitud"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* FORMULARIO DE GESTIÓN */}

      {solicitudEditar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex justify-between">
              <h2 className="text-xl font-bold">
                Gestionar solicitud #{solicitudEditar.id}
              </h2>
              <button
                type="button"
                disabled={guardando}
                onClick={() => setSolicitudEditar(null)}
                aria-label="Cerrar gestión"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={guardarEstado} className="space-y-4">
              <label className="block text-sm font-medium">
                Estado
                <select
                  value={estadoEditar}
                  onChange={(e) =>
                    setEstadoEditar(
                      e.target.value as EstadoSolicitud
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
                >
                  <option value="PENDIENTE">Pendiente</option>
                  <option value="REVISADA">Revisada</option>
                  <option value="RECHAZADA">Rechazada</option>
                  <option value="CANCELADA">Cancelada</option>
                </select>
              </label>

              <label className="block text-sm font-medium">
                Observación
                <textarea
                  rows={4}
                  value={observacionEditar}
                  onChange={(e) =>
                    setObservacionEditar(e.target.value)
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
                />
              </label>

              <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
                La aceptación requiere el proceso de reservas.
                Cambiar el estado aquí no reserva animales.
              </p>

              {errorFormulario && (
                <p role="alert" className="text-sm text-red-600">
                  {errorFormulario}
                </p>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  disabled={guardando}
                  onClick={() => setSolicitudEditar(null)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={guardando}
                  className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {guardando
                    ? "Guardando..."
                    : "Guardar cambios"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* FORMULARIO DE APROBACIÓN */}

      {solicitudAprobar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-slate-900">
                Aprobar solicitud #{solicitudAprobar.id}
              </h2>

              <button
                type="button"
                disabled={guardando}
                onClick={() => setSolicitudAprobar(null)}
                aria-label="Cerrar aprobación"
              >
                <X size={22} />
              </button>
            </div>

            <div className="mb-5 rounded-xl bg-slate-50 p-4 text-sm">
              <p>
                <strong>Comprador:</strong>{" "}
                {solicitudAprobar.comprador.nombres}{" "}
                {solicitudAprobar.comprador.apellidos}
              </p>

              <p className="mt-2">
                <strong>Animales solicitados:</strong>{" "}
                {solicitudAprobar.totalAnimales}
              </p>
            </div>

            <form
              onSubmit={confirmarAprobacion}
              className="space-y-4"
            >
              <label className="block text-sm font-medium">
                Fecha y hora de vencimiento de la reserva

                <input
                  type="datetime-local"
                  required
                  value={fechaAprobacion}
                  onChange={(e) =>
                    setFechaAprobacion(e.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
                />
              </label>

              <label className="block text-sm font-medium">
                Observación

                <textarea
                  rows={3}
                  value={observacionAprobacion}
                  onChange={(e) =>
                    setObservacionAprobacion(e.target.value)
                  }
                  placeholder="Condiciones de la reserva..."
                  className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3"
                />
              </label>

              <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                Al confirmar, se creará una reserva activa,
                la solicitud pasará a ACEPTADA y los animales
                pasarán a RESERVADO. No se registrará ninguna venta.
              </p>

              {errorFormulario && (
                <p role="alert" className="text-sm text-red-600">
                  {errorFormulario}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  disabled={guardando}
                  onClick={() => setSolicitudAprobar(null)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm"
                >
                  Volver
                </button>

                <button
                  type="submit"
                  disabled={guardando || !fechaAprobacion}
                  className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {guardando
                    ? "Aprobando..."
                    : "Confirmar aprobación"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
