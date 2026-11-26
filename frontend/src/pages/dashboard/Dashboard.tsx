
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Beef,
  CalendarDays,
  ClipboardList,
  Layers,
  LoaderCircle,
  Plus,
  RefreshCw,
  ShoppingBag,
  ShoppingCart,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import {
  obtenerEstadisticasDashboard,
  type EstadisticasDashboard,
} from "../../services/dashboardService";

import {
  obtenerLotesAdministrativos,
  type LoteAdministrativo,
} from "../../services/lotesService";

import {
  obtenerReporteGastosMensual,
  type ResumenGastosMensual,
} from "../../services/reportesGastosService";

// ==========================================
// CONFIGURACIÓN
// ==========================================

const indicadores = [
  {
    titulo: "Ganado registrado",
    campo: "ganadoRegistrado",
    icono: Beef,
    ruta: "/ganado",
    descripcion: "Animales en el sistema",
  },
  {
    titulo: "Lotes registrados",
    campo: "lotesRegistrados",
    icono: Layers,
    ruta: "/lotes",
    descripcion: "Grupos de ganado",
  },
  {
    titulo: "Solicitudes pendientes",
    campo: "solicitudesPendientes",
    icono: ClipboardList,
    ruta: "/solicitudes",
    descripcion: "Por revisar",
  },
  {
    titulo: "Ventas realizadas",
    campo: "ventasRealizadas",
    icono: ShoppingCart,
    ruta: "/ventas",
    descripcion: "Operaciones registradas",
  },
] as const;

type AccesoRapido = {
  titulo: string;
  descripcion: string;
  ruta: string;
  icono: LucideIcon;
};

const accesos: AccesoRapido[] = [
  {
    titulo: "Gestionar ganado",
    descripcion: "Consultar y registrar animales",
    ruta: "/ganado",
    icono: Beef,
  },
  {
    titulo: "Compras de ganado",
    descripcion: "Registrar adquisiciones",
    ruta: "/finanzas/compras",
    icono: ShoppingBag,
  },
  {
    titulo: "Gastos operativos",
    descripcion: "Registrar costos de la finca",
    ruta: "/finanzas/gastos",
    icono: Wallet,
  },
];

function periodoBolivia() {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/La_Paz",
    year: "numeric",
    month: "numeric",
  }).formatToParts(new Date());

  const buscar = (tipo: string) =>
    partes.find((parte) => parte.type === tipo)?.value ?? "";

  return {
    anio: Number(buscar("year")),
    mes: Number(buscar("month")),
  };
}

function fechaBonita(): string {
  return new Intl.DateTimeFormat("es-BO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/La_Paz",
  }).format(new Date());
}

function moneda(valor: string): string {
  const partes =
    /^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec(valor.trim());

  if (!partes) return "Bs —";

  const entero = partes[2].replace(
    /\B(?=(\d{3})+(?!\d))/g,
    "."
  );

  const decimales = (partes[3] ?? "").padEnd(2, "0");

  return `Bs ${partes[1]}${entero},${decimales}`;
}

function cantidad(
  valor: number | null,
  cargando: boolean
): string {
  if (cargando) return "…";
  if (valor === null) return "—";

  return valor.toLocaleString("es-BO");
}

// ==========================================
// DASHBOARD
// ==========================================

export default function Dashboard() {
  const [estadisticas, setEstadisticas] =
    useState<EstadisticasDashboard | null>(null);

  const [lotes, setLotes] =
    useState<LoteAdministrativo[]>([]);

  const [reporte, setReporte] =
    useState<ResumenGastosMensual | null>(null);

  const [cargando, setCargando] = useState(true);
  const [errorGeneral, setErrorGeneral] = useState("");
  const [errorFinanzas, setErrorFinanzas] = useState("");
  const [recarga, setRecarga] = useState(0);

  const [periodo] = useState(periodoBolivia);

  // ========================================
  // DATOS REALES
  // ========================================

  useEffect(() => {
    const controlador = new AbortController();

    async function cargarDatos() {
      setCargando(true);
      setErrorGeneral("");
      setErrorFinanzas("");

      const resultados = await Promise.allSettled([
        obtenerEstadisticasDashboard(
          controlador.signal
        ),
        obtenerLotesAdministrativos(
          controlador.signal
        ),
        obtenerReporteGastosMensual(
          periodo.anio,
          periodo.mes,
          controlador.signal
        ),
      ]);

      if (controlador.signal.aborted) return;

      const [rEstadisticas, rLotes, rReporte] =
        resultados;

      if (rEstadisticas.status === "fulfilled") {
        setEstadisticas(rEstadisticas.value);
      } else {
        setEstadisticas(null);
        setErrorGeneral(
          "No se pudieron consultar los indicadores de la finca."
        );
      }

      if (rLotes.status === "fulfilled") {
        setLotes(rLotes.value);
      } else {
        setLotes([]);
        setErrorGeneral(
          "No se pudieron cargar todos los datos ganaderos."
        );
      }

      if (rReporte.status === "fulfilled") {
        setReporte(rReporte.value);
      } else {
        setReporte(null);
        setErrorFinanzas(
          rReporte.reason instanceof Error
            ? rReporte.reason.message
            : "No se pudo consultar el reporte financiero."
        );
      }

      setCargando(false);
    }

    void cargarDatos();

    return () => controlador.abort();
  }, [periodo.anio, periodo.mes, recarga]);

  // ========================================
  // LOTES DESTACADOS
  // ========================================

  const lotesDestacados = useMemo(
    () =>
      [...lotes]
        .sort((a, b) => b.totalAnimales - a.totalAnimales)
        .slice(0, 4),
    [lotes]
  );

  const totalAnimalesLotes = useMemo(
    () =>
      lotes.reduce(
        (total, lote) => total + lote.totalAnimales,
        0
      ),
    [lotes]
  );

  // ========================================
  // INTERFAZ
  // ========================================

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 pb-12">

      {/* HERO PRINCIPAL */}

      <section className="relative overflow-hidden rounded-[30px] bg-[#19294F] px-6 py-9 text-white shadow-[0_15px_45px_rgba(21,72,52,0.12)] sm:px-9 sm:py-11">

        {/* FORMAS DECORATIVAS */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-40 h-96 w-96 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-24 h-72 w-72 rounded-full border border-white/10"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 right-44 h-72 w-72 rounded-full bg-[#344B88]/40 blur-3xl"
        />

        <div className="relative z-10">

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="flex items-center gap-2 text-xs font-medium capitalize tracking-wide text-[#CAD9F7]">
              <CalendarDays size={16} />
              {fechaBonita()}
            </p>

            <button
              type="button"
              onClick={() =>
                setRecarga((actual) => actual + 1)
              }
              disabled={cargando}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold transition hover:bg-white/20 disabled:opacity-50"
            >
              <RefreshCw
                size={15}
                className={cargando ? "animate-spin" : ""}
              />
              Actualizar datos
            </button>
          </div>

          <div className="mt-9 max-w-2xl">
            <p className="text-sm font-semibold text-[#CBD9FF]">
              Panel de administración
            </p>

            <h1 className="mt-3 text-3xl font-black leading-tight tracking-[-1px] sm:text-4xl lg:text-[42px]">
              Tu finca, bajo control.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#DCE6FA] sm:text-base">
              Consulta tus animales, administra los lotes
              y mantén organizadas las operaciones
              comerciales y económicas de tu finca.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/ganado"
              className="inline-flex items-center gap-2 rounded-xl bg-[#A8D8FF] px-5 py-3 text-sm font-bold text-[#1D315C] transition hover:bg-[#D2E9FF]"
            >
              <Beef size={18} />
              Ver mi ganado
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/lotes"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <Layers size={18} />
              Gestionar lotes
            </Link>
          </div>
        </div>
      </section>

      {/* ERRORES */}

      {errorGeneral && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
        >
          <AlertCircle size={19} className="shrink-0" />
          {errorGeneral}
        </div>
      )}

      {/* ESTADÍSTICAS PRINCIPALES */}

      <section>
        <div className="mb-5">
          <h2 className="text-[22px] font-black tracking-tight text-[#1C2D50]">
            Resumen general
          </h2>

          <p className="mt-1 text-sm text-[#8291AD]">
            Información actual de tu actividad ganadera
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {indicadores.map((item) => {
            const Icono = item.icono;

            const valor =
              estadisticas === null
                ? null
                : estadisticas[item.campo];

            return (
              <Link
                key={item.campo}
                to={item.ruta}
                className="group rounded-[22px] border border-[#E4EAF5] bg-white p-5 shadow-[0_3px_16px_rgba(25,58,39,0.035)] transition-all duration-200 hover:-translate-y-1 hover:border-[#CCD9F3] hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF0FF] text-[#4867D8]">
                    <Icono size={22} />
                  </span>

                  <ArrowRight
                    size={17}
                    className="text-[#A6B5AB] transition group-hover:translate-x-1 group-hover:text-[#4867D8]"
                  />
                </div>

                <p className="mt-5 text-3xl font-black tracking-tight text-[#1C2D50]">
                  {cantidad(valor, cargando)}
                </p>

                <p className="mt-2 text-sm font-bold text-[#40516E]">
                  {item.titulo}
                </p>

                <p className="mt-1 text-xs text-[#96A4BC]">
                  {item.descripcion}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* LOTES Y ACCIONES */}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_310px]">

        {/* LOTES */}

        <section className="rounded-[26px] border border-[#E4EAF5] bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-[21px] font-black text-[#1C2D50]">
                Mis lotes
              </h2>

              <p className="mt-1 text-xs text-[#8A99B4]">
                {cargando
                  ? "Consultando lotes..."
                  : errorGeneral
                    ? "Consulta los lotes en su módulo"
                    : `${lotes.length} lotes · ${totalAnimalesLotes} animales asignados`}
              </p>
            </div>

            <Link
              to="/lotes"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#4867D8] hover:text-[#19294F]"
            >
              Ver todos
              <ArrowRight size={17} />
            </Link>
          </div>

          {cargando ? (
            <div className="flex min-h-44 items-center justify-center gap-3 text-[#8291AD]">
              <LoaderCircle
                size={22}
                className="animate-spin"
              />
              Cargando lotes...
            </div>
          ) : lotesDestacados.length === 0 ? (
            <div className="rounded-2xl bg-[#F5F7FD] px-6 py-9 text-center">
              <Layers
                size={35}
                className="mx-auto text-[#AABAD7]"
              />

              <h3 className="mt-3 font-bold text-[#40516E]">
                No hay lotes para mostrar
              </h3>

              <Link
                to="/lotes"
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#19294F] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Ir a lotes
                <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {lotesDestacados.map((lote) => (
                <Link
                  key={lote.id}
                  to={`/lotes?detalle=${encodeURIComponent(
                    String(lote.id)
                  )}`}
                  className="group rounded-2xl border border-[#E6ECF6] bg-[#FAFBFF] p-4 transition hover:border-[#CAD8F4] hover:bg-[#F1F5FF]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0FE] text-[#4B65CA]">
                      <Layers size={21} />
                    </span>

                    <ArrowRight
                      size={17}
                      className="text-[#A4B2CF] transition group-hover:translate-x-1"
                    />
                  </div>

                  <p className="mt-4 text-xs font-bold text-[#7990C4]">
                    {lote.codigo}
                  </p>

                  <h3 className="mt-1 line-clamp-1 text-base font-black text-[#22365E]">
                    {lote.nombre}
                  </h3>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#72809E]">
                      <Beef size={15} />
                      {lote.totalAnimales} animales
                    </span>

                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        lote.estado === "ACTIVO"
                          ? "bg-[#E5EDFF] text-[#3D61C3]"
                          : "bg-[#F1ECFF] text-[#6C5BA6]"
                      }`}
                    >
                      {lote.estado === "ACTIVO"
                        ? "Activo"
                        : "Inactivo"}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* ACCIONES RÁPIDAS */}

        <section className="rounded-[26px] border border-[#E4EAF5] bg-white p-5 shadow-sm sm:p-6">
          <div>
            <h2 className="text-[21px] font-black text-[#1C2D50]">
              Acciones rápidas
            </h2>

            <p className="mt-1 text-xs text-[#8A99B4]">
              Accede a lo que más utilizas
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {accesos.map((acceso) => {
              const Icono = acceso.icono;

              return (
                <Link
                  key={acceso.ruta}
                  to={acceso.ruta}
                  className="group flex items-center gap-3 rounded-2xl border border-[#E7ECF6] p-3.5 transition hover:border-[#CAD7F2] hover:bg-[#F5F9F4]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF2FF] text-[#4968D1]">
                    <Icono size={20} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-[#2C3C61]">
                      {acceso.titulo}
                    </span>

                    <span className="mt-1 block text-[11px] text-[#93A1BA]">
                      {acceso.descripcion}
                    </span>
                  </span>

                  <ArrowRight
                    size={16}
                    className="text-[#A4B0C9] transition group-hover:translate-x-1"
                  />
                </Link>
              );
            })}
          </div>

          <Link
            to="/lotes"
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#19294F] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#344DA7]"
          >
            <Plus size={18} />
            Gestionar mis lotes
          </Link>
        </section>
      </div>

      {/* RESUMEN ECONÓMICO */}

      <section className="rounded-[26px] border border-[#E4EAF5] bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#8396D7]">
              Control financiero
            </p>

            <h2 className="mt-2 text-[22px] font-black text-[#1C2D50]">
              Gastos de la finca
            </h2>

            <p className="mt-1 text-sm text-[#8291AD]">
              Resumen de gastos operativos del mes actual
            </p>
          </div>

          <Link
            to="/finanzas/reportes/gastos"
            className="inline-flex items-center gap-2 rounded-xl bg-[#EDF1FF] px-4 py-2.5 text-xs font-bold text-[#445FC3] transition hover:bg-[#E0E8FF]"
          >
            <BarChart3 size={17} />
            Reporte completo
            <ArrowRight size={15} />
          </Link>
        </div>

        {cargando ? (
          <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[#F8F9F5] p-6 text-sm text-[#8291AD]">
            <LoaderCircle
              size={21}
              className="animate-spin"
            />
            Consultando gastos...
          </div>
        ) : reporte ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              {
                titulo: "Total registrado",
                valor: reporte.montoTotal,
              },
              {
                titulo: "Costo asignado",
                valor: reporte.montoAsignado,
              },
              {
                titulo: "Pendiente de asignar",
                valor: reporte.montoSinAsignar,
              },
            ].map((item) => (
              <div
                key={item.titulo}
                className="rounded-2xl bg-[#F4F6FC] p-5"
              >
                <p className="text-xs font-semibold text-[#8795AE]">
                  {item.titulo}
                </p>

                <p className="mt-3 break-words text-2xl font-black text-[#263A68]">
                  {moneda(item.valor)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-5 flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
            <AlertCircle size={18} className="shrink-0" />
            <span>
              {errorFinanzas ||
                "No está disponible el resumen económico."}
            </span>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E9EDF6] pt-5">
          <p className="text-xs leading-5 text-[#8E9CB4]">
            Estos importes representan gastos operativos,
            no ganancias ni saldo de caja.
          </p>

          <Link
            to="/finanzas/gastos"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#4867D8]"
          >
            Registrar gasto
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
