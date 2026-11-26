
import { useState, type FormEvent } from "react";
import {
  X,
  Save,
  Loader2,
  Pencil,
  AlertCircle,
} from "lucide-react";

import {
  actualizarLote,
  type LoteAdministrativo,
  type EditarLoteDatos,
} from "../../services/lotesService";
import { CamposSexoInicialLote, leerSexoInicial } from "./SexoInicialLote";

interface FormularioEditarLoteProps {
  lote: LoteAdministrativo;
  onCerrar: () => void;
  onGuardado: () => void;
}

export default function FormularioEditarLote({
  lote,
  onCerrar,
  onGuardado,
}: FormularioEditarLoteProps) {
  const [datos, setDatos] = useState<EditarLoteDatos>({
    loteId: Number(lote.id),
    nombre: lote.nombre,
    descripcion: lote.descripcion,
    estado:
      lote.estado === "INACTIVO" ? "INACTIVO" : "ACTIVO",
  });

  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [sexo, setSexo] = useState({
    machos: lote.machosIniciales ? String(lote.machosIniciales) : "",
    hembras: lote.hembrasIniciales ? String(lote.hembrasIniciales) : "",
  });

  function actualizarCampo(
    campo: "nombre" | "descripcion" | "estado",
    valor: string
  ) {
    setDatos((actual) => ({
      ...actual,
      [campo]: valor,
    }));

    setError("");
  }

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (guardando) return;

    if (!datos.nombre.trim()) {
      setError("El nombre del lote es obligatorio.");
      return;
    }

    const composicion = leerSexoInicial(sexo, lote.cantidadInicial);
    if (!composicion) {
      setError("Ingresá cantidades enteras de machos y hembras que no superen el total del lote.");
      return;
    }

    setGuardando(true);
    setError("");

    try {
      const resultado = await actualizarLote({
        ...datos,
        ...composicion,
        nombre: datos.nombre.trim(),
        descripcion: datos.descripcion.trim(),
      });

      if (!resultado.exito) {
        setError(resultado.mensaje);
        return;
      }

      onGuardado();
    } catch (errorDesconocido) {
      setError(
        errorDesconocido instanceof Error
          ? errorDesconocido.message
          : "No se pudo actualizar el lote."
      );
    } finally {
      setGuardando(false);
    }
  }

  const tieneAnimales = lote.totalAnimales > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      onMouseDown={(evento) => {
        if (
          evento.target === evento.currentTarget &&
          !guardando
        ) {
          onCerrar();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-editar-lote"
        className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <Pencil size={23} />
            </div>

            <div>
              <h2
                id="titulo-editar-lote"
                className="text-xl font-bold text-slate-900"
              >
                Editar lote
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Modifica los datos del lote {lote.codigo}.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCerrar}
            disabled={guardando}
            aria-label="Cerrar formulario"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
          >
            <X size={21} />
          </button>
        </div>

        <form
          onSubmit={guardar}
          className="max-h-[75vh] space-y-5 overflow-y-auto p-6"
        >
          <div>
            <label
              htmlFor="editar-lote-codigo"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Código del lote
            </label>

            <input
              id="editar-lote-codigo"
              type="text"
              value={lote.codigo}
              disabled
              className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-500"
            />

            <p className="mt-1 text-xs text-slate-400">
              El código identificador no puede modificarse.
            </p>
          </div>

          <div>
            <label
              htmlFor="editar-lote-nombre"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Nombre del lote *
            </label>

            <input
              id="editar-lote-nombre"
              type="text"
              required
              value={datos.nombre}
              onChange={(evento) =>
                actualizarCampo("nombre", evento.target.value)
              }
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="editar-lote-descripcion"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Descripción
            </label>

            <textarea
              id="editar-lote-descripcion"
              rows={3}
              value={datos.descripcion}
              onChange={(evento) =>
                actualizarCampo("descripcion", evento.target.value)
              }
              className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="editar-lote-estado"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Estado del lote
            </label>

            <select
              id="editar-lote-estado"
              value={datos.estado}
              onChange={(evento) =>
                actualizarCampo("estado", evento.target.value)
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option value="ACTIVO">Activo</option>
              <option value="INACTIVO" disabled={tieneAnimales}>
                Inactivo
              </option>
            </select>
          </div>

          <CamposSexoInicialLote
            campos={sexo}
            onChange={setSexo}
            cantidadInicial={lote.cantidadInicial}
            disabled={guardando}
          />

          {tieneAnimales && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              Este lote tiene {lote.totalAnimales} animal(es)
              asignado(s). Para desactivarlo, primero debes
              trasladar o retirar los animales.
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={19} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onCerrar}
              disabled={guardando}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={guardando}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
            >
              {guardando ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}

              {guardando ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
