
import { Download } from "lucide-react";
import type { Transporte } from "../../services/transportesService";

interface Props {
  transportes: Transporte[];
}

function limpiarValor(valor: unknown): string {
  let texto = String(valor ?? "");

  // Evitar que Excel interprete datos como fórmulas
  if (/^\s*[=+\-@\t\r]/.test(texto)) {
    texto = "'" + texto;
  }

  // Escapar comillas, saltos de línea y separadores CSV
  return `"${texto.replace(/"/g, '""')}"`;
}

function formatearFecha(fecha: string): string {
  const valor = new Date(fecha);

  if (Number.isNaN(valor.getTime())) {
    return "Fecha no disponible";
  }

  return new Intl.DateTimeFormat("es-BO", {
    dateStyle: "short",
    timeStyle: "medium",
    timeZone: "America/La_Paz",
  }).format(valor);
}

export default function ExportarTransportesCSV({
  transportes,
}: Props) {
  function exportar() {
    if (transportes.length === 0) return;

    const encabezados = [
      "ID",
      "Origen",
      "Destino",
      "Fecha y hora (Bolivia)",
      "Conductor",
      "Transportista",
      "Estado",
    ];

    const filas = transportes.map((viaje) => [
      viaje.id,
      viaje.ruta.origen,
      viaje.ruta.destino,
      formatearFecha(viaje.fecha),
      viaje.conductor,
      viaje.transportista,
      viaje.estado.replace("_", " "),
    ]);

    const contenido = [
      "sep=;",
      encabezados.map(limpiarValor).join(";"),
      ...filas.map((fila) =>
        fila.map(limpiarValor).join(";")
      ),
    ].join("\r\n");

    // BOM UTF-8 para conservar tildes y la ñ en Excel
    const archivo = new Blob(
      ["\uFEFF", contenido],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(archivo);

    const enlace = document.createElement("a");
    enlace.href = url;

    const fechaActual = new Date()
      .toLocaleDateString("sv-SE", {
        timeZone: "America/La_Paz",
      });

    enlace.download =
      `BoviMec_Transportes_${fechaActual}.csv`;

    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  return (
    <button
      type="button"
      onClick={exportar}
      disabled={transportes.length === 0}
      className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <Download size={17} />
      Exportar CSV ({transportes.length})
    </button>
  );
}
