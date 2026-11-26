
import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";

import {
  CalendarDays,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  FileSpreadsheet,
  LoaderCircle,
  Plus,
  Printer,
  RefreshCw,
  Scale,
  Weight,
  X,
} from "lucide-react";

import { agregarNavegacionImpresion } from "./navegacionImpresion";

type Props = {
  loteId: number;
};

type Metodo = "promedio" | "individual";

type Bovino = {
  id: string;
  codigo: string;
  nombre: string;
};

type PesajeIndividual = {
  id: string;
  ganadoId: string;
  ganadoCodigo: string;
  ganadoNombre: string;
  peso: string;
  fechaPesaje: string;
  observacion: string | null;
};

type PesajeGrupal = {
  id: string;
  cantidadBovinos: number;
  pesoPromedioKg: string;
  fechaPesaje: string;
  observacion: string;
};

type ResultadoConsulta = {
  animalesLotePesosV2: Bovino[];
  pesajesLoteV2: PesajeIndividual[];
  pesajesGrupalesLoteV2: PesajeGrupal[];
};

type ResultadoGuardar = {
  exito: boolean;
  mensaje: string;
  pesajeId?: string | null;
};

type Respuesta<T> = {
  data?: T | null;
  errors?: {
    message: string;
  }[];
};

const API = "";

// ============================================
// CONSULTAR PESAJE INDIVIDUAL Y GRUPAL
// ============================================

const CONSULTA = `
  query PesosLote($loteId: ID!) {
    animalesLotePesosV2(loteId: $loteId) {
      id
      codigo
      nombre
    }

    pesajesLoteV2(loteId: $loteId) {
      id
      ganadoId
      ganadoCodigo
      ganadoNombre
      peso
      fechaPesaje
      observacion
    }

    pesajesGrupalesLoteV2(loteId: $loteId) {
      id
      cantidadBovinos
      pesoPromedioKg
      fechaPesaje
      observacion
    }
  }
`;

// ============================================
// REGISTRO INDIVIDUAL EXISTENTE
// ============================================

const GUARDAR_INDIVIDUAL = `
  mutation RegistrarPesoIndividual(
    $loteId: ID!
    $ganadoId: ID!
    $peso: String!
    $fecha: Date!
    $observacion: String!
  ) {
    registrarPesajeV2(
      loteId: $loteId
      ganadoId: $ganadoId
      peso: $peso
      fechaPesaje: $fecha
      observacion: $observacion
    ) {
      exito
      mensaje
      pesajeId
    }
  }
`;

// ============================================
// REGISTRO GRUPAL
// ============================================

const GUARDAR_GRUPAL = `
  mutation RegistrarPesoGrupal(
    $loteId: ID!
    $cantidad: Int!
    $peso: String!
    $fecha: Date!
    $observacion: String!
  ) {
    registrarPesajeGrupalLoteV2(
      loteId: $loteId
      cantidadBovinos: $cantidad
      pesoPromedioKg: $peso
      fechaPesaje: $fecha
      observacion: $observacion
    ) {
      exito
      mensaje
      pesajeId
    }
  }
`;

// ============================================
// FECHA ACTUAL EN BOLIVIA
// ============================================

function hoyBolivia(): string {
  const valores = new Intl.DateTimeFormat(
    "en-US",
    {
      timeZone: "America/La_Paz",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }
  ).formatToParts(new Date());

  const buscar = (tipo: string) =>
    valores.find(
      (parte) => parte.type === tipo
    )?.value ?? "";

  return [
    buscar("year"),
    buscar("month"),
    buscar("day"),
  ].join("-");
}

// ============================================
// AUTENTICACIÓN Y GRAPHQL
// ============================================

function cookie(nombre: string): string {
  const valor = document.cookie
    .split(";")
    .map((parte) => parte.trim())
    .find(
      (parte) =>
        parte.startsWith(`${nombre}=`)
    );

  return valor
    ? decodeURIComponent(
        valor.slice(nombre.length + 1)
      )
    : "";
}

async function graphql<T>(
  consulta: string,
  variables: Record<string, unknown>,
  signal?: AbortSignal
): Promise<T> {
  const csrf = await fetch(
    `${API}/api/auth/csrf/`,
    {
      credentials: "include",
      signal,
    }
  );

  if (!csrf.ok) {
    throw new Error(
      "No se pudo preparar la sesión administrativa."
    );
  }

  const datosCsrf = (await csrf.json()) as {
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
      "No se encontró el token de seguridad CSRF."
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
        query: consulta,
        variables,
      }),
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      `Error HTTP ${respuesta.status} al consultar pesajes.`
    );
  }

  const texto = await respuesta.text();

  let resultado: Respuesta<T>;

  try {
    resultado = JSON.parse(texto) as Respuesta<T>;
  } catch {
    throw new Error(
      "El servidor devolvió HTML en lugar de JSON. " +
      "Comprueba Django en el puerto 8000."
    );
  }

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors
        .map((error) => error.message)
        .join("; ")
    );
  }

  if (!resultado.data) {
    throw new Error(
      "GraphQL no devolvió los datos de pesaje."
    );
  }

  return resultado.data;
}

// ============================================
// VALIDACIONES
// ============================================

function pesoValido(
  valor: string
): string | null {
  const texto = valor
    .trim()
    .replace(",", ".");

  if (
    !/^\d{1,8}(?:\.\d{1,2})?$/.test(texto)
  ) {
    return null;
  }

  const numero = Number(texto);

  return Number.isFinite(numero) &&
    numero > 0 &&
    numero <= 99999999.99
    ? numero.toFixed(2)
    : null;
}

function kg(valor: string): string {
  const numero = Number(valor);

  return Number.isFinite(numero)
    ? `${numero.toLocaleString(
        "es-BO",
        {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }
      )} kg`
    : "—";
}

// ============================================
// COMPONENTE PRINCIPAL
// ============================================

export default function ControlPesosV2({
  loteId,
}: Props) {
  const [datos, setDatos] =
    useState<ResultadoConsulta | null>(null);

  const [cargando, setCargando] =
    useState(true);

  const [guardando, setGuardando] =
    useState(false);

  const [error, setError] = useState("");

  const [errorFormulario, setErrorFormulario] =
    useState("");

  const [mensaje, setMensaje] =
    useState("");

  const [recarga, setRecarga] =
    useState(0);

  const [abierto, setAbierto] =
    useState(false);

  const [tablaAbierta, setTablaAbierta] =
    useState(false);

  const [metodo, setMetodo] =
    useState<Metodo>("promedio");

  const [ganadoId, setGanadoId] =
    useState("");

  const [cantidad, setCantidad] =
    useState("");

  const [peso, setPeso] =
    useState("");

  const [fecha, setFecha] =
    useState(hoyBolivia());

  const [observacion, setObservacion] =
    useState("");

  // ==========================================
  // CONSULTAR HISTORIAL
  // ==========================================

  useEffect(() => {
    const controlador =
      new AbortController();

    async function cargar() {
      setCargando(true);
      setError("");

      try {
        if (
          !Number.isSafeInteger(loteId) ||
          loteId <= 0
        ) {
          throw new Error(
            "El lote seleccionado no es válido."
          );
        }

        const resultado =
          await graphql<ResultadoConsulta>(
            CONSULTA,
            {
              loteId: String(loteId),
            },
            controlador.signal
          );

        if (!controlador.signal.aborted) {
          if (
            !Array.isArray(
              resultado.animalesLotePesosV2
            ) ||
            !Array.isArray(
              resultado.pesajesLoteV2
            ) ||
            !Array.isArray(
              resultado.pesajesGrupalesLoteV2
            )
          ) {
            throw new Error(
              "El backend no devolvió los tres historiales de pesaje."
            );
          }

          setDatos(resultado);
        }
      } catch (fallo) {
        if (!controlador.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudieron cargar los pesajes."
          );
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargar();

    return () => controlador.abort();
  }, [loteId, recarga]);

  // ==========================================
  // HISTORIAL UNIFICADO PARA VISUALIZACIÓN
  // ==========================================

  const historial = useMemo(() => {
    if (!datos) return [];

    return [
      ...datos.pesajesGrupalesLoteV2.map(
        (registro) => ({
          clave: `G-${registro.id}`,
          fecha: registro.fechaPesaje,
          clase: "Promedio grupal",
          detalle:
            `Muestra de ${registro.cantidadBovinos} bovinos`,
          peso: registro.pesoPromedioKg,
          observacion:
            registro.observacion || "",
        })
      ),

      ...datos.pesajesLoteV2.map(
        (registro) => ({
          clave: `I-${registro.id}`,
          fecha: registro.fechaPesaje,
          clase: "Individual",
          detalle:
            `${registro.ganadoCodigo} · ${registro.ganadoNombre}`,
          peso: registro.peso,
          observacion:
            registro.observacion || "",
        })
      ),
    ].sort(
      (a, b) =>
        b.fecha.localeCompare(a.fecha) ||
        b.clave.localeCompare(a.clave)
    );
  }, [datos]);

  // ==========================================
  // ABRIR FORMULARIO
  // ==========================================

  function abrirFormulario() {
    setMetodo("promedio");
    setGanadoId("");
    setCantidad("");
    setPeso("");
    setFecha(hoyBolivia());
    setObservacion("");
    setErrorFormulario("");
    setAbierto(true);
  }

  // ==========================================
  // GUARDAR PESAJE
  // ==========================================

  async function guardar(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando) return;

    setErrorFormulario("");
    setMensaje("");

    const pesoKg = pesoValido(peso);

    if (!pesoKg) {
      setErrorFormulario(
        "Introduce un peso en kg mayor que cero, " +
        "con hasta dos decimales."
      );
      return;
    }

    if (!fecha || fecha > hoyBolivia()) {
      setErrorFormulario(
        "Selecciona una fecha válida, no futura."
      );
      return;
    }

    let consulta = GUARDAR_GRUPAL;

    const variables: Record<string, unknown> = {
      loteId: String(loteId),
      peso: pesoKg,
      fecha,
      observacion: observacion.trim(),
    };

    if (metodo === "promedio") {
      const cantidadNumero =
        Number(cantidad);

      if (
        !/^\d+$/.test(cantidad.trim()) ||
        !Number.isSafeInteger(
          cantidadNumero
        ) ||
        cantidadNumero <= 0
      ) {
        setErrorFormulario(
          "Indica cuántos bovinos integran " +
          "la muestra de pesaje."
        );
        return;
      }

      variables.cantidad = cantidadNumero;
    } else {
      if (
        !ganadoId ||
        !datos?.animalesLotePesosV2.some(
          (animal) =>
            animal.id === ganadoId
        )
      ) {
        setErrorFormulario(
          "Selecciona un bovino registrado " +
          "en este lote."
        );
        return;
      }

      variables.ganadoId = ganadoId;
      consulta = GUARDAR_INDIVIDUAL;
    }

    setGuardando(true);

    try {
      const resultado =
        metodo === "promedio"
          ? (
              await graphql<{
                registrarPesajeGrupalLoteV2:
                  ResultadoGuardar;
              }>(consulta, variables)
            ).registrarPesajeGrupalLoteV2
          : (
              await graphql<{
                registrarPesajeV2:
                  ResultadoGuardar;
              }>(consulta, variables)
            ).registrarPesajeV2;

      if (!resultado.exito) {
        throw new Error(
          resultado.mensaje ||
          "No se pudo guardar el pesaje."
        );
      }

      setAbierto(false);

      setMensaje(
        resultado.mensaje ||
        "Pesaje registrado correctamente."
      );

      setRecarga(
        (anterior) => anterior + 1
      );
    } catch (fallo) {
      setErrorFormulario(
        fallo instanceof Error
          ? fallo.message
          : "No se pudo registrar el pesaje."
      );
    } finally {
      setGuardando(false);
    }
  }
  // ==========================================
  // EXPORTAR HISTORIAL DE PESOS A EXCEL (CSV)
  // ==========================================

  function exportarHistorialCSV() {
    if (historial.length === 0) {
      setMensaje("No hay pesajes para exportar.");
      return;
    }

    function escaparCSV(valor: unknown): string {
      let texto = String(valor ?? "");

      // Evitar que Excel interprete textos como fórmulas
      if (/^\s*[=+\-@]/.test(texto)) {
        texto = "'" + texto;
      }

      return `"${texto.replace(/"/g, '""')}"`;
    }

    const encabezados = [
      "Fecha",
      "Tipo de pesaje",
      "Bovino / Muestra",
      "Peso (kg)",
      "Observación",
    ];

    const filas = historial.map((registro) => [
      registro.fecha,
      registro.clase,
      registro.detalle,
      registro.peso,
      registro.observacion,
    ]);

    const contenido =
      "\uFEFFsep=;\r\n" +
      [encabezados, ...filas]
        .map((fila) =>
          fila.map(escaparCSV).join(";")
        )
        .join("\r\n");

    const archivo = new Blob([contenido], {
      type: "text/csv;charset=utf-8",
    });

    const url = URL.createObjectURL(archivo);

    const enlace = document.createElement("a");
    enlace.href = url;

    enlace.download =
      `BoviMec_Pesos_Lote_${loteId}_` +
      `${hoyBolivia()}.csv`;

    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  // ==========================================
  // IMPRIMIR HISTORIAL / GUARDAR COMO PDF
  // ==========================================

  function imprimirHistorial() {
    if (historial.length === 0) {
      setMensaje("Todavía no hay pesajes para imprimir.");
      return;
    }

    const ventana = window.open("", "_blank");

    if (!ventana) {
      setMensaje(
        "Permití las ventanas emergentes para imprimir el historial."
      );
      return;
    }

    const doc = ventana.document;
    doc.title = `BoviMec - Pesajes lote ${loteId}`;

    const estilo = doc.createElement("style");
    estilo.textContent = `
      body { font: 14px Arial, sans-serif; margin: 28px; color: #1c2c50; }
      h1 { font-size: 22px; }
      table { width: 100%; border-collapse: collapse; }
      th, td { padding: 9px; border: 1px solid #cbd5e1; text-align: left; }
      th { background: #1c2c50; color: white; }
      tr:nth-child(even) { background: #eff6ff; }
    `;
    doc.head.appendChild(estilo);

    const titulo = doc.createElement("h1");
    titulo.textContent = "BoviMec-V2 · Historial de pesos";
    doc.body.appendChild(titulo);

    const detalle = doc.createElement("p");
    detalle.textContent = `Lote ${loteId} · Fecha: ${hoyBolivia()}`;
    doc.body.appendChild(detalle);

    const tabla = doc.createElement("table");
    const cabecera = doc.createElement("thead");
    const cuerpo = doc.createElement("tbody");

    const encabezados = [
      "Fecha",
      "Tipo",
      "Bovino o muestra",
      "Peso",
      "Observación",
    ];

    const filaCabecera = doc.createElement("tr");

    encabezados.forEach((texto) => {
      const th = doc.createElement("th");
      th.textContent = texto;
      filaCabecera.appendChild(th);
    });

    cabecera.appendChild(filaCabecera);

    historial.forEach((registro) => {
      const tr = doc.createElement("tr");

      const valores = [
        registro.fecha,
        registro.clase,
        registro.detalle,
        kg(registro.peso),
        registro.observacion,
      ];

      valores.forEach((texto) => {
        const td = doc.createElement("td");
        td.textContent = texto;
        tr.appendChild(td);
      });

      cuerpo.appendChild(tr);
    });

    tabla.appendChild(cabecera);
    tabla.appendChild(cuerpo);
    doc.body.appendChild(tabla);

    agregarNavegacionImpresion(ventana, window.location.href, "Volver a pesos");
    ventana.focus();
  }


  const claseCampo =
    "w-full rounded-2xl border border-slate-200 " +
    "bg-[#f5f6f8] px-4 py-4 text-base outline-none " +
    "focus:border-[#1c2c50] focus:ring-2 focus:ring-blue-100";

  // ==========================================
  // INTERFAZ
  // ==========================================

  return (
    <section className="space-y-6 bg-[#f3f4f7] px-4 py-6 pb-12 sm:px-6">

      {/* TABLA DE PESO IDEAL */}
      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
        <button
          type="button"
          onClick={() =>
            setTablaAbierta(
              (valor) => !valor
            )
          }
          className="flex w-full items-center justify-between p-6 text-left"
        >
          <span className="flex items-center gap-3 text-lg font-bold text-slate-900">
            <ClipboardList
              className="text-sky-600"
              size={24}
            />

            Tabla de Peso Ideal
          </span>

          {tablaAbierta ? (
            <ChevronUp size={23} />
          ) : (
            <ChevronDown size={23} />
          )}
        </button>

        {tablaAbierta && (
          <div className="overflow-x-auto border-t border-slate-100">
            <table className="w-full text-center text-sm">
              <thead className="bg-[#1c2c50] text-white">
                <tr>
                  <th className="p-4">
                    Edad
                  </th>

                  <th className="p-4">
                    Machos (kg)
                  </th>

                  <th className="p-4">
                    Hembras (kg)
                  </th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td
                    colSpan={3}
                    className="p-6 text-slate-500"
                  >
                    Sin tabla de referencia configurada.
                    Los pesos objetivo deben definirse
                    por raza, edad y sistema productivo.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* HISTORIAL Y REGISTRO */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-bold text-slate-900">
          Historial de pesos
        </h3>

        <div className="flex items-center gap-2">
          <button
  type="button"
  onClick={exportarHistorialCSV}
  disabled={cargando || historial.length === 0}
  title="Exportar historial a Excel"
  className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-3 font-semibold text-emerald-700 shadow-sm disabled:opacity-40"
>
  <FileSpreadsheet size={20} />
  <span className="hidden sm:inline">
    Excel
  </span>
</button>
<button
  type="button"
  onClick={imprimirHistorial}
  disabled={cargando || historial.length === 0}
  title="Imprimir o guardar como PDF"
  className="flex items-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 disabled:opacity-40"
>
  <Printer size={19} />
  PDF
</button>
          <button
            type="button"
            title="Actualizar"
            aria-label="Actualizar historial"
            disabled={cargando}
            onClick={() =>
              setRecarga(
                (anterior) => anterior + 1
              )
            }
            className="rounded-xl border border-slate-200 bg-white p-3 disabled:opacity-50"
          >
            <RefreshCw
              size={18}
              className={
                cargando
                  ? "animate-spin"
                  : ""
              }
            />
          </button>

          <button
            type="button"
            onClick={abrirFormulario}
            className="flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-bold text-slate-950"
          >
            <Plus size={22} />
            Registrar
          </button>
        </div>
      </div>

      {mensaje && (
        <p
          role="status"
          className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          {mensaje}
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {cargando ? (
        <p className="flex items-center justify-center gap-2 p-10 text-slate-500">
          <LoaderCircle
            size={21}
            className="animate-spin"
          />

          Consultando pesajes...
        </p>
      ) : !error && historial.length === 0 ? (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-center text-slate-400">
          <Scale
            size={55}
            strokeWidth={1.5}
          />

          <p>Sin registros de peso</p>
        </div>
      ) : (
        <div className="space-y-3">
          {historial.map((registro) => (
            <article
              key={registro.clave}
              className="rounded-2xl bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">
                    {registro.detalle}
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    {registro.clase}
                    {" · "}
                    {registro.fecha}
                  </p>
                </div>

                <p className="shrink-0 font-extrabold text-sky-700">
                  {kg(registro.peso)}
                </p>
              </div>

              {registro.observacion && (
                <p className="mt-3 text-sm text-slate-600">
                  {registro.observacion}
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      {/* MODAL DE REGISTRO */}
      {abierto && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-5">
          <button
            type="button"
            aria-label="Cerrar modal"
            disabled={guardando}
            onClick={() =>
              setAbierto(false)
            }
            className="absolute inset-0"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-registrar-peso"
            className="relative z-10 flex max-h-[95vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[36px] bg-white shadow-2xl sm:rounded-3xl"
          >
            {/* CABECERA */}
            <div className="border-b p-5">
              <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-300 sm:hidden" />

              <div className="flex items-center gap-4">
                <span className="rounded-2xl bg-sky-50 p-3 text-sky-600">
                  <Weight size={26} />
                </span>

                <div className="flex-1">
                  <h2
                    id="titulo-registrar-peso"
                    className="text-2xl font-extrabold"
                  >
                    Registrar Peso
                  </h2>

                  <p className="text-sm text-slate-500">
                    Control de peso de los bovinos
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Cerrar"
                  disabled={guardando}
                  onClick={() =>
                    setAbierto(false)
                  }
                >
                  <X size={25} />
                </button>
              </div>
            </div>

            <form
              onSubmit={(evento) =>
                void guardar(evento)
              }
              className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5"
            >
              {/* MÉTODO DE PESAJE */}
              <div>
                <p className="mb-3 text-sm font-semibold text-slate-600">
                  Método de pesaje
                </p>

                <div className="flex gap-3">
                  {(
                    [
                      "promedio",
                      "individual",
                    ] as const
                  ).map((opcion) => (
                    <button
                      key={opcion}
                      type="button"
                      disabled={guardando}
                      onClick={() => {
                        setMetodo(opcion);
                        setErrorFormulario("");
                      }}
                      className={`rounded-full px-5 py-3 font-bold ${
                        metodo === opcion
                          ? "bg-[#1c2c50] text-white"
                          : "border border-slate-200 bg-slate-100 text-slate-500"
                      }`}
                    >
                      {opcion === "promedio"
                        ? "Promedio"
                        : "Individual"}
                    </button>
                  ))}
                </div>
              </div>

              {metodo === "promedio" ? (
                <>
                  <p className="text-sm text-slate-500">
                    Registra el peso promedio de una
                    muestra sin crear fichas individuales.
                    No equivale a pesar todo el lote.
                  </p>

                  <label className="block space-y-2 text-sm font-semibold">
                    <span>
                      Cantidad de bovinos pesados
                    </span>

                    <input
                      required
                      inputMode="numeric"
                      value={cantidad}
                      disabled={guardando}
                      onChange={(evento) =>
                        setCantidad(
                          evento.target.value
                        )
                      }
                      placeholder="Ej.: 20"
                      className={claseCampo}
                    />
                  </label>
                </>
              ) : (
                <label className="block space-y-2 text-sm font-semibold">
                  <span>
                    Bovino registrado
                  </span>

                  <select
                    required
                    value={ganadoId}
                    disabled={guardando}
                    onChange={(evento) =>
                      setGanadoId(
                        evento.target.value
                      )
                    }
                    className={claseCampo}
                  >
                    <option value="">
                      Selecciona un bovino
                    </option>

                    {(
                      datos?.animalesLotePesosV2 ??
                      []
                    ).map((animal) => (
                      <option
                        key={animal.id}
                        value={animal.id}
                      >
                        {animal.codigo}
                        {" · "}
                        {animal.nombre}
                      </option>
                    ))}
                  </select>

                  {datos?.animalesLotePesosV2.length ===
                    0 && (
                    <span className="block text-xs text-amber-700">
                      No hay fichas individuales en
                      este lote. Utiliza Promedio.
                    </span>
                  )}
                </label>
              )}

              {/* PESO */}
              <label className="block space-y-2 text-sm font-semibold">
                <span>
                  {metodo === "promedio"
                    ? "Peso promedio (kg)"
                    : "Peso individual (kg)"}
                </span>

                <input
                  required
                  inputMode="decimal"
                  value={peso}
                  disabled={guardando}
                  onChange={(evento) =>
                    setPeso(
                      evento.target.value
                    )
                  }
                  placeholder="Ej.: 350.50"
                  className={claseCampo}
                />
              </label>

              {/* FECHA */}
              <label className="block space-y-2 text-sm font-semibold">
                <span className="flex items-center gap-2">
                  <CalendarDays size={18} />
                  Fecha del registro
                </span>

                <input
                  required
                  type="date"
                  max={hoyBolivia()}
                  value={fecha}
                  disabled={guardando}
                  onChange={(evento) =>
                    setFecha(
                      evento.target.value
                    )
                  }
                  className={claseCampo}
                />
              </label>

              {/* OBSERVACIÓN */}
              <label className="block space-y-2 text-sm font-semibold">
                <span>
                  Observación (opcional)
                </span>

                <textarea
                  rows={2}
                  maxLength={1000}
                  value={observacion}
                  disabled={guardando}
                  onChange={(evento) =>
                    setObservacion(
                      evento.target.value
                    )
                  }
                  placeholder="Observaciones del pesaje"
                  className={claseCampo}
                />
              </label>

              {errorFormulario && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
                >
                  {errorFormulario}
                </p>
              )}

              {/* GUARDAR */}
              <button
                type="submit"
                disabled={guardando}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] p-4 font-bold text-slate-950 disabled:opacity-50"
              >
                {guardando && (
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />
                )}

                {guardando
                  ? "Guardando..."
                  : "Guardar registro"}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
