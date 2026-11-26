
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  LoaderCircle,
  RefreshCw,
  ShoppingBag,
  Wallet,
} from "lucide-react";

import {
  obtenerReporteGastosMensual,
  type ResumenGastosMensual,
} from "../../services/reportesGastosService";

// ==========================================
// PERIODO ACTUAL EN BOLIVIA
// ==========================================

function obtenerPeriodoBolivia() {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/La_Paz",
    year: "numeric",
    month: "numeric",
  }).formatToParts(new Date());

  const obtener = (tipo: string) =>
    partes.find(
      (parte) => parte.type === tipo
    )?.value ?? "";

  return {
    anio: Number(obtener("year")),
    mes: Number(obtener("month")),
  };
}

// ==========================================
// FORMATO DE IMPORTES
// ==========================================

function mostrarDinero(valor: string): string {
  const partes = /^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec(
    valor
  );

  if (!partes) return "Bs —";

  const signo = partes[1];

  const entero = partes[2].replace(
    /\B(?=(\d{3})+(?!\d))/g,
    "."
  );

  const decimales = (
    partes[3] ?? ""
  ).padEnd(2, "0");

  return `Bs ${signo}${entero},${decimales}`;
}

const nombresMeses = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function ResumenFinancieroDashboard() {
  const [reporte, setReporte] =
    useState<ResumenGastosMensual | null>(null);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [recarga, setRecarga] = useState(0);

  const [periodo] = useState(obtenerPeriodoBolivia);

  const nombrePeriodo = `${
    nombresMeses[periodo.mes - 1]
  } ${periodo.anio}`;

  // ========================================
  // CARGAR REPORTE DESDE GRAPHQL
  // ========================================

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setError("");
      setReporte(null);

      try {
        const datos =
          await obtenerReporteGastosMensual(
            periodo.anio,
            periodo.mes,
            controlador.signal
          );

        if (!controlador.signal.aborted) {
          setReporte(datos);
        }
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudo consultar el reporte."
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
  }, [periodo.anio, periodo.mes, recarga]);

  // ========================================
  // TARJETAS FINANCIERAS
  // ========================================

  const tarjetas = reporte
    ? [
        {
          titulo: "Gastos operativos",
          valor: reporte.montoTotal,
          descripcion:
            "Gastos registrados durante el mes.",
          icono: Wallet,
        },
        {
          titulo: "Costos asignados",
          valor: reporte.montoAsignado,
          descripcion:
            "Distribuidos entre animales y lotes.",
          icono: CheckCircle2,
        },
        {
          titulo: "Sin asignar",
          valor: reporte.montoSinAsignar,
          descripcion:
            "Gastos pendientes de atribución.",
          icono: BarChart3,
        },
      ]
    : [];

  // ========================================
  // INTERFAZ
  // ========================================

  return (
    <section className="space-y-5">
      {/* ENCABEZADO */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-amber-700">
            Control económico
          </p>

          <h2 className="mt-1 text-2xl font-black text-slate-950">
            Finanzas de mi finca
          </h2>

          <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
            <CalendarDays size={16} />
            {nombrePeriodo}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setRecarga((actual) => actual + 1)
          }
          disabled={cargando}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={
              cargando ? "animate-spin" : ""
            }
          />

          Actualizar
        </button>
      </div>

      {/* ESTADO DE CARGA */}

      {cargando && (
        <div
          role="status"
          className="flex min-h-36 items-center justify-center gap-3 rounded-3xl bg-white text-slate-500"
        >
          <LoaderCircle
            size={24}
            className="animate-spin"
          />

          Consultando datos económicos...
        </div>
      )}

      {/* ERROR */}

      {!cargando && error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"
        >
          <AlertCircle
            size={20}
            className="shrink-0"
          />

          <div>
            <p className="font-bold">
              No se pudo cargar el resumen financiero
            </p>

            <p className="mt-2">{error}</p>
          </div>
        </div>
      )}

      {/* TARJETAS CON IMPORTES REALES */}

      {!cargando && reporte && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {tarjetas.map((tarjeta) => {
              const Icono = tarjeta.icono;

              return (
                <div
                  key={tarjeta.titulo}
                  className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-500">
                      {tarjeta.titulo}
                    </p>

                    <span className="rounded-2xl bg-yellow-100 p-3">
                      <Icono
                        size={22}
                        className="text-slate-900"
                      />
                    </span>
                  </div>

                  <p className="mt-5 break-words text-2xl font-black text-slate-950 sm:text-3xl">
                    {mostrarDinero(tarjeta.valor)}
                  </p>

                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    {tarjeta.descripcion}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CANTIDAD DE GASTOS */}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-yellow-50 p-5">
            <div>
              <p className="text-sm font-semibold text-slate-600">
                Gastos registrados este mes
              </p>

              <p className="mt-2 text-2xl font-black text-slate-950">
                {reporte.cantidadGastos}
              </p>
            </div>

            <Link
              to="/finanzas/reportes/gastos"
              className="inline-flex items-center gap-2 font-bold text-amber-800 hover:text-amber-900"
            >
              Ver reporte completo
              <ArrowRight size={18} />
            </Link>
          </div>
        </>
      )}

      {/* ACCESOS DIRECTOS */}

      <div className="grid gap-3 sm:grid-cols-3">
        <Link
          to="/finanzas/compras"
          className="flex items-center justify-between gap-3 rounded-2xl bg-[#DDE7FF] p-5 font-bold text-slate-950 transition hover:bg-yellow-300"
        >
          <span className="flex items-center gap-2">
            <ShoppingBag size={21} />
            Compras
          </span>

          <ArrowRight size={18} />
        </Link>

        <Link
          to="/finanzas/gastos"
          className="flex items-center justify-between gap-3 rounded-2xl bg-white p-5 font-bold text-slate-900 shadow-sm transition hover:bg-slate-50"
        >
          <span className="flex items-center gap-2">
            <Wallet size={21} />
            Gastos
          </span>

          <ArrowRight size={18} />
        </Link>

        <Link
          to="/finanzas/reportes/gastos"
          className="flex items-center justify-between gap-3 rounded-2xl bg-white p-5 font-bold text-slate-900 shadow-sm transition hover:bg-slate-50"
        >
          <span className="flex items-center gap-2">
            <BarChart3 size={21} />
            Reportes
          </span>

          <ArrowRight size={18} />
        </Link>
      </div>

      {/* ACLARACIÓN FINANCIERA */}

      <div className="rounded-2xl bg-slate-900 p-5 text-sm leading-6 text-slate-200">
        Este resumen incluye únicamente gastos operativos
        registrados. Todavía no representa el balance
        general ni la ganancia de la finca.

        Las compras de ganado, los ingresos por ventas
        y los costos de transporte se integrarán en
        los reportes correspondientes, evitando
        contabilizar el mismo importe dos veces.
      </div>
    </section>
  );
}
