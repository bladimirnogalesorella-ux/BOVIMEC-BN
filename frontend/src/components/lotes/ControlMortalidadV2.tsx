// BOVIMEC_CONTROL_AJUSTE_SEGURO_20261117

import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";

import {
  AlertTriangle,
  CalendarDays,
  ChevronDown,
  Heart,
  LoaderCircle,
  Minus,
  Plus,
  RefreshCw,
  ShieldPlus,
  TrendingDown,
  X,
} from "lucide-react";

type Props = {
  loteId: number;
  totalAnimales: number;
  cantidadInicial?: number;
};

type TipoGraphQL = {
  kind: string;
  name: string | null;
  ofType?: TipoGraphQL | null;
};

type CampoGraphQL = {
  name: string;
  type: TipoGraphQL;
  args: Array<{
    name: string;
    type: TipoGraphQL;
  }>;
};

type Registro = Record<string, unknown>;

type Animal = {
  id: string;
  codigo: string;
  nombre: string;
};

type Baja = {
  id: string;
  fecha: string;
  causa: string;
  codigo: string;
  observacion: string;
};

const API = "";

const TIPO = `
  kind
  name
  ofType {
    kind
    name
    ofType {
      kind
      name
      ofType {
        kind
        name
      }
    }
  }
`;

const META = `
  query {
    __schema {
      queryType {
        fields {
          name
          args {
            name
            type { ${TIPO} }
          }
          type { ${TIPO} }
        }
      }
    }
  }
`;

const DETALLE = `
  query ($tipo: String!) {
    __type(name: $tipo) {
      fields {
        name
        args {
          name
          type { ${TIPO} }
        }
        type { ${TIPO} }
      }
    }
  }
`;

const MUTACION = `
  mutation RegistrarBaja(
    $loteId: ID!
    $ganadoId: ID!
    $fecha: Date!
    $causa: String!
    $observacion: String!
  ) {
    registrarBajaMortalidadV2(
      loteId: $loteId
      ganadoId: $ganadoId
      fecha: $fecha
      causa: $causa
      observacion: $observacion
    ) {
      exito
      mensaje
    }
  }
`;

function hoyBolivia(): string {
  const partes = new Intl.DateTimeFormat(
    "en-US",
    {
      timeZone: "America/La_Paz",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }
  ).formatToParts(new Date());

  const dato = (tipo: string) =>
    partes.find(
      (parte) => parte.type === tipo
    )?.value ?? "";

  return [
    dato("year"),
    dato("month"),
    dato("day"),
  ].join("-");
}

function tipoBase(
  tipo: TipoGraphQL
): TipoGraphQL {
  let actual = tipo;

  while (actual.ofType) {
    actual = actual.ofType;
  }

  return actual;
}

function obtenerCookie(nombre: string): string {
  const parte = document.cookie
    .split(";")
    .map((item) => item.trim())
    .find((item) =>
      item.startsWith(`${nombre}=`)
    );

  return parte
    ? decodeURIComponent(
        parte.slice(nombre.length + 1)
      )
    : "";
}

async function graphql<T>(
  query: string,
  variables: Record<string, unknown> = {},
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
    obtenerCookie("csrftoken") ||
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

  const texto = await respuesta.text();

  let resultado: {
    data?: T;
    errors?: Array<{ message: string }>;
  };

  try {
    resultado = JSON.parse(texto);
  } catch {
    throw new Error(
      "El servidor devolvió HTML en lugar de JSON."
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

function texto(valor: unknown): string {
  if (
    valor === null ||
    valor === undefined
  ) {
    return "";
  }

  return String(valor);
}

function esObjeto(
  valor: unknown
): valor is Registro {
  return (
    typeof valor === "object" &&
    valor !== null &&
    !Array.isArray(valor)
  );
}

async function camposTipo(
  nombre: string,
  signal: AbortSignal
): Promise<CampoGraphQL[]> {
  const respuesta = await graphql<{
    __type: {
      fields: CampoGraphQL[] | null;
    } | null;
  }>(
    DETALLE,
    { tipo: nombre },
    signal
  );

  if (!respuesta.__type?.fields) {
    throw new Error(
      `No se pudieron leer los campos de ${nombre}.`
    );
  }

  return respuesta.__type.fields;
}

async function seleccion(
  nombreTipo: string,
  signal: AbortSignal
): Promise<string> {
  const campos = await camposTipo(
    nombreTipo,
    signal
  );

  const basicos = campos
    .filter(
      (campo) =>
        ["SCALAR", "ENUM"].includes(
          tipoBase(campo.type).kind
        ) &&
        campo.args.length === 0
    )
    .map((campo) => campo.name);

  const ganado = campos.find(
    (campo) =>
      campo.name === "ganado" &&
      tipoBase(campo.type).kind === "OBJECT"
  );

  if (ganado) {
    const nombre = tipoBase(
      ganado.type
    ).name;

    if (nombre) {
      const secundarios = await camposTipo(
        nombre,
        signal
      );

      const nombres = secundarios
        .filter(
          (campo) =>
            ["SCALAR", "ENUM"].includes(
              tipoBase(campo.type).kind
            ) &&
            campo.args.length === 0
        )
        .map((campo) => campo.name);

      if (nombres.length > 0) {
        basicos.push(
          `ganado { ${nombres.join(" ")} }`
        );
      }
    }
  }

  if (basicos.length === 0) {
    throw new Error(
      `El tipo ${nombreTipo} no tiene campos simples consultables.`
    );
  }

  return `{ ${basicos.join(" ")} }`;
}

function extraerLista(
  valor: unknown,
  nombre: string
): Registro[] {
  const registros = Array.isArray(valor)
    ? valor
    : esObjeto(valor)
      ? Object.values(valor).find(
          Array.isArray
        )
      : null;

  if (
    !Array.isArray(registros) ||
    registros.some(
      (item) => !esObjeto(item)
    )
  ) {
    throw new Error(
      `${nombre} no devolvió una lista válida.`
    );
  }

  return registros as Registro[];
}

function convertirAnimales(
  datos: Registro[]
): Animal[] {
  return datos.map((registro) => {
    const ganado = esObjeto(registro.ganado)
      ? registro.ganado
      : registro;

    const id = texto(
      registro.ganadoId ||
      registro.animalId ||
      ganado.id
    );

    if (!/^\d+$/.test(id)) {
      throw new Error(
        "La consulta de animales no devolvió identificadores válidos."
      );
    }

    return {
      id,
      codigo: texto(
        registro.codigo ||
        registro.ganadoCodigo ||
        ganado.codigo ||
        id
      ),
      nombre: texto(
        registro.nombre ||
        registro.nombreIdentificador ||
        registro.ganadoNombre ||
        ganado.nombreIdentificador ||
        "Bovino"
      ),
    };
  });
}

function convertirBajas(
  datos: Registro[]
): Baja[] {
  return datos.map((registro, indice) => {
    const ganado = esObjeto(registro.ganado)
      ? registro.ganado
      : registro;

    return {
      id: texto(
        registro.id ?? indice
      ),
      fecha: texto(
        registro.fecha ||
        registro.fechaBaja
      ),
      causa: texto(
        registro.causa ||
        registro.motivo ||
        "Sin especificar"
      ),
      codigo: texto(
        registro.ganadoCodigo ||
        registro.codigoGanado ||
        ganado.codigo ||
        "—"
      ),
      observacion: texto(
        registro.observacion ||
        registro.observaciones
      ),
    };
  });
}

// ============================================
// CONSULTAR MORTALIDAD DEL LOTE
// ============================================

async function obtenerMortalidad(
  loteId: number,
  signal: AbortSignal
): Promise<{
  animales: Animal[];
  bajas: Baja[];
}> {
  const meta = await graphql<{
    __schema: {
      queryType: {
        fields: CampoGraphQL[];
      };
    };
  }>(META, {}, signal);

  const nombres = [
    "animalesDisponiblesMortalidadV2",
    "bajasMortalidadLoteV2",
  ] as const;

  const consultas: string[] = [];

  for (
    const [indice, nombre] of nombres.entries()
  ) {
    const campo =
      meta.__schema.queryType.fields.find(
        (item) => item.name === nombre
      );

    if (!campo) {
      throw new Error(
        `No existe la consulta ${nombre}.`
      );
    }

    const argumento = campo.args.find(
      (item) =>
        /^(loteId|idLote|lote_id)$/.test(
          item.name
        )
    );

    if (!argumento) {
      throw new Error(
        `La consulta ${nombre} no permite filtrar por lote.`
      );
    }

    if (
      campo.args.some(
        (item) =>
          item !== argumento &&
          item.type.kind === "NON_NULL"
      )
    ) {
      throw new Error(
        `${nombre} requiere otros argumentos obligatorios.`
      );
    }

    const tipo = tipoBase(
      campo.type
    ).name;

    if (!tipo) {
      throw new Error(
        `No se identificó el tipo de ${nombre}.`
      );
    }

    const valorLote =
      tipoBase(argumento.type).name === "Int"
        ? String(loteId)
        : JSON.stringify(String(loteId));

    const campos = await seleccion(
      tipo,
      signal
    );

    consultas.push(
      `lista${indice}: ${nombre}(${argumento.name}: ${valorLote}) ${campos}`
    );
  }

  const resultado = await graphql<{
    lista0: unknown;
    lista1: unknown;
  }>(
    `query { ${consultas.join(" ")} }`,
    {},
    signal
  );

  return {
    animales: convertirAnimales(
      extraerLista(
        resultado.lista0,
        "Animales disponibles"
      )
    ),
    bajas: convertirBajas(
      extraerLista(
        resultado.lista1,
        "Historial de mortalidad"
      )
    ),
  };
}

// ============================================
// COMPONENTE PRINCIPAL
// ============================================

function ControlMortalidadIndividualV2({
  loteId,
  totalAnimales,
  cantidadInicial,
}: Props) {
  const [animales, setAnimales] =
    useState<Animal[]>([]);

  const [bajas, setBajas] =
    useState<Baja[]>([]);

  const [cargando, setCargando] =
    useState(true);

  const [guardando, setGuardando] =
    useState(false);

  const [error, setError] = useState("");
  const [errorFormulario, setErrorFormulario] =
    useState("");

  const [mensaje, setMensaje] = useState("");
  const [advertencia, setAdvertencia] = useState("");
  const [recarga, setRecarga] = useState(0);

  const [abierto, setAbierto] =
    useState(false);

  const [cantidad, setCantidad] =
    useState(1);

  const [seleccionados, setSeleccionados] =
    useState<string[]>([]);

  const [causa, setCausa] = useState("");
  const [observacion, setObservacion] =
    useState("");

  const [fecha, setFecha] =
    useState(hoyBolivia());

  useEffect(() => {
    const controlador =
      new AbortController();

    setCargando(true);
    setError("");

    void obtenerMortalidad(
      loteId,
      controlador.signal
    )
      .then((datos) => {
        if (!controlador.signal.aborted) {
          setAnimales(datos.animales);
          setBajas(datos.bajas);
        }
      })
      .catch((fallo) => {
        if (!controlador.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudo consultar la mortalidad."
          );
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controlador.abort();
  }, [loteId, recarga]);

  const disponibles = useMemo(
    () =>
      [...animales].sort(
        (a, b) =>
          a.codigo.localeCompare(b.codigo)
      ),
    [animales]
  );

  function abrirFormulario() {
    setAdvertencia("");
    setAbierto(true);
    setCantidad(1);
    setSeleccionados([]);
    setCausa("");
    setObservacion("");
    setFecha(hoyBolivia());
    setErrorFormulario("");
  }

  function cambiarCantidad(nueva: number) {
    setCantidad(
      Math.max(
        1,
        Math.min(disponibles.length, nueva)
      )
    );

    setSeleccionados([]);
  }

  function seleccionarAnimal(id: string) {
    setSeleccionados((anteriores) =>
      anteriores.includes(id)
        ? anteriores.filter(
            (actual) => actual !== id
          )
        : anteriores.length < cantidad
          ? [...anteriores, id]
          : anteriores
    );
  }

  // ==========================================
  // REGISTRAR BAJA REAL
  // ==========================================

  async function guardar(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando) return;

    setErrorFormulario("");

    if (!causa.trim()) {
      setErrorFormulario(
        "Selecciona o escribe un motivo."
      );
      return;
    }

    if (!fecha || fecha > hoyBolivia()) {
      setErrorFormulario(
        "La fecha no puede ser futura."
      );
      return;
    }

    if (seleccionados.length !== cantidad) {
      setErrorFormulario(
        `Selecciona exactamente ${cantidad} bovino(s) identificados.`
      );
      return;
    }

    if (!window.confirm(
      `¿Confirmar ${cantidad} baja(s) del lote? Esta operación cambia el estado de los bovinos.`
    )) return;

    setAdvertencia("");
    setGuardando(true);

    let registrados = 0;

    try {
      // El backend registra una baja por
      // cada bovino identificado.
      for (const ganadoId of seleccionados) {
        const respuesta = await graphql<{
          registrarBajaMortalidadV2: {
            exito: boolean;
            mensaje: string;
          };
        }>(
          MUTACION,
          {
            loteId: String(loteId),
            ganadoId,
            fecha,
            causa: causa.trim(),
            observacion:
              observacion.trim(),
          }
        );

        const resultado =
          respuesta.registrarBajaMortalidadV2;

        if (!resultado.exito) {
          throw new Error(
            resultado.mensaje
          );
        }

        registrados++;
      }

      setAbierto(false);

      setMensaje(
        `${registrados} baja(s) registrada(s) correctamente.`
      );

      setRecarga(
        (anterior) => anterior + 1
      );
    } catch (fallo) {
      const detalle =
        fallo instanceof Error
          ? fallo.message
          : "Error al registrar mortalidad.";

      if (registrados > 0) {
        // Es posible que una parte de un
        // registro múltiple se haya guardado.
        setAbierto(false);

        setAdvertencia(
          `ATENCIÓN: Se guardaron ${registrados} de ${cantidad} bajas. ` +
          `Revisa las restantes antes de volver a registrar. ${detalle}`
        );
        setMensaje("");

        setRecarga(
          (anterior) => anterior + 1
        );
      } else {
        setErrorFormulario(detalle);
      }

} finally {
  // Avisar al resto de la aplicación solo
  // cuando se guardó al menos una baja real.
  if (registrados > 0) {
    window.dispatchEvent(
      new CustomEvent(
        "bovimec:lote-actualizado",
        {
          detail: {
            loteId,
          },
        }
      )
    );
  }

  setGuardando(false);
  }
  
}

  const campo =
    "w-full rounded-2xl border border-slate-200 " +
    "bg-[#f5f6f8] p-4 outline-none " +
    "focus:border-[#1c2c50]";

  return (
    <section className="space-y-6 bg-[#f3f4f7] px-4 py-6 pb-12">

      {/* INDICADORES DE MORTALIDAD */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-sky-200 bg-sky-50 p-4 text-center text-sky-700">
          <ShieldPlus
            size={25}
            className="mx-auto"
          />

          <p className="mt-2 text-3xl font-extrabold">
            {cantidadInicial ?? "—"}
          </p>

          <p className="text-sm">
            Iniciados
          </p>
        </div>

        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-center text-red-700">
          <TrendingDown
            size={25}
            className="mx-auto"
          />

          <p className="mt-2 text-3xl font-extrabold">
            {error || cargando
              ? "—"
              : bajas.length}
          </p>

          <p className="text-sm">
            Bajas
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center text-emerald-700">
          <Heart
            size={25}
            className="mx-auto"
          />

          <p className="mt-2 text-3xl font-extrabold">
            {Math.max(0, totalAnimales)}
          </p>

          <p className="text-sm">
            Vivos registrados
          </p>
        </div>
      </div>

      {/* HISTORIAL */}
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-extrabold text-slate-900">
          Historial de mortalidad
        </h3>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={cargando}
            title="Actualizar historial"
            onClick={() =>
              setRecarga(
                (actual) => actual + 1
              )
            }
            className="rounded-xl border bg-white p-3 disabled:opacity-50"
          >
            <RefreshCw size={18} />
          </button>

          <button
            type="button"
            disabled={
              cargando ||
              Boolean(error) ||
              disponibles.length === 0
            }
            onClick={abrirFormulario}
            className="flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-bold text-slate-950 disabled:opacity-50"
          >
            <Plus size={20} />
            Registrar
          </button>
        </div>
      </div>

      {cargando && (
        <p className="flex items-center gap-2 text-slate-500">
          <LoaderCircle
            className="animate-spin"
          />

          Consultando mortalidad...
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

      {advertencia && (
        <p role="alert" className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
          {advertencia}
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

      {!cargando &&
        !error &&
        disponibles.length === 0 && (
          <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
            Para registrar una baja necesitas
            identificar el bovino mediante su ficha
            individual. El modelo actual no permite
            registrar bajas anónimas por cantidad.
          </p>
        )}

      {!cargando &&
      !error &&
      bajas.length === 0 ? (
        <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-slate-400">
          <ShieldPlus size={52} />

          <p>
            Sin registros de mortalidad
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {bajas.map((baja) => (
            <article
              key={baja.id}
              className="rounded-2xl bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <strong>
                  {baja.codigo}
                </strong>

                <span className="text-xs text-slate-500">
                  {baja.fecha}
                </span>
              </div>

              <p className="mt-1 text-sm">
                {baja.causa}
              </p>

              {baja.observacion && (
                <p className="mt-2 text-xs text-slate-500">
                  {baja.observacion}
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      {/* FORMULARIO DE MORTALIDAD */}
      {abierto && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4">
          <button
            type="button"
            aria-label="Cerrar"
            disabled={guardando}
            onClick={() =>
              setAbierto(false)
            }
            className="absolute inset-0"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-baja"
            className="relative z-10 flex max-h-[95vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[36px] bg-white sm:rounded-3xl"
          >
            {/* CABECERA */}
            <div className="border-b p-5">
              <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-300 sm:hidden" />

              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-red-50 p-3 text-red-600">
                  <TrendingDown />
                </span>

                <div className="flex-1">
                  <h2
                    id="titulo-baja"
                    className="text-2xl font-extrabold"
                  >
                    Registrar Mortalidad
                  </h2>

                  <p className="text-sm text-slate-500">
                    Registra las bajas del lote
                  </p>
                </div>

                <button
                  type="button"
                  disabled={guardando}
                  onClick={() =>
                    setAbierto(false)
                  }
                  aria-label="Cerrar"
                >
                  <X />
                </button>
              </div>
            </div>

            <form
              onSubmit={(evento) =>
                void guardar(evento)
              }
              className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5"
            >
              {/* CANTIDAD */}
              <div className="flex items-center justify-between gap-3">
                <label className="text-sm font-semibold">
                  Cantidad de bajas
                </label>

                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  Disponibles con ficha:{" "}
                  {disponibles.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={
                    cantidad <= 1 ||
                    guardando
                  }
                  onClick={() =>
                    cambiarCantidad(cantidad - 1)
                  }
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600 disabled:opacity-40"
                >
                  <Minus />
                </button>

                <div className="flex-1 rounded-xl bg-slate-100 py-4 text-center text-2xl font-extrabold">
                  {cantidad}
                </div>

                <button
                  type="button"
                  disabled={
                    cantidad >= disponibles.length ||
                    guardando
                  }
                  onClick={() =>
                    cambiarCantidad(cantidad + 1)
                  }
                  className="rounded-xl border border-teal-200 bg-teal-50 p-4 text-teal-600 disabled:opacity-40"
                >
                  <Plus />
                </button>
              </div>

              {/* IDENTIFICAR LOS BOVINOS */}
              <div>
                <p className="mb-2 text-sm font-semibold">
                  Bovinos afectados
                  {" ("}
                  {seleccionados.length}
                  /
                  {cantidad}
                  {")"}
                </p>

                <p className="mb-2 text-xs text-slate-500">
                  Selecciona los bovinos que fallecieron.
                  Cada baja quedará relacionada con su
                  ficha real.
                </p>

                <div className="max-h-48 space-y-2 overflow-auto rounded-2xl border border-slate-200 p-3">
                  {disponibles.map((animal) => (
                    <label
                      key={animal.id}
                      className="flex cursor-pointer items-center gap-3 rounded-xl bg-slate-50 p-3 text-sm"
                    >
                      <input
                        type="checkbox"
                        disabled={
                          guardando ||
                          (
                            !seleccionados.includes(
                              animal.id
                            ) &&
                            seleccionados.length >=
                              cantidad
                          )
                        }
                        checked={seleccionados.includes(
                          animal.id
                        )}
                        onChange={() =>
                          seleccionarAnimal(
                            animal.id
                          )
                        }
                      />

                      <span>
                        {animal.codigo}
                        {" · "}
                        {animal.nombre}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* MOTIVO */}
              <label className="block space-y-2">
                <span className="text-sm font-semibold">
                  Motivo
                </span>

                <div className="relative">
                  <input
                    required
                    list="motivos-mortalidad"
                    maxLength={150}
                    placeholder="Seleccionar o escribir motivo"
                    value={causa}
                    disabled={guardando}
                    onChange={(evento) =>
                      setCausa(
                        evento.target.value
                      )
                    }
                    className={campo}
                  />

                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-4 top-4 text-slate-500"
                  />
                </div>

                <datalist id="motivos-mortalidad">
                  <option value="Enfermedad" />
                  <option value="Accidente" />
                  <option value="Causa desconocida" />
                  <option value="Otro" />
                </datalist>
              </label>

              {/* OBSERVACIONES */}
              <label className="block space-y-2">
                <span className="text-sm font-semibold">
                  Observaciones (opcional)
                </span>

                <textarea
                  rows={2}
                  maxLength={800}
                  placeholder="Observaciones"
                  value={observacion}
                  disabled={guardando}
                  onChange={(evento) =>
                    setObservacion(
                      evento.target.value
                    )
                  }
                  className={campo}
                />
              </label>

              {/* FECHA */}
              <label className="block space-y-2">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <CalendarDays size={18} />
                  Fecha
                </span>

                <input
                  type="date"
                  required
                  max={hoyBolivia()}
                  value={fecha}
                  disabled={guardando}
                  onChange={(evento) =>
                    setFecha(
                      evento.target.value
                    )
                  }
                  className={campo}
                />
              </label>

              {/* ERRORES */}
              {errorFormulario && (
                <p
                  role="alert"
                  className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700"
                >
                  <AlertTriangle size={18} />

                  {errorFormulario}
                </p>
              )}

              {/* GUARDAR */}
              <button
                type="submit"
                disabled={
                  guardando ||
                  seleccionados.length !==
                    cantidad
                }
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] p-4 font-bold text-slate-950 disabled:opacity-50"
              >
                {guardando && (
                  <LoaderCircle
                    size={20}
                    className="animate-spin"
                  />
                )}

                {guardando
                  ? "Guardando..."
                  : "Registrar"}
              </button>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}
// ==========================================
// BOVIMEC-V2
// MORTALIDAD POR CANTIDAD DE CABEZAS
// ==========================================

type ResumenMortalidadCantidad = {
  cantidadInicial: number;
  bajas: number;
  ventasConfirmadas: number;
  cabezasActuales: number;
  modoCompatible: boolean;
};

type BajaColectiva = {
  id: string;
  tipo: string;
  cantidad: number;
  fecha: string;
  causa: string;
  observacion: string;
};

type DatosMortalidadCantidad = {
  resumenCabezasLoteV2: ResumenMortalidadCantidad;
  movimientosCabezasLoteV2: BajaColectiva[];
};

const CONSULTA_MORTALIDAD_CANTIDAD = `
  query MortalidadPorCantidad($loteId: ID!) {
    resumenCabezasLoteV2(loteId: $loteId) {
      cantidadInicial
      bajas
      ventasConfirmadas
      cabezasActuales
      modoCompatible
    }

    movimientosCabezasLoteV2(loteId: $loteId) {
      id
      tipo
      cantidad
      fecha
      causa
      observacion
    }
  }
`;

const REGISTRAR_BAJA_CANTIDAD = `
  mutation RegistrarBajaCantidad(
    $loteId: ID!
    $cantidad: Int!
    $fecha: Date!
    $causa: String!
    $observacion: String!
  ) {
    registrarBajaCabezasLoteV2(
      loteId: $loteId
      cantidad: $cantidad
      fecha: $fecha
      causa: $causa
      observacion: $observacion
    ) {
      exito
      mensaje
      movimientoId
    }
  }
`;

// ==========================================
// CONTROL COLECTIVO DE MORTALIDAD
// ==========================================

function MortalidadPorCantidadV2({
  loteId,
}: {
  loteId: number;
}) {
  const [datos, setDatos] =
    useState<DatosMortalidadCantidad | null>(null);

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [recarga, setRecarga] = useState(0);

  const [abierto, setAbierto] = useState(false);
  const [cantidad, setCantidad] = useState("1");
  const [causa, setCausa] = useState("");
  const [fecha, setFecha] = useState(hoyBolivia());
  const [observacion, setObservacion] = useState("");

  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const controlador = new AbortController();

    setCargando(true);
    setError("");

    void graphql<DatosMortalidadCantidad>(
      CONSULTA_MORTALIDAD_CANTIDAD,
      { loteId: String(loteId) },
      controlador.signal
    )
      .then((respuesta) => {
        if (!controlador.signal.aborted) {
          setDatos(respuesta);
        }
      })
      .catch((fallo) => {
        if (!controlador.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudo cargar la mortalidad."
          );
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controlador.abort();
  }, [loteId, recarga]);

  const resumen = datos?.resumenCabezasLoteV2;

  const bajas = (
    datos?.movimientosCabezasLoteV2 ?? []
  ).filter((registro) => registro.tipo === "BAJA");

  function abrirFormulario() {
    setCantidad("1");
    setCausa("");
    setFecha(hoyBolivia());
    setObservacion("");
    setError("");
    setMensaje("");
    setAbierto(true);
  }

  async function registrar(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando) return;

    const numero = Number(cantidad);

    if (
      !Number.isSafeInteger(numero) ||
      numero < 1 ||
      !resumen ||
      numero > resumen.cabezasActuales
    ) {
      setError(
        "La cantidad debe ser mayor que cero y no puede superar las cabezas actuales."
      );
      return;
    }

    if (!causa.trim()) {
      setError("Ingresá la causa de mortalidad.");
      return;
    }

    if (!fecha || fecha > hoyBolivia()) {
      setError("Seleccioná una fecha válida.");
      return;
    }

    setGuardando(true);
    setError("");

    try {
      const respuesta = await graphql<{
        registrarBajaCabezasLoteV2: {
          exito: boolean;
          mensaje: string;
          movimientoId: string | null;
        };
      }>(
        REGISTRAR_BAJA_CANTIDAD,
        {
          loteId: String(loteId),
          cantidad: numero,
          fecha,
          causa: causa.trim(),
          observacion: observacion.trim(),
        }
      );

      const resultado =
        respuesta.registrarBajaCabezasLoteV2;

      if (!resultado.exito) {
        throw new Error(resultado.mensaje);
      }

      setAbierto(false);
      setMensaje(resultado.mensaje);
      setRecarga((actual) => actual + 1);

      window.dispatchEvent(
        new CustomEvent("bovimec:lote-actualizado", {
          detail: { loteId },
        })
      );
    } catch (fallo) {
      setError(
        fallo instanceof Error
          ? fallo.message
          : "No se pudo registrar la baja."
      );
    } finally {
      setGuardando(false);
    }
  }

  const campo =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100";

  return (
    <section className="space-y-5 bg-[#f3f4f7] px-4 py-6 pb-12">

      {/* INDICADORES */}

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl bg-sky-50 p-4 text-center text-sky-700">
          <ShieldPlus className="mx-auto" size={24} />

          <p className="mt-2 text-2xl font-extrabold">
            {resumen?.cantidadInicial ?? "—"}
          </p>

          <p className="text-xs">Iniciados</p>
        </div>

        <div className="rounded-2xl bg-red-50 p-4 text-center text-red-700">
          <TrendingDown className="mx-auto" size={24} />

          <p className="mt-2 text-2xl font-extrabold">
            {resumen?.bajas ?? "—"}
          </p>

          <p className="text-xs">Bajas</p>
        </div>

        <div className="rounded-2xl bg-emerald-50 p-4 text-center text-emerald-700">
          <Heart className="mx-auto" size={24} />

          <p className="mt-2 text-2xl font-extrabold">
            {resumen?.cabezasActuales ?? "—"}
          </p>

          <p className="text-xs">Restantes</p>
        </div>
      </div>

      {/* HISTORIAL Y BOTÓN */}

      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-extrabold text-slate-900">
          Historial de mortalidad
        </h3>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setRecarga((n) => n + 1)}
            disabled={cargando}
            className="rounded-xl bg-white p-3 disabled:opacity-50"
            aria-label="Actualizar historial"
          >
            <RefreshCw size={19} />
          </button>

          <button
            type="button"
            onClick={abrirFormulario}
            disabled={
              cargando ||
              Boolean(error) ||
              !resumen?.modoCompatible ||
              (resumen?.cabezasActuales ?? 0) < 1
            }
            className="flex items-center gap-2 rounded-xl bg-[#ffff65] px-4 py-3 font-bold text-slate-950 disabled:opacity-50"
          >
            <Plus size={18} />
            Registrar
          </button>
        </div>
      </div>

      {cargando && (
        <p className="flex items-center gap-2 text-sm text-slate-500">
          <LoaderCircle className="animate-spin" size={18} />
          Consultando inventario...
        </p>
      )}

      {error && (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {mensaje && (
        <p role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
          {mensaje}
        </p>
      )}

      {!cargando && !error && bajas.length === 0 && (
        <div className="rounded-2xl bg-white p-8 text-center text-slate-500">
          <ShieldPlus size={40} className="mx-auto mb-2" />
          Sin bajas registradas
        </div>
      )}

      {bajas.map((baja) => (
        <article
          key={baja.id}
          className="rounded-2xl bg-white p-4 shadow-sm"
        >
          <div className="flex items-center justify-between gap-3">
            <strong className="text-red-700">
              {baja.cantidad}{" "}
              {baja.cantidad === 1 ? "bovino" : "bovinos"}
            </strong>

            <span className="text-xs text-slate-500">
              {baja.fecha}
            </span>
          </div>

          <p className="mt-2 font-medium">{baja.causa}</p>

          {baja.observacion && (
            <p className="mt-2 text-sm text-slate-500">
              {baja.observacion}
            </p>
          )}
        </article>
      ))}

      {/* FORMULARIO DE BAJA POR CANTIDAD */}

      {abierto && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-baja-cantidad"
            className="z-10 max-h-[95dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-xl sm:rounded-3xl"
          >
            <div className="flex items-center justify-between">
              <h3
                id="titulo-baja-cantidad"
                className="text-xl font-extrabold"
              >
                Registrar mortalidad
              </h3>

              <button
                type="button"
                onClick={() => setAbierto(false)}
                disabled={guardando}
                aria-label="Cerrar"
              >
                <X size={22} />
              </button>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Cabezas actuales:{" "}
              <strong>{resumen?.cabezasActuales ?? 0}</strong>
            </p>

            <form
              onSubmit={(evento) => void registrar(evento)}
              className="mt-6 space-y-5"
            >
              <label className="block space-y-2">
                <span className="font-semibold">
                  Cantidad de bajas
                </span>

                <input
                  type="number"
                  required
                  min={1}
                  max={resumen?.cabezasActuales ?? 1}
                  step={1}
                  value={cantidad}
                  onChange={(e) => setCantidad(e.target.value)}
                  disabled={guardando}
                  className={campo}
                />
              </label>

              <label className="block space-y-2">
                <span className="font-semibold">Causa</span>

                <input
                  required
                  maxLength={150}
                  list="causas-bajas-cantidad"
                  value={causa}
                  onChange={(e) => setCausa(e.target.value)}
                  disabled={guardando}
                  placeholder="Ej.: Enfermedad"
                  className={campo}
                />

                <datalist id="causas-bajas-cantidad">
                  <option value="Enfermedad" />
                  <option value="Accidente" />
                  <option value="Causa desconocida" />
                  <option value="Otro" />
                </datalist>
              </label>

              <label className="block space-y-2">
                <span className="flex items-center gap-2 font-semibold">
                  <CalendarDays size={17} />
                  Fecha
                </span>

                <input
                  type="date"
                  required
                  max={hoyBolivia()}
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  disabled={guardando}
                  className={campo}
                />
              </label>

              <label className="block space-y-2">
                <span className="font-semibold">
                  Observación (opcional)
                </span>

                <textarea
                  rows={3}
                  maxLength={800}
                  value={observacion}
                  onChange={(e) => setObservacion(e.target.value)}
                  disabled={guardando}
                  className={campo}
                />
              </label>

              <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
                Esta acción registra una baja real y descuenta
                las cabezas indicadas del inventario.
              </p>

              <button
                type="submit"
                disabled={guardando}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffff65] px-5 py-4 font-extrabold disabled:opacity-50"
              >
                {guardando && (
                  <LoaderCircle className="animate-spin" size={18} />
                )}

                {guardando
                  ? "Registrando..."
                  : "Guardar baja"}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

// ==========================================
// COMPONENTE PÚBLICO
// AUTOMÁTICAMENTE ELIGE LA MODALIDAD
// ==========================================

export default function ControlMortalidadV2(
  props: Props
) {
  const [modo, setModo] = useState<
    "cantidad" | "individual" | null
  >(null);

  const [error, setError] = useState("");

  useEffect(() => {
    const controlador = new AbortController();

    setModo(null);
    setError("");

    void graphql<{
      resumenCabezasLoteV2: ResumenMortalidadCantidad;
    }>(
      `query ($loteId: ID!) {
        resumenCabezasLoteV2(loteId: $loteId) {
          modoCompatible
        }
      }`,
      { loteId: String(props.loteId) },
      controlador.signal
    )
      .then((resultado) => {
        if (!controlador.signal.aborted) {
          setModo(
            resultado.resumenCabezasLoteV2.modoCompatible
              ? "cantidad"
              : "individual"
          );
        }
      })
      .catch((fallo) => {
        if (!controlador.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudo verificar el inventario."
          );
        }
      });

    return () => controlador.abort();
  }, [props.loteId]);

  if (error) {
    return (
      <p role="alert" className="rounded-xl bg-red-50 p-4 text-red-700">
        {error}
      </p>
    );
  }

  if (modo === null) {
    return (
      <p className="flex items-center gap-2 p-5 text-slate-500">
        <LoaderCircle className="animate-spin" size={18} />
        Verificando modalidad del lote...
      </p>
    );
  }

  if (modo === "individual") {
    return <ControlMortalidadIndividualV2 {...props} />;
  }

  return <MortalidadPorCantidadV2 loteId={props.loteId} />;
}