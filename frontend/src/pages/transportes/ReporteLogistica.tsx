
import { FileSpreadsheet, Truck, Download } from "lucide-react";

import type { Transporte } from "../../services/transportesService";

interface Props {
  transportes: Transporte[];
}

function protegerCSV(valor: unknown): string {
  let texto = String(valor ?? "");

  // Evita que Excel ejecute fórmulas incluidas en datos.
  if (/^\s*[=+\-@\t\r]/.test(texto)) {
    texto = "'" + texto;
  }

  return `"${texto.replace(/"/g, '""')}"`;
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

export default function ReporteLogistica({
  transportes,
}: Props) {
  const total = transportes.length;

  const programados = transportes.filter(
    (viaje) => viaje.estado === "PROGRAMADO"
  ).length;

  const enRuta = transportes.filter(
    (viaje) => viaje.estado === "EN_RUTA"
  ).length;

  const finalizados = transportes.filter(
    (viaje) => viaje.estado === "FINALIZADO"
  ).length;

  const cancelados = transportes.filter(
    (viaje) => viaje.estado === "CANCELADO"
  ).length;

  function descargarReporte() {
    if (total === 0) return;

    const encabezados = [
      "Tipo",
      "Indicador",
      "Cantidad",
      "ID transporte",
      "Origen",
      "Destino",
      "Fecha",
      "Conductor",
      "Transportista",
      "Estado",
    ];

    const filas: unknown[][] = [
      ["RESUMEN", "Total de transportes", total],
      ["RESUMEN", "Programados", programados],
      ["RESUMEN", "En ruta", enRuta],
      ["RESUMEN", "Finalizados", finalizados],
      ["RESUMEN", "Cancelados", cancelados],
    ];

    const viajesOrdenados = [...transportes].sort(
      (a, b) => {
        const fechaA = new Date(a.fecha).getTime();
        const fechaB = new Date(b.fecha).getTime();

        return (
          (Number.isFinite(fechaB) ? fechaB : 0) -
          (Number.isFinite(fechaA) ? fechaA : 0)
        );
      }
    );

    viajesOrdenados.forEach((viaje) => {
      filas.push([
        "TRANSPORTE",
        "",
        "",
        viaje.id,
        viaje.ruta.origen,
        viaje.ruta.destino,
        fechaBolivia(viaje.fecha),
        viaje.conductor,
        viaje.transportista,
        viaje.estado.replace("_", " "),
      ]);
    });

    const contenido = [
      "sep=;",
      encabezados.map(protegerCSV).join(";"),
      ...filas.map((fila) =>
        encabezados
          .map((_, indice) => protegerCSV(fila[indice]))
          .join(";")
      ),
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
      `BoviMec_Reporte_Logistica_${fechaArchivo}.csv`;

    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-emerald-100 p-3">
            <FileSpreadsheet
              size={24}
              className="text-emerald-700"
            />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Reporte general de logística
            </h2>

            <p className="text-sm text-slate-500">
              Resumen de todos los transportes registrados
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={total === 0}
          onClick={descargarReporte}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download size={18} />
          Descargar reporte
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {[
          {
            titulo: "Total",
            valor: total,
            color: "bg-slate-50 text-slate-800",
          },
          {
            titulo: "Programados",
            valor: programados,
            color: "bg-blue-50 text-blue-700",
          },
          {
            titulo: "En ruta",
            valor: enRuta,
            color: "bg-amber-50 text-amber-700",
          },
          {
            titulo: "Finalizados",
            valor: finalizados,
            color: "bg-emerald-50 text-emerald-700",
          },
          {
            titulo: "Cancelados",
            valor: cancelados,
            color: "bg-red-50 text-red-700",
          },
        ].map((item) => (
          <div
            key={item.titulo}
            className={`rounded-xl p-4 ${item.color}`}
          >
            <p className="text-sm font-medium">
              {item.titulo}
            </p>

            <p className="mt-2 text-2xl font-bold">
              {item.valor}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
        <Truck size={16} />

        El reporte contiene el resumen por estado y
        el listado completo de los viajes cargados.
      </div>
    </section>
  );
}

