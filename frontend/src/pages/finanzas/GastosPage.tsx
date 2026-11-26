
import {
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

import { Link } from "react-router-dom";

import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Beef,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Layers,
  LoaderCircle,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Wallet,
  X,
} from "lucide-react";

import {
  obtenerLotesAdministrativos,
  type LoteAdministrativo,
} from "../../services/lotesService";

import {
  listarAnimalesGastos,
  listarCategoriasGasto,
  listarGastosOperativos,
  registrarCategoriaGasto,
  registrarGastoOperativo,
  reemplazarDistribucionesGasto,
  type AnimalGasto,
  type CategoriaGasto,
  type DistribucionGastoEntrada,
  type GastoOperativo,
} from "../../services/gastosService";

// ==========================================
// TIPOS Y ESTILOS
// ==========================================

type Destino = "LOTE" | "GANADO";

type Fila = {
  clave: string;
  tipo: Destino;
  destinoId: string;
  monto: string;
};

const campo =
  "w-full min-w-0 rounded-xl border border-slate-200 " +
  "bg-white px-3.5 py-3 text-sm text-slate-900 " +
  "outline-none transition focus:border-indigo-500 " +
  "focus:ring-4 focus:ring-indigo-100 " +
  "placeholder:text-slate-400";

const etiqueta =
  "mb-2 block text-xs font-bold uppercase " +
  "tracking-wide text-slate-500";

const primario =
  "inline-flex items-center justify-center gap-2 " +
  "rounded-xl bg-indigo-600 px-5 py-3 " +
  "text-sm font-bold text-white transition " +
  "hover:bg-indigo-700 disabled:cursor-not-allowed " +
  "disabled:opacity-50";

// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

function filaNueva(): Fila {
  return {
    clave: crypto.randomUUID(),
    tipo: "LOTE",
    destinoId: "",
    monto: "",
  };
}

function centavos(valor: string): number | null {
  const texto = valor.trim().replace(",", ".");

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

function formatoDinero(valor: number | null): string {
  if (
    valor === null ||
    !Number.isSafeInteger(valor)
  ) {
    return "Bs —";
  }

  return `Bs ${(valor / 100).toLocaleString(
    "es-BO",
    {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }
  )}`;
}

function hoyBolivia(): string {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/La_Paz",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).formatToParts(new Date());

  const valor = (tipo: string) =>
    partes.find(
      (parte) => parte.type === tipo
    )?.value ?? "";

  return `${valor("year")}-${valor("month")}-${valor("day")}`;
}

function calcular(filas: Fila[], monto: string) {
  const total = centavos(monto);

  let asignado = 0;
  let correcto = true;

  for (const fila of filas) {
    const importe = centavos(fila.monto);

    if (importe === null || importe <= 0) {
      correcto = false;
    } else {
      asignado += importe;
    }
  }

  return {
    total,
    asignado,
    pendiente:
      total === null ? null : total - asignado,
    correcto:
      correcto && Number.isSafeInteger(asignado),
  };
}

function revisarFilas(
  filas: Fila[],
  limite: number
): DistribucionGastoEntrada[] {
  const vistos = new Set<string>();

  let asignado = 0;

  const entradas: DistribucionGastoEntrada[] = [];

  for (const fila of filas) {
    if (!fila.destinoId) {
      throw new Error(
        "Selecciona un animal o lote en cada asignación."
      );
    }

    const destino = `${fila.tipo}:${fila.destinoId}`;

    if (vistos.has(destino)) {
      throw new Error(
        "Un mismo animal o lote no puede repetirse."
      );
    }

    vistos.add(destino);

    const importe = centavos(fila.monto);

    if (importe === null || importe <= 0) {
      throw new Error(
        "Las asignaciones deben ser mayores a cero " +
        "y tener máximo dos decimales."
      );
    }

    asignado += importe;

    if (
      !Number.isSafeInteger(asignado) ||
      asignado > limite
    ) {
      throw new Error(
        "La suma asignada supera el monto del gasto."
      );
    }

    entradas.push({
      ganadoId:
        fila.tipo === "GANADO"
          ? fila.destinoId
          : null,
      loteId:
        fila.tipo === "LOTE"
          ? fila.destinoId
          : null,
      montoAsignado: fila.monto
        .trim()
        .replace(",", "."),
    });
  }

  return entradas;
}

// ==========================================
// EDITOR REUTILIZABLE DE DESTINOS
// ==========================================

function EditorDestinos({
  filas,
  setFilas,
  animales,
  lotes,
  bloqueado,
}: {
  filas: Fila[];
  setFilas: Dispatch<SetStateAction<Fila[]>>;
  animales: AnimalGasto[];
  lotes: LoteAdministrativo[];
  bloqueado: boolean;
}) {
  function cambiar(
    clave: string,
    cambios: Partial<Fila>
  ) {
    setFilas((actual) =>
      actual.map((fila) =>
        fila.clave === clave
          ? { ...fila, ...cambios }
          : fila
      )
    );
  }

  return (
    <div className="space-y-4">

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Distribución de costos
          </h3>

          <p className="mt-1 text-xs leading-5 text-slate-500">
            Opcional. Asigna el gasto a animales o lotes.
          </p>
        </div>

        <button
          type="button"
          disabled={bloqueado}
          onClick={() =>
            setFilas((actual) => [
              ...actual,
              filaNueva(),
            ])
          }
          className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 disabled:opacity-50"
        >
          <Plus size={16} />
          Añadir asignación
        </button>
      </div>

      {filas.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-5 py-6 text-center text-xs leading-5 text-slate-500">
          Todavía no hay asignaciones. Puedes
          registrar el gasto ahora y distribuirlo después.
        </div>
      ) : (
        <div className="space-y-3">
          {filas.map((fila, indice) => {
            const opciones =
              fila.tipo === "LOTE"
                ? lotes.map((lote) => ({
                    id: String(lote.id),
                    nombre:
                      `${lote.codigo} — ${lote.nombre}`,
                  }))
                : animales.map((animal) => ({
                    id: String(animal.id),
                    nombre:
                      `${animal.codigo} — ${
                        animal.nombreIdentificador ||
                        "Sin nombre"
                      }`,
                  }));

            const ausente =
              fila.destinoId !== "" &&
              !opciones.some(
                (opcion) =>
                  opcion.id === fila.destinoId
              );

            return (
              <div
                key={fila.clave}
                className="grid gap-3 rounded-xl bg-slate-50 p-3 md:grid-cols-[115px_minmax(0,1fr)_135px_40px] md:items-center"
              >
                <select
                  aria-label={`Tipo de destino ${indice + 1}`}
                  value={fila.tipo}
                  disabled={bloqueado}
                  onChange={(e) =>
                    cambiar(fila.clave, {
                      tipo: e.target.value as Destino,
                      destinoId: "",
                    })
                  }
                  className={campo}
                >
                  <option value="LOTE">Lote</option>
                  <option value="GANADO">Animal</option>
                </select>

                <select
                  aria-label={`Destino ${indice + 1}`}
                  value={fila.destinoId}
                  disabled={bloqueado}
                  onChange={(e) =>
                    cambiar(fila.clave, {
                      destinoId: e.target.value,
                    })
                  }
                  className={campo}
                >
                  <option value="">
                    Seleccionar destino
                  </option>

                  {ausente && (
                    <option value={fila.destinoId}>
                      Registro #{fila.destinoId}
                    </option>
                  )}

                  {opciones.map((opcion) => (
                    <option
                      key={opcion.id}
                      value={opcion.id}
                    >
                      {opcion.nombre}
                    </option>
                  ))}
                </select>

                <input
                  aria-label={`Monto asignado ${indice + 1}`}
                  type="text"
                  inputMode="decimal"
                  placeholder="Bs 0,00"
                  value={fila.monto}
                  disabled={bloqueado}
                  onChange={(e) =>
                    cambiar(fila.clave, {
                      monto: e.target.value,
                    })
                  }
                  className={campo}
                />

                <button
                  type="button"
                  disabled={bloqueado}
                  aria-label={`Eliminar asignación ${indice + 1}`}
                  onClick={() =>
                    setFilas((actual) =>
                      actual.filter(
                        (item) =>
                          item.clave !== fila.clave
                      )
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ==========================================
// PÁGINA PRINCIPAL
// ==========================================

export default function GastosPage() {
  // DATOS

  const [categorias, setCategorias] =
    useState<CategoriaGasto[]>([]);

  const [gastos, setGastos] =
    useState<GastoOperativo[]>([]);

  const [lotes, setLotes] =
    useState<LoteAdministrativo[]>([]);

  const [animales, setAnimales] =
    useState<AnimalGasto[]>([]);

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);

  const [guardandoCategoria, setGuardandoCategoria] =
    useState(false);

  const [guardandoEdicion, setGuardandoEdicion] =
    useState(false);

  const [errorCarga, setErrorCarga] = useState("");
  const [errorFormulario, setErrorFormulario] =
    useState("");

  const [errorEdicion, setErrorEdicion] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [recarga, setRecarga] = useState(0);

  // NUEVO GASTO

  const [categoriaId, setCategoriaId] = useState("");
  const [fechaGasto, setFechaGasto] =
    useState(hoyBolivia);

  const [concepto, setConcepto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [monto, setMonto] = useState("");
  const [filas, setFilas] = useState<Fila[]>([]);

  // NUEVA CATEGORÍA

  const [mostrarCategoria, setMostrarCategoria] =
    useState(false);

  const [nombreCategoria, setNombreCategoria] =
    useState("");

  const [descripcionCategoria, setDescripcionCategoria] =
    useState("");

  // HISTORIAL Y EDICIÓN

  const [busqueda, setBusqueda] = useState("");
  const [expandido, setExpandido] =
    useState<string | null>(null);

  const [gastoEditar, setGastoEditar] =
    useState<GastoOperativo | null>(null);

  const [filasEdicion, setFilasEdicion] =
    useState<Fila[]>([]);

  // ========================================
  // CARGAR DATOS
  // ========================================

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setErrorCarga("");

      try {
        const [
          listaCategorias,
          listaGastos,
          listaLotes,
          listaAnimales,
        ] = await Promise.all([
          listarCategoriasGasto(controlador.signal),
          listarGastosOperativos(controlador.signal),
          obtenerLotesAdministrativos(
            controlador.signal
          ),
          listarAnimalesGastos(controlador.signal),
        ]);

        if (controlador.signal.aborted) return;

        setCategorias(listaCategorias);
        setGastos(listaGastos);
        setLotes(listaLotes);
        setAnimales(listaAnimales);
      } catch (error) {
        if (!controlador.signal.aborted) {
          setErrorCarga(
            error instanceof Error
              ? error.message
              : "No se pudieron cargar los gastos."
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
  // CÁLCULOS
  // ========================================

  const resumen = useMemo(
    () => calcular(filas, monto),
    [filas, monto]
  );

  const resumenEdicion = useMemo(
    () =>
      calcular(
        filasEdicion,
        gastoEditar?.monto ?? ""
      ),
    [filasEdicion, gastoEditar]
  );

  const indicadores = useMemo(() => {
    const total = gastos.reduce(
      (suma, gasto) =>
        suma + (centavos(gasto.monto) ?? 0),
      0
    );

    const asignado = gastos.reduce(
      (suma, gasto) =>
        suma + (centavos(gasto.montoAsignado) ?? 0),
      0
    );

    return {
      total,
      asignado,
      pendiente: total - asignado,
      cantidad: gastos.length,
    };
  }, [gastos]);

  const gastosFiltrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    return gastos.filter(
      (gasto) =>
        !texto ||
        gasto.concepto.toLowerCase().includes(texto) ||
        gasto.categoriaNombre
          .toLowerCase()
          .includes(texto) ||
        gasto.fechaGasto.includes(texto) ||
        String(gasto.id).includes(texto)
    );
  }, [gastos, busqueda]);

  // ========================================
  // REGISTRAR CATEGORÍA
  // ========================================

  async function guardarCategoria() {
    setErrorFormulario("");
    setMensaje("");

    if (!nombreCategoria.trim()) {
      setErrorFormulario(
        "Escribe el nombre de la categoría."
      );
      return;
    }

    if (guardandoCategoria) return;

    setGuardandoCategoria(true);

    try {
      const resultado =
        await registrarCategoriaGasto(
          nombreCategoria.trim(),
          descripcionCategoria.trim()
        );

      if (
        !resultado.exito ||
        !resultado.categoria
      ) {
        throw new Error(resultado.mensaje);
      }

      const nuevaCategoria = resultado.categoria;

      setCategorias((actual) =>
        [...actual, nuevaCategoria].sort(
          (a, b) =>
            a.nombre.localeCompare(b.nombre)
        )
      );

      setCategoriaId(nuevaCategoria.id);
      setNombreCategoria("");
      setDescripcionCategoria("");
      setMostrarCategoria(false);

      setMensaje(resultado.mensaje);
    } catch (error) {
      setErrorFormulario(
        error instanceof Error
          ? error.message
          : "No se pudo guardar la categoría."
      );
    } finally {
      setGuardandoCategoria(false);
    }
  }

  // ========================================
  // REGISTRAR GASTO
  // ========================================

  async function guardarGasto() {
    if (guardando) return;

    setErrorFormulario("");
    setMensaje("");

    if (
      !categoriaId ||
      !fechaGasto ||
      !concepto.trim()
    ) {
      setErrorFormulario(
        "Completa la categoría, fecha y concepto."
      );
      return;
    }

    if (
      resumen.total === null ||
      resumen.total <= 0
    ) {
      setErrorFormulario(
        "El gasto debe ser mayor a cero, " +
        "con máximo dos decimales."
      );
      return;
    }

    let distribuciones: DistribucionGastoEntrada[];

    try {
      distribuciones = revisarFilas(
        filas,
        resumen.total
      );
    } catch (error) {
      setErrorFormulario(
        error instanceof Error
          ? error.message
          : "Revisa las distribuciones."
      );
      return;
    }

    setGuardando(true);

    try {
      const resultado =
        await registrarGastoOperativo({
          categoriaId,
          fechaGasto,
          concepto: concepto.trim(),
          descripcion: descripcion.trim(),
          monto: monto.trim().replace(",", "."),
          distribuciones,
        });

      if (!resultado.exito) {
        throw new Error(resultado.mensaje);
      }

      setMensaje(
        `Gasto #${resultado.gasto?.id ?? ""} ` +
        "registrado correctamente."
      );

      setConcepto("");
      setDescripcion("");
      setMonto("");
      setFilas([]);

      setRecarga((actual) => actual + 1);
    } catch (error) {
      setErrorFormulario(
        error instanceof Error
          ? error.message
          : "No se pudo registrar el gasto."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ========================================
  // EDITAR DISTRIBUCIONES
  // ========================================

  function abrirEdicion(gasto: GastoOperativo) {
    setErrorEdicion("");
    setGastoEditar(gasto);

    setFilasEdicion(
      gasto.distribuciones.map((fila) => ({
        clave: crypto.randomUUID(),
        tipo:
          fila.ganadoId !== null
            ? "GANADO"
            : "LOTE",
        destinoId: String(
          fila.ganadoId ?? fila.loteId ?? ""
        ),
        monto: fila.montoAsignado,
      }))
    );
  }

  async function guardarEdicion() {
    if (!gastoEditar || guardandoEdicion) return;

    setErrorEdicion("");

    if (resumenEdicion.total === null) {
      setErrorEdicion(
        "El monto original es inválido."
      );
      return;
    }

    let entradas: DistribucionGastoEntrada[];

    try {
      entradas = revisarFilas(
        filasEdicion,
        resumenEdicion.total
      );
    } catch (error) {
      setErrorEdicion(
        error instanceof Error
          ? error.message
          : "Revisa las asignaciones."
      );
      return;
    }

    setGuardandoEdicion(true);

    try {
      const resultado =
        await reemplazarDistribucionesGasto(
          gastoEditar.id,
          entradas
        );

      if (!resultado.exito) {
        throw new Error(resultado.mensaje);
      }

      setGastoEditar(null);
      setFilasEdicion([]);
      setMensaje(resultado.mensaje);

      setRecarga((actual) => actual + 1);
    } catch (error) {
      setErrorEdicion(
        error instanceof Error
          ? error.message
          : "No se pudo guardar la distribución."
      );
    } finally {
      setGuardandoEdicion(false);
    }
  }

  function etiquetaAnimal(id: string | null) {
    const animal = animales.find(
      (item) => String(item.id) === id
    );

    return animal
      ? `${animal.codigo} — ${
          animal.nombreIdentificador || "Sin nombre"
        }`
      : `Animal #${id}`;
  }

  function etiquetaLote(id: string | null) {
    const lote = lotes.find(
      (item) => String(item.id) === id
    );

    return lote
      ? `${lote.codigo} — ${lote.nombre}`
      : `Lote #${id}`;
  }

  // ========================================
  // INTERFAZ
  // ========================================

  return (
    <div className="mx-auto max-w-[1480px] space-y-6 pb-16 text-slate-900">

      {/* ENCABEZADO */}

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>Finanzas</span>
            <span className="text-slate-300">/</span>
            <span className="text-indigo-600">
              Gastos operativos
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-[34px]">
            Gastos operativos
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Registra costos de la finca, distribúyelos
            entre animales y lotes y consulta su historial.
          </p>
        </div>

        <button
          type="button"
          disabled={cargando || guardando}
          onClick={() =>
            setRecarga((actual) => actual + 1)
          }
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={cargando ? "animate-spin" : ""}
          />
          Actualizar datos
        </button>
      </header>

      {/* MENSAJES */}

      {errorCarga && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
        >
          <AlertCircle size={19} className="shrink-0" />
          {errorCarga}
        </div>
      )}

      {errorFormulario && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
        >
          <AlertCircle size={19} className="shrink-0" />
          {errorFormulario}
        </div>
      )}

      {mensaje && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <CheckCircle2 size={19} />
          {mensaje}
        </div>
      )}

      {/* INDICADORES REALES */}

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            titulo: "Gastos registrados",
            valor: formatoDinero(indicadores.total),
            subtitulo: "Total histórico de gastos operativos",
            icono: Wallet,
          },
          {
            titulo: "Costos asignados",
            valor: formatoDinero(indicadores.asignado),
            subtitulo: "Distribuidos entre animales y lotes",
            icono: Layers,
          },
          {
            titulo: "Sin asignar",
            valor: formatoDinero(indicadores.pendiente),
            subtitulo:
              `${indicadores.cantidad} gastos registrados`,
            icono: ClipboardList,
          },
        ].map((item) => {
          const Icono = item.icono;

          return (
            <div
              key={item.titulo}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">
                  {item.titulo}
                </p>

                <span className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                  <Icono size={19} />
                </span>
              </div>

              <p className="mt-4 break-words text-2xl font-bold tracking-tight text-slate-950">
                {cargando || errorCarga
                  ? "—"
                  : item.valor}
              </p>

              <p className="mt-1 text-xs text-slate-400">
                {item.subtitulo}
              </p>
            </div>
          );
        })}
      </section>

      {cargando ? (
        <div
          role="status"
          className="flex min-h-56 items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-sm text-slate-500"
        >
          <LoaderCircle
            className="animate-spin text-indigo-600"
            size={22}
          />
          Cargando información...
        </div>
      ) : errorCarga ? (
        <button
          type="button"
          className={primario}
          onClick={() =>
            setRecarga((actual) => actual + 1)
          }
        >
          <RefreshCw size={17} />
          Reintentar
        </button>
      ) : (
        <>
          {/* FORMULARIO Y RESUMEN LATERAL */}

          <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_330px]">
            <div className="space-y-5">

              {/* DATOS DEL GASTO */}

              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                    01
                  </span>

                  <div>
                    <h2 className="text-base font-bold">
                      Datos del gasto
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      Información de la operación
                    </p>
                  </div>
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  <div className="grid gap-5 md:grid-cols-2">
                    <label>
                      <span className={etiqueta}>
                        Categoría
                      </span>

                      <select
                        value={categoriaId}
                        onChange={(e) =>
                          setCategoriaId(e.target.value)
                        }
                        className={campo}
                      >
                        <option value="">
                          Seleccionar categoría
                        </option>

                        {categorias
                          .filter((item) => item.activo)
                          .map((item) => (
                            <option
                              key={item.id}
                              value={item.id}
                            >
                              {item.nombre}
                            </option>
                          ))}
                      </select>
                    </label>

                    <label>
                      <span className={etiqueta}>
                        Fecha del gasto
                      </span>

                      <input
                        type="date"
                        value={fechaGasto}
                        onChange={(e) =>
                          setFechaGasto(e.target.value)
                        }
                        className={campo}
                      />
                    </label>

                    <label>
                      <span className={etiqueta}>
                        Concepto
                      </span>

                      <input
                        maxLength={200}
                        value={concepto}
                        onChange={(e) =>
                          setConcepto(e.target.value)
                        }
                        placeholder="Ej. Alimentación del ganado"
                        className={campo}
                      />
                    </label>

                    <label>
                      <span className={etiqueta}>
                        Monto total (Bs)
                      </span>

                      <input
                        inputMode="decimal"
                        value={monto}
                        onChange={(e) =>
                          setMonto(e.target.value)
                        }
                        placeholder="0,00"
                        className={campo}
                      />
                    </label>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setMostrarCategoria(
                        (actual) => !actual
                      )
                    }
                    className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                  >
                    {mostrarCategoria ? (
                      <X size={16} />
                    ) : (
                      <Plus size={16} />
                    )}

                    {mostrarCategoria
                      ? "Cancelar nueva categoría"
                      : "Registrar nueva categoría"}
                  </button>

                  {mostrarCategoria && (
                    <div className="space-y-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
                      <h3 className="text-sm font-bold">
                        Nueva categoría
                      </h3>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <label>
                          <span className={etiqueta}>
                            Nombre
                          </span>

                          <input
                            maxLength={100}
                            value={nombreCategoria}
                            onChange={(e) =>
                              setNombreCategoria(
                                e.target.value
                              )
                            }
                            className={campo}
                            placeholder="Ej. Sanidad"
                          />
                        </label>

                        <label>
                          <span className={etiqueta}>
                            Descripción
                          </span>

                          <input
                            value={descripcionCategoria}
                            onChange={(e) =>
                              setDescripcionCategoria(
                                e.target.value
                              )
                            }
                            className={campo}
                            placeholder="Opcional"
                          />
                        </label>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          void guardarCategoria()
                        }
                        disabled={guardandoCategoria}
                        className={primario}
                      >
                        {guardandoCategoria ? (
                          <LoaderCircle
                            size={17}
                            className="animate-spin"
                          />
                        ) : (
                          <CheckCircle2 size={17} />
                        )}

                        {guardandoCategoria
                          ? "Guardando..."
                          : "Guardar categoría"}
                      </button>
                    </div>
                  )}

                  <label className="block">
                    <span className={etiqueta}>
                      Descripción adicional
                    </span>

                    <textarea
                      rows={3}
                      value={descripcion}
                      onChange={(e) =>
                        setDescripcion(e.target.value)
                      }
                      placeholder="Detalles del gasto..."
                      className={campo}
                    />
                  </label>
                </div>
              </section>

              {/* ASIGNACIÓN DEL GASTO */}

              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                    02
                  </span>

                  <div>
                    <h2 className="text-base font-bold">
                      Asignación del gasto
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                      Indica a qué animales o lotes corresponde
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <EditorDestinos
                    filas={filas}
                    setFilas={setFilas}
                    animales={animales}
                    lotes={lotes}
                    bloqueado={guardando}
                  />
                </div>
              </section>
            </div>

            {/* RESUMEN LATERAL */}

            <aside className="space-y-4 xl:sticky xl:top-6">
              <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-100 px-5 py-5">
                  <h2 className="flex items-center gap-2 text-sm font-bold">
                    <ClipboardList
                      size={19}
                      className="text-indigo-600"
                    />
                    Resumen del gasto
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    Comprueba los importes antes de guardar.
                  </p>
                </div>

                <div className="space-y-5 p-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Monto total
                    </p>

                    <p className="mt-2 break-words text-3xl font-bold tracking-tight">
                      {formatoDinero(resumen.total)}
                    </p>
                  </div>

                  <div className="space-y-3 border-y border-slate-100 py-5 text-sm">
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">
                        Asignado
                      </span>

                      <strong>
                        {resumen.correcto
                          ? formatoDinero(resumen.asignado)
                          : "—"}
                      </strong>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">
                        Sin asignar
                      </span>

                      <strong>
                        {resumen.correcto
                          ? formatoDinero(resumen.pendiente)
                          : "—"}
                      </strong>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">
                        Destinos
                      </span>

                      <strong>{filas.length}</strong>
                    </div>
                  </div>

                  {resumen.pendiente !== null &&
                    resumen.pendiente < 0 && (
                      <p className="text-xs font-semibold text-rose-600">
                        El importe asignado supera el total.
                      </p>
                    )}

                  <button
                    type="button"
                    onClick={() => void guardarGasto()}
                    disabled={
                      guardando ||
                      resumen.total === null ||
                      resumen.total <= 0 ||
                      !resumen.correcto ||
                      (resumen.pendiente !== null &&
                        resumen.pendiente < 0)
                    }
                    className={`${primario} w-full`}
                  >
                    {guardando ? (
                      <LoaderCircle
                        size={17}
                        className="animate-spin"
                      />
                    ) : (
                      <CheckCircle2 size={17} />
                    )}

                    {guardando
                      ? "Registrando..."
                      : "Registrar gasto"}

                    <ArrowRight size={16} />
                  </button>

                  <p className="text-center text-xs leading-5 text-slate-400">
                    Un gasto registrado no implica
                    necesariamente un pago realizado.
                  </p>
                </div>
              </section>

              <Link
                to="/finanzas/reportes/gastos"
                className="flex items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 text-sm font-bold text-indigo-700 hover:bg-indigo-100"
              >
                <span className="flex items-center gap-2">
                  <BarChart3 size={20} />
                  Ver reporte mensual
                </span>

                <ArrowRight size={17} />
              </Link>
            </aside>
          </div>

          {/* HISTORIAL */}

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold">
                  Historial de gastos
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Consulta y edita las distribuciones.
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="search"
                  placeholder="Buscar gastos..."
                  value={busqueda}
                  onChange={(e) =>
                    setBusqueda(e.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {gastosFiltrados.length === 0 ? (
              <div className="px-6 py-12 text-center text-sm text-slate-500">
                {gastos.length === 0
                  ? "Todavía no existen gastos registrados."
                  : "No hay resultados para esta búsqueda."}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-6 py-4">Concepto</th>
                      <th className="px-6 py-4">Categoría</th>
                      <th className="px-6 py-4">Fecha</th>
                      <th className="px-6 py-4 text-right">Monto</th>
                      <th className="px-6 py-4 text-right">Pendiente</th>
                      <th className="px-6 py-4" />
                    </tr>
                  </thead>

                  {gastosFiltrados.map((gasto) => (
                    <tbody
                      key={gasto.id}
                      className="border-t border-slate-100"
                    >
                      <tr className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-semibold">
                          {gasto.concepto}
                        </td>

                        <td className="px-6 py-4 text-slate-500">
                          {gasto.categoriaNombre}
                        </td>

                        <td className="px-6 py-4 text-slate-500">
                          {gasto.fechaGasto}
                        </td>

                        <td className="px-6 py-4 text-right font-bold">
                          {formatoDinero(
                            centavos(gasto.monto)
                          )}
                        </td>

                        <td className="px-6 py-4 text-right text-slate-600">
                          {formatoDinero(
                            centavos(gasto.montoSinAsignar)
                          )}
                        </td>

                        <td className="px-6 py-4 text-right">
                          <button
                            type="button"
                            aria-expanded={
                              expandido === gasto.id
                            }
                            onClick={() =>
                              setExpandido((actual) =>
                                actual === gasto.id
                                  ? null
                                  : gasto.id
                              )
                            }
                            className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600"
                          >
                            {expandido === gasto.id
                              ? "Cerrar"
                              : "Ver"}

                            <ChevronDown
                              size={16}
                              className={
                                expandido === gasto.id
                                  ? "rotate-180"
                                  : ""
                              }
                            />
                          </button>
                        </td>
                      </tr>

                      {expandido === gasto.id && (
                        <tr>
                          <td
                            colSpan={6}
                            className="bg-slate-50 p-5"
                          >
                            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <h3 className="font-bold">
                                    Distribuciones registradas
                                  </h3>

                                  <p className="mt-1 text-xs text-slate-500">
                                    Asignado:{" "}
                                    {formatoDinero(
                                      centavos(
                                        gasto.montoAsignado
                                      )
                                    )}
                                  </p>
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    abrirEdicion(gasto)
                                  }
                                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100"
                                >
                                  <Pencil size={16} />
                                  Editar asignaciones
                                </button>
                              </div>

                              {gasto.descripcion && (
                                <p className="text-xs text-slate-500">
                                  {gasto.descripcion}
                                </p>
                              )}

                              {gasto.distribuciones.length === 0 ? (
                                <p className="text-sm text-slate-500">
                                  Este gasto aún no tiene
                                  asignaciones.
                                </p>
                              ) : (
                                <div className="space-y-2">
                                  {gasto.distribuciones.map(
                                    (fila) => (
                                      <div
                                        key={fila.id}
                                        className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 px-4 py-3 text-sm"
                                      >
                                        <span className="flex items-center gap-2 text-slate-600">
                                          {fila.ganadoId !== null ? (
                                            <Beef size={17} />
                                          ) : (
                                            <Layers size={17} />
                                          )}

                                          {fila.ganadoId !== null
                                            ? etiquetaAnimal(
                                                fila.ganadoId
                                              )
                                            : etiquetaLote(
                                                fila.loteId
                                              )}
                                        </span>

                                        <strong>
                                          {formatoDinero(
                                            centavos(
                                              fila.montoAsignado
                                            )
                                          )}
                                        </strong>
                                      </div>
                                    )
                                  )}
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  ))}
                </table>
              </div>
            )}

            <div className="border-t border-slate-100 px-6 py-4 text-xs text-slate-500">
              Mostrando {gastosFiltrados.length} de{" "}
              {gastos.length} gastos
            </div>
          </section>

          <p className="rounded-xl bg-slate-50 px-5 py-4 text-xs leading-6 text-slate-500">
            Estos importes son costos operativos registrados.
            Evita duplicar aquí los costos ya contabilizados
            en Logística.
          </p>
        </>
      )}

      {/* VENTANA DE EDICIÓN */}

      {gastoEditar && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 p-3 sm:p-6">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-editar-distribucion"
            className="mx-auto my-5 w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-indigo-600">
                  Editar distribución
                </p>

                <h2
                  id="titulo-editar-distribucion"
                  className="mt-2 text-xl font-bold"
                >
                  {gastoEditar.concepto}
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Monto original:{" "}
                  {formatoDinero(
                    centavos(gastoEditar.monto)
                  )}
                </p>
              </div>

              <button
                type="button"
                aria-label="Cerrar"
                onClick={() => setGastoEditar(null)}
                disabled={guardandoEdicion}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
              >
                <X size={21} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <EditorDestinos
                filas={filasEdicion}
                setFilas={setFilasEdicion}
                animales={animales}
                lotes={lotes}
                bloqueado={guardandoEdicion}
              />

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  {
                    titulo: "Total",
                    valor: resumenEdicion.total,
                  },
                  {
                    titulo: "Asignado",
                    valor: resumenEdicion.correcto
                      ? resumenEdicion.asignado
                      : null,
                  },
                  {
                    titulo: "Sin asignar",
                    valor: resumenEdicion.correcto
                      ? resumenEdicion.pendiente
                      : null,
                  },
                ].map((item) => (
                  <div
                    key={item.titulo}
                    className="rounded-xl bg-slate-50 p-4"
                  >
                    <p className="text-xs text-slate-500">
                      {item.titulo}
                    </p>

                    <p className="mt-2 font-bold">
                      {formatoDinero(item.valor)}
                    </p>
                  </div>
                ))}
              </div>

              {errorEdicion && (
                <p
                  role="alert"
                  className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700"
                >
                  {errorEdicion}
                </p>
              )}

              <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  disabled={guardandoEdicion}
                  onClick={() =>
                    setGastoEditar(null)
                  }
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold disabled:opacity-50"
                >
                  Cancelar
                </button>

                <button
                  type="button"
                  onClick={() => void guardarEdicion()}
                  disabled={
                    guardandoEdicion ||
                    !resumenEdicion.correcto ||
                    resumenEdicion.total === null ||
                    (resumenEdicion.pendiente !== null &&
                      resumenEdicion.pendiente < 0)
                  }
                  className={primario}
                >
                  {guardandoEdicion ? (
                    <LoaderCircle
                      size={17}
                      className="animate-spin"
                    />
                  ) : (
                    <CheckCircle2 size={17} />
                  )}

                  {guardandoEdicion
                    ? "Guardando..."
                    : "Guardar distribuciones"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
