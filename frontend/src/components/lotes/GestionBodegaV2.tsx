
import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { useParams } from "react-router-dom";

import {
  Archive,
  AlertCircle,
  ArrowDownToLine,
  Package,
  RefreshCw,
  Search,
  Wheat,
} from "lucide-react";

// ============================================
// BOVIMEC-V2
// GESTIÓN → BODEGA
// ============================================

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

type Consumo = {
  id: string;
  alimentoNombre: string;
  cantidadKg: string;
  fecha: string;
  observacion: string | null;
};

type DatosBodega = {
  inventarioAlimentosV2: Alimento[];
  entradasAlimentoV2: Entrada[];
  consumosLoteV2: Consumo[];
};

type RespuestaGraphQL = {
  data?: DatosBodega | null;
  errors?: Array<{
    message: string;
  }>;
};

const CONSULTA = `
  query BodegaLoteV2($loteId: ID!) {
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

// ============================================
// FUNCIONES AUXILIARES
// ============================================

function obtenerCookie(nombre: string): string {
  const elemento = document.cookie
    .split(";")
    .map((parte) => parte.trim())
    .find((parte) =>
      parte.startsWith(`${nombre}=`)
    );

  return elemento
    ? decodeURIComponent(
        elemento.substring(nombre.length + 1)
      )

    : "";
}

function numeroValido(valor: string): number {
  const numero = Number(valor);

  if (!Number.isFinite(numero) || numero < 0) {
    throw new Error(
      "El inventario contiene una cantidad inválida."
    );
  }

  return numero;
}

function formatoKg(numero: number): string {
  return `${numero.toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} kg`;
}

function claveAlimento(nombre: string): string {
  return nombre
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

// ============================================
// CONSULTAR POSTGRESQL POR GRAPHQL
// ============================================

async function consultarBodega(
  loteId: string,
  signal: AbortSignal
): Promise<DatosBodega> {
const respuestaCsrf = await fetch(
  "/api/auth/csrf/",
    {
      credentials: "include",
      signal,
    }
  );

  if (!respuestaCsrf.ok) {
    throw new Error(
      "No se pudo preparar la sesión administrativa."
    );
  }

  const datosCsrf =
    (await respuestaCsrf.json()) as {
      csrfToken?: string;
      csrf_token?: string;
    };

  const token =
    obtenerCookie("csrftoken") ||
    datosCsrf.csrfToken ||
    datosCsrf.csrf_token ||
    "";

const respuesta = await fetch(
  "/graphql/",
  {
    method: "POST",
    credentials: "include",
    signal,
    headers: {
      "Content-Type": "application/json",
      ...(token
        ? { "X-CSRFToken": token }
        : {}),
    },
    body: JSON.stringify({
      query: CONSULTA,
      variables: {
        loteId,
      },
    }),
  });

  if (!respuesta.ok) {
    throw new Error(
      `No se pudo consultar Bodega. HTTP ${respuesta.status}.`
    );
  }

  const resultado =
    (await respuesta.json()) as RespuestaGraphQL;

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors
        .map((error) => error.message)
        .join("; ")
    );
  }

  const datos = resultado.data;

  if (
    !datos ||
    !Array.isArray(datos.inventarioAlimentosV2) ||
    !Array.isArray(datos.entradasAlimentoV2) ||
    !Array.isArray(datos.consumosLoteV2)
  ) {
    throw new Error(
      "El servidor no devolvió los datos completos de Bodega."
    );
  }

  return datos;
}

// ============================================
// COMPONENTE PRINCIPAL
// ============================================

export default function GestionBodegaV2() {
  const { loteId } = useParams();

  const [datos, setDatos] =
    useState<DatosBodega | null>(null);

  const [cargando, setCargando] =
    useState(true);

  const [error, setError] = useState("");

  const [busqueda, setBusqueda] =
    useState("");

  const [recarga, setRecarga] =
    useState(0);

  // ==========================================
  // CONSULTAR INFORMACIÓN
  // ==========================================

  useEffect(() => {
    const controlador = new AbortController();

    async function cargar() {
      setCargando(true);
      setError("");
      setDatos(null);

      try {
        if (
          !loteId ||
          !/^[1-9]\d*$/.test(loteId)
        ) {
          throw new Error(
            "No se identificó correctamente el lote."
          );
        }

        const resultado = await consultarBodega(
          loteId,
          controlador.signal
        );

        if (!controlador.signal.aborted) {
          setDatos(resultado);
        }
      } catch (fallo) {
        if (!controlador.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudo consultar la bodega."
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
  }, [loteId, recarga]);

  // ==========================================
  // INVENTARIO Y CONSUMOS
  // ==========================================

  const resumen = useMemo(() => {
    if (!datos) {
      return {
        alimentos: [] as Array<{
          id: string;
          nombre: string;
          stockKg: number;
          consumidoKg: number;
        }>,
        stockTotal: 0,
        consumidoTotal: 0,
        entradasTotal: 0,
      };
    }

    const consumos = new Map<string, number>();

    for (const consumo of datos.consumosLoteV2) {
      const clave = claveAlimento(
        consumo.alimentoNombre
      );

      const anterior = consumos.get(clave) ?? 0;

      consumos.set(
        clave,
        anterior + numeroValido(consumo.cantidadKg)
      );
    }

    const alimentos = datos.inventarioAlimentosV2.map(
      (alimento) => ({
        id: alimento.id,
        nombre: alimento.nombre,
        stockKg: numeroValido(alimento.stockKg),
        consumidoKg:
          consumos.get(claveAlimento(alimento.nombre)) ??
          0,
      })
    );

    const stockTotal = alimentos.reduce(
      (total, alimento) =>
        total + alimento.stockKg,
      0
    );

    const consumidoTotal =
      datos.consumosLoteV2.reduce(
        (total, consumo) =>
          total + numeroValido(consumo.cantidadKg),
        0
      );

    const entradasTotal =
      datos.entradasAlimentoV2.reduce(
        (total, entrada) =>
          total + numeroValido(entrada.cantidadKg),
        0
      );

    return {
      alimentos,
      stockTotal,
      consumidoTotal,
      entradasTotal,
    };
  }, [datos]);

  const alimentosFiltrados = resumen.alimentos.filter(
    (alimento) =>
      alimento.nombre
        .toLowerCase()
        .includes(busqueda.trim().toLowerCase())
  );

  const sinRegistros =
    !cargando &&
    !error &&
    datos !== null &&
    datos.inventarioAlimentosV2.length === 0;

  // ==========================================
  // INTERFAZ
  // ==========================================

  return (
    <div className="space-y-6 pb-12">

      {/* CABECERA COMO LA REFERENCIA */}
      <header>
        <h2 className="flex items-center gap-3 text-2xl font-bold text-slate-900">
          <span className="h-8 w-1 rounded-full bg-[#1c2c50]" />

          <Archive
            size={27}
            className="text-[#1c2c50]"
          />

          Bodega / Stock de insumos
        </h2>

        <p className="mt-3 text-sm text-slate-500">
          Existencias registradas y consumos de
          alimentación de esta producción
        </p>
      </header>

      {/* ERROR REAL */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle
            size={20}
            className="shrink-0"
          />
          <span>{error}</span>
        </div>
      )}

      {/* CARGANDO */}
      {cargando && (
        <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-slate-400">
          <RefreshCw
            size={35}
            className="animate-spin"
          />

          <p>Consultando existencias...</p>
        </div>
      )}

      {/* ESTADO VACÍO IGUAL A LA REFERENCIA */}
      {sinRegistros && (
        <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 px-8 text-center">
          <Archive
            size={72}
            strokeWidth={1.6}
            className="text-slate-400"
          />

          <p className="text-lg text-slate-400">
            No hay insumos registrados
          </p>

          <p className="max-w-sm text-sm leading-6 text-slate-400">
            Registra entradas de alimentos en el
            inventario de la finca para consultar
            sus existencias aquí.
          </p>
        </div>
      )}

      {/* CONTENIDO DE BODEGA */}
      {!cargando &&
        !error &&
        datos &&
        !sinRegistros && (
          <>
            {/* RESUMEN */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-teal-100 bg-teal-50 p-4">
                <Package
                  size={24}
                  className="text-teal-600"
                />

                <p className="mt-3 text-xl font-extrabold text-teal-700">
                  {formatoKg(resumen.stockTotal)}
                </p>

                <p className="mt-1 text-xs text-slate-600">
                  Stock general de la finca
                </p>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                <Wheat
                  size={24}
                  className="text-blue-600"
                />

                <p className="mt-3 text-xl font-extrabold text-blue-700">
                  {formatoKg(resumen.consumidoTotal)}
                </p>

                <p className="mt-1 text-xs text-slate-600">
                  Consumido por este lote
                </p>
              </div>
            </div>

            {/* BUSCADOR Y ACTUALIZAR */}
            <div className="flex items-center gap-3">
              <label className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3">
                <Search
                  size={19}
                  className="shrink-0 text-slate-400"
                />

                <input
                  value={busqueda}
                  onChange={(evento) =>
                    setBusqueda(evento.target.value)
                  }
                  placeholder="Buscar insumo"
                  aria-label="Buscar insumo"
                  className="min-w-0 flex-1 bg-transparent text-sm outline-none"
                />
              </label>

              <button
                type="button"
                onClick={() =>
                  setRecarga((actual) => actual + 1)
                }
                className="rounded-xl border border-slate-200 bg-white p-3 text-slate-700"
                title="Actualizar existencias"
              >
                <RefreshCw size={20} />
              </button>
            </div>

            {/* LISTADO DE INSUMOS */}
            <div className="space-y-3">
              {alimentosFiltrados.map((alimento) => (
                <article
                  key={alimento.id}
                  className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-emerald-50 p-3">
                        <Wheat
                          size={23}
                          className="text-emerald-600"
                        />
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">
                          {alimento.nombre}
                        </h3>

                        <p className="text-xs text-slate-500">
                          Alimento registrado
                        </p>
                      </div>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        alimento.stockKg > 0
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {alimento.stockKg > 0
                        ? "Con stock"
                        : "Sin stock"}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Existencia general
                      </p>

                      <p className="mt-1 text-lg font-extrabold text-slate-900">
                        {formatoKg(alimento.stockKg)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">
                        Consumo de este lote
                      </p>

                      <p className="mt-1 text-lg font-extrabold text-teal-700">
                        {formatoKg(alimento.consumidoKg)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}

              {alimentosFiltrados.length === 0 && (
                <p className="rounded-2xl bg-white p-6 text-center text-sm text-slate-500">
                  No se encontraron insumos con ese nombre.
                </p>
              )}
            </div>

            {/* ENTRADAS DE INVENTARIO */}
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <ArrowDownToLine
                  size={20}
                  className="text-emerald-600"
                />

                Entradas de alimentos
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Total de entradas registradas en la finca:
              </p>

              <p className="mt-2 text-xl font-extrabold text-slate-900">
                {formatoKg(resumen.entradasTotal)}
              </p>

              <p className="mt-2 text-xs text-slate-500">
                Las entradas y el stock son globales.
                El consumo indicado arriba corresponde
                únicamente al lote seleccionado.
              </p>
            </div>
          </>
        )}
    </div>
  );
}
