
import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import {
  AlertCircle,
  Beef,
  CalendarDays,
  CheckCircle2,
  Droplets,
  LoaderCircle,
  MoreHorizontal,
  Package,
  Pill,
  Plus,
  Receipt,
  RefreshCw,
  Truck,
  Users,
  Wallet,
  Wheat,

  X,
} from "lucide-react";

import {
  listarCategoriasGasto,
  listarGastosOperativos,
  registrarCategoriaGasto,
  registrarGastoOperativo,
  type CategoriaGasto,
  type GastoOperativo,
} from "../../services/gastosService";

type Props = {
  loteId: number;
};

type TipoCategoria =
  | "GANADO"
  | "ALIMENTO"
  | "BEBEDERO"
  | "COMEDERO"
  | "MEDICAMENTO"
  | "MANO_OBRA"
  | "TRANSPORTE"
  | "OTROS";

const CATEGORIAS = [
  {
    id: "GANADO",
    nombre: "Ganado",
    nombreBD: "Manejo de ganado",
    icono: Beef,
  },
  {
    id: "ALIMENTO",
    nombre: "Alimento",
    nombreBD: "Alimentación",
    icono: Wheat,
  },
  {
    id: "BEBEDERO",
    nombre: "Bebedero",
    nombreBD: "Bebederos",
    icono: Droplets,
  },
  {
    id: "COMEDERO",
    nombre: "Comedero",
    nombreBD: "Comederos",
    icono: Package,
  },
  {
    id: "MEDICAMENTO",
    nombre: "Medicamentos",
    nombreBD: "Medicamentos",
    icono: Pill,
  },
  {
    id: "MANO_OBRA",
    nombre: "Mano de obra",
    nombreBD: "Mano de obra",
    icono: Users,
  },
  {
    id: "TRANSPORTE",
    nombre: "Transporte",
    nombreBD: "Transporte",
    icono: Truck,
  },
  {
    id: "OTROS",
    nombre: "Otros",
    nombreBD: "Otros gastos",
    icono: MoreHorizontal,
  },
] as const;

const API_MONEDA = new Intl.NumberFormat("es-BO", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function fechaHoyBolivia(): string {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/La_Paz",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const buscar = (tipo: string) =>
    partes.find((parte) => parte.type === tipo)?.value ?? "";

  return `${buscar("year")}-${buscar("month")}-${buscar("day")}`;
}

function normalizarNombre(valor: string): string {
  return valor
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function dinero(valor: number): string {
  return `Bs ${API_MONEDA.format(valor)}`;
}

function numeroPositivo(
  valor: string,
  decimales = 2
): number | null {
  const texto = valor.trim().replace(",", ".");

  if (
    !new RegExp(
      `^\\d+(?:\\.\\d{1,${decimales}})?$`
    ).test(texto)
  ) {
    return null;
  }

  const numero = Number(texto);

  return Number.isFinite(numero) &&
    numero > 0 &&
    numero <= 1_000_000_000
    ? numero
    : null;
}

function montoEnBs(valor: number): string {
  return valor.toFixed(2);
}

export default function GastosLoteV2({
  loteId,
}: Props) {
  const [categorias, setCategorias] = useState<
    CategoriaGasto[]
  >([]);

  const [gastos, setGastos] = useState<
    GastoOperativo[]
  >([]);

  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);

  const [errorCarga, setErrorCarga] = useState("");
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [recarga, setRecarga] = useState(0);
  const [abierto, setAbierto] = useState(false);

  const [categoria, setCategoria] =
    useState<TipoCategoria>("GANADO");

  const [modoGanado, setModoGanado] = useState<
    "GASTO" | "INICIAL" | "ADICIONAL"
  >("GASTO");

  const [nombreProducto, setNombreProducto] =
    useState("");

  const [cantidad, setCantidad] = useState("");
  const [unidad, setUnidad] = useState("unidad");

  const [precioUnitario, setPrecioUnitario] =
    useState("");

  const [precioTotal, setPrecioTotal] =
    useState("");

  const [etapa, setEtapa] = useState("Engorde");
  const [via, setVia] = useState("Oral");

  const [observacion, setObservacion] =
    useState("");

  const [fecha, setFecha] =
    useState(fechaHoyBolivia());

  // ==========================================
  // CONSULTAR GASTOS REALES
  // ==========================================

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setErrorCarga("");

      try {
        const [categoriasBD, gastosBD] =
          await Promise.all([
            listarCategoriasGasto(controlador.signal),
            listarGastosOperativos(controlador.signal),
          ]);

        if (!controlador.signal.aborted) {
          setCategorias(categoriasBD);
          setGastos(gastosBD);
        }
      } catch (fallo) {
        if (!controlador.signal.aborted) {
          setErrorCarga(
            fallo instanceof Error
              ? fallo.message
              : "No se pudieron consultar los gastos."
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

  // ==========================================
  // CONFIGURACIÓN DINÁMICA
  // ==========================================

  const esAlimento = categoria === "ALIMENTO";
  const esMedicamento = categoria === "MEDICAMENTO";

  const requiereProducto =
    esAlimento ||
    esMedicamento ||
    categoria === "MANO_OBRA" ||
    categoria === "TRANSPORTE" ||
    categoria === "OTROS";

  const usaPrecioUnitario =
    categoria === "GANADO" ||
    esAlimento ||
    esMedicamento ||
    categoria === "BEBEDERO" ||
    categoria === "COMEDERO";

  const categoriaActual = CATEGORIAS.find(
    (item) => item.id === categoria
  )!;

  const cantidadNumero = numeroPositivo(
    cantidad,
    3
  );

  const precioNumero = numeroPositivo(
    precioUnitario
  );

  const totalCalculado = useMemo(() => {
    if (usaPrecioUnitario) {
      if (
        cantidadNumero === null ||
        precioNumero === null
      ) {
        return null;
      }

      const resultado =
        Math.round(
          cantidadNumero * precioNumero * 100
        ) / 100;

      return resultado > 0
        ? resultado
        : null;
    }

    return numeroPositivo(precioTotal);
  }, [
    usaPrecioUnitario,
    cantidadNumero,
    precioNumero,
    precioTotal,
  ]);

  // ==========================================
  // GASTOS ASIGNADOS A ESTE LOTE
  // ==========================================

  const historial = useMemo(() => {
    return gastos
      .map((gasto) => {
        const montoLote =
          gasto.distribuciones
            .filter(
              (asignacion) =>
                String(asignacion.loteId) ===
                String(loteId)
            )
            .reduce(
              (total, asignacion) =>
                total +
                (Number(asignacion.montoAsignado) || 0),
              0
            );

        return {
          gasto,
          montoLote,
        };
      })
      .filter((item) => item.montoLote > 0)
      .sort((a, b) =>
        b.gasto.fechaGasto.localeCompare(
          a.gasto.fechaGasto
        )
      );
  }, [gastos, loteId]);

  const totalGastos = historial.reduce(
    (total, item) => total + item.montoLote,
    0
  );

  // ==========================================
  // RESTABLECER FORMULARIO
  // ==========================================

  function limpiarFormulario() {
    setModoGanado("GASTO");
    setNombreProducto("");
    setCantidad("");
    setPrecioUnitario("");
    setPrecioTotal("");
    setObservacion("");
    setEtapa("Engorde");
    setVia("Oral");
    setUnidad("unidad");
    setError("");
  }

  function abrirFormulario() {
    limpiarFormulario();
    setFecha(fechaHoyBolivia());
    setCategoria("GANADO");
    setAbierto(true);
  }

  function cambiarCategoria(
    nuevaCategoria: TipoCategoria
  ) {
    setCategoria(nuevaCategoria);
    setModoGanado("GASTO");
    setNombreProducto("");
    setCantidad("");
    setPrecioUnitario("");
    setPrecioTotal("");
    setError("");

    setUnidad(
      nuevaCategoria === "ALIMENTO"
        ? "kg"
        : nuevaCategoria === "MEDICAMENTO"
        ? "mL"
        : "unidad"
    );
  }

  // ==========================================
  // OBTENER O CREAR CATEGORÍA EN POSTGRESQL
  // ==========================================

  async function resolverCategoriaId(): Promise<string> {
    const nombre = categoriaActual.nombreBD;

    const encontrada = categorias.find(
      (item) =>
        normalizarNombre(item.nombre) ===
        normalizarNombre(nombre)
    );

    if (encontrada) {
      if (!encontrada.activo) {
        throw new Error(
          "Esta categoría está inactiva. Actívala desde la administración de gastos."
        );
      }

      return String(encontrada.id);
    }

    const resultado = await registrarCategoriaGasto(
      nombre,
      `Gastos de ${nombre.toLowerCase()} en lotes bovinos.`
    );

    if (!resultado.exito || !resultado.categoria) {
      throw new Error(
        resultado.mensaje ||
          "No se pudo preparar la categoría del gasto."
      );
    }

    setCategorias((anteriores) => [
      ...anteriores,
      resultado.categoria!,
    ]);

    return String(resultado.categoria.id);
  }

  // ==========================================
  // GUARDAR GASTO EN EL LOTE
  // ==========================================

  async function guardar(
    mantenerAbierto: boolean
  ) {
    if (guardando) return;

    setError("");
    setMensaje("");

    if (
      !Number.isSafeInteger(loteId) ||
      loteId <= 0
    ) {
      setError("El lote seleccionado no es válido.");
      return;
    }

    if (
      requiereProducto &&
      !nombreProducto.trim()
    ) {
      setError(
        "Ingresa el nombre del producto o concepto."
      );
      return;
    }

    if (cantidadNumero === null) {
      setError(
        "Ingresa una cantidad válida mayor a cero."
      );
      return;
    }

    if (totalCalculado === null) {
      setError(
        "Revisa los precios. El total debe ser mayor a cero."
      );
      return;
    }

    if (
      !Number.isFinite(totalCalculado) ||
      totalCalculado > 1_000_000_000
    ) {
      setError("El importe está fuera del rango permitido.");
      return;
    }

    if (!fecha) {
      setError("Selecciona la fecha del gasto.");
      return;
    }

    if (
      categoria === "GANADO" &&
      modoGanado !== "GASTO"
    ) {
      if (
        cantidadNumero === null ||
        !Number.isSafeInteger(cantidadNumero) ||
        cantidadNumero <= 0
      ) {
        setError(
          "La compra de bovinos requiere una " +
          "cantidad entera y positiva."
        );
        return;
      }

      if (unidad !== "unidad") {
        setError(
          "Las compras de bovinos deben " +
          "registrarse por unidad."
        );
        return;
      }

      if (
        precioNumero === null ||
        precioNumero <= 0
      ) {
        setError(
          "Ingresá un precio unitario válido."
        );
        return;
      }

      if (
        !Number.isSafeInteger(loteId) ||
        loteId <= 0
      ) {
        setError("El lote no es válido.");
        return;
      }
    }

    const monto = montoEnBs(totalCalculado);

    const concepto =
      nombreProducto.trim() ||
      categoriaActual.nombreBD;

    const detalle = [
      `Categoría: ${categoriaActual.nombre}`,
      `Cantidad: ${cantidad.replace(",", ".")}`,
      `Unidad: ${unidad}`,
      usaPrecioUnitario
        ? `Precio unitario: Bs ${precioUnitario.replace(",", ".")}`
        : "",
      esAlimento ? `Etapa: ${etapa}` : "",
      esMedicamento
        ? `Vía de administración: ${via}`
        : "",
      observacion.trim()
        ? `Observación: ${observacion.trim()}`
        : "",
    ]
      .filter(Boolean)
      .join(" | ");

    setGuardando(true);

    try {
      const categoriaId =
        await resolverCategoriaId();

      const resultado =
        await registrarGastoOperativo({
          categoriaId,
          fechaGasto: fecha,
          concepto,
          descripcion: detalle,
          monto,
          adquisicion:
            categoria === "GANADO" &&
            modoGanado !== "GASTO"
              ? {
                  loteId: String(loteId),
                  tipo: modoGanado,
                  cantidad: cantidadNumero!,
                  precioUnitario: precioUnitario
                    .trim()
                    .replace(",", "."),
                  proveedorId: null,
                }
              : undefined,
          distribuciones: [
            {
              loteId: String(loteId),
              ganadoId: null,
              montoAsignado: monto,
            },
          ],
        });

      if (!resultado.exito) {
        throw new Error(
          resultado.mensaje ||
            "No se pudo registrar el gasto."
        );
      }

      setRecarga((anterior) => anterior + 1);

      if (mantenerAbierto) {
        limpiarFormulario();
      } else {
        setAbierto(false);
      }

      setMensaje(
        `Gasto de ${dinero(totalCalculado)} registrado correctamente en el lote.`
      );
    } catch (fallo) {
      setError(
        fallo instanceof Error
          ? fallo.message
          : "Ocurrió un problema al guardar."
      );
    } finally {
      setGuardando(false);
    }
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    void guardar(false);
  }

  // ==========================================
  // ESTILOS DEL FORMULARIO
  // ==========================================

  const campo =
    "w-full rounded-2xl border border-slate-200 bg-[#f5f6f8] px-4 py-4 text-base text-slate-900 outline-none focus:border-[#1c2c50] focus:ring-2 focus:ring-slate-200";

  return (
    <div className="space-y-6 px-4 py-6 pb-12 sm:px-6">
      {/* ENCABEZADO */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Gastos del lote
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Registra y consulta los gastos de esta producción
          </p>
        </div>

        <button
          type="button"
          onClick={abrirFormulario}
          className="flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-extrabold text-slate-950"
        >
          <Plus size={21} />
          Nuevo gasto
        </button>
      </div>

      {/* TOTAL REAL */}
      <div className="rounded-3xl bg-[#1c2c50] p-6 text-white">
        <p className="text-sm text-slate-300">
          Gastos asignados al lote
        </p>

        <p className="mt-2 text-3xl font-extrabold">
          {dinero(totalGastos)}
        </p>

        <p className="mt-2 text-xs text-slate-300">
          Calculado a partir de las distribuciones
          registradas para este lote.
        </p>
      </div>

      {mensaje && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-700"
        >
          <CheckCircle2 size={19} />
          {mensaje}
        </p>
      )}

      {errorCarga && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          {errorCarga}
        </p>
      )}

      {/* HISTORIAL */}
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-extrabold">
          Historial de gastos
        </h3>

        <button
          type="button"
          onClick={() =>
            setRecarga((anterior) => anterior + 1)
          }
          disabled={cargando}
          className="rounded-xl border bg-white p-3 text-slate-700 disabled:opacity-50"
          title="Actualizar gastos"
        >
          <RefreshCw
            size={18}
            className={
              cargando ? "animate-spin" : ""
            }
          />
        </button>
      </div>

      {cargando ? (
        <p className="flex items-center gap-2 text-sm text-slate-500">
          <LoaderCircle
            size={19}
            className="animate-spin"
          />
          Consultando gastos...
        </p>
      ) : historial.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-3xl bg-white p-12 text-center text-slate-400">
          <Receipt size={49} />
          <p>No hay gastos asignados al lote.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {historial.map(({ gasto, montoLote }) => (
            <article
              key={gasto.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-bold text-slate-900">
                    {gasto.concepto}
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    {gasto.categoriaNombre}
                    {" · "}
                    {gasto.fechaGasto}
                  </p>
                </div>

                <p className="font-extrabold text-orange-700">
                  {dinero(montoLote)}
                </p>
              </div>

              {gasto.descripcion && (
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {gasto.descripcion}
                </p>
              )}
            </article>
          ))}
        </div>
      )}

      {/* FORMULARIO EMERGENTE */}
      {abierto && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-5">
          <button
            type="button"
            aria-label="Cerrar ventana"
            onClick={() => {
              if (!guardando) setAbierto(false);
            }}
            className="absolute inset-0"
          />

          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-gasto"
            className="relative z-10 flex max-h-[95vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[36px] bg-white shadow-2xl sm:rounded-[32px]"
          >
            {/* CABECERA */}
            <div className="border-b border-slate-200 bg-white px-5 pb-5 pt-4 sm:px-7">
              <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-slate-300 sm:hidden" />

              <div className="flex items-center gap-4">
                <span className="rounded-2xl bg-orange-50 p-3 text-orange-600">
                  <Receipt size={28} />
                </span>

                <div className="min-w-0 flex-1">
                  <h2
                    id="titulo-gasto"
                    className="text-2xl font-extrabold text-slate-950"
                  >
                    Nuevo Gasto
                  </h2>

                  <p className="text-sm text-slate-500">
                    Registra un gasto de producción bovina
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Cerrar"
                  disabled={guardando}
                  onClick={() => setAbierto(false)}
                  className="rounded-xl p-2 text-slate-600 disabled:opacity-50"
                >
                  <X size={23} />
                </button>
              </div>
            </div>

            <form
              onSubmit={enviar}
              className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7"
            >
              {/* CATEGORÍAS */}
              <section className="space-y-3">
                <h3 className="border-l-4 border-[#1c2c50] pl-3 font-bold">
                  Categoría
                </h3>

                <div className="flex gap-3 overflow-x-auto pb-2">
                  {CATEGORIAS.map((opcion) => {
                    const Icono = opcion.icono;
                    const activo =
                      categoria === opcion.id;

                    return (
                      <button
                        key={opcion.id}
                        type="button"
                        disabled={guardando}
                        onClick={() =>
                          cambiarCategoria(opcion.id)
                        }
                        className={`flex min-h-28 w-28 shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border-2 p-3 text-sm ${
                          activo
                            ? "border-[#1c2c50] bg-slate-100 font-bold text-[#1c2c50]"
                            : "border-slate-200 bg-[#f5f6f8] text-slate-600"
                        }`}
                      >
                        <Icono size={25} />
                        <span>{opcion.nombre}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* DETALLE */}
              <section className="space-y-4">
                <h3 className="border-l-4 border-[#1c2c50] pl-3 font-bold">
                  Detalle del gasto
                </h3>

                {categoria === "GANADO" && (
                  <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm font-bold text-slate-900">
                      Tipo de operación de ganado
                    </p>

                    <div className="grid gap-2 sm:grid-cols-3">
                      {([
                        ["GASTO", "Gasto de manejo"],
                        ["INICIAL", "Compra inicial"],
                        ["ADICIONAL", "Compra adicional"],
                      ] as const).map(([valor, texto]) => (
                        <label
                          key={valor}
                          className={
                            "flex cursor-pointer items-center gap-2 " +
                            "rounded-xl border p-3 text-sm " +
                            (modoGanado === valor
                              ? "border-[#1c2c50] bg-white font-bold"
                              : "border-slate-200 bg-slate-100")
                          }
                        >
                          <input
                            type="radio"
                            name="modo-ganado"
                            value={valor}
                            checked={modoGanado === valor}
                            disabled={guardando}
                            onChange={() => setModoGanado(valor)}
                          />
                          <span>{texto}</span>
                        </label>
                      ))}
                    </div>

                    <p className="text-xs leading-5 text-slate-600">
                      {modoGanado === "GASTO"
                        ? "Registra un gasto operativo sin aumentar las existencias."
                        : modoGanado === "INICIAL"
                        ? "Respalda el costo de las cabezas iniciales ya declaradas. No aumenta las existencias."
                        : "Registra una compra nueva y aumenta las cabezas disponibles del lote."}
                    </p>

                    {modoGanado !== "GASTO" && (
                      <p className="text-xs font-medium text-amber-800">
                        Indicá una cantidad entera de bovinos y
                        el precio por cabeza. El total debe
                        corresponder al valor de la adquisición.
                      </p>
                    )}
                  </div>
                )}

                {requiereProducto && (
                  <input
                    className={campo}
                    required
                    maxLength={180}
                    value={nombreProducto}
                    disabled={guardando}
                    onChange={(evento) =>
                      setNombreProducto(
                        evento.target.value
                      )
                    }
                    placeholder={
                      esAlimento || esMedicamento
                        ? "Nombre del producto"
                        : "Nombre o concepto del gasto"
                    }
                  />
                )}

                {esAlimento && (
                  <div className="space-y-3">
                    <p className="text-sm text-slate-500">
                      Etapa de alimentación
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {[
                        "Cría",
                        "Recría",
                        "Engorde",
                        "Finalización",
                      ].map((opcion) => (
                        <button
                          type="button"
                          key={opcion}
                          onClick={() => setEtapa(opcion)}
                          className={`rounded-full border px-4 py-2 text-sm ${
                            etapa === opcion
                              ? "border-orange-500 bg-orange-50 font-bold text-orange-700"
                              : "border-slate-200 bg-slate-100"
                          }`}
                        >
                          {opcion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {esMedicamento && (
                  <div className="space-y-3">
                    <p className="text-sm text-slate-500">
                      Vía de administración
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {[
                        "Oral",
                        "En agua",
                        "Inyectable",
                        "Tópico",
                        "Otra",
                      ].map((opcion) => (
                        <button
                          key={opcion}
                          type="button"
                          onClick={() => setVia(opcion)}
                          className={`rounded-full border px-4 py-2 text-sm ${
                            via === opcion
                              ? "border-orange-500 bg-orange-50 font-bold text-orange-700"
                              : "border-slate-200 bg-slate-100"
                          }`}
                        >
                          {opcion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <label className="space-y-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Cantidad
                    </span>

                    <input
                      className={campo}
                      required
                      inputMode="decimal"
                      value={cantidad}
                      disabled={guardando}
                      onChange={(evento) =>
                        setCantidad(evento.target.value)
                      }
                      placeholder="Cantidad"
                    />
                  </label>

                  {usaPrecioUnitario ? (
                    <label className="space-y-2">
                      <span className="text-xs font-semibold text-slate-500">
                        Precio unitario (Bs)
                      </span>

                      <input
                        className={campo}
                        required
                        inputMode="decimal"
                        value={precioUnitario}
                        disabled={guardando}
                        onChange={(evento) =>
                          setPrecioUnitario(
                            evento.target.value
                          )
                        }
                        placeholder="Precio unitario"
                      />
                    </label>
                  ) : (
                    <label className="space-y-2">
                      <span className="text-xs font-semibold text-slate-500">
                        Precio total (Bs)
                      </span>

                      <input
                        className={campo}
                        required
                        inputMode="decimal"
                        value={precioTotal}
                        disabled={guardando}
                        onChange={(evento) =>
                          setPrecioTotal(
                            evento.target.value
                          )
                        }
                        placeholder="Precio total"
                      />
                    </label>
                  )}
                </div>

                {(esAlimento || esMedicamento) && (
                  <label className="block space-y-2">
                    <span className="text-xs font-semibold text-slate-500">
                      Unidad
                    </span>

                    <select
                      className={campo}
                      value={unidad}
                      disabled={guardando}
                      onChange={(evento) =>
                        setUnidad(evento.target.value)
                      }
                    >
                      <option value="kg">Kilogramos</option>
                      <option value="g">Gramos</option>
                      <option value="L">Litros</option>
                      <option value="mL">Mililitros</option>
                      <option value="saco">Sacos</option>
                      <option value="dosis">Dosis</option>
                      <option value="unidad">Unidades</option>
                    </select>
                  </label>
                )}

                {usaPrecioUnitario && (
                  <div className="rounded-2xl bg-slate-100 p-4">
                    <p className="text-xs text-slate-500">
                      Precio total calculado
                    </p>

                    <p className="mt-1 text-xl font-extrabold text-slate-900">
                      {totalCalculado !== null
                        ? dinero(totalCalculado)
                        : "Bs —"}
                    </p>
                  </div>
                )}
              </section>

              {/* NOTA */}
              <section className="space-y-3">
                <h3 className="border-l-4 border-[#1c2c50] pl-3 font-bold">
                  Nota (opcional)
                </h3>

                <textarea
                  rows={3}
                  maxLength={1500}
                  disabled={guardando}
                  className={campo}
                  placeholder="Añade una observación..."
                  value={observacion}
                  onChange={(evento) =>
                    setObservacion(
                      evento.target.value
                    )
                  }
                />
              </section>

              {/* FECHA */}
              <section className="space-y-3">
                <h3 className="flex items-center gap-2 border-l-4 border-[#1c2c50] pl-3 font-bold">
                  <CalendarDays size={19} />
                  Fecha
                </h3>

                <input
                  type="date"
                  required
                  className={campo}
                  value={fecha}
                  disabled={guardando}
                  onChange={(evento) =>
                    setFecha(evento.target.value)
                  }
                />
              </section>

              {/* ERRORES */}
              {error && (
                <p
                  role="alert"
                  className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700"
                >
                  <AlertCircle size={19} />
                  {error}
                </p>
              )}

              {/* BOTONES */}
              <div className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-5">
                <button
                  type="submit"
                  disabled={guardando}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#1c2c50] px-4 py-4 font-bold text-white disabled:opacity-50"
                >
                  {guardando ? (
                    <LoaderCircle
                      size={20}
                      className="animate-spin"
                    />
                  ) : (
                    <Wallet size={20} />
                  )}

                  Guardar
                </button>

                <button
                  type="button"
                  disabled={guardando}
                  onClick={() => void guardar(true)}
                  className="flex items-center justify-center gap-2 rounded-2xl border-2 border-[#1c2c50] px-3 py-4 font-bold text-[#1c2c50] disabled:opacity-50"
                >
                  <Plus size={20} />
                  Agregar otro
                </button>
              </div>

              <p className="text-xs leading-5 text-slate-500">
                Este formulario registra gastos económicos
                del lote. El inventario físico de alimento
                se controla mediante las entradas y
                consumos de Alimentación y Bodega.
              </p>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
