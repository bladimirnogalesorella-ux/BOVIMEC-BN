import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import {
  listarCostosTransporte,
  obtenerTotalCostosTransporte,
  crearCostoTransporte,
  editarCostoTransporte,
  eliminarCostoTransporte,
  type CostoTransporte,
  type Transporte,
} from "../../services/transportesService";

const tipos = [
  { valor: "COMBUSTIBLE", nombre: "Combustible" },
  { valor: "PEAJE", nombre: "Peaje" },
  { valor: "VIATICO", nombre: "Viáticos" },
  { valor: "OTRO", nombre: "Otros gastos" },
];

export default function CostosTransporte({ transportes }: { transportes: Transporte[] }) {
  const [transporteId, setTransporteId] = useState("");
  const [tipoCosto, setTipoCosto] = useState("COMBUSTIBLE");
  const [monto, setMonto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [costos, setCostos] = useState<CostoTransporte[]>([]);
  const [total, setTotal] = useState("0.00");
  const [cargando, setCargando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [eliminandoId, setEliminandoId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [recarga, setRecarga] = useState(0);

  useEffect(() => {
    let activo = true;
    async function cargar() {
      setCostos([]);
      setTotal("0.00");
      setError("");
      if (!transporteId) {
        setCargando(false);
        return;
      }
      setCargando(true);
      try {
        const [lista, suma] = await Promise.all([
          listarCostosTransporte(transporteId),
          obtenerTotalCostosTransporte(transporteId),
        ]);
        if (activo) {
          setCostos(lista);
          setTotal(suma);
        }
      } catch (err) {
        if (activo) setError(err instanceof Error ? err.message : "No se pudieron cargar los gastos.");
      } finally {
        if (activo) setCargando(false);
      }
    }
    void cargar();
    return () => { activo = false; };
  }, [transporteId, recarga]);

  function limpiarFormulario() {
    setEditandoId(null);
    setTipoCosto("COMBUSTIBLE");
    setMonto("");
    setDescripcion("");
  }

  function iniciarEdicion(costo: CostoTransporte) {
    setEditandoId(costo.id);
    setTipoCosto(costo.tipoCosto);
    setMonto(String(costo.monto));
    setDescripcion(costo.descripcion || "");
    setError("");
    setMensaje("");
  }

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!transporteId || !monto.trim()) {
      setError("Selecciona un transporte e ingresa el monto.");
      return;
    }
    const valor = Number(monto);
    if (!Number.isFinite(valor) || valor < 0 || !/^\d+(?:\.\d{1,2})?$/.test(monto.trim())) {
      setError("Ingresa un monto válido con máximo dos decimales.");
      return;
    }
    setGuardando(true);
    setError("");
    setMensaje("");
    try {
      const resultado = editandoId
        ? await editarCostoTransporte(editandoId, tipoCosto, monto, descripcion.trim())
        : await crearCostoTransporte(transporteId, tipoCosto, monto, descripcion.trim());
      if (!resultado.exito) {
        setError(resultado.mensaje);
        return;
      }
      setMensaje(resultado.mensaje);
      limpiarFormulario();
      setRecarga((actual) => actual + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo guardar el gasto.");
    } finally {
      setGuardando(false);
    }
  }

  async function eliminar(costo: CostoTransporte) {
    if (!window.confirm(`¿Eliminar el gasto #${costo.id} de Bs ${Number(costo.monto).toFixed(2)}? Esta acción no se puede deshacer.`)) return;
    setEliminandoId(costo.id);
    setError("");
    setMensaje("");
    try {
      const resultado = await eliminarCostoTransporte(costo.id);
      if (!resultado.exito) {
        setError(resultado.mensaje);
        return;
      }
      if (editandoId === costo.id) limpiarFormulario();
      setMensaje(resultado.mensaje);
      setRecarga((actual) => actual + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo eliminar el gasto.");
    } finally {
      setEliminandoId(null);
    }
  }

  const bloqueado = guardando || eliminandoId !== null;

  return (
    <section className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm" translate="no">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Costos de transporte</h2>
        <p className="mt-2 text-sm text-slate-500">Registra, edita y elimina gastos de cada viaje.</p>
      </div>

      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-red-700">{error}</p>}
      {mensaje && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-emerald-700">{mensaje}</p>}

      <form onSubmit={guardar} className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium">
          Transporte
          <select
            required value={transporteId} disabled={bloqueado}
            onChange={(e) => {
              setTransporteId(e.target.value);
              limpiarFormulario();
              setMensaje("");
            }}
            className="mt-2 w-full rounded-xl border p-3"
          >
            <option value="">Seleccionar transporte</option>
            {transportes.map((transporte) => (
              <option key={transporte.id} value={transporte.id}>
                #{transporte.id} - {transporte.ruta.origen} → {transporte.ruta.destino}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium">
          Tipo de gasto
          <select value={tipoCosto} disabled={bloqueado} onChange={(e) => setTipoCosto(e.target.value)} className="mt-2 w-full rounded-xl border p-3">
            {tipos.map((tipo) => <option key={tipo.valor} value={tipo.valor}>{tipo.nombre}</option>)}
          </select>
        </label>

        <label className="text-sm font-medium">
          Monto (Bs)
          <input required type="number" min="0" step="0.01" value={monto} disabled={bloqueado}
            onChange={(e) => setMonto(e.target.value)} className="mt-2 w-full rounded-xl border p-3" placeholder="0.00" />
        </label>

        <label className="text-sm font-medium">
          Descripción
          <input maxLength={255} value={descripcion} disabled={bloqueado}
            onChange={(e) => setDescripcion(e.target.value)} className="mt-2 w-full rounded-xl border p-3" placeholder="Detalle del gasto" />
        </label>

        <div className="flex flex-wrap gap-2 md:col-span-2">
          <button type="submit" disabled={bloqueado || cargando || !transporteId}
            className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white disabled:opacity-50">
            {guardando ? "Guardando..." : editandoId ? "Guardar cambios" : "Registrar gasto"}
          </button>
          {editandoId && (
            <button type="button" disabled={bloqueado} onClick={limpiarFormulario}
              className="rounded-xl border px-5 py-3 font-semibold text-slate-700 disabled:opacity-50">
              Cancelar edición
            </button>
          )}
        </div>
      </form>

      <div className="border-t pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold">Gastos registrados ({costos.length})</h3>
          <div className="text-right">
            <p className="text-sm text-slate-500">Total del transporte</p>
            <p className="text-2xl font-bold text-emerald-700">Bs {Number(total).toFixed(2)}</p>
          </div>
        </div>
        {!transporteId ? (
          <p className="mt-4 text-slate-500">Selecciona un transporte para consultar sus gastos.</p>
        ) : cargando ? (
          <p className="mt-4 text-slate-500">Cargando gastos...</p>
        ) : costos.length === 0 ? (
          <p className="mt-4 text-slate-500">Este transporte todavía no tiene gastos registrados.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50"><tr>
                <th className="p-3">Tipo</th><th className="p-3">Descripción</th>
                <th className="p-3 text-right">Monto (Bs)</th><th className="p-3">Acciones</th>
              </tr></thead>
              <tbody className="divide-y">
                {costos.map((costo) => (
                  <tr key={costo.id}>
                    <td className="p-3">{tipos.find((t) => t.valor === costo.tipoCosto)?.nombre || costo.tipoCosto}</td>
                    <td className="p-3">{costo.descripcion || "—"}</td>
                    <td className="p-3 text-right">{Number(costo.monto).toFixed(2)}</td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button type="button" disabled={bloqueado} onClick={() => iniciarEdicion(costo)}
                          className="rounded-lg border px-3 py-2 text-blue-700 disabled:opacity-50">Editar</button>
                        <button type="button" disabled={bloqueado} onClick={() => void eliminar(costo)}
                          className="rounded-lg border px-3 py-2 text-red-700 disabled:opacity-50">
                          {eliminandoId === costo.id ? "Eliminando..." : "Eliminar"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
