// BOVIMEC_CONTROL_AJUSTE_SEGURO_20261117











import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ClipboardPlus,
  Clock3,
  LoaderCircle,
  Pill,
  Plus,
  ShieldPlus,
  X,
} from "lucide-react";

// ==========================================
// BOVIMEC-V2
// CONTROL → TRATAMIENTOS
// ==========================================

export type TipoTratamientoV2 =
  | "VITAMINA"
  | "ANTIBIOTICO"
  | "OTRO";

export type TratamientoV2 = {
  id: string;
  fecha: string;
  tipo: TipoTratamientoV2;
  medicamento: string;
  dosis: string;
  unidad: string;
  via: string;
  duracionDias: number;
  hora: string;
  observacion: string;
};

export type NuevoTratamientoV2 = Omit<
  TratamientoV2,
  "id"
> & {
  loteId: number;
};

type Props = {
  loteId: number;

  // Conectores para reutilizar la API
  // real cuando verifiquemos sus campos.
  listarTratamientos?: (
    loteId: number
  ) => Promise<TratamientoV2[]>;

  registrarTratamiento?: (
    datos: NuevoTratamientoV2
  ) => Promise<void>;
};

const diasSemana = [
  "dom",
  "lun",
  "mar",
  "mié",
  "jue",
  "vie",
  "sáb",
];

const campo =
  "w-full rounded-2xl border border-slate-200 " +
  "bg-[#f5f6f8] px-4 py-3.5 text-slate-900 " +
  "outline-none focus:border-[#1c2c50]";

// ==========================================
// FECHA Y HORA DE BOLIVIA
// ==========================================

function fechaBolivia(): string {
  const partes = new Intl.DateTimeFormat(
    "en-US",
    {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "America/La_Paz",
    }
  ).formatToParts(new Date());

  const valor = (clave: string) =>
    partes.find(
      (parte) => parte.type === clave
    )?.value ?? "";

  return [
    valor("year"),
    valor("month"),
    valor("day"),
  ].join("-");
}

function horaBolivia(): string {
  return new Intl.DateTimeFormat(
    "en-GB",
    {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: "America/La_Paz",
    }
  ).format(new Date());
}

// ==========================================
// FUNCIONES DEL CALENDARIO
// ==========================================

function fechaUTC(fecha: string): Date {
  const [anio, mes, dia] = fecha
    .split("-")
    .map(Number);

  return new Date(
    Date.UTC(anio, mes - 1, dia)
  );
}

function claveFecha(fecha: Date): string {
  return fecha.toISOString().slice(0, 10);
}

function moverDias(
  fecha: string,
  dias: number
): string {
  const nueva = fechaUTC(fecha);

  nueva.setUTCDate(
    nueva.getUTCDate() + dias
  );

  return claveFecha(nueva);
}

function moverMes(
  fecha: string,
  cantidad: number
): string {
  const original = fechaUTC(fecha);

  const dia = original.getUTCDate();

  const nuevoMes = new Date(
    Date.UTC(
      original.getUTCFullYear(),
      original.getUTCMonth() + cantidad,
      1
    )
  );

  const ultimoDia = new Date(
    Date.UTC(
      nuevoMes.getUTCFullYear(),
      nuevoMes.getUTCMonth() + 1,
      0
    )
  ).getUTCDate();

  nuevoMes.setUTCDate(
    Math.min(dia, ultimoDia)
  );

  return claveFecha(nuevoMes);
}

function formatoMes(fecha: string): string {
  return new Intl.DateTimeFormat(
    "es-BO",
    {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }
  ).format(fechaUTC(fecha));
}

function formatoDia(fecha: string): string {
  return new Intl.DateTimeFormat(
    "es-BO",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone: "UTC",
    }
  ).format(fechaUTC(fecha));
}

function generarCalendario(
  fecha: string,
  semanal: boolean
): string[] {
  const seleccionada = fechaUTC(fecha);

  const inicio = new Date(
    Date.UTC(
      seleccionada.getUTCFullYear(),
      seleccionada.getUTCMonth(),
      semanal
        ? seleccionada.getUTCDate()
        : 1
    )
  );

  inicio.setUTCDate(
    inicio.getUTCDate() -
      inicio.getUTCDay()
  );

  const cantidad = semanal ? 7 : 42;

  return Array.from(
    { length: cantidad },
    (_, indice) => {
      const dia = new Date(inicio);

      dia.setUTCDate(
        dia.getUTCDate() + indice
      );

      return claveFecha(dia);
    }
  );
}

// ==========================================
// FORMULARIO INICIAL
// ==========================================

function formularioInicial(
  fecha: string,
  loteId: number
): NuevoTratamientoV2 {
  return {
    loteId,
    fecha,
    tipo: "VITAMINA",
    medicamento: "",
    dosis: "",
    unidad: "mL",
    via: "Oral",
    duracionDias: 1,
    hora: horaBolivia(),
    observacion: "",
  };
}

// =============================================
// BOVIMEC-V2
// CONEXIÓN REAL DE TRATAMIENTOS CON GRAPHQL
// =============================================

const API_TRATAMIENTOS = "";

const CONSULTAR_TRATAMIENTOS = `
  query TratamientosLoteV2($loteId: ID!) {
    tratamientosLoteV2(loteId: $loteId) {
      id
      fecha
      tipo
      medicamento
      dosis
      unidad
      via
      duracionDias
      hora
      observacion
    }
  }
`;

const GUARDAR_TRATAMIENTO = `
  mutation GuardarTratamientoLoteV2(
    $loteId: ID!
    $tipo: String!
    $medicamento: String!
    $dosis: String!
    $unidad: String!
    $via: String!
    $duracionDias: Int!
    $fecha: Date!
    $hora: String!
    $observacion: String!
  ) {
    registrarTratamientoLoteV2(
      loteId: $loteId
      tipo: $tipo
      medicamento: $medicamento
      dosis: $dosis
      unidad: $unidad
      via: $via
      duracionDias: $duracionDias
      fecha: $fecha
      hora: $hora
      observacion: $observacion
    ) {
      exito
      mensaje
      tratamientoId
    }
  }
`;

function csrfCookieTratamiento(): string {
  const parte = document.cookie
    .split(";")
    .map((item) => item.trim())
    .find((item) =>
      item.startsWith("csrftoken=")
    );

  return parte
    ? decodeURIComponent(parte.slice(10))
    : "";
}

async function graphqlTratamiento<T>(
  query: string,
  variables: Record<string, unknown>
): Promise<T> {
  const csrfRespuesta = await fetch(
    `${API_TRATAMIENTOS}/api/auth/csrf/`,
    {
      credentials: "include",
    }
  );

  if (!csrfRespuesta.ok) {
    throw new Error(
      "No se pudo preparar la sesión."
    );
  }

  const csrfDatos =
    (await csrfRespuesta.json()) as {
      csrfToken?: string;
      csrf_token?: string;
    };

  const csrf =
    csrfCookieTratamiento() ||
    csrfDatos.csrfToken ||
    csrfDatos.csrf_token;

  if (!csrf) {
    throw new Error(
      "No se obtuvo el token CSRF."
    );
  }

  const respuesta = await fetch(
    `${API_TRATAMIENTOS}/graphql/`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrf,
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      `Error HTTP ${respuesta.status}`
    );
  }

  const contenido = await respuesta.text();

  let resultado: {
    data?: T;
    errors?: Array<{
      message: string;
    }>;
  };

  try {
    resultado = JSON.parse(
      contenido
    ) as typeof resultado;
  } catch {
    throw new Error(
      "Django devolvió HTML, no JSON."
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
      "GraphQL no devolvió datos."
    );
  }

  return resultado.data;
}

// =============================================
// LISTAR TRATAMIENTOS REALES DEL LOTE
// =============================================

async function listarTratamientosGraphQL(
  loteId: number
): Promise<TratamientoV2[]> {
  const data = await graphqlTratamiento<{
    tratamientosLoteV2: TratamientoV2[];
  }>(
    CONSULTAR_TRATAMIENTOS,
    {
      loteId: String(loteId),
    }
  );

  if (!Array.isArray(
    data.tratamientosLoteV2
  )) {
    throw new Error(
      "El servidor no devolvió tratamientos válidos."
    );
  }

  return data.tratamientosLoteV2;
}

// =============================================
// GUARDAR TRATAMIENTO REAL
// =============================================

async function registrarTratamientoGraphQL(
  datos: NuevoTratamientoV2
): Promise<void> {
  const respuesta = await graphqlTratamiento<{
    registrarTratamientoLoteV2: {
      exito: boolean;
      mensaje: string;
    };
  }>(
    GUARDAR_TRATAMIENTO,
    {
      ...datos,
      loteId: String(datos.loteId),
    }
  );

  const resultado =
    respuesta.registrarTratamientoLoteV2;

  if (!resultado?.exito) {
    throw new Error(
      resultado?.mensaje ||
      "No se pudo guardar el tratamiento."
    );
  }
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================




export default function ControlTratamientosV2({
  loteId,
  listarTratamientos = listarTratamientosGraphQL,
  registrarTratamiento = registrarTratamientoGraphQL,
}: Props) {


  // ESTADOS DEL CALENDARIO

  const [fechaSeleccionada, setFechaSeleccionada] =
    useState(fechaBolivia);

  const [vistaSemanal, setVistaSemanal] =
    useState(false);

  const [modalAbierto, setModalAbierto] =
    useState(false);

  // DATOS

  const [tratamientos, setTratamientos] =
    useState<TratamientoV2[]>([]);

  const [formulario, setFormulario] =
    useState<NuevoTratamientoV2>(() =>
      formularioInicial(
        fechaBolivia(),
        loteId
      )
    );

  // ESTADOS DE CARGA

  const [cargando, setCargando] =
    useState(true);

  const [guardando, setGuardando] =
    useState(false);

  const [error, setError] =
    useState("");

  const [errorFormulario, setErrorFormulario] =
    useState("");

  const [mensaje, setMensaje] =
    useState("");

  const [recarga, setRecarga] =
    useState(0);

  // ========================================
  // CONSULTAR TRATAMIENTOS
  // ========================================

  useEffect(() => {
    if (!listarTratamientos) {
      setTratamientos([]);
      return;
    }

    let activo = true;

    setCargando(true);
    setError("");

    listarTratamientos(loteId)
      .then((registros) => {
        if (!activo) return;

        if (!Array.isArray(registros)) {
          throw new Error(
            "El servidor no devolvió una lista válida."
          );
        }

        setTratamientos(registros);
      })
      .catch((fallo: unknown) => {
        if (!activo) return;

        setTratamientos([]);
        setError(
          fallo instanceof Error
            ? fallo.message
            : "No se pudieron consultar los tratamientos."
        );
      })
      .finally(() => {
        if (activo) {
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, [
    loteId,
    listarTratamientos,
    recarga,
  ]);

  // ========================================
  // DÍAS DEL CALENDARIO
  // ========================================

  const diasCalendario = useMemo(
    () =>
      generarCalendario(
        fechaSeleccionada,
        vistaSemanal
      ),
    [fechaSeleccionada, vistaSemanal]
  );

  const tratamientosDelDia = useMemo(
    () =>
      tratamientos
        .filter(
          (tratamiento) =>
            tratamiento.fecha === fechaSeleccionada
        )
        .sort((a, b) =>
          a.hora.localeCompare(b.hora)
        ),
    [tratamientos, fechaSeleccionada]
  );

  const diasConTratamientos = useMemo(
    () =>
      new Set(
        tratamientos.map(
          (tratamiento) => tratamiento.fecha
        )
      ),
    [tratamientos]
  );

  // ========================================
  // ABRIR FORMULARIO
  // ========================================

  function abrirFormulario() {
    setFormulario(
      formularioInicial(
        fechaSeleccionada,
        loteId
      )
    );

    setErrorFormulario("");
    setModalAbierto(true);
  }

  // ========================================
  // ACTUALIZAR CAMPOS
  // ========================================

  function cambiarFormulario(
    cambios: Partial<NuevoTratamientoV2>
  ) {
    setFormulario(
      (anterior) => ({
        ...anterior,
        ...cambios,
      })
    );
  }

  // ========================================
  // GUARDAR TRATAMIENTO
  // ========================================

  async function guardarTratamiento(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando) return;

    setErrorFormulario("");
    setMensaje("");

    if (!registrarTratamiento) {
      setErrorFormulario(
        "El registro todavía no está conectado " +
        "a la mutación real de GraphQL."
      );
      return;
    }

    if (!formulario.medicamento.trim()) {
      setErrorFormulario(
        "Introduce el nombre del medicamento."
      );
      return;
    }

    const dosisTexto = formulario.dosis
      .trim()
      .replace(",", ".");

    if (
      !/^\d+(?:\.\d{1,2})?$/.test(
        dosisTexto
      ) ||
      Number(dosisTexto) <= 0
    ) {
      setErrorFormulario(
        "Introduce una dosis válida y positiva " +
        "con máximo dos decimales."
      );
      return;
    }

    if (
      !Number.isSafeInteger(
        formulario.duracionDias
      ) ||
      formulario.duracionDias < 1 ||
      formulario.duracionDias > 365
    ) {
      setErrorFormulario(
        "La duración debe estar entre 1 y 365 días."
      );
      return;
    }

    if (
      !formulario.fecha ||
      !formulario.hora
    ) {
      setErrorFormulario(
        "Selecciona la fecha y la hora."
      );
      return;
    }

    setGuardando(true);

    try {
      await registrarTratamiento({
        ...formulario,
        loteId,
        medicamento:
          formulario.medicamento.trim(),
        dosis: dosisTexto,
        observacion:
          formulario.observacion.trim(),
      });

      setModalAbierto(false);

      setMensaje(
        "Tratamiento registrado correctamente."
      );

      setRecarga(
        (anterior) => anterior + 1
      );
    } catch (fallo) {
      setErrorFormulario(
        fallo instanceof Error
          ? fallo.message
          : "No se pudo guardar el tratamiento."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ========================================
  // INTERFAZ
  // ========================================

  return (
    <section className="space-y-6 bg-[#f3f4f7] px-4 py-5 pb-12">

      {/* =====================================
          CALENDARIO
      ===================================== */}

      <div className="rounded-3xl bg-white p-4 shadow-sm sm:p-6">

        {/* MES Y NAVEGACIÓN */}

        <div className="mb-5 flex items-center justify-between gap-2">

          <button
            type="button"
            aria-label="Mes anterior"
            onClick={() =>
              setFechaSeleccionada(
                (actual) =>
                  vistaSemanal
                    ? moverDias(actual, -7)
                    : moverMes(actual, -1)
              )
            }
            className="p-2 text-violet-600"
          >
            <ChevronLeft size={25} />
          </button>

          <h3 className="text-center text-lg font-bold capitalize text-slate-900 sm:text-xl">
            {formatoMes(fechaSeleccionada)}
          </h3>

          <button
            type="button"
            onClick={() =>
              setVistaSemanal(
                (actual) => !actual
              )
            }
            className="rounded-xl bg-[#1c2c50] px-3 py-2 text-sm font-semibold text-white"
          >
            {vistaSemanal
              ? "Mes"
              : "Semana"}
          </button>

          <button
            type="button"
            aria-label="Mes siguiente"
            onClick={() =>
              setFechaSeleccionada(
                (actual) =>
                  vistaSemanal
                    ? moverDias(actual, 7)
                    : moverMes(actual, 1)
              )
            }
            className="p-2 text-violet-600"
          >
            <ChevronRight size={25} />
          </button>

        </div>

        {/* DÍAS */}

        <div className="grid grid-cols-7 text-center">

          {diasSemana.map((dia) => (
            <span
              key={dia}
              className="py-3 text-sm text-slate-500"
            >
              {dia}
            </span>
          ))}

          {diasCalendario.map((fecha) => {
            const seleccionado =
              fecha === fechaSeleccionada;

            const hoy =
              fecha === fechaBolivia();

            const otroMes =
              fecha.slice(0, 7) !==
              fechaSeleccionada.slice(0, 7);

            const tieneTratamientos =
              diasConTratamientos.has(fecha);

            return (
              <button
                key={fecha}
                type="button"
                onClick={() =>
                  setFechaSeleccionada(fecha)
                }
                aria-label={formatoDia(fecha)}
                aria-pressed={seleccionado}
                className="flex min-h-14 flex-col items-center justify-center gap-0.5 py-2"
              >
                <span
                  className={
                    "flex h-10 w-10 items-center justify-center rounded-full text-sm sm:text-base " +
                    (
                      seleccionado
                        ? "bg-[#1c2c50] text-white"
                        : hoy
                          ? "bg-violet-100 text-violet-700"
                          : otroMes
                            ? "text-slate-300"
                            : "text-slate-800"
                    )
                  }
                >
                  {fechaUTC(
                    fecha
                  ).getUTCDate()}
                </span>

                <span
                  className={
                    "h-1.5 w-1.5 rounded-full " +
                    (
                      tieneTratamientos
                        ? "bg-violet-600"
                        : "bg-transparent"
                    )
                  }
                />
              </button>
            );
          })}

        </div>
      </div>

      {/* =====================================
          HISTORIAL Y BOTÓN AGREGAR
      ===================================== */}

      <div className="flex items-center justify-between gap-3">

        <h3 className="text-lg font-bold capitalize text-slate-900 sm:text-xl">
          {formatoDia(fechaSeleccionada)}
        </h3>

        <button
          type="button"
          onClick={abrirFormulario}
          className="flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-bold text-slate-950"
        >
          <Plus size={22} />
          Agregar
        </button>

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

      {/* =====================================
          HISTORIAL DE TRATAMIENTOS
      ===================================== */}

      {cargando ? (
        <div className="flex items-center justify-center gap-2 py-12 text-slate-500">
          <LoaderCircle
            size={20}
            className="animate-spin"
          />

          Consultando tratamientos...
        </div>
      ) : error ? null : !listarTratamientos ? (
        <div className="flex min-h-44 flex-col items-center justify-center gap-3 text-center text-slate-400">
          <ClipboardPlus
            size={45}
            strokeWidth={1.5}
          />

          <p>
            Historial pendiente de conexión con GraphQL
          </p>
        </div>
      ) : tratamientosDelDia.length === 0 ? (
        <div className="flex min-h-44 flex-col items-center justify-center gap-3 text-center text-slate-400">
          <ClipboardPlus
            size={45}
            strokeWidth={1.5}
          />

          <p>
            Sin tratamientos este día
          </p>
        </div>
      ) : (
        <div className="space-y-3">

          {tratamientosDelDia.map(
            (tratamiento) => (
              <article
                key={tratamiento.id}
                className="rounded-2xl bg-white p-4 shadow-sm"
              >

                <div className="flex items-start justify-between gap-3">

                  <div>
                    <p className="font-bold text-slate-900">
                      {tratamiento.medicamento}
                    </p>

                    <p className="text-sm text-slate-500">
                      {tratamiento.tipo}
                      {" · "}
                      {tratamiento.via}
                    </p>
                  </div>

                  <span className="text-sm font-semibold text-violet-700">
                    {tratamiento.hora}
                  </span>

                </div>

                <p className="mt-2 text-sm text-slate-700">
                  Dosis: {tratamiento.dosis}
                  {" "}
                  {tratamiento.unidad}
                  {" · "}
                  Duración: {tratamiento.duracionDias}
                  {" "}
                  día(s)
                </p>

                {tratamiento.observacion && (
                  <p className="mt-2 text-sm text-slate-500">
                    {tratamiento.observacion}
                  </p>
                )}

              </article>
            )
          )}

        </div>
      )}

      {/* =====================================
          MODAL NUEVO TRATAMIENTO
      ===================================== */}

      {modalAbierto && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-5">

          {/* FONDO PARA CERRAR */}

          <button
            type="button"
            aria-label="Cerrar"
            disabled={guardando}
            onClick={() =>
              setModalAbierto(false)
            }
            className="absolute inset-0"
          />

          {/* VENTANA */}

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-tratamiento"
            className="relative z-10 flex max-h-[96vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[34px] bg-white sm:rounded-3xl"
          >

            {/* CABECERA */}

            <div className="border-b border-slate-100 p-5">

              <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-300 sm:hidden" />

              <div className="flex items-center gap-3">

                <span className="rounded-xl bg-violet-50 p-3 text-violet-600">
                  <ClipboardPlus size={25} />
                </span>

                <div className="flex-1">
                  <h2
                    id="titulo-tratamiento"
                    className="text-xl font-extrabold sm:text-2xl"
                  >
                    Nuevo Tratamiento
                  </h2>

                  <p className="text-sm text-slate-500">
                    Registra un tratamiento para tus bovinos
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Cerrar"
                  disabled={guardando}
                  onClick={() =>
                    setModalAbierto(false)
                  }
                >
                  <X size={24} />
                </button>

              </div>
            </div>

            {/* FORMULARIO */}

            <form
              onSubmit={(evento) =>
                void guardarTratamiento(evento)
              }
              className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5"
            >

              {/* TIPO DE TRATAMIENTO */}

              <div className="space-y-3">

                <p className="text-sm font-semibold text-slate-600">
                  Tipo de tratamiento
                </p>

                <div className="grid grid-cols-3 gap-2">

                  {(
                    [
                      [
                        "VITAMINA",
                        "Vitamina",
                        ShieldPlus,
                      ],
                      [
                        "ANTIBIOTICO",
                        "Antibiótico",
                        Pill,
                      ],
                      [
                        "OTRO",
                        "Otro",
                        ClipboardPlus,
                      ],
                    ] as const
                  ).map(
                    ([
                      tipo,
                      etiqueta,
                      Icono,
                    ]) => (
                      <button
                        key={tipo}
                        type="button"
                        disabled={guardando}
                        onClick={() =>
                          cambiarFormulario({
                            tipo,
                          })
                        }
                        className={
                          "flex flex-col items-center gap-2 rounded-2xl border px-2 py-4 text-sm font-semibold " +
                          (
                            formulario.tipo === tipo
                              ? "border-[#1c2c50] bg-[#1c2c50] text-white"
                              : "border-slate-200 bg-[#f5f6f8] text-slate-600"
                          )
                        }
                      >
                        <Icono size={22} />
                        {etiqueta}
                      </button>
                    )
                  )}

                </div>
              </div>

              {/* MEDICAMENTO */}

              <label className="block space-y-2">

                <span className="text-sm font-semibold">
                  Producto / medicamento
                </span>

                <input
                  type="text"
                  required
                  maxLength={150}
                  placeholder="Nombre del medicamento"
                  className={campo}
                  value={formulario.medicamento}
                  disabled={guardando}
                  onChange={(evento) =>
                    cambiarFormulario({
                      medicamento:
                        evento.target.value,
                    })
                  }
                />
              </label>

              {/* DOSIS Y UNIDAD */}

              <div className="grid grid-cols-2 gap-3">

                <label className="block space-y-2">

                  <span className="text-sm font-semibold">
                    Dosis
                  </span>

                  <input
                    type="text"
                    required
                    inputMode="decimal"
                    placeholder="Cantidad"
                    className={campo}
                    value={formulario.dosis}
                    disabled={guardando}
                    onChange={(evento) =>
                      cambiarFormulario({
                        dosis:
                          evento.target.value,
                      })
                    }
                  />
                </label>

                <label className="block space-y-2">

                  <span className="text-sm font-semibold">
                    Unidad
                  </span>

                  <select
                    className={campo}
                    value={formulario.unidad}
                    disabled={guardando}
                    onChange={(evento) =>
                      cambiarFormulario({
                        unidad:
                          evento.target.value,
                      })
                    }
                  >
                    <option value="mL">
                      mL
                    </option>

                    <option value="mg">
                      mg
                    </option>

                    <option value="g">
                      g
                    </option>

                    <option value="L">
                      L
                    </option>

                    <option value="dosis">
                      dosis
                    </option>
                  </select>

                </label>
              </div>

              {/* VÍA DE ADMINISTRACIÓN */}

              <label className="block space-y-2">

                <span className="text-sm font-semibold">
                  Vía de administración
                </span>

                <select
                  className={campo}
                  value={formulario.via}
                  disabled={guardando}
                  onChange={(evento) =>
                    cambiarFormulario({
                      via:
                        evento.target.value,
                    })
                  }
                >
                  <option value="Oral">
                    Oral
                  </option>

                  <option value="En agua">
                    En agua
                  </option>

                  <option value="Inyectable">
                    Inyectable
                  </option>

                  <option value="Tópica">
                    Tópica
                  </option>

                  <option value="Otra">
                    Otra
                  </option>
                </select>
              </label>

              {/* DURACIÓN */}

              <label className="block space-y-2">

                <span className="text-sm font-semibold">
                  Duración del tratamiento (días)
                </span>

                <input
                  type="number"
                  required
                  min={1}
                  max={365}
                  step={1}
                  className={campo}
                  value={formulario.duracionDias}
                  disabled={guardando}
                  onChange={(evento) =>
                    cambiarFormulario({
                      duracionDias:
                        Number(
                          evento.target.value
                        ),
                    })
                  }
                />
              </label>

              {/* FECHA Y HORA */}

              <div className="grid grid-cols-2 gap-3">

                <label className="block space-y-2">

                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <CalendarDays size={17} />
                    Fecha
                  </span>

                  <input
                    type="date"
                    required
                    className={campo}
                    value={formulario.fecha}
                    disabled={guardando}
                    onChange={(evento) =>
                      cambiarFormulario({
                        fecha:
                          evento.target.value,
                      })
                    }
                  />
                </label>

                <label className="block space-y-2">

                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Clock3 size={17} />
                    Hora
                  </span>

                  <input
                    type="time"
                    required
                    className={campo}
                    value={formulario.hora}
                    disabled={guardando}
                    onChange={(evento) =>
                      cambiarFormulario({
                        hora:
                          evento.target.value,
                      })
                    }
                  />
                </label>
              </div>

              {/* OBSERVACIONES */}

              <label className="block space-y-2">

                <span className="text-sm font-semibold">
                  Observaciones (opcional)
                </span>

                <textarea
                  rows={2}
                  maxLength={1000}
                  className={campo}
                  placeholder="Descripción u observaciones"
                  value={formulario.observacion}
                  disabled={guardando}
                  onChange={(evento) =>
                    cambiarFormulario({
                      observacion:
                        evento.target.value,
                    })
                  }
                />
              </label>

              {/* ESTADO DE CONEXIÓN */}

              {!registrarTratamiento && (
                <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
                  Falta conectar la mutación real
                  de tratamientos en GraphQL.
                  No se guardarán registros ficticios.
                </p>
              )}

              {errorFormulario && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
                >
                  {errorFormulario}
                </p>
              )}

              {/* BOTÓN GUARDAR */}

              <button
                type="submit"
                disabled={
                  guardando ||
                  !registrarTratamiento
                }
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] p-4 font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {guardando && (
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />
                )}

                {guardando
                  ? "Guardando..."
                  : "Agregar Tratamiento"}
              </button>

            </form>
          </div>
        </div>
      )}

    </section>
  );
}
