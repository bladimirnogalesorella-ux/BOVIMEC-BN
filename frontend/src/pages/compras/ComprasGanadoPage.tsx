
import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";

import {
  AlertCircle,
  Beef,
  CheckCircle2,
  History,
  Plus,
  RefreshCw,
  Search,
  ShoppingCart,
  UserRoundPlus,
  X,
} from "lucide-react";

import EnlaceVolver from "../../components/layout/EnlaceVolver";

const API = "";

// ==============================================
// TIPOS REALES DEL BACKEND
// ==============================================

type Proveedor = {
  id: string;
  nombre: string;
  numeroDocumento: string | null;
  telefono: string;
  activo: boolean;
};

type Ganado = {
  id: string;
  codigo: string;
  nombreIdentificador: string;
  estado: string;
};

type DetalleCompra = {
  ganadoId: string;
  precioCompra: string;
};

type Compra = {
  id: string;
  proveedorNombre: string;
  fechaCompra: string;
  observaciones: string;
  total: string;
  detalles: DetalleCompra[];
};

type DatosCompras = {
  proveedoresGanado: Proveedor[];
  comprasGanado: Compra[];
  ganadoAdministrativo: Ganado[];
};

type ResultadoProveedor = {
  exito: boolean;
  mensaje: string;
  proveedor: { id: string } | null;
};

type ResultadoCompra = {
  exito: boolean;
  mensaje: string;
  compra: { id: string } | null;
};

// ==============================================
// CONSULTAS GRAPHQL EXISTENTES
// ==============================================

const CONSULTA = `
  query ComprasBoviMec {
    proveedoresGanado {
      id
      nombre
      numeroDocumento
      telefono
      activo
    }
    comprasGanado {
      id
      proveedorNombre
      fechaCompra
      observaciones
      total
      detalles {
        ganadoId
        precioCompra
      }
    }
    ganadoAdministrativo {
      id
      codigo
      nombreIdentificador
      estado
    }
  }
`;

const CREAR_PROVEEDOR = `
  mutation CrearProveedor(
    $datos: NuevoProveedorGanadoInput!
  ) {
    registrarProveedorGanado(datos: $datos) {
      exito
      mensaje
      proveedor {
        id
      }
    }
  }
`;

const CREAR_COMPRA = `
  mutation CrearCompra(
    $datos: NuevaCompraGanadoInput!
  ) {
    registrarCompraGanado(datos: $datos) {
      exito
      mensaje
      compra {
        id
      }
    }
  }
`;

// ==============================================
// CONEXIÓN CON DJANGO
// ==============================================

function obtenerCookie(nombre: string): string {
  const parte = document.cookie
    .split("; ")
    .find((item) => item.startsWith(nombre + "="));

  return parte
    ? decodeURIComponent(parte.substring(nombre.length + 1))
    : "";
}

async function graphql<T>(
  query: string,
  variables: Record<string, unknown> = {},
  signal?: AbortSignal
): Promise<T> {
  const csrfRespuesta = await fetch(
    `${API}/api/auth/csrf/`,
    {
      credentials: "include",
      signal,
    }
  );

  if (!csrfRespuesta.ok) {
    throw new Error(
      "No se pudo verificar la sesión administrativa."
    );
  }

  const csrfDatos: {
    csrfToken?: string;
    csrf_token?: string;
  } = await csrfRespuesta.json();

  const token =
    obtenerCookie("csrftoken") ||
    csrfDatos.csrfToken ||
    csrfDatos.csrf_token ||
    "";

  if (!token) {
    throw new Error(
      "No se encontró el token CSRF."
    );
  }

  const respuesta = await fetch(`${API}/graphql/`, {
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
  });

  if (!respuesta.ok) {
    throw new Error(
      `Error HTTP ${respuesta.status} al consultar Django.`
    );
  }

  const resultado: {
    data?: T;
    errors?: Array<{ message: string }>;
  } = await respuesta.json();

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors
        .map((error) => error.message)
        .join("; ")
    );
  }

  if (!resultado.data) {
    throw new Error(
      "Django no devolvió los datos solicitados."
    );
  }

  return resultado.data;
}

// ==============================================
// UTILIDADES
// ==============================================

function fechaHoy(): string {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/La_Paz",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const parte = (tipo: string) =>
    partes.find((item) => item.type === tipo)?.value ?? "";

  return `${parte("year")}-${parte("month")}-${parte("day")}`;
}

function precioValido(valor: string): string | null {
  const texto = valor.trim().replace(",", ".");

  if (!/^\d{1,10}(\.\d{1,2})?$/.test(texto)) {
    return null;
  }

  const numero = Number(texto);

  if (!Number.isFinite(numero)) {
    return null;
  }

  return numero.toFixed(2);
}

function dinero(valor: number | string): string {
  return `Bs ${Number(valor).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

const CAMPO =
  "w-full rounded-xl border border-slate-300 bg-white " +
  "px-3 py-2.5 text-sm outline-none focus:border-blue-500";

const BOTON =
  "rounded-xl bg-yellow-200 px-4 py-2.5 " +
  "text-sm font-bold text-slate-900 " +
  "hover:bg-yellow-300 disabled:opacity-50";

// ==============================================
// COMPONENTE PRINCIPAL
// ==============================================

export default function ComprasGanadoPage() {
  const hoy = fechaHoy();

  const [datos, setDatos] =
    useState<DatosCompras | null>(null);

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [revision, setRevision] = useState(0);

  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  const [mostrarProveedor, setMostrarProveedor] =
    useState(false);

  const [mostrarCompra, setMostrarCompra] =
    useState(false);

  // Proveedor
  const [nombreProveedor, setNombreProveedor] =
    useState("");

  const [documento, setDocumento] = useState("");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");

  // Compra
  const [proveedorId, setProveedorId] = useState("");
  const [fechaCompra, setFechaCompra] = useState(hoy);
  const [observaciones, setObservaciones] = useState("");
  const [busqueda, setBusqueda] = useState("");

  const [seleccion, setSeleccion] = useState<
    Record<string, string>
  >({});

  // ==========================================
  // CARGAR DATOS
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();

    setCargando(true);
    setError("");

    graphql<DatosCompras>(
      CONSULTA,
      {},
      controller.signal
    )
      .then((respuesta) => {
        if (!controller.signal.aborted) {
          setDatos(respuesta);
        }
      })
      .catch((fallo: unknown) => {
        if (!controller.signal.aborted) {
          setDatos(null);
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudieron cargar los datos."
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controller.abort();
  }, [revision]);

  // ==========================================
  // ANIMALES SIN COMPRA REGISTRADA
  // ==========================================

  const animalesDisponibles = useMemo(() => {
    if (!datos) return [];

    const comprados = new Set(
      datos.comprasGanado.flatMap((compra) =>
        compra.detalles.map((detalle) =>
          String(detalle.ganadoId)
        )
      )
    );

    return datos.ganadoAdministrativo.filter(
      (animal) => !comprados.has(String(animal.id))
    );
  }, [datos]);

  const animalesFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return animalesDisponibles.filter(
      (animal) =>
        animal.codigo.toLowerCase().includes(texto) ||
        animal.nombreIdentificador
          .toLowerCase()
          .includes(texto)
    );
  }, [animalesDisponibles, busqueda]);

  const seleccionados = Object.entries(seleccion);

  const preciosCorrectos = seleccionados.every(
    ([, precio]) => precioValido(precio) !== null
  );

  const totalCompra = seleccionados.reduce(
    (total, [, precio]) =>
      total + Number(precioValido(precio) ?? 0),
    0
  );

  const totalHistorico =
    datos?.comprasGanado.reduce(
      (total, compra) => total + Number(compra.total),
      0
    ) ?? 0;

  const mapaAnimales = useMemo(() => {
    return new Map(
      (datos?.ganadoAdministrativo ?? []).map(
        (animal) => [animal.id, animal]
      )
    );
  }, [datos]);

  function actualizar() {
    setRevision((valor) => valor + 1);
  }

  // ==========================================
  // REGISTRAR PROVEEDOR
  // ==========================================

  async function guardarProveedor(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando) return;

    setGuardando(true);
    setError("");
    setExito("");

    try {
      const respuesta = await graphql<{
        registrarProveedorGanado: ResultadoProveedor;
      }>(CREAR_PROVEEDOR, {
        datos: {
          nombre: nombreProveedor.trim(),
          numeroDocumento: documento.trim() || null,
          telefono: telefono.trim(),
          direccion: direccion.trim(),
        },
      });

      const resultado =
        respuesta.registrarProveedorGanado;

      if (!resultado.exito) {
        throw new Error(resultado.mensaje);
      }

      if (resultado.proveedor) {
        setProveedorId(resultado.proveedor.id);
      }

      setMostrarProveedor(false);
      setNombreProveedor("");
      setDocumento("");
      setTelefono("");
      setDireccion("");

      setExito(resultado.mensaje);
      actualizar();
    } catch (fallo: unknown) {
      setError(
        fallo instanceof Error
          ? fallo.message
          : "No se pudo registrar el proveedor."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ==========================================
  // REGISTRAR COMPRA
  // ==========================================

  async function guardarCompra(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando || cargando || !datos) return;

    setError("");
    setExito("");

    if (!proveedorId) {
      setError("Selecciona un proveedor.");
      return;
    }

    if (!fechaCompra || fechaCompra > hoy) {
      setError("La fecha de compra no es válida.");
      return;
    }

    if (!seleccionados.length) {
      setError("Selecciona al menos un animal.");
      return;
    }

    if (!preciosCorrectos) {
      setError(
        "Cada animal necesita un precio válido " +
        "con máximo dos decimales."
      );
      return;
    }

    setGuardando(true);

    try {
      const respuesta = await graphql<{
        registrarCompraGanado: ResultadoCompra;
      }>(CREAR_COMPRA, {
        datos: {
          proveedorId,
          fechaCompra,
          observaciones: observaciones.trim(),
          detalles: seleccionados.map(
            ([ganadoId, precioCompra]) => ({
              ganadoId,
              precioCompra: precioValido(precioCompra),
            })
          ),
        },
      });

      const resultado =
        respuesta.registrarCompraGanado;

      if (!resultado.exito) {
        throw new Error(resultado.mensaje);
      }

      setExito(resultado.mensaje);
      setMostrarCompra(false);
      setSeleccion({});
      setProveedorId("");
      setObservaciones("");
      setFechaCompra(hoy);
      setBusqueda("");

      actualizar();
    } catch (fallo: unknown) {
      setError(
        fallo instanceof Error
          ? fallo.message
          : "No se pudo registrar la compra."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ==========================================
  // INTERFAZ
  // ==========================================

  return (
    <main className="min-h-screen bg-[#f3f4f8] px-4 py-6">
      <div className="mx-auto max-w-6xl space-y-5">
        <EnlaceVolver />

        {/* CABECERA */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <ShoppingCart
                className="text-emerald-600"
                size={24}
              />
              <h1 className="text-2xl font-bold text-slate-900">
                Compras de ganado
              </h1>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Adquisiciones, proveedores y costos por animal.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={actualizar}
              disabled={cargando || guardando}
              className="rounded-xl border bg-white p-3"
              title="Actualizar"
            >
              <RefreshCw size={18} />
            </button>

            <button
              type="button"
              onClick={() => setMostrarProveedor((v) => !v)}
              className="rounded-xl border border-emerald-500 bg-white px-4 py-2.5 text-sm font-bold text-emerald-700"
            >
              <span className="inline-flex items-center gap-2">
                <UserRoundPlus size={17} />
                Nuevo proveedor
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMostrarCompra(true)}
              className={BOTON}
            >
              <span className="inline-flex items-center gap-2">
                <Plus size={17} />
                Registrar compra
              </span>
            </button>
          </div>
        </header>

        {/* MENSAJES */}
        {error && (
          <div
            role="alert"
            className="flex gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={18} className="shrink-0" />
            {error}
          </div>
        )}

        {exito && (
          <div
            role="status"
            className="flex gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700"
          >
            <CheckCircle2 size={18} className="shrink-0" />
            {exito}
          </div>
        )}

        {/* INDICADORES */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <ShoppingCart className="text-blue-600" />
            <p className="mt-3 text-sm text-slate-500">
              Compras registradas
            </p>
            <p className="text-2xl font-bold">
              {cargando || !datos
                ? "—"
                : datos.comprasGanado.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <Beef className="text-emerald-600" />
            <p className="mt-3 text-sm text-slate-500">
              Animales sin compra registrada
            </p>
            <p className="text-2xl font-bold">
              {cargando || !datos
                ? "—"
                : animalesDisponibles.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <History className="text-amber-600" />
            <p className="mt-3 text-sm text-slate-500">
              Valor histórico de compras
            </p>
            <p className="text-2xl font-bold">
              {cargando || !datos
                ? "—"
                : dinero(totalHistorico)}
            </p>
          </div>
        </div>

        {/* NUEVO PROVEEDOR */}
        {mostrarProveedor && (
          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold">
                Registrar proveedor
              </h2>
              <button
                type="button"
                onClick={() => setMostrarProveedor(false)}
                disabled={guardando}
                aria-label="Cerrar proveedor"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={guardarProveedor}
              className="grid gap-4 sm:grid-cols-2"
            >
              <div>
                <label className="mb-1 block text-sm font-semibold">
                  Nombre *
                </label>
                <input
                  className={CAMPO}
                  value={nombreProveedor}
                  onChange={(e) =>
                    setNombreProveedor(e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  CI / NIT
                </label>
                <input
                  className={CAMPO}
                  value={documento}
                  onChange={(e) =>
                    setDocumento(e.target.value)
                  }
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  Teléfono
                </label>
                <input
                  className={CAMPO}
                  value={telefono}
                  onChange={(e) =>
                    setTelefono(e.target.value)
                  }
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  Dirección
                </label>
                <input
                  className={CAMPO}
                  value={direccion}
                  onChange={(e) =>
                    setDireccion(e.target.value)
                  }
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className={BOTON}
                  disabled={guardando}
                >
                  {guardando
                    ? "Guardando..."
                    : "Guardar proveedor"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* REGISTRAR COMPRA */}
        {mostrarCompra && (
          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-bold">
                Registrar compra de ganado
              </h2>
              <button
                type="button"
                onClick={() => setMostrarCompra(false)}
                disabled={guardando}
                aria-label="Cerrar compra"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={guardarCompra} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Proveedor
                  </label>
                  <select
                    className={CAMPO}
                    value={proveedorId}
                    onChange={(e) =>
                      setProveedorId(e.target.value)
                    }
                    required
                  >
                    <option value="">Seleccionar proveedor</option>
                    {datos?.proveedoresGanado
                      .filter((p) => p.activo)
                      .map((proveedor) => (
                        <option
                          key={proveedor.id}
                          value={proveedor.id}
                        >
                          {proveedor.nombre}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Fecha de compra
                  </label>
                  <input
                    type="date"
                    className={CAMPO}
                    value={fechaCompra}
                    max={hoy}
                    onChange={(e) =>
                      setFechaCompra(e.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-bold">
                    Seleccionar bovinos
                  </h3>
                  <div className="relative">
                    <Search
                      className="absolute left-3 top-3 text-slate-400"
                      size={17}
                    />
                    <input
                      className={`${CAMPO} pl-9`}
                      placeholder="Buscar animal"
                      value={busqueda}
                      onChange={(e) =>
                        setBusqueda(e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="max-h-80 overflow-auto rounded-xl border">
                  <table className="w-full text-left text-sm">
                    <thead className="sticky top-0 bg-slate-100">
                      <tr>
                        <th className="p-3">Elegir</th>
                        <th className="p-3">Código</th>
                        <th className="p-3">Animal</th>
                        <th className="p-3">Precio (Bs)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {animalesFiltrados.map((animal) => {
                        const elegido =
                          Object.prototype.hasOwnProperty.call(
                            seleccion,
                            animal.id
                          );

                        return (
                          <tr key={animal.id}>
                            <td className="p-3">
                              <input
                                type="checkbox"
                                checked={elegido}
                                onChange={(e) => {
                                  const activo = e.target.checked;

                                  setSeleccion((actual) => {
                                    const copia = { ...actual };

                                    if (activo) {
                                      copia[animal.id] = "";
                                    } else {
                                      delete copia[animal.id];
                                    }

                                    return copia;
                                  });
                                }}
                              />
                            </td>
                            <td className="p-3 font-semibold">
                              {animal.codigo}
                            </td>
                            <td className="p-3">
                              {animal.nombreIdentificador}
                            </td>
                            <td className="p-3">
                              <input
                                type="text"
                                inputMode="decimal"
                                placeholder="0.00"
                                disabled={!elegido}
                                className="w-32 rounded-lg border px-2 py-2 disabled:bg-slate-100"
                                value={seleccion[animal.id] ?? ""}
                                onChange={(e) =>
                                  setSeleccion((actual) => ({
                                    ...actual,
                                    [animal.id]: e.target.value,
                                  }))
                                }
                              />
                            </td>
                          </tr>
                        );
                      })}

                      {!animalesFiltrados.length && (
                        <tr>
                          <td
                            colSpan={4}
                            className="p-6 text-center text-slate-500"
                          >
                            {cargando
                              ? "Cargando ganado..."
                              : !datos
                              ? "No se pudo consultar el ganado."
                              : "No hay animales pendientes de registrar compra."}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-100 p-4">
                <div>
                  <p className="text-xs text-slate-500">
                    Animales seleccionados
                  </p>
                  <strong>{seleccionados.length}</strong>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">
                    Total de compra
                  </p>
                  <strong className="text-xl text-emerald-700">
                    {dinero(totalCompra)}
                  </strong>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-semibold">
                  Observaciones
                </label>
                <textarea
                  className={CAMPO}
                  rows={3}
                  value={observaciones}
                  onChange={(e) =>
                    setObservaciones(e.target.value)
                  }
                />
              </div>

              <button
                type="submit"
                className={BOTON}
                disabled={
                  guardando ||
                  cargando ||
                  !datos ||
                  seleccionados.length === 0 ||
                  !preciosCorrectos
                }
              >
                {guardando
                  ? "Registrando..."
                  : "Guardar compra"}
              </button>
            </form>
          </section>
        )}

{/* =====================================
    PROVEEDORES REGISTRADOS
===================================== */}
<section className="overflow-hidden rounded-2xl bg-white shadow-sm">
  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5">
    <div>
      <h2 className="text-lg font-bold text-slate-900">
        Proveedores de ganado
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Proveedores registrados en la finca
      </p>
    </div>

    <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-bold text-slate-800">
      {datos?.proveedoresGanado.length ?? 0} proveedores
    </span>
  </div>

  <div className="overflow-x-auto">
    <table className="w-full text-left text-sm">
      <thead className="bg-slate-800 text-white">
        <tr>
          <th className="px-4 py-3">Proveedor</th>
          <th className="px-4 py-3">CI / NIT</th>
          <th className="px-4 py-3">Teléfono</th>
          <th className="px-4 py-3">Estado</th>
        </tr>
      </thead>

      <tbody className="divide-y divide-slate-100">
        {datos?.proveedoresGanado.map((proveedor) => (
          <tr key={proveedor.id} className="hover:bg-slate-50">
            <td className="px-4 py-4 font-semibold text-slate-900">
              {proveedor.nombre}
            </td>

            <td className="px-4 py-4 text-slate-600">
              {proveedor.numeroDocumento || "—"}
            </td>

            <td className="px-4 py-4 text-slate-600">
              {proveedor.telefono || "—"}
            </td>

            <td className="px-4 py-4">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  proveedor.activo
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {proveedor.activo ? "Activo" : "Inactivo"}
              </span>
            </td>
          </tr>
        ))}

        {!datos?.proveedoresGanado.length && (
          <tr>
            <td
              colSpan={4}
              className="px-4 py-8 text-center text-slate-500"
            >
              {cargando
                ? "Cargando proveedores..."
                : !datos
                ? "No se pudieron consultar los proveedores."
                : "Todavía no hay proveedores registrados."}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
</section>

        {/* HISTORIAL */}
        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b p-5">
            <h2 className="text-lg font-bold">
              Historial de compras
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-800 text-white">
                <tr>
                  <th className="p-3">Fecha</th>
                  <th className="p-3">Proveedor</th>
                  <th className="p-3">Animales</th>
                  <th className="p-3">Total</th>
                  <th className="p-3">Detalle</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {datos?.comprasGanado.map((compra) => (
                  <tr key={compra.id}>
                    <td className="p-3">
                      {compra.fechaCompra}
                    </td>
                    <td className="p-3">
                      {compra.proveedorNombre}
                    </td>
                    <td className="p-3">
                      {compra.detalles.length}
                    </td>
                    <td className="p-3 font-bold">
                      {dinero(compra.total)}
                    </td>
                    <td className="p-3">
                      <details>
                        <summary className="cursor-pointer font-semibold text-blue-700">
                          Ver animales
                        </summary>
                        <div className="mt-3 space-y-2">
                          {compra.detalles.map((detalle) => {
                            const animal = mapaAnimales.get(
                              detalle.ganadoId
                            );

                            return (
                              <div
                                key={detalle.ganadoId}
                                className="rounded-lg bg-slate-50 p-2"
                              >
                                <p>
                                  {animal
                                    ? `${animal.codigo} — ${animal.nombreIdentificador}`
                                    : `Animal ID ${detalle.ganadoId}`}
                                </p>
                                <strong>
                                  {dinero(detalle.precioCompra)}
                                </strong>
                              </div>
                            );
                          })}

                          {compra.observaciones && (
                            <p className="text-slate-500">
                              {compra.observaciones}
                            </p>
                          )}
                        </div>
                      </details>
                    </td>
                  </tr>
                ))}

                {!datos?.comprasGanado.length && (
                  <tr>
                    <td
                      colSpan={5}
                      className="p-8 text-center text-slate-500"
                    >
                      {cargando
                        ? "Cargando compras..."
                        : !datos
                        ? "No se pudo cargar el historial."
                        : "Todavía no hay compras registradas."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
