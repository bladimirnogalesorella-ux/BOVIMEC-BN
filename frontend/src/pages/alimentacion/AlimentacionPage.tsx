
import { useEffect, useState, type FormEvent } from "react";
import {
  Wheat,
  Package,
  ArrowDownToLine,
  ArrowUpFromLine,
  Plus,
  RefreshCw,
  Search,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";

type Alimento = {
  id: string;
  nombre: string;
  stockKg: string;
};

type Entrada = {
  id: string;
  alimentoNombre: string;
  cantidadKg: string;
  fecha: string;
  observacion: string | null;
};

type DatosAlimentacion = {
  inventarioAlimentosV2: Alimento[];
  entradasAlimentoV2: Entrada[];
};

type ResultadoMutation = {
  exito: boolean;
  mensaje: string;
};

type Formulario = "NINGUNO" | "ALIMENTO" | "ENTRADA" | "CONSUMO";

const CONSULTA = `
  query InventarioAlimentacion {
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
  }
`;

const MUTACION_CREAR = `
  mutation CrearAlimento($nombre: String!) {
    crearAlimentoV2(nombre: $nombre) {
      exito
      mensaje
    }
  }
`;

const MUTACION_ENTRADA = `
  mutation RegistrarEntrada(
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

const MUTACION_CONSUMO = `
  mutation RegistrarConsumo(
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

function obtenerCookie(nombre: string): string {
  const encontrada = document.cookie
    .split("; ")
    .find((fila) => fila.startsWith(`${nombre}=`));

  return encontrada
    ? decodeURIComponent(encontrada.substring(nombre.length + 1))
    : "";
}

async function obtenerCsrf(): Promise<string> {
  const respuesta = await fetch("/api/auth/csrf/", {
    credentials: "include",
  });

  if (!respuesta.ok) {
    throw new Error("No se pudo obtener la protección CSRF.");
  }

  const datos = await respuesta.json();

  return (
    obtenerCookie("csrftoken") ||
    datos.csrfToken ||
    datos.csrf_token ||
    datos.token ||
    ""
  );
}

async function graphql<T>(
  query: string,
  variables?: Record<string, unknown>,
  signal?: AbortSignal
): Promise<T> {
  const csrf = await obtenerCsrf();

  const respuesta = await fetch("/graphql/", {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(csrf ? { "X-CSRFToken": csrf } : {}),
    },
    body: JSON.stringify({ query, variables }),
    signal,
  });

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`);
  }

  const resultado: {
    data?: T;
    errors?: Array<{ message: string }>;
  } = await respuesta.json();

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors.map((error) => error.message).join("; ")
    );
  }

  if (!resultado.data) {
    throw new Error("GraphQL no devolvió datos.");
  }

  return resultado.data;
}

function fechaHoy(): string {
  const fecha = new Date();

  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");

  return `${anio}-${mes}-${dia}`;
}

function formatoKg(valor: string | number): string {
  return `${Number(valor).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} kg`;
}

function validarCantidad(valor: string): boolean {
  return /^(?:\d+)(?:\.\d{1,2})?$/.test(valor) &&
    Number(valor) > 0;
}

export default function AlimentacionPage() {
  const [datos, setDatos] = useState<DatosAlimentacion>({
    inventarioAlimentosV2: [],
    entradasAlimentoV2: [],
  });

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [recarga, setRecarga] = useState(0);

  const [formulario, setFormulario] =
    useState<Formulario>("NINGUNO");

  const [nombre, setNombre] = useState("");
  const [alimentoId, setAlimentoId] = useState("");
  const [loteId, setLoteId] = useState("");
  const [cantidadKg, setCantidadKg] = useState("");
  const [fecha, setFecha] = useState(fechaHoy());
  const [observacion, setObservacion] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    setCargando(true);
    setError("");

    graphql<DatosAlimentacion>(
      CONSULTA,
      undefined,
      controller.signal
    )
      .then((respuesta) => {
        if (!controller.signal.aborted) {
          setDatos(respuesta);
        }
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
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
  }, [recarga]);

  function actualizar() {
    setRecarga((actual) => actual + 1);
  }

  function abrirFormulario(tipo: Formulario) {
    setFormulario(tipo);
    setError("");
    setMensaje("");

    setNombre("");
    setAlimentoId("");
    setLoteId("");
    setCantidadKg("");
    setFecha(fechaHoy());
    setObservacion("");
  }

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (guardando) return;

    setError("");
    setMensaje("");

    let mutacion = "";
    let variables: Record<string, unknown> = {};
    let campoRespuesta = "";

    if (formulario === "ALIMENTO") {
      if (!nombre.trim()) {
        setError("Escribe el nombre del alimento.");
        return;
      }

      mutacion = MUTACION_CREAR;
      variables = { nombre: nombre.trim() };
      campoRespuesta = "crearAlimentoV2";
    } else {
      if (!alimentoId) {
        setError("Selecciona un alimento.");
        return;
      }

      if (!validarCantidad(cantidadKg)) {
        setError("La cantidad debe ser positiva y tener máximo dos decimales.");
        return;
      }

      if (!fecha || fecha > fechaHoy()) {
        setError("Selecciona una fecha válida, no futura.");
        return;
      }

      variables = {
        alimentoId,
        cantidadKg,
        fecha,
        observacion: observacion.trim(),
      };

      if (formulario === "ENTRADA") {
        mutacion = MUTACION_ENTRADA;
        campoRespuesta = "registrarEntradaAlimentoV2";
      } else if (formulario === "CONSUMO") {
        if (!loteId || !/^\d+$/.test(loteId) || Number(loteId) < 1) {
          setError("Introduce un ID de lote válido.");
          return;
        }

        const alimento = datos.inventarioAlimentosV2.find(
          (item) => item.id === alimentoId
        );

        if (
          alimento &&
          Number(cantidadKg) > Number(alimento.stockKg)
        ) {
          setError("La cantidad supera el stock informado.");
          return;
        }

        variables = { ...variables, loteId };
        mutacion = MUTACION_CONSUMO;
        campoRespuesta = "registrarConsumoAlimentoV2";
      } else {
        return;
      }
    }

    setGuardando(true);

    try {
      const respuesta = await graphql<
        Record<string, ResultadoMutation>
      >(mutacion, variables);

      const resultado = respuesta[campoRespuesta];

      if (!resultado) {
        throw new Error("No se recibió la respuesta de la operación.");
      }

      if (!resultado.exito) {
        setError(resultado.mensaje);
        return;
      }

      setMensaje(resultado.mensaje);
      setFormulario("NINGUNO");
      actualizar();
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "No fue posible guardar el registro."
      );
    } finally {
      setGuardando(false);
    }
  }

  const alimentosFiltrados = datos.inventarioAlimentosV2.filter(
    (item) =>
      item.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const stockTotal = datos.inventarioAlimentosV2.reduce(
    (total, item) => total + Number(item.stockKg),
    0
  );

  const totalEntradas = datos.entradasAlimentoV2.reduce(
    (total, item) => total + Number(item.cantidadKg),
    0
  );

  const nombreFormulario = {
    NINGUNO: "",
    ALIMENTO: "Registrar alimento",
    ENTRADA: "Registrar entrada a bodega",
    CONSUMO: "Registrar consumo de alimento",
  }[formulario];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Alimentación del ganado
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Control de alimentos, existencias, entradas y consumos.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={actualizar}
            disabled={cargando}
            className="flex items-center gap-2 rounded-xl border bg-white px-4 py-2.5 text-sm font-semibold disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Actualizar
          </button>

          <button
            type="button"
            onClick={() => abrirFormulario("ALIMENTO")}
            className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Plus size={17} />
            Alimento
          </button>

          <button
            type="button"
            onClick={() => abrirFormulario("ENTRADA")}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowDownToLine size={17} />
            Entrada
          </button>

          <button
            type="button"
            onClick={() => abrirFormulario("CONSUMO")}
            className="flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowUpFromLine size={17} />
            Consumo
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="flex gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {mensaje && (
        <div role="status" className="flex gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-700">
          <CheckCircle2 size={20} />
          <span>{mensaje}</span>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <Package className="mb-3 text-emerald-600" size={28} />
          <p className="text-sm text-slate-500">Tipos de alimentos</p>
          <p className="text-2xl font-bold">
            {datos.inventarioAlimentosV2.length}
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <Wheat className="mb-3 text-emerald-600" size={28} />
          <p className="text-sm text-slate-500">Stock informado</p>
          <p className="text-2xl font-bold">
            {formatoKg(stockTotal)}
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <ArrowDownToLine
            className="mb-3 text-emerald-600"
            size={28}
          />
          <p className="text-sm text-slate-500">
            Total histórico de entradas
          </p>
          <p className="text-2xl font-bold">
            {formatoKg(totalEntradas)}
          </p>
        </div>
      </div>

      {formulario !== "NINGUNO" && (
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold">
              {nombreFormulario}
            </h2>

            <button
              type="button"
              onClick={() => setFormulario("NINGUNO")}
              disabled={guardando}
              aria-label="Cerrar formulario"
              className="rounded-lg p-2 hover:bg-slate-100"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={guardar} className="space-y-4">
            {formulario === "ALIMENTO" ? (
              <label className="block">
                <span className="mb-1 block text-sm font-medium">
                  Nombre del alimento
                </span>

                <input
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ejemplo: Pasto, heno, balanceado"
                  className="w-full rounded-xl border p-3 outline-none focus:border-emerald-500"
                />
              </label>
            ) : (
              <>
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">
                    Alimento
                  </span>

                  <select
                    required
                    value={alimentoId}
                    onChange={(e) => setAlimentoId(e.target.value)}
                    className="w-full rounded-xl border bg-white p-3"
                  >
                    <option value="">Seleccionar alimento</option>

                    {datos.inventarioAlimentosV2.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.nombre} — {formatoKg(item.stockKg)}
                      </option>
                    ))}
                  </select>
                </label>

                {formulario === "CONSUMO" && (
                  <label className="block">
                    <span className="mb-1 block text-sm font-medium">
                      ID del lote
                    </span>

                    <input
                      type="number"
                      min="1"
                      step="1"
                      required
                      value={loteId}
                      onChange={(e) => setLoteId(e.target.value)}
                      placeholder="ID del lote de ganado"
                      className="w-full rounded-xl border p-3"
                    />

                    <p className="mt-1 text-xs text-slate-500">
                      Utiliza el ID de un lote existente en el módulo Lotes.
                    </p>
                  </label>
                )}

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-sm font-medium">
                      Cantidad en kg
                    </span>

                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      required
                      value={cantidadKg}
                      onChange={(e) => setCantidadKg(e.target.value)}
                      placeholder="0.00"
                      className="w-full rounded-xl border p-3"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-sm font-medium">
                      Fecha
                    </span>

                    <input
                      type="date"
                      required
                      max={fechaHoy()}
                      value={fecha}
                      onChange={(e) => setFecha(e.target.value)}
                      className="w-full rounded-xl border p-3"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1 block text-sm font-medium">
                    Observación
                  </span>

                  <textarea
                    rows={3}
                    value={observacion}
                    onChange={(e) =>
                      setObservacion(e.target.value)
                    }
                    placeholder="Detalles del movimiento"
                    className="w-full rounded-xl border p-3"
                  />
                </label>
              </>
            )}

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setFormulario("NINGUNO")}
                disabled={guardando}
                className="rounded-xl border px-5 py-2.5 font-medium"
              >
                Cancelar
              </button>

              <button
                type="submit"
                disabled={guardando || cargando}
                className="rounded-xl bg-emerald-600 px-5 py-2.5 font-semibold text-white disabled:opacity-50"
              >
                {guardando ? "Guardando..." : "Guardar registro"}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="overflow-hidden rounded-2xl border bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-lg font-semibold">
            Inventario de alimentos
          </h2>

          <label className="flex items-center gap-2 rounded-xl border px-3 py-2">
            <Search size={18} className="text-slate-400" />

            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar alimento"
              aria-label="Buscar alimento"
              className="bg-transparent text-sm outline-none"
            />
          </label>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-5 py-3">Alimento</th>
                <th className="px-5 py-3">Stock</th>
                <th className="px-5 py-3">Estado</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {alimentosFiltrados.map((item) => (
                <tr key={item.id}>
                  <td className="px-5 py-4 font-medium">
                    {item.nombre}
                  </td>

                  <td className="px-5 py-4">
                    {formatoKg(item.stockKg)}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        Number(item.stockKg) > 0
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {Number(item.stockKg) > 0
                        ? "Disponible"
                        : "Sin stock"}
                    </span>
                  </td>
                </tr>
              ))}

              {!alimentosFiltrados.length && (
                <tr>
                  <td colSpan={3} className="p-6 text-center text-slate-500">
                    {cargando
                      ? "Cargando..."
                      : "No se encontraron alimentos."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border bg-white shadow-sm">
        <div className="border-b p-5">
          <h2 className="text-lg font-semibold">
            Historial de entradas
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-5 py-3">Fecha</th>
                <th className="px-5 py-3">Alimento</th>
                <th className="px-5 py-3">Cantidad</th>
                <th className="px-5 py-3">Observación</th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {datos.entradasAlimentoV2.map((entrada) => (
                <tr key={entrada.id}>
                  <td className="px-5 py-4">{entrada.fecha}</td>
                  <td className="px-5 py-4">
                    {entrada.alimentoNombre}
                  </td>
                  <td className="px-5 py-4">
                    {formatoKg(entrada.cantidadKg)}
                  </td>
                  <td className="px-5 py-4">
                    {entrada.observacion || "—"}
                  </td>
                </tr>
              ))}

              {!datos.entradasAlimentoV2.length && (
                <tr>
                  <td colSpan={4} className="p-6 text-center text-slate-500">
                    {cargando
                      ? "Cargando..."
                      : "No hay entradas registradas."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
