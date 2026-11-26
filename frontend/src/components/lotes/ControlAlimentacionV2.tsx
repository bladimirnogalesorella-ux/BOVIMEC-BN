
import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowDownCircle,
  CalendarDays,
  ClipboardList,
  Filter,
  PackagePlus,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Warehouse,
  Wheat,
  X,
} from "lucide-react";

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
  observacion: string | null;
};

type Datos = {
  inventarioAlimentosV2: Alimento[];
  entradasAlimentoV2: Registro[];
  consumosLoteV2: Registro[];
};

type Resultado = {
  exito: boolean;
  mensaje: string;
};

type Modo = "consumo" | "entrada" | "nuevo";
type Vista = "consumos" | "entradas";
type RegistroParaEliminar = {
  tipo: "alimento" | "entrada" | "consumo";
  id: string;
  nombre: string;
  detalle?: string;
};

// ============================================
// CONSULTAS GRAPHQL EXISTENTES
// ============================================

const CONSULTA = `
  query AlimentacionV2($loteId: ID!) {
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

const NUEVO = `
  mutation CrearAlimento($nombre: String!, $cantidadInicialKg: String, $fecha: Date, $observacion: String!) {
    crearAlimentoV2(
      nombre: $nombre, cantidadInicialKg: $cantidadInicialKg, fecha: $fecha, observacion: $observacion
    ) {
      exito
      mensaje
    }
  }
`;

const ENTRADA = `
  mutation Entrada(
    $alimentoId: ID!
    $cantidadKg: String!
    $fecha: Date!
    $observacion: String!
  ) {
    registrarEntradaAlimentoV2(
      alimentoId: $alimentoId
      cantidadKg: $cantidadKg
      fecha: $fecha
      observacion: $observacion
    ) {
      exito
      mensaje
    }
  }
`;

const CONSUMO = `
  mutation Consumo(
    $loteId: ID!
    $alimentoId: ID!
    $cantidadKg: String!
    $fecha: Date!
    $observacion: String!
  ) {
    registrarConsumoAlimentoV2(
      loteId: $loteId
      alimentoId: $alimentoId
      cantidadKg: $cantidadKg
      fecha: $fecha
      observacion: $observacion
    ) {
      exito
      mensaje
    }
  }
`;

const ELIMINAR_ENTRADA = `
  mutation ($id: ID!) {
    eliminar: eliminarEntradaAlimentoV2(entradaId: $id) { exito mensaje }
  }
`;

const ELIMINAR_CONSUMO = `
  mutation ($id: ID!, $loteId: ID!) {
    eliminar: eliminarConsumoAlimentoV2(consumoId: $id, loteId: $loteId) { exito mensaje }
  }
`;

const ELIMINAR_ALIMENTO = `
  mutation ($id: ID!) {
    eliminar: eliminarAlimentoV2(alimentoId: $id) { exito mensaje }
  }
`;

const MUTACIONES_ELIMINACION = {
  alimento: ELIMINAR_ALIMENTO,
  entrada: ELIMINAR_ENTRADA,
  consumo: ELIMINAR_CONSUMO,
};

// ============================================
// FUNCIONES AUXILIARES
// ============================================

function hoyBolivia(): string {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/La_Paz",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const obtener = (tipo: string) =>
    partes.find((p) => p.type === tipo)?.value ?? "";

  return (
    `${obtener("year")}-` +
    `${obtener("month")}-` +
    `${obtener("day")}`
  );
}

function centesimasKg(valor: string): number | null {
  const limpio = valor.trim().replace(",", ".");

  if (!/^\d+(?:\.\d{1,2})?$/.test(limpio)) {
    return null;
  }

  const [entero, decimales = ""] = limpio.split(".");

  const total =
    Number(entero) * 100 +
    Number(decimales.padEnd(2, "0"));

  return Number.isSafeInteger(total) ? total : null;
}

function mostrarKg(centesimas: number): string {
  return (centesimas / 100).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function leerCookie(nombre: string): string {
  const item = document.cookie
    .split(";")
    .map((p) => p.trim())
    .find((p) => p.startsWith(`${nombre}=`));

  return item
    ? decodeURIComponent(item.slice(nombre.length + 1))
    : "";
}

// ============================================
// CONEXIÓN GRAPHQL
// ============================================

async function graphql<T>(
  query: string,
  variables: Record<string, unknown>,
  signal?: AbortSignal
): Promise<T> {
  const csrfRespuesta = await fetch(
    "/api/auth/csrf/",
    {
      credentials: "include",
      signal,
    }
  );

  if (!csrfRespuesta.ok) {
    throw new Error(
      "No se pudo preparar la sesión administrativa."
    );
  }

  const csrfDatos: {
    csrfToken?: string;
    csrf_token?: string;
  } = await csrfRespuesta.json();

  const token =
    leerCookie("csrftoken") ||
    csrfDatos.csrfToken ||
    csrfDatos.csrf_token ||
    "";

  if (!token) {
    throw new Error("No se encontró el token CSRF.");
  }

  const respuesta = await fetch(
    "/graphql/",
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
      `Error HTTP ${respuesta.status} al consultar GraphQL.`
    );
  }

  const json: {
    data?: T;
    errors?: Array<{ message: string }>;
  } = await respuesta.json();

  if (json.errors?.length) {
    throw new Error(
      json.errors
        .map((error) => error.message)
        .join("; ")
    );
  }

  if (!json.data) {
    throw new Error("El servidor no devolvió datos.");
  }

  return json.data;
}

// ============================================
// COMPONENTE CONTROL ALIMENTACIÓN
// ============================================

export default function ControlAlimentacionV2({
  loteId,
}: {
  loteId: number;
}) {
  const [inventario, setInventario] = useState<Alimento[]>(
    []
  );

  const [entradas, setEntradas] = useState<Registro[]>(
    []
  );

  const [consumos, setConsumos] = useState<Registro[]>(
    []
  );

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [revision, setRevision] = useState(0);

  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [vista, setVista] = useState<Vista>("consumos");
  const [modo, setModo] = useState<Modo | null>(null);
  const [pendienteEliminar, setPendienteEliminar] = useState<RegistroParaEliminar | null>(null);

  const [buscar, setBuscar] = useState("");
  const [filtros, setFiltros] = useState(false);
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");

  // Campos de formulario

  const [nombre, setNombre] = useState("");
  const [alimentoId, setAlimentoId] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [fecha, setFecha] = useState(hoyBolivia());
  const [observacion, setObservacion] = useState("");

  // ==========================================
  // CARGAR INFORMACIÓN DE POSTGRESQL
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    setCargando(true);
    setError("");

    void graphql<Datos>(
      CONSULTA,
      { loteId: String(loteId) },
      controller.signal
    )
      .then((datos) => {
        if (controller.signal.aborted) return;

        if (
          !Array.isArray(datos.inventarioAlimentosV2) ||
          !Array.isArray(datos.entradasAlimentoV2) ||
          !Array.isArray(datos.consumosLoteV2)
        ) {
          throw new Error(
            "GraphQL devolvió datos incompletos de alimentación."
          );
        }

        setInventario(datos.inventarioAlimentosV2);
        setEntradas(datos.entradasAlimentoV2);
        setConsumos(datos.consumosLoteV2);
      })
      .catch((fallo: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudo cargar Alimentación."
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controller.abort();
  }, [loteId, revision]);

  // ==========================================
  // TOTALES Y FILTROS
  // ==========================================

  const stockTotal = useMemo(
    () =>
      inventario.reduce(
        (suma, a) =>
          suma + (centesimasKg(a.stockKg) ?? 0),
        0
      ),
    [inventario]
  );

  const consumoTotal = useMemo(
    () =>
      consumos.reduce(
        (suma, r) =>
          suma + (centesimasKg(r.cantidadKg) ?? 0),
        0
      ),
    [consumos]
  );

  const registros =
    vista === "consumos" ? consumos : entradas;

  const filtrados = useMemo(() => {
    const termino = buscar
      .trim()
      .toLocaleLowerCase("es");

    return registros
      .filter(
        (r) =>
          (!desde || r.fecha >= desde) &&
          (!hasta || r.fecha <= hasta) &&
          (!termino ||
            `${r.alimentoNombre} ${r.observacion ?? ""}`
              .toLocaleLowerCase("es")
              .includes(termino))
      )
      .sort((a, b) => b.fecha.localeCompare(a.fecha));
  }, [registros, buscar, desde, hasta]);

  const seleccionado = inventario.find(
    (a) => a.id === alimentoId
  );

  const cantidadCent = centesimasKg(cantidad);
  const tieneCantidadInicial = modo === "nuevo" && cantidad.trim() !== "";

  const stockSeleccionado = seleccionado
    ? centesimasKg(seleccionado.stockKg)
    : null;

  const consumoExcesivo =
    modo === "consumo" &&
    cantidadCent !== null &&
    stockSeleccionado !== null &&
    cantidadCent > stockSeleccionado;

  // ==========================================
  // ABRIR FORMULARIOS
  // ==========================================

  function abrir(nuevoModo: Modo, id?: string) {
    setModo(nuevoModo);
    setNombre("");
    const conStock = nuevoModo === "consumo"
      ? inventario.find((alimento) => (centesimasKg(alimento.stockKg) ?? 0) > 0)
      : undefined;
    setAlimentoId(id ?? conStock?.id ?? inventario[0]?.id ?? "");
    setCantidad("");
    setFecha(hoyBolivia());
    setObservacion("");
    setError("");
    setMensaje("");
  }

  function actualizar() {
    setMensaje("");
    setRevision((v) => v + 1);
  }

  // ==========================================
  // GUARDAR CON MUTACIONES EXISTENTES
  // ==========================================

  async function guardar(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (!modo || guardando || cargando) return;

    setError("");
    setMensaje("");

    let query = NUEVO;
    let clave = "crearAlimentoV2";
    let variables: Record<string, unknown>;

    if (modo === "nuevo") {
      const nombreLimpio = nombre.trim();

      if (!nombreLimpio) {
        setError("Escribí el nombre del alimento.");
        return;
      }

      if (tieneCantidadInicial && (cantidadCent === null || cantidadCent <= 0)) {
        setError("Ingresá una cantidad positiva con máximo dos decimales.");
        return;
      }
      if (tieneCantidadInicial && (!fecha || fecha > hoyBolivia())) {
        setError("Seleccioná una fecha válida que no sea futura.");
        return;
      }

      variables = {
        nombre: nombreLimpio,
        cantidadInicialKg: tieneCantidadInicial && cantidadCent !== null
          ? (cantidadCent / 100).toFixed(2)
          : null,
        fecha: tieneCantidadInicial ? fecha : null,
        observacion: observacion.trim(),
      };
    } else {
      if (!seleccionado) {
        setError(
          "Seleccioná un alimento del inventario."
        );
        return;
      }

      if (
        cantidadCent === null ||
        cantidadCent <= 0
      ) {
        setError(
          "Ingresá una cantidad positiva con máximo dos decimales."
        );
        return;
      }

      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(fecha) ||
        fecha > hoyBolivia()
      ) {
        setError(
          "Seleccioná una fecha válida que no sea futura."
        );
        return;
      }

      if (modo === "consumo") {
        if (stockSeleccionado === null) {
          setError(
            "El stock no es válido. Actualizá el inventario."
          );
          return;
        }

        if (cantidadCent > stockSeleccionado) {
          setError(
            `Stock insuficiente: ${mostrarKg(stockSeleccionado)} kg disponibles.`
          );
          return;
        }
      }

      query = modo === "entrada" ? ENTRADA : CONSUMO;

      clave =
        modo === "entrada"
          ? "registrarEntradaAlimentoV2"
          : "registrarConsumoAlimentoV2";

      variables = {
        alimentoId: seleccionado.id,
        cantidadKg: (cantidadCent / 100).toFixed(2),
        fecha,
        observacion: observacion.trim(),
        ...(modo === "consumo"
          ? { loteId: String(loteId) }
          : {}),
      };
    }

    setGuardando(true);

    try {
      const datos = await graphql<
        Record<string, Resultado>
      >(query, variables);

      const resultado = datos[clave];

      if (!resultado?.exito) {
        throw new Error(
          resultado?.mensaje ||
            "No se pudo guardar el registro."
        );
      }

      setModo(null);
      if (modo === "consumo") setVista("consumos");
      if (modo === "entrada" || tieneCantidadInicial) setVista("entradas");

      setMensaje(
        resultado.mensaje ||
          "Registro guardado correctamente."
      );

      setRevision((v) => v + 1);
    } catch (fallo: unknown) {
      setError(
        fallo instanceof Error
          ? fallo.message
          : "No se pudo guardar."
      );
    } finally {
      setGuardando(false);
    }
  }

  async function eliminarRegistro() {
    if (!pendienteEliminar || guardando) return;

    const { id, tipo } = pendienteEliminar;
    const variables = tipo === "consumo" ? { id, loteId: String(loteId) } : { id };

    setError("");
    setMensaje("");
    setGuardando(true);
    try {
      const { eliminar } = await graphql<{ eliminar: Resultado }>(
        MUTACIONES_ELIMINACION[tipo],
        variables
      );
      if (!eliminar?.exito) {
        throw new Error(eliminar?.mensaje || "No se pudo eliminar el registro.");
      }
      setPendienteEliminar(null);
      setMensaje(eliminar.mensaje);
      setRevision((v) => v + 1);
    } catch (fallo) {
      setError(fallo instanceof Error ? fallo.message : "No se pudo eliminar el registro.");
    } finally {
      setGuardando(false);
    }
  }

  // ==========================================
  // INTERFAZ
  // ==========================================

  return (
    <div className="space-y-6 bg-[#f3f4f7] px-4 pb-8 pt-5 sm:px-6">
      {/* RESUMEN DE ALIMENTACIÓN */}

      <section className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 px-5 py-5">
          <div className="flex items-center gap-3">
            <Wheat
              className="shrink-0 text-[#1696c7]"
              size={26}
            />

            <h2 className="text-xl font-extrabold text-slate-900">
              Alimentación del lote
            </h2>
          </div>

          <button
            type="button"
            title="Actualizar datos"
            aria-label="Actualizar datos"
            disabled={cargando || guardando}
            onClick={actualizar}
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw
              size={20}
              className={
                cargando ? "animate-spin" : ""
              }
            />
          </button>
        </div>

        <div className="grid grid-cols-3 border-t border-slate-100 text-center">
          <div className="border-r border-slate-200 px-2 py-4">
            <p className="text-lg font-extrabold text-[#159cc0]">
              {cargando ? "—" : inventario.length}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Alimentos
            </p>
          </div>

          <div className="border-r border-slate-200 px-2 py-4">
            <p className="text-lg font-extrabold text-[#0ead95]">
              {cargando
                ? "—"
                : mostrarKg(stockTotal)}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Stock (kg)
            </p>
          </div>

          <div className="px-2 py-4">
            <p className="text-lg font-extrabold text-[#de9d35]">
              {cargando
                ? "—"
                : mostrarKg(consumoTotal)}
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Consumido (kg)
            </p>
          </div>
        </div>
      </section>

      {/* MENSAJES */}

      {mensaje && (
        <p
          role="status"
          className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          {mensaje}
        </p>
      )}

      {error && !modo && !pendienteEliminar && (
        <p
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {/* EXISTENCIAS EN BODEGA */}

      <section className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5">
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <Warehouse
              className="text-[#1598c8]"
              size={24}
            />

            Existencias en bodega
          </h2>

          <button
            type="button"
            onClick={() => abrir("nuevo")}
            disabled={guardando}
            className="flex items-center gap-1 rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 disabled:opacity-50"
          >
            <Plus size={17} />
            Nuevo alimento
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#1d2d4e] text-white">
                <th className="px-5 py-3 font-semibold">
                  Alimento
                </th>

                <th className="px-5 py-3 text-right font-semibold">
                  Disponible (kg)
                </th>
                <th className="px-3 py-3">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>

            <tbody>
              {inventario.map((a, index) => {
                const stock = centesimasKg(a.stockKg);

                return (
                  <tr
                    key={a.id}
                    className={
                      index % 2
                        ? "bg-[#eef6fd]"
                        : "bg-[#e1effb]"
                    }
                  >
                    <td className="px-5 py-3 font-semibold text-slate-700">
                      {a.nombre}
                    </td>

                    <td
                      className={`px-5 py-3 text-right font-bold ${
                        stock === 0
                          ? "text-red-600"
                          : "text-slate-700"
                      }`}
                    >
                      {stock === null
                        ? "Dato inválido"
                        : mostrarKg(stock)}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <div className="inline-flex flex-wrap items-center justify-end gap-1">
                        <button
                          type="button"
                          disabled={cargando || guardando}
                          onClick={() => abrir("entrada", a.id)}
                          aria-label={`Añadir kilos de ${a.nombre}`}
                          className="whitespace-nowrap rounded-lg bg-white px-2 py-2 text-xs font-bold text-sky-800 disabled:opacity-50 sm:px-3"
                        >
                          Añadir kg
                        </button>
                        <button
                          type="button"
                          disabled={cargando || guardando}
                          onClick={() => abrir("consumo", a.id)}
                          aria-label={`Registrar consumo de ${a.nombre}`}
                          className="whitespace-nowrap rounded-lg bg-[#ffff65] px-2 py-2 text-xs font-bold text-slate-900 disabled:opacity-50 sm:px-3"
                        >
                          Registrar consumo
                        </button>
                        <button
                          type="button"
                          disabled={cargando || guardando}
                          aria-label={`Eliminar alimento ${a.nombre}`}
                          title="Eliminar alimento"
                          onClick={() => {
                            setError("");
                            setPendienteEliminar({ tipo: "alimento", id: a.id, nombre: a.nombre });
                          }}
                          className="rounded-lg p-2 text-red-700 hover:bg-red-50 disabled:opacity-50"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {!cargando &&
                inventario.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-5 py-10 text-center text-slate-400"
                    >
                      Sin alimentos registrados
                    </td>
                  </tr>
                )}

              {cargando && (
                <tr>
                  <td
                    colSpan={3}
                    className="px-5 py-7 text-center text-slate-500"
                  >
                    Consultando existencias...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* HISTORIALES */}

      <section>
        <div className="mb-4 flex items-center gap-2 overflow-x-auto border-b border-slate-200">
          <button
            type="button"
            onClick={() => setVista("consumos")}
            className={`shrink-0 border-b-[3px] px-3 py-3 text-sm font-bold ${
              vista === "consumos"
                ? "border-[#1598ce] text-[#1598ce]"
                : "border-transparent text-slate-400"
            }`}
          >
            Consumos del lote
          </button>

          <button
            type="button"
            onClick={() => setVista("entradas")}
            className={`shrink-0 border-b-[3px] px-3 py-3 text-sm font-bold ${
              vista === "entradas"
                ? "border-[#1598ce] text-[#1598ce]"
                : "border-transparent text-slate-400"
            }`}
          >
            Entradas a bodega
          </button>
        </div>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            {vista === "consumos"
              ? "Historial de consumo"
              : "Historial de entradas"}
          </h2>

          <button
            type="button"
            disabled={cargando || guardando}
            onClick={() =>
              abrir(
                vista === "consumos"
                  ? "consumo"
                  : "entrada"
              )
            }
            className="flex min-h-14 items-center gap-2 rounded-[18px] bg-[#ffff65] px-5 py-3 font-extrabold text-slate-950 shadow-md disabled:opacity-50"
          >
            <Plus size={25} />
            {vista === "consumos" ? "Registrar consumo" : "Registrar entrada"}
          </button>
        </div>

        {/* BÚSQUEDA */}

        <div className="mb-3 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <Search
            size={20}
            className="shrink-0 text-slate-400"
          />

          <input
            type="search"
            value={buscar}
            onChange={(e) => setBuscar(e.target.value)}
            placeholder="Buscar alimento u observación..."
            className="w-full min-w-0 bg-transparent text-sm outline-none"
          />
        </div>

        {/* FILTROS */}

        <button
          type="button"
          onClick={() => setFiltros((f) => !f)}
          aria-expanded={filtros}
          className="mb-4 flex items-center gap-2 text-sm text-slate-500"
        >
          <Filter size={17} />
          Filtrar por fecha
        </button>

        {filtros && (
          <div className="mb-4 grid grid-cols-2 gap-3 rounded-2xl bg-white p-4">
            <label className="flex min-w-0 flex-col gap-2 text-xs font-semibold text-slate-600">
              Desde

              <input
                type="date"
                value={desde}
                max={hasta || hoyBolivia()}
                onChange={(e) =>
                  setDesde(e.target.value)
                }
                className="w-full min-w-0 rounded-lg border border-slate-200 p-2"
              />
            </label>

            <label className="flex min-w-0 flex-col gap-2 text-xs font-semibold text-slate-600">
              Hasta

              <input
                type="date"
                value={hasta}
                min={desde || undefined}
                max={hoyBolivia()}
                onChange={(e) =>
                  setHasta(e.target.value)
                }
                className="w-full min-w-0 rounded-lg border border-slate-200 p-2"
              />
            </label>

            <button
              type="button"
              onClick={() => {
                setDesde("");
                setHasta("");
              }}
              className="col-span-2 text-right text-xs font-bold text-sky-700"
            >
              Limpiar fechas
            </button>
          </div>
        )}

        {/* LISTADO */}

        {cargando ? (
          <p className="py-16 text-center text-slate-500">
            Cargando registros...
          </p>
        ) : filtrados.length === 0 ? (
          <div className="flex min-h-[245px] flex-col items-center justify-center gap-3 text-center text-[#a0a5aa]">
            <ClipboardList
              size={51}
              strokeWidth={1.6}
            />

            <p className="text-lg">
              {buscar || desde || hasta
                ? "No hay resultados para estos filtros"
                : vista === "consumos"
                  ? "Sin registros de consumo"
                  : "Sin entradas registradas"}
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <span className="text-sm font-semibold text-slate-600">
                {filtrados.length} registros
              </span>

              <span className="text-xs text-slate-400">
                <CalendarDays size={16} />
              </span>
            </div>

            {filtrados.map((r) => (
              <article
                key={r.id}
                className="flex items-start gap-3 border-b border-slate-100 px-5 py-4 last:border-0"
              >
                <div
                  className={`rounded-xl p-3 ${
                    vista === "consumos"
                      ? "bg-amber-50 text-amber-600"
                      : "bg-emerald-50 text-emerald-600"
                  }`}
                >
                  {vista === "consumos" ? (
                    <ArrowDownCircle size={22} />
                  ) : (
                    <PackagePlus size={22} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900">
                    {r.alimentoNombre}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {r.fecha}
                  </p>

                  {r.observacion && (
                    <p className="mt-2 break-words text-xs text-slate-500">
                      {r.observacion}
                    </p>
                  )}
                </div>

                <strong className="whitespace-nowrap text-sm text-slate-800">
                  {vista === "consumos" ? "−" : "+"}
                  {r.cantidadKg} kg
                </strong>
                <button
                  type="button"
                  disabled={guardando}
                  aria-label={`Eliminar ${vista === "consumos" ? "consumo" : "entrada"} de ${r.alimentoNombre} del ${r.fecha}`}
                  title="Eliminar registro"
                  onClick={() => {
                    setError("");
                    setPendienteEliminar({
                      tipo: vista === "consumos" ? "consumo" : "entrada",
                      id: r.id,
                      nombre: r.alimentoNombre,
                      detalle: `${r.cantidadKg} kg · ${r.fecha}`,
                    });
                  }}
                  className="rounded-lg p-2 text-red-700 hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 size={18} />
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      {pendienteEliminar && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="alimentacion-eliminar-titulo"
            className="w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl"
          >
            <h2 id="alimentacion-eliminar-titulo" className="text-lg font-bold">
              Eliminar {pendienteEliminar.tipo}
            </h2>
            <p className="mt-2 text-sm text-slate-700">
              {pendienteEliminar.nombre}
              {pendienteEliminar.detalle && ` · ${pendienteEliminar.detalle}`}
            </p>
            {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                disabled={guardando}
                onClick={() => {
                  setPendienteEliminar(null);
                  setError("");
                }}
                className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-bold"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={guardando}
                onClick={() => void eliminarRegistro()}
                className="rounded-xl bg-red-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-50"
              >
                {guardando ? "Eliminando..." : "Eliminar"}
              </button>
            </div>
          </section>
        </div>
      )}

      {/* FORMULARIO MODAL INFERIOR */}

      {modo && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/55 sm:items-center"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget &&
              !guardando
            ) {
              setModo(null);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="alimentacion-form-title"
            className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-t-[30px] bg-white p-5 shadow-2xl sm:rounded-[26px] sm:p-7"
          >
            <div className="mx-auto mb-5 h-1.5 w-14 rounded-full bg-slate-300 sm:hidden" />

            <div className="mb-5 flex items-center justify-between gap-3">
              <h2
                id="alimentacion-form-title"
                className="text-xl font-extrabold text-slate-900"
              >
                {modo === "nuevo"
                  ? "Nuevo alimento"
                  : modo === "entrada"
                    ? "Registrar entrada a bodega"
                    : "Registrar consumo del lote"}
              </h2>

              <button
                type="button"
                aria-label="Cerrar"
                disabled={guardando}
                onClick={() => setModo(null)}
                className="rounded-full p-2 text-slate-500 disabled:opacity-50"
              >
                <X size={23} />
              </button>
            </div>

            <form
              onSubmit={(e) => void guardar(e)}
              className="space-y-4"
            >
              {modo === "nuevo" ? (
                <label className="block space-y-2 text-sm font-semibold text-slate-700">
                  Nombre del alimento

                  <input
                    autoFocus
                    required
                    maxLength={120}
                    value={nombre}
                    onChange={(e) =>
                      setNombre(e.target.value)
                    }
                    placeholder="Ejemplo: Heno de alfalfa"
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-sky-500"
                  />
                </label>
              ) : (
                <>
                  <label className="block space-y-2 text-sm font-semibold text-slate-700">
                    Alimento

                    <select
                      required
                      value={alimentoId}
                      onChange={(e) =>
                        setAlimentoId(e.target.value)
                      }
                      className="w-full rounded-xl border border-slate-200 p-3"
                    >
                      <option value="">
                        Seleccionar alimento
                      </option>

                      {inventario.map((a) => (
                        <option
                          key={a.id}
                          value={a.id}
                        >
                          {a.nombre} — {a.stockKg} kg
                        </option>
                      ))}
                    </select>
                  </label>

                  {modo === "consumo" &&
                    seleccionado && (
                      <p
                        className={`rounded-xl p-3 text-sm ${
                          consumoExcesivo
                            ? "bg-red-50 text-red-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        Disponible:{" "}
                        {stockSeleccionado === null
                          ? "—"
                          : mostrarKg(
                              stockSeleccionado
                            )}{" "}
                        kg

                        {consumoExcesivo
                          ? " — cantidad superior al stock"
                          : ""}
                      </p>
                    )}

                  {modo === "consumo" && seleccionado &&
                    (stockSeleccionado === 0 || consumoExcesivo) && (
                      <button
                        type="button"
                        disabled={guardando}
                        onClick={() => abrir("entrada", seleccionado.id)}
                        className="text-sm font-bold text-sky-800 underline"
                      >
                        Registrar entrada para {seleccionado.nombre}
                      </button>
                    )}
                </>
              )}

              <div className="grid grid-cols-2 gap-3">
                <label className="block min-w-0 space-y-2 text-sm font-semibold text-slate-700">
                  {modo === "nuevo" ? "Kilos iniciales (opcional)" : "Cantidad (kg)"}
                  <input
                    required={modo !== "nuevo"}
                    type="text"
                    inputMode="decimal"
                    placeholder="Ej. 25,50"
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                    className="w-full min-w-0 rounded-xl border border-slate-200 p-3"
                  />
                </label>
                {(modo !== "nuevo" || tieneCantidadInicial) && (
                  <label className="block min-w-0 space-y-2 text-sm font-semibold text-slate-700">
                    Fecha
                    <input
                      required
                      type="date"
                      max={hoyBolivia()}
                      value={fecha}
                      onChange={(e) => setFecha(e.target.value)}
                      className="w-full min-w-0 rounded-xl border border-slate-200 p-3"
                    />
                  </label>
                )}
              </div>

              {(modo !== "nuevo" || tieneCantidadInicial) && (
                <label className="block space-y-2 text-sm font-semibold text-slate-700">
                  Observación
                  <textarea
                    rows={3}
                    value={observacion}
                    onChange={(e) => setObservacion(e.target.value)}
                    placeholder="Opcional"
                    className="w-full rounded-xl border border-slate-200 p-3"
                  />
                </label>
              )}

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
                >
                  {error}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  disabled={guardando}
                  onClick={() => setModo(null)}
                  className="flex-1 rounded-2xl bg-slate-100 px-4 py-3 font-bold text-slate-700 disabled:opacity-50"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={
                    guardando ||
                    cargando ||
                    consumoExcesivo
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#ffff65] px-4 py-3 font-extrabold text-slate-900 disabled:opacity-50"
                >
                  <Plus size={19} />

                  {guardando
                    ? "Guardando..."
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
