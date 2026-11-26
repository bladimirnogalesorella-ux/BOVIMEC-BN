
import { useEffect, useState } from "react";

import {
  listarTransportes,
  cambiarEstadoTransporte,
  type Transporte,
} from "../../services/transportesService";

export default function EstadoTransporte() {
  const [transportes, setTransportes] = useState<Transporte[]>([]);
  const [cargando, setCargando] = useState(true);
  const [procesando, setProcesando] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let activo = true;

    async function cargar() {
      try {
        const datos = await listarTransportes();
        if (activo) setTransportes(datos);
      } catch (err) {
        if (activo) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron cargar los transportes."
          );
        }
      } finally {
        if (activo) setCargando(false);
      }
    }

    void cargar();

    return () => {
      activo = false;
    };
  }, []);

  async function cambiarEstado(
    transporte: Transporte,
    nuevoEstado: string
  ) {
    if (nuevoEstado === "CANCELADO") {
      const confirmar = window.confirm(
        `¿Estás seguro de cancelar el transporte #${transporte.id}?`
      );

      if (!confirmar) return;
    }

    setProcesando(transporte.id);
    setError("");
    setMensaje("");

    try {
      const resultado = await cambiarEstadoTransporte(
        transporte.id,
        nuevoEstado
      );

      if (!resultado.exito) {
        setError(resultado.mensaje);
        return;
      }

const actualizados = await listarTransportes();

setTransportes(actualizados);
setMensaje(resultado.mensaje);

// Notificar al panel de estadísticas
window.dispatchEvent(
  new Event("bovimec:transportes-actualizados")
);
    } finally {
      setProcesando(null);
    }
  }

  function colorEstado(estado: string) {
    switch (estado) {
      case "PROGRAMADO":
        return "bg-blue-100 text-blue-700";
      case "EN_RUTA":
        return "bg-amber-100 text-amber-700";
      case "FINALIZADO":
        return "bg-green-100 text-green-700";
      case "CANCELADO":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-900">
        Control de estados de transporte
      </h2>

      <p className="mt-2 text-sm text-slate-500">
        Inicia, finaliza o cancela los viajes registrados.
      </p>

      {mensaje && (
        <p className="mt-4 rounded-lg bg-green-50 p-3 text-green-700">
          {mensaje}
        </p>
      )}

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-red-700">
          {error}
        </p>
      )}

      {cargando ? (
        <p className="mt-5">Cargando transportes...</p>
      ) : transportes.length === 0 ? (
        <p className="mt-5 text-slate-500">
          No existen transportes registrados.
        </p>
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Ruta</th>
                <th className="p-3">Conductor</th>
                <th className="p-3">Estado</th>
                <th className="p-3">Acciones</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {transportes.map((transporte) => (
                <tr key={transporte.id}>
                  <td className="p-3">{transporte.id}</td>

                  <td className="p-3">
                    {transporte.ruta.origen}
                    {" → "}
                    {transporte.ruta.destino}
                  </td>

                  <td className="p-3">{transporte.conductor}</td>

                  <td className="p-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${colorEstado(
                        transporte.estado
                      )}`}
                    >
                      {transporte.estado.replace("_", " ")}
                    </span>
                  </td>

                  <td className="p-3">
                    <div className="flex flex-wrap gap-2">
                      {transporte.estado === "PROGRAMADO" && (
                        <>
                          <button
                            type="button"
                            disabled={procesando !== null}
                            onClick={() =>
                              void cambiarEstado(
                                transporte,
                                "EN_RUTA"
                              )
                            }
                            className="rounded-lg bg-blue-600 px-3 py-2 text-white disabled:opacity-50"
                          >
                            Iniciar viaje
                          </button>

                          <button
                            type="button"
                            disabled={procesando !== null}
                            onClick={() =>
                              void cambiarEstado(
                                transporte,
                                "CANCELADO"
                              )
                            }
                            className="rounded-lg bg-red-600 px-3 py-2 text-white disabled:opacity-50"
                          >
                            Cancelar
                          </button>
                        </>
                      )}

                      {transporte.estado === "EN_RUTA" && (
                        <button
                          type="button"
                          disabled={procesando !== null}
                          onClick={() =>
                            void cambiarEstado(
                              transporte,
                              "FINALIZADO"
                            )
                          }
                          className="rounded-lg bg-green-600 px-3 py-2 text-white disabled:opacity-50"
                        >
                          Finalizar viaje
                        </button>
                      )}

                      {["FINALIZADO", "CANCELADO"].includes(
                        transporte.estado
                      ) && (
                        <span className="text-slate-500">
                          Sin acciones disponibles
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
