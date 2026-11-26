
import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";

import {
  CalendarClock,
  ClipboardList,
  CheckCircle2,
  XCircle,
  Plus,
  Search,
  Eye,
  RefreshCw,
  X,
  AlertCircle,
  Loader2,
  Beef,
  Ban,
} from "lucide-react";

import {
  obtenerReservasAdministrativas,
  obtenerDetalleReserva,
  crearReservaAdministrativa,
  cancelarReservaAdministrativa,
  type ReservaAdministrativa,
  type DetalleReservaAdministrativa,
  type EstadoReserva,
} from "../../services/reservasService";

import {
  obtenerCompradoresAdministrativos,
} from "../../services/compradoresService";

import {
  obtenerGanadoAdministrativo,
} from "../../services/ganadoService";

type FiltroEstado = "TODAS" | EstadoReserva;

interface OpcionComprador {
  id: string;
  nombres: string;
  apellidos: string;
}

interface OpcionAnimal {
  id: string;
  codigo: string;
  nombreIdentificador: string;
  precio: string;
}

function fechaLegible(valor: string): string {
  const fecha = new Date(valor);

  if (Number.isNaN(fecha.getTime())) {
    return "Fecha no disponible";
  }

  return fecha.toLocaleString("es-BO", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

function precioLegible(valor: string): string {
  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return valor;
  }

  return numero.toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function estiloEstado(estado: EstadoReserva): string {
  switch (estado) {
    case "ACTIVA":
      return "bg-emerald-50 text-emerald-700";
    case "VENCIDA":
      return "bg-amber-50 text-amber-700";
    case "CANCELADA":
      return "bg-red-50 text-red-700";
    case "CONCRETADA":
      return "bg-blue-50 text-blue-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

function nombreComprador(reserva: ReservaAdministrativa) {
  return (
    reserva.comprador.nombres +
    " " +
    reserva.comprador.apellidos
  );
}

export default function ReservasPage() {
  const [reservas, setReservas] = useState<
    ReservaAdministrativa[]
  >([]);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [recarga, setRecarga] = useState(0);

  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] =
    useState<FiltroEstado>("TODAS");

  const [detalleId, setDetalleId] =
    useState<number | null>(null);

  const [detalle, setDetalle] = useState<
    DetalleReservaAdministrativa | null
  >(null);

  const [cargandoDetalle, setCargandoDetalle] =
    useState(false);

  const [errorDetalle, setErrorDetalle] = useState("");

  const [mostrarRegistro, setMostrarRegistro] =
    useState(false);

  const [compradores, setCompradores] = useState<
    OpcionComprador[]
  >([]);

  const [animales, setAnimales] = useState<
    OpcionAnimal[]
  >([]);

  const [compradorId, setCompradorId] = useState("");
  const [animalesIds, setAnimalesIds] =
    useState<number[]>([]);

  const [fechaVencimiento, setFechaVencimiento] =
    useState("");

  const [observacion, setObservacion] = useState("");

  const [cargandoOpciones, setCargandoOpciones] =
    useState(false);

  const [reservaCancelar, setReservaCancelar] =
    useState<ReservaAdministrativa | null>(null);

  const [motivoCancelacion, setMotivoCancelacion] =
    useState("");

  const [guardando, setGuardando] = useState(false);
  const [errorFormulario, setErrorFormulario] =
    useState("");

  // ==========================================
  // CARGAR RESERVAS
  // ==========================================

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setError("");

      try {
        const datos =
          await obtenerReservasAdministrativas(
            controlador.signal
          );

        if (!controlador.signal.aborted) {
          setReservas(datos);
        }
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron cargar las reservas."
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
  // CARGAR DETALLE
  // ==========================================

  useEffect(() => {
    if (detalleId === null) return;

    const controlador = new AbortController();

    async function cargar() {
      setCargandoDetalle(true);
      setErrorDetalle("");
      setDetalle(null);

      try {
        const datos = await obtenerDetalleReserva(
          detalleId!,
          controlador.signal
        );

        if (!controlador.signal.aborted) {
          setDetalle(datos);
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

    void cargar();

    return () => controlador.abort();
  }, [detalleId]);

  // ==========================================
  // ESTADISTICAS
  // ==========================================

  const estadisticas = useMemo(
    () => ({
      total: reservas.length,
      activas: reservas.filter(
        (r) => r.estado === "ACTIVA"
      ).length,
      vencidas: reservas.filter(
        (r) => r.estado === "VENCIDA"
      ).length,
      canceladas: reservas.filter(
        (r) => r.estado === "CANCELADA"
      ).length,
    }),
    [reservas]
  );

  const reservasFiltradas = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return reservas.filter((reserva) => {
      const coincideBusqueda = [
        reserva.id,
        reserva.comprador.nombres,
        reserva.comprador.apellidos,
        reserva.comprador.telefono,
      ].some((valor) =>
        valor.toLowerCase().includes(texto)
      );

      const coincideFiltro =
        filtro === "TODAS" ||
        reserva.estado === filtro;

      return coincideBusqueda && coincideFiltro;
    });
  }, [reservas, busqueda, filtro]);

  // ==========================================
  // NUEVA RESERVA
  // ==========================================

  async function abrirRegistro() {
    setMostrarRegistro(true);
    setErrorFormulario("");
    setCompradorId("");
    setAnimalesIds([]);
    setFechaVencimiento("");
    setObservacion("");
    setCompradores([]);
    setAnimales([]);
    setCargandoOpciones(true);

    try {
      const [listaCompradores, listaAnimales] =
        await Promise.all([
          obtenerCompradoresAdministrativos(),
          obtenerGanadoAdministrativo(),
        ]);

      setCompradores(
        listaCompradores
          .filter((c) => c.estado === "ACTIVO")
          .map((c) => ({
            id: c.id,
            nombres: c.nombres,
            apellidos: c.apellidos,
          }))
      );

      setAnimales(
        listaAnimales
          .filter((a) => a.estado === "DISPONIBLE")
          .map((a) => ({
            id: a.id,
            codigo: a.codigo,
            nombreIdentificador:
              a.nombreIdentificador,
            precio: a.precio,
          }))
      );
    } catch (err) {
      setErrorFormulario(
        err instanceof Error
          ? err.message
          : "Error al cargar compradores y animales."
      );
    } finally {
      setCargandoOpciones(false);
    }
  }

  function alternarAnimal(id: number) {
    setAnimalesIds((actuales) =>
      actuales.includes(id)
        ? actuales.filter((valor) => valor !== id)
        : [...actuales, id]
    );
  }

  async function guardarReserva(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando) return;

    setErrorFormulario("");

    const idComprador = Number(compradorId);

    if (
      !Number.isSafeInteger(idComprador) ||
      idComprador <= 0
    ) {
      setErrorFormulario(
        "Selecciona un comprador válido."
      );
      return;
    }

    if (animalesIds.length === 0) {
      setErrorFormulario(
        "Debes seleccionar al menos un animal."
      );
      return;
    }

    if (!fechaVencimiento) {
      setErrorFormulario(
        "Selecciona la fecha de vencimiento."
      );
      return;
    }

    // datetime-local representa la hora local
    // del navegador; GraphQL recibirá ISO 8601.
    const fecha = new Date(fechaVencimiento);

    if (
      Number.isNaN(fecha.getTime()) ||
      fecha.getTime() <= Date.now()
    ) {
      setErrorFormulario(
        "La fecha de vencimiento debe ser futura."
      );
      return;
    }

    setGuardando(true);

    try {
      const resultado =
        await crearReservaAdministrativa({
          compradorId: idComprador,
          ganadoIds: animalesIds,
          fechaVencimiento: fecha.toISOString(),
          observacion: observacion.trim(),
        });

      if (!resultado.exito) {
        setErrorFormulario(resultado.mensaje);
        return;
      }

      setMostrarRegistro(false);
      setMensaje(resultado.mensaje);
      setRecarga((n) => n + 1);
    } catch (err) {
      setErrorFormulario(
        err instanceof Error
          ? err.message
          : "No se pudo crear la reserva."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ==========================================
  // CANCELAR RESERVA
  // ==========================================

  function abrirCancelacion(
    reserva: ReservaAdministrativa
  ) {
    setReservaCancelar(reserva);
    setMotivoCancelacion("");
    setErrorFormulario("");
  }

  async function confirmarCancelacion(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (!reservaCancelar || guardando) return;

    if (!motivoCancelacion.trim()) {
      setErrorFormulario(
        "Indica el motivo de cancelación."
      );
      return;
    }

    setGuardando(true);
    setErrorFormulario("");

    try {
      const resultado =
        await cancelarReservaAdministrativa({
          reservaId: Number(reservaCancelar.id),
          motivo: motivoCancelacion.trim(),
        });

      if (!resultado.exito) {
        setErrorFormulario(resultado.mensaje);
        return;
      }

      setReservaCancelar(null);
      setMensaje(resultado.mensaje);
      setRecarga((n) => n + 1);
    } catch (err) {
      setErrorFormulario(
        err instanceof Error
          ? err.message
          : "No se pudo cancelar la reserva."
      );
    } finally {
      setGuardando(false);
    }
  }

  const tarjetas = [
    {
      titulo: "Total reservas",
      valor: estadisticas.total,
      icono: ClipboardList,
      estilo: "bg-blue-50 text-blue-700",
    },
    {
      titulo: "Activas",
      valor: estadisticas.activas,
      icono: CheckCircle2,
      estilo: "bg-emerald-50 text-emerald-700",
    },
    {
      titulo: "Vencidas",
      valor: estadisticas.vencidas,
      icono: CalendarClock,
      estilo: "bg-amber-50 text-amber-700",
    },
    {
      titulo: "Canceladas",
      valor: estadisticas.canceladas,
      icono: XCircle,
      estilo: "bg-red-50 text-red-700",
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
            Gestión de Reservas
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Administra los animales reservados,
            vencimientos y cancelaciones.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={cargando}
            onClick={() => setRecarga((n) => n + 1)}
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
            Nueva reserva
          </button>
        </div>
      </div>

      {/* MENSAJES */}
      {mensaje && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <CheckCircle2 size={19} />
          {mensaje}

          <button
            type="button"
            onClick={() => setMensaje("")}
            className="ml-auto"
            aria-label="Cerrar aviso"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={19} />
          {error}
        </div>
      )}

      {/* TARJETAS */}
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
                  className={`rounded-xl p-3 ${tarjeta.estilo}`}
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
              Reservas registradas
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {reservasFiltradas.length} resultados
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
                placeholder="Buscar reserva..."
                value={busqueda}
                onChange={(e) =>
                  setBusqueda(e.target.value)
                }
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
              <option value="TODAS">Todos los estados</option>
              <option value="ACTIVA">Activas</option>
              <option value="VENCIDA">Vencidas</option>
              <option value="CANCELADA">Canceladas</option>
              <option value="CONCRETADA">Concretadas</option>
            </select>
          </div>
        </div>

        {cargando ? (
          <div className="flex items-center justify-center gap-3 p-16 text-slate-500">
            <Loader2
              size={24}
              className="animate-spin"
            />
            Cargando reservas...
          </div>
        ) : !error && reservasFiltradas.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            No se encontraron reservas.
          </div>
        ) : !error ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Reserva</th>
                  <th className="px-5 py-4">Comprador</th>
                  <th className="px-5 py-4">Registro</th>
                  <th className="px-5 py-4">Vencimiento</th>
                  <th className="px-5 py-4">Animales</th>
                  <th className="px-5 py-4">Estado</th>
                  <th className="px-5 py-4 text-right">
                    Acciones
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {reservasFiltradas.map((reserva) => (
                  <tr
                    key={reserva.id}
                    className="hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 font-bold text-slate-900">
                      #{reserva.id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {nombreComprador(reserva)}
                      </p>

                      <p className="text-xs text-slate-500">
                        {reserva.comprador.telefono}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {fechaLegible(reserva.fechaReserva)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {fechaLegible(reserva.fechaVencimiento)}
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-2">
                        <Beef size={16} />
                        {reserva.totalAnimales}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${estiloEstado(reserva.estado)}`}
                      >
                        {reserva.estado}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setDetalleId(Number(reserva.id))
                          }
                          className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700"
                        >
                          <Eye size={15} />
                          Detalle
                        </button>

                        {reserva.estado === "ACTIVA" && (
                          <button
                            type="button"
                            onClick={() =>
                              abrirCancelacion(reserva)
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700"
                          >
                            <Ban size={15} />
                            Cancelar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>

      {/* DETALLE DE RESERVA */}
      {detalleId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex justify-between gap-4">
              <h2 className="text-xl font-bold text-slate-900">
                Detalle de reserva #{detalleId}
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
                Cargando información...
              </p>
            ) : errorDetalle ? (
              <p role="alert" className="text-red-600">
                {errorDetalle}
              </p>
            ) : !detalle ? (
              <p>No se encontró la reserva.</p>
            ) : (
              <>
                <div className="mb-6 space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
                  <p>
                    <strong>Comprador:</strong>{" "}
                    {nombreComprador(detalle.reserva)}
                  </p>
                  <p>
                    <strong>Teléfono:</strong>{" "}
                    {detalle.reserva.comprador.telefono}
                  </p>
                  <p>
                    <strong>Fecha de registro:</strong>{" "}
                    {fechaLegible(
                      detalle.reserva.fechaReserva
                    )}
                  </p>
                  <p>
                    <strong>Vencimiento:</strong>{" "}
                    {fechaLegible(
                      detalle.reserva.fechaVencimiento
                    )}
                  </p>
                  <p>
                    <strong>Estado:</strong>{" "}
                    {detalle.reserva.estado}
                  </p>
                  <p>
                    <strong>Observación:</strong>{" "}
                    {detalle.reserva.observacion ||
                      "Sin observación"}
                  </p>
                </div>

                <h3 className="mb-3 font-bold text-slate-900">
                  Animales de la reserva
                </h3>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-600">
                      <tr>
                        <th className="px-4 py-3">Código</th>
                        <th className="px-4 py-3">Animal</th>
                        <th className="px-4 py-3">Raza</th>
                        <th className="px-4 py-3">Precio (Bs)</th>
                        <th className="px-4 py-3">Estado</th>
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
                            {precioLegible(animal.precio)}
                          </td>
                          <td className="px-4 py-3">
                            {animal.estado}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* REGISTRAR RESERVA */}
      {mostrarRegistro && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex justify-between gap-4">
              <h2 className="text-xl font-bold text-slate-900">
                Nueva reserva
              </h2>

              <button
                type="button"
                disabled={guardando}
                onClick={() => setMostrarRegistro(false)}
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
              <form
                onSubmit={guardarReserva}
                className="space-y-4"
              >
                <label className="block text-sm font-medium">
                  Comprador

                  <select
                    required
                    value={compradorId}
                    onChange={(e) =>
                      setCompradorId(e.target.value)
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
                  >
                    <option value="">
                      Selecciona un comprador
                    </option>

                    {compradores.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nombres} {c.apellidos}
                      </option>
                    ))}
                  </select>
                </label>

                <div>
                  <p className="mb-2 text-sm font-medium">
                    Animales disponibles
                  </p>

                  <div className="max-h-48 space-y-2 overflow-y-auto rounded-xl border border-slate-200 p-3">
                    {animales.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        No hay animales disponibles.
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
                              onChange={() =>
                                alternarAnimal(id)
                              }
                            />

                            <span className="text-sm">
                              {animal.codigo} —{" "}
                              {animal.nombreIdentificador}
                              <span className="ml-2 text-slate-500">
                                Bs{" "}
                                {precioLegible(
                                  animal.precio
                                )}
                              </span>
                            </span>
                          </label>
                        );
                      })
                    )}
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    Seleccionados: {animalesIds.length}
                  </p>
                </div>

                <label className="block text-sm font-medium">
                  Fecha y hora de vencimiento

                  <input
                    type="datetime-local"
                    required
                    value={fechaVencimiento}
                    onChange={(e) =>
                      setFechaVencimiento(e.target.value)
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
                  />
                </label>

                <label className="block text-sm font-medium">
                  Observación

                  <textarea
                    rows={3}
                    value={observacion}
                    onChange={(e) =>
                      setObservacion(e.target.value)
                    }
                    placeholder="Información de la reserva..."
                    className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
                  />
                </label>

                <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
                  Al registrar, los animales pasarán al
                  estado RESERVADO. Esta operación todavía
                  no registra ninguna venta.
                </p>

                {errorFormulario && (
                  <p
                    role="alert"
                    className="text-sm text-red-600"
                  >
                    {errorFormulario}
                  </p>
                )}

                <div className="flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    disabled={guardando}
                    onClick={() =>
                      setMostrarRegistro(false)
                    }
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm"
                  >
                    Volver
                  </button>

                  <button
                    type="submit"
                    disabled={
                      guardando ||
                      cargandoOpciones ||
                      animales.length === 0
                    }
                    className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                  >
                    {guardando
                      ? "Registrando..."
                      : "Registrar reserva"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* CANCELAR RESERVA */}
      {reservaCancelar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex justify-between gap-4">
              <h2 className="text-xl font-bold text-slate-900">
                Cancelar reserva #{reservaCancelar.id}
              </h2>

              <button
                type="button"
                disabled={guardando}
                onClick={() => setReservaCancelar(null)}
                aria-label="Cerrar cancelación"
              >
                <X size={22} />
              </button>
            </div>

            <p className="mb-4 text-sm text-slate-600">
              Vas a cancelar la reserva de{" "}
              <strong>
                {nombreComprador(reservaCancelar)}
              </strong>.
              Los animales reservados volverán a estar
              disponibles si cumplen las condiciones
              del sistema.
            </p>

            <form
              onSubmit={confirmarCancelacion}
              className="space-y-4"
            >
              <label className="block text-sm font-medium">
                Motivo de cancelación

                <textarea
                  required
                  rows={4}
                  value={motivoCancelacion}
                  onChange={(e) =>
                    setMotivoCancelacion(e.target.value)
                  }
                  placeholder="Explica por qué se cancela..."
                  className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3"
                />
              </label>

              {errorFormulario && (
                <p
                  role="alert"
                  className="text-sm text-red-600"
                >
                  {errorFormulario}
                </p>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  disabled={guardando}
                  onClick={() => setReservaCancelar(null)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm"
                >
                  Volver
                </button>

                <button
                  type="submit"
                  disabled={guardando}
                  className="rounded-xl bg-red-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {guardando
                    ? "Cancelando..."
                    : "Confirmar cancelación"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
