import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import {
  listarGanadoParaTransporte,
  consultarGanadoAsignado,
  registrarAsignacionGanado,
  type GanadoParaTransporte,
  type GanadoAsignado,
  type Transporte,
} from "../../services/transportesService";

interface Props {
  transportes: Transporte[];
}

export default function AsignacionGanado({
  transportes,
}: Props) {
  const [transporteId, setTransporteId] = useState("");
  const [ganadoId, setGanadoId] = useState("");

  const [animales, setAnimales] = useState<GanadoParaTransporte[]>([]);
  const [asignaciones, setAsignaciones] = useState<GanadoAsignado[]>([]);

  const [guardando, setGuardando] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    let activo = true;

    async function cargarAnimales() {
      try {
        const datos = await listarGanadoParaTransporte();

        if (activo) {
          setAnimales(datos);
        }
      } catch (err) {
        if (activo) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudo consultar el ganado."
          );
        }
      }
    }

    void cargarAnimales();

    return () => {
      activo = false;
    };
  }, []);

  useEffect(() => {
    let activo = true;

    async function cargarAsignaciones() {
      setAsignaciones([]);
      setGanadoId("");
      setError("");

      if (!transporteId) {
        setCargando(false);
        return;
      }

      setCargando(true);

      try {
        const datos = await consultarGanadoAsignado(
          transporteId
        );

        if (activo) {
          setAsignaciones(datos);
        }
      } catch (err) {
        if (activo) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron consultar las asignaciones."
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    void cargarAsignaciones();

    return () => {
      activo = false;
    };
  }, [transporteId, recarga]);

  const transporteSeleccionado = transportes.find(
    (transporte) => transporte.id === transporteId
  );

  const animalesAsignados = new Set(
    asignaciones.map((asignacion) => asignacion.ganadoId)
  );

const animalesSeleccionables = animales.filter(
  (animal) =>
    animal.estado !== "VENDIDO" &&
    !animalesAsignados.has(animal.id)
);

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (!transporteId || !ganadoId) {
      setError("Selecciona un transporte y un animal.");
      return;
    }

    setGuardando(true);
    setError("");
    setMensaje("");

    try {
      const resultado = await registrarAsignacionGanado(
        transporteId,
        ganadoId
      );

      if (!resultado.exito) {
        setError(resultado.mensaje);
        return;
      }

      setMensaje(resultado.mensaje);
      setGanadoId("");
      setRecarga((valor) => valor + 1);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo asignar el ganado."
      );
    } finally {
      setGuardando(false);
    }
  }

  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="mb-2 text-xl font-bold text-slate-900">
        Asignar ganado a transportes
      </h2>

      <p className="mb-6 text-sm text-slate-500">
        Selecciona un transporte y administra los animales
        asignados a ese viaje.
      </p>

      {error && (
        <p
          role="alert"
          className="mb-4 rounded-xl bg-red-50 p-3 text-red-700"
        >
          {error}
        </p>
      )}

      {mensaje && (
        <p
          className="mb-4 rounded-xl bg-emerald-50 p-3 text-emerald-700"
        >
          {mensaje}
        </p>
      )}

      <form
        onSubmit={guardar}
        className="grid gap-4 md:grid-cols-2"
      >
        <label className="text-sm font-medium">
          Seleccionar transporte

          <select
            required
            value={transporteId}
            onChange={(evento) => {
              setTransporteId(evento.target.value);
              setMensaje("");
            }}
            className="mt-2 w-full rounded-xl border p-3"
          >
            <option value="">Seleccionar transporte</option>

            {transportes.map((transporte) => (
              <option
                key={transporte.id}
                value={transporte.id}
              >
                #{transporte.id} - {transporte.ruta.origen}
                {" → "}
                {transporte.ruta.destino}
                {" ("}
                {transporte.estado}
                {")"}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium">
          Seleccionar ganado

          <select
            required
            value={ganadoId}
            onChange={(evento) =>
              setGanadoId(evento.target.value)
            }
            disabled={
              !transporteId ||
              cargando ||
              transporteSeleccionado?.estado === "FINALIZADO" ||
              transporteSeleccionado?.estado === "CANCELADO"
            }
            className="mt-2 w-full rounded-xl border p-3 disabled:bg-slate-100"
          >
            <option value="">Seleccionar animal</option>

            {animalesSeleccionables.map((animal) => (
              <option
                key={animal.id}
                value={animal.id}
              >
                {animal.codigo} - {animal.nombreIdentificador}
                {" ("}
                {animal.estado}
                {")"}
              </option>
            ))}
          </select>
        </label>

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={
              guardando ||
              cargando ||
              !transporteId ||
              !ganadoId ||
              transporteSeleccionado?.estado === "FINALIZADO" ||
              transporteSeleccionado?.estado === "CANCELADO"
            }
            className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white disabled:opacity-50"
          >
            {guardando ? "Asignando..." : "Asignar ganado"}
          </button>
        </div>
      </form>

      <div className="mt-8 border-t pt-5">
        <h3 className="mb-4 text-lg font-bold text-slate-900">
          Animales asignados ({asignaciones.length})
        </h3>

        {!transporteId ? (
          <p className="text-slate-500">
            Selecciona un transporte para ver sus animales.
          </p>
        ) : cargando ? (
          <p className="text-slate-500">
            Cargando asignaciones...
          </p>
        ) : asignaciones.length === 0 ? (
          <p className="text-slate-500">
            Este transporte todavía no tiene animales asignados.
          </p>
        ) : (
          <div className="space-y-2">
            {asignaciones.map((asignacion) => {
              const animal = animales.find(
                (item) => item.id === asignacion.ganadoId
              );

              return (
                <div
                  key={asignacion.id}
                  className="rounded-xl border bg-slate-50 p-3"
                >
                  {animal
                    ? `${animal.codigo} - ${animal.nombreIdentificador}`
                    : `Ganado ID: ${asignacion.ganadoId}`}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}