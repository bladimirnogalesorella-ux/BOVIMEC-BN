
import {
  Beef,
  Bell,
  Menu,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Lightbulb,
  TrendingUp,
  TrendingDown,
  Wallet,
} from "lucide-react";

export interface LoteDashboard {
  id: string;
  nombre: string;
  cantidad: number;
  disponibles: number;
  reservados: number;
  vendidos: number;
  imagenUrl?: string | null;
}

interface Props {
  ingresos: number | null;
  gastos: number | null;
  lotes: LoteDashboard[];
  periodo?: string;
  onNuevoLote?: () => void;
  onAbrirLote?: (id: string) => void;
  onAbrirMenu?: () => void;
  onVerNotificaciones?: () => void;
}

function dinero(valor: number | null): string {
  if (valor === null || !Number.isFinite(valor)) {
    return "—";
  }

  return `Bs ${valor.toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function DashboardGanadero({
  ingresos,
  gastos,
  lotes,
  periodo = "Período seleccionado",
  onNuevoLote,
  onAbrirLote,
  onAbrirMenu,
  onVerNotificaciones,
}: Props) {
  const balance =
    ingresos !== null && gastos !== null
      ? ingresos - gastos
      : null;

  const activos = lotes.filter(
    (lote) =>
      lote.disponibles > 0 || lote.reservados > 0
  ).length;

  const finalizados = lotes.length - activos;

  return (
    <main className="min-h-screen bg-slate-100 pb-28">
      {/* ENCABEZADO AMARILLO */}

      <header className="bg-[#FFFF68] px-5 pb-8 pt-6">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-yellow-200 p-3">
                <Beef size={27} className="text-slate-900" />
              </div>

              <div>
                <h1 className="text-2xl font-extrabold text-slate-900">
                  BoviMec
                </h1>

                <p className="text-xs text-slate-600">
                  Control ganadero
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onVerNotificaciones}
                disabled={!onVerNotificaciones}
                aria-label="Notificaciones"
                className="rounded-2xl bg-yellow-200 p-3 disabled:opacity-50"
              >
                <Bell size={22} />
              </button>

              <button
                type="button"
                onClick={onAbrirMenu}
                disabled={!onAbrirMenu}
                aria-label="Abrir menú"
                className="rounded-2xl bg-yellow-200 p-3 disabled:opacity-50"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>

          {/* BALANCE GENERAL */}

          <div className="mt-10">
            <p className="text-sm font-medium text-slate-600">
              Balance general · {periodo}
            </p>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-5xl font-black tracking-tight text-slate-950">
                {dinero(balance)}
              </h2>

              {balance !== null && (
                <div
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${
                    balance >= 0
                      ? "border-emerald-600 text-emerald-700"
                      : "border-red-600 text-red-700"
                  }`}
                >
                  {balance >= 0 ? (
                    <TrendingUp size={18} />
                  ) : (
                    <TrendingDown size={18} />
                  )}

                  {balance >= 0
                    ? "Saldo positivo"
                    : "Saldo negativo"}
                </div>
              )}
            </div>
          </div>

          {/* INGRESOS Y GASTOS */}

          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-yellow-200 bg-white/75 p-4 shadow-sm">
              <div className="mb-3 inline-flex rounded-full bg-red-100 p-2 text-red-600">
                <ArrowDownRight size={20} />
              </div>

              <p className="break-words text-lg font-extrabold text-slate-900">
                {dinero(gastos)}
              </p>

              <p className="text-sm text-slate-500">
                Gastos
              </p>
            </div>

            <div className="rounded-2xl border border-yellow-200 bg-white/75 p-4 shadow-sm">
              <div className="mb-3 inline-flex rounded-full bg-emerald-100 p-2 text-emerald-700">
                <ArrowUpRight size={20} />
              </div>

              <p className="break-words text-lg font-extrabold text-slate-900">
                {dinero(ingresos)}
              </p>

              <p className="text-sm text-slate-500">
                Ingresos
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* CONTENIDO */}

      <section className="mx-auto max-w-6xl space-y-8 px-5 pt-6">
        {/* CONSEJO */}

        <div className="flex items-start gap-4 rounded-3xl border border-yellow-300 bg-yellow-50 p-5">
          <div className="rounded-2xl bg-yellow-100 p-3 text-yellow-700">
            <Lightbulb size={23} />
          </div>

          <div>
            <h3 className="font-bold text-yellow-800">
              Control de tu ganado
            </h3>

            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Registra tus compras, ventas y gastos para
              conocer la rentabilidad de cada lote.
            </p>
          </div>
        </div>

        {/* ENCABEZADO DE LOTES */}

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Mis Lotes
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Seguimiento de tus animales
            </p>
          </div>

          <p className="text-sm text-slate-500">
            {activos} activos · {finalizados} finalizados
          </p>
        </div>

        {/* LISTADO DE LOTES */}

        {lotes.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <Beef
              size={42}
              className="mx-auto text-slate-400"
            />

            <h3 className="mt-4 text-lg font-bold">
              No hay lotes registrados
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Cuando registres tus lotes aparecerán aquí.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {lotes.map((lote) => {
              const finalizado =
                lote.disponibles === 0 &&
                lote.reservados === 0;

              const porcentaje =
                lote.cantidad > 0
                  ? Math.min(
                      100,
                      (lote.vendidos / lote.cantidad) * 100
                    )
                  : 0;

              return (
                <button
                  key={lote.id}
                  type="button"
                  onClick={() => onAbrirLote?.(lote.id)}
                  disabled={!onAbrirLote}
                  className="overflow-hidden rounded-3xl bg-white text-left shadow-md transition hover:shadow-lg disabled:cursor-default"
                >
                  {/* FOTO DEL LOTE */}

                  <div className="relative flex h-48 items-center justify-center overflow-hidden bg-yellow-50">
                    {lote.imagenUrl ? (
                      <img
                        src={lote.imagenUrl}
                        alt={`Ganado del lote ${lote.nombre}`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Beef
                        size={90}
                        strokeWidth={1.3}
                        className="text-slate-800"
                      />
                    )}

                    <span className="absolute bottom-3 left-3 rounded-full border border-slate-300 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700">
                      {finalizado
                        ? "Finalizado"
                        : "Activo"}
                    </span>
                  </div>

                  {/* INFORMACIÓN */}

                  <div className="space-y-3 p-5">
                    <h3 className="text-xl font-extrabold text-slate-900">
                      {lote.nombre}
                    </h3>

                    <div className="space-y-1 text-sm text-slate-500">
                      <p>
                        {lote.cantidad} animales registrados
                      </p>

                      <p>
                        {lote.disponibles} disponibles ·{" "}
                        {lote.reservados} reservados
                      </p>

                      <p className="font-semibold text-amber-600">
                        {lote.vendidos} vendidos
                      </p>
                    </div>

                    {/* PROGRESO DE VENTAS */}

                    <div className="pt-4">
                      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-amber-500"
                          style={{
                            width: `${porcentaje}%`,
                          }}
                        />
                      </div>

                      <div className="mt-2 flex justify-between text-xs text-slate-500">
                        <span>
                          {porcentaje.toFixed(0)}% vendido
                        </span>

                        <span>
                          {lote.vendidos}/{lote.cantidad}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* ACCESO A BALANCES */}

        <div className="rounded-3xl bg-slate-900 p-6 text-white">
          <div className="flex items-center gap-3">
            <Wallet size={25} />

            <div>
              <h3 className="font-bold">
                Control económico
              </h3>

              <p className="text-sm text-slate-300">
                Compras, gastos, ventas y balances mensuales
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BOTÓN NUEVO LOTE */}

      <div className="fixed bottom-6 right-5 z-20">
        <button
          type="button"
          onClick={onNuevoLote}
          disabled={!onNuevoLote}
          className="flex items-center gap-3 rounded-3xl bg-[#FFFF68] px-6 py-4 font-extrabold text-slate-950 shadow-xl transition hover:bg-yellow-300 disabled:opacity-50"
        >
          <Plus size={25} />
          Nuevo lote
        </button>
      </div>
    </main>
  );
}
