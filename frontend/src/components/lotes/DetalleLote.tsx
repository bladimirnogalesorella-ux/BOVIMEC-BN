
import { useEffect, useState } from "react";
import {
  X,
  Users,
  Loader2,
  AlertCircle,
  Package,
} from "lucide-react";

import {
  obtenerDetalleLoteAdministrativo,
  type DetalleLoteAdministrativo,
} from "../../services/lotesService";

interface Props {
  loteId: number;
  onCerrar: () => void;
}

export default function DetalleLote({
  loteId,
  onCerrar,
}: Props) {
  const [detalle, setDetalle] =
    useState<DetalleLoteAdministrativo | null>(null);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controlador = new AbortController();

    async function cargarDetalle() {
      try {
        setCargando(true);
        setError("");

        const resultado =
          await obtenerDetalleLoteAdministrativo(
            loteId,
            controlador.signal
          );

        if (!controlador.signal.aborted) {
          setDetalle(resultado);
        }
      } catch (err) {
        if (!controlador.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se pudo cargar el detalle del lote."
          );
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargarDetalle();

    return () => controlador.abort();
  }, [loteId]);

  const formatearPrecio = (precio: string) => {
    const numero = Number(precio);

    if (!Number.isFinite(numero)) {
      return precio;
    }

    return new Intl.NumberFormat("es-BO", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numero);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Detalle del lote
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Información y animales asignados
            </p>
          </div>

          <button
            type="button"
            onClick={onCerrar}
            aria-label="Cerrar detalle"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={22} />
          </button>
        </div>

        <div className="overflow-y-auto p-6">
          {cargando ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-500">
              <Loader2
                size={32}
                className="mb-3 animate-spin"
              />
              Cargando información...
            </div>
          ) : error ? (
            <div className="flex items-center gap-3 rounded-xl bg-red-50 p-5 text-red-700">
              <AlertCircle size={22} />
              {error}
            </div>
          ) : !detalle ? (
            <div className="rounded-xl bg-amber-50 p-5 text-amber-700">
              No se encontró el lote solicitado.
            </div>
          ) : (
            <>
              <div className="mb-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Código del lote
                  </p>
                  <p className="mt-2 text-lg font-bold text-slate-900">
                    {detalle.lote.codigo}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Nombre
                  </p>
                  <p className="mt-2 font-bold text-slate-900">
                    {detalle.lote.nombre}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-4">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Animales asignados
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <Users size={20} className="text-emerald-600" />
                    <span className="text-xl font-bold text-slate-900">
                      {detalle.lote.totalAnimales}
                    </span>
                  </div>
                </div>
              </div>

              {detalle.lote.descripcion && (
                <p className="mb-5 text-sm text-slate-600">
                  {detalle.lote.descripcion}
                </p>
              )}

              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">
                  Animales del lote
                </h3>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                  {detalle.lote.estado}
                </span>
              </div>

              {detalle.animales.length === 0 ? (
                <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 p-10 text-slate-500">
                  <Package size={35} className="mb-3" />
                  Este lote no tiene animales asignados.
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-4 py-3">Código</th>
                        <th className="px-4 py-3">Nombre</th>
                        <th className="px-4 py-3">Raza</th>
                        <th className="px-4 py-3">Sexo</th>
                        <th className="px-4 py-3">Precio (Bs)</th>
                        <th className="px-4 py-3">Estado</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {detalle.animales.map((animal) => (
                        <tr
                          key={animal.id}
                          className="hover:bg-slate-50"
                        >
                          <td className="px-4 py-3 font-semibold text-slate-900">
                            {animal.codigo}
                          </td>
                          <td className="px-4 py-3">
                            {animal.nombreIdentificador}
                          </td>
                          <td className="px-4 py-3">
                            {animal.raza}
                          </td>
                          <td className="px-4 py-3">
                            {animal.sexo}
                          </td>
                          <td className="px-4 py-3">
                            {formatearPrecio(animal.precio)}
                          </td>
                          <td className="px-4 py-3">
                            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                              {animal.estado}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex justify-end border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={onCerrar}
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
