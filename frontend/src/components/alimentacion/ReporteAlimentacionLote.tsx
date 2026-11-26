
import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowDownToLine,
  CalendarDays,
  ClipboardList,
  RefreshCw,
  Wheat,
} from "lucide-react";

// MISMA DIRECCIÓN UTILIZADA POR LOS SERVICIOS DE BOVIMEC
const API_URL = "";

interface Consumo {
  id: string;
  alimentoNombre: string;
  cantidadKg: string;
  fecha: string;
  observacion: string | null;
}

interface RespuestaConsumos {
  consumosLoteV2: Consumo[];
}

interface ResumenAlimento {
  nombre: string;
  cantidad: number;
  registros: number;
}

interface Props {
  loteId: string;
}

const CONSULTA = `
  query HistorialConsumosPorLote($loteId: ID!) {
    consumosLoteV2(loteId: $loteId) {
      id
      alimentoNombre
      cantidadKg
      fecha
      observacion
    }
  }
`;

function formatearKg(valor: number): string {
  return `${(valor / 100).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} kg`;
}

function convertirACentesimas(valor: string): number {
  const numero = Number(valor);

  return Number.isFinite(numero)
    ? Math.round(numero * 100)
    : 0;
}

function obtenerCookie(nombre: string): string {
  const encontrada = document.cookie
    .split("; ")
    .find((cookie) =>
      cookie.startsWith(`${nombre}=`)
    );

  return encontrada
    ? decodeURIComponent(
        encontrada.substring(nombre.length + 1)
      )
    : "";
}

// EVITAR INTENTAR INTERPRETAR HTML COMO JSON
async function leerJSON<T>(
  respuesta: Response,
  ruta: string
): Promise<T> {
  const tipo = respuesta.headers.get("content-type") || "";

  if (!tipo.includes("application/json")) {
    throw new Error(
      `La ruta ${ruta} no devolvió JSON ` +
      `(HTTP ${respuesta.status}). ` +
      "Comprueba que Django esté funcionando en localhost:8000."
    );
  }

  const datos: T = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      `Error HTTP ${respuesta.status} en ${ruta}.`
    );
  }

  return datos;
}

// TOKEN CSRF DESDE DJANGO
async function obtenerCsrf(
  signal: AbortSignal
): Promise<string> {
  const ruta = `${API_URL}/api/auth/csrf/`;

  const respuesta = await fetch(ruta, {
    method: "GET",
    credentials: "include",
    signal,
  });

  const datos = await leerJSON<{
    csrfToken?: string;
    csrf_token?: string;
    token?: string;
  }>(respuesta, ruta);

  const csrf =
    obtenerCookie("csrftoken") ||
    datos.csrfToken ||
    datos.csrf_token ||
    datos.token ||
    "";

  if (!csrf) {
    throw new Error(
      "No se pudo obtener el token CSRF. " +
      "Comprueba la sesión del administrador."
    );
  }

  return csrf;
}

// CONSULTA REAL DE CONSUMOS
async function consultarConsumos(
  loteId: string,
  signal: AbortSignal
): Promise<Consumo[]> {
  const csrf = await obtenerCsrf(signal);

  const ruta = `${API_URL}/graphql/`;

  const respuesta = await fetch(ruta, {
    method: "POST",
    credentials: "include",
    signal,
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrf,
    },
    body: JSON.stringify({
      query: CONSULTA,
      variables: {
        loteId,
      },
    }),
  });

  const resultado = await leerJSON<{
    data?: RespuestaConsumos;
    errors?: Array<{ message: string }>;
  }>(respuesta, ruta);

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors
        .map((error) => error.message)
        .join("; ")
    );
  }

  if (!resultado.data) {
    throw new Error(
      "GraphQL no devolvió el historial."
    );
  }

  return resultado.data.consumosLoteV2;
}

function celdaCSV(valor: string): string {
  const seguro = /^[\s]*[=+\-@]/.test(valor)
    ? `'${valor}`
    : valor;

  return `"${seguro.replace(/"/g, '""')}"`;
}

export default function ReporteAlimentacionLote({
  loteId,
}: Props) {
  const [consumos, setConsumos] = useState<Consumo[]>([]);

  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setCargando(true);
    setError("");
    setConsumos([]);

    consultarConsumos(loteId, controller.signal)
      .then((resultado) => {
        if (!controller.signal.aborted) {
          setConsumos(resultado);
        }
      })
      .catch((fallo: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudieron cargar los consumos."
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controller.abort();
  }, [loteId, recarga]);

  const fechasInvalidas = Boolean(
    desde && hasta && desde > hasta
  );

  const consumosFiltrados = useMemo(() => {
    if (fechasInvalidas) return [];

    return consumos
      .filter((consumo) => {
        const cumpleDesde =
          !desde || consumo.fecha >= desde;

        const cumpleHasta =
          !hasta || consumo.fecha <= hasta;

        return cumpleDesde && cumpleHasta;
      })
      .sort((a, b) =>
        b.fecha.localeCompare(a.fecha) ||
        Number(b.id) - Number(a.id)
      );
  }, [consumos, desde, hasta, fechasInvalidas]);

  const resumen = useMemo(() => {
    const agrupados = new Map<string, ResumenAlimento>();

    for (const consumo of consumosFiltrados) {
      const anterior = agrupados.get(
        consumo.alimentoNombre
      ) ?? {
        nombre: consumo.alimentoNombre,
        cantidad: 0,
        registros: 0,
      };

      anterior.cantidad += convertirACentesimas(
        consumo.cantidadKg
      );

      anterior.registros += 1;

      agrupados.set(
        consumo.alimentoNombre,
        anterior
      );
    }

    return Array.from(agrupados.values()).sort(
      (a, b) =>
        a.nombre.localeCompare(b.nombre, "es")
    );
  }, [consumosFiltrados]);

  const totalConsumido = resumen.reduce(
    (total, alimento) => total + alimento.cantidad,
    0
  );

  function exportarCSV() {
    if (
      !consumosFiltrados.length ||
      cargando ||
      error ||
      fechasInvalidas
    ) {
      return;
    }

    const filas = [
      [
        "Fecha",
        "Alimento",
        "Cantidad (kg)",
        "Observación",
      ],
      ...consumosFiltrados.map((consumo) => [
        consumo.fecha,
        consumo.alimentoNombre,
        Number(consumo.cantidadKg)
          .toFixed(2)
          .replace(".", ","),
        consumo.observacion || "",
      ]),
    ];

    const contenido = filas
      .map((fila) =>
        fila.map(celdaCSV).join(";")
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
    enlace.download = `alimentacion-lote-${loteId}.csv`;

    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    URL.revokeObjectURL(url);
  }

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

      {/* ENCABEZADO */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Wheat
              size={21}
              className="text-emerald-600"
            />
            Reporte de alimentación del lote
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Historial de alimentos consumidos.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setRecarga((n) => n + 1)}
          disabled={cargando}
          className="flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold disabled:opacity-50"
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

      {/* FILTROS */}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          <span className="mb-2 flex items-center gap-2">
            <CalendarDays size={16} />
            Desde
          </span>

          <input
            type="date"
            value={desde}
            onChange={(e) => setDesde(e.target.value)}
            className="w-full rounded-xl border border-slate-300 p-3"
          />
        </label>

        <label className="block text-sm font-medium">
          <span className="mb-2 flex items-center gap-2">
            <CalendarDays size={16} />
            Hasta
          </span>

          <input
            type="date"
            value={hasta}
            onChange={(e) => setHasta(e.target.value)}
            className="w-full rounded-xl border border-slate-300 p-3"
          />
        </label>
      </div>

      {fechasInvalidas && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
          La fecha inicial no puede superar la fecha final.
        </p>
      )}

      {/* ERRORES */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle
            size={18}
            className="shrink-0"
          />
          {error}
        </div>
      )}

      {/* ESTADÍSTICAS */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">
            Total consumido
          </p>

          <p className="mt-1 text-2xl font-bold text-emerald-700">
            {cargando || error
              ? "—"
              : formatearKg(totalConsumido)}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">
            Movimientos
          </p>

          <p className="mt-1 text-2xl font-bold">
            {cargando || error
              ? "—"
              : consumosFiltrados.length}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4">
          <p className="text-xs text-slate-500">
            Tipos consumidos
          </p>

          <p className="mt-1 text-2xl font-bold">
            {cargando || error
              ? "—"
              : resumen.length}
          </p>
        </div>
      </div>

      {/* RESUMEN */}
      {!cargando && !error && resumen.length > 0 && (
        <div>
          <h4 className="mb-3 font-bold">
            Consumo por alimento
          </h4>

          <div className="grid gap-2 sm:grid-cols-2">
            {resumen.map((alimento) => (
              <div
                key={alimento.nombre}
                className="flex items-center justify-between rounded-xl border p-4"
              >
                <div>
                  <p className="font-semibold">
                    {alimento.nombre}
                  </p>

                  <p className="text-xs text-slate-500">
                    {alimento.registros} movimientos
                  </p>
                </div>

                <span className="font-bold text-emerald-700">
                  {formatearKg(alimento.cantidad)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* HISTORIAL */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="flex items-center gap-2 font-bold">
          <ClipboardList
            size={20}
            className="text-emerald-600"
          />
          Historial de consumos
        </h4>

        <button
          type="button"
          onClick={exportarCSV}
          disabled={
            cargando ||
            Boolean(error) ||
            fechasInvalidas ||
            !consumosFiltrados.length
          }
          className="flex items-center gap-2 rounded-xl bg-yellow-300 px-4 py-3 text-sm font-bold text-slate-900 disabled:opacity-50"
        >
          <ArrowDownToLine size={18} />
          Exportar a Excel (CSV)
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="px-4 py-3">Fecha</th>
              <th className="px-4 py-3">Alimento</th>
              <th className="px-4 py-3">Cantidad</th>
              <th className="px-4 py-3">Observación</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {consumosFiltrados.map((consumo) => (
              <tr key={consumo.id}>
                <td className="whitespace-nowrap px-4 py-3">
                  {consumo.fecha}
                </td>

                <td className="px-4 py-3 font-medium">
                  {consumo.alimentoNombre}
                </td>

                <td className="whitespace-nowrap px-4 py-3">
                  {formatearKg(
                    convertirACentesimas(
                      consumo.cantidadKg
                    )
                  )}
                </td>

                <td className="px-4 py-3">
                  {consumo.observacion || "—"}
                </td>
              </tr>
            ))}

            {!consumosFiltrados.length && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-8 text-center text-slate-500"
                >
                  {cargando
                    ? "Cargando consumos..."
                    : error
                    ? "No se pudo consultar el historial."
                    : fechasInvalidas
                    ? "Corrige el intervalo de fechas."
                    : "No hay consumos registrados para este período."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </section>
  );
}
