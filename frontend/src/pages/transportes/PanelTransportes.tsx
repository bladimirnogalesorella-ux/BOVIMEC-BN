
import { useMemo, useState } from "react";

import {
  Truck,
  CalendarClock,
  Route,
  CircleCheck,
  CircleX,
  MapPin,
  Search,
  Filter,
  X,
} from "lucide-react";

import type { Transporte } from "../../services/transportesService";

interface Props {
  transportes: Transporte[];
}

type EstadoFiltro =
  | "TODOS"
  | "PROGRAMADO"
  | "EN_RUTA"
  | "FINALIZADO"
  | "CANCELADO";

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function fechaBolivia(fecha: string): string {
  const valor = new Date(fecha);

  if (Number.isNaN(valor.getTime())) {
    return "Fecha no disponible";
  }

  return valor.toLocaleString("es-BO", {
    timeZone: "America/La_Paz",
    dateStyle: "short",
    timeStyle: "short",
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

export default function PanelTransportes({
  transportes,
}: Props) {
  // ==========================================
  // BÚSQUEDA Y FILTROS
  // ==========================================

  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] =
    useState<EstadoFiltro>("TODOS");

  const [limite, setLimite] = useState(5);

  // ==========================================
  // ESTADÍSTICAS
  // ==========================================

  const estadisticas = useMemo(() => {
    return {
      total: transportes.length,

      programados: transportes.filter(
        (viaje) => viaje.estado === "PROGRAMADO"
      ).length,

      enRuta: transportes.filter(
        (viaje) => viaje.estado === "EN_RUTA"
      ).length,

      finalizados: transportes.filter(
        (viaje) => viaje.estado === "FINALIZADO"
      ).length,

      cancelados: transportes.filter(
        (viaje) => viaje.estado === "CANCELADO"
      ).length,
    };
  }, [transportes]);

  // ==========================================
  // FILTRAR Y ORDENAR
  // ==========================================

  const viajesFiltrados = useMemo(() => {
    const texto = normalizar(busqueda);

    return transportes
      .filter((viaje) => {
        const informacion = normalizar(
          [
            viaje.id,
            viaje.conductor,
            viaje.transportista,
            viaje.ruta?.origen,
            viaje.ruta?.destino,
          ].join(" ")
        );

        const coincideBusqueda =
          !texto || informacion.includes(texto);

        const coincideEstado =
          filtroEstado === "TODOS" ||
          viaje.estado === filtroEstado;

        return coincideBusqueda && coincideEstado;
      })
      .sort((a, b) => {
        const fechaA = new Date(a.fecha).getTime();
        const fechaB = new Date(b.fecha).getTime();

        const diferencia =
          (Number.isFinite(fechaB) ? fechaB : 0) -
          (Number.isFinite(fechaA) ? fechaA : 0);

        if (diferencia !== 0) {
          return diferencia;
        }

        return Number(b.id) - Number(a.id);
      });
  }, [transportes, busqueda, filtroEstado]);

  const viajesVisibles = viajesFiltrados.slice(0, limite);

  function limpiarFiltros() {
    setBusqueda("");
    setFiltroEstado("TODOS");
    setLimite(5);
  }

  // ==========================================
  // TARJETAS DE ESTADÍSTICAS
  // ==========================================

  const tarjetas = [
    {
      titulo: "Total de viajes",
      valor: estadisticas.total,
      icono: Truck,
      estilo: "bg-slate-100 text-slate-800",
    },
    {
      titulo: "Programados",
      valor: estadisticas.programados,
      icono: CalendarClock,
      estilo: "bg-blue-50 text-blue-700",
    },
    {
      titulo: "En ruta",
      valor: estadisticas.enRuta,
      icono: Route,
      estilo: "bg-amber-50 text-amber-700",
    },
    {
      titulo: "Finalizados",
      valor: estadisticas.finalizados,
      icono: CircleCheck,
      estilo: "bg-emerald-50 text-emerald-700",
    },
    {
      titulo: "Cancelados",
      valor: estadisticas.cancelados,
      icono: CircleX,
      estilo: "bg-red-50 text-red-700",
    },
  ];

  // ==========================================
  // INTERFAZ
  // ==========================================

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Panel de estadísticas de transporte
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Resumen de los viajes registrados en BoviMec.
        </p>
      </div>

      {/* ESTADÍSTICAS */}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {tarjetas.map((tarjeta) => {
          const Icono = tarjeta.icono;

          return (
            <div
              key={tarjeta.titulo}
              className={`rounded-xl border p-4 ${tarjeta.estilo}`}
            >
              <div className="mb-3 flex items-center gap-2">
                <Icono size={19} />

                <span className="text-xs font-semibold">
                  {tarjeta.titulo}
                </span>
              </div>

              <p className="text-3xl font-bold">
                {tarjeta.valor}
              </p>
            </div>
          );
        })}
      </div>

      {/* DISTRIBUCIÓN DE ESTADOS */}

      <div className="rounded-2xl border bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-lg font-bold text-slate-900">
          Distribución por estado
        </h3>

        {estadisticas.total === 0 ? (
          <p className="text-sm text-slate-500">
            Todavía no hay transportes registrados.
          </p>
        ) : (
          <div className="space-y-4">
            {[
              {
                nombre: "Programados",
                cantidad: estadisticas.programados,
                color: "bg-blue-500",
              },
              {
                nombre: "En ruta",
                cantidad: estadisticas.enRuta,
                color: "bg-amber-500",
              },
              {
                nombre: "Finalizados",
                cantidad: estadisticas.finalizados,
                color: "bg-emerald-500",
              },
              {
                nombre: "Cancelados",
                cantidad: estadisticas.cancelados,
                color: "bg-red-500",
              },
            ].map((estado) => {
              const porcentaje =
                (estado.cantidad / estadisticas.total) * 100;

              return (
                <div key={estado.nombre}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-700">
                      {estado.nombre}
                    </span>

                    <span className="text-slate-500">
                      {estado.cantidad} (
                      {porcentaje.toFixed(1)}%)
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${estado.color}`}
                      style={{
                        width: `${porcentaje}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* HISTORIAL RECIENTE */}

      <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
        <div className="border-b p-5">
          <h3 className="text-lg font-bold text-slate-900">
            Transportes recientes
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Consulta los viajes más recientes por conductor,
            transportista o ruta.
          </p>
        </div>

        {/* BUSCADOR */}

        <div className="grid gap-4 border-b bg-slate-50/50 p-5 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium">
              Buscar viaje
            </span>

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-3.5 text-slate-400"
              />

              <input
                type="search"
                value={busqueda}
                onChange={(e) => {
                  setBusqueda(e.target.value);
                  setLimite(5);
                }}
                placeholder="Conductor, transportista, ruta..."
                className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-3 outline-none focus:border-emerald-500"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-medium">
              <Filter size={16} />
              Filtrar por estado
            </span>

            <select
              value={filtroEstado}
              onChange={(e) => {
                setFiltroEstado(
                  e.target.value as EstadoFiltro
                );
                setLimite(5);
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
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3">
          <p className="text-sm text-slate-500">
            Mostrando {viajesVisibles.length} de{" "}
            {viajesFiltrados.length} resultados
          </p>

          <button
            type="button"
            onClick={limpiarFiltros}
            className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium hover:bg-slate-50"
          >
            <X size={15} />
            Limpiar filtros
          </button>
        </div>

        {/* LISTADO */}

        <div className="divide-y">
          {viajesVisibles.map((viaje) => (
            <div
              key={viaje.id}
              className="flex flex-wrap items-start justify-between gap-4 p-5 hover:bg-slate-50"
            >
              <div className="space-y-2">
                <p className="font-semibold text-slate-900">
                  Transporte #{viaje.id}
                </p>

                <p className="flex items-center gap-2 text-sm text-slate-700">
                  <MapPin
                    size={16}
                    className="text-emerald-600"
                  />

                  {viaje.ruta.origen}
                  {" → "}
                  {viaje.ruta.destino}
                </p>

                <p className="text-sm text-slate-500">
                  Conductor: {viaje.conductor}
                </p>

                <p className="text-sm text-slate-500">
                  Transportista: {viaje.transportista}
                </p>

                <p className="text-xs text-slate-500">
                  {fechaBolivia(viaje.fecha)}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${estiloEstado(
                  viaje.estado
                )}`}
              >
                {viaje.estado.replace("_", " ")}
              </span>
            </div>
          ))}

          {viajesFiltrados.length === 0 && (
            <p className="p-8 text-center text-sm text-slate-500">
              {transportes.length === 0
                ? "No hay transportes registrados."
                : "No se encontraron resultados."}
            </p>
          )}
        </div>

        {/* MOSTRAR MÁS */}

        {viajesFiltrados.length > limite && (
          <div className="border-t p-4 text-center">
            <button
              type="button"
              onClick={() =>
                setLimite((actual) => actual + 5)
              }
              className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Mostrar más transportes
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
