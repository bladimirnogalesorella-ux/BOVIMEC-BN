
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  Truck,
  Plus,
  RefreshCw,
  Search,
  X,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ResumenTransporteFila from "./ResumenTransporteFila";
import ReporteFinancieroTransportes from "./ReporteFinancieroTransportes";
import ReporteLogistica from "./ReporteLogistica";
import ExportarTransportesCSV from "./ExportarTransportesCSV";
import ExportarDetalleTransporteCSV from "./ExportarDetalleTransporteCSV";
import OperacionesTransporte from "./OperacionesTransporte";
import PanelTransportes from "./PanelTransportes";

import {
  listarRutasTransporte,
  listarTransportes,
  crearTransporte,
  type RutaTransporte,
  type Transporte,
} from "../../services/transportesService";

// ==========================================
// CONFIGURACIÓN
// ==========================================

type OrdenFecha = "reciente" | "antiguo";

const REGISTROS_POR_PAGINA = 5;

// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function mostrarFecha(fecha: string): string {
  const valor = new Date(fecha);

  if (Number.isNaN(valor.getTime())) {
    return "Fecha no disponible";
  }

  return valor.toLocaleString("es-BO", {
    timeZone: "America/La_Paz",
  });
}

function estiloEstado(estado: string): string {
  switch (estado) {
    case "PROGRAMADO":
      return "bg-blue-100 text-blue-700";
    case "EN_RUTA":
      return "bg-amber-100 text-amber-700";
    case "FINALIZADO":
      return "bg-emerald-100 text-emerald-700";
    case "CANCELADO":
      return "bg-red-100 text-red-700";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

// ==========================================
// PÁGINA PRINCIPAL
// ==========================================

export default function TransportesPage() {
  // ==========================================
  // DATOS PRINCIPALES
  // ==========================================

  const [rutas, setRutas] = useState<RutaTransporte[]>([]);
  const [transportes, setTransportes] = useState<Transporte[]>([]);

  // ==========================================
  // FORMULARIO
  // ==========================================

  const [rutaId, setRutaId] = useState("");
  const [fecha, setFecha] = useState("");
  const [conductor, setConductor] = useState("");
  const [transportista, setTransportista] = useState("");

  const [guardando, setGuardando] = useState(false);
  const [cargando, setCargando] = useState(true);

  const [error, setError] = useState("");
  const [errorRutas, setErrorRutas] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [recarga, setRecarga] = useState(0);

  // ==========================================
  // BÚSQUEDA Y FILTROS
  // ==========================================

  const [buscarTransporte, setBuscarTransporte] =
    useState("");

  const [filtrarEstado, setFiltrarEstado] =
    useState("TODOS");

  const [ordenFecha, setOrdenFecha] =
    useState<OrdenFecha>("reciente");

  // ==========================================
  // PAGINACIÓN
  // ==========================================

  const [paginaActual, setPaginaActual] = useState(1);

  // ==========================================
  // FILTRAR Y ORDENAR TRANSPORTES
  // ==========================================

  const transportesOrdenados = useMemo(() => {
    const texto = normalizar(buscarTransporte);

    return transportes
      .filter((transporte) => {
        const informacion = normalizar(
          [
            transporte.id,
            transporte.conductor,
            transporte.transportista,
            transporte.ruta?.origen,
            transporte.ruta?.destino,
          ].join(" ")
        );

        const coincideBusqueda =
          !texto || informacion.includes(texto);

        const coincideEstado =
          filtrarEstado === "TODOS" ||
          transporte.estado === filtrarEstado;

        return coincideBusqueda && coincideEstado;
      })
      .sort((a, b) => {
        const fechaA = new Date(a.fecha).getTime();
        const fechaB = new Date(b.fecha).getTime();

        const valorA = Number.isFinite(fechaA) ? fechaA : 0;
        const valorB = Number.isFinite(fechaB) ? fechaB : 0;

        const diferencia = valorB - valorA;

        if (diferencia === 0) {
          const diferenciaId = Number(b.id) - Number(a.id);

          return ordenFecha === "reciente"
            ? diferenciaId
            : -diferenciaId;
        }

        return ordenFecha === "reciente"
          ? diferencia
          : -diferencia;
      });
  }, [
    transportes,
    buscarTransporte,
    filtrarEstado,
    ordenFecha,
  ]);

  // ==========================================
  // CALCULAR PAGINACIÓN
  // ==========================================

  const totalRegistros = transportesOrdenados.length;

  const totalPaginas = Math.max(
    1,
    Math.ceil(totalRegistros / REGISTROS_POR_PAGINA)
  );

  const paginaSegura = Math.max(
    1,
    Math.min(paginaActual, totalPaginas)
  );

  const indiceInicio =
    (paginaSegura - 1) * REGISTROS_POR_PAGINA;

  const transportesPaginados = useMemo(() => {
    return transportesOrdenados.slice(
      indiceInicio,
      indiceInicio + REGISTROS_POR_PAGINA
    );
  }, [transportesOrdenados, indiceInicio]);

  const primerRegistro =
    totalRegistros === 0 ? 0 : indiceInicio + 1;

  const ultimoRegistro = Math.min(
    indiceInicio + REGISTROS_POR_PAGINA,
    totalRegistros
  );

  // ==========================================
  // PASO 86: CARGAR RUTAS AL ABRIR LA PÁGINA
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    async function cargarRutas() {
      setErrorRutas("");

      try {
        const rutasObtenidas =
          await listarRutasTransporte(controller.signal);

        if (!controller.signal.aborted) {
          setRutas(rutasObtenidas);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setErrorRutas(
            err instanceof Error
              ? err.message
              : "No se pudieron cargar las rutas."
          );
        }
      }
    }

    void cargarRutas();

    return () => controller.abort();
  }, []);

  // ==========================================
  // PASO 86: CONSULTAR SOLO TRANSPORTES
  // CUANDO SE NECESITE ACTUALIZAR
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    async function cargarTransportes() {
      setCargando(true);
      setError("");

      try {
        const viajes =
          await listarTransportes(controller.signal);

        if (!controller.signal.aborted) {
          setTransportes(viajes);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron cargar los transportes."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargarTransportes();

    return () => controller.abort();
  }, [recarga]);

  // ==========================================
  // ESCUCHAR ACTUALIZACIONES DE TRANSPORTES
  // ==========================================

  useEffect(() => {
    function actualizarDesdeEvento() {
      setRecarga((actual) => actual + 1);
    }

    window.addEventListener(
      "bovimec:transportes-actualizados",
      actualizarDesdeEvento
    );

    return () => {
      window.removeEventListener(
        "bovimec:transportes-actualizados",
        actualizarDesdeEvento
      );
    };
  }, []);

  // ==========================================
  // REGISTRAR TRANSPORTE
  // ==========================================

  async function guardar(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (
      !rutaId ||
      !fecha ||
      !conductor.trim() ||
      !transportista.trim()
    ) {
      setError("Completa todos los campos.");
      return;
    }

    const fechaConvertida = new Date(fecha);

    if (Number.isNaN(fechaConvertida.getTime())) {
      setError("La fecha ingresada no es válida.");
      return;
    }

    setGuardando(true);
    setError("");
    setMensaje("");

    try {
      const resultado = await crearTransporte({
        rutaId,
        fecha: fechaConvertida.toISOString(),
        conductor: conductor.trim(),
        transportista: transportista.trim(),
      });

      if (!resultado.exito) {
        setError(resultado.mensaje);
        return;
      }

      setMensaje(resultado.mensaje);

      setRutaId("");
      setFecha("");
      setConductor("");
      setTransportista("");

      setPaginaActual(1);

      // Actualizar tabla, estadísticas y detalle
      window.dispatchEvent(
        new Event("bovimec:transportes-actualizados")
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo registrar el transporte."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ==========================================
  // LIMPIAR FILTROS
  // ==========================================

  function limpiarFiltros() {
    setBuscarTransporte("");
    setFiltrarEstado("TODOS");
    setOrdenFecha("reciente");
    setPaginaActual(1);
  }

  // ==========================================
  // INTERFAZ PRINCIPAL
  // ==========================================

  return (
    <div className="space-y-6">

      {/* ENCABEZADO */}

      <div>
        <p className="font-semibold text-emerald-700">
          Logística ganadera
        </p>

        <h1 className="mt-1 text-3xl font-bold text-slate-900">
          Transportes
        </h1>

        <p className="mt-2 text-slate-500">
          Programa viajes y consulta el historial de transportes.
        </p>
      </div>

      {/* MENSAJES */}

      {errorRutas && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-red-700"
        >
          Error al cargar rutas: {errorRutas}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-red-700"
        >
          {error}
        </p>
      )}

      {mensaje && (
        <p className="rounded-xl bg-emerald-50 p-4 text-emerald-700">
          {mensaje}
        </p>
      )}

      {/* ======================================
          REGISTRAR TRANSPORTE
      ====================================== */}

      <section className="rounded-2xl border bg-white p-6 shadow-sm">

        <div className="mb-5 flex items-center gap-2">
          <Plus className="text-emerald-600" />

          <h2 className="text-xl font-bold">
            Programar transporte
          </h2>
        </div>

        <form
          onSubmit={guardar}
          className="grid gap-4 md:grid-cols-2"
        >

          {/* RUTA */}

          <label className="block text-sm font-medium">
            Ruta

            <select
              required
              value={rutaId}
              onChange={(e) => setRutaId(e.target.value)}
              className="mt-2 w-full rounded-xl border p-3"
            >
              <option value="">Seleccionar ruta</option>

              {rutas
                .filter((ruta) => ruta.estado === "ACTIVA")
                .map((ruta) => (
                  <option key={ruta.id} value={ruta.id}>
                    {ruta.origen} → {ruta.destino}
                    {" "}({ruta.distanciaKm} km)
                  </option>
                ))}
            </select>
          </label>

          {/* FECHA */}

          <label className="block text-sm font-medium">
            Fecha y hora

            <input
              type="datetime-local"
              required
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="mt-2 w-full rounded-xl border p-3"
            />
          </label>

          {/* CONDUCTOR */}

          <label className="block text-sm font-medium">
            Conductor

            <input
              required
              maxLength={150}
              value={conductor}
              onChange={(e) => setConductor(e.target.value)}
              className="mt-2 w-full rounded-xl border p-3"
              placeholder="Nombre del conductor"
            />
          </label>

          {/* TRANSPORTISTA */}

          <label className="block text-sm font-medium">
            Transportista

            <input
              required
              maxLength={150}
              value={transportista}
              onChange={(e) => setTransportista(e.target.value)}
              className="mt-2 w-full rounded-xl border p-3"
              placeholder="Nombre de la empresa o persona"
            />
          </label>

          {/* BOTÓN GUARDAR */}

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={guardando}
              className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              {guardando
                ? "Guardando..."
                : "Registrar transporte"}
            </button>
          </div>
        </form>
      </section>

      {/* ======================================
          TRANSPORTES REGISTRADOS
      ====================================== */}

      <section className="overflow-hidden rounded-2xl border bg-white shadow-sm">

        {/* ENCABEZADO DE TABLA */}

        <div className="flex items-center justify-between border-b p-5">
          <div className="flex items-center gap-2">
            <Truck className="text-emerald-600" />

            <h2
              key={transportes.length}
              translate="no"
              className="text-xl font-bold"
            >
              Transportes registrados ({transportes.length})
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              window.dispatchEvent(
                new Event("bovimec:transportes-actualizados")
              );
            }}
            aria-label="Actualizar transportes"
            title="Actualizar transportes"
            className="rounded-lg border p-2 hover:bg-slate-50"
          >
            <RefreshCw size={18} />
          </button>
        </div>

        {/* ======================================
            BÚSQUEDA, FILTROS Y ORDEN
        ====================================== */}

        <div className="border-b bg-slate-50/50 p-5">

          <h3 className="mb-4 text-lg font-bold text-slate-900">
            Buscar y ordenar transportes
          </h3>

          <div className="grid gap-4 md:grid-cols-3">

            {/* BUSCAR */}

            <label className="block">
              <span className="mb-2 block text-sm font-medium">
                Buscar transporte
              </span>

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type="search"
                  value={buscarTransporte}
                  onChange={(e) => {
                    setBuscarTransporte(e.target.value);
                    setPaginaActual(1);
                  }}
                  placeholder="Conductor, ruta o número..."
                  className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-3 outline-none focus:border-emerald-500"
                />
              </div>
            </label>

            {/* FILTRAR ESTADO */}

            <label className="block">
              <span className="mb-2 block text-sm font-medium">
                Estado del transporte
              </span>

              <select
                value={filtrarEstado}
                onChange={(e) => {
                  setFiltrarEstado(e.target.value);
                  setPaginaActual(1);
                }}
                className="w-full rounded-xl border border-slate-300 p-3"
              >
                <option value="TODOS">
                  Todos los estados
                </option>

                <option value="PROGRAMADO">
                  Programados
                </option>

                <option value="EN_RUTA">
                  En ruta
                </option>

                <option value="FINALIZADO">
                  Finalizados
                </option>

                <option value="CANCELADO">
                  Cancelados
                </option>
              </select>
            </label>

            {/* ORDENAR FECHA */}

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-medium">
                <ArrowUpDown size={16} />
                Ordenar por fecha
              </span>

              <select
                value={ordenFecha}
                onChange={(e) => {
                  setOrdenFecha(
                    e.target.value as OrdenFecha
                  );
                  setPaginaActual(1);
                }}
                className="w-full rounded-xl border border-slate-300 p-3"
              >
                <option value="reciente">
                  Más recientes primero
                </option>

                <option value="antiguo">
                  Más antiguos primero
                </option>
              </select>
            </label>
          </div>

          {/* CONTADOR Y EXPORTACIÓN */}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              Se encontraron{" "}
              <strong>{totalRegistros}</strong>
              {" "}de {transportes.length} transportes
            </p>

            <ExportarTransportesCSV
              transportes={transportesOrdenados}
            />

            <button
              type="button"
              onClick={limpiarFiltros}
              className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <X size={16} />
              Limpiar filtros
            </button>
          </div>
        </div>

        {/* ======================================
            TABLA DE TRANSPORTES
        ====================================== */}


{/* TABLA PRINCIPAL CON GANADO Y COSTOS */}

<div className="overflow-x-auto">
  <table className="w-full text-left text-sm">
    <thead className="bg-slate-50">
      <tr>
        <th className="p-4">Ruta</th>
        <th className="p-4">Fecha</th>
        <th className="p-4">Conductor</th>
        <th className="p-4">Transportista</th>
        <th className="p-4">Estado</th>

        <th className="p-4 text-center">
          Ganado asignado
        </th>

        <th className="p-4 text-right">
          Costo total
        </th>
      </tr>
    </thead>

    <tbody className="divide-y">
      {/* TRANSPORTES DE LA PÁGINA ACTUAL */}

      {!cargando &&
        transportesPaginados.map((viaje) => (
          <tr
            key={viaje.id}
            className="hover:bg-slate-50"
          >
            {/* RUTA */}

            <td className="p-4">
              {viaje.ruta.origen}
              {" → "}
              {viaje.ruta.destino}
            </td>

            {/* FECHA */}

            <td className="p-4">
              {mostrarFecha(viaje.fecha)}
            </td>

            {/* CONDUCTOR */}

            <td className="p-4">
              {viaje.conductor}
            </td>

            {/* TRANSPORTISTA */}

            <td className="p-4">
              {viaje.transportista}
            </td>

            {/* ESTADO */}

            <td className="p-4">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${estiloEstado(
                  viaje.estado
                )}`}
              >
                {viaje.estado.replace("_", " ")}
              </span>
            </td>

            {/* GANADO ASIGNADO Y COSTO TOTAL */}

            <ResumenTransporteFila
              transporteId={String(viaje.id)}
            />
          </tr>
        ))}

      {/* SIN RESULTADOS */}

      {!cargando && totalRegistros === 0 && (
        <tr>
          <td
            colSpan={7}
            className="p-8 text-center text-slate-500"
          >
            {transportes.length === 0
              ? "Todavía no hay transportes registrados."
              : "No se encontraron transportes con esos filtros."}
          </td>
        </tr>
      )}

      {/* CARGANDO TRANSPORTES */}

      {cargando && (
        <tr>
          <td
            colSpan={7}
            className="p-8 text-center text-slate-500"
          >
            Cargando transportes...
          </td>
        </tr>
      )}
    </tbody>
  </table>
</div>

        {/* ======================================
            CONTROLES DE PAGINACIÓN
        ====================================== */}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-white px-5 py-4">

          <p className="text-sm text-slate-600">
            Mostrando{" "}
            <strong>{cargando ? 0 : primerRegistro}</strong>
            {" - "}
            <strong>{cargando ? 0 : ultimoRegistro}</strong>
            {" "}de {totalRegistros} transportes
          </p>

          <div className="flex items-center gap-3">

            <button
              type="button"
              disabled={paginaSegura <= 1 || cargando}
              onClick={() =>
                setPaginaActual(paginaSegura - 1)
              }
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Anterior
            </button>

            <span className="text-sm font-semibold text-slate-700">
              Página {paginaSegura} de {totalPaginas}
            </span>

            <button
              type="button"
              disabled={
                paginaSegura >= totalPaginas || cargando
              }
              onClick={() =>
                setPaginaActual(paginaSegura + 1)
              }
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Siguiente
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ======================================
          REPORTE GENERAL DE LOGÍSTICA
      ====================================== */}

      <ReporteLogistica transportes={transportes} />

      {/* ======================================
          PANEL DE ESTADÍSTICAS
      ====================================== */}

      <PanelTransportes transportes={transportes} />

      {/* ======================================
          EXPORTACIÓN DETALLADA
      ====================================== */}

      <ExportarDetalleTransporteCSV
        transportes={transportes}
      />

      {/* ======================================
          REPORTE FINANCIERO
      ====================================== */}

      <ReporteFinancieroTransportes
        transportes={transportes}
      />

      {/* ======================================
          OPERACIONES DE TRANSPORTE
      ====================================== */}

      <OperacionesTransporte transportes={transportes} />

    </div>
  );
}
