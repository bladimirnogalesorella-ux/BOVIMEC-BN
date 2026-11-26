
import { useEffect, useMemo, useState } from "react";
import {
  RefreshCw,
  Download,
  Wallet,
  Truck,
  Receipt,
  BarChart3,
} from "lucide-react";

import {
  listarCostosTransporte,
  type Transporte,
} from "../../services/transportesService";

interface Props {
  transportes: Transporte[];
}

interface FilaFinanciera {
  transporte: Transporte;
  cantidadGastos: number;
  totalCentavos: number;
}

function formatoBs(centavos: number): string {
  return `Bs ${(centavos / 100).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function fechaBolivia(fecha: string): string {
  const valor = new Date(fecha);

  if (Number.isNaN(valor.getTime())) {
    return "Fecha no disponible";
  }

  return valor.toLocaleString("es-BO", {
    timeZone: "America/La_Paz",
  });
}

function celdaCSV(valor: unknown): string {
  let texto = String(valor ?? "");

  // Protección contra fórmulas en hojas de cálculo.
  if (/^\s*[=+\-@\t\r]/.test(texto)) {
    texto = "'" + texto;
  }

  return `"${texto.replace(/"/g, '""')}"`;
}

export default function ReporteFinancieroTransportes({
  transportes,
}: Props) {
  // ==========================================
  // ESTADOS
  // ==========================================

  const [filas, setFilas] = useState<FilaFinanciera[]>([]);
  const [iniciado, setIniciado] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [recarga, setRecarga] = useState(0);
  const [consultados, setConsultados] = useState(0);

  // ==========================================
  // ACTUALIZAR CUANDO CAMBIAN LOS GASTOS
  // ==========================================

  useEffect(() => {
    function actualizar() {
      // No consultar si el usuario todavía no abrió
      // el reporte financiero.
      if (!iniciado) return;

      setRecarga((actual) => actual + 1);
    }

    window.addEventListener(
      "bovimec:resumen-transporte-actualizado",
      actualizar
    );

    return () => {
      window.removeEventListener(
        "bovimec:resumen-transporte-actualizado",
        actualizar
      );
    };
  }, [iniciado]);

  // ==========================================
  // CONSULTAR GASTOS BAJO DEMANDA
  // ==========================================

  useEffect(() => {
    if (!iniciado) return;

    let activo = true;

    async function cargarReporte() {
      setCargando(true);
      setError("");
      setConsultados(0);

      try {
        const resultado: FilaFinanciera[] = [];

        // Procesar como máximo cinco viajes
        // simultáneamente.
        const tamanoGrupo = 5;

        for (
          let inicio = 0;
          inicio < transportes.length;
          inicio += tamanoGrupo
        ) {
          const grupo = transportes.slice(
            inicio,
            inicio + tamanoGrupo
          );

          const datosGrupo = await Promise.all(
            grupo.map(async (transporte) => {
              const gastos = await listarCostosTransporte(
                String(transporte.id)
              );

              const totalCentavos = gastos.reduce(
                (suma, gasto) => {
                  const monto = Number(gasto.monto);

                  if (
                    !Number.isFinite(monto) ||
                    monto < 0
                  ) {
                    throw new Error(
                      `Monto inválido en transporte #${transporte.id}`
                    );
                  }

                  return suma + Math.round(monto * 100);
                },
                0
              );

              return {
                transporte,
                cantidadGastos: gastos.length,
                totalCentavos,
              };
            })
          );

          if (!activo) return;

          resultado.push(...datosGrupo);

          setConsultados(resultado.length);
        }

        if (!activo) return;

        resultado.sort((a, b) => {
          const fechaA = new Date(
            a.transporte.fecha
          ).getTime();

          const fechaB = new Date(
            b.transporte.fecha
          ).getTime();

          return (
            (Number.isFinite(fechaB) ? fechaB : 0) -
            (Number.isFinite(fechaA) ? fechaA : 0)
          );
        });

        setFilas(resultado);
      } catch (err) {
        if (!activo) return;

        // Evitar presentar un total parcial
        // como si fuera un reporte completo.
        setFilas([]);

        setError(
          err instanceof Error
            ? err.message
            : "No se pudieron consultar los gastos."
        );
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    void cargarReporte();

    return () => {
      activo = false;
    };
  }, [iniciado, recarga, transportes]);

  // ==========================================
  // RESUMEN FINANCIERO
  // ==========================================

  const resumen = useMemo(() => {
    const totalCentavos = filas.reduce(
      (suma, fila) => suma + fila.totalCentavos,
      0
    );

    const gastosRegistrados = filas.reduce(
      (suma, fila) => suma + fila.cantidadGastos,
      0
    );

    const viajesConGastos = filas.filter(
      (fila) => fila.cantidadGastos > 0
    ).length;

    return {
      totalCentavos,
      gastosRegistrados,
      viajesConGastos,
    };
  }, [filas]);

  const reporteDisponible =
    iniciado && !cargando && !error;

  // ==========================================
  // EXPORTACIÓN CSV
  // ==========================================

  function exportarReporte() {
    if (!reporteDisponible || filas.length === 0) {
      return;
    }

    const encabezados = [
      "ID transporte",
      "Origen",
      "Destino",
      "Fecha",
      "Conductor",
      "Transportista",
      "Estado",
      "Cantidad de gastos",
      "Costo total (Bs)",
    ];

    const registros = filas.map((fila) => [
      fila.transporte.id,
      fila.transporte.ruta.origen,
      fila.transporte.ruta.destino,
      fechaBolivia(fila.transporte.fecha),
      fila.transporte.conductor,
      fila.transporte.transportista,
      fila.transporte.estado,
      fila.cantidadGastos,
      (fila.totalCentavos / 100)
        .toFixed(2)
        .replace(".", ","),
    ]);

    const total = [
      "TOTAL GENERAL",
      "",
      "",
      "",
      "",
      "",
      "",
      resumen.gastosRegistrados,
      (resumen.totalCentavos / 100)
        .toFixed(2)
        .replace(".", ","),
    ];

    const contenido = [
      "sep=;",
      encabezados.map(celdaCSV).join(";"),
      ...registros.map((fila) =>
        fila.map(celdaCSV).join(";")
      ),
      total.map(celdaCSV).join(";"),
    ].join("\r\n");

    const archivo = new Blob(
      ["\uFEFF", contenido],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(archivo);

    const enlace = document.createElement("a");
    enlace.href = url;

    const fechaArchivo = new Date().toLocaleDateString(
      "sv-SE",
      { timeZone: "America/La_Paz" }
    );

    enlace.download =
      `BoviMec_Reporte_Financiero_${fechaArchivo}.csv`;

    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  // ==========================================
  // INTERFAZ
  // ==========================================

  return (
    <section className="overflow-hidden rounded-2xl border bg-white shadow-sm">

      {/* ENCABEZADO */}

      <div className="flex flex-wrap items-center justify-between gap-4 border-b p-5">
        <div className="flex items-center gap-3">
          <Wallet
            size={25}
            className="text-emerald-600"
          />

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Reporte financiero de transportes
            </h2>

            <p className="text-sm text-slate-500">
              Gastos y costos registrados por viaje
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">

          {/* CONSULTAR O ACTUALIZAR */}

          <button
            type="button"
            disabled={cargando}
            onClick={() => {
              if (!iniciado) {
                setIniciado(true);
              } else {
                setRecarga((actual) => actual + 1);
              }
            }}
            className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={cargando ? "animate-spin" : ""}
            />

            {cargando
              ? "Consultando..."
              : iniciado
              ? "Actualizar reporte"
              : "Consultar reporte"}
          </button>

          {/* EXPORTAR */}

          <button
            type="button"
            disabled={
              !reporteDisponible ||
              filas.length === 0
            }
            onClick={exportarReporte}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
          >
            <Download size={17} />
            Exportar CSV
          </button>
        </div>
      </div>

      {/* MENSAJE INICIAL */}

      {!iniciado && (
        <div className="flex flex-col items-center gap-3 px-6 py-10 text-center">
          <div className="rounded-full bg-emerald-50 p-4">
            <BarChart3
              size={30}
              className="text-emerald-600"
            />
          </div>

          <h3 className="text-lg font-bold text-slate-900">
            Consultar costos de transporte
          </h3>

          <p className="max-w-lg text-sm text-slate-500">
            El reporte consultará los gastos registrados
            de {transportes.length} transportes.
            Las consultas comenzarán cuando presiones
            el botón Consultar reporte.
          </p>
        </div>
      )}

      {/* PROGRESO */}

      {iniciado && cargando && (
        <div className="border-b px-5 py-5">
          <p className="mb-3 text-sm text-slate-600">
            Consultando transportes:{" "}
            <strong>{consultados}</strong>
            {" de "}
            <strong>{transportes.length}</strong>
          </p>

          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all"
              style={{
                width: `${
                  transportes.length === 0
                    ? 100
                    : Math.min(
                        100,
                        (consultados / transportes.length) * 100
                      )
                }%`,
              }}
            />
          </div>
        </div>
      )}

      {/* ERROR */}

      {error && (
        <p
          role="alert"
          className="m-5 rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {/* RESULTADOS */}

      {reporteDisponible && (
        <>
          {/* TARJETAS DE RESUMEN */}

          <div className="grid gap-4 p-5 md:grid-cols-3">
            <div className="rounded-xl bg-emerald-50 p-5">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-700">
                <Wallet size={18} />
                Total de gastos
              </div>

              <p className="text-2xl font-bold text-emerald-800">
                {formatoBs(resumen.totalCentavos)}
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-5">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-700">
                <Receipt size={18} />
                Gastos registrados
              </div>

              <p className="text-2xl font-bold text-blue-800">
                {resumen.gastosRegistrados}
              </p>
            </div>

            <div className="rounded-xl bg-slate-100 p-5">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Truck size={18} />
                Viajes con gastos
              </div>

              <p className="text-2xl font-bold text-slate-800">
                {resumen.viajesConGastos}
              </p>
            </div>
          </div>

          {/* TABLA */}

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="p-4">Transporte</th>
                  <th className="p-4">Ruta</th>
                  <th className="p-4">Conductor</th>
                  <th className="p-4">Gastos</th>
                  <th className="p-4">Costo total</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {filas.map((fila) => (
                  <tr
                    key={fila.transporte.id}
                    className="hover:bg-slate-50"
                  >
                    <td className="p-4">
                      <span className="font-semibold">
                        #{fila.transporte.id}
                      </span>

                      <p className="mt-1 text-xs text-slate-500">
                        {fechaBolivia(
                          fila.transporte.fecha
                        )}
                      </p>
                    </td>

                    <td className="p-4">
                      {fila.transporte.ruta.origen}
                      {" → "}
                      {fila.transporte.ruta.destino}
                    </td>

                    <td className="p-4">
                      {fila.transporte.conductor}
                    </td>

                    <td className="p-4">
                      {fila.cantidadGastos}
                    </td>

                    <td className="p-4 font-bold text-emerald-700">
                      {formatoBs(fila.totalCentavos)}
                    </td>
                  </tr>
                ))}

                {filas.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="p-8 text-center text-slate-500"
                    >
                      No hay transportes registrados.
                    </td>
                  </tr>
                )}
              </tbody>

              {filas.length > 0 && (
                <tfoot className="bg-emerald-50">
                  <tr>
                    <td
                      colSpan={3}
                      className="p-4 font-bold text-emerald-900"
                    >
                      TOTAL GENERAL
                    </td>

                    <td className="p-4 font-bold">
                      {resumen.gastosRegistrados}
                    </td>

                    <td className="p-4 font-bold text-emerald-800">
                      {formatoBs(resumen.totalCentavos)}
                    </td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>

          <p className="border-t p-4 text-xs text-slate-500">
            Este reporte muestra los gastos registrados
            de los transportes consultados. No representa
            ingresos ni ganancias por venta de ganado.
          </p>
        </>
      )}
    </section>
  );
}
