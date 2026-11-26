
import { useState } from "react";

import {
  Beef,
  Wallet,
  Truck,
  ClipboardList,
} from "lucide-react";

import type {
  Transporte,
} from "../../services/transportesService";

import AsignacionGanado from "./AsignacionGanado";
import CostosTransporte from "./CostosTransporte";
import EstadoTransporte from "./EstadoTransporte";
import DetalleTransporte from "./DetalleTransporte";

// ==========================================
// TIPOS DE PESTAÑAS
// ==========================================

type Pestana =
  | "ganado"
  | "costos"
  | "estados"
  | "detalle";

interface Props {
  transportes: Transporte[];
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function OperacionesTransporte({
  transportes,
}: Props) {
  const [activa, setActiva] = useState<Pestana>("ganado");

  const pestanas = [
    {
      id: "ganado" as const,
      nombre: "Asignación de ganado",
      icono: Beef,
    },
    {
      id: "costos" as const,
      nombre: "Costos de transporte",
      icono: Wallet,
    },
    {
      id: "estados" as const,
      nombre: "Estados de viajes",
      icono: Truck,
    },
    {
      id: "detalle" as const,
      nombre: "Detalle del viaje",
      icono: ClipboardList,
    },
  ];

  return (
    <section className="space-y-5">

      {/* ENCABEZADO */}

      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Operaciones de transporte
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Administra los animales, gastos, estados
          y detalles de cada transporte.
        </p>
      </div>

      {/* MENÚ DE PESTAÑAS */}

      <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">

        <div
          role="tablist"
          aria-label="Operaciones de transporte"
          className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4"
        >
          {pestanas.map((pestana) => {
            const Icono = pestana.icono;
            const seleccionada = activa === pestana.id;

            return (
              <button
                key={pestana.id}
                type="button"
                role="tab"
                aria-selected={seleccionada}
                onClick={() => setActiva(pestana.id)}
                className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  seleccionada
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icono size={18} />

                {pestana.nombre}
              </button>
            );
          })}
        </div>
      </div>

      {/* CONTENIDO DE CADA PESTAÑA */}

      <div role="tabpanel">

        {activa === "ganado" && (
          <AsignacionGanado
            transportes={transportes}
          />
        )}

        {activa === "costos" && (
          <CostosTransporte
            transportes={transportes}
          />
        )}

        {activa === "estados" && (
          <EstadoTransporte />
        )}

        {activa === "detalle" && (
          <DetalleTransporte
            transportes={transportes}
          />
        )}

      </div>
    </section>
  );
}
