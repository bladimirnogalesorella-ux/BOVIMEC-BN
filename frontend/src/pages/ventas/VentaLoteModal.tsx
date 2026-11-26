
import { useMemo, useState, type FormEvent } from "react";
import { X, ShoppingCart, Loader2 } from "lucide-react";

import {
  registrarVentaLotePendiente,
} from "../../services/ventasService";

// ==========================================
// BOVIMEC - TIPOS PARA EL FORMULARIO
// ==========================================

export interface LoteVentaOpcion {
  id: string;
  codigo: string;
  nombre: string;
  estado: string;
}

export interface AnimalLoteVentaOpcion {
  id: string;
  codigo: string;
  nombreIdentificador: string;
  precio: string;
  estado: string;
  loteId: string | null;
}

export interface CompradorLoteVentaOpcion {
  id: string;
  nombres: string;
  apellidos: string;
  estado: string;
}

interface Props {
  lotes: LoteVentaOpcion[];
  animales: AnimalLoteVentaOpcion[];
  compradores: CompradorLoteVentaOpcion[];
  onClose: () => void;
  onSuccess: (mensaje: string) => void;
}

type ModalidadAnimales = "COMPLETO" | "SELECCIONADOS";
type ModalidadPrecio = "NORMAL" | "NEGOCIADO";

function moneda(valor: number): string {
  return valor.toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function VentaLoteModal({
  lotes,
  animales,
  compradores,
  onClose,
  onSuccess,
}: Props) {
  const [loteId, setLoteId] = useState("");
  const [compradorId, setCompradorId] = useState("");

  const [modalidadAnimales, setModalidadAnimales] =
    useState<ModalidadAnimales>("COMPLETO");

  const [modalidadPrecio, setModalidadPrecio] =
    useState<ModalidadPrecio>("NORMAL");

  const [seleccionados, setSeleccionados] =
    useState<string[]>([]);

  const [precioNegociado, setPrecioNegociado] =
    useState("");

  const [observacion, setObservacion] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  // ======================================
  // ANIMALES QUE PERTENECEN AL LOTE
  // ======================================

  const animalesDelLote = useMemo(() => {
    return animales.filter(
      (animal) => animal.loteId === loteId
    );
  }, [animales, loteId]);

  const animalesParaVenta = useMemo(() => {
    if (modalidadAnimales === "COMPLETO") {
      return animalesDelLote;
    }

    return animalesDelLote.filter(
      (animal) => seleccionados.includes(animal.id)
    );
  }, [
    animalesDelLote,
    modalidadAnimales,
    seleccionados,
  ]);

  const totalNormal = useMemo(() => {
    return animalesParaVenta.reduce(
      (suma, animal) => suma + Number(animal.precio),
      0
    );
  }, [animalesParaVenta]);

  const totalMostrar =
    modalidadPrecio === "NEGOCIADO"
      ? Number(precioNegociado) || 0
      : totalNormal;

  const hayNoDisponibles = animalesParaVenta.some(
    (animal) => animal.estado !== "DISPONIBLE"
  );

  function cambiarLote(id: string) {
    setLoteId(id);
    setSeleccionados([]);
    setError("");
  }

  function cambiarSeleccion(animalId: string) {
    setSeleccionados((actual) =>
      actual.includes(animalId)
        ? actual.filter((id) => id !== animalId)
        : [...actual, animalId]
    );
  }

  // ======================================
  // REGISTRAR VENTA
  // ======================================

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (guardando) return;

    setError("");

    const idLote = Number(loteId);
    const idComprador = Number(compradorId);

    if (!Number.isSafeInteger(idLote) || idLote <= 0) {
      setError("Selecciona un lote válido.");
      return;
    }

    if (
      !Number.isSafeInteger(idComprador) ||
      idComprador <= 0
    ) {
      setError("Selecciona un comprador válido.");
      return;
    }

    if (animalesParaVenta.length === 0) {
      setError("Selecciona al menos un animal.");
      return;
    }

    if (hayNoDisponibles) {
      setError(
        "El lote incluye animales reservados o no disponibles. " +
        "Selecciona únicamente animales disponibles."
      );
      return;
    }

    let precioTotalNegociado: string | null = null;

    if (modalidadPrecio === "NEGOCIADO") {
      const precio = precioNegociado.trim();

      if (
        !/^\d+(\.\d{1,2})?$/.test(precio) ||
        !Number.isFinite(Number(precio)) ||
        Number(precio) > 999999999999.99
      ) {
        setError(
          "El precio negociado debe ser válido, " +
          "no negativo y tener máximo dos decimales."
        );
        return;
      }

      precioTotalNegociado = precio;
    }

    setGuardando(true);

    try {
      const resultado = await registrarVentaLotePendiente({
        loteId: idLote,
        compradorId: idComprador,

        ganadoIds:
          modalidadAnimales === "COMPLETO"
            ? null
            : animalesParaVenta.map(
                (animal) => Number(animal.id)
              ),

        precioTotalNegociado,
        observacion: observacion.trim(),
      });

      if (!resultado.exito) {
        setError(resultado.mensaje);
        return;
      }

      onSuccess(resultado.mensaje);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo registrar la venta por lote."
      );
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Vender por lote
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Venta completa, parcial o con precio negociado.
            </p>
          </div>

          <button
            type="button"
            disabled={guardando}
            onClick={onClose}
            aria-label="Cerrar"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={guardar} className="space-y-5">

          {/* COMPRADOR */}

          <label className="block text-sm font-medium">
            Comprador
            <select
              required
              value={compradorId}
              disabled={guardando}
              onChange={(e) =>
                setCompradorId(e.target.value)
              }
              className="mt-2 w-full rounded-xl border border-slate-200 p-3"
            >
              <option value="">Seleccionar comprador</option>

              {compradores
                .filter((c) => c.estado === "ACTIVO")
                .map((comprador) => (
                  <option
                    key={comprador.id}
                    value={comprador.id}
                  >
                    {comprador.nombres} {comprador.apellidos}
                  </option>
                ))}
            </select>
          </label>

          {/* LOTE */}

          <label className="block text-sm font-medium">
            Lote
            <select
              required
              value={loteId}
              disabled={guardando}
              onChange={(e) =>
                cambiarLote(e.target.value)
              }
              className="mt-2 w-full rounded-xl border border-slate-200 p-3"
            >
              <option value="">Seleccionar lote</option>

              {lotes
                .filter((lote) => lote.estado === "ACTIVO")
                .map((lote) => (
                  <option key={lote.id} value={lote.id}>
                    {lote.codigo} — {lote.nombre}
                  </option>
                ))}
            </select>
          </label>

          {/* MODALIDAD */}

          <div>
            <p className="mb-3 text-sm font-semibold">
              ¿Qué deseas vender?
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="rounded-xl border border-slate-200 p-4 text-sm">
                <input
                  type="radio"
                  name="modalidadAnimales"
                  checked={modalidadAnimales === "COMPLETO"}
                  disabled={guardando}
                  onChange={() =>
                    setModalidadAnimales("COMPLETO")
                  }
                  className="mr-2"
                />
                Lote completo
              </label>

              <label className="rounded-xl border border-slate-200 p-4 text-sm">
                <input
                  type="radio"
                  name="modalidadAnimales"
                  checked={modalidadAnimales === "SELECCIONADOS"}
                  disabled={guardando}
                  onChange={() =>
                    setModalidadAnimales("SELECCIONADOS")
                  }
                  className="mr-2"
                />
                Animales seleccionados
              </label>
            </div>
          </div>

          {/* ANIMALES */}

          {loteId && (
            <div>
              <h3 className="mb-3 text-sm font-semibold">
                Animales del lote
              </h3>

              <div className="max-h-64 space-y-2 overflow-y-auto rounded-xl border border-slate-200 p-3">
                {animalesDelLote.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    Este lote no tiene animales registrados.
                  </p>
                ) : (
                  animalesDelLote.map((animal) => (
                    <label
                      key={animal.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 p-3 text-sm"
                    >
                      <span className="flex items-center gap-2">
                        {modalidadAnimales === "SELECCIONADOS" && (
                          <input
                            type="checkbox"
                            disabled={
                              guardando ||
                              animal.estado !== "DISPONIBLE"
                            }
                            checked={seleccionados.includes(
                              animal.id
                            )}
                            onChange={() =>
                              cambiarSeleccion(animal.id)
                            }
                          />
                        )}

                        <span>
                          <strong>{animal.codigo}</strong>
                          {" — "}
                          {animal.nombreIdentificador}
                        </span>
                      </span>

                      <span>
                        Bs {moneda(Number(animal.precio))}
                        <span className="ml-2 text-xs text-slate-500">
                          {animal.estado}
                        </span>
                      </span>
                    </label>
                  ))
                )}
              </div>
            </div>
          )}

          {/* PRECIOS */}

          <div>
            <p className="mb-3 text-sm font-semibold">
              Modalidad del precio
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="rounded-xl border border-slate-200 p-4 text-sm">
                <input
                  type="radio"
                  name="modalidadPrecio"
                  checked={modalidadPrecio === "NORMAL"}
                  disabled={guardando}
                  onChange={() =>
                    setModalidadPrecio("NORMAL")
                  }
                  className="mr-2"
                />
                Sumar precios individuales
              </label>

              <label className="rounded-xl border border-slate-200 p-4 text-sm">
                <input
                  type="radio"
                  name="modalidadPrecio"
                  checked={modalidadPrecio === "NEGOCIADO"}
                  disabled={guardando}
                  onChange={() =>
                    setModalidadPrecio("NEGOCIADO")
                  }
                  className="mr-2"
                />
                Precio total negociado
              </label>
            </div>

            {modalidadPrecio === "NEGOCIADO" && (
              <label className="mt-4 block text-sm font-medium">
                Precio total acordado (Bs)
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={precioNegociado}
                  disabled={guardando}
                  onChange={(e) =>
                    setPrecioNegociado(e.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-slate-200 p-3"
                  placeholder="18000.00"
                />
              </label>
            )}
          </div>

          {/* TOTAL */}

          <div className="rounded-xl bg-emerald-50 p-4">
            <p className="text-sm text-emerald-700">
              Animales seleccionados: {animalesParaVenta.length}
            </p>
            <p className="mt-2 text-2xl font-bold text-emerald-800">
              Total: Bs {moneda(totalMostrar)}
            </p>
            <p className="mt-1 text-xs text-emerald-700">
              El precio final será calculado y validado
              nuevamente en Django.
            </p>
          </div>

          {/* OBSERVACIONES */}

          <label className="block text-sm font-medium">
            Observaciones
            <textarea
              rows={3}
              value={observacion}
              disabled={guardando}
              onChange={(e) =>
                setObservacion(e.target.value)
              }
              className="mt-2 w-full rounded-xl border border-slate-200 p-3"
            />
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800">
            La venta se registrará como PENDIENTE.
            El ganado no cambiará a VENDIDO hasta
            que se confirme la operación.
          </p>

          {/* ACCIONES */}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              disabled={guardando}
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm"
            >
              Volver
            </button>

            <button
              type="submit"
              disabled={
                guardando ||
                animalesParaVenta.length === 0 ||
                hayNoDisponibles
              }
              className="flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
            >
              {guardando ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <ShoppingCart size={17} />
              )}

              Registrar venta pendiente
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
