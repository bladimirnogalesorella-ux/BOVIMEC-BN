import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";

import {
  Route,
  Plus,
  Pencil,
  RefreshCw,
  Search,
  X,
  AlertCircle,
} from "lucide-react";

import {
  obtenerRutas,
  registrarRuta,
  actualizarRuta,
  type RutaLogistica,
  type DatosRuta,
} from "../../services/logisticaService";

const formularioInicial: DatosRuta = {
  origen: "",
  destino: "",
  distanciaKm: "",
  estado: "ACTIVA",
};

export default function LogisticaPage() {
  const [rutas, setRutas] = useState<RutaLogistica[]>([]);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [recarga, setRecarga] = useState(0);

  const [busqueda, setBusqueda] = useState("");
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [formularioAbierto, setFormularioAbierto] =
    useState(false);

  const [rutaEditar, setRutaEditar] =
    useState<RutaLogistica | null>(null);

  const [datos, setDatos] =
    useState<DatosRuta>(formularioInicial);

  useEffect(() => {
    const controller = new AbortController();

    async function cargar() {
      setCargando(true);
      setError("");

      try {
        const resultado = await obtenerRutas(
          controller.signal
        );

        if (!controller.signal.aborted) {
          setRutas(resultado);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudieron cargar las rutas."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargar();

    return () => controller.abort();
  }, [recarga]);

  const rutasFiltradas = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return rutas.filter((ruta) =>
      `${ruta.origen} ${ruta.destino} ${ruta.estado}`
        .toLowerCase()
        .includes(texto)
    );
  }, [rutas, busqueda]);

  const activas = rutas.filter(
    (ruta) => ruta.estado === "ACTIVA"
  ).length;

  function abrirRegistro() {
    setRutaEditar(null);
    setDatos({ ...formularioInicial });
    setError("");
    setMensaje("");
    setFormularioAbierto(true);
  }

  function abrirEdicion(ruta: RutaLogistica) {
    setRutaEditar(ruta);

    setDatos({
      origen: ruta.origen,
      destino: ruta.destino,
      distanciaKm: ruta.distanciaKm,
      estado: ruta.estado,
    });

    setError("");
    setMensaje("");
    setFormularioAbierto(true);
  }

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const origen = datos.origen.trim();
    const destino = datos.destino.trim();
    const distanciaKm = datos.distanciaKm
      .trim()
      .replace(",", ".");

    const distancia = Number(distanciaKm);

    if (!origen || !destino) {
      setError("El origen y el destino son obligatorios.");
      return;
    }

    if (
      origen.length > 150 ||
      destino.length > 150
    ) {
      setError("Los lugares no pueden superar 150 caracteres.");
      return;
    }

    if (origen.toLowerCase() === destino.toLowerCase()) {
      setError("El origen y destino deben ser diferentes.");
      return;
    }

    if (
      !/^\d+(\.\d{1,2})?$/.test(distanciaKm) ||
      !Number.isFinite(distancia) ||
      distancia <= 0 ||
      distancia > 99999999.99
    ) {
      setError(
        "Ingrese una distancia válida, mayor a cero y con máximo dos decimales."
      );
      return;
    }

    setGuardando(true);
    setError("");
    setMensaje("");

    const payload: DatosRuta = {
      origen,
      destino,
      distanciaKm,
      estado: datos.estado,
    };

    try {
      const resultado = rutaEditar
        ? await actualizarRuta(rutaEditar.id, payload)
        : await registrarRuta(payload);

      if (!resultado.exito) {
        setError(resultado.mensaje);
        return;
      }

      setMensaje(resultado.mensaje);
      setFormularioAbierto(false);
      setRutaEditar(null);
      setDatos({ ...formularioInicial });
      setRecarga((valor) => valor + 1);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo guardar la ruta."
      );
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-emerald-700">
            Administración ganadera
          </p>

          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            Logística
          </h1>

          <p className="mt-2 text-slate-500">
            Administra las rutas para el transporte del ganado.
          </p>
        </div>

        <button
          type="button"
          onClick={abrirRegistro}
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
        >
          <Plus size={18} />
          Nueva ruta
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { titulo: "Rutas registradas", valor: rutas.length },
          { titulo: "Rutas activas", valor: activas },
          {
            titulo: "Rutas inactivas",
            valor: rutas.length - activas,
          },
        ].map((item) => (
          <div
            key={item.titulo}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-slate-500">
              {item.titulo}
            </p>

            <p className="mt-2 text-3xl font-bold text-slate-900">
              {item.valor}
            </p>
          </div>
        ))}
      </div>

      {mensaje && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
          {mensaje}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700"
        >
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 p-5">
          <div className="flex items-center gap-2">
            <Route className="text-emerald-600" size={22} />

            <h2 className="text-lg font-bold text-slate-900">
              Rutas registradas
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-3 text-slate-400"
              />

              <input
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar ruta..."
                className="w-48 rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 outline-none focus:border-emerald-500 sm:w-64"
              />
            </div>

            <button
              type="button"
              aria-label="Actualizar rutas"
              onClick={() => setRecarga((n) => n + 1)}
              className="rounded-xl border border-slate-200 p-3 hover:bg-slate-50"
            >
              <RefreshCw size={17} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-5 py-4">Origen</th>
                <th className="px-5 py-4">Destino</th>
                <th className="px-5 py-4">Distancia</th>
                <th className="px-5 py-4">Estado</th>
                <th className="px-5 py-4">Acciones</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {rutasFiltradas.map((ruta) => (
                <tr key={ruta.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium">
                    {ruta.origen}
                  </td>

                  <td className="px-5 py-4">
                    {ruta.destino}
                  </td>

                  <td className="px-5 py-4">
                    {ruta.distanciaKm} km
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        ruta.estado === "ACTIVA"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {ruta.estado}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => abrirEdicion(ruta)}
                      className="inline-flex items-center gap-1 text-emerald-700 hover:underline"
                    >
                      <Pencil size={15} />
                      Editar
                    </button>
                  </td>
                </tr>
              ))}

              {!cargando && rutasFiltradas.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-slate-500"
                  >
                    No se encontraron rutas.
                  </td>
                </tr>
              )}

              {cargando && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-slate-500"
                  >
                    Cargando rutas...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {formularioAbierto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                {rutaEditar ? "Editar ruta" : "Registrar ruta"}
              </h2>

              <button
                type="button"
                disabled={guardando}
                onClick={() => setFormularioAbierto(false)}
                aria-label="Cerrar formulario"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={guardar} className="mt-6 space-y-4">
              <label className="block text-sm font-medium">
                Origen
                <input
                  required
                  maxLength={150}
                  value={datos.origen}
                  onChange={(e) =>
                    setDatos({ ...datos, origen: e.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 p-3"
                />
              </label>

              <label className="block text-sm font-medium">
                Destino
                <input
                  required
                  maxLength={150}
                  value={datos.destino}
                  onChange={(e) =>
                    setDatos({ ...datos, destino: e.target.value })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 p-3"
                />
              </label>

              <label className="block text-sm font-medium">
                Distancia en kilómetros
                <input
                  required
                  type="text"
                  inputMode="decimal"
                  placeholder="240.50"
                  value={datos.distanciaKm}
                  onChange={(e) =>
                    setDatos({
                      ...datos,
                      distanciaKm: e.target.value,
                    })
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 p-3"
                />
              </label>

              {rutaEditar && (
                <label className="block text-sm font-medium">
                  Estado
                  <select
                    value={datos.estado}
                    onChange={(e) =>
                      setDatos({
                        ...datos,
                        estado: e.target.value as DatosRuta["estado"],
                      })
                    }
                    className="mt-2 w-full rounded-xl border border-slate-300 p-3"
                  >
                    <option value="ACTIVA">Activa</option>
                    <option value="INACTIVA">Inactiva</option>
                  </select>
                </label>
              )}

              {error && (
                <p role="alert" className="text-sm text-red-600">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  disabled={guardando}
                  onClick={() => setFormularioAbierto(false)}
                  className="rounded-xl border px-5 py-3"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={guardando}
                  className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white disabled:opacity-50"
                >
                  {guardando ? "Guardando..." : "Guardar ruta"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}