import VentaReservadaModal from "./VentaReservadaModal";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ShoppingCart,
  Clock3,
  CheckCircle2,
  XCircle,
  Plus,
  Search,
  Eye,
  RefreshCw,
  X,
  Loader2,
  AlertCircle,
} from "lucide-react";

import {
  obtenerVentasAdministrativas,
  obtenerDetalleVenta,
  registrarVentaPendiente,
  confirmarVentaAdministrativa,
  cancelarVentaAdministrativa,
  type VentaAdministrativa,
  type DetalleVentaAdministrativa,
  type EstadoVenta,
} from "../../services/ventasService";

import {
  obtenerCompradoresAdministrativos,
} from "../../services/compradoresService";

import {
  obtenerGanadoAdministrativo,
} from "../../services/ganadoService";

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

type FiltroVenta = "TODAS" | EstadoVenta;

function moneda(valor: string | number): string {
  const numero = Number(valor);

  if (!Number.isFinite(numero)) return String(valor);

  return numero.toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function fechaLegible(valor: string): string {
  const fecha = new Date(valor);

  if (Number.isNaN(fecha.getTime())) return "Sin fecha";

  return fecha.toLocaleString("es-BO", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

function estadoEstilo(estado: EstadoVenta): string {
  switch (estado) {
    case "PENDIENTE":
      return "bg-amber-50 text-amber-700";
    case "CONFIRMADA":
      return "bg-emerald-50 text-emerald-700";
    case "CANCELADA":
      return "bg-red-50 text-red-700";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

export default function VentasPage() {
  const [ventas, setVentas] = useState<VentaAdministrativa[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [recarga, setRecarga] = useState(0);

  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<FiltroVenta>("TODAS");

  const [detalleId, setDetalleId] = useState<number | null>(null);
  const [detalle, setDetalle] =
    useState<DetalleVentaAdministrativa | null>(null);
  const [cargandoDetalle, setCargandoDetalle] = useState(false);

  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  const [mostrarVentaReservada, setMostrarVentaReservada] =
  useState(false);
  const [compradores, setCompradores] = useState<OpcionComprador[]>([]);
  const [animales, setAnimales] = useState<OpcionAnimal[]>([]);
  const [compradorId, setCompradorId] = useState("");
  const [seleccionados, setSeleccionados] = useState<Record<string, string>>(
    {}
  );
  const [observacion, setObservacion] = useState("");
  const [cargandoOpciones, setCargandoOpciones] = useState(false);

  const [ventaConfirmar, setVentaConfirmar] =
    useState<VentaAdministrativa | null>(null);
  const [ventaCancelar, setVentaCancelar] =
    useState<VentaAdministrativa | null>(null);
  const [motivoCancelacion, setMotivoCancelacion] = useState("");

  const [guardando, setGuardando] = useState(false);
  const [errorFormulario, setErrorFormulario] = useState("");

  // CARGAR VENTAS

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setError("");

      try {
        const datos = await obtenerVentasAdministrativas(
          controlador.signal
        );

        if (!controlador.signal.aborted) setVentas(datos);
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron cargar las ventas."
          );
        }
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    }

    void cargar();

    return () => controlador.abort();
  }, [recarga]);

  // CARGAR DETALLE

  useEffect(() => {
    if (detalleId === null) return;

    const controlador = new AbortController();

    async function cargar() {
      setCargandoDetalle(true);
      setDetalle(null);

      try {
        const datos = await obtenerDetalleVenta(
          detalleId!,
          controlador.signal
        );

        if (!controlador.signal.aborted) setDetalle(datos);
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudo consultar el detalle."
          );
          setDetalleId(null);
        }
      } finally {
        if (!controlador.signal.aborted) setCargandoDetalle(false);
      }
    }

    void cargar();

    return () => controlador.abort();
  }, [detalleId]);

  // ESTADÍSTICAS

  const estadisticas = useMemo(() => {
    const confirmadas = ventas.filter(
      (v) => v.estado === "CONFIRMADA"
    );

    return {
      total: ventas.length,
      pendientes: ventas.filter(
        (v) => v.estado === "PENDIENTE"
      ).length,
      confirmadas: confirmadas.length,
      canceladas: ventas.filter(
        (v) => v.estado === "CANCELADA"
      ).length,
      ingresos: confirmadas.reduce(
        (suma, venta) => suma + Number(venta.total),
        0
      ),
    };
  }, [ventas]);

  const ventasFiltradas = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return ventas.filter((venta) => {
      const coincide = [
        venta.numeroVenta,
        venta.id,
        venta.comprador.nombres,
        venta.comprador.apellidos,
        venta.comprador.telefono,
      ].some((valor) => String(valor).toLowerCase().includes(texto));

      return coincide && (
        filtro === "TODAS" || venta.estado === filtro
      );
    });
  }, [ventas, busqueda, filtro]);

  const animalesSeleccionados = animales.filter(
    (animal) => seleccionados[animal.id] !== undefined
  );

  const totalEstimado = animalesSeleccionados.reduce(
    (suma, animal) =>
      suma + (Number(seleccionados[animal.id]) || 0),
    0
  );

  // FORMULARIO DE REGISTRO

  async function abrirRegistro() {
    setMostrarRegistro(true);
    setErrorFormulario("");
    setCompradorId("");
    setSeleccionados({});
    setObservacion("");
    setCompradores([]);
    setAnimales([]);
    setCargandoOpciones(true);

    try {
      const [listaCompradores, listaGanado] = await Promise.all([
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
        listaGanado
          .filter((a) => a.estado === "DISPONIBLE")
          .map((a) => ({
            id: a.id,
            codigo: a.codigo,
            nombreIdentificador: a.nombreIdentificador,
            precio: a.precio,
          }))
      );
    } catch (err) {
      setErrorFormulario(
        err instanceof Error
          ? err.message
          : "No se pudieron cargar compradores y animales."
      );
    } finally {
      setCargandoOpciones(false);
    }
  }

  function alternarAnimal(animal: OpcionAnimal) {
    setSeleccionados((actual) => {
      const nuevo = { ...actual };

      if (nuevo[animal.id] !== undefined) {
        delete nuevo[animal.id];
      } else {
        nuevo[animal.id] = animal.precio;
      }

      return nuevo;
    });
  }

  async function guardarVenta(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (guardando) return;

    setErrorFormulario("");

    const idComprador = Number(compradorId);

    if (!Number.isSafeInteger(idComprador) || idComprador <= 0) {
      setErrorFormulario("Selecciona un comprador.");
      return;
    }

    if (animalesSeleccionados.length === 0) {
      setErrorFormulario("Selecciona al menos un animal.");
      return;
    }

    const detalles = animalesSeleccionados.map((animal) => ({
      ganadoId: Number(animal.id),
      precioVenta: seleccionados[animal.id],
    }));

    if (
      detalles.some(
        (d) =>
          !Number.isSafeInteger(d.ganadoId) ||
          d.ganadoId <= 0 ||
          !/^\d+(\.\d{1,2})?$/.test(d.precioVenta) ||
          !Number.isFinite(Number(d.precioVenta))
      )
    ) {
      setErrorFormulario(
        "Verifica los precios. Deben ser positivos o cero y tener hasta dos decimales."
      );
      return;
    }

    setGuardando(true);

    try {
      const resultado = await registrarVentaPendiente({
        compradorId: idComprador,
        detalles,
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
          : "No se pudo registrar la venta."
      );
    } finally {
      setGuardando(false);
    }
  }

  // CONFIRMAR VENTA

  async function confirmarVenta() {
    if (!ventaConfirmar || guardando) return;

    setGuardando(true);
    setErrorFormulario("");

    try {
      const resultado = await confirmarVentaAdministrativa(
        Number(ventaConfirmar.id)
      );

      if (!resultado.exito) {
        setErrorFormulario(resultado.mensaje);
        return;
      }

      setVentaConfirmar(null);
      setMensaje(resultado.mensaje);
      setRecarga((n) => n + 1);
    } catch (err) {
      setErrorFormulario(
        err instanceof Error
          ? err.message
          : "No se pudo confirmar la venta."
      );
    } finally {
      setGuardando(false);
    }
  }

  // CANCELAR VENTA

  async function cancelarVenta(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!ventaCancelar || guardando) return;

    if (!motivoCancelacion.trim()) {
      setErrorFormulario("Indica el motivo de cancelación.");
      return;
    }

    setGuardando(true);
    setErrorFormulario("");

    try {
      const resultado = await cancelarVentaAdministrativa({
        ventaId: Number(ventaCancelar.id),
        motivo: motivoCancelacion.trim(),
      });

      if (!resultado.exito) {
        setErrorFormulario(resultado.mensaje);
        return;
      }

      setVentaCancelar(null);
      setMensaje(resultado.mensaje);
      setRecarga((n) => n + 1);
    } catch (err) {
      setErrorFormulario(
        err instanceof Error
          ? err.message
          : "No se pudo cancelar la venta."
      );
    } finally {
      setGuardando(false);
    }
  }

  const tarjetas = [
    {
      titulo: "Total de ventas",
      valor: estadisticas.total,
      icono: ShoppingCart,
      estilo: "bg-blue-50 text-blue-700",
    },
    {
      titulo: "Pendientes",
      valor: estadisticas.pendientes,
      icono: Clock3,
      estilo: "bg-amber-50 text-amber-700",
    },
    {
      titulo: "Confirmadas",
      valor: estadisticas.confirmadas,
      icono: CheckCircle2,
      estilo: "bg-emerald-50 text-emerald-700",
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
            Gestión de Ventas
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Registra ventas de ganado y administra sus confirmaciones.
          </p>
        </div>

        <div className="flex gap-3">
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
            className="flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white"
          >
            <Plus size={18} />
            Nueva venta
          </button>
        </div>
      </div>
<button
  type="button"
  onClick={() => setMostrarVentaReservada(true)}
  className="flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800"
>
  <ShoppingCart size={18} />
  Vender desde reserva
</button>
      {mensaje && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          <CheckCircle2 size={19} />
          {mensaje}
          <button
            type="button"
            onClick={() => setMensaje("")}
            className="ml-auto"
            aria-label="Cerrar mensaje"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={18} />
          {error}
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
                <span className={`rounded-xl p-3 ${tarjeta.estilo}`}>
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

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">
          Total de ventas confirmadas
        </p>
        <p className="mt-2 text-2xl font-bold text-emerald-700">
          Bs {moneda(estadisticas.ingresos)}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Importe vendido; no representa ganancia neta.
        </p>
      </div>

      {/* TABLA */}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Ventas registradas
            </h2>
            <p className="text-sm text-slate-500">
              {ventasFiltradas.length} resultados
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
                placeholder="Buscar venta..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm"
              />
            </div>

            <select
              value={filtro}
              onChange={(e) =>
                setFiltro(e.target.value as FiltroVenta)
              }
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm"
            >
              <option value="TODAS">Todos los estados</option>
              <option value="PENDIENTE">Pendientes</option>
              <option value="CONFIRMADA">Confirmadas</option>
              <option value="CANCELADA">Canceladas</option>
            </select>
          </div>
        </div>

        {cargando ? (
          <div className="flex items-center justify-center gap-3 p-12 text-slate-500">
            <Loader2 className="animate-spin" />
            Cargando ventas...
          </div>
        ) : ventasFiltradas.length === 0 ? (
          <p className="p-12 text-center text-slate-500">
            No se encontraron ventas.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">N.º venta</th>
                  <th className="px-5 py-4">Comprador</th>
                  <th className="px-5 py-4">Fecha</th>
                  <th className="px-5 py-4">Animales</th>
                  <th className="px-5 py-4">Total (Bs)</th>
                  <th className="px-5 py-4">Estado</th>
                  <th className="px-5 py-4 text-right">Acciones</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {ventasFiltradas.map((venta) => (
                  <tr key={venta.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-semibold">
                      {venta.numeroVenta}
                    </td>
                    <td className="px-5 py-4">
                      {venta.comprador.nombres}{" "}
                      {venta.comprador.apellidos}
                      <p className="text-xs text-slate-500">
                        {venta.comprador.telefono}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      {fechaLegible(venta.fecha)}
                    </td>
                    <td className="px-5 py-4">{venta.totalAnimales}</td>
                    <td className="px-5 py-4 font-semibold">
                      {moneda(venta.total)}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${estadoEstilo(venta.estado)}`}
                      >
                        {venta.estado}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setDetalleId(Number(venta.id))
                          }
                          className="rounded-lg bg-blue-50 px-3 py-2 text-blue-700"
                          title="Ver detalle"
                        >
                          <Eye size={17} />
                        </button>

                        {venta.estado === "PENDIENTE" && (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                setErrorFormulario("");
                                setVentaConfirmar(venta);
                              }}
                              className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700"
                            >
                              Confirmar
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setErrorFormulario("");
                                setMotivoCancelacion("");
                                setVentaCancelar(venta);
                              }}
                              className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700"
                            >
                              Cancelar
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* DETALLE DE VENTA */}

      {detalleId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex justify-between">
              <h2 className="text-xl font-bold">Detalle de venta</h2>
              <button
                type="button"
                onClick={() => setDetalleId(null)}
                aria-label="Cerrar detalle"
              >
                <X size={22} />
              </button>
            </div>

            {cargandoDetalle ? (
              <p>Cargando detalle...</p>
            ) : !detalle ? (
              <p>No se encontró la venta.</p>
            ) : (
              <>
                <div className="mb-5 space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
                  <p>
                    <strong>N.º:</strong>{" "}
                    {detalle.venta.numeroVenta}
                  </p>
                  <p>
                    <strong>Comprador:</strong>{" "}
                    {detalle.venta.comprador.nombres}{" "}
                    {detalle.venta.comprador.apellidos}
                  </p>
                  <p>
                    <strong>Estado:</strong> {detalle.venta.estado}
                  </p>
                  <p>
                    <strong>Observación:</strong>{" "}
                    {detalle.venta.observacion || "Sin observación"}
                  </p>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="p-3">Código</th>
                        <th className="p-3">Animal</th>
                        <th className="p-3">Raza</th>
                        <th className="p-3">Precio (Bs)</th>
                        <th className="p-3">Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {detalle.animales.map((animal) => (
                        <tr key={animal.id} className="border-t">
                          <td className="p-3">{animal.codigo}</td>
                          <td className="p-3">
                            {animal.nombreIdentificador}
                          </td>
                          <td className="p-3">{animal.raza}</td>
                          <td className="p-3">
                            {moneda(animal.precioVenta)}
                          </td>
                          <td className="p-3">{animal.estado}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-5 text-right text-xl font-bold">
                  Total: Bs {moneda(detalle.venta.total)}
                </p>
              </>
            )}
          </div>
        </div>
      )}

      {/* NUEVA VENTA */}

      {mostrarRegistro && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex justify-between">
              <h2 className="text-xl font-bold">
                Registrar venta pendiente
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
              <p className="py-8 text-center">
                Cargando compradores y animales...
              </p>
            ) : (
              <form onSubmit={guardarVenta} className="space-y-5">
                <label className="block text-sm font-medium">
                  Comprador
                  <select
                    required
                    value={compradorId}
                    onChange={(e) => setCompradorId(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-slate-200 p-3"
                  >
                    <option value="">Seleccionar comprador</option>
                    {compradores.map((comprador) => (
                      <option
                        key={comprador.id}
                        value={comprador.id}
                      >
                        {comprador.nombres} {comprador.apellidos}
                      </option>
                    ))}
                  </select>
                </label>

                <div>
                  <p className="mb-2 text-sm font-medium">
                    Seleccionar animales disponibles
                  </p>

                  <div className="max-h-72 space-y-3 overflow-y-auto rounded-xl border border-slate-200 p-3">
                    {animales.length === 0 ? (
                      <p className="text-sm text-slate-500">
                        No hay animales disponibles.
                      </p>
                    ) : (
                      animales.map((animal) => (
                        <div
                          key={animal.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 p-3"
                        >
                          <label className="flex items-center gap-3 text-sm">
                            <input
                              type="checkbox"
                              checked={
                                seleccionados[animal.id] !== undefined
                              }
                              onChange={() => alternarAnimal(animal)}
                            />
                            <span>
                              <strong>{animal.codigo}</strong>
                              {" — "}
                              {animal.nombreIdentificador}
                            </span>
                          </label>

                          {seleccionados[animal.id] !== undefined && (
                            <div className="flex items-center gap-2">
                              <span className="text-xs">Bs</span>
                              <input
                                type="number"
                                min="0"
                                step="0.01"
                                required
                                value={seleccionados[animal.id]}
                                onChange={(e) =>
                                  setSeleccionados((actual) => ({
                                    ...actual,
                                    [animal.id]: e.target.value,
                                  }))
                                }
                                className="w-32 rounded-lg border border-slate-200 p-2 text-sm"
                              />
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-50 p-4">
                  <p className="text-sm text-emerald-700">
                    Animales seleccionados:{" "}
                    {animalesSeleccionados.length}
                  </p>
                  <p className="mt-2 text-2xl font-bold text-emerald-800">
                    Total: Bs {moneda(totalEstimado)}
                  </p>
                </div>

                <label className="block text-sm font-medium">
                  Observación
                  <textarea
                    rows={3}
                    value={observacion}
                    onChange={(e) =>
                      setObservacion(e.target.value)
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 p-3"
                  />
                </label>

                <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
                  Esta operación registra una venta PENDIENTE.
                  El ganado seguirá disponible hasta que se confirme
                  la venta. La confirmación comprobará nuevamente
                  su disponibilidad.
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
                    onClick={() => setMostrarRegistro(false)}
                    className="rounded-xl border border-slate-200 px-5 py-3 text-sm"
                  >
                    Volver
                  </button>
                  <button
                    type="submit"
                    disabled={guardando || cargandoOpciones}
                    className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                  >
                    {guardando
                      ? "Registrando..."
                      : "Registrar venta"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* CONFIRMAR VENTA */}

      {ventaConfirmar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex justify-between">
              <h2 className="text-xl font-bold">
                Confirmar venta
              </h2>
              <button
                type="button"
                disabled={guardando}
                onClick={() => setVentaConfirmar(null)}
                aria-label="Cerrar confirmación"
              >
                <X size={22} />
              </button>
            </div>

            <p className="mb-4 text-sm text-slate-600">
              Vas a confirmar la venta{" "}
              <strong>{ventaConfirmar.numeroVenta}</strong> por{" "}
              <strong>Bs {moneda(ventaConfirmar.total)}</strong>.
            </p>

            <p className="mb-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
              Esta operación marcará los animales como VENDIDO,
              los retirará de sus lotes y los quitará del catálogo.
            </p>

            {errorFormulario && (
              <p role="alert" className="mb-4 text-sm text-red-600">
                {errorFormulario}
              </p>
            )}

            <div className="flex justify-end gap-3">
              <button
                type="button"
                disabled={guardando}
                onClick={() => setVentaConfirmar(null)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm"
              >
                Volver
              </button>
              <button
                type="button"
                disabled={guardando}
                onClick={() => void confirmarVenta()}
                className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
              >
                {guardando
                  ? "Confirmando..."
                  : "Confirmar venta"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CANCELAR VENTA */}

      {ventaCancelar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex justify-between">
              <h2 className="text-xl font-bold">
                Cancelar venta
              </h2>
              <button
                type="button"
                disabled={guardando}
                onClick={() => setVentaCancelar(null)}
                aria-label="Cerrar cancelación"
              >
                <X size={22} />
              </button>
            </div>

            <p className="mb-4 text-sm text-slate-600">
              Venta: <strong>{ventaCancelar.numeroVenta}</strong>
            </p>

            <form onSubmit={cancelarVenta} className="space-y-4">
              <label className="block text-sm font-medium">
                Motivo de cancelación
                <textarea
                  required
                  rows={3}
                  value={motivoCancelacion}
                  onChange={(e) =>
                    setMotivoCancelacion(e.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 p-3"
                />
              </label>

              {errorFormulario && (
                <p role="alert" className="text-sm text-red-600">
                  {errorFormulario}
                </p>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  disabled={guardando}
                  onClick={() => setVentaCancelar(null)}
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
      {/* FORMULARIO DE VENTA DESDE RESERVA */}
      {mostrarVentaReservada && (
        <VentaReservadaModal
          onClose={() => setMostrarVentaReservada(false)}
          onSuccess={(mensaje) => {
            setMostrarVentaReservada(false);
            setMensaje(mensaje);
            setRecarga((anterior) => anterior + 1);
          }}
        />
      )}

    </div>
  );
}
