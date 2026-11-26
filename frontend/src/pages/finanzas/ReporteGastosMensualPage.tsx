
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Layers,
  LoaderCircle,
  RefreshCw,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import {
  obtenerReporteGastosMensual,
  type ResumenGastosMensual,
} from "../../services/reportesGastosService";

// ==========================================
// CONSTANTES
// ==========================================

const MESES = [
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

type Periodo = {
  anio: number;
  mes: number;
};

type IndicadorProps = {
  titulo: string;
  valor: string;
  descripcion: string;
  icono: LucideIcon;
  tono: "indigo" | "sky" | "violet" | "slate";
};

// ==========================================
// FECHAS
// ==========================================

function obtenerPeriodoBolivia(): Periodo {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/La_Paz",
    year: "numeric",
    month: "numeric",
  }).formatToParts(new Date());

  const buscar = (tipo: string) =>
    partes.find(
      (parte) => parte.type === tipo
    )?.value ?? "";

  return {
    anio: Number(buscar("year")),
    mes: Number(buscar("month")),
  };
}

function desplazarMes(
  periodo: Periodo,
  diferencia: number
): Periodo {
  const indice =
    periodo.anio * 12 +
    periodo.mes - 1 +
    diferencia;

  const anio = Math.floor(indice / 12);

  if (anio < 1 || anio > 9999) {
    return periodo;
  }

  return {
    anio,
    mes: (indice % 12) + 1,
  };
}

function valorMes(periodo: Periodo): string {
  return (
    `${periodo.anio}-` +
    String(periodo.mes).padStart(2, "0")
  );
}

// ==========================================
// DINERO Y PORCENTAJES
// ==========================================

// Los importes se muestran directamente
// desde sus cadenas decimales para evitar
// redondeos de dinero en JavaScript.

function dinero(valor: string): string {
  const coincidencia =
    /^(-?)(\d+)(?:\.(\d{1,2}))?$/.exec(
      valor.trim()
    );

  if (!coincidencia) {
    return "Bs —";
  }

  const entero = coincidencia[2].replace(
    /\B(?=(\d{3})+(?!\d))/g,
    "."
  );

  const decimales = (
    coincidencia[3] ?? ""
  ).padEnd(2, "0");

  return (
    `Bs ${coincidencia[1]}` +
    `${entero},${decimales}`
  );
}

// Number solamente se usa para dibujar
// proporciones y ordenar barras.
// Los cálculos monetarios permanecen
// en PostgreSQL.

function porcentaje(
  valor: string,
  total: string
): number {
  const numerador = Number(valor);
  const denominador = Number(total);

  if (
    !Number.isFinite(numerador) ||
    !Number.isFinite(denominador) ||
    denominador <= 0
  ) {
    return 0;
  }

  return Math.max(
    0,
    Math.min(
      100,
      (numerador / denominador) * 100
    )
  );
}

// ==========================================
// EXPORTACIÓN CSV
// ==========================================

function exportarCSV(
  reporte: ResumenGastosMensual
): void {
  const filas: string[][] = [
    [
      "Categoría",
      "Cantidad de gastos",
      "Monto total (Bs)",
    ],
    ...reporte.categorias.map(
      (categoria) => [
        categoria.categoriaNombre,
        String(categoria.cantidadGastos),
        categoria.montoTotal.replace(".", ","),
      ]
    ),
    [
      "TOTAL",
      String(reporte.cantidadGastos),
      reporte.montoTotal.replace(".", ","),
    ],
    [],
    [
      "Monto asignado",
      "",
      reporte.montoAsignado.replace(".", ","),
    ],
    [
      "Monto sin asignar",
      "",
      reporte.montoSinAsignar.replace(".", ","),
    ],
  ];

  function escaparCSV(valor: string): string {
    // Evita que un nombre ingresado por un usuario
    // sea ejecutado como fórmula en Excel.
    const seguro = /^[\s]*[=+@-]/.test(valor)
      ? `'${valor}`
      : valor;

    return `"${seguro.replace(/"/g, '""')}"`;
  }

  const contenido = filas
    .map((fila) =>
      fila.map(escaparCSV).join(";")
    )
    .join("\r\n");

  const archivo = new Blob(
    ["\uFEFF", contenido],
    {
      type: "text/csv;charset=utf-8",
    }
  );

  const url = URL.createObjectURL(archivo);

  const enlace = document.createElement("a");

  enlace.href = url;
  enlace.download =
    `BoviMec_Gastos_${reporte.anio}_` +
    `${String(reporte.mes).padStart(2, "0")}.csv`;

  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();

  URL.revokeObjectURL(url);
}

// ==========================================
// TARJETA DE INDICADOR
// ==========================================

function Indicador({
  titulo,
  valor,
  descripcion,
  icono: Icono,
  tono,
}: IndicadorProps) {
  const colores = {
    indigo: "bg-indigo-50 text-indigo-600",
    sky: "bg-sky-50 text-sky-600",
    violet: "bg-violet-50 text-violet-600",
    slate: "bg-slate-100 text-slate-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <span className="text-sm font-medium text-slate-500">
          {titulo}
        </span>

        <span
          className={`rounded-xl p-2.5 ${colores[tono]}`}
        >
          <Icono size={19} />
        </span>
      </div>

      <p className="mt-4 break-words text-2xl font-bold tracking-tight text-slate-950">
        {valor}
      </p>

      <p className="mt-2 text-xs leading-5 text-slate-400">
        {descripcion}
      </p>
    </div>
  );
}

// ==========================================
// PÁGINA DEL REPORTE
// ==========================================

export default function ReporteGastosMensualPage() {
  const [periodo, setPeriodo] =
    useState<Periodo>(obtenerPeriodoBolivia);

  const [reporte, setReporte] =
    useState<ResumenGastosMensual | null>(null);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [recarga, setRecarga] = useState(0);

  // ========================================
  // CONSULTAR GRAPHQL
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
  // ORDENAR CATEGORÍAS POR IMPORTE
  // ========================================

  const categorias = useMemo(() => {
    if (!reporte) return [];

    return [...reporte.categorias].sort(
      (a, b) =>
        Number(b.montoTotal) -
        Number(a.montoTotal)
    );
  }, [reporte]);

  const categoriaPrincipal =
    categorias.length > 0
      ? categorias[0]
      : null;

  const nombrePeriodo =
    `${MESES[periodo.mes - 1]} ` +
    `${periodo.anio}`;

  const porcentajeAsignado = reporte
    ? porcentaje(
        reporte.montoAsignado,
        reporte.montoTotal
      )
    : 0;

  const distribucionInvalida =
    reporte !== null &&
    Number(reporte.montoSinAsignar) < 0;

  // ========================================
  // INTERFAZ
  // ========================================

  return (
    <div className="mx-auto max-w-[1480px] space-y-6 pb-16 text-slate-900">

      {/* ENCABEZADO */}

      <header className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>Finanzas</span>
            <span className="text-slate-300">/</span>
            <span className="text-indigo-600">
              Reportes
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-[34px]">
            Reporte mensual de gastos
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Analiza los gastos operativos de tu finca,
            identifica las categorías con mayor costo
            y revisa las asignaciones a animales y lotes.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to="/finanzas/gastos"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <Wallet size={17} />
            Registrar gasto
          </Link>

          <button
            type="button"
            onClick={() =>
              setRecarga((actual) => actual + 1)
            }
            disabled={cargando}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-50"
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
      </header>

      {/* SELECTOR DE MES */}

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
            <CalendarDays size={21} />
          </div>

          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Período del reporte
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {nombrePeriodo}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-label="Mes anterior"
            onClick={() =>
              setPeriodo((actual) =>
                desplazarMes(actual, -1)
              )
            }
            disabled={
              periodo.anio === 1 &&
              periodo.mes === 1
            }
            className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronLeft size={19} />
          </button>

          <input
            type="month"
            aria-label="Seleccionar mes y año"
            min="0001-01"
            max="9999-12"
            value={valorMes(periodo)}
            onChange={(evento) => {
              const texto = evento.target.value;

              if (!/^\d{4}-\d{2}$/.test(texto)) {
                return;
              }

              const [anio, mes] = texto
                .split("-")
                .map(Number);

              if (
                anio >= 1 &&
                anio <= 9999 &&
                mes >= 1 &&
                mes <= 12
              ) {
                setPeriodo({ anio, mes });
              }
            }}
            className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />

          <button
            type="button"
            aria-label="Mes siguiente"
            onClick={() =>
              setPeriodo((actual) =>
                desplazarMes(actual, 1)
              )
            }
            disabled={
              periodo.anio === 9999 &&
              periodo.mes === 12
            }
            className="rounded-xl border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </section>

      {/* ERROR */}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-700"
        >
          <AlertCircle
            size={20}
            className="shrink-0"
          />

          <div>
            <p className="font-bold">
              No se pudo cargar el reporte
            </p>

            <p className="mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* CARGANDO */}

      {cargando ? (
        <div
          role="status"
          className="flex min-h-60 items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-sm text-slate-500"
        >
          <LoaderCircle
            size={24}
            className="animate-spin text-indigo-600"
          />
          Consultando gastos de {nombrePeriodo}...
        </div>
      ) : reporte ? (
        <>
          {/* INDICADORES */}

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Indicador
              titulo="Total de gastos"
              valor={dinero(reporte.montoTotal)}
              descripcion="Gastos operativos del período"
              icono={Wallet}
              tono="indigo"
            />

            <Indicador
              titulo="Costos asignados"
              valor={dinero(reporte.montoAsignado)}
              descripcion="Atribuidos a animales o lotes"
              icono={Layers}
              tono="sky"
            />

            <Indicador
              titulo="Sin asignar"
              valor={dinero(reporte.montoSinAsignar)}
              descripcion="Costo pendiente de distribuir"
              icono={BarChart3}
              tono="violet"
            />

            <Indicador
              titulo="Gastos registrados"
              valor={String(reporte.cantidadGastos)}
              descripcion="Operaciones durante el mes"
              icono={FileText}
              tono="slate"
            />
          </section>

          {distribucionInvalida && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
            >
              Las asignaciones superan el monto
              registrado. Revisa la integridad de
              las distribuciones de gastos.
            </div>
          )}

          {/* ANÁLISIS PRINCIPAL */}

          <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">

            {/* GASTOS POR CATEGORÍA */}

            <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-5">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">
                    Gastos por categoría
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    Distribución del gasto total del mes
                  </p>
                </div>

                <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
                  {categorias.length} categorías
                </span>
              </div>

              {categorias.length === 0 ? (
                <div className="px-6 py-16 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                    <BarChart3 size={28} />
                  </span>

                  <h3 className="mt-4 font-bold text-slate-800">
                    No hay gastos en este período
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    Selecciona otro mes o registra un
                    nuevo gasto operativo para comenzar
                    a visualizar los resultados.
                  </p>

                  <Link
                    to="/finanzas/gastos"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-indigo-600"
                  >
                    Ir a gastos
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <div className="space-y-7 p-6">
                  {categorias.map(
                    (categoria, indice) => {
                      const proporcion =
                        porcentaje(
                          categoria.montoTotal,
                          reporte.montoTotal
                        );

                      return (
                        <div key={categoria.categoriaId}>
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-xs font-bold text-indigo-600">
                                {String(indice + 1).padStart(2, "0")}
                              </span>

                              <div>
                                <p className="text-sm font-bold text-slate-900">
                                  {categoria.categoriaNombre}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                  {categoria.cantidadGastos}{" "}
                                  {categoria.cantidadGastos === 1
                                    ? "registro"
                                    : "registros"}
                                </p>
                              </div>
                            </div>

                            <div className="text-right">
                              <p className="text-sm font-bold text-slate-900">
                                {dinero(categoria.montoTotal)}
                              </p>

                              <p className="mt-1 text-xs font-semibold text-slate-400">
                                {proporcion.toFixed(1)}%
                              </p>
                            </div>
                          </div>

                          <div
                            role="progressbar"
                            aria-label={
                              `Participación de ` +
                              categoria.categoriaNombre
                            }
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={proporcion}
                            className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                          >
                            <div
                              className="h-full rounded-full bg-indigo-500 transition-all duration-300"
                              style={{
                                width: `${proporcion}%`,
                              }}
                            />
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              )}
            </section>

            {/* PANEL LATERAL */}

            <aside className="space-y-5">

              {/* CATEGORÍA PRINCIPAL */}

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Mayor gasto del mes
                </p>

                {categoriaPrincipal ? (
                  <>
                    <h3 className="mt-3 break-words text-lg font-bold text-slate-900">
                      {categoriaPrincipal.categoriaNombre}
                    </h3>

                    <p className="mt-3 break-words text-2xl font-bold text-indigo-600">
                      {dinero(
                        categoriaPrincipal.montoTotal
                      )}
                    </p>

                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      Representa el{" "}
                      {porcentaje(
                        categoriaPrincipal.montoTotal,
                        reporte.montoTotal
                      ).toFixed(1)}
                      % de los gastos de este período.
                    </p>
                  </>
                ) : (
                  <p className="mt-3 text-sm text-slate-500">
                    Sin información para este mes.
                  </p>
                )}
              </div>

              {/* DISTRIBUCIÓN */}

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Distribución de costos
                </p>

                <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                  {porcentajeAsignado.toFixed(1)}%
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Del gasto total ya tiene un destino asignado.
                </p>

                <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-sky-500"
                    style={{
                      width: `${porcentajeAsignado}%`,
                    }}
                  />
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 text-xs">
                  <span className="text-slate-500">
                    Costo asignado
                  </span>

                  <strong className="text-slate-800">
                    {dinero(reporte.montoAsignado)}
                  </strong>
                </div>
              </div>

              {/* EXPORTACIÓN */}

              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
                <div className="flex items-center gap-2">
                  <Download
                    size={20}
                    className="text-indigo-600"
                  />

                  <h3 className="text-sm font-bold text-slate-900">
                    Exportar información
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-6 text-slate-600">
                  Descarga las categorías, importes
                  y totales del mes en un archivo CSV
                  compatible con Excel.
                </p>

                <button
                  type="button"
                  onClick={() => exportarCSV(reporte)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-indigo-700"
                >
                  <Download size={17} />
                  Exportar CSV
                </button>
              </div>
            </aside>
          </div>

          {/* ACLARACIÓN */}

          <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 text-xs leading-6 text-slate-500">
            Este reporte corresponde únicamente a gastos
            operativos. No representa la ganancia de la
            finca, los pagos realizados ni el flujo de caja.
            Las compras de ganado, las ventas y los costos
            registrados exclusivamente en Logística se
            analizarán en el balance general.
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          No hay información disponible.
          <button
            type="button"
            onClick={() =>
              setRecarga((actual) => actual + 1)
            }
            className="ml-2 font-bold text-indigo-600"
          >
            Reintentar
          </button>
        </div>
      )}
    </div>
  );
}
