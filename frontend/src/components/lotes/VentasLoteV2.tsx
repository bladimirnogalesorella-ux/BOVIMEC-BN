
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  AlertCircle, CheckCircle2, LoaderCircle, Minus, MoreVertical,
  Plus, Printer, RefreshCw, Search, Share2, ShoppingCart,
  Truck, Wallet, X,
} from "lucide-react";

const API = "";

type Props = {
  loteId: number;
  vista?: "ventas" | "ingresos";
};

type Comprador = {
  id: string;
  nombres: string;
  apellidos: string;
  telefono: string;
  estado: string;
};

type Venta = {
  id: string;
  numeroVenta: string;
  fecha: string;
  estado: string;
  total: string;
  comprador: {
    id: string;
    nombres: string;
    apellidos: string;
  };
};

type Movimiento = {
  id: string;
  tipo: string;
  cantidad: number;
  fecha: string;
  ventaId: string | null;
  estadoVenta: string | null;
};

type Resumen = {
  cantidadInicial: number;
  bajas: number;
  ventasConfirmadas: number;
  ventasPendientes: number;
  cabezasActuales: number;
  modoCompatible: boolean;
};

type Balance = {
  ventaId: string;
  cantidadVendida: number;
  cantidadEntregada: number;
  cantidadPendienteEntrega: number;
  totalVenta: string;
  cobrado: string;
  pendienteCobro: string;
  pagada: boolean;
  entregada: boolean;
  entregaProgramada: {
    fecha: string;
    cantidad: number;
    lugar: string;
    observacion: string;
  } | null;
};

type Datos = {
  resumenCabezasLoteV2: Resumen;
  movimientosCabezasLoteV2: Movimiento[];
  balancesVentasCabezasLoteV2: Balance[];
  ventasAdministrativas: Venta[];
  compradoresAdministrativos: Comprador[];
};

type Resultado = {
  exito: boolean;
  mensaje: string;
  ventaId?: string | null;
  compradorId?: number | null;
  registroId?: string | null;
};

type Historial = {
  observacion: string;
  cobros: {
    id: string;
    fecha: string;
    monto: string;
    medio: string;
    observacion: string;
  }[];
  entregas: {
    id: string;
    fecha: string;
    cantidad: number;
    lugar: string;
    observacion: string;
  }[];
};

type Registro = {
  id: string;
  numeroVenta: string;
  fechaRegistro: string;
  comprador: string;
  ganadoCodigo: string;
  ganadoNombre: string;
  precioVenta: string;
};

type Individuales = {
  totalVentas: number;
  animalesVendidos: number;
  importeVendido: string;
  registros: Registro[];
};

type Filtro = "TODAS" | "ENCARGOS" | "DEBEN" | "PAGADAS";
type Precio = "CABEZA" | "KG" | "TOTAL";

// ==============================================
// CONSULTAS Y MUTACIONES GRAPHQL
// ==============================================

const LISTAR = `
  query ($id: ID!) {
    resumenCabezasLoteV2(loteId: $id) {
      cantidadInicial
      bajas
      ventasConfirmadas
      ventasPendientes
      cabezasActuales
      modoCompatible
    }
    movimientosCabezasLoteV2(loteId: $id) {
      id tipo cantidad fecha ventaId estadoVenta
    }
    balancesVentasCabezasLoteV2(loteId: $id) {
      ventaId
      cantidadVendida
      cantidadEntregada
      cantidadPendienteEntrega
      totalVenta
      cobrado
      pendienteCobro
      pagada
      entregada
      entregaProgramada { fecha cantidad lugar observacion }
    }
    ventasAdministrativas {
      id numeroVenta fecha estado total
      comprador { id nombres apellidos }
    }
    compradoresAdministrativos {
      id nombres apellidos telefono estado
    }
  }
`;

const CREAR = `
  mutation (
    $lote: ID!
    $comprador: Int!
    $cantidad: Int!
    $precio: String!
    $nota: String!
  ) {
    registrarVentaCabezasLoteV2(
      loteId: $lote
      compradorId: $comprador
      cantidad: $cantidad
      precioTotal: $precio
      observacion: $nota
    ) { exito mensaje ventaId }
  }
`;

const CONFIRMAR = `
  mutation ($id: ID!) {
    confirmarVentaCabezasLoteV2(ventaId: $id) {
      exito mensaje ventaId
    }
  }
`;

const CANCELAR = `
  mutation ($id: ID!, $motivo: String!) {
    cancelarVentaCabezasLoteV2(
      ventaId: $id
      motivo: $motivo
    ) { exito mensaje ventaId }
  }
`;

const COMPRADOR = `
  mutation ($datos: RegistroCompradorInput!) {
    crearComprador(datos: $datos) {
      exito mensaje compradorId
    }
  }
`;

const COBRAR = `
  mutation (
    $id: ID!
    $monto: String!
    $medio: String!
    $fecha: Date!
    $observacion: String!
  ) {
    registrarCobroVentaCabezasV2(
      ventaId: $id
      monto: $monto
      medio: $medio
      fecha: $fecha
      observacion: $observacion
    ) { exito mensaje registroId }
  }
`;

function consultaEntrega(
  mutacion: "registrarEntregaVentaCabezasV2" | "programarEntregaVentaCabezasV2"
) {
  return `
  mutation (
    $id: ID!
    $cantidad: Int!
    $fecha: Date!
    $lugar: String!
    $observacion: String!
  ) {
    movimiento: ${mutacion}(
      ventaId: $id
      cantidad: $cantidad
      fecha: $fecha
      lugar: $lugar
      observacion: $observacion
    ) { exito mensaje registroId }
  }
`;
}

const ENTREGAR = consultaEntrega("registrarEntregaVentaCabezasV2");
const PROGRAMAR_ENTREGA = consultaEntrega("programarEntregaVentaCabezasV2");
const CANCELAR_PROGRAMACION = `
  mutation ($id: ID!) {
    cancelarProgramacionEntregaVentaCabezasV2(ventaId: $id) { exito mensaje }
  }
`;

const HISTORIAL = `
  query ($id: ID!) {
    historialVentaCabezasV2(ventaId: $id) {
      observacion
      cobros { id fecha monto medio observacion }
      entregas { id fecha cantidad lugar observacion }
    }
  }
`;

const INDIVIDUALES = `
  query ($lote: ID!, $inicio: Date!, $fin: Date!) {
    ventasConfirmadasLoteV2(
      loteId: $lote
      fechaInicio: $inicio
      fechaFin: $fin
    ) {
      totalVentas
      animalesVendidos
      importeVendido
      registros {
        id numeroVenta fechaRegistro comprador
        ganadoCodigo ganadoNombre precioVenta
      }
    }
  }
`;

// ==============================================
// UTILIDADES
// ==============================================

function dinero(n: number | string): string {
  const numero = Number(n);
  if (!Number.isFinite(numero)) return "—";

  return `Bs ${numero.toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function fecha(s: string): string {
  if (!/^\d{4}-\d\d-\d\d/.test(s)) return s;
  return `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}`;
}

function fechaBolivia(instant: Date): string {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/La_Paz",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).formatToParts(instant);

  const valor = (tipo: string) =>
    partes.find((p) => p.type === tipo)?.value ?? "";

  return `${valor("year")}-${valor("month")}-${valor("day")}`;
}

function hoy(): string {
  return fechaBolivia(new Date());
}

function valido(s: string): boolean {
  return /^\d+(\.\d{1,2})?$/.test(s) && Number(s) > 0;
}

async function graphql<T>(
  query: string,
  variables: Record<string, unknown>,
  signal?: AbortSignal
): Promise<T> {
  const cs = await fetch(`${API}/api/auth/csrf/`, {
    credentials: "include",
    signal,
  });

  if (!cs.ok) {
    throw new Error("No se pudo iniciar la sesión CSRF.");
  }

  const body = (await cs.json()) as {
    csrfToken?: string;
    csrf_token?: string;
  };

  const cookie = document.cookie
    .split(";")
    .map((x) => x.trim())
    .find((x) => x.startsWith("csrftoken="));

  const token =
    (cookie ? decodeURIComponent(cookie.slice(10)) : "") ||
    body.csrfToken ||
    body.csrf_token;

  if (!token) {
    throw new Error("No se encontró el token CSRF.");
  }

  const respuesta = await fetch(`${API}/graphql/`, {
    method: "POST",
    credentials: "include",
    signal,
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": token,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!(respuesta.headers.get("content-type") ?? "").includes("json")) {
    throw new Error(
      `Django respondió HTTP ${respuesta.status} sin JSON.`
    );
  }

  const json = (await respuesta.json()) as {
    data?: T;
    errors?: { message: string }[];
  };

  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join("; "));
  }

  if (!respuesta.ok || !json.data) {
    throw new Error(`Error GraphQL HTTP ${respuesta.status}.`);
  }

  return json.data;
}

const campo =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500";

const boton =
  "rounded-xl px-4 py-3 text-sm font-bold disabled:opacity-40";

// ==============================================
// DETALLE Y COMPROBANTE INTEGRADOS
// ==============================================

function DetalleVenta({
  venta,
  movimiento,
  balance,
  cerrar,
}: {
  venta: Venta;
  movimiento: Movimiento;
  balance?: Balance;
  cerrar: () => void;
}) {
  const [historial, setHistorial] = useState<Historial | null>(null);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    setCargando(true);
    setError("");
    setHistorial(null);

    void graphql<{ historialVentaCabezasV2: Historial }>(
      HISTORIAL,
      { id: venta.id },
      controller.signal
    )
      .then((respuesta) => {
        if (!controller.signal.aborted) {
          setHistorial(respuesta.historialVentaCabezasV2);
        }
      })
      .catch((fallo: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudo consultar el historial."
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controller.abort();
  }, [venta.id]);

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60 sm:items-center sm:p-4">
      <style>
        {`
          @media print {
            @page { margin: 14mm; }

            body * { visibility: hidden !important; }

            #bovimec-comprobante,
            #bovimec-comprobante * {
              visibility: visible !important;
            }

            #bovimec-comprobante {
              position: absolute !important;
              top: 0 !important;
              left: 0 !important;
              width: 100% !important;
              max-height: none !important;
              overflow: visible !important;
            }

            .no-imprimir { display: none !important; }
          }
        `}
      </style>

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Detalle de venta"
        className="max-h-[95vh] w-full max-w-lg overflow-auto rounded-t-3xl bg-white p-5 sm:rounded-3xl"
      >
        <div className="no-imprimir mb-4 flex justify-between">
          <strong>Detalle y comprobante</strong>
          <button type="button" onClick={cerrar} aria-label="Cerrar">
            <X />
          </button>
        </div>

        <article
          id="bovimec-comprobante"
          className="space-y-4 rounded-xl border p-5"
        >
          <div className="border-b pb-3 text-center">
            <h3 className="text-2xl font-black">BoviMec-V2</h3>
            <p className="text-xs">
              Comprobante informativo · {venta.numeroVenta}
            </p>
          </div>

          <div className="text-sm">
            <p>
              <b>Cliente:</b> {venta.comprador.nombres}{" "}
              {venta.comprador.apellidos}
            </p>
            <p><b>Fecha:</b> {fecha(fechaBolivia(new Date(venta.fecha)))}</p>
            <p><b>Estado:</b> {venta.estado}</p>
            <p><b>Bovinos:</b> {movimiento.cantidad}</p>
            <p><b>Total:</b> {dinero(venta.total)}</p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="rounded-xl bg-emerald-50 p-3">
              Cobrado
              <b className="block">
                {balance ? dinero(balance.cobrado) : "—"}
              </b>
            </div>

            <div className="rounded-xl bg-amber-50 p-3">
              Por cobrar
              <b className="block">
                {balance ? dinero(balance.pendienteCobro) : "—"}
              </b>
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              Entregados
              <b className="block">
                {balance?.cantidadEntregada ?? "—"}
              </b>
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              Por entregar
              <b className="block">
                {balance?.cantidadPendienteEntrega ?? "—"}
              </b>
            </div>
          </div>

          {cargando && (
            <p className="text-sm text-slate-500">
              Cargando movimientos...
            </p>
          )}

          {error && (
            <p className="text-sm text-amber-700">
              Historial desglosado no disponible: {error}
            </p>
          )}

          {historial && (
            <>
              {historial.observacion && (
                <p className="whitespace-pre-wrap text-sm">
                  {historial.observacion}
                </p>
              )}

              <h4 className="font-bold">Pagos y abonos</h4>

              {historial.cobros.length === 0 && (
                <p className="text-sm">Sin pagos registrados</p>
              )}

              {historial.cobros.map((c) => (
                <div
                  key={c.id}
                  className="flex justify-between border-b py-2 text-sm"
                >
                  <span>
                    {fecha(c.fecha)} · {c.medio}
                    <small className="block text-slate-500">
                      {c.observacion}
                    </small>
                  </span>
                  <b>{dinero(c.monto)}</b>
                </div>
              ))}

              <h4 className="font-bold">Entregas</h4>

              {historial.entregas.length === 0 && (
                <p className="text-sm">Sin entregas registradas</p>
              )}

              {historial.entregas.map((e) => (
                <div
                  key={e.id}
                  className="flex justify-between border-b py-2 text-sm"
                >
                  <span>
                    {fecha(e.fecha)} · {e.lugar}
                    <small className="block text-slate-500">
                      {e.observacion}
                    </small>
                  </span>
                  <b>{e.cantidad} cabezas</b>
                </div>
              ))}
            </>
          )}

          <p className="text-xs text-slate-500">
            Comprobante informativo. No sustituye una factura fiscal.
          </p>

          <button
            type="button"
            onClick={() => window.print()}
            className={`no-imprimir ${boton} bg-yellow-200`}
          >
            <Printer className="mr-2 inline" size={17} />
            Imprimir
          </button>
        </article>
      </div>
    </div>
  );
}

// ==============================================
// VISTA DE INGRESOS
// ==============================================

function Ingresos({ loteId }: { loteId: number }) {
  const [inicio, setInicio] = useState(`${hoy().slice(0, 7)}-01`);
  const [fin, setFin] = useState(hoy());
  const [periodo, setPeriodo] = useState({ inicio, fin });

  const [individuales, setIndividuales] =
    useState<Individuales | null>(null);

  const [balances, setBalances] = useState<Balance[]>([]);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    setCargando(true);
    setError("");

    void Promise.all([
      graphql<{ ventasConfirmadasLoteV2: Individuales }>(
        INDIVIDUALES,
        {
          lote: String(loteId),
          inicio: periodo.inicio,
          fin: periodo.fin,
        },
        controller.signal
      ),

      graphql<{ balancesVentasCabezasLoteV2: Balance[] }>(
        `
          query ($id: ID!) {
            balancesVentasCabezasLoteV2(loteId: $id) {
              ventaId
              cantidadVendida
              cantidadEntregada
              cantidadPendienteEntrega
              totalVenta
              cobrado
              pendienteCobro
              pagada
              entregada
            }
          }
        `,
        { id: String(loteId) },
        controller.signal
      ),
    ])
      .then(([a, b]) => {
        if (!controller.signal.aborted) {
          setIndividuales(a.ventasConfirmadasLoteV2);
          setBalances(b.balancesVentasCabezasLoteV2);
        }
      })
      .catch((e: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            e instanceof Error
              ? e.message
              : "Error consultando ingresos"
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controller.abort();
  }, [loteId, periodo]);

  const cobrado = balances.reduce(
    (s, b) => s + Number(b.cobrado),
    0
  );

  const debe = balances.reduce(
    (s, b) => s + Number(b.pendienteCobro),
    0
  );

  return (
    <section className="mx-auto max-w-4xl space-y-5 p-5">
      <h2 className="text-2xl font-extrabold">Ingresos del lote</h2>

      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-red-700">
          {error}
        </p>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white p-4">
          Cobrado en ventas colectivas (histórico)
          <b className="block text-xl">
            {cargando ? "—" : dinero(cobrado)}
          </b>
        </div>

        <div className="rounded-2xl bg-white p-4">
          Pendiente colectivo
          <b className="block text-xl">
            {cargando ? "—" : dinero(debe)}
          </b>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4">
        <h3 className="font-bold">
          Ventas individuales confirmadas
        </h3>

        <p className="text-xs text-slate-500">
          Importes vendidos, no necesariamente cobrados.
        </p>

        <form
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();

            if (
              inicio &&
              fin &&
              inicio <= fin &&
              fin <= hoy()
            ) {
              setError("");
              setPeriodo({ inicio, fin });
            } else {
              setError("Período inválido");
            }
          }}
          className="mt-3 flex flex-wrap gap-2"
        >
          <input
            aria-label="Desde"
            className={campo}
            style={{ width: 150 }}
            type="date"
            max={hoy()}
            value={inicio}
            onChange={(e) => setInicio(e.target.value)}
          />

          <input
            aria-label="Hasta"
            className={campo}
            style={{ width: 150 }}
            type="date"
            max={hoy()}
            value={fin}
            onChange={(e) => setFin(e.target.value)}
          />

          <button
            type="submit"
            className={`${boton} bg-slate-800 text-white`}
          >
            Filtrar
          </button>
        </form>

        {individuales && !cargando && (
          <>
            <p className="mt-3 font-semibold">
              {individuales.totalVentas} ventas ·{" "}
              {individuales.animalesVendidos} cabezas ·{" "}
              {dinero(individuales.importeVendido)}
            </p>

            {individuales.registros.map((x) => (
              <div
                key={x.id}
                className="border-t py-3 text-sm"
              >
                <b>{x.comprador}</b> · {x.ganadoCodigo} ·{" "}
                {dinero(x.precioVenta)}

                <p className="text-slate-500">
                  {x.numeroVenta} · {fecha(x.fechaRegistro)}
                </p>
              </div>
            ))}
          </>
        )}
      </div>
    </section>
  );
}

// ==============================================
// VENTAS DE BOVINOS POR LOTE
// ==============================================

function Ventas({ loteId }: { loteId: number }) {
  const [datos, setDatos] = useState<Datos | null>(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(true);
  const [recarga, setRecarga] = useState(0);

  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("TODAS");
  const [menu, setMenu] = useState<string | null>(null);
  const [detalle, setDetalle] = useState<string | null>(null);

  const [modalVenta, setModalVenta] = useState(false);
  const [modo, setModo] = useState<"VENTA" | "ENCARGO">("VENTA");
  const [tipoPrecio, setTipoPrecio] = useState<Precio>("CABEZA");

  const [clienteTexto, setClienteTexto] = useState("");
  const [clienteId, setClienteId] = useState("");
  const [clienteNuevoId, setClienteNuevoId] = useState("");
  const [registroCliente, setRegistroCliente] = useState(false);

  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoApellido, setNuevoApellido] = useState("");
  const [nuevoTelefono, setNuevoTelefono] = useState("");
  const [nuevoCi, setNuevoCi] = useState("");
  const [nuevoDireccion, setNuevoDireccion] = useState("");

  const [cantidad, setCantidad] = useState(1);
  const [precio, setPrecio] = useState("");
  const [peso, setPeso] = useState("");
  const [nota, setNota] = useState("");

  const [guardando, setGuardando] = useState(false);
  const [creandoCliente, setCreandoCliente] = useState(false);
  const [operando, setOperando] = useState(false);

  const [accion, setAccion] = useState<{
    tipo: "COBRO" | "ENTREGA";
    id: string;
  } | null>(null);

  const [monto, setMonto] = useState("");
  const [medio, setMedio] = useState("EFECTIVO");
  const [entregaCantidad, setEntregaCantidad] = useState("1");
  const [lugar, setLugar] = useState("");
  const [fechaOperacion, setFechaOperacion] = useState(hoy());
  const [notaOperacion, setNotaOperacion] = useState("");

  // ==============================================
  // CARGAR INFORMACIÓN
  // ==============================================

  useEffect(() => {
    const controller = new AbortController();

    setCargando(true);
    setError("");

    void graphql<Datos>(
      LISTAR,
      { id: String(loteId) },
      controller.signal
    )
      .then((respuesta) => {
        if (!controller.signal.aborted) {
          setDatos(respuesta);
        }
      })
      .catch((e: unknown) => {
        if (!controller.signal.aborted) {
          setDatos(null);
          setError(
            e instanceof Error
              ? e.message
              : "No se pudieron consultar ventas"
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controller.abort();
  }, [loteId, recarga]);

  function actualizar() {
    setRecarga((x) => x + 1);

    window.dispatchEvent(
      new CustomEvent("bovimec:lote-actualizado", {
        detail: { loteId },
      })
    );
  }

  // ==============================================
  // INDICADORES Y FILTROS
  // ==============================================

  const resumen = datos?.resumenCabezasLoteV2;

  const balances = useMemo(
    () =>
      new Map(
        (datos?.balancesVentasCabezasLoteV2 ?? []).map(
          (x) => [x.ventaId, x]
        )
      ),
    [datos]
  );

  const ventas = useMemo(() => {
    const porId = new Map(
      (datos?.ventasAdministrativas ?? []).map(
        (x) => [x.id, x]
      )
    );

    return (datos?.movimientosCabezasLoteV2 ?? [])
      .filter(
        (x) =>
          x.tipo === "VENTA" &&
          x.ventaId &&
          porId.has(x.ventaId)
      )
      .map((x) => ({
        mov: x,
        venta: porId.get(x.ventaId!)!,
      }))
      .sort((a, b) =>
        b.venta.fecha.localeCompare(a.venta.fecha)
      );
  }, [datos]);

  const vigentes = ventas.filter(
    (x) => x.venta.estado !== "CANCELADA"
  );

  const confirmadas = vigentes.filter(
    (x) => x.venta.estado === "CONFIRMADA"
  );

  const pendientes = vigentes.filter(
    (x) => x.venta.estado === "PENDIENTE"
  );

  const deben = confirmadas.filter(
    (x) => balances.get(x.venta.id)?.pagada === false
  );

  const pagadas = confirmadas.filter(
    (x) => balances.get(x.venta.id)?.pagada === true
  );

  const totalVendido = confirmadas.reduce(
    (s, x) => s + Number(x.venta.total),
    0
  );

  const totalCobrado = confirmadas.reduce(
    (s, x) =>
      s + Number(balances.get(x.venta.id)?.cobrado ?? 0),
    0
  );

  const totalDeuda = confirmadas.reduce(
    (s, x) =>
      s + Number(balances.get(x.venta.id)?.pendienteCobro ?? 0),
    0
  );

  const vendidos = confirmadas.reduce(
    (s, x) => s + x.mov.cantidad,
    0
  );

  const entregados = confirmadas.reduce(
    (s, x) =>
      s + (balances.get(x.venta.id)?.cantidadEntregada ?? 0),
    0
  );

  const pendientesEntrega = confirmadas.filter(
    (x) =>
      (balances.get(x.venta.id)?.cantidadPendienteEntrega ?? 0) > 0
  );

  const porcentaje =
    totalVendido > 0
      ? Math.min(100, (100 * totalCobrado) / totalVendido)
      : 0;

  const filtradas = vigentes.filter((x) => {
    const b = balances.get(x.venta.id);

    if (
      filtro === "ENCARGOS" &&
      x.venta.estado !== "PENDIENTE"
    ) {
      return false;
    }

    if (
      filtro === "DEBEN" &&
      (
        x.venta.estado !== "CONFIRMADA" ||
        b?.pagada !== false
      )
    ) {
      return false;
    }

    if (
      filtro === "PAGADAS" &&
      (
        x.venta.estado !== "CONFIRMADA" ||
        b?.pagada !== true
      )
    ) {
      return false;
    }

    return [
      x.venta.numeroVenta,
      x.venta.comprador.nombres,
      x.venta.comprador.apellidos,
    ]
      .join(" ")
      .toLowerCase()
      .includes(busqueda.toLowerCase().trim());
  });

  const clientes = (
    datos?.compradoresAdministrativos ?? []
  ).filter((c) => c.estado === "ACTIVO");

  const coincidencias = clientes.filter((c) =>
    `${c.nombres} ${c.apellidos} ${c.telefono}`
      .toLowerCase()
      .includes(clienteTexto.toLowerCase())
  );

  const total =
    tipoPrecio === "CABEZA"
      ? cantidad * Number(precio)
      : tipoPrecio === "KG"
        ? Number(precio) * Number(peso)
        : Number(precio);

  const validoTotal =
    Number.isFinite(total) &&
    total > 0 &&
    total <= 999999999999.99;

  const ventaSeleccionada = ventas.find(
    (x) => x.venta.id === detalle
  );
  const fechaVentaOperacion = ventas.find(
    (x) => x.venta.id === accion?.id
  )?.venta.fecha;
  const fechaMinimaOperacion = fechaVentaOperacion
    ? fechaBolivia(new Date(fechaVentaOperacion))
    : undefined;
  const programacionOperacion = accion?.tipo === "ENTREGA"
    ? balances.get(accion.id)?.entregaProgramada
    : null;
  const fechaFuturaDeEntrega =
    accion?.tipo === "ENTREGA" && fechaOperacion > hoy();

  // ==============================================
  // FORMULARIO DE VENTA
  // ==============================================

  function limpiarVenta() {
    setClienteTexto("");
    setClienteId("");
    setClienteNuevoId("");
    setRegistroCliente(false);

    setNuevoNombre("");
    setNuevoApellido("");
    setNuevoTelefono("");
    setNuevoCi("");
    setNuevoDireccion("");

    setCantidad(1);
    setPrecio("");
    setPeso("");
    setNota("");
  }

  function abrirVenta() {
    limpiarVenta();
    setModo("VENTA");
    setTipoPrecio("CABEZA");
    setError("");
    setMensaje("");
    setModalVenta(true);
  }

  // ==============================================
  // REGISTRAR COMPRADOR
  // ==============================================

  async function crearCliente() {
    if (creandoCliente) return;

    if (
      !nuevoNombre.trim() ||
      !nuevoApellido.trim() ||
      !nuevoTelefono.trim()
    ) {
      setError(
        "Nombre, apellido y teléfono son obligatorios."
      );
      return;
    }

    setCreandoCliente(true);
    setError("");

    try {
      const respuesta = await graphql<{
        crearComprador: Resultado;
      }>(COMPRADOR, {
        datos: {
          nombres: nuevoNombre.trim(),
          apellidos: nuevoApellido.trim(),
          telefono: nuevoTelefono.trim(),
          ciNit: nuevoCi.trim() || null,
          email: "",
          direccion: nuevoDireccion.trim(),
          estado: "ACTIVO",
        },
      });

      const creado = respuesta.crearComprador;

      if (!creado.exito || !creado.compradorId) {
        throw new Error(creado.mensaje);
      }

      const id = String(creado.compradorId);

      setClienteId(id);
      setClienteNuevoId(id);

      setClienteTexto(
        `${nuevoNombre.trim()} ${nuevoApellido.trim()}`
      );

      setRegistroCliente(false);
      setMensaje("Comprador registrado y seleccionado.");
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Error registrando comprador"
      );
    } finally {
      setCreandoCliente(false);
    }
  }

  // ==============================================
  // GUARDAR VENTA / GUARDAR Y OTRA
  // ==============================================

  async function guardarVenta(otra: boolean) {
    if (guardando || !resumen) return;

    if (!resumen.modoCompatible) {
      setError(
        "El lote necesita conciliación de inventario."
      );
      return;
    }

    if (
      !Number.isSafeInteger(cantidad) ||
      cantidad < 1 ||
      cantidad > resumen.cabezasActuales
    ) {
      setError("Cantidad de cabezas inválida.");
      return;
    }

    if (
      !clienteId ||
      (
        !clientes.some((x) => x.id === clienteId) &&
        clienteNuevoId !== clienteId
      )
    ) {
      setError("Elegí o registrá un comprador.");
      return;
    }

    if (
      !valido(precio) ||
      (tipoPrecio === "KG" && !valido(peso)) ||
      !validoTotal
    ) {
      setError(
        "Revisá precio, peso y total. Utilizá hasta dos decimales."
      );
      return;
    }

    setGuardando(true);
    setError("");
    setMensaje("");

    try {
      const detallePrecio =
        tipoPrecio === "KG"
          ? `Peso comercial: ${peso} kg a Bs ${precio}/kg.`
          : tipoPrecio === "CABEZA"
            ? `Precio por cabeza: Bs ${precio}.`
            : "Precio total negociado.";

      const respuesta = await graphql<{
        registrarVentaCabezasLoteV2: Resultado;
      }>(CREAR, {
        lote: String(loteId),
        comprador: Number(clienteId),
        cantidad,
        precio: total.toFixed(2),
        nota: `${detallePrecio} ${nota.trim()}`.trim(),
      });

      const creada = respuesta.registrarVentaCabezasLoteV2;

      if (!creada.exito || !creada.ventaId) {
        throw new Error(creada.mensaje);
      }

      const id = creada.ventaId;
      let confirmada = modo === "ENCARGO";

      if (modo === "VENTA") {
        try {
          const respuesta2 = await graphql<{
            confirmarVentaCabezasLoteV2: Resultado;
          }>(CONFIRMAR, { id });

          confirmada =
            respuesta2.confirmarVentaCabezasLoteV2.exito;

          if (!confirmada) {
            throw new Error(
              respuesta2.confirmarVentaCabezasLoteV2.mensaje
            );
          }

          setMensaje(
            `Venta ${id} confirmada. Se descontaron ${cantidad} cabezas.`
          );
        } catch (e) {
          setMensaje(
            `Venta ${id} creada, pero no se confirmó: ${
              e instanceof Error
                ? e.message
                : "error de conexión"
            }. Revisá su estado antes de repetir.`
          );
        }
      } else {
        setMensaje(
          `Encargo ${id} registrado. Aún no descuenta inventario.`
        );
      }

      actualizar();

      // Si la confirmación falla, no permitir duplicar la venta.
      if (otra && confirmada) {
        limpiarVenta();
      } else {
        setModalVenta(false);
      }
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "No se pudo guardar la venta."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ==============================================
  // CONFIRMAR Y CANCELAR
  // ==============================================

  async function cambiarEstado(
    id: string,
    confirmar: boolean
  ) {
    if (
      operando ||
      !window.confirm(
        confirmar
          ? "¿Confirmar y descontar estas cabezas?"
          : "¿Cancelar el encargo pendiente?"
      )
    ) {
      return;
    }

    setOperando(true);
    setError("");
    setMensaje("");

    try {
      const respuesta = await graphql<Record<string, Resultado>>(
        confirmar ? CONFIRMAR : CANCELAR,
        confirmar
          ? { id }
          : { id, motivo: "Cancelado desde Ventas" }
      );

      const resultado = respuesta[
        confirmar
          ? "confirmarVentaCabezasLoteV2"
          : "cancelarVentaCabezasLoteV2"
      ];

      if (!resultado?.exito) {
        throw new Error(
          resultado?.mensaje || "No se pudo actualizar."
        );
      }

      setMensaje(resultado.mensaje);
      actualizar();
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Error de actualización"
      );
    } finally {
      setOperando(false);
    }
  }

  // ==============================================
  // COBROS Y ENTREGAS
  // ==============================================

  function abrirOperacion(
    tipo: "COBRO" | "ENTREGA",
    id: string
  ) {
    const b = balances.get(id);

    if (!b) {
      setError("No se encontró el balance de la venta.");
      return;
    }

    if (
      (tipo === "COBRO" && b.pagada) ||
      (tipo === "ENTREGA" && b.entregada)
    ) {
      setError("Esta operación ya está completada.");
      return;
    }

    setAccion({ tipo, id });
    setMonto(b.pendienteCobro);
    const programacion = tipo === "ENTREGA" ? b.entregaProgramada : null;
    setEntregaCantidad(
      String(programacion?.cantidad ?? b.cantidadPendienteEntrega)
    );

    setFechaOperacion(
      programacion && programacion.fecha > hoy() ? programacion.fecha : hoy()
    );
    setMedio("EFECTIVO");
    setLugar(programacion?.lugar ?? "");
    setNotaOperacion(programacion?.observacion ?? "");
    setError("");
  }

  function validarFechaOperacion(fechaIngresada: string): string {
    if (!fechaIngresada) {
      return "Introduce la fecha del movimiento.";
    }

    const fechaMaxima = hoy();
    if (accion?.tipo === "COBRO" && fechaIngresada > fechaMaxima) {
      return `La fecha debe ser el ${fecha(fechaMaxima)} o anterior, según la hora de Bolivia.`;
    }

    if (fechaMinimaOperacion && fechaIngresada < fechaMinimaOperacion) {
      return `La fecha debe ser el ${fecha(fechaMinimaOperacion)} o posterior, según la fecha de venta.`;
    }

    return "";
  }

  async function registrarOperacion(
    e: FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!accion || operando) return;

    const b = balances.get(accion.id);

    if (!b) {
      setError("Balance no encontrado");
      return;
    }

    if (
      accion.tipo === "COBRO" &&
      (
        !valido(monto) ||
        Number(monto) > Number(b.pendienteCobro)
      )
    ) {
      setError("El pago supera el saldo o es inválido.");
      return;
    }

    if (
      accion.tipo === "ENTREGA" &&
      (
        !Number.isSafeInteger(Number(entregaCantidad)) ||
        Number(entregaCantidad) < 1 ||
        Number(entregaCantidad) >
          b.cantidadPendienteEntrega
      )
    ) {
      setError("Cantidad de entrega inválida.");
      return;
    }

    const errorFecha = validarFechaOperacion(fechaOperacion);
    if (errorFecha) {
      setError(errorFecha);
      return;
    }

    setOperando(true);
    setError("");

    try {
      const esCobro = accion.tipo === "COBRO";

      const variables = esCobro
        ? {
            id: accion.id,
            monto,
            medio,
            fecha: fechaOperacion,
            observacion: notaOperacion.trim(),
          }
        : {
            id: accion.id,
            cantidad: Number(entregaCantidad),
            fecha: fechaOperacion,
            lugar: lugar.trim(),
            observacion: notaOperacion.trim(),
          };

      const respuesta = await graphql<Record<string, Resultado>>(
        esCobro ? COBRAR : fechaFuturaDeEntrega ? PROGRAMAR_ENTREGA : ENTREGAR,
        variables
      );

      const resultado = respuesta[
        esCobro
          ? "registrarCobroVentaCabezasV2"
          : "movimiento"
      ];

      if (!resultado?.exito) {
        throw new Error(
          resultado?.mensaje ||
          "No se pudo registrar."
        );
      }

      setAccion(null);
      setMensaje(resultado.mensaje);
      actualizar();
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "No se pudo registrar la operación."
      );
    } finally {
      setOperando(false);
    }
  }

  async function cancelarProgramacion(ventaId: string) {
    if (operando) return;

    setOperando(true);
    setError("");
    try {
      const { cancelarProgramacionEntregaVentaCabezasV2: resultado } =
        await graphql<{ cancelarProgramacionEntregaVentaCabezasV2: Resultado }>(
          CANCELAR_PROGRAMACION,
          { id: ventaId }
        );
      if (!resultado.exito) throw new Error(resultado.mensaje);

      setAccion(null);
      setMensaje(resultado.mensaje);
      actualizar();
    } catch (fallo) {
      setError(fallo instanceof Error ? fallo.message : "No se pudo quitar la programación.");
    } finally {
      setOperando(false);
    }
  }

  // ==============================================
  // COMPARTIR RESUMEN
  // ==============================================

  async function compartir(
    v: Venta,
    cabezas: number
  ) {
    const texto = [
      "BoviMec-V2",
      `Venta: ${v.numeroVenta}`,
      `Comprador: ${v.comprador.nombres} ${v.comprador.apellidos}`,
      `Bovinos: ${cabezas}`,
      `Total: ${dinero(v.total)}`,
      `Estado: ${v.estado}`,
    ].join("\n");

    try {
      if (navigator.share) {
        await navigator.share({ text: texto });
      } else {
        await navigator.clipboard.writeText(texto);
        setMensaje("Resumen copiado.");
      }
    } catch {
      setError("No se pudo compartir.");
    }
  }

  // ==============================================
  // INTERFAZ
  // ==============================================

  return (
    <main className="mx-auto max-w-4xl space-y-5 px-4 pb-36 pt-6 sm:px-6">
      {/* RESUMEN */}

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-500">
          Total vendido (confirmado)
        </p>

        <h2 className="mt-1 text-4xl font-black">
          {cargando || !datos
            ? "—"
            : dinero(totalVendido)}
        </h2>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full bg-emerald-500"
            style={{ width: `${porcentaje}%` }}
          />
        </div>

        <p className="mt-3 text-sm">
          Cobrado:{" "}
          <b>
            {datos ? dinero(totalCobrado) : "—"}
          </b>
          {" · "}
          Deben:{" "}
          <b>
            {datos ? dinero(totalDeuda) : "—"}
          </b>
        </p>

        <div className="mt-5 grid grid-cols-3 divide-x border-t pt-5 text-center">
          {(
            [
              ["Vendidos", vendidos],
              ["Entregados", entregados],
              [
                "Disponibles",
                resumen?.cabezasActuales ?? "—",
              ],
            ] as const
          ).map(([texto, n]) => (
            <div key={texto}>
              <b className="block text-2xl">
                {datos ? n : "—"}
              </b>
              <span className="text-xs text-slate-500">
                {texto}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* MENSAJES */}

      {error && (
        <p
          role="alert"
          className="flex gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={18} />
          {error}
        </p>
      )}

      {mensaje && (
        <p
          role="status"
          className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          {mensaje}
        </p>
      )}

      {resumen && !resumen.modoCompatible && (
        <p className="rounded-xl bg-amber-50 p-4 text-sm">
          Este lote requiere conciliación antes de vender
          por cantidad.
        </p>
      )}

      {/* POR ENTREGAR */}

      {pendientesEntrega.length > 0 && (
        <section>
          <h3 className="mb-3 text-xl font-bold">
            Por entregar ({pendientesEntrega.length})
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            {pendientesEntrega.map(({ venta, mov }) => {
              const b = balances.get(venta.id)!;

              return (
                <article
                  key={venta.id}
                  className="rounded-2xl bg-white p-4"
                >
                  <b>
                    {venta.comprador.nombres}{" "}
                    {venta.comprador.apellidos}
                  </b>

                  <p className="text-sm text-slate-600">
                    {mov.cantidad} bovinos ·{" "}
                    {b.cantidadPendienteEntrega} por entregar ·{" "}
                    {dinero(venta.total)}
                  </p>
                  {b.entregaProgramada && (
                    <p className="mt-1 text-sm font-semibold text-amber-800">
                      Programada para el {fecha(b.entregaProgramada.fecha)} ·{" "}
                      {b.entregaProgramada.cantidad} cabezas
                    </p>
                  )}

                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      disabled={operando}
                      onClick={() =>
                        abrirOperacion("ENTREGA", venta.id)
                      }
                      className={`${boton} flex-1 bg-yellow-200`}
                    >
                      Entregar
                    </button>

                    <button
                      type="button"
                      disabled={operando || b.pagada}
                      onClick={() =>
                        abrirOperacion("COBRO", venta.id)
                      }
                      className={`${boton} flex-1 bg-emerald-50 text-emerald-800`}
                    >
                      {b.pagada ? "Pagado" : "Abonar / Pagar"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* ENCARGOS */}

      {pendientes.length > 0 && (
        <section>
          <h3 className="mb-3 text-xl font-bold">
            Encargos pendientes ({pendientes.length})
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            {pendientes.map(({ venta, mov }) => (
              <article
                key={venta.id}
                className="rounded-2xl bg-white p-4"
              >
                <b>
                  {venta.comprador.nombres}{" "}
                  {venta.comprador.apellidos}
                </b>

                <p className="text-sm">
                  {mov.cantidad} cabezas · {dinero(venta.total)}
                </p>

                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    disabled={operando}
                    onClick={() =>
                      void cambiarEstado(venta.id, true)
                    }
                    className={`${boton} flex-1 bg-yellow-200`}
                  >
                    Confirmar
                  </button>

                  <button
                    type="button"
                    disabled={operando}
                    onClick={() =>
                      void cambiarEstado(venta.id, false)
                    }
                    className={`${boton} flex-1 bg-slate-100`}
                  >
                    Cancelar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* BUSCADOR */}

      <div className="flex gap-3 rounded-2xl bg-white p-4">
        <Search className="text-slate-500" />

        <input
          aria-label="Buscar ventas"
          className="w-full outline-none"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar cliente o venta..."
        />

        <button
          type="button"
          onClick={() => setRecarga((x) => x + 1)}
          aria-label="Actualizar"
        >
          <RefreshCw size={20} />
        </button>
      </div>

      {/* FILTROS */}

      <div className="flex flex-wrap gap-2">
        {(
          [
            ["TODAS", "Todas", vigentes.length],
            ["ENCARGOS", "Encargos", pendientes.length],
            ["DEBEN", "Deben", deben.length],
            ["PAGADAS", "Pagadas", pagadas.length],
          ] as const
        ).map(([id, texto, numero]) => (
          <button
            type="button"
            key={id}
            onClick={() => setFiltro(id)}
            className={`${boton} rounded-full ${
              filtro === id
                ? "bg-slate-800 text-white"
                : "bg-white text-slate-700"
            }`}
          >
            {texto} {numero}
          </button>
        ))}
      </div>

      {/* HISTORIAL DE VENTAS */}

      <section className="space-y-3">
        <h3 className="text-xl font-bold">
          Historial de ventas
        </h3>

        {cargando && (
          <p className="flex gap-2">
            <LoaderCircle className="animate-spin" />
            Cargando...
          </p>
        )}

        {!cargando && !error && filtradas.length === 0 && (
          <p className="rounded-xl bg-white p-6 text-slate-500">
            No hay ventas para este filtro.
          </p>
        )}

        {filtradas.map(({ venta, mov }) => {
          const b = balances.get(venta.id);
          const confirmado = venta.estado === "CONFIRMADA";

          return (
            <article
              key={venta.id}
              className={`rounded-3xl border p-5 ${
                confirmado
                  ? "border-emerald-200 bg-emerald-50"
                  : "border-amber-200 bg-amber-50"
              }`}
            >
              <div className="flex gap-3">
                <ShoppingCart size={22} />

                <div className="min-w-0 flex-1">
                  <b className="text-lg">
                    {venta.comprador.nombres}{" "}
                    {venta.comprador.apellidos}
                  </b>

                  <p className="text-xs">
                    {mov.cantidad} bovinos ·{" "}
                    {fecha(fechaBolivia(new Date(venta.fecha)))} ·{" "}
                    {venta.numeroVenta}
                  </p>
                </div>

                <div className="text-right">
                  <b>{dinero(venta.total)}</b>

                  <p className="text-xs">
                    {!confirmado
                      ? "Encargo pendiente"
                      : b
                        ? `${
                            b.entregada
                              ? "Entregado"
                              : "Por entregar"
                          } · ${
                            b.pagada
                              ? "Pagado"
                              : `Debe ${dinero(b.pendienteCobro)}`
                          }`
                        : "Balance pendiente"}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Opciones"
                  onClick={() =>
                    setMenu(
                      menu === venta.id ? null : venta.id
                    )
                  }
                >
                  <MoreVertical size={19} />
                </button>
              </div>

              {/* OPCIONES DE VENTA */}

              {menu === venta.id && (
                <div className="mt-4 space-y-3 rounded-xl bg-white p-3">
                  <button
                    type="button"
                    onClick={() => {
                      setDetalle(venta.id);
                      setMenu(null);
                    }}
                    className="flex items-center gap-2 text-sm font-semibold"
                  >
                    <Printer size={17} />
                    Ver detalle e imprimir
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      void compartir(venta, mov.cantidad)
                    }
                    className="flex items-center gap-2 text-sm"
                  >
                    <Share2 size={17} />
                    Compartir resumen
                  </button>
                </div>
              )}

              {confirmado && b && (
                <p className="mt-3 text-xs">
                  <CheckCircle2
                    className="mr-1 inline"
                    size={14}
                  />
                  {b.cantidadEntregada}/{mov.cantidad} entregados
                  {" · "}
                  {dinero(b.cobrado)} cobrados
                </p>
              )}

              <div className="mt-4 grid grid-cols-2 gap-2">
                {confirmado ? (
                  <>
                    <button
                      type="button"
                      disabled={operando || !b || b.entregada}
                      onClick={() =>
                        abrirOperacion("ENTREGA", venta.id)
                      }
                      className={`${boton} bg-white text-amber-800`}
                    >
                      <Truck
                        className="mr-1 inline"
                        size={17}
                      />
                      {b?.entregada
                        ? "Entregado"
                        : "Entregar"}
                    </button>

                    <button
                      type="button"
                      disabled={operando || !b || b.pagada}
                      onClick={() =>
                        abrirOperacion("COBRO", venta.id)
                      }
                      className={`${boton} bg-white text-emerald-700`}
                    >
                      <Wallet
                        className="mr-1 inline"
                        size={17}
                      />
                      {b?.pagada
                        ? "Pagado"
                        : "Abonar / Pagar"}
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={operando}
                      onClick={() =>
                        void cambiarEstado(venta.id, true)
                      }
                      className={`${boton} bg-yellow-200`}
                    >
                      Confirmar
                    </button>

                    <button
                      type="button"
                      disabled={operando}
                      onClick={() =>
                        void cambiarEstado(venta.id, false)
                      }
                      className={`${boton} bg-white`}
                    >
                      Cancelar
                    </button>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* BOTÓN NUEVA VENTA */}

      <button
        type="button"
        disabled={
          cargando ||
          !resumen?.modoCompatible ||
          (resumen?.cabezasActuales ?? 0) < 1
        }
        onClick={abrirVenta}
        className="fixed bottom-24 right-5 z-20 flex items-center gap-2 rounded-full bg-slate-900 p-4 font-bold text-white shadow-xl disabled:opacity-40"
      >
        <Plus
          className="rounded-full bg-yellow-200 p-1 text-black"
          size={30}
        />
        Nueva venta
      </button>

      {/* DETALLE DE VENTA */}

      {detalle && ventaSeleccionada && (
        <DetalleVenta
          venta={ventaSeleccionada.venta}
          movimiento={ventaSeleccionada.mov}
          balance={balances.get(detalle)}
          cerrar={() => setDetalle(null)}
        />
      )}

      {/* FORMULARIO COBROS / ENTREGAS */}

      {accion && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 sm:items-center sm:p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Registrar movimiento"
            className="max-h-[95vh] w-full max-w-lg overflow-auto rounded-t-3xl bg-white p-6 sm:rounded-3xl"
          >
            <div className="flex justify-between">
              <h3 className="text-xl font-bold">
                {accion.tipo === "COBRO"
                  ? "Registrar pago"
                  : fechaFuturaDeEntrega ? "Programar entrega" : "Registrar entrega"}
              </h3>

              <button
                type="button"
                disabled={operando}
                onClick={() => {
                  setAccion(null);
                  setError("");
                }}
                aria-label="Cerrar"
              >
                <X />
              </button>
            </div>

            <form
              className="mt-4 space-y-4"
              onSubmit={(e) => void registrarOperacion(e)}
            >
              {accion.tipo === "COBRO" ? (
                <>
                  <p>
                    Saldo pendiente:{" "}
                    <b>
                      {dinero(
                        balances.get(accion.id)?.pendienteCobro ?? 0
                      )}
                    </b>
                  </p>

                  <label className="block text-sm font-semibold">
                    Monto recibido (Bs)
                    <input
                      className={campo}
                      required
                      inputMode="decimal"
                      value={monto}
                      onChange={(e) => setMonto(e.target.value)}
                    />
                  </label>

                  <label className="block text-sm font-semibold">
                    Medio de pago
                    <select
                      className={campo}
                      value={medio}
                      onChange={(e) => setMedio(e.target.value)}
                    >
                      <option value="EFECTIVO">Efectivo</option>
                      <option value="QR">QR</option>
                      <option value="TRANSFERENCIA">
                        Transferencia
                      </option>
                      <option value="OTRO">Otro</option>
                    </select>
                  </label>
                </>
              ) : (
                <>
                  <p>
                    Pendientes:{" "}
                    <b>
                      {balances.get(accion.id)
                        ?.cantidadPendienteEntrega ?? 0} cabezas
                    </b>
                  </p>

                  {programacionOperacion && (
                    <div className="rounded-xl bg-amber-50 p-3 text-sm">
                      <p>
                        Programada para el {fecha(programacionOperacion.fecha)} ·{" "}
                        {programacionOperacion.cantidad} cabezas
                      </p>
                      <div className="mt-2 flex flex-wrap gap-3">
                        {fechaFuturaDeEntrega && (
                          <button
                            type="button"
                            className="font-semibold text-slate-800 underline"
                            onClick={() => {
                              setFechaOperacion(hoy());
                              setError("");
                            }}
                          >
                            Usar la fecha de hoy
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={operando}
                          className="font-semibold text-red-700 underline"
                          onClick={() => void cancelarProgramacion(accion.id)}
                        >
                          Quitar programación
                        </button>
                      </div>
                    </div>
                  )}

                  <label className="block text-sm font-semibold">
                    {fechaFuturaDeEntrega ? "Cabezas a entregar" : "Cabezas entregadas"}
                    <input
                      className={campo}
                      type="number"
                      required
                      min={1}
                      step={1}
                      max={
                        balances.get(accion.id)
                          ?.cantidadPendienteEntrega
                      }
                      value={entregaCantidad}
                      onChange={(e) =>
                        setEntregaCantidad(e.target.value)
                      }
                    />
                  </label>

                  <label className="block text-sm font-semibold">
                    Lugar de entrega
                    <input
                      className={campo}
                      maxLength={255}
                      value={lugar}
                      onChange={(e) => setLugar(e.target.value)}
                    />
                  </label>
                </>
              )}

              <label className="block text-sm font-semibold">
                {fechaFuturaDeEntrega ? "Fecha prevista" : "Fecha"}
                <input
                  className={campo}
                  required
                  type="date"
                  min={fechaMinimaOperacion}
                  max={accion.tipo === "COBRO" ? hoy() : undefined}
                  aria-describedby="fecha-movimiento-ayuda"
                  value={fechaOperacion}
                  onInvalid={(e) => {
                    e.preventDefault();
                    setError(validarFechaOperacion(e.currentTarget.value));
                    e.currentTarget.focus();
                  }}
                  onChange={(e) => {
                    setFechaOperacion(e.target.value);
                    setError("");
                  }}
                />
                <span
                  id="fecha-movimiento-ayuda"
                  className="mt-1 block text-xs font-normal text-slate-600"
                >
                  {fechaMinimaOperacion && `Desde el ${fecha(fechaMinimaOperacion)}. `}
                  {accion.tipo === "COBRO"
                    ? `Hasta el ${fecha(hoy())} (hora de Bolivia).`
                    : "Elige una fecha futura para programar la entrega."}
                </span>
              </label>

              <label className="block text-sm font-semibold">
                Observación
                <textarea
                  className={campo}
                  rows={2}
                  value={notaOperacion}
                  onChange={(e) =>
                    setNotaOperacion(e.target.value)
                  }
                />
              </label>

              {error && (
                <p role="alert" className="text-sm text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={operando}
                className={`${boton} w-full bg-yellow-200`}
              >
                {operando
                  ? "Guardando..."
                  : fechaFuturaDeEntrega
                    ? programacionOperacion ? "Actualizar programación" : "Programar entrega"
                    : accion.tipo === "ENTREGA" ? "Registrar entrega realizada" : "Guardar movimiento"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================
          FORMULARIO NUEVA VENTA
      ========================================== */}

      {modalVenta && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Nueva venta"
            className="flex max-h-[97vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-slate-50 sm:rounded-3xl"
          >
            {/* ENCABEZADO MORADO */}

            <div className="bg-[#6954df] p-5 text-white">
              <div className="flex justify-between">
                <h3 className="text-2xl font-extrabold">
                  Nueva venta · Lote {loteId}
                </h3>

                <button
                  type="button"
                  disabled={guardando}
                  onClick={() => setModalVenta(false)}
                  aria-label="Cerrar"
                >
                  <X />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {(["VENTA", "ENCARGO"] as const).map((x) => (
                  <button
                    key={x}
                    type="button"
                    onClick={() => setModo(x)}
                    className={`${boton} ${
                      modo === x
                        ? "bg-white text-violet-700"
                        : "bg-white/20 text-white"
                    }`}
                  >
                    {x === "VENTA" ? "Venta" : "Encargo"}
                  </button>
                ))}
              </div>

              <label className="mt-4 block font-bold">
                ¿A quién le vendés?
                <input
                  className={`${campo} mt-2 text-slate-900`}
                  placeholder="Buscar comprador"
                  value={clienteTexto}
                  onChange={(e) => {
                    setClienteTexto(e.target.value);
                    setClienteId("");
                    setClienteNuevoId("");
                  }}
                />
              </label>
            </div>

            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5">
              {/* COMPRADORES */}

              {!clienteId && (
                <div className="rounded-2xl bg-white p-3">
                  <div className="max-h-28 overflow-y-auto">
                    {coincidencias.map((c) => (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => {
                          setClienteTexto(
                            `${c.nombres} ${c.apellidos}`
                          );
                          setClienteId(c.id);
                          setRegistroCliente(false);
                        }}
                        className="block w-full rounded-xl p-2 text-left text-sm hover:bg-violet-50"
                      >
                        {c.nombres} {c.apellidos} · {c.telefono}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="mt-2 font-bold text-violet-700"
                    onClick={() => {
                      setRegistroCliente(!registroCliente);
                      setNuevoNombre(clienteTexto.trim());
                      setError("");
                    }}
                  >
                    + Registrar comprador nuevo
                  </button>
                </div>
              )}

              {clienteId && (
                <p className="rounded-xl bg-emerald-50 p-3 text-sm">
                  Comprador seleccionado:{" "}
                  <b>{clienteTexto}</b>
                </p>
              )}

              {/* FORMULARIO COMPRADOR */}

              {registroCliente && (
                <section className="space-y-3 rounded-2xl border border-violet-200 bg-white p-4">
                  <h4 className="font-bold text-violet-700">
                    Registrar comprador
                  </h4>

                  <label className="block text-sm">
                    Nombres
                    <input
                      className={campo}
                      value={nuevoNombre}
                      onChange={(e) =>
                        setNuevoNombre(e.target.value)
                      }
                    />
                  </label>

                  <label className="block text-sm">
                    Apellidos
                    <input
                      className={campo}
                      value={nuevoApellido}
                      onChange={(e) =>
                        setNuevoApellido(e.target.value)
                      }
                    />
                  </label>

                  <label className="block text-sm">
                    Teléfono
                    <input
                      className={campo}
                      type="tel"
                      value={nuevoTelefono}
                      onChange={(e) =>
                        setNuevoTelefono(e.target.value)
                      }
                    />
                  </label>

                  <label className="block text-sm">
                    CI/NIT (opcional)
                    <input
                      className={campo}
                      value={nuevoCi}
                      onChange={(e) =>
                        setNuevoCi(e.target.value)
                      }
                    />
                  </label>

                  <label className="block text-sm">
                    Dirección (opcional)
                    <input
                      className={campo}
                      value={nuevoDireccion}
                      onChange={(e) =>
                        setNuevoDireccion(e.target.value)
                      }
                    />
                  </label>

                  <button
                    type="button"
                    disabled={creandoCliente}
                    onClick={() => void crearCliente()}
                    className={`${boton} bg-yellow-200`}
                  >
                    {creandoCliente
                      ? "Registrando..."
                      : "Guardar comprador"}
                  </button>
                </section>
              )}

              {/* DATOS DE VENTA */}

              <section className="space-y-4 rounded-2xl bg-white p-5">
                <p className="text-xs font-bold tracking-widest text-slate-400">
                  1 · QUÉ VENDE
                </p>

                <span className="inline-block rounded-full bg-violet-700 px-4 py-2 text-sm text-white">
                  Ganado bovino
                </span>

                <p className="text-xs font-bold tracking-widest text-slate-400">
                  2 · PRECIO
                </p>

                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ["CABEZA", "Por cabeza"],
                      ["KG", "Por kilo"],
                      ["TOTAL", "Total negociado"],
                    ] as const
                  ).map(([id, texto]) => (
                    <button
                      type="button"
                      key={id}
                      onClick={() => setTipoPrecio(id)}
                      className={`${boton} ${
                        tipoPrecio === id
                          ? "bg-violet-700 text-white"
                          : "bg-slate-100"
                      }`}
                    >
                      {texto}
                    </button>
                  ))}
                </div>

                <label className="block text-sm font-semibold">
                  {tipoPrecio === "CABEZA"
                    ? "Bs por bovino"
                    : tipoPrecio === "KG"
                      ? "Bs por kilo"
                      : "Bs total"}

                  <input
                    required
                    className={campo}
                    inputMode="decimal"
                    placeholder="0.00"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                  />
                </label>

                <p className="text-xs font-bold tracking-widest text-slate-400">
                  3 · CABEZAS Y PESO
                </p>

                <div className="flex items-center justify-between">
                  <span>
                    Bovinos · {resumen?.cabezasActuales ?? "—"} disponibles
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Menos"
                      onClick={() =>
                        setCantidad((x) => Math.max(1, x - 1))
                      }
                      className="rounded-full bg-violet-100 p-2"
                    >
                      <Minus size={16} />
                    </button>

                    <input
                      aria-label="Cantidad"
                      className="w-16 rounded-xl border p-2 text-center"
                      type="number"
                      min={1}
                      step={1}
                      max={resumen?.cabezasActuales}
                      value={cantidad}
                      onChange={(e) =>
                        setCantidad(Number(e.target.value))
                      }
                    />

                    <button
                      type="button"
                      aria-label="Más"
                      onClick={() =>
                        setCantidad((x) =>
                          Math.min(
                            resumen?.cabezasActuales ?? x,
                            x + 1
                          )
                        )
                      }
                      className="rounded-full bg-violet-100 p-2"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                {tipoPrecio === "KG" && (
                  <label className="block text-sm font-semibold">
                    Peso total de bovinos (kg)
                    <input
                      required
                      inputMode="decimal"
                      className={campo}
                      value={peso}
                      onChange={(e) => setPeso(e.target.value)}
                    />
                    <small className="text-slate-500">
                      Este peso se conserva como observación comercial.
                    </small>
                  </label>
                )}

                <p className="text-xs font-bold tracking-widest text-slate-400">
                  4 · TOTAL
                </p>

                <strong className="block text-2xl text-violet-700">
                  {dinero(total)}
                </strong>

                <label className="block text-sm">
                  Observaciones
                  <textarea
                    className={campo}
                    rows={2}
                    value={nota}
                    onChange={(e) => setNota(e.target.value)}
                  />
                </label>
              </section>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
                >
                  {error}
                </p>
              )}

              {mensaje && (
                <p
                  role="status"
                  className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700"
                >
                  {mensaje}
                </p>
              )}
            </div>

            {/* BOTONES INFERIORES */}

            <div className="grid shrink-0 grid-cols-2 gap-2 bg-white p-4">
              <button
                type="button"
                disabled={
                  guardando ||
                  creandoCliente ||
                  !clienteId ||
                  !resumen?.modoCompatible
                }
                onClick={() => void guardarVenta(true)}
                className={`${boton} border border-violet-300 text-violet-700`}
              >
                Guardar y otra
              </button>

              <button
                type="button"
                disabled={
                  guardando ||
                  creandoCliente ||
                  !clienteId ||
                  !resumen?.modoCompatible
                }
                onClick={() => void guardarVenta(false)}
                className={`${boton} bg-violet-700 text-white`}
              >
                {guardando
                  ? "Guardando..."
                  : modo === "VENTA"
                    ? "Guardar venta"
                    : "Guardar encargo"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

// ==============================================
// EXPORTACIÓN PARA APP.TSX
// ==============================================

export default function VentasLoteV2({
  loteId,
  vista = "ventas",
}: Props) {
  return vista === "ingresos" ? (
    <Ingresos loteId={loteId} />
  ) : (
    <Ventas loteId={loteId} />
  );
}
