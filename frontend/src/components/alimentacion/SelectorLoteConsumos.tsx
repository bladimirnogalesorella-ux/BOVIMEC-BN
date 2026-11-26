
import { useEffect, useState } from "react";
import {
  Beef,
  RefreshCw,
  AlertCircle,
  ClipboardList,
} from "lucide-react";

import {
  obtenerLotesAdministrativos,
  type LoteAdministrativo,
} from "../../services/lotesService";

type Consumo = {
  id: string;
  alimentoNombre: string;
  cantidadKg: string;
  fecha: string;
  observacion: string | null;
};

type Props = {
  loteId: string;
  onCambiarLote: (id: string) => void;
  recarga: number;
};

const CONSULTA_CONSUMOS = `
  query ConsultarConsumosLote($loteId: ID!) {
    consumosLoteV2(loteId: $loteId) {
      id
      alimentoNombre
      cantidadKg
      fecha
      observacion
    }
  }
`;

function formatoKg(cantidad: string | number) {
  return `${Number(cantidad).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} kg`;
}

async function consultarConsumos(
  loteId: string,
  signal: AbortSignal
): Promise<Consumo[]> {
  const respuesta = await fetch("/graphql/", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: CONSULTA_CONSUMOS,
      variables: { loteId },
    }),
    signal,
  });

  if (!respuesta.ok) {
    throw new Error(
      `Error HTTP ${respuesta.status} al consultar consumos.`
    );
  }

  const resultado: {
    data?: {
      consumosLoteV2: Consumo[];
    };
    errors?: Array<{ message: string }>;
  } = await respuesta.json();

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors
        .map((error) => error.message)
        .join("; ")
    );
  }

  if (!resultado.data) {
    throw new Error(
      "El servidor no devolvió el historial de consumos."
    );
  }

  return resultado.data.consumosLoteV2;
}

export default function SelectorLoteConsumos({
  loteId,
  onCambiarLote,
  recarga,
}: Props) {
  const [lotes, setLotes] = useState<LoteAdministrativo[]>([]);
  const [consumos, setConsumos] = useState<Consumo[]>([]);

  const [cargandoLotes, setCargandoLotes] = useState(true);
  const [cargandoConsumos, setCargandoConsumos] = useState(false);

  const [errorLotes, setErrorLotes] = useState("");
  const [errorConsumos, setErrorConsumos] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    setCargandoLotes(true);
    setErrorLotes("");

    obtenerLotesAdministrativos(controller.signal)
      .then((resultado) => {
        if (!controller.signal.aborted) {
          setLotes(resultado);
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setErrorLotes(
            error instanceof Error
              ? error.message
              : "No se pudieron cargar los lotes."
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargandoLotes(false);
        }
      });

    return () => controller.abort();
  }, [recarga]);

  useEffect(() => {
    if (!loteId) {
      setConsumos([]);
      setErrorConsumos("");
      return;
    }

    const controller = new AbortController();

    setCargandoConsumos(true);
    setErrorConsumos("");
    setConsumos([]);

    consultarConsumos(loteId, controller.signal)
      .then((resultado) => {
        if (!controller.signal.aborted) {
          setConsumos(resultado);
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setErrorConsumos(
            error instanceof Error
              ? error.message
              : "No se pudieron cargar los consumos."
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargandoConsumos(false);
        }
      });

    return () => controller.abort();
  }, [loteId, recarga]);

  const loteSeleccionado = lotes.find(
    (lote) => String(lote.id) === loteId
  );

  const totalConsumido = consumos.reduce(
    (total, consumo) =>
      total + Number(consumo.cantidadKg),
    0
  );

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <Beef className="text-emerald-600" size={22} />

          <h2 className="text-lg font-semibold text-slate-900">
            Seleccionar lote de ganado
          </h2>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-700">
            Lote
          </span>

          <select
            required
            value={loteId}
            onChange={(e) => onCambiarLote(e.target.value)}
            disabled={cargandoLotes}
            className="w-full rounded-xl border border-slate-300 bg-white p-3 outline-none focus:border-emerald-500 disabled:opacity-60"
          >
            <option value="">
              {cargandoLotes
                ? "Cargando lotes..."
                : "Seleccionar lote"}
            </option>

            {lotes.map((lote) => (
              <option key={String(lote.id)} value={String(lote.id)}>
                {lote.codigo} — {lote.nombre}
              </option>
            ))}
          </select>
        </label>

        {errorLotes && (
          <p role="alert" className="mt-3 flex items-center gap-2 text-sm text-red-600">
            <AlertCircle size={17} />
            {errorLotes}
          </p>
        )}

        {loteSeleccionado && (
          <p className="mt-3 text-sm text-slate-500">
            Estado: {loteSeleccionado.estado} ·
            Animales: {loteSeleccionado.totalAnimales}
          </p>
        )}
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5">
          <div className="flex items-center gap-2">
            <ClipboardList className="text-emerald-600" size={22} />

            <h2 className="text-lg font-semibold text-slate-900">
              Historial de consumos
            </h2>
          </div>

          {cargandoConsumos && (
            <RefreshCw
              size={18}
              className="animate-spin text-emerald-600"
            />
          )}
        </div>

        {errorConsumos && (
          <p role="alert" className="m-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {errorConsumos}
          </p>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-5 py-3">Fecha</th>
                <th className="px-5 py-3">Alimento</th>
                <th className="px-5 py-3">Cantidad</th>
                <th className="px-5 py-3">Observación</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {consumos.map((consumo) => (
                <tr key={consumo.id}>
                  <td className="px-5 py-4 whitespace-nowrap">
                    {consumo.fecha}
                  </td>

                  <td className="px-5 py-4 font-medium">
                    {consumo.alimentoNombre}
                  </td>

                  <td className="px-5 py-4 whitespace-nowrap">
                    {formatoKg(consumo.cantidadKg)}
                  </td>

                  <td className="px-5 py-4">
                    {consumo.observacion || "—"}
                  </td>
                </tr>
              ))}

              {!consumos.length && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-8 text-center text-slate-500"
                  >
                    {!loteId
                      ? "Selecciona un lote para consultar su historial."
                      : cargandoConsumos
                      ? "Cargando consumos..."
                      : errorConsumos
                      ? "No se pudo consultar el historial."
                      : "Este lote no tiene consumos registrados."}
                  </td>
                </tr>
              )}
            </tbody>

            {loteId && !cargandoConsumos && !errorConsumos && (
              <tfoot className="bg-slate-50 font-semibold">
                <tr>
                  <td className="px-5 py-4" colSpan={2}>
                    Total consumido
                  </td>
                  <td className="px-5 py-4">
                    {formatoKg(totalConsumido)}
                  </td>
                  <td className="px-5 py-4" />
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </section>
    </div>
  );
}
