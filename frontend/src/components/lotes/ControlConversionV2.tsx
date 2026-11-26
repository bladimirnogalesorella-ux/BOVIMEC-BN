// BOVIMEC_CONTROL_AJUSTE_SEGURO_20261117








import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";

import {
  Activity,
  AlertCircle,
  CalendarDays,
  Calculator,
  ClipboardList,
  LoaderCircle,
  Plus,
  RefreshCw,
  TrendingDown,
  Wheat,
  X,
} from "lucide-react";
import InformeControlConversionV2 from "./InformeControlConversionV2";
import {
  ejecutarGraphQLConversion as ejecutarGraphQL,
  fechaBolivia,
} from "../../services/conversionLoteService";

type Props = {
  loteId: number;
};

type Conversion = {
  id: string;
  fechaInicio: string;
  fechaFin: string;
  cantidadBovinos: number;
  pesoInicialKg: string;
  pesoFinalKg: string;
  alimentoConsumidoKg: string;
  conversionAlimenticia: string;
  observacion: string;
};

type RespuestaRegistro = {
  exito: boolean;
  mensaje: string;
  registroId: string | null;
};

type Formulario = {
  fechaInicio: string;
  fechaFin: string;
  cantidadBovinos: string;
  pesoInicialKg: string;
  pesoFinalKg: string;
  alimentoConsumidoKg: string;
  observacion: string;
};

const LISTAR = `
  query ConversionesLote($loteId: ID!) {
    conversionesLoteV2(loteId: $loteId) {
      id
      fechaInicio
      fechaFin
      cantidadBovinos
      pesoInicialKg
      pesoFinalKg
      alimentoConsumidoKg
      conversionAlimenticia
      observacion
    }
  }
`;

const REGISTRAR = `
  mutation RegistrarConversion(
    $loteId: ID!
    $fechaInicio: Date!
    $fechaFin: Date!
    $cantidadBovinos: Int!
    $pesoInicialKg: String!
    $pesoFinalKg: String!
    $alimentoConsumidoKg: String!
    $observacion: String!
  ) {
    registrarConversionLoteV2(
      loteId: $loteId
      fechaInicio: $fechaInicio
      fechaFin: $fechaFin
      cantidadBovinos: $cantidadBovinos
      pesoInicialKg: $pesoInicialKg
      pesoFinalKg: $pesoFinalKg
      alimentoConsumidoKg: $alimentoConsumidoKg
      observacion: $observacion
    ) {
      exito
      mensaje
      registroId
    }
  }
`;

function diasAtras(
  fecha: string,
  cantidad: number
): string {
  const dia = new Date(
    `${fecha}T00:00:00Z`
  );

  dia.setUTCDate(
    dia.getUTCDate() - cantidad
  );

  return dia.toISOString().slice(0, 10);
}

function formularioInicial(): Formulario {
  const hoy = fechaBolivia();

  return {
    fechaInicio: diasAtras(hoy, 7),
    fechaFin: hoy,
    cantidadBovinos: "",
    pesoInicialKg: "",
    pesoFinalKg: "",
    alimentoConsumidoKg: "",
    observacion: "",
  };
}

function decimalValido(
  valor: string
): number | null {
  const texto = valor
    .trim()
    .replace(",", ".");

  if (
    !/^\d{1,8}(?:\.\d{1,2})?$/.test(
      texto
    )
  ) {
    return null;
  }

  const numero = Number(texto);

  return Number.isFinite(numero) &&
    numero > 0
    ? numero
    : null;
}

function mostrarNumero(
  valor: number | string,
  decimales = 2
): string {
  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return "—";
  }

  return numero.toLocaleString(
    "es-BO",
    {
      minimumFractionDigits: decimales,
      maximumFractionDigits: decimales,
    }
  );
}

function mostrarFecha(fecha: string): string {
  const partes = fecha.split("-");

  return partes.length === 3
    ? `${partes[2]}/${partes[1]}/${partes[0]}`
    : fecha;
}

const claseCampo =
  "w-full rounded-2xl border border-slate-200 " +
  "bg-[#f5f6f8] px-4 py-3.5 outline-none " +
  "focus:border-orange-400 focus:ring-2 " +
  "focus:ring-orange-100";

// ==============================================
// COMPONENTE PRINCIPAL
// ==============================================

export default function ControlConversionV2({
  loteId,
}: Props) {
  const [registros, setRegistros] =
    useState<Conversion[]>([]);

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

  const [modalAbierto, setModalAbierto] =
    useState(false);

  const [revision, setRevision] =
    useState(0);

  const [formulario, setFormulario] =
    useState<Formulario>(formularioInicial);

  // ==========================================
  // CONSULTAR HISTORIAL REAL
  // ==========================================

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setError("");

      try {
        const datos = await ejecutarGraphQL<{
          conversionesLoteV2: Conversion[];
        }>(
          LISTAR,
          { loteId: String(loteId) },
          controlador.signal
        );

        if (
          !Array.isArray(
            datos.conversionesLoteV2
          )
        ) {
          throw new Error(
            "El servidor no devolvió un historial válido."
          );
        }

        if (!controlador.signal.aborted) {
          setRegistros(
            datos.conversionesLoteV2
          );
        }
      } catch (fallo) {
        if (!controlador.signal.aborted) {
          setRegistros([]);

          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudieron consultar las conversiones."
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
  }, [loteId, revision]);

  // ==========================================
  // CALCULAR INDICADORES DEL HISTORIAL
  // ==========================================

  const registrosOrdenados = useMemo(
    () => [...registros].sort((a, b) =>
      b.fechaFin.localeCompare(a.fechaFin) ||
      b.fechaInicio.localeCompare(a.fechaInicio) ||
      b.id.localeCompare(a.id)
    ),
    [registros]
  );

  const resumen = useMemo(() => {
    const ultimoNumero = registrosOrdenados.length
      ? Number(registrosOrdenados[0].conversionAlimenticia)
      : NaN;
    const valores = registrosOrdenados
      .map((registro) =>
        Number(
          registro.conversionAlimenticia
        )
      )
      .filter(
        (valor) =>
          Number.isFinite(valor) &&
          valor > 0
      );

    return {
      ultimo:
        Number.isFinite(ultimoNumero) && ultimoNumero > 0
          ? ultimoNumero
          : null,

      mejor:
        valores.length > 0
          ? Math.min(...valores)
          : null,

      promedio:
        valores.length > 0
          ? valores.reduce(
              (total, valor) =>
                total + valor,
              0
            ) / valores.length
          : null,
    };
  }, [registrosOrdenados]);

  // ==========================================
  // VISTA PREVIA DEL CÁLCULO
  // ==========================================

  const conversionPrevia = useMemo(() => {
    const inicial = decimalValido(
      formulario.pesoInicialKg
    );

    const final = decimalValido(
      formulario.pesoFinalKg
    );

    const alimento = decimalValido(
      formulario.alimentoConsumidoKg
    );

    const cantidad = Number(
      formulario.cantidadBovinos
    );

    if (
      inicial === null ||
      final === null ||
      alimento === null ||
      !/^\d+$/.test(
        formulario.cantidadBovinos.trim()
      ) ||
      !Number.isSafeInteger(cantidad) ||
      cantidad <= 0 ||
      final <= inicial
    ) {
      return null;
    }

    return (
      alimento /
      ((final - inicial) * cantidad)
    );
  }, [formulario]);

  function cambiar(
    valores: Partial<Formulario>
  ) {
    setFormulario(
      (anterior) => ({
        ...anterior,
        ...valores,
      })
    );
  }

  function abrirFormulario() {
    setFormulario(formularioInicial());
    setErrorFormulario("");
    setModalAbierto(true);
  }

  // ==========================================
  // GUARDAR REGISTRO
  // ==========================================

  async function guardar(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando) return;

    setErrorFormulario("");
    setMensaje("");

    const inicial = decimalValido(
      formulario.pesoInicialKg
    );

    const final = decimalValido(
      formulario.pesoFinalKg
    );

    const alimento = decimalValido(
      formulario.alimentoConsumidoKg
    );

    const cantidad = Number(
      formulario.cantidadBovinos
    );

    if (
      !formulario.fechaInicio ||
      !formulario.fechaFin ||
      formulario.fechaInicio >= formulario.fechaFin ||
      formulario.fechaFin > fechaBolivia()
    ) {
      setErrorFormulario(
        "El período debe tener fechas válidas, " +
        "sin fechas futuras."
      );
      return;
    }

    if (
      !/^\d+$/.test(
        formulario.cantidadBovinos.trim()
      ) ||
      !Number.isSafeInteger(cantidad) ||
      cantidad <= 0
    ) {
      setErrorFormulario(
        "Introduce una cantidad válida de bovinos."
      );
      return;
    }

    if (
      inicial === null ||
      final === null ||
      alimento === null
    ) {
      setErrorFormulario(
        "Todos los valores deben ser positivos, " +
        "con máximo dos decimales."
      );
      return;
    }

    if (final <= inicial) {
      setErrorFormulario(
        "El peso final debe superar al inicial."
      );
      return;
    }

    setGuardando(true);

    try {
      const datos = await ejecutarGraphQL<{
        registrarConversionLoteV2:
          RespuestaRegistro;
      }>(
        REGISTRAR,
        {
          loteId: String(loteId),
          fechaInicio: formulario.fechaInicio,
          fechaFin: formulario.fechaFin,
          cantidadBovinos: cantidad,
          pesoInicialKg: inicial.toFixed(2),
          pesoFinalKg: final.toFixed(2),
          alimentoConsumidoKg:
            alimento.toFixed(2),
          observacion:
            formulario.observacion.trim(),
        }
      );

      const resultado =
        datos.registrarConversionLoteV2;

      if (!resultado?.exito) {
        throw new Error(
          resultado?.mensaje ||
          "No se pudo registrar la conversión."
        );
      }

      setModalAbierto(false);
      setMensaje(resultado.mensaje);

      setRevision(
        (actual) => actual + 1
      );
    } catch (fallo) {
      setErrorFormulario(
        fallo instanceof Error
          ? fallo.message
          : "No se pudo guardar el registro."
      );
    } finally {
      setGuardando(false);
    }
  }

  // ==========================================
  // INTERFAZ
  // ==========================================

  return (
    <section className="space-y-6 bg-[#f3f4f7] px-4 py-6 pb-12">

      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
            <Activity
              size={25}
              className="text-orange-500"
            />
            Conversión Alimenticia
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Control por períodos de producción
          </p>
        </div>

        <button
          type="button"
          disabled={cargando}
          onClick={() =>
            setRevision(
              (actual) => actual + 1
            )
          }
          title="Actualizar"
          aria-label="Actualizar conversiones"
          className="rounded-xl border bg-white p-3 disabled:opacity-50"
        >
          <RefreshCw
            size={20}
            className={
              cargando
                ? "animate-spin"
                : ""
            }
          />
        </button>
      </div>

      {/* TRES TARJETAS DE CONVERSIÓN */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">

        <div className="rounded-2xl bg-white p-3 text-center shadow-sm sm:p-5">
          <Calculator
            size={24}
            className="mx-auto text-sky-600"
          />

          <p className="mt-3 text-2xl font-extrabold">
            {resumen.ultimo !== null
              ? mostrarNumero(resumen.ultimo)
              : "—"}
          </p>

          <p className="text-xs text-slate-500">
            Última CA
          </p>
        </div>

        <div className="rounded-2xl bg-white p-3 text-center shadow-sm sm:p-5">
          <TrendingDown
            size={24}
            className="mx-auto text-emerald-600"
          />

          <p className="mt-3 text-2xl font-extrabold">
            {resumen.mejor !== null
              ? mostrarNumero(resumen.mejor)
              : "—"}
          </p>

          <p className="text-xs text-slate-500">
            Mejor CA
          </p>
        </div>

        <div className="rounded-2xl bg-white p-3 text-center shadow-sm sm:p-5">
          <Wheat
            size={24}
            className="mx-auto text-orange-500"
          />

          <p className="mt-3 text-2xl font-extrabold">
            {resumen.promedio !== null
              ? mostrarNumero(resumen.promedio)
              : "—"}
          </p>

          <p className="text-xs text-slate-500">
            CA promedio
          </p>
        </div>
      </div>

      <InformeControlConversionV2
        loteId={loteId}
        hoy={fechaBolivia()}
        revision={revision}
      />

      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold text-slate-900">
          Historial de Conversión
        </h3>

        <button
          type="button"
          onClick={abrirFormulario}
          className="flex items-center gap-2 rounded-2xl bg-orange-400 px-5 py-3 font-bold text-white"
        >
          <Plus size={20} />
          Registrar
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

      {cargando ? (
        <div className="flex items-center justify-center gap-3 py-12 text-slate-500">
          <LoaderCircle
            size={23}
            className="animate-spin"
          />
          Consultando conversiones...
        </div>
      ) : !error && registros.length === 0 ? (
        <div className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-2xl bg-white text-center text-slate-400">
          <ClipboardList
            size={48}
            strokeWidth={1.5}
          />

          <p>
            Sin registros de conversión
          </p>
        </div>
      ) : !error ? (
        <div className="space-y-3">
          {registrosOrdenados.map((registro) => (
            <article
              key={registro.id}
              className="rounded-2xl bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="flex items-center gap-2 font-bold text-slate-900">
                    <CalendarDays size={18} />

                    {mostrarFecha(
                      registro.fechaInicio
                    )}
                    {" - "}
                    {mostrarFecha(
                      registro.fechaFin
                    )}
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    {registro.cantidadBovinos}{" "}
                    bovinos
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-slate-500">
                    Conversión
                  </p>

                  <p className="text-2xl font-extrabold text-orange-500">
                    {mostrarNumero(
                      registro.conversionAlimenticia
                    )}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-center text-xs">
                <div>
                  <p className="text-slate-500">
                    Peso inicial
                  </p>
                  <strong>
                    {mostrarNumero(
                      registro.pesoInicialKg
                    )}{" "}
                    kg
                  </strong>
                </div>

                <div>
                  <p className="text-slate-500">
                    Peso final
                  </p>
                  <strong>
                    {mostrarNumero(
                      registro.pesoFinalKg
                    )}{" "}
                    kg
                  </strong>
                </div>

                <div>
                  <p className="text-slate-500">
                    Alimento
                  </p>
                  <strong>
                    {mostrarNumero(
                      registro.alimentoConsumidoKg
                    )}{" "}
                    kg
                  </strong>
                </div>
              </div>

              {registro.observacion && (
                <p className="mt-3 text-sm text-slate-500">
                  {registro.observacion}
                </p>
              )}
            </article>
          ))}
        </div>
      ) : null}

      {/* FORMULARIO DE REGISTRO */}
      {modalAbierto && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-5">

          <button
            type="button"
            aria-label="Cerrar formulario"
            disabled={guardando}
            onClick={() =>
              setModalAbierto(false)
            }
            className="absolute inset-0"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-conversion"
            className="relative z-10 flex max-h-[95vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[34px] bg-white sm:rounded-3xl"
          >

            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2
                  id="titulo-conversion"
                  className="text-2xl font-extrabold text-slate-900"
                >
                  Registrar Conversión
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Control semanal o por período
                </p>
              </div>

              <button
                type="button"
                disabled={guardando}
                onClick={() =>
                  setModalAbierto(false)
                }
                aria-label="Cerrar"
              >
                <X size={24} />
              </button>
            </div>

            <form
              onSubmit={(evento) =>
                void guardar(evento)
              }
              className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5"
            >
              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-2">
                  <span className="text-sm font-semibold">
                    Inicio del período
                  </span>

                  <input
                    type="date"
                    required
                    max={fechaBolivia()}
                    className={claseCampo}
                    value={formulario.fechaInicio}
                    disabled={guardando}
                    onChange={(evento) =>
                      cambiar({
                        fechaInicio:
                          evento.target.value,
                      })
                    }
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-sm font-semibold">
                    Fin del período
                  </span>

                  <input
                    type="date"
                    required
                    max={fechaBolivia()}
                    className={claseCampo}
                    value={formulario.fechaFin}
                    disabled={guardando}
                    onChange={(evento) =>
                      cambiar({
                        fechaFin:
                          evento.target.value,
                      })
                    }
                  />
                </label>
              </div>

              <label className="block space-y-2">
                <span className="text-sm font-semibold">
                  Número de bovinos
                </span>

                <input
                  type="number"
                  required
                  min="1"
                  step="1"
                  placeholder="Ej.: 100"
                  className={claseCampo}
                  value={formulario.cantidadBovinos}
                  disabled={guardando}
                  onChange={(evento) =>
                    cambiar({
                      cantidadBovinos:
                        evento.target.value,
                    })
                  }
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-2">
                  <span className="text-sm font-semibold">
                    Peso promedio inicial (kg/bovino)
                  </span>

                  <input
                    type="text"
                    required
                    inputMode="decimal"
                    placeholder="Ej.: 300"
                    className={claseCampo}
                    value={formulario.pesoInicialKg}
                    disabled={guardando}
                    onChange={(evento) =>
                      cambiar({
                        pesoInicialKg:
                          evento.target.value,
                      })
                    }
                  />
                </label>

                <label className="block space-y-2">
                  <span className="text-sm font-semibold">
                    Peso promedio final (kg/bovino)
                  </span>

                  <input
                    type="text"
                    required
                    inputMode="decimal"
                    placeholder="Ej.: 320"
                    className={claseCampo}
                    value={formulario.pesoFinalKg}
                    disabled={guardando}
                    onChange={(evento) =>
                      cambiar({
                        pesoFinalKg:
                          evento.target.value,
                      })
                    }
                  />
                </label>
              </div>

              <label className="block space-y-2">
                <span className="text-sm font-semibold">
                  Alimento total consumido (kg)
                </span>

                <input
                  type="text"
                  required
                  inputMode="decimal"
                  placeholder="Ej.: 12000"
                  className={claseCampo}
                  value={formulario.alimentoConsumidoKg}
                  disabled={guardando}
                  onChange={(evento) =>
                    cambiar({
                      alimentoConsumidoKg:
                        evento.target.value,
                    })
                  }
                />
              </label>

              <div className="rounded-2xl bg-orange-50 p-5 text-center">
                <p className="text-sm font-semibold text-orange-800">
                  Conversión alimenticia calculada
                </p>

                <p className="mt-2 text-4xl font-extrabold text-orange-600">
                  {conversionPrevia !== null
                    ? mostrarNumero(conversionPrevia)
                    : "—"}
                </p>

                <p className="mt-2 text-xs text-orange-700">
                  Alimento consumido ÷ ganancia
                  total de peso
                </p>
              </div>

              <label className="block space-y-2">
                <span className="text-sm font-semibold">
                  Observaciones (opcional)
                </span>

                <textarea
                  rows={2}
                  maxLength={1000}
                  className={claseCampo}
                  placeholder="Observaciones del período"
                  value={formulario.observacion}
                  disabled={guardando}
                  onChange={(evento) =>
                    cambiar({
                      observacion:
                        evento.target.value,
                    })
                  }
                />
              </label>

              <p className="text-xs leading-5 text-slate-500">
                Utiliza el peso promedio de los
                mismos bovinos, o una muestra
                representativa comparable, al inicio
                y al final. La cantidad introducida
                debe corresponder a los bovinos cuyo
                consumo estás contabilizando.
              </p>

              {errorFormulario && (
                <p
                  role="alert"
                  className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700"
                >
                  <AlertCircle size={18} />
                  {errorFormulario}
                </p>
              )}

              <button
                type="submit"
                disabled={guardando}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-400 p-4 font-bold text-white disabled:opacity-50"
              >
                {guardando && (
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />
                )}

                {guardando
                  ? "Guardando..."
                  : "Registrar Conversión"}
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
