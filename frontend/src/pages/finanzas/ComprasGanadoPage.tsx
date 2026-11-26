
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  AlertCircle,
  ArrowRight,
  Beef,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  LoaderCircle,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Trash2,
  UserRound,
  Wallet,
  X,
} from "lucide-react";

import {
  listarAnimalesGastos,
  type AnimalGasto,
} from "../../services/gastosService";

import {
  listarProveedoresGanado,
  listarComprasGanado,
  crearProveedorGanado,
  crearCompraGanado,
  type ProveedorGanado,
  type CompraGanado,
} from "../../services/comprasGanadoService";

// ==========================================
// TIPOS
// ==========================================

interface FilaCompra {
  clave: string;
  ganadoId: string;
  precioCompra: string;
}

// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

function nuevaFila(): FilaCompra {
  return {
    clave: crypto.randomUUID(),
    ganadoId: "",
    precioCompra: "",
  };
}

function normalizarPrecio(valor: string): string {
  return valor.trim().replace(",", ".");
}

function aCentavos(valor: string): number | null {
  const texto = normalizarPrecio(valor);

  const partes =
    /^(0|[1-9]\d{0,11})(?:\.(\d{1,2}))?$/.exec(texto);

  if (!partes) return null;

  const resultado =
    Number(partes[1]) * 100 +
    Number((partes[2] ?? "").padEnd(2, "0"));

  return Number.isSafeInteger(resultado)
    ? resultado
    : null;
}

function dinero(centavos: number): string {
  return `Bs ${(centavos / 100).toLocaleString(
    "es-BO",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  )}`;
}

function fechaHoyBolivia(): string {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/La_Paz",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const buscar = (nombre: string) =>
    partes.find(
      (parte) => parte.type === nombre
    )?.value ?? "";

  return `${buscar("year")}-${buscar("month")}-${buscar("day")}`;
}

function fechaLegible(valor: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    return valor;
  }

  const fecha = new Date(`${valor}T12:00:00`);

  if (Number.isNaN(fecha.getTime())) {
    return valor;
  }

  return new Intl.DateTimeFormat("es-BO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(fecha);
}

// ==========================================
// ESTILOS REUTILIZABLES
// ==========================================

const campo =
  "w-full min-w-0 rounded-xl border border-slate-200 " +
  "bg-white px-4 py-3 text-sm text-slate-900 " +
  "outline-none transition placeholder:text-slate-400 " +
  "hover:border-slate-300 " +
  "focus:border-indigo-500 focus:ring-4 " +
  "focus:ring-indigo-500/10 " +
  "disabled:bg-slate-100 disabled:text-slate-400";

const etiqueta =
  "mb-2 block text-xs font-semibold " +
  "uppercase tracking-wide text-slate-500";

const botonPrincipal =
  "inline-flex items-center justify-center gap-2 " +
  "rounded-xl bg-indigo-600 px-5 py-3 " +
  "text-sm font-bold text-white shadow-sm " +
  "transition hover:bg-indigo-700 " +
  "focus-visible:outline-none focus-visible:ring-4 " +
  "focus-visible:ring-indigo-300 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

// ==========================================
// PÁGINA
// ==========================================

export default function ComprasGanadoPage() {
  // ========================================
  // DATOS
  // ========================================

  const [proveedores, setProveedores] =
    useState<ProveedorGanado[]>([]);

  const [compras, setCompras] =
    useState<CompraGanado[]>([]);

  const [animales, setAnimales] =
    useState<AnimalGasto[]>([]);

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [guardandoProveedor, setGuardandoProveedor] =
    useState(false);

  const [errorCarga, setErrorCarga] = useState("");
  const [errorFormulario, setErrorFormulario] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [recarga, setRecarga] = useState(0);

  // ========================================
  // FORMULARIO DE COMPRA
  // ========================================

  const [proveedorId, setProveedorId] = useState("");
  const [fechaCompra, setFechaCompra] =
    useState(fechaHoyBolivia);

  const [observaciones, setObservaciones] = useState("");

  const [detalles, setDetalles] =
    useState<FilaCompra[]>([nuevaFila()]);

  // ========================================
  // NUEVO PROVEEDOR
  // ========================================

  const [mostrarProveedor, setMostrarProveedor] =
    useState(false);

  const [nombreProveedor, setNombreProveedor] =
    useState("");

  const [documentoProveedor, setDocumentoProveedor] =
    useState("");

  const [telefonoProveedor, setTelefonoProveedor] =
    useState("");

  const [direccionProveedor, setDireccionProveedor] =
    useState("");

  // ========================================
  // HISTORIAL
  // ========================================

  const [busqueda, setBusqueda] = useState("");
  const [compraExpandida, setCompraExpandida] =
    useState<string | null>(null);

  // ========================================
  // CARGAR INFORMACIÓN
  // ========================================

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setErrorCarga("");

      try {
        const [
          datosProveedores,
          datosCompras,
          datosAnimales,
        ] = await Promise.all([
          listarProveedoresGanado(controlador.signal),
          listarComprasGanado(controlador.signal),
          listarAnimalesGastos(controlador.signal),
        ]);

        if (controlador.signal.aborted) return;

        setProveedores(datosProveedores);
        setCompras(datosCompras);
        setAnimales(datosAnimales);
      } catch (error) {
        if (!controlador.signal.aborted) {
          setErrorCarga(
            error instanceof Error
              ? error.message
              : "No se pudo cargar el módulo de compras."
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
  }, [recarga]);

  // ========================================
  // DATOS DERIVADOS
  // ========================================

  const animalesComprados = useMemo(() => {
    return new Set(
      compras.flatMap((compra) =>
        compra.detalles.map(
          (detalle) => String(detalle.ganadoId)
        )
      )
    );
  }, [compras]);

  const animalesDisponibles = useMemo(() => {
    return animales.filter(
      (animal) =>
        !animalesComprados.has(String(animal.id))
    );
  }, [animales, animalesComprados]);

  const animalesPorId = useMemo(() => {
    return new Map(
      animales.map((animal) => [
        String(animal.id),
        animal,
      ])
    );
  }, [animales]);

  const proveedorSeleccionado = proveedores.find(
    (proveedor) =>
      String(proveedor.id) === proveedorId
  );

  const resumenFormulario = useMemo(() => {
    let total = 0;
    let filasConPrecio = 0;
    let valido = true;

    for (const detalle of detalles) {
      const precio = aCentavos(detalle.precioCompra);

      if (precio === null) {
        valido = false;
        continue;
      }

      total += precio;
      filasConPrecio += 1;
    }

    return {
      total,
      filasConPrecio,
      valido: valido && Number.isSafeInteger(total),
    };
  }, [detalles]);

  const indicadores = useMemo(() => {
    const total = compras.reduce(
      (suma, compra) =>
        suma + (aCentavos(compra.total) ?? 0),
      0
    );

    const cantidadAnimales = compras.reduce(
      (suma, compra) =>
        suma + compra.detalles.length,
      0
    );

    return {
      totalCompras: compras.length,
      totalAnimales: cantidadAnimales,
      totalInversion: total,
    };
  }, [compras]);

  const comprasFiltradas = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    if (!texto) return compras;

    return compras.filter(
      (compra) =>
        compra.proveedorNombre
          .toLowerCase()
          .includes(texto) ||
        String(compra.id).includes(texto) ||
        compra.fechaCompra.includes(texto)
    );
  }, [compras, busqueda]);

  // ========================================
  // FORMULARIO DE ANIMALES
  // ========================================

  function modificarDetalle(
    clave: string,
    campo: "ganadoId" | "precioCompra",
    valor: string
  ) {
    setDetalles((anteriores) =>
      anteriores.map((detalle) =>
        detalle.clave === clave
          ? {
              ...detalle,
              [campo]: valor,
            }
          : detalle
      )
    );
  }

  function quitarDetalle(clave: string) {
    setDetalles((anteriores) =>
      anteriores.length === 1
        ? [nuevaFila()]
        : anteriores.filter(
            (detalle) => detalle.clave !== clave
          )
    );
  }

  // ========================================
  // CREAR PROVEEDOR
  // ========================================

  async function guardarProveedor() {
    setErrorFormulario("");
    setMensaje("");

    if (!nombreProveedor.trim()) {
      setErrorFormulario(
        "Debes introducir el nombre del proveedor."
      );
      return;
    }

    if (guardandoProveedor) return;

    setGuardandoProveedor(true);

    try {
      const resultado = await crearProveedorGanado({
        nombre: nombreProveedor.trim(),
        numeroDocumento:
          documentoProveedor.trim() || null,
        telefono: telefonoProveedor.trim(),
        direccion: direccionProveedor.trim(),
      });

      if (!resultado.exito || !resultado.proveedor) {
        throw new Error(resultado.mensaje);
      }

      setProveedores((anteriores) =>
        [...anteriores, resultado.proveedor!].sort(
          (a, b) => a.nombre.localeCompare(b.nombre)
        )
      );

      setProveedorId(String(resultado.proveedor.id));

      setNombreProveedor("");
      setDocumentoProveedor("");
      setTelefonoProveedor("");
      setDireccionProveedor("");
      setMostrarProveedor(false);

      setMensaje(
        "Proveedor registrado correctamente. Ya puedes continuar con la compra."
      );
    } catch (error) {
      setErrorFormulario(
        error instanceof Error
          ? error.message
          : "No se pudo guardar el proveedor."
      );
    } finally {
      setGuardandoProveedor(false);
    }
  }

  // ========================================
  // REGISTRAR COMPRA
  // ========================================

  async function guardarCompra() {
    if (guardando) return;

    setErrorFormulario("");
    setMensaje("");

    if (!proveedorId) {
      setErrorFormulario(
        "Selecciona un proveedor para la compra."
      );
      return;
    }

    if (!fechaCompra) {
      setErrorFormulario(
        "Selecciona la fecha de adquisición."
      );
      return;
    }

    if (detalles.length === 0) {
      setErrorFormulario(
        "Agrega al menos un animal."
      );
      return;
    }

    const ids = new Set<string>();

    for (const detalle of detalles) {
      if (!detalle.ganadoId) {
        setErrorFormulario(
          "Selecciona un animal en cada fila."
        );
        return;
      }

      if (ids.has(detalle.ganadoId)) {
        setErrorFormulario(
          "No puedes agregar el mismo animal dos veces."
        );
        return;
      }

      if (animalesComprados.has(detalle.ganadoId)) {
        setErrorFormulario(
          "Uno de los animales ya tiene una adquisición registrada."
        );
        return;
      }

      if (aCentavos(detalle.precioCompra) === null) {
        setErrorFormulario(
          "Revisa los precios. Deben ser importes no negativos con máximo dos decimales."
        );
        return;
      }

      ids.add(detalle.ganadoId);
    }

    if (!resumenFormulario.valido) {
      setErrorFormulario(
        "El total contiene importes inválidos."
      );
      return;
    }

    setGuardando(true);

    try {
      const resultado = await crearCompraGanado({
        proveedorId,
        fechaCompra,
        observaciones: observaciones.trim(),
        detalles: detalles.map((detalle) => ({
          ganadoId: detalle.ganadoId,
          precioCompra: normalizarPrecio(
            detalle.precioCompra
          ),
        })),
      });

      if (!resultado.exito) {
        throw new Error(resultado.mensaje);
      }

      setMensaje(
        `Compra #${resultado.compra?.id ?? ""} registrada correctamente.`
      );

      setDetalles([nuevaFila()]);
      setObservaciones("");
      setRecarga((actual) => actual + 1);
    } catch (error) {
      setErrorFormulario(
        error instanceof Error
          ? error.message
          : "No se pudo registrar la compra."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ========================================
  // INTERFAZ
  // ========================================

  return (
    <div className="mx-auto max-w-[1480px] space-y-6 pb-16 text-slate-900">

      {/* ======================================
          ENCABEZADO
      ====================================== */}

      <section className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>Finanzas</span>
            <span className="text-slate-300">/</span>
            <span className="text-indigo-600">
              Compras de ganado
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-[34px]">
            Compras de ganado
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Registra las adquisiciones de la finca,
            controla el costo individual de cada animal
            y consulta todas las compras realizadas.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setRecarga((actual) => actual + 1)
          }
          disabled={cargando || guardando}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={cargando ? "animate-spin" : ""}
          />
          Actualizar datos
        </button>
      </section>

      {/* ======================================
          MENSAJES
      ====================================== */}

      {errorCarga && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
        >
          <AlertCircle
            size={20}
            className="shrink-0"
          />
          <span>{errorCarga}</span>
        </div>
      )}

      {errorFormulario && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
        >
          <AlertCircle
            size={20}
            className="shrink-0"
          />
          <span>{errorFormulario}</span>
        </div>
      )}

      {mensaje && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <CheckCircle2 size={20} />
          <span>{mensaje}</span>
        </div>
      )}

      {/* ======================================
          INDICADORES
      ====================================== */}

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <span className="text-sm font-medium text-slate-500">
              Compras registradas
            </span>
            <span className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
              <ShoppingBag size={19} />
            </span>
          </div>

          <p className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
            {cargando ? "—" : indicadores.totalCompras}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Adquisiciones registradas
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <span className="text-sm font-medium text-slate-500">
              Animales adquiridos
            </span>
            <span className="rounded-xl bg-sky-50 p-2.5 text-sky-600">
              <Beef size={19} />
            </span>
          </div>

          <p className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
            {cargando ? "—" : indicadores.totalAnimales}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Animales con compra registrada
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between">
            <span className="text-sm font-medium text-slate-500">
              Inversión registrada
            </span>
            <span className="rounded-xl bg-violet-50 p-2.5 text-violet-600">
              <Wallet size={19} />
            </span>
          </div>

          <p className="mt-4 break-words text-2xl font-bold tracking-tight text-slate-950">
            {cargando
              ? "—"
              : dinero(indicadores.totalInversion)}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Costo de adquisición acumulado
          </p>
        </div>
      </section>

      {/* ======================================
          ESTADO DE CARGA
      ====================================== */}

      {cargando ? (
        <div
          role="status"
          className="flex min-h-64 items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-sm text-slate-500"
        >
          <LoaderCircle
            size={23}
            className="animate-spin text-indigo-600"
          />
          Cargando información de compras...
        </div>
      ) : errorCarga ? (
        <button
          type="button"
          onClick={() =>
            setRecarga((actual) => actual + 1)
          }
          className={botonPrincipal}
        >
          <RefreshCw size={17} />
          Reintentar
        </button>
      ) : (
        <>
          {/* ==================================
              FORMULARIO Y RESUMEN
          ================================== */}

          <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">

            {/* COLUMNA PRINCIPAL */}

            <div className="space-y-5">

              {/* DATOS DE ADQUISICIÓN */}

              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="flex items-center gap-4 border-b border-slate-100 px-6 py-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                    01
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-slate-950">
                      Datos de adquisición
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      Información general de la compra
                    </p>
                  </div>
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  <div className="grid gap-5 md:grid-cols-2">

                    <label>
                      <span className={etiqueta}>
                        Proveedor
                      </span>

                      <select
                        value={proveedorId}
                        onChange={(e) =>
                          setProveedorId(e.target.value)
                        }
                        className={campo}
                      >
                        <option value="">
                          Seleccionar proveedor
                        </option>

                        {proveedores
                          .filter(
                            (proveedor) => proveedor.activo
                          )
                          .map((proveedor) => (
                            <option
                              key={proveedor.id}
                              value={proveedor.id}
                            >
                              {proveedor.nombre}
                            </option>
                          ))}
                      </select>
                    </label>

                    <label>
                      <span className={etiqueta}>
                        Fecha de adquisición
                      </span>

                      <input
                        type="date"
                        value={fechaCompra}
                        onChange={(e) =>
                          setFechaCompra(e.target.value)
                        }
                        className={campo}
                      />
                    </label>
                  </div>

                  {/* NUEVO PROVEEDOR */}

                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setMostrarProveedor(
                          (actual) => !actual
                        )
                      }
                      className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-800"
                    >
                      {mostrarProveedor ? (
                        <X size={16} />
                      ) : (
                        <Plus size={16} />
                      )}

                      {mostrarProveedor
                        ? "Cancelar nuevo proveedor"
                        : "Registrar un nuevo proveedor"}
                    </button>
                  </div>

                  {mostrarProveedor && (
                    <div className="space-y-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 sm:p-5">
                      <div className="flex items-center gap-2">
                        <UserRound
                          size={18}
                          className="text-indigo-600"
                        />

                        <h3 className="text-sm font-bold text-slate-900">
                          Nuevo proveedor
                        </h3>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <label>
                          <span className={etiqueta}>
                            Nombre completo *
                          </span>

                          <input
                            value={nombreProveedor}
                            onChange={(e) =>
                              setNombreProveedor(
                                e.target.value
                              )
                            }
                            maxLength={160}
                            placeholder="Nombre del proveedor"
                            className={campo}
                          />
                        </label>

                        <label>
                          <span className={etiqueta}>
                            CI / NIT
                          </span>

                          <input
                            value={documentoProveedor}
                            onChange={(e) =>
                              setDocumentoProveedor(
                                e.target.value
                              )
                            }
                            maxLength={40}
                            placeholder="Opcional"
                            className={campo}
                          />
                        </label>

                        <label>
                          <span className={etiqueta}>
                            Teléfono
                          </span>

                          <input
                            value={telefonoProveedor}
                            onChange={(e) =>
                              setTelefonoProveedor(
                                e.target.value
                              )
                            }
                            maxLength={30}
                            placeholder="Número de contacto"
                            className={campo}
                          />
                        </label>

                        <label>
                          <span className={etiqueta}>
                            Dirección
                          </span>

                          <input
                            value={direccionProveedor}
                            onChange={(e) =>
                              setDireccionProveedor(
                                e.target.value
                              )
                            }
                            maxLength={250}
                            placeholder="Ubicación del proveedor"
                            className={campo}
                          />
                        </label>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          void guardarProveedor()
                        }
                        disabled={guardandoProveedor}
                        className={botonPrincipal}
                      >
                        {guardandoProveedor ? (
                          <LoaderCircle
                            size={17}
                            className="animate-spin"
                          />
                        ) : (
                          <CheckCircle2 size={17} />
                        )}

                        {guardandoProveedor
                          ? "Guardando..."
                          : "Guardar proveedor"}
                      </button>
                    </div>
                  )}

                  <label className="block">
                    <span className={etiqueta}>
                      Observaciones
                    </span>

                    <textarea
                      rows={3}
                      value={observaciones}
                      onChange={(e) =>
                        setObservaciones(e.target.value)
                      }
                      placeholder="Detalles adicionales de esta adquisición..."
                      className={campo}
                    />
                  </label>
                </div>
              </section>

              {/* ANIMALES ADQUIRIDOS */}

              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                      02
                    </div>

                    <div>
                      <h2 className="text-base font-bold text-slate-950">
                        Animales adquiridos
                      </h2>

                      <p className="mt-1 text-xs text-slate-500">
                        Selecciona los animales y sus precios
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setDetalles((anteriores) => [
                        ...anteriores,
                        nuevaFila(),
                      ])
                    }
                    disabled={
                      animalesDisponibles.length === 0
                    }
                    className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-white px-3.5 py-2.5 text-xs font-bold text-indigo-600 transition hover:bg-indigo-50 disabled:opacity-50"
                  >
                    <Plus size={16} />
                    Añadir animal
                  </button>
                </div>

                <div className="space-y-4 p-5 sm:p-6">
                  <div className="hidden grid-cols-[36px_minmax(0,1fr)_170px_42px] items-center gap-3 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 md:grid">
                    <span>N.º</span>
                    <span>Animal</span>
                    <span>Precio (Bs)</span>
                    <span />
                  </div>

                  {detalles.map((detalle, indice) => {
                    const seleccionados = new Set(
                      detalles
                        .filter(
                          (otro) =>
                            otro.clave !== detalle.clave
                        )
                        .map((otro) => otro.ganadoId)
                    );

                    const opciones = animalesDisponibles.filter(
                      (animal) =>
                        !seleccionados.has(
                          String(animal.id)
                        )
                    );

                    return (
                      <div
                        key={detalle.clave}
                        className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 md:grid-cols-[36px_minmax(0,1fr)_170px_42px] md:items-center md:border-transparent md:p-2"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-xs font-bold text-slate-500">
                          {String(indice + 1).padStart(2, "0")}
                        </span>

                        <select
                          aria-label={`Animal ${indice + 1}`}
                          value={detalle.ganadoId}
                          onChange={(e) =>
                            modificarDetalle(
                              detalle.clave,
                              "ganadoId",
                              e.target.value
                            )
                          }
                          className={campo}
                        >
                          <option value="">
                            Seleccionar animal
                          </option>

                          {opciones.map((animal) => (
                            <option
                              key={animal.id}
                              value={animal.id}
                            >
                              {animal.codigo} —{" "}
                              {animal.nombreIdentificador ||
                                "Sin nombre"}
                            </option>
                          ))}
                        </select>

                        <input
                          type="text"
                          inputMode="decimal"
                          aria-label={`Precio de compra ${indice + 1}`}
                          placeholder="0.00"
                          value={detalle.precioCompra}
                          onChange={(e) =>
                            modificarDetalle(
                              detalle.clave,
                              "precioCompra",
                              e.target.value
                            )
                          }
                          className={campo}
                        />

                        <button
                          type="button"
                          aria-label={`Eliminar animal ${indice + 1}`}
                          onClick={() =>
                            quitarDetalle(detalle.clave)
                          }
                          className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    );
                  })}

                  {animalesDisponibles.length === 0 && (
                    <div className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm leading-6 text-sky-800">
                      No hay animales sin una adquisición
                      registrada. Primero puedes agregar
                      nuevos animales desde{" "}
                      <Link
                        to="/ganado"
                        className="font-bold underline"
                      >
                        Gestión de ganado
                      </Link>.
                    </div>
                  )}

                  <p className="text-xs leading-5 text-slate-400">
                    Cada animal puede tener una sola
                    adquisición registrada en esta versión
                    del sistema.
                  </p>
                </div>
              </section>
            </div>

            {/* ==================================
                RESUMEN LATERAL
            ================================== */}

            <aside className="space-y-4 xl:sticky xl:top-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 px-5 py-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                      <ClipboardList size={20} />
                    </div>

                    <div>
                      <h2 className="text-sm font-bold text-slate-900">
                        Resumen de compra
                      </h2>

                      <p className="mt-1 text-xs text-slate-400">
                        Revisa antes de registrar
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-5 p-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Total de adquisición
                    </p>

                    <p className="mt-2 break-words text-[32px] font-bold tracking-tight text-slate-950">
                      {resumenFormulario.valido
                        ? dinero(resumenFormulario.total)
                        : "Importe inválido"}
                    </p>
                  </div>

                  <div className="space-y-3 border-y border-slate-100 py-5">
                    <div className="flex items-start justify-between gap-4 text-sm">
                      <span className="text-slate-500">
                        Proveedor
                      </span>

                      <strong className="max-w-[170px] text-right text-slate-800">
                        {proveedorSeleccionado?.nombre ??
                          "Sin seleccionar"}
                      </strong>
                    </div>

                    <div className="flex items-center justify-between gap-4 text-sm">
                      <span className="text-slate-500">
                        Fecha
                      </span>

                      <strong className="text-slate-800">
                        {fechaLegible(fechaCompra)}
                      </strong>
                    </div>

                    <div className="flex items-center justify-between gap-4 text-sm">
                      <span className="text-slate-500">
                        Animales
                      </span>

                      <strong className="text-slate-800">
                        {
                          detalles.filter(
                            (detalle) => detalle.ganadoId
                          ).length
                        }
                      </strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      void guardarCompra()
                    }
                    disabled={
                      guardando ||
                      animalesDisponibles.length === 0
                    }
                    className={`${botonPrincipal} w-full`}
                  >
                    {guardando ? (
                      <LoaderCircle
                        size={18}
                        className="animate-spin"
                      />
                    ) : (
                      <CheckCircle2 size={18} />
                    )}

                    {guardando
                      ? "Registrando compra..."
                      : "Registrar compra"}
                    {!guardando && <ArrowRight size={17} />}
                  </button>

                  <p className="text-center text-xs leading-5 text-slate-400">
                    La operación registra el costo de
                    adquisición, no un pago realizado.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                  Control económico
                </p>

                <p className="mt-2 text-sm font-semibold text-slate-800">
                  Mantén la inversión organizada.
                </p>

                <p className="mt-2 text-xs leading-6 text-slate-500">
                  Los precios de adquisición se utilizarán
                  para los futuros cálculos de rentabilidad
                  por animal y por lote.
                </p>
              </div>
            </aside>
          </div>

          {/* ==================================
              HISTORIAL DE COMPRAS
          ================================== */}

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-950">
                  Historial de compras
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Consulta los registros y los animales
                  de cada adquisición.
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="search"
                  placeholder="Buscar proveedor o compra..."
                  value={busqueda}
                  onChange={(e) =>
                    setBusqueda(e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>
            </div>

            {comprasFiltradas.length === 0 ? (
              <div className="px-6 py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <ShoppingBag size={27} />
                </div>

                <p className="mt-4 font-semibold text-slate-800">
                  {compras.length === 0
                    ? "Todavía no hay compras registradas"
                    : "No se encontraron resultados"}
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  {compras.length === 0
                    ? "Las nuevas adquisiciones aparecerán aquí."
                    : "Prueba con otro nombre o número de compra."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead className="bg-slate-50">
                    <tr className="text-xs uppercase tracking-wide text-slate-500">
                      <th className="px-6 py-4 font-semibold">
                        Compra
                      </th>

                      <th className="px-6 py-4 font-semibold">
                        Proveedor
                      </th>

                      <th className="px-6 py-4 font-semibold">
                        Fecha
                      </th>

                      <th className="px-6 py-4 text-center font-semibold">
                        Animales
                      </th>

                      <th className="px-6 py-4 text-right font-semibold">
                        Total
                      </th>

                      <th className="px-6 py-4" />
                    </tr>
                  </thead>

                  {comprasFiltradas.map((compra) => {
                    const expandida =
                      compraExpandida === compra.id;

                    return (
                      <tbody
                        key={compra.id}
                        className="border-t border-slate-100"
                      >
                        <tr className="transition hover:bg-slate-50/70">
                          <td className="px-6 py-4">
                            <span className="rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-bold text-indigo-700">
                              #{compra.id}
                            </span>
                          </td>

                          <td className="px-6 py-4 font-semibold text-slate-800">
                            {compra.proveedorNombre}
                          </td>

                          <td className="px-6 py-4 text-slate-500">
                            <span className="inline-flex items-center gap-2">
                              <CalendarDays size={15} />
                              {fechaLegible(compra.fechaCompra)}
                            </span>
                          </td>

                          <td className="px-6 py-4 text-center text-slate-600">
                            {compra.detalles.length}
                          </td>

                          <td className="px-6 py-4 text-right font-bold text-slate-900">
                            {dinero(
                              aCentavos(compra.total) ?? 0
                            )}
                          </td>

                          <td className="px-6 py-4 text-right">
                            <button
                              type="button"
                              aria-expanded={expandida}
                              onClick={() =>
                                setCompraExpandida(
                                  expandida
                                    ? null
                                    : compra.id
                                )
                              }
                              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800"
                            >
                              {expandida ? "Cerrar" : "Ver"}
                              <ChevronDown
                                size={16}
                                className={
                                  expandida
                                    ? "rotate-180"
                                    : ""
                                }
                              />
                            </button>
                          </td>
                        </tr>

                        {expandida && (
                          <tr>
                            <td
                              colSpan={6}
                              className="bg-slate-50 px-6 py-5"
                            >
                              <div className="rounded-xl border border-slate-200 bg-white p-4">
                                <h3 className="text-sm font-bold text-slate-900">
                                  Animales de la compra
                                </h3>

                                <div className="mt-4 space-y-3">
                                  {compra.detalles.map(
                                    (detalle) => {
                                      const animal =
                                        animalesPorId.get(
                                          String(
                                            detalle.ganadoId
                                          )
                                        );

                                      return (
                                        <div
                                          key={detalle.id}
                                          className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0 last:pb-0"
                                        >
                                          <span className="inline-flex items-center gap-2 text-sm text-slate-600">
                                            <Beef
                                              size={17}
                                              className="text-indigo-500"
                                            />

                                            {animal
                                              ? `${animal.codigo} — ${
                                                  animal.nombreIdentificador ||
                                                  "Sin nombre"
                                                }`
                                              : `Animal #${detalle.ganadoId}`}
                                          </span>

                                          <strong className="text-sm text-slate-900">
                                            {dinero(
                                              aCentavos(
                                                detalle.precioCompra
                                              ) ?? 0
                                            )}
                                          </strong>
                                        </div>
                                      );
                                    }
                                  )}
                                </div>

                                {compra.observaciones && (
                                  <p className="mt-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
                                    {compra.observaciones}
                                  </p>
                                )}
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    );
                  })}
                </table>
              </div>
            )}

            {compras.length > 0 && (
              <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 text-xs text-slate-500">
                <span>
                  Mostrando {comprasFiltradas.length} de{" "}
                  {compras.length} compras
                </span>

                <span>
                  Registros de adquisiciones
                </span>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
