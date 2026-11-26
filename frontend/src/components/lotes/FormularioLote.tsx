
import { useState, type FormEvent } from "react";
import {
  CalendarDays,
  CheckCircle2,
  LoaderCircle,
  Plus,
  X,
} from "lucide-react";
import { CamposSexoInicialLote, leerSexoInicial } from "./SexoInicialLote";

type Props = {
  onCerrar: () => void;
  onGuardado: () => void;
};

type ResultadoCrearLote = {
  crearLote: {
    exito: boolean;
    mensaje: string;
    loteId: number | null;
  };
};

const API = "";

const MUTACION_CREAR_LOTE = `
  mutation NuevoLote($datos: RegistroLoteInput!) {
    crearLote(datos: $datos) {
      exito
      mensaje
      loteId
    }
  }
`;

function fechaBolivia(): string {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/La_Paz",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const valor = (tipo: string) =>
    partes.find((parte) => parte.type === tipo)?.value ?? "";

  return `${valor("year")}-${valor("month")}-${valor("day")}`;
}

function obtenerCookie(nombre: string): string {
  const parte = document.cookie
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${nombre}=`));

  return parte
    ? decodeURIComponent(parte.slice(nombre.length + 1))
    : "";
}

function generarCodigoLote(): string {
  const fecha = Date.now().toString(36).toUpperCase();

  const aleatorio = Math.random()
    .toString(36)
    .slice(2, 8)
    .toUpperCase();

  return `LOT-${fecha}-${aleatorio}`;
}

export default function FormularioLote({
  onCerrar,
  onGuardado,
}: Props) {
  const [nombre, setNombre] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [sexo, setSexo] = useState({ machos: "", hembras: "" });
  const [fechaInicio, setFechaInicio] =
    useState(fechaBolivia);

  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");

  const cantidadNumero = Number(cantidad);

  const cantidadCorrecta =
    /^\d+$/.test(cantidad.trim()) &&
    Number.isSafeInteger(cantidadNumero) &&
    cantidadNumero > 0;

  function fechaValida(valor: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
      return false;
    }

    const fecha = new Date(`${valor}T00:00:00Z`);

    return (
      Number.isFinite(fecha.getTime()) &&
      fecha.toISOString().slice(0, 10) === valor &&
      valor <= fechaBolivia()
    );
  }

  // ==========================================
  // CREAR LOTE CON CANTIDAD INICIAL REAL
  // ==========================================

  async function guardar(
    evento: FormEvent<HTMLFormElement>
  ) {
    evento.preventDefault();

    if (guardando) return;

    setError("");

    if (!nombre.trim()) {
      setError("Ingresá el nombre del lote.");
      return;
    }

    if (!cantidadCorrecta) {
      setError(
        "Ingresá una cantidad válida de bovinos, mayor que cero."
      );
      return;
    }

    const composicion = leerSexoInicial(sexo, cantidadNumero);
    if (!composicion) {
      setError("Ingresá cantidades enteras de machos y hembras que no superen el total del lote.");
      return;
    }

    if (!fechaValida(fechaInicio)) {
      setError(
        "Seleccioná una fecha de inicio válida, no futura."
      );
      return;
    }

    setGuardando(true);

    try {
      const csrfRespuesta = await fetch(
        `${API}/api/auth/csrf/`,
        { credentials: "include" }
      );

      if (!csrfRespuesta.ok) {
        throw new Error(
          "No se pudo preparar la sesión administrativa."
        );
      }

      const csrfDatos =
        (await csrfRespuesta.json()) as {
          csrfToken?: string;
          csrf_token?: string;
        };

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

      const respuesta = await fetch(
        `${API}/graphql/`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": token,
          },
          body: JSON.stringify({
            query: MUTACION_CREAR_LOTE,
            variables: {
              datos: {
                codigo: generarCodigoLote(),
                nombre: nombre.trim(),
                descripcion: "",
                estado: "ACTIVO",
                cantidadInicial: cantidadNumero,
                ...composicion,
                fechaInicio,
              },
            },
          }),
        }
      );

      if (!respuesta.ok) {
        throw new Error(
          `Django respondió con HTTP ${respuesta.status}.`
        );
      }

      const resultado =
        (await respuesta.json()) as {
          data?: ResultadoCrearLote | null;
          errors?: Array<{ message: string }>;
        };

      if (resultado.errors?.length) {
        throw new Error(
          resultado.errors
            .map((item) => item.message)
            .join("; ")
        );
      }

      const creado = resultado.data?.crearLote;

      if (!creado?.exito || !creado.loteId) {
        throw new Error(
          creado?.mensaje ||
          "No se pudo crear el lote."
        );
      }

      // Se guarda cantidadInicial en Lote.
      // No se crean fichas individuales de Ganado.
      onGuardado();

    } catch (fallo) {
      setError(
        fallo instanceof Error
          ? fallo.message
          : "No se pudo crear el lote."
      );
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-5">

      <button
        type="button"
        aria-label="Cerrar formulario"
        disabled={guardando}
        onClick={onCerrar}
        className="absolute inset-0"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-nuevo-lote"
        className="relative z-10 flex max-h-[96dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[28px] bg-[#f3f4f7] shadow-2xl sm:rounded-[28px]"
      >

        {/* ENCABEZADO AMARILLO */}

        <header className="bg-[#ffff67] px-6 pb-8 pt-6">

          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Cerrar"
              disabled={guardando}
              onClick={onCerrar}
              className="rounded-xl p-2 text-slate-900 disabled:opacity-50"
            >
              <X size={26} />
            </button>

            <h2
              id="titulo-nuevo-lote"
              className="text-2xl font-extrabold text-slate-950"
            >
              Nuevo lote
            </h2>
          </div>

          <label
            htmlFor="nombre-lote"
            className="mt-8 block text-2xl font-extrabold text-slate-950"
          >
            ¿Cómo se llama el lote?
          </label>

          <input
            id="nombre-lote"
            required
            autoFocus
            maxLength={120}
            placeholder="Ej.: Lote Noviembre 2026"
            value={nombre}
            disabled={guardando}
            onChange={(e) =>
              setNombre(e.target.value)
            }
            className="mt-4 w-full rounded-2xl border-2 border-[#1c2c50] bg-white px-5 py-4 text-base text-slate-950 outline-none focus:ring-2 focus:ring-sky-300"
          />
        </header>

        {/* FORMULARIO */}

        <form
          onSubmit={(e) => void guardar(e)}
          className="flex min-h-0 flex-1 flex-col overflow-y-auto"
        >
          <div className="-mt-4 mx-4 rounded-[28px] bg-white px-5 py-6 shadow-sm sm:mx-6">

            <p className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-400">
              Datos del lote
            </p>

            {/* CANTIDAD REAL DE INGRESO */}

            <label
              htmlFor="cantidad-bovinos"
              className="flex items-center justify-between gap-4 border-b border-slate-200 pb-5"
            >
              <span className="text-sm font-semibold text-slate-900 sm:text-base">
                Bovinos que ingresaron
              </span>

              <input
                id="cantidad-bovinos"
                required
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                placeholder="0"
                value={cantidad}
                disabled={guardando}
                onChange={(e) =>
                  setCantidad(e.target.value)
                }
                className="w-32 rounded-2xl bg-[#f5f6f8] px-4 py-3 text-right text-lg font-semibold outline-none focus:ring-2 focus:ring-yellow-300"
              />
            </label>

            <CamposSexoInicialLote
              campos={sexo}
              onChange={setSexo}
              cantidadInicial={cantidadCorrecta ? cantidadNumero : 0}
              disabled={guardando}
            />

            {/* FECHA */}

            <label
              htmlFor="fecha-inicio-lote"
              className="flex items-center justify-between gap-4 py-5"
            >
              <span className="text-sm font-semibold text-slate-900 sm:text-base">
                Fecha de inicio

                <span className="mt-1 block text-xs font-normal text-slate-400">
                  El lote comienza su día 1 en esta fecha
                </span>
              </span>

              <span className="relative shrink-0">
                <input
                  id="fecha-inicio-lote"
                  required
                  type="date"
                  max={fechaBolivia()}
                  value={fechaInicio}
                  disabled={guardando}
                  onChange={(e) =>
                    setFechaInicio(e.target.value)
                  }
                  className="w-[158px] rounded-xl bg-[#f5f6f8] px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-yellow-300 sm:w-[190px]"
                />

                <CalendarDays
                  size={16}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                />
              </span>
            </label>

            {/* VISTA PREVIA DEL INVENTARIO */}

            {cantidadCorrecta && (
              <div className="rounded-2xl bg-emerald-50 px-4 py-4 text-emerald-900">
                <p className="flex items-center gap-2 font-bold">
                  <CheckCircle2 size={20} />

                  {cantidadNumero.toLocaleString("es-BO")} bovinos iniciados
                </p>

                <p className="mt-1 text-sm">
                  {cantidadNumero.toLocaleString("es-BO")} cabezas en el inventario inicial del lote.
                </p>
              </div>
            )}

            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              Al crear el lote se registra esta cantidad
              inicial. No es necesario crear una ficha
              por cada bovino.
            </p>
          </div>

          {/* ERRORES */}

          {error && (
            <p
              role="alert"
              className="mx-4 mt-4 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700"
            >
              {error}
            </p>
          )}

          {/* BOTÓN DE CREACIÓN */}

          <div className="sticky bottom-0 mt-auto bg-white px-4 py-4 shadow-[0_-4px_12px_rgba(0,0,0,0.04)] sm:px-6">
            <button
              type="submit"
              disabled={guardando}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-4 text-base font-extrabold text-slate-950 disabled:opacity-50"
            >
              {guardando ? (
                <LoaderCircle
                  size={20}
                  className="animate-spin"
                />
              ) : (
                <Plus size={20} />
              )}

              {guardando
                ? "Guardando lote..."
                : "Crear lote"}
            </button>
          </div>

        </form>
      </section>
    </div>
  );
}
