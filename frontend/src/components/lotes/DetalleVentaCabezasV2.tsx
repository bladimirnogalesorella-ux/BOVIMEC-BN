
import { useEffect, useState } from "react";

import {
  AlertCircle,
  LoaderCircle,
  Printer,
  RefreshCw,
  X,
} from "lucide-react";

const API = "";

type Cobro = {
  id: string;
  fecha: string;
  monto: string;
  medio: string;
  observacion: string;
};

type Entrega = {
  id: string;
  fecha: string;
  cantidad: number;
  lugar: string;
  observacion: string;
};

type Historial = {
  ventaId: string;
  numeroVenta: string;
  fecha: string;
  estado: string;
  comprador: string;

  cantidadVendida: number;
  totalVenta: string;
  observacion: string;

  cobrado: string;
  pendienteCobro: string;

  cantidadEntregada: number;
  cantidadPendienteEntrega: number;

  cobros: Cobro[];
  entregas: Entrega[];
};

type Props = {
  ventaId: string;
  onClose: () => void;
};

const CONSULTA = `
  query HistorialVentaCabezas($ventaId: ID!) {
    historialVentaCabezasV2(ventaId: $ventaId) {
      ventaId
      numeroVenta
      fecha
      estado
      comprador

      cantidadVendida
      totalVenta
      observacion

      cobrado
      pendienteCobro

      cantidadEntregada
      cantidadPendienteEntrega

      cobros {
        id
        fecha
        monto
        medio
        observacion
      }

      entregas {
        id
        fecha
        cantidad
        lugar
        observacion
      }
    }
  }
`;

function dinero(valor: string): string {
  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return "—";
  }

  return `Bs ${numero.toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function fechaLegible(valor: string): string {
  const fecha = valor.slice(0, 10);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return valor;
  }

  const [anio, mes, dia] = fecha.split("-");

  return `${dia}/${mes}/${anio}`;
}

function csrfCookie(): string {
  const entrada = document.cookie
    .split(";")
    .map((s) => s.trim())
    .find((s) => s.startsWith("csrftoken="));

  return entrada
    ? decodeURIComponent(
        entrada.slice("csrftoken=".length)
      )
    : "";
}

async function obtenerHistorial(
  ventaId: string,
  signal: AbortSignal
): Promise<Historial> {
  const inicio = await fetch(
    `${API}/api/auth/csrf/`,
    {
      credentials: "include",
      signal,
    }
  );

  if (!inicio.ok) {
    throw new Error(
      "No se pudo preparar la sesión."
    );
  }

  const csrf = (await inicio.json()) as {
    csrfToken?: string;
    csrf_token?: string;
  };

  const token =
    csrfCookie() ||
    csrf.csrfToken ||
    csrf.csrf_token ||
    "";

  if (!token) {
    throw new Error(
      "Falta el token CSRF."
    );
  }

  const respuesta = await fetch(
    `${API}/graphql/`,
    {
      method: "POST",
      credentials: "include",
      signal,

      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": token,
      },

      body: JSON.stringify({
        query: CONSULTA,
        variables: { ventaId },
      }),
    }
  );

  const tipo =
    respuesta.headers.get("content-type") || "";

  if (!tipo.includes("application/json")) {
    throw new Error(
      `GraphQL no devolvió JSON (HTTP ${respuesta.status}).`
    );
  }

  const json = (await respuesta.json()) as {
    data?: {
      historialVentaCabezasV2: Historial;
    };

    errors?: Array<{
      message: string;
    }>;
  };

  if (json.errors?.length) {
    throw new Error(
      json.errors
        .map((e) => e.message)
        .join("; ")
    );
  }

  if (
    !respuesta.ok ||
    !json.data?.historialVentaCabezasV2
  ) {
    throw new Error(
      "No fue posible cargar el detalle de esta venta."
    );
  }

  return json.data.historialVentaCabezasV2;
}

// =========================================
// DETALLE DE VENTA Y COMPROBANTE
// =========================================

export default function DetalleVentaCabezasV2({
  ventaId,
  onClose,
}: Props) {
  const [detalle, setDetalle] =
    useState<Historial | null>(null);

  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);
  const [actualizacion, setActualizacion] =
    useState(0);

  useEffect(() => {
    const controlador = new AbortController();

    setCargando(true);
    setError("");
    setDetalle(null);

    void obtenerHistorial(
      ventaId,
      controlador.signal
    )
      .then((valor) => {
        if (!controlador.signal.aborted) {
          setDetalle(valor);
        }
      })
      .catch((fallo: unknown) => {
        if (!controlador.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "Error al cargar el detalle."
          );
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controlador.abort();
  }, [ventaId, actualizacion]);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60 sm:items-center sm:p-5">

      {/* ESTILO SOLO PARA IMPRESIÓN */}

      <style>
        {`
          @media print {
            @page {
              margin: 14mm;
            }

            body * {
              visibility: hidden !important;
            }

            #bovimec-comprobante,
            #bovimec-comprobante * {
              visibility: visible !important;
            }

            #bovimec-comprobante {
              position: absolute !important;
              left: 0 !important;
              top: 0 !important;
              width: 100% !important;
              max-height: none !important;
              overflow: visible !important;
              border: 0 !important;
              box-shadow: none !important;
            }

            #bovimec-comprobante .no-imprimir {
              display: none !important;
            }
          }
        `}
      </style>

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="bovimec-detalle-titulo"
        className="max-h-[96dvh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-3xl"
      >
        {/* ENCABEZADO */}

        <header className="no-imprimir mb-4 flex items-center justify-between gap-3">
          <h3
            id="bovimec-detalle-titulo"
            className="text-xl font-extrabold text-slate-900"
          >
            Detalle de venta
          </h3>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-xl border p-2"
          >
            <X size={20} />
          </button>
        </header>

        {cargando && (
          <p className="flex items-center gap-2 p-5 text-sm text-slate-500">
            <LoaderCircle
              size={18}
              className="animate-spin"
            />
            Cargando historial...
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={18} />
            {error}
          </p>
        )}

        {/* COMPROBANTE */}

        {detalle && (
          <article
            id="bovimec-comprobante"
            className="space-y-5 rounded-2xl border border-slate-200 p-5 text-slate-900"
          >

            <div className="border-b pb-4 text-center">
              <h4 className="text-2xl font-black">
                BoviMec-V2
              </h4>

              <p className="text-xs uppercase tracking-wide text-slate-500">
                Comprobante informativo de venta
              </p>

              <p className="mt-2 text-sm font-bold">
                {detalle.numeroVenta}
              </p>

              <p className="text-xs text-slate-500">
                {fechaLegible(detalle.fecha)}
                {" · "}
                {detalle.estado}
              </p>
            </div>

            {/* INFORMACIÓN GENERAL */}

            <div className="space-y-1 text-sm">
              <p>
                <span className="text-slate-500">
                  Comprador:
                </span>{" "}
                <strong>
                  {detalle.comprador}
                </strong>
              </p>

              <p>
                <span className="text-slate-500">
                  Cantidad:
                </span>{" "}
                <strong>
                  {detalle.cantidadVendida} bovinos
                </strong>
              </p>

              <p>
                <span className="text-slate-500">
                  Total vendido:
                </span>{" "}
                <strong>
                  {dinero(detalle.totalVenta)}
                </strong>
              </p>

              {detalle.observacion && (
                <p className="whitespace-pre-wrap break-words">
                  <span className="text-slate-500">
                    Observaciones:
                  </span>{" "}
                  {detalle.observacion}
                </p>
              )}
            </div>

            {/* BALANCE */}

            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="rounded-xl bg-emerald-50 p-3">
                <p className="text-xs text-slate-500">
                  Cobrado
                </p>

                <strong>
                  {dinero(detalle.cobrado)}
                </strong>
              </div>

              <div className="rounded-xl bg-amber-50 p-3">
                <p className="text-xs text-slate-500">
                  Por cobrar
                </p>

                <strong>
                  {dinero(detalle.pendienteCobro)}
                </strong>
              </div>

              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">
                  Entregados
                </p>

                <strong>
                  {detalle.cantidadEntregada}
                </strong>
              </div>

              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-500">
                  Por entregar
                </p>

                <strong>
                  {detalle.cantidadPendienteEntrega}
                </strong>
              </div>
            </div>

            {/* HISTORIAL DE PAGOS */}

            <section>
              <h5 className="mb-2 font-extrabold">
                Historial de cobros
              </h5>

              {detalle.cobros.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Sin pagos registrados.
                </p>
              ) : (
                detalle.cobros.map((cobro) => (
                  <div
                    key={cobro.id}
                    className="flex justify-between gap-4 border-t py-2 text-sm"
                  >
                    <div>
                      <p>
                        {fechaLegible(cobro.fecha)}
                        {" · "}
                        {cobro.medio}
                      </p>

                      {cobro.observacion && (
                        <p className="text-xs text-slate-500">
                          {cobro.observacion}
                        </p>
                      )}
                    </div>

                    <strong className="whitespace-nowrap">
                      {dinero(cobro.monto)}
                    </strong>
                  </div>
                ))
              )}
            </section>

            {/* HISTORIAL DE ENTREGAS */}

            <section>
              <h5 className="mb-2 font-extrabold">
                Historial de entregas
              </h5>

              {detalle.entregas.length === 0 ? (
                <p className="text-sm text-slate-500">
                  Sin entregas registradas.
                </p>
              ) : (
                detalle.entregas.map((entrega) => (
                  <div
                    key={entrega.id}
                    className="flex justify-between gap-4 border-t py-2 text-sm"
                  >
                    <div>
                      <p>
                        {fechaLegible(entrega.fecha)}
                        {" · "}
                        {entrega.lugar ||
                          "Sin lugar indicado"}
                      </p>

                      {entrega.observacion && (
                        <p className="text-xs text-slate-500">
                          {entrega.observacion}
                        </p>
                      )}
                    </div>

                    <strong className="whitespace-nowrap">
                      {entrega.cantidad} bovinos
                    </strong>
                  </div>
                ))
              )}
            </section>

            <p className="border-t pt-3 text-xs text-slate-500">
              Documento informativo. No sustituye
              una factura fiscal ni certifica un
              pago que no esté registrado.
            </p>

            {/* BOTONES */}

            <div className="no-imprimir flex flex-wrap gap-2">

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#ffff65] px-4 py-3 text-sm font-bold text-slate-950"
              >
                <Printer size={18} />
                Imprimir comprobante
              </button>

              <button
                type="button"
                onClick={() =>
                  setActualizacion((n) => n + 1)
                }
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold"
              >
                <RefreshCw size={18} />
                Actualizar
              </button>

            </div>
          </article>
        )}
      </section>
    </div>
  );
}
