
import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import "./ControlLote.css";

type Pestana =
  | "pesos"
  | "alimentacion"
  | "mortalidad"
  | "tratamientos"
  | "conversion";

type Accion = "alimento" | "entrada" | "consumo";

type Alimento = {
  id: string;
  nombre: string;
  stockKg: string;
};

type Registro = {
  id: string;
  alimentoNombre: string;
  cantidadKg: string;
  fecha: string;
  observacion?: string | null;
};

type Resumen = {
  enLote?: number | null;
  bajas?: number | null;
  vendidos?: number | null;
  registrados?: number | null;
};

type SeccionPrincipal =
  | "Ventas"
  | "Gastos"
  | "Ingresos"
  | "Control"
  | "Gestión";

export interface ControlLoteProps {
  loteId: string | number;
  nombreLote: string;
  volver?: () => void;
  pestañaInicial?: Pestana;
  resumen?: Resumen;
  alNavegar?: (seccion: SeccionPrincipal) => void;
}

type EstadoForm = {
  nombre: string;
  alimentoId: string;
  cantidadKg: string;
  fecha: string;
  observacion: string;
};

type GType = {
  kind: string;
  name: string | null;
  ofType?: GType | null;
};

type GArg = {
  name: string;
  type: GType;
};

type GField = {
  name: string;
  args: GArg[];
  type: GType;
};

type IconName =
  | "back"
  | "scale"
  | "food"
  | "minus"
  | "health"
  | "calc"
  | "home"
  | "down"
  | "truck"
  | "user"
  | "add"
  | "box"
  | "refresh"
  | "document"
  | "wallet"
  | "check";

const PESTANAS: {
  clave: Pestana;
  nombre: string;
  icono: IconName;
}[] = [
  { clave: "pesos", nombre: "Pesos", icono: "scale" },
  {
    clave: "alimentacion",
    nombre: "Alimentación",
    icono: "food",
  },
  {
    clave: "mortalidad",
    nombre: "Mortalidad",
    icono: "minus",
  },
  {
    clave: "tratamientos",
    nombre: "Tratamientos",
    icono: "health",
  },
  {
    clave: "conversion",
    nombre: "Conversión",
    icono: "calc",
  },
];

const CONSULTAS = `
  query ControlAlimentacion($loteId: ID!) {
    inventarioAlimentosV2 {
      id
      nombre
      stockKg
    }

    entradasAlimentoV2 {
      id
      alimentoNombre
      cantidadKg
      fecha
      observacion
    }

    consumosLoteV2(loteId: $loteId) {
      id
      alimentoNombre
      cantidadKg
      fecha
      observacion
    }
  }
`;

const TYPE_FRAGMENT = `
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

const MUTATIONS_SCHEMA = `
  query {
    __schema {
      mutationType {
        fields {
          name
          args {
            name
            type {
              ${TYPE_FRAGMENT}
            }
          }
          type {
            ${TYPE_FRAGMENT}
          }
        }
      }
    }
  }
`;

const QUERIES_SCHEMA = `
  query {
    __schema {
      queryType {
        fields {
          name
          args {
            name
            type {
              ${TYPE_FRAGMENT}
            }
          }
          type {
            ${TYPE_FRAGMENT}
          }
        }
      }
    }
  }
`;

const NAMED_TYPE = `
  query ($name: String!) {
    __type(name: $name) {
      kind
      inputFields {
        name
        type {
          ${TYPE_FRAGMENT}
        }
      }
      fields {
        name
        type {
          ${TYPE_FRAGMENT}
        }
      }
    }
  }
`;

function endpoint(): string {
  const manual = import.meta.env.VITE_GRAPHQL_URL as
    | string
    | undefined;

  if (manual) return manual;

  if (window.location.port === "5173") {
    return (
      `${window.location.protocol}//` +
      `${window.location.hostname}:8000/graphql/`
    );
  }

  return "/graphql/";
}

function cookie(name: string): string {
  const entry = document.cookie
    .split("; ")
    .find((v) => v.startsWith(`${name}=`));

  return entry
    ? decodeURIComponent(entry.slice(name.length + 1))
    : "";
}

async function asegurarCSRF(): Promise<void> {
  if (cookie("csrftoken")) return;

  try {
    const url = new URL(endpoint(), window.location.href);
    url.pathname = "/api/auth/csrf/";

    await fetch(url.toString(), {
      credentials: "include",
    });
  } catch {
    // Si CSRF falla, el backend devolverá el error.
  }
}

async function gql<T = Record<string, unknown>>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  await asegurarCSRF();

  const res = await fetch(endpoint(), {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(cookie("csrftoken")
        ? { "X-CSRFToken": cookie("csrftoken") }
        : {}),
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  const responseText = await res.text();

  let parsed: {
    data?: T;
    errors?: { message?: string }[];
  };

  try {
    parsed = JSON.parse(responseText);
  } catch {
    throw new Error(
      `Respuesta no válida del servidor (HTTP ${res.status}).`
    );
  }

  if (!res.ok || parsed.errors?.length) {
    throw new Error(
      parsed.errors?.map((e) => e.message).join(" · ") ||
        `HTTP ${res.status}`
    );
  }

  if (!parsed.data) {
    throw new Error("El servidor no devolvió información.");
  }

  return parsed.data;
}

function core(t: GType): GType {
  return t.ofType ? core(t.ofType) : t;
}

function printType(t: GType): string {
  if (t.kind === "NON_NULL") {
    return `${printType(t.ofType!)}!`;
  }

  if (t.kind === "LIST") {
    return `[${printType(t.ofType!)}]`;
  }

  return t.name || "String";
}

function simple(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .toLowerCase();
}

function fmt(num: string | number): string {
  return Number(num || 0).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function fechaHoy(): string {
  const hoy = new Date();
  const year = hoy.getFullYear();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");

  return `${year}-${mes}-${dia}`;
}

function nuevoForm(): EstadoForm {
  return {
    nombre: "",
    alimentoId: "",
    cantidadKg: "",
    fecha: fechaHoy(),
    observacion: "",
  };
}

function nombreTipo(t: GType): string {
  return core(t).name ?? "";
}

async function resolverArgumentos(
  args: GArg[],
  form: EstadoForm,
  loteId: string | number
): Promise<Record<string, unknown>> {
  const variables: Record<string, unknown> = {};

  async function campo(
    nombre: string,
    tipo: GType,
    nivel: number
  ): Promise<unknown> {
    if (nivel > 3) {
      throw new Error(
        "La mutación contiene demasiados niveles de datos."
      );
    }

    if (core(tipo).kind === "INPUT_OBJECT") {
      const detalle = await gql<{
        __type: { inputFields: GArg[] };
      }>(NAMED_TYPE, {
        name: nombreTipo(tipo),
      });

      const anidado: Record<string, unknown> = {};

      for (const item of detalle.__type?.inputFields || []) {
        const valor = await campo(
          item.name,
          item.type,
          nivel + 1
        );

        if (valor !== undefined) {
          anidado[item.name] = valor;
        } else if (item.type.kind === "NON_NULL") {
          throw new Error(
            `El backend requiere '${item.name}'. ` +
              "Falta asociar este dato al formulario."
          );
        }
      }

      return anidado;
    }

    const n = simple(nombre);
    let v: string | undefined;

    if (
      n.includes("alimento") &&
      (n.includes("id") || n === "alimento")
    ) {
      v = form.alimentoId;
    } else if (
      n.includes("lote") &&
      (n.includes("id") || n === "lote")
    ) {
      v = String(loteId);
    } else if (
      n === "nombre" ||
      n === "nombrealimento"
    ) {
      v = form.nombre;
    } else if (
      n.includes("cantidad") &&
      (n.includes("kg") || n === "cantidad")
    ) {
      v = form.cantidadKg;
    } else if (
      n === "fecha" ||
      n === "fechaconsumo" ||
      n === "fechaentrada"
    ) {
      v = form.fecha;
    } else if (
      n === "observacion" ||
      n === "observaciones" ||
      n === "detalle" ||
      n === "descripcion"
    ) {
      v = form.observacion;
    }

    if (!v) return undefined;

    if (["Float", "Int"].includes(nombreTipo(tipo))) {
      return Number(v);
    }

    return v;
  }

  for (const arg of args) {
    const v = await campo(arg.name, arg.type, 0);

    if (v !== undefined) {
      variables[arg.name] = v;
    } else if (arg.type.kind === "NON_NULL") {
      throw new Error(
        `El backend requiere el argumento '${arg.name}'.`
      );
    }
  }

  return variables;
}

async function mutarAlimentacion(
  accion: Accion,
  form: EstadoForm,
  loteId: string | number
): Promise<void> {
  const nombreMutacion = {
    alimento: "crearAlimentoV2",
    entrada: "registrarEntradaAlimentoV2",
    consumo: "registrarConsumoAlimentoV2",
  }[accion];

  const s = await gql<{
    __schema: {
      mutationType: { fields: GField[] } | null;
    };
  }>(MUTATIONS_SCHEMA);

  const mut = s.__schema.mutationType?.fields.find(
    (f) => f.name === nombreMutacion
  );

  if (!mut) {
    throw new Error(
      `No está registrada la mutación ${nombreMutacion}.`
    );
  }

  const vars = await resolverArgumentos(
    mut.args,
    form,
    loteId
  );

  let seleccion = "";
  const tipoRetorno = core(mut.type);

  if (
    ["OBJECT", "INTERFACE", "UNION"].includes(
      tipoRetorno.kind
    )
  ) {
    seleccion = " { __typename }";

    if (tipoRetorno.kind === "OBJECT") {
      const r = await gql<{
        __type: {
          fields: {
            name: string;
            type: GType;
          }[];
        };
      }>(NAMED_TYPE, {
        name: nombreTipo(mut.type),
      });

      const campos = (r.__type?.fields || [])
        .filter(
          (f) =>
            [
              "exito",
              "ok",
              "success",
              "mensaje",
              "error",
            ].includes(f.name) &&
            core(f.type).kind === "SCALAR"
        )
        .map((f) => f.name);

      seleccion =
        ` { __typename ${campos.join(" ")} }`;
    }
  }

  const definiciones = mut.args
    .map((a) => `$${a.name}: ${printType(a.type)}`)
    .join(", ");

  const pases = mut.args
    .map((a) => `${a.name}: $${a.name}`)
    .join(", ");

  const q =
    `mutation ${nombreMutacion}` +
    `${definiciones ? `(${definiciones})` : ""}` +
    ` { ${nombreMutacion}` +
    `${pases ? `(${pases})` : ""}` +
    `${seleccion} }`;

  const respuesta = await gql<Record<string, unknown>>(
    q,
    vars
  );

  const valor = respuesta[nombreMutacion];

  if (valor === false || valor === null) {
    throw new Error(
      "No se pudo completar la operación."
    );
  }

  if (valor && typeof valor === "object") {
    const r = valor as Record<string, unknown>;

    if (
      r.exito === false ||
      r.ok === false ||
      r.success === false ||
      /error|fallo/i.test(String(r.__typename || ""))
    ) {
      throw new Error(
        String(
          r.mensaje ||
          r.error ||
          "El servidor rechazó la operación."
        )
      );
    }
  }
}

const ICONS: Record<IconName, ReactNode> = {
  back: <path d="m15 18-6-6 6-6" />,

  scale: (
    <>
      <path d="M4 4h16v4H4zM6 8v12h12V8M9 12h6M9 16h6" />
    </>
  ),

  food: (
    <>
      <path d="M4 3v7m4-7v7M2 7h8M6 10v11M15 3v8M20 3c-4 0-5 4-5 8h5V3Zm-2 8v10" />
    </>
  ),

  minus: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8" />
    </>
  ),

  health: (
    <>
      <path d="M4 7h16v14H4zM9 7V4h6v3M12 10v8M8 14h8" />
    </>
  ),

  calc: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 8h8M8 12h2M14 12h2M8 16h2M14 16h2" />
    </>
  ),

  home: (
    <>
      <path d="m3 11 9-8 9 8M5 10v11h14V10M9 21v-7h6v7" />
    </>
  ),

  down: <path d="m6 9 6 6 6-6" />,

  truck: (
    <>
      <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7M6 20h.01M18 20h.01" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="18" cy="19" r="2" />
    </>
  ),

  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-5 3-7 8-7s8 2 8 7" />
    </>
  ),

  add: <path d="M12 5v14M5 12h14" />,

  box: (
    <>
      <path d="M3 7 12 3l9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" />
    </>
  ),

  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-14-5L3 9M3 4v5h5M4 13a8 8 0 0 0 14 5l3-3M16 15h5v5" />
    </>
  ),

  document: (
    <>
      <path d="M6 2h9l4 4v16H6zM14 2v5h5M9 12h7M9 16h7" />
    </>
  ),

  wallet: (
    <>
      <rect x="3" y="6" width="18" height="15" rx="2" />
      <path d="M3 10h18M6 3h12" />
    </>
  ),

  check: <path d="m4 12 5 5L20 6" />,
};

function Icon({
  nombre,
  tamaño = 21,
}: {
  nombre: IconName;
  tamaño?: number;
}) {
  return (
    <svg
      width={tamaño}
      height={tamaño}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[nombre]}
    </svg>
  );
}

function Vacio({
  titulo,
  detalle,
}: {
  titulo: string;
  detalle?: string;
}) {
  return (
    <div className="bvm-empty">
      <Icon nombre="document" tamaño={45} />
      <strong>{titulo}</strong>
      {detalle && <p>{detalle}</p>}
    </div>
  );
}

export default function ControlLote({
  loteId,
  nombreLote,
  volver,
  pestañaInicial = "alimentacion",
  resumen,
  alNavegar,
}: ControlLoteProps) {
  const [pestaña, setPestaña] =
    useState<Pestana>(pestañaInicial);

  const [alimentos, setAlimentos] =
    useState<Alimento[]>([]);

  const [entradas, setEntradas] =
    useState<Registro[]>([]);

  const [consumos, setConsumos] =
    useState<Registro[]>([]);

  const [pesajes, setPesajes] =
    useState<Record<string, unknown>[]>([]);

  const [columnasPesos, setColumnasPesos] =
    useState<string[]>([]);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [accion, setAccion] = useState<Accion | null>(null);
  const [form, setForm] = useState<EstadoForm>(nuevoForm);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  const totalStock = useMemo(
    () =>
      alimentos.reduce(
        (s, a) => s + Number(a.stockKg || 0),
        0
      ),
    [alimentos]
  );

  const totalConsumido = useMemo(
    () =>
      consumos.reduce(
        (s, a) => s + Number(a.cantidadKg || 0),
        0
      ),
    [consumos]
  );

  const cargarAlimentos = useCallback(async () => {
    setCargando(true);
    setError("");

    try {
      const d = await gql<{
        inventarioAlimentosV2: Alimento[];
        entradasAlimentoV2: Registro[];
        consumosLoteV2: Registro[];
      }>(CONSULTAS, {
        loteId: String(loteId),
      });

      setAlimentos(d.inventarioAlimentosV2 || []);
      setEntradas(d.entradasAlimentoV2 || []);
      setConsumos(d.consumosLoteV2 || []);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Error al conectar con el servidor."
      );
    } finally {
      setCargando(false);
    }
  }, [loteId]);

  const cargarPesos = useCallback(async () => {
    setCargando(true);
    setError("");

    try {
      const s = await gql<{
        __schema: {
          queryType: { fields: GField[] };
        };
      }>(QUERIES_SCHEMA);

      const q = s.__schema.queryType.fields.find(
        (f) => f.name === "pesajesLoteV2"
      );

      if (!q) {
        setPesajes([]);
        return;
      }

      const info = await gql<{
        __type: {
          fields: {
            name: string;
            type: GType;
          }[];
        };
      }>(NAMED_TYPE, {
        name: nombreTipo(q.type),
      });

      const camposPosibles = [
        "id",
        "fecha",
        "pesoKg",
        "pesoPromedioKg",
        "pesoPromedio",
        "pesoTotalKg",
        "pesoMachosKg",
        "pesoHembrasKg",
        "observacion",
        "ganadoCodigo",
        "cantidadAnimales",
      ];

      const permitidos = new Set(
        (info.__type?.fields || [])
          .filter(
            (f) => core(f.type).kind === "SCALAR"
          )
          .map((f) => f.name)
      );

      const cols = camposPosibles.filter(
        (f) => permitidos.has(f)
      );

      setColumnasPesos(cols);

      const requeridos = q.args.filter(
        (a) =>
          a.type.kind === "NON_NULL" &&
          !simple(a.name).includes("lote")
      );

      if (requeridos.length) {
        throw new Error(
          "La consulta de pesajes requiere argumentos adicionales."
        );
      }

      const argDef = q.args.filter((a) =>
        simple(a.name).includes("lote")
      );

      const v: Record<string, string> = {};

      argDef.forEach((a) => {
        v[a.name] = String(loteId);
      });

      const argsTxt = argDef
        .map(
          (a) =>
            `$${a.name}: ${printType(a.type)}`
        )
        .join(", ");

      const invoke = argDef
        .map((a) => `${a.name}: $${a.name}`)
        .join(", ");

      const query =
        `query PesajesLote` +
        `${argsTxt ? `(${argsTxt})` : ""}` +
        ` { pesajesLoteV2` +
        `${invoke ? `(${invoke})` : ""}` +
        ` { ${cols.length ? cols.join(" ") : "__typename"} } }`;

      const d = await gql<{
        pesajesLoteV2: Record<string, unknown>[];
      }>(query, v);

      setPesajes(
        Array.isArray(d.pesajesLoteV2)
          ? d.pesajesLoteV2
          : []
      );
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "No fue posible obtener los pesajes."
      );
    } finally {
      setCargando(false);
    }
  }, [loteId]);

  useEffect(() => {
    if (pestaña === "alimentacion") {
      void cargarAlimentos();
    } else if (pestaña === "pesos") {
      void cargarPesos();
    } else {
      setCargando(false);
    }
  }, [pestaña, cargarAlimentos, cargarPesos]);

  useEffect(() => {
    setMensaje("");
    setError("");
  }, [pestaña]);

  function abrir(a: Accion) {
    setForm({
      ...nuevoForm(),
      alimentoId: alimentos[0]?.id || "",
    });

    setAccion(a);
    setMensaje("");
  }

  async function guardar(
    e: FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!accion) return;

    if (
      accion === "alimento" &&
      !form.nombre.trim()
    ) {
      setMensaje("Escribí el nombre del alimento.");
      return;
    }

    if (
      accion !== "alimento" &&
      (
        !form.alimentoId ||
        Number(form.cantidadKg) <= 0 ||
        !Number.isFinite(
          Number(form.cantidadKg)
        )
      )
    ) {
      setMensaje(
        "Elegí un alimento y una cantidad positiva."
      );
      return;
    }

    if (accion === "consumo") {
      const disponible = Number(
        alimentos.find(
          (a) => a.id === form.alimentoId
        )?.stockKg || 0
      );

      if (
        Number(form.cantidadKg) > disponible
      ) {
        setMensaje(
          `Stock insuficiente: quedan ${fmt(disponible)} kg.`
        );
        return;
      }
    }

    setGuardando(true);
    setMensaje("");

    try {
      await mutarAlimentacion(
        accion,
        form,
        loteId
      );

      setAccion(null);
      await cargarAlimentos();

      setMensaje(
        "Registro guardado correctamente."
      );
    } catch (ex) {
      setMensaje(
        ex instanceof Error
          ? ex.message
          : "Error al registrar."
      );
    } finally {
      setGuardando(false);
    }
  }

  const stat = (
    n: number | null | undefined
  ) =>
    n == null
      ? "—"
      : n.toLocaleString("es-BO");

  return (
    <div className="bvm-screen">
      <header className="bvm-header">
        <button
          type="button"
          className="bvm-back"
          onClick={
            volver ||
            (() => window.history.back())
          }
          aria-label="Volver"
        >
          <Icon nombre="back" tamaño={28} />
        </button>

        <h1>{nombreLote}</h1>

        <span className="bvm-header-badge">
          Control
        </span>
      </header>

      <nav
        className="bvm-tabs"
        aria-label="Controles del lote"
      >
        {PESTANAS.map((t) => (
          <button
            type="button"
            key={t.clave}
            onClick={() =>
              setPestaña(t.clave)
            }
            className={
              pestaña === t.clave
                ? "bvm-tab active"
                : "bvm-tab"
            }
          >
            <Icon
              nombre={t.icono}
              tamaño={20}
            />
            {t.nombre}
          </button>
        ))}
      </nav>

      <div className="bvm-stats">
        <div className="green">
          <Icon nombre="home" />
          <strong>
            {stat(resumen?.enLote)}
          </strong>
          <small>En lote</small>
        </div>

        <div className="red">
          <Icon nombre="down" />
          <strong>
            {stat(resumen?.bajas)}
          </strong>
          <small>Bajas</small>
        </div>

        <div className="amber">
          <Icon nombre="truck" />
          <strong>
            {stat(resumen?.vendidos)}
          </strong>
          <small>Vendidos</small>
        </div>

        <div className="dark">
          <Icon nombre="user" />
          <strong>
            {stat(resumen?.registrados)}
          </strong>
          <small>Registrados</small>
        </div>
      </div>

      <main className="bvm-body">
        {mensaje && !accion && (
          <p
            className="bvm-notice"
            role="status"
          >
            {mensaje}
          </p>
        )}

        {error && (
          <div
            className="bvm-error"
            role="alert"
          >
            {error}

            <button
              type="button"
              onClick={() =>
                void (
                  pestaña === "pesos"
                    ? cargarPesos()
                    : cargarAlimentos()
                )
              }
            >
              Reintentar
            </button>
          </div>
        )}

        {pestaña === "alimentacion" && (
          <>
            <section className="bvm-card bvm-stock-card">
              <div className="bvm-section-heading">
                <Icon
                  nombre="food"
                  tamaño={25}
                />

                <h2>
                  Inventario de alimentos
                </h2>

                <button
                  type="button"
                  className="bvm-circle-button"
                  title="Actualizar"
                  aria-label="Actualizar"
                  onClick={() =>
                    void cargarAlimentos()
                  }
                >
                  <Icon nombre="refresh" />
                </button>
              </div>

              <div className="bvm-summary-pills">
                <div>
                  <span>Disponible</span>
                  <strong>
                    {fmt(totalStock)} kg
                  </strong>
                </div>

                <div>
                  <span>
                    Consumido en este lote
                  </span>
                  <strong>
                    {fmt(totalConsumido)} kg
                  </strong>
                </div>
              </div>

              {cargando ? (
                <p className="bvm-loading">
                  Cargando información…
                </p>
              ) : alimentos.length ? (
                <div className="bvm-table-wrap">
                  <table className="bvm-table">
                    <thead>
                      <tr>
                        <th>Alimento</th>
                        <th>Stock (kg)</th>
                      </tr>
                    </thead>

                    <tbody>
                      {alimentos.map((a) => (
                        <tr key={a.id}>
                          <td>{a.nombre}</td>
                          <td>
                            {fmt(a.stockKg)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                !error && (
                  <Vacio
                    titulo="No hay alimentos registrados"
                  />
                )
              )}

              <div className="bvm-inline-actions">
                <button
                  type="button"
                  className="bvm-secondary"
                  onClick={() =>
                    abrir("alimento")
                  }
                >
                  <Icon
                    nombre="add"
                    tamaño={17}
                  />
                  Nuevo alimento
                </button>

                <button
                  type="button"
                  className="bvm-yellow"
                  onClick={() =>
                    abrir("entrada")
                  }
                >
                  <Icon nombre="add" />
                  Registrar entrada
                </button>
              </div>
            </section>

            <section className="bvm-history">
              <div className="bvm-history-title">
                <h2>
                  Consumos del lote
                </h2>

                <button
                  type="button"
                  className="bvm-yellow"
                  onClick={() =>
                    abrir("consumo")
                  }
                >
                  <Icon nombre="add" />
                  Registrar
                </button>
              </div>

              {cargando ? (
                <p className="bvm-loading">
                  Cargando consumos…
                </p>
              ) : consumos.length ? (
                <div className="bvm-card bvm-record-list">
                  {consumos.map((c) => (
                    <article
                      className="bvm-record"
                      key={c.id}
                    >
                      <div className="bvm-record-icon">
                        <Icon nombre="food" />
                      </div>

                      <div>
                        <strong>
                          {c.alimentoNombre}
                        </strong>

                        <small>
                          {c.fecha}
                          {c.observacion
                            ? ` · ${c.observacion}`
                            : ""}
                        </small>
                      </div>

                      <b>
                        {fmt(c.cantidadKg)} kg
                      </b>
                    </article>
                  ))}
                </div>
              ) : (
                !error && (
                  <Vacio
                    titulo="Sin registros de consumo"
                    detalle="Los consumos de este lote aparecerán aquí."
                  />
                )
              )}
            </section>

            <section className="bvm-history bvm-entry-section">
              <div className="bvm-history-title">
                <h2>
                  Historial de entradas
                </h2>
              </div>

              {cargando ? (
                <p className="bvm-loading">
                  Cargando entradas…
                </p>
              ) : entradas.length ? (
                <div className="bvm-card bvm-record-list">
                  {entradas.map((a) => (
                    <article
                      className="bvm-record"
                      key={a.id}
                    >
                      <div className="bvm-record-icon">
                        <Icon nombre="box" />
                      </div>

                      <div>
                        <strong>
                          {a.alimentoNombre}
                        </strong>

                        <small>
                          {a.fecha}
                          {a.observacion
                            ? ` · ${a.observacion}`
                            : ""}
                        </small>
                      </div>

                      <b>
                        +{fmt(a.cantidadKg)} kg
                      </b>
                    </article>
                  ))}
                </div>
              ) : (
                !error && (
                  <Vacio
                    titulo="Sin entradas registradas"
                  />
                )
              )}
            </section>
          </>
        )}

        {pestaña === "pesos" && (
          <>
            <section className="bvm-card bvm-ideal-card">
              <div className="bvm-section-heading">
                <Icon
                  nombre="scale"
                  tamaño={25}
                />

                <h2>
                  Tabla de Peso Ideal
                </h2>

                <Icon nombre="down" />
              </div>

              <div className="bvm-table-wrap">
                <table className="bvm-table">
                  <thead>
                    <tr>
                      <th>
                        Edad (meses)
                      </th>
                      <th>
                        Machos (kg)
                      </th>
                      <th>
                        Hembras (kg)
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td
                        colSpan={3}
                        className="bvm-table-muted"
                      >
                        Pendiente definir
                        referencias por raza
                        y edad. No se utilizan
                        pesos de pollos.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="bvm-history">
              <div className="bvm-history-title">
                <h2>
                  Historial de pesos
                </h2>

                <button
                  type="button"
                  className="bvm-text-action"
                  onClick={() =>
                    void cargarPesos()
                  }
                  title="Actualizar pesajes"
                >
                  <Icon nombre="refresh" />
                </button>
              </div>

              {cargando ? (
                <p className="bvm-loading">
                  Cargando pesajes…
                </p>
              ) : pesajes.length ? (
                <div className="bvm-card bvm-table-wrap">
                  <table className="bvm-table">
                    <thead>
                      <tr>
                        {columnasPesos.map(
                          (col) => (
                            <th key={col}>
                              {col.replace(
                                /([A-Z])/g,
                                " $1"
                              )}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>

                    <tbody>
                      {pesajes.map((p, i) => (
                        <tr key={i}>
                          {columnasPesos.map(
                            (c) => (
                              <td key={c}>
                                {String(
                                  p[c] ?? "—"
                                )}
                              </td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                !error && (
                  <Vacio
                    titulo="Sin registros de peso"
                  />
                )
              )}
            </section>
          </>
        )}

        {(
          [
            "mortalidad",
            "tratamientos",
            "conversion",
          ] as Pestana[]
        ).includes(pestaña) && (
          <section className="bvm-history">
            <Vacio
              titulo={
                `${
                  PESTANAS.find(
                    (x) =>
                      x.clave === pestaña
                  )?.nombre
                }: sin registros disponibles`
              }
              detalle="La pantalla respeta el diseño de Control. Esta función requiere conectar sus modelos y operaciones GraphQL."
            />
          </section>
        )}
      </main>

      <footer className="bvm-nav">
        {(
          [
            ["wallet", "Ventas"],
            ["document", "Gastos"],
            ["box", "Ingresos"],
            ["scale", "Control"],
            ["calc", "Gestión"],
          ] as const
        ).map(([i, texto]) => (
          <button
            type="button"
            key={texto}
            className={
              texto === "Control"
                ? "bvm-nav-item selected"
                : "bvm-nav-item"
            }
            aria-current={
              texto === "Control"
                ? "page"
                : undefined
            }
            disabled={
              !alNavegar &&
              texto !== "Control"
            }
            onClick={() =>
              alNavegar?.(texto)
            }
          >
            <Icon
              nombre={i}
              tamaño={27}
            />

            <span>{texto}</span>
          </button>
        ))}
      </footer>

      {accion && (
        <div
          className="bvm-modal-overlay"
          role="presentation"
          onMouseDown={(e) => {
            if (
              e.target ===
              e.currentTarget
            ) {
              setAccion(null);
              setMensaje("");
            }
          }}
        >
          <section
            className="bvm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bvm-dialog-title"
          >
            <div className="bvm-modal-handle" />

            <h2 id="bvm-dialog-title">
              {
                {
                  alimento: "Nuevo alimento",
                  entrada:
                    "Registrar entrada de alimento",
                  consumo:
                    "Registrar consumo del lote",
                }[accion]
              }
            </h2>

            <form
              onSubmit={(e) =>
                void guardar(e)
              }
            >
              {accion === "alimento" ? (
                <label>
                  Nombre del alimento

                  <input
                    autoFocus
                    required
                    maxLength={120}
                    value={form.nombre}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        nombre: e.target.value,
                      }))
                    }
                    placeholder="Ej. Pasto, sal mineral"
                  />
                </label>
              ) : (
                <>
                  <label>
                    Alimento

                    <select
                      required
                      value={form.alimentoId}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          alimentoId:
                            e.target.value,
                        }))
                      }
                    >
                      <option value="">
                        Seleccionar alimento
                      </option>

                      {alimentos.map((a) => (
                        <option
                          value={a.id}
                          key={a.id}
                        >
                          {a.nombre}
                          {" "}
                          (stock:
                          {" "}
                          {fmt(a.stockKg)}
                          {" "}kg)
                        </option>
                      ))}
                    </select>
                  </label>

                  {accion === "consumo" && (
                    <label>
                      Lote

                      <input
                        readOnly
                        value={
                          `${nombreLote} ` +
                          `(ID ${loteId})`
                        }
                      />
                    </label>
                  )}

                  <label>
                    Cantidad en kg

                    <input
                      required
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={form.cantidadKg}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          cantidadKg:
                            e.target.value,
                        }))
                      }
                      placeholder="0.00"
                    />
                  </label>

                  <label>
                    Fecha

                    <input
                      type="date"
                      required
                      value={form.fecha}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          fecha:
                            e.target.value,
                        }))
                      }
                    />
                  </label>

                  <label>
                    Observación

                    <textarea
                      rows={2}
                      value={form.observacion}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          observacion:
                            e.target.value,
                        }))
                      }
                      placeholder="Opcional"
                    />
                  </label>
                </>
              )}

              {mensaje && (
                <p
                  className="bvm-form-error"
                  role="alert"
                >
                  {mensaje}
                </p>
              )}

              <div className="bvm-form-actions">
                <button
                  type="button"
                  onClick={() => {
                    setAccion(null);
                    setMensaje("");
                  }}
                  disabled={guardando}
                  className="bvm-secondary"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={guardando}
                  className="bvm-yellow"
                >
                  {guardando
                    ? "Guardando…"
                    : "Guardar"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
