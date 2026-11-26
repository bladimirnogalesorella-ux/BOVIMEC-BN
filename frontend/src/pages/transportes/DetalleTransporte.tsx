import { useEffect, useState } from "react";

import {
  Truck,
  MapPin,
  UserRound,
  Beef,
  Wallet,
  RefreshCw,
  CalendarDays,
} from "lucide-react";

import {
  consultarGanadoAsignado,
  listarGanadoParaTransporte,
  listarCostosTransporte,
  type Transporte,
  type GanadoAsignado,
  type GanadoParaTransporte,
  type CostoTransporte,
} from "../../services/transportesService";

// ==========================================
// PROPIEDADES
// ==========================================

interface Props {
  transportes: Transporte[];
}

// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

function mostrarDinero(valor: string): string {
  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return "—";
  }

  return `Bs ${numero.toFixed(2)}`;
}

function mostrarFecha(fecha: string): string {
  const valor = new Date(fecha);

  if (Number.isNaN(valor.getTime())) {
    return "Fecha no disponible";
  }

  return new Intl.DateTimeFormat("es-BO", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "America/La_Paz",
  }).format(valor);
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function DetalleTransporte({
  transportes,
}: Props) {
  // ==========================================
  // ESTADOS
  // ==========================================

  const [transporteId, setTransporteId] = useState("");

  const [ganado, setGanado] =
    useState<GanadoAsignado[]>([]);

  const [catalogo, setCatalogo] =
    useState<GanadoParaTransporte[]>([]);

  const [costos, setCostos] =
    useState<CostoTransporte[]>([]);

  const [total, setTotal] = useState("0.00");

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const [recarga, setRecarga] = useState(0);
  const [recargaCatalogo, setRecargaCatalogo] =
    useState(0);

  // ==========================================
  // SELECCIONAR AUTOMÁTICAMENTE UN VIAJE
  // ==========================================

  useEffect(() => {
    if (transportes.length === 0) {
      setTransporteId("");
      return;
    }

    const existe = transportes.some(
      (viaje) => String(viaje.id) === transporteId
    );

    if (!existe) {
      setTransporteId(String(transportes[0].id));
    }
  }, [transportes, transporteId]);

  // ==========================================
  // ESCUCHAR CAMBIOS EN GANADO Y GASTOS
  // ==========================================

  useEffect(() => {
    function actualizar() {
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
  }, []);

  // ==========================================
  // CARGAR CATÁLOGO DE GANADO POR SEPARADO
  // ==========================================

  useEffect(() => {
    let activo = true;

    async function cargarCatalogo() {
      try {
        const animales =
          await listarGanadoParaTransporte();

        if (activo) {
          setCatalogo(animales);
        }
      } catch {
        if (activo) {
          setCatalogo([]);
        }
      }
    }

    void cargarCatalogo();

    return () => {
      activo = false;
    };
  }, [recargaCatalogo]);

  // ==========================================
  // CONSULTAR GANADO Y COSTOS DEL VIAJE
  // ==========================================

  useEffect(() => {
    let activo = true;

    async function cargarDetalle() {
      setGanado([]);
      setCostos([]);
      setTotal("0.00");
      setError("");

      if (!transporteId) {
        setCargando(false);
        return;
      }

      setCargando(true);

      try {
        // Dos consultas GraphQL
        const [animales, gastos] = await Promise.all([
          consultarGanadoAsignado(transporteId),
          listarCostosTransporte(transporteId),
        ]);

        if (!activo) return;

        // Calcular los gastos en centavos
        const totalCentavos = gastos.reduce(
          (acumulado, gasto) => {
            const monto = Number(gasto.monto);

            if (
              !Number.isFinite(monto) ||
              monto < 0
            ) {
              throw new Error(
                `Monto inválido en gasto #${gasto.id}`
              );
            }

            return acumulado + Math.round(monto * 100);
          },
          0
        );

        setGanado(animales);
        setCostos(gastos);
        setTotal((totalCentavos / 100).toFixed(2));

      } catch (err) {
        if (activo) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudo cargar el detalle del transporte."
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    void cargarDetalle();

    return () => {
      activo = false;
    };
  }, [transporteId, recarga]);

  // ==========================================
  // OBTENER EL VIAJE SELECCIONADO
  // ==========================================

  const transporte = transportes.find(
    (viaje) => String(viaje.id) === transporteId
  );

  // ==========================================
  // ACTUALIZAR MANUALMENTE
  // ==========================================

  function actualizarManual() {
    // Ganado y gastos
    setRecarga((actual) => actual + 1);

    // Catálogo
    setRecargaCatalogo((actual) => actual + 1);

    // Listado principal
    window.dispatchEvent(
      new Event("bovimec:transportes-actualizados")
    );
  }

  // ==========================================
  // INTERFAZ
  // ==========================================

  return (
    <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

      {/* ENCABEZADO */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Detalle del transporte
          </h2>

          <p className="text-sm text-slate-500">
            Consulta los animales y gastos de cada viaje.
          </p>
        </div>

        <button
          type="button"
          onClick={actualizarManual}
          disabled={cargando || !transporteId}
          className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={cargando ? "animate-spin" : ""}
          />

          {cargando ? "Actualizando..." : "Actualizar"}
        </button>
      </div>

      {/* SELECCIONAR TRANSPORTE */}

      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-700">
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
          {transportes.length === 0 && (
            <option value="">
              No hay transportes
            </option>
          )}

          {transportes.map((viaje) => (
            <option
              key={viaje.id}
              value={String(viaje.id)}
            >
              Transporte #{viaje.id} - {viaje.conductor}
            </option>
          ))}
        </select>
      </label>

      {/* ERROR */}

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-3 text-red-700"
        >
          {error}
        </p>
      )}

      {/* INFORMACIÓN PRINCIPAL */}

      {!transporte ? (
        <p className="text-slate-500">
          No hay un transporte seleccionado.
        </p>
      ) : (
        <>
          {/* DATOS DEL VIAJE */}

          <div className="grid gap-4 md:grid-cols-2">

            <div className="rounded-xl bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-slate-500">
                <Truck size={18} />
                Estado del viaje
              </div>

              <p className="mt-2 text-xl font-bold">
                {transporte.estado.replace("_", " ")}
              </p>

              <p className="text-sm text-slate-500">
                Transporte #{transporte.id}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-slate-500">
                <MapPin size={18} />
                Ruta
              </div>

              <p className="mt-2 font-semibold">
                {transporte.ruta.origen}
                {" → "}
                {transporte.ruta.destino}
              </p>

              <p className="text-sm text-slate-500">
                {transporte.ruta.distanciaKm} km
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-slate-500">
                <CalendarDays size={18} />
                Fecha del transporte
              </div>

              <p className="mt-2 font-semibold">
                {mostrarFecha(transporte.fecha)}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-slate-500">
                <UserRound size={18} />
                Responsable
              </div>

              <p className="mt-2 font-semibold">
                {transporte.conductor}
              </p>

              <p className="text-sm text-slate-500">
                {transporte.transportista}
              </p>
            </div>
          </div>

          {/* RESUMEN */}

          <div className="grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl bg-blue-50 p-5">
              <div className="flex items-center gap-2 text-blue-700">
                <Beef size={20} />
                Ganado asignado
              </div>

              <p className="mt-2 text-3xl font-bold text-blue-900">
                {cargando ? "..." : error ? "—" : ganado.length}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-5">
              <div className="flex items-center gap-2 text-emerald-700">
                <Wallet size={20} />
                Costo total
              </div>

              <p className="mt-2 text-3xl font-bold text-emerald-900">
                {cargando
                  ? "..."
                  : error
                  ? "—"
                  : mostrarDinero(total)}
              </p>
            </div>
          </div>

          {/* ANIMALES ASIGNADOS */}

          <div className="rounded-xl border p-4">
            <h3 className="mb-4 font-bold">
              Animales asignados ({ganado.length})
            </h3>

            {cargando ? (
              <p className="text-sm text-slate-500">
                Cargando animales...
              </p>
            ) : error ? (
              <p className="text-sm text-red-600">
                No se pudo consultar el ganado.
              </p>
            ) : ganado.length === 0 ? (
              <p className="text-sm text-slate-500">
                No hay animales asignados.
              </p>
            ) : (
              <div className="space-y-2">
                {ganado.map((asignacion) => {
                  const animal = catalogo.find(
                    (item) =>
                      String(item.id) ===
                      String(asignacion.ganadoId)
                  );

                  return (
                    <div
                      key={asignacion.id}
                      className="rounded-lg bg-slate-50 p-3"
                    >
                      <p className="font-semibold">
                        {animal?.nombreIdentificador ||
                          `Animal #${asignacion.ganadoId}`}
                      </p>

                      {animal?.codigo && (
                        <p className="text-sm text-slate-500">
                          Código: {animal.codigo}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* GASTOS */}

          <div className="rounded-xl border p-4">
            <h3 className="mb-4 font-bold">
              Gastos del viaje ({costos.length})
            </h3>

            {cargando ? (
              <p className="text-sm text-slate-500">
                Cargando gastos...
              </p>
            ) : error ? (
              <p className="text-sm text-red-600">
                No se pudieron consultar los gastos.
              </p>
            ) : costos.length === 0 ? (
              <p className="text-sm text-slate-500">
                No hay gastos registrados.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="p-3">Tipo</th>
                      <th className="p-3">Descripción</th>
                      <th className="p-3 text-right">
                        Monto
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y">
                    {costos.map((costo) => (
                      <tr key={costo.id}>
                        <td className="p-3">
                          {costo.tipoCosto}
                        </td>

                        <td className="p-3">
                          {costo.descripcion || "—"}
                        </td>

                        <td className="p-3 text-right">
                          {mostrarDinero(costo.monto)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-4 border-t pt-4 text-right">
              <span className="font-bold text-emerald-700">
                TOTAL:{" "}
                {cargando
                  ? "Calculando..."
                  : error
                  ? "No disponible"
                  : mostrarDinero(total)}
              </span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}