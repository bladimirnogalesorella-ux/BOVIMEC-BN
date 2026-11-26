
import { useMemo, useState, type FormEvent } from "react";

import {
  AlertCircle,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";

import type { LoteAdministrativo } from "../../services/lotesService";

import {
  reemplazarDistribucionesGasto,
  type AnimalGasto,
  type GastoOperativo,
  type DistribucionGastoEntrada,
} from "../../services/gastosService";

type TipoDestino = "GANADO" | "LOTE";

interface Fila {
  clave: string;
  tipo: TipoDestino;
  destinoId: string;
  monto: string;
}

interface Props {
  gasto: GastoOperativo;
  animales: AnimalGasto[];
  lotes: LoteAdministrativo[];
  onCerrar: () => void;
  onGuardado: (mensaje: string) => void;
}

// ==========================================
// IMPORTES EN CENTAVOS
// ==========================================

function aCentavos(valor: string): number | null {
  const texto = valor.trim();

  if (!/^(0|[1-9]\d{0,11})(?:\.(\d{1,2}))?$/.test(texto)) {
    return null;
  }

  const [parteEntera, parteDecimal = ""] =
    texto.split(".");

  const centavos =
    Number(parteEntera) * 100 +
    Number(parteDecimal.padEnd(2, "0"));

  return Number.isSafeInteger(centavos)
    ? centavos
    : null;
}

function dinero(centavos: number): string {
  return `Bs ${(centavos / 100).toLocaleString(
    "es-BO",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  )}`;
}

function nuevaFila(): Fila {
  return {
    clave: crypto.randomUUID(),
    tipo: "LOTE",
    destinoId: "",
    monto: "",
  };
}

// ==========================================
// COMPONENTE
// ==========================================

export default function EditarDistribucionesGasto({
  gasto,
  animales,
  lotes,
  onCerrar,
  onGuardado,
}: Props) {
  const [filas, setFilas] = useState<Fila[]>(() =>
    gasto.distribuciones.map((distribucion) => ({
      clave: crypto.randomUUID(),
      tipo:
        distribucion.ganadoId !== null
          ? "GANADO"
          : "LOTE",
      destinoId: String(
        distribucion.ganadoId ??
          distribucion.loteId ??
          ""
      ),
      monto: distribucion.montoAsignado,
    }))
  );

  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  const resumen = useMemo(() => {
    const total = aCentavos(gasto.monto);
    let asignado = 0;
    let importesValidos = true;

    for (const fila of filas) {
      const valor = aCentavos(fila.monto);

      if (valor === null || valor <= 0) {
        importesValidos = false;
        continue;
      }

      asignado += valor;
    }

    return {
      total,
      asignado,
      pendiente:
        total === null ? null : total - asignado,
      importesValidos:
        importesValidos &&
        Number.isSafeInteger(asignado),
    };
  }, [gasto.monto, filas]);

  // ========================================
  // MODIFICAR FILAS
  // ========================================

  function cambiarFila(
    clave: string,
    cambios: Partial<Fila>
  ) {
    setFilas((anteriores) =>
      anteriores.map((fila) =>
        fila.clave === clave
          ? { ...fila, ...cambios }
          : fila
      )
    );
  }

  function eliminarFila(clave: string) {
    setFilas((anteriores) =>
      anteriores.filter(
        (fila) => fila.clave !== clave
      )
    );
  }

  // ========================================
  // GUARDAR DISTRIBUCIONES
  // ========================================

  async function guardar(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando) return;

    setError("");

    if (resumen.total === null) {
      setError("El monto del gasto es inválido.");
      return;
    }

    if (!resumen.importesValidos) {
      setError(
        "Cada importe asignado debe ser mayor a cero " +
        "y tener como máximo dos decimales."
      );
      return;
    }

    if (resumen.asignado > resumen.total) {
      setError(
        "La suma de las distribuciones supera " +
        "el monto original del gasto."
      );
      return;
    }

    const destinosUtilizados = new Set<string>();

    const entradas: DistribucionGastoEntrada[] = [];

    for (const fila of filas) {
      if (!fila.destinoId) {
        setError(
          "Selecciona un animal o lote en cada fila."
        );
        return;
      }

      const claveDestino =
        `${fila.tipo}:${fila.destinoId}`;

      if (destinosUtilizados.has(claveDestino)) {
        setError(
          "No puedes repetir el mismo animal o lote " +
          "dentro de este gasto."
        );
        return;
      }

      destinosUtilizados.add(claveDestino);

      entradas.push({
        ganadoId:
          fila.tipo === "GANADO"
            ? fila.destinoId
            : null,
        loteId:
          fila.tipo === "LOTE"
            ? fila.destinoId
            : null,
        montoAsignado: fila.monto.trim(),
      });
    }

    setGuardando(true);

    try {
      const resultado =
        await reemplazarDistribucionesGasto(
          gasto.id,
          entradas
        );

      if (!resultado.exito) {
        throw new Error(resultado.mensaje);
      }

      onGuardado(resultado.mensaje);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudieron actualizar las distribuciones."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ========================================
  // INTERFAZ
  // ========================================

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 p-3 sm:p-6"
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-editar-gasto"
        className="mx-auto my-5 w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        {/* ENCABEZADO */}

        <div className="flex items-start justify-between gap-4 bg-[#DDE7FF] p-5 sm:p-7">
          <div>
            <p className="text-sm font-semibold text-slate-700">
              BoviMec · Control económico
            </p>

            <h2
              id="titulo-editar-gasto"
              className="mt-2 text-2xl font-black text-slate-950"
            >
              Distribuir gasto #{gasto.id}
            </h2>

            <p className="mt-2 text-sm text-slate-700">
              {gasto.concepto}
            </p>
          </div>

          <button
            type="button"
            aria-label="Cerrar ventana"
            onClick={onCerrar}
            disabled={guardando}
            className="rounded-xl bg-white/80 p-3 disabled:opacity-50"
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={guardar} className="space-y-6 p-5 sm:p-7">

          {/* IMPORTE ORIGINAL */}

          <div className="rounded-2xl bg-slate-100 p-5">
            <p className="text-sm text-slate-500">
              Gasto registrado
            </p>

            <p className="mt-2 text-3xl font-black text-slate-950">
              {resumen.total === null
                ? "Bs —"
                : dinero(resumen.total)}
            </p>

            <p className="mt-2 text-xs text-slate-500">
              Este importe no se modifica al redistribuirlo.
            </p>
          </div>

          {/* AGREGAR DESTINOS */}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-black">
                Asignaciones
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Puedes distribuir el costo entre
                diferentes animales o lotes.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                setFilas((anteriores) => [
                  ...anteriores,
                  nuevaFila(),
                ])
              }
              disabled={guardando}
              className="inline-flex items-center gap-2 rounded-xl bg-yellow-100 px-4 py-3 text-sm font-bold text-slate-900 disabled:opacity-50"
            >
              <Plus size={18} />
              Añadir destino
            </button>
          </div>

          {filas.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 p-5 text-sm text-slate-500">
              Actualmente no hay asignaciones.
              Puedes agregar destinos o guardar
              el gasto sin distribuir.
            </div>
          )}

          <div className="space-y-3">
            {filas.map((fila, indice) => {
              const opciones =
                fila.tipo === "LOTE"
                  ? lotes.map((lote) => ({
                      id: String(lote.id),
                      nombre:
                        `${lote.codigo} - ${lote.nombre}`,
                    }))
                  : animales.map((animal) => ({
                      id: String(animal.id),
                      nombre:
                        `${animal.codigo} - ${
                          animal.nombreIdentificador ||
                          "Sin nombre"
                        }`,
                    }));

              const destinoNoListado =
                fila.destinoId !== "" &&
                !opciones.some(
                  (item) => item.id === fila.destinoId
                );

              return (
                <div
                  key={fila.clave}
                  className="grid gap-3 rounded-2xl bg-slate-50 p-4 md:grid-cols-[120px_minmax(0,1fr)_135px_42px]"
                >
                  {/* TIPO */}

                  <select
                    aria-label={`Tipo de destino ${indice + 1}`}
                    value={fila.tipo}
                    disabled={guardando}
                    onChange={(evento) =>
                      cambiarFila(fila.clave, {
                        tipo: evento.target
                          .value as TipoDestino,
                        destinoId: "",
                      })
                    }
                    className="min-w-0 rounded-xl border border-slate-200 bg-white p-3"
                  >
                    <option value="LOTE">Lote</option>
                    <option value="GANADO">Animal</option>
                  </select>

                  {/* DESTINO */}

                  <select
                    aria-label={`Destino ${indice + 1}`}
                    value={fila.destinoId}
                    disabled={guardando}
                    onChange={(evento) =>
                      cambiarFila(fila.clave, {
                        destinoId: evento.target.value,
                      })
                    }
                    className="min-w-0 rounded-xl border border-slate-200 bg-white p-3"
                  >
                    <option value="">
                      Seleccionar destino
                    </option>

                    {destinoNoListado && (
                      <option value={fila.destinoId}>
                        Registro #{fila.destinoId}
                      </option>
                    )}

                    {opciones.map((opcion) => (
                      <option
                        key={opcion.id}
                        value={opcion.id}
                      >
                        {opcion.nombre}
                      </option>
                    ))}
                  </select>

                  {/* MONTO */}

                  <input
                    aria-label={`Importe ${indice + 1}`}
                    type="text"
                    inputMode="decimal"
                    placeholder="Monto Bs"
                    value={fila.monto}
                    disabled={guardando}
                    onChange={(evento) =>
                      cambiarFila(fila.clave, {
                        monto: evento.target.value,
                      })
                    }
                    className="min-w-0 rounded-xl border border-slate-200 bg-white p-3"
                  />

                  <button
                    type="button"
                    aria-label={`Eliminar asignación ${indice + 1}`}
                    disabled={guardando}
                    onClick={() => eliminarFila(fila.clave)}
                    className="flex min-h-11 items-center justify-center rounded-xl bg-red-50 text-red-600 disabled:opacity-50"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* RESUMEN */}

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-100 p-5">
              <p className="text-sm text-slate-600">
                Total asignado
              </p>

              <p className="mt-2 text-2xl font-black">
                {resumen.importesValidos
                  ? dinero(resumen.asignado)
                  : "Bs —"}
              </p>
            </div>

            <div className="rounded-2xl bg-yellow-100 p-5">
              <p className="text-sm text-slate-700">
                Sin asignar
              </p>

              <p className="mt-2 text-2xl font-black">
                {resumen.pendiente === null ||
                !resumen.importesValidos
                  ? "Bs —"
                  : dinero(resumen.pendiente)}
              </p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle
                size={19}
                className="shrink-0"
              />
              {error}
            </div>
          )}

          {/* ACCIONES */}

          <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onCerrar}
              disabled={guardando}
              className="rounded-xl border border-slate-200 px-5 py-3 font-semibold disabled:opacity-50"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={
                guardando ||
                !resumen.importesValidos ||
                resumen.total === null ||
                resumen.asignado > resumen.total
              }
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-bold text-white disabled:opacity-50"
            >
              <Save size={18} />
              {guardando
                ? "Guardando..."
                : "Guardar distribuciones"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
