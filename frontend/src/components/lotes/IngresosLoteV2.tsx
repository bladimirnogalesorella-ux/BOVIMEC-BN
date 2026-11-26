
import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import {
  AlertCircle,
  Banknote,

  CalendarDays,
  CheckCircle2,
  Download,
  LoaderCircle,
  MoreHorizontal,
  Package,
  PiggyBank,
  Plus,
  RefreshCw,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

type Props = { loteId: number };

type Categoria = "GANADO" | "SUBPRODUCTOS" | "OTROS";

type Venta = {
  detalleId: string;
  numeroVenta: string;
  fechaVenta: string;
  ganadoCodigo: string;
  ganadoNombre: string | null;
  precioVenta: string;
  cobrado: string;
  pendiente: string;
};

type Cobro = {
  id: string;
  fecha: string;
  numeroVenta: string;
  ganadoCodigo: string;
  monto: string;
  medio: string;
  observacion: string | null;
};

type VentaColectiva = {
  ventaId: string;
  numeroVenta: string;
  fechaVenta: string;
  cantidad: number;
  pendiente: string;
};

type ResultadoCobro = {
  exito: boolean;
  mensaje: string;
};

type ResumenVentas = {
  totalVendido: string;
  vendidoPeriodo: string;
  cobradoAcumulado: string;
  pendienteActual: string;
  cobradoPeriodo: string;
  ventas: Venta[];
  cobros: Cobro[];
  ventasColectivas: VentaColectiva[];
  cobrosColectivos: Cobro[];
};

type IngresoAdicional = {
  id: string;
  categoria: string;
  concepto: string;
  cantidad: string;
  unidad: string;
  precioUnitario: string;
  total: string;
  fecha: string;
  observacion: string;
};

type Respuesta<T> = {
  data?: T | null;
  errors?: Array<{ message: string }>;
};

const API = "";

const CONSULTA_VENTAS = `
  query IngresosVentasLote(
    $loteId: ID!,
    $inicio: Date!,
    $fin: Date!
  ) {
    resumenIngresosLoteV2(
      loteId: $loteId,
      fechaInicio: $inicio,
      fechaFin: $fin
    ) {
      totalVendido
      vendidoPeriodo
      cobradoAcumulado
      pendienteActual
      cobradoPeriodo
      ventas {
        detalleId
        numeroVenta
        fechaVenta
        ganadoCodigo
        ganadoNombre
        precioVenta
        cobrado
        pendiente
      }
      cobros {
        id
        fecha
        numeroVenta
        ganadoCodigo
        monto
        medio
        observacion
      }
      ventasColectivas {
        ventaId numeroVenta fechaVenta cantidad pendiente
      }
      cobrosColectivos {
        id fecha numeroVenta ganadoCodigo monto medio observacion
      }
    }
  }
`;

const CONSULTA_ADICIONALES = `
  query IngresosAdicionalesLote(
    $loteId: ID!,
    $inicio: Date!,
    $fin: Date!
  ) {
    ingresosAdicionalesLoteV2(
      loteId: $loteId,
      fechaInicio: $inicio,
      fechaFin: $fin
    ) {
      id
      categoria
      concepto
      cantidad
      unidad
      precioUnitario
      total
      fecha
      observacion
    }
  }
`;

const MUTACION_COBRO = `
  mutation CobroVentaLote(
    $loteId: ID!,
    $detalleId: ID!,
    $fecha: Date!,
    $monto: String!,
    $medio: String!,
    $observacion: String!
  ) {
    cobro: registrarCobroDetalleV2(
      loteId: $loteId,
      detalleId: $detalleId,
      fecha: $fecha,
      monto: $monto,
      medio: $medio,
      observacion: $observacion
    ) {
      exito
      mensaje
    }
  }
`;

const MUTACION_COBRO_COLECTIVO = `
  mutation CobroColectivoLote(
    $loteId: ID!, $ventaId: ID!, $fecha: Date!, $monto: String!,
    $medio: String!, $observacion: String!
  ) {
    cobro: registrarCobroVentaCabezasV2(
      loteId: $loteId, ventaId: $ventaId, fecha: $fecha, monto: $monto,
      medio: $medio, observacion: $observacion
    ) { exito mensaje }
  }
`;

const MUTACION_ADICIONAL = `
  mutation NuevoIngresoAdicional(
    $datos: NuevoIngresoAdicionalLoteV2Input!
  ) {
    registrarIngresoAdicionalLoteV2(
      datos: $datos
    ) {
      exito
      mensaje
      ingresoId
    }
  }
`;

function fechaBolivia(): string {
  const partes = new Intl.DateTimeFormat(
    "en-US",
    {
      timeZone: "America/La_Paz",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }
  ).formatToParts(new Date());

  const obtener = (tipo: string) =>
    partes.find(
      (parte) => parte.type === tipo
    )?.value ?? "";

  return [
    obtener("year"),
    obtener("month"),
    obtener("day"),
  ].join("-");
}

function cookie(nombre: string): string {
  const encontrada = document.cookie
    .split(";")
    .map((parte) => parte.trim())
    .find((parte) =>
      parte.startsWith(`${nombre}=`)
    );

  return encontrada
    ? decodeURIComponent(
        encontrada.slice(nombre.length + 1)
      )
    : "";
}

async function graphql<T>(
  query: string,
  variables: Record<string, unknown>,
  signal?: AbortSignal
): Promise<T> {
  const csrfRespuesta = await fetch(
    `${API}/api/auth/csrf/`,
    { credentials: "include", signal }
  );

  if (!csrfRespuesta.ok) {
    throw new Error(
      "No se pudo preparar la sesión."
    );
  }

  const datosCsrf =
    (await csrfRespuesta.json()) as {
      csrfToken?: string;
      csrf_token?: string;
    };

  const token =
    cookie("csrftoken") ||
    datosCsrf.csrfToken ||
    datosCsrf.csrf_token ||
    "";

  if (!token) {
    throw new Error(
      "No se encontró el token CSRF."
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
        query,
        variables,
      }),
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      `Error HTTP ${respuesta.status}.`
    );
  }

  const resultado =
    (await respuesta.json()) as Respuesta<T>;

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors
        .map((error) => error.message)
        .join("; ")
    );
  }

  if (!resultado.data) {
    throw new Error(
      "GraphQL no devolvió información."
    );
  }

  return resultado.data;
}

// Dinero exacto con máximo dos decimales.
function centavos(valor: string): number | null {
  const texto = valor
    .trim()
    .replace(",", ".");

  const coincide = texto.match(
    /^(0|[1-9]\d{0,11})(?:\.(\d{1,2}))?$/
  );

  if (!coincide) return null;

  const valorEntero = Number(coincide[1]);

  const decimal = Number(
    (coincide[2] ?? "").padEnd(2, "0")
  );

  const resultado =
    valorEntero * 100 + decimal;

  return Number.isSafeInteger(resultado)
    ? resultado
    : null;
}

function milesimas(valor: string): number | null {
  const texto = valor
    .trim()
    .replace(",", ".");

  const coincide = texto.match(
    /^(0|[1-9]\d{0,8})(?:\.(\d{1,3}))?$/
  );

  if (!coincide) return null;

  const resultado =
    Number(coincide[1]) * 1000 +
    Number(
      (coincide[2] ?? "").padEnd(3, "0")
    );

  return Number.isSafeInteger(resultado)
    ? resultado
    : null;
}

function formatoBs(valor: number): string {
  return `Bs ${valor.toLocaleString(
    "es-BO",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  )}`;
}

function dinero(valor: string): string {
  const numero = Number(valor);

  return Number.isFinite(numero)
    ? formatoBs(numero)
    : "Bs —";
}

export default function IngresosLoteV2({
  loteId,
}: Props) {
  const hoy = fechaBolivia();

  const [inicio, setInicio] = useState(
    `${hoy.slice(0, 7)}-01`
  );

  const [fin, setFin] = useState(hoy);

  const [ventas, setVentas] =
    useState<ResumenVentas | null>(null);

  const [adicionales, setAdicionales] =
    useState<IngresoAdicional[]>([]);

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);

  const [errorVentas, setErrorVentas] = useState("");
  const [errorExtras, setErrorExtras] = useState("");
  const [errorFormulario, setErrorFormulario] =
    useState("");

  const [mensaje, setMensaje] = useState("");
  const [recarga, setRecarga] = useState(0);

  const [abierto, setAbierto] = useState(false);

const [categoria, setCategoria] =
  useState<Categoria>("SUBPRODUCTOS");

  const [seleccionVenta, setSeleccionVenta] = useState("");
  const [concepto, setConcepto] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [unidad, setUnidad] = useState("KG");

  const [precioUnitario, setPrecioUnitario] =
    useState("");

  const [monto, setMonto] = useState("");

  const [medio, setMedio] =
    useState("EFECTIVO");

  const [fecha, setFecha] = useState(hoy);

  const [observacion, setObservacion] =
    useState("");

  // ==========================================
  // CONSULTAR VENTAS E INGRESOS EXTRA
  // ==========================================

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setErrorVentas("");
      setErrorExtras("");
      setVentas(null);
      setAdicionales([]);

      if (!inicio || !fin || inicio > fin || fin > fechaBolivia()) {
        setErrorVentas(
          "El rango de fechas no es válido."
        );
        setCargando(false);
        return;
      }

      const variables = {
        loteId: String(loteId),
        inicio,
        fin,
      };

      const resultados = await Promise.allSettled([
        graphql<{
          resumenIngresosLoteV2: ResumenVentas;
        }>(
          CONSULTA_VENTAS,
          variables,
          controlador.signal
        ),

        graphql<{
          ingresosAdicionalesLoteV2:
            IngresoAdicional[];
        }>(
          CONSULTA_ADICIONALES,
          variables,
          controlador.signal
        ),
      ]);

      if (controlador.signal.aborted) return;

      const [resultadoVentas, resultadoExtras] =
        resultados;

      if (resultadoVentas.status === "fulfilled") {
        setVentas(
          resultadoVentas.value.resumenIngresosLoteV2
        );
      } else {
        setErrorVentas(
          resultadoVentas.reason instanceof Error
            ? resultadoVentas.reason.message
            : "No se pudieron consultar las ventas."
        );
      }

      if (resultadoExtras.status === "fulfilled") {
        setAdicionales(
          resultadoExtras.value
            .ingresosAdicionalesLoteV2
        );
      } else {
        setErrorExtras(
          resultadoExtras.reason instanceof Error
            ? resultadoExtras.reason.message
            : "No se pudieron consultar los ingresos adicionales."
        );
      }

      setCargando(false);
    }

    void cargar();

    return () => controlador.abort();
  }, [loteId, inicio, fin, recarga]);

  const pendientes = useMemo(
    () => [
      ...(ventas?.ventas ?? []).map((venta) => ({
        ...venta,
        clave: `detalle-${venta.detalleId}`,
        individual: true as const,
        referencia: venta.ganadoCodigo,
      })),
      ...(ventas?.ventasColectivas ?? []).map((venta) => ({
        ...venta,
        clave: `colectiva-${venta.ventaId}`,
        individual: false as const,
        referencia: `${venta.cantidad} cabezas`,
      })),
    ].filter((venta) => (centavos(venta.pendiente) ?? 0) > 0),
    [ventas]
  );

  const ventaSeleccionada = pendientes.find(
    (venta) => venta.clave === seleccionVenta
  );
  const cobrosDelPeriodo = [
    ...(ventas?.cobros ?? []).map((cobro) => ({ ...cobro, clave: `detalle-${cobro.id}` })),
    ...(ventas?.cobrosColectivos ?? []).map((cobro) => ({ ...cobro, clave: `colectivo-${cobro.id}` })),
  ].sort((a, b) => b.fecha.localeCompare(a.fecha));

  const centavosExtras = adicionales.reduce(
    (total, item) =>
      total + (centavos(item.total) ?? 0),
    0
  );

  const centavosCobros =
    centavos(ventas?.cobradoPeriodo ?? "") ?? 0;

  const totalIngresado =
    centavosExtras + centavosCobros;

  // Total calculado sin errores de punto flotante.
  const totalSubproducto = useMemo(() => {
    const cant = milesimas(cantidad);
    const precio = centavos(precioUnitario);

    if (
      cant === null ||
      precio === null ||
      cant <= 0 ||
      precio <= 0
    ) {
      return null;
    }

    return Math.floor(
      (cant * precio + 500) / 1000
    );
  }, [cantidad, precioUnitario]);

  function abrirFormulario() {
    setCategoria("SUBPRODUCTOS");
    setSeleccionVenta("");
    setConcepto("");
    setCantidad("");
    setUnidad("KG");
    setPrecioUnitario("");
    setMonto("");
    setMedio("EFECTIVO");
    setFecha(fechaBolivia());
    setObservacion("");
    setErrorFormulario("");
    setAbierto(true);
  }

  // ==========================================
  // REGISTRAR INGRESO
  // ==========================================

  async function guardar(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando) return;

    setErrorFormulario("");

    if (!fecha || fecha > fechaBolivia()) {
      setErrorFormulario(
        "Selecciona una fecha válida, no futura."
      );
      return;
    }

    setGuardando(true);

    try {
      let respuestaGuardado: {
        exito: boolean;
        mensaje: string;
      };

      if (categoria === "GANADO") {
        if (!ventaSeleccionada) {
          throw new Error(
            "Selecciona una venta pendiente."
          );
        }

        const importe = centavos(monto);

        const saldo = centavos(
          ventaSeleccionada.pendiente
        );

        if (
          importe === null ||
          importe <= 0 ||
          saldo === null ||
          importe > saldo
        ) {
          throw new Error(
            "El abono debe ser positivo y no " +
            "superar el saldo pendiente."
          );
        }

        if (fecha < ventaSeleccionada.fechaVenta) {
          throw new Error("La fecha de cobro no puede ser anterior a la venta.");
        }

        const individual = ventaSeleccionada.individual;
        const resultado = await graphql<{ cobro: ResultadoCobro }>(
          individual ? MUTACION_COBRO : MUTACION_COBRO_COLECTIVO,
          {
            loteId: String(loteId),
            ...(individual
              ? { detalleId: ventaSeleccionada.detalleId }
              : { ventaId: ventaSeleccionada.ventaId }),
            fecha,
            monto: (importe / 100).toFixed(2),
            medio,
            observacion: observacion.trim(),
          }
        );

        respuestaGuardado = resultado.cobro;
      } else {
        if (!concepto.trim()) {
          throw new Error(
            "Ingresa el concepto del ingreso."
          );
        }

        let cantidadFinal: string;
        let unidadFinal: string;
        let precioFinal: string;

        if (categoria === "SUBPRODUCTOS") {
          const cant = milesimas(cantidad);
          const precio = centavos(precioUnitario);

          if (
            cant === null ||
            cant <= 0 ||
            precio === null ||
            precio <= 0
          ) {
            throw new Error(
              "Ingresa peso y precio válidos."
            );
          }

          if (
            totalSubproducto === null ||
            totalSubproducto <= 0
          ) {
            throw new Error(
              "El total debe ser mayor a cero."
            );
          }

          cantidadFinal =
            (cant / 1000).toFixed(3);

          unidadFinal = unidad;

          precioFinal =
            (precio / 100).toFixed(2);
        } else {
          const importe = centavos(monto);

          if (importe === null || importe <= 0) {
            throw new Error(
              "Ingresa un importe válido."
            );
          }

          cantidadFinal = "1.000";
          unidadFinal = "UNIDAD";
          precioFinal =
            (importe / 100).toFixed(2);
        }

        const resultado = await graphql<{
          registrarIngresoAdicionalLoteV2: {
            exito: boolean;
            mensaje: string;
            ingresoId: string | null;
          };
        }>(
          MUTACION_ADICIONAL,
          {
            datos: {
              loteId: String(loteId),
              categoria,
              concepto: concepto.trim(),
              cantidad: cantidadFinal,
              unidad: unidadFinal,
              precioUnitario: precioFinal,
              fecha,
              observacion: observacion.trim(),
            },
          }
        );

        respuestaGuardado =
          resultado.registrarIngresoAdicionalLoteV2;
      }

      if (!respuestaGuardado.exito) {
        throw new Error(
          respuestaGuardado.mensaje ||
          "No se pudo guardar el ingreso."
        );
      }

      setAbierto(false);
      setMensaje(respuestaGuardado.mensaje);
      if (!inicio || fecha < inicio) setInicio(fecha);
      if (!fin || fecha > fin) setFin(fecha);
      setRecarga((anterior) => anterior + 1);
    } catch (fallo) {
      setErrorFormulario(
        fallo instanceof Error
          ? fallo.message
          : "No se pudo registrar el ingreso."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ==========================================
  // EXPORTAR INGRESOS EN CSV
  // ==========================================

  function exportarCsv() {
    const escapar = (texto: string) => {
      const seguro = /^[=+\-@\t\r]/.test(texto)
        ? `'${texto}`
        : texto;

      return `"${seguro.replace(/"/g, '""')}"`;
    };

    const filas = [
      ["Tipo", "Fecha", "Concepto", "Monto Bs"],
      ...cobrosDelPeriodo.map((cobro) => [
        "Cobro de venta",
        cobro.fecha,
        `Venta ${cobro.numeroVenta}`,
        cobro.monto,
      ]),
      ...adicionales.map((ingreso) => [
        ingreso.categoria,
        ingreso.fecha,
        ingreso.concepto,
        ingreso.total,
      ]),
    ];

    const contenido =
      "\uFEFF" +
      filas
        .map((fila) =>
          fila.map(escapar).join(";")
        )
        .join("\r\n");

    const url = URL.createObjectURL(
      new Blob([contenido], {
        type: "text/csv;charset=utf-8",
      })
    );

    const enlace = document.createElement("a");

    enlace.href = url;
    enlace.download =
      `ingresos-lote-${loteId}.csv`;

    enlace.click();
    URL.revokeObjectURL(url);
  }

  const campo =
    "w-full rounded-2xl border border-slate-200 " +
    "bg-[#f5f6f8] p-4 text-base text-slate-900 " +
    "outline-none focus:border-[#1c2c50] " +
    "focus:ring-2 focus:ring-slate-200";

  return (
    <div className="space-y-5 px-4 py-6 pb-12 sm:px-6">
      {/* ENCABEZADO */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold">
            Ingresos del lote
          </h2>

          <p className="text-sm text-slate-500">
            Cobros de ventas e ingresos adicionales
          </p>
        </div>

        <button
          type="button"
          onClick={abrirFormulario}
          className="flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-bold"
        >
          <Plus size={20} />
          Nuevo ingreso
        </button>
      </div>

      {/* BALANCE DEL PERÍODO */}
      <section className="rounded-3xl bg-[#1c2c50] p-6 text-white">
        <p className="text-sm text-slate-200">
          Entradas de dinero del período
        </p>

        <p className="mt-2 text-3xl font-extrabold">
          {cargando || errorVentas || errorExtras
            ? "—"
            : formatoBs(totalIngresado / 100)}
        </p>

        <p className="mt-2 text-xs text-slate-300">
          Cobros de ventas + ingresos adicionales
        </p>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white p-4">
          <p className="text-sm text-slate-500">Ventas confirmadas del período</p>
          <p className="mt-2 text-xl font-extrabold text-slate-900">
            {ventas ? dinero(ventas.vendidoPeriodo) : "—"}
          </p>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <p className="text-sm text-slate-500">Saldo pendiente de cobro</p>
          <p className="mt-2 text-xl font-extrabold text-slate-900">
            {ventas ? dinero(ventas.pendienteActual) : "—"}
          </p>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <p className="text-sm text-slate-500">
            Cobros del período
          </p>

          <p className="mt-2 text-xl font-extrabold text-emerald-700">
            {ventas
              ? dinero(ventas.cobradoPeriodo)
              : "—"}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-4">
          <p className="text-sm text-slate-500">
            Ingresos adicionales
          </p>

          <p className="mt-2 text-xl font-extrabold text-emerald-700">
            {errorExtras || cargando
              ? "—"
              : formatoBs(centavosExtras / 100)}
          </p>
        </div>
      </div>

      {/* FECHAS */}
      <div className="grid grid-cols-2 gap-3">
        <label className="text-sm font-semibold">
          Desde
          <input
            type="date"
            value={inicio}
            max={hoy}
            onChange={(evento) =>
              setInicio(evento.target.value)
            }
            className={`${campo} mt-2`}
          />
        </label>

        <label className="text-sm font-semibold">
          Hasta
          <input
            type="date"
            value={fin}
            max={hoy}
            onChange={(evento) =>
              setFin(evento.target.value)
            }
            className={`${campo} mt-2`}
          />
        </label>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          disabled={cargando}
          onClick={() =>
            setRecarga((anterior) => anterior + 1)
          }
          className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-semibold disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={
              cargando ? "animate-spin" : ""
            }
          />
          Actualizar
        </button>

        <button
          type="button"
          disabled={
            cargando ||
            Boolean(errorVentas) ||
            Boolean(errorExtras)
          }
          onClick={exportarCsv}
          className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-semibold disabled:opacity-50"
        >
          <Download size={17} />
          CSV
        </button>
      </div>

      {mensaje && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
        >
          <CheckCircle2 size={18} />
          {mensaje}
        </p>
      )}

      {[errorVentas, errorExtras]
        .filter(Boolean)
        .map((error) => (
          <p
            key={error}
            role="alert"
            className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={18} />
            {error}
          </p>
        ))}

      {cargando ? (
        <p className="flex items-center gap-2 text-sm text-slate-500">
          <LoaderCircle
            size={20}
            className="animate-spin"
          />
          Consultando ingresos...
        </p>
      ) : (
        <>
          {/* INGRESOS EXTRA */}
          <section className="space-y-3">
            <h3 className="text-lg font-extrabold">
              Subproductos y otros ingresos
            </h3>

            {adicionales.length === 0 ? (
              <div className="rounded-2xl bg-white p-8 text-center text-slate-500">
                Sin ingresos adicionales en este período.
              </div>
            ) : (
              adicionales.map((ingreso) => (
                <article
                  key={ingreso.id}
                  className="rounded-2xl bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold">
                        {ingreso.concepto}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {ingreso.categoria === "SUBPRODUCTOS"
                          ? "Subproductos"
                          : "Otros"}
                        {" · "}
                        {ingreso.fecha}
                      </p>

                      {ingreso.categoria === "SUBPRODUCTOS" && (
                        <p className="mt-1 text-xs text-slate-500">
                          {ingreso.cantidad} {ingreso.unidad}
                          {" × "}
                          {dinero(ingreso.precioUnitario)}
                        </p>
                      )}

                      {ingreso.observacion && (
                        <p className="mt-2 text-sm text-slate-600">
                          {ingreso.observacion}
                        </p>
                      )}
                    </div>

                    <strong className="text-emerald-700">
                      {dinero(ingreso.total)}
                    </strong>
                  </div>
                </article>
              ))
            )}
          </section>

          {/* COBROS DE VENTAS */}
          <section className="space-y-3">
            <h3 className="text-lg font-extrabold">
              Cobros de ventas
            </h3>

            {cobrosDelPeriodo.length === 0 ? (
              <div className="rounded-2xl bg-white p-8 text-center text-slate-500">
                Sin cobros en este período.
              </div>
            ) : (
              cobrosDelPeriodo.map((cobro) => (
                <article
                  key={cobro.clave}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm"
                >
                  <div>
                    <p className="font-bold">
                      Venta {cobro.numeroVenta}
                    </p>

                    <p className="text-xs text-slate-500">
                      {cobro.fecha}
                      {" · "}
                      {cobro.medio}
                    </p>
                  </div>

                  <strong className="text-emerald-700">
                    {dinero(cobro.monto)}
                  </strong>
                </article>
              ))
            )}
          </section>
        </>
      )}

      {/* FORMULARIO EMERGENTE */}
      {abierto && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-5">

          <button
            type="button"
            aria-label="Cerrar formulario"
            onClick={() => {
              if (!guardando) setAbierto(false);
            }}
            className="absolute inset-0"
          />

          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-nuevo-ingreso"
            className="relative z-10 flex max-h-[95vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[36px] bg-white shadow-2xl sm:rounded-3xl"
          >
            {/* CABECERA */}
            <div className="border-b px-5 pb-5 pt-4">
              <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-slate-300 sm:hidden" />

              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-600">
                  <PiggyBank size={28} />
                </div>

                <div className="flex-1">
                  <h2
                    id="titulo-nuevo-ingreso"
                    className="text-2xl font-extrabold"
                  >
                    Nuevo Ingreso
                  </h2>

                  <p className="text-sm text-slate-500">
                    Registra subproductos y otros ingresos
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Cerrar"
                  disabled={guardando}
                  onClick={() => setAbierto(false)}
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            <form
              onSubmit={(evento) =>
                void guardar(evento)
              }
              className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5"
            >

              {/* CATEGORÍAS */}
              <section className="space-y-3">
                <h3 className="border-l-4 border-[#1c2c50] pl-3 font-bold">
                  Categoría
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  {([
                    ["GANADO", "Cobro de venta", Banknote],
                    [
                      "SUBPRODUCTOS",
                      "Subproductos",
                      Package,
                    ],
                    [
                      "OTROS",
                      "Otros ingresos",
                      MoreHorizontal,
                    ],
                  ] as const).map(
                    ([id, nombre, Icono]) => (
                      <button
                        key={id}
                        type="button"
                        disabled={guardando}
                        onClick={() => {
                          setCategoria(id);
                          setErrorFormulario("");
                        }}
                        className={`flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border-2 p-2 text-xs ${
                          categoria === id
                            ? "border-[#1c2c50] bg-slate-100 font-bold text-[#1c2c50]"
                            : "border-slate-200 bg-[#f5f6f8] text-slate-500"
                        }`}
                      >
                        <Icono size={24} />
                        {nombre}
                      </button>
                    )
                  )}
                </div>
              </section>



              {/* CAMPOS PARA VENTA */}
              {categoria === "GANADO" && (
                <section className="space-y-3">
                  <p className="text-sm text-slate-600">
                    Registra un abono de una venta existente.
                    No se crea una segunda venta.
                  </p>

                  <select
                    required
                    value={seleccionVenta}
                    disabled={
                      cargando ||
                      Boolean(errorVentas) ||
                      pendientes.length === 0 ||
                      guardando
                    }
                    onChange={(evento) => {
                      setSeleccionVenta(evento.target.value);
                      setMonto("");
                    }}
                    className={`${campo} disabled:cursor-not-allowed disabled:opacity-60`}
                  >
                    <option value="">
                      Seleccionar venta pendiente
                    </option>

                    {pendientes.map((venta) => (
                      <option
                        key={venta.clave}
                        value={venta.clave}
                      >
                        {venta.numeroVenta}
                        {" · "}
                        {venta.referencia}
                        {" · "}
                        {dinero(venta.pendiente)}
                      </option>
                    ))}
                  </select>

                  {ventaSeleccionada && (
                    <p className="text-sm text-orange-700">
                      Pendiente:{" "}
                      <strong>
                        {dinero(
                          ventaSeleccionada.pendiente
                        )}
                      </strong>
                    </p>
                  )}

                  <input
                    required
                    inputMode="decimal"
                    placeholder="Monto del abono (Bs)"
                    value={monto}
                    disabled={
                      !ventaSeleccionada || guardando
                    }
                    onChange={(evento) =>
                      setMonto(evento.target.value)
                    }
                    className={`${campo} disabled:cursor-not-allowed disabled:opacity-60`}
                  />

                  <select
                    value={medio}
                    onChange={(evento) =>
                      setMedio(evento.target.value)
                    }
                    className={campo}
                  >
                    <option value="EFECTIVO">
                      Efectivo
                    </option>
                    <option value="QR">QR</option>
                    <option value="TRANSFERENCIA">
                      Transferencia
                    </option>
                    <option value="OTRO">Otro</option>
                  </select>

                  {cargando && (
                    <p
                      role="status"
                      className="text-sm text-slate-500"
                    >
                      Consultando ventas pendientes...
                    </p>
                  )}

                  {!cargando && errorVentas && (
                    <p
                      role="alert"
                      className="text-sm text-red-700"
                    >
                      No se pudo cargar la información
                      de ventas. Utilizá Actualizar
                      para volver a consultar.
                    </p>
                  )}

                  {!cargando &&
                    !errorVentas &&
                    ventas !== null &&
                    pendientes.length === 0 && (
                      <Link
                        to={`/lotes/${loteId}?tab=ventas`}
                        className="block text-sm font-semibold text-emerald-700 underline"
                      >
                        No hay ventas individuales con
                        saldo pendiente. Ir a Ventas
                      </Link>
                    )}
                </section>
              )}

              {/* SUBPRODUCTOS */}
              {categoria === "SUBPRODUCTOS" && (
                <section className="space-y-3">
                  <input
                    required
                    maxLength={160}
                    placeholder="Nombre del subproducto"
                    value={concepto}
                    onChange={(evento) =>
                      setConcepto(evento.target.value)
                    }
                    className={campo}
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      required
                      inputMode="decimal"
                      placeholder="Peso"
                      value={cantidad}
                      onChange={(evento) =>
                        setCantidad(evento.target.value)
                      }
                      className={campo}
                    />

                    <select
                      value={unidad}
                      onChange={(evento) =>
                        setUnidad(evento.target.value)
                      }
                      className={campo}
                    >
                      <option value="KG">
                        Kilogramos
                      </option>
                      <option value="LB">
                        Libras
                      </option>
                    </select>
                  </div>

                  <input
                    required
                    inputMode="decimal"
                    placeholder={`Precio por ${
                      unidad === "KG" ? "kg" : "libra"
                    } (Bs)`}
                    value={precioUnitario}
                    onChange={(evento) =>
                      setPrecioUnitario(
                        evento.target.value
                      )
                    }
                    className={campo}
                  />

                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-sm text-slate-500">
                      Total calculado
                    </p>

                    <p className="mt-1 text-xl font-extrabold">
                      {totalSubproducto === null
                        ? "Bs —"
                        : formatoBs(
                            totalSubproducto / 100
                          )}
                    </p>
                  </div>
                </section>
              )}

              {/* OTROS INGRESOS */}
              {categoria === "OTROS" && (
                <section className="space-y-3">
                  <input
                    required
                    maxLength={160}
                    placeholder="Concepto del ingreso"
                    value={concepto}
                    onChange={(evento) =>
                      setConcepto(evento.target.value)
                    }
                    className={campo}
                  />

                  <input
                    required
                    inputMode="decimal"
                    placeholder="Importe total (Bs)"
                    value={monto}
                    onChange={(evento) =>
                      setMonto(evento.target.value)
                    }
                    className={campo}
                  />
                </section>
              )}

              {/* FECHA */}
              <label className="block space-y-2">
                <span className="flex items-center gap-2 text-sm font-bold">
                  <CalendarDays size={18} />
                  Fecha
                </span>

                <input
                  type="date"
                  required
                  max={fechaBolivia()}
                  min={categoria === "GANADO" ? ventaSeleccionada?.fechaVenta : undefined}
                  value={fecha}
                  onChange={(evento) =>
                    setFecha(evento.target.value)
                  }
                  className={campo}
                />
              </label>

              {/* OBSERVACIÓN */}
              <textarea
                rows={3}
                maxLength={1500}
                placeholder="Descripción u observación (opcional)"
                value={observacion}
                onChange={(evento) =>
                  setObservacion(evento.target.value)
                }
                className={campo}
              />

              {errorFormulario && (
                <p
                  role="alert"
                  className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700"
                >
                  <AlertCircle size={18} />
                  {errorFormulario}
                </p>
              )}

              <button
                type="submit"
                disabled={
                  guardando ||
                  (categoria === "GANADO" &&
                    (
                      cargando ||
                      Boolean(errorVentas) ||
                      !ventaSeleccionada
                    ))
                }
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] px-4 py-4 font-extrabold text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {guardando ? (
                  <LoaderCircle
                    size={20}
                    className="animate-spin"
                  />
                ) : (
                  <Plus size={20} />
                )}

                {guardando
                  ? "Guardando..."
                  : "Agregar ingreso"}
              </button>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
