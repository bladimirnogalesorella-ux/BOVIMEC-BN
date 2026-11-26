
import { useState } from "react";
import { Download } from "lucide-react";

import {
  consultarGanadoAsignado,
  listarCostosTransporte,
  obtenerTotalCostosTransporte,
  type Transporte,
} from "../../services/transportesService";

interface Props {
  transportes: Transporte[];
}

function protegerCelda(valor: unknown): string {
  let texto = String(valor ?? "");

  // Impedir que Excel interprete textos como fórmulas.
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

export default function ExportarDetalleTransporteCSV({
  transportes,
}: Props) {
  const [transporteId, setTransporteId] = useState("");
  const [exportando, setExportando] = useState(false);
  const [error, setError] = useState("");

  async function exportar() {
    if (!transporteId || exportando) return;

    const viaje = transportes.find(
      (transporte) => String(transporte.id) === transporteId
    );

    if (!viaje) {
      setError("Selecciona un transporte válido.");
      return;
    }

    setExportando(true);
    setError("");

    try {
      // Consultar información real del transporte.
      const [ganado, costos, totalCostos] =
        await Promise.all([
          consultarGanadoAsignado(transporteId),
          listarCostosTransporte(transporteId),
          obtenerTotalCostosTransporte(transporteId),
        ]);

      const encabezados = [
        "Tipo de registro",
        "ID transporte",
        "Origen",
        "Destino",
        "Fecha del viaje",
        "Conductor",
        "Transportista",
        "Estado",
        "ID ganado",
        "Tipo de costo",
        "Descripción del costo",
        "Monto (Bs)",
        "Total costos del viaje (Bs)",
      ];

      const datosViaje = [
        viaje.id,
        viaje.ruta.origen,
        viaje.ruta.destino,
        fechaBolivia(viaje.fecha),
        viaje.conductor,
        viaje.transportista,
        viaje.estado,
      ];

      const filas: unknown[][] = [];

      // Fila resumen del transporte.
      filas.push([
        "RESUMEN",
        ...datosViaje,
        "",
        "",
        `Ganado asignado: ${ganado.length}. Costos registrados: ${costos.length}`,
        "",
        totalCostos,
      ]);

      // Una fila por animal asignado.
      ganado.forEach((asignacion) => {
        filas.push([
          "GANADO",
          ...datosViaje,
          asignacion.ganadoId,
          "",
          "",
          "",
          "",
        ]);
      });

      // Una fila por gasto registrado.
      costos.forEach((costo) => {
        filas.push([
          "COSTO",
          ...datosViaje,
          "",
          costo.tipoCosto,
          costo.descripcion,
          costo.monto,
          "",
        ]);
      });

      const contenido = [
        "sep=;",
        encabezados.map(protegerCelda).join(";"),
        ...filas.map((fila) =>
          fila.map(protegerCelda).join(";")
        ),
      ].join("\r\n");

      const archivo = new Blob(
        ["\uFEFF", contenido],
        { type: "text/csv;charset=utf-8;" }
      );

      const url = URL.createObjectURL(archivo);
      const enlace = document.createElement("a");

      enlace.href = url;
      enlace.download = `BoviMec_Detalle_Transporte_${viaje.id}.csv`;

      document.body.appendChild(enlace);
      enlace.click();
      enlace.remove();

      window.setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo exportar el detalle del transporte."
      );
    } finally {
      setExportando(false);
    }
  }

  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <Download className="text-emerald-600" size={22} />

        <h2 className="text-xl font-bold text-slate-900">
          Exportar detalle de transporte
        </h2>
      </div>

      <p className="mb-5 text-sm text-slate-500">
        Descarga la información del viaje, animales asignados
        y gastos registrados en un archivo compatible con Excel.
      </p>

      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
        <label className="block">
          <span className="mb-2 block text-sm font-medium">
            Seleccionar transporte
          </span>

          <select
            value={transporteId}
            onChange={(e) => {
              setTransporteId(e.target.value);
              setError("");
            }}
            className="w-full rounded-xl border border-slate-300 p-3"
          >
            <option value="">Seleccionar un viaje</option>

            {transportes.map((viaje) => (
              <option key={viaje.id} value={viaje.id}>
                #{viaje.id} — {viaje.ruta.origen}
                {" → "}
                {viaje.ruta.destino}
                {" — "}
                {viaje.conductor}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          disabled={!transporteId || exportando}
          onClick={() => void exportar()}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download size={18} />
          {exportando ? "Exportando..." : "Descargar detalle CSV"}
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}
    </section>
  );
}
