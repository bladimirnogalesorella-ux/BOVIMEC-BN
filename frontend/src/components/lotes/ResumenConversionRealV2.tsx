
import { useEffect, useMemo, useState } from "react";
import { Activity, RefreshCw, Wheat } from "lucide-react";

type Pesaje = {
  id: string;
  fechaPesaje: string;
  cantidadBovinos: number;
  pesoPromedioKg: string;
};

type Consumo = {
  id: string;
  fecha: string;
  cantidadKg: string;
};

type Datos = {
  pesajesGrupalesLoteV2: Pesaje[];
  consumosLoteV2: Consumo[];
};

const CONSULTA = `
  query ConversionRealLote($loteId: ID!) {
    pesajesGrupalesLoteV2(loteId: $loteId) {
      id
      fechaPesaje
      cantidadBovinos
      pesoPromedioKg
    }
    consumosLoteV2(loteId: $loteId) {
      id
      fecha
      cantidadKg
    }
  }
`;

function leerCookie(nombre: string): string {
  const entrada = document.cookie
    .split(";")
    .map((parte) => parte.trim())
    .find((parte) => parte.startsWith(`${nombre}=`));

  return entrada
    ? decodeURIComponent(
        entrada.slice(nombre.length + 1)
      )
    : "";
}

async function consultar(
  loteId: number,
  signal: AbortSignal
): Promise<Datos> {
  const csrfRespuesta = await fetch(
    "/api/auth/csrf/",
    {
      credentials: "include",
      signal,
    }
  );

  if (!csrfRespuesta.ok) {
    throw new Error("No se pudo comprobar la sesión.");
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
        query: CONSULTA,
        variables: { loteId: String(loteId) },
      }),
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      `Error HTTP ${respuesta.status}`
    );
  }

  const resultado: {
    data?: Datos;
    errors?: Array<{ message: string }>;
  } = await respuesta.json();

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors
        .map((item) => item.message)
        .join("; ")
    );
  }

  if (
    !resultado.data ||
    !Array.isArray(
      resultado.data.pesajesGrupalesLoteV2
    ) ||
    !Array.isArray(resultado.data.consumosLoteV2)
  ) {
    throw new Error(
      "GraphQL devolvió información incompleta."
    );
  }

  return resultado.data;
}

function mostrar(
  valor: number,
  decimales = 2
): string {
  return valor.toLocaleString("es-BO", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  });
}

export default function ResumenConversionRealV2({
  loteId,
}: {
  loteId: number;
}) {
  const [datos, setDatos] = useState<Datos | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    setDatos(null);
    setError("");
    setCargando(true);

    void consultar(loteId, controller.signal)
      .then((resultado) => {
        if (!controller.signal.aborted) {
          setDatos(resultado);
        }
      })
      .catch((fallo: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudo consultar Conversión."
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

  const calculo = useMemo(() => {
    if (!datos) return null;

    const validos = datos.pesajesGrupalesLoteV2
      .filter(
        (p) =>
          p.fechaPesaje &&
          Number.isSafeInteger(
            Number(p.cantidadBovinos)
          ) &&
          Number(p.cantidadBovinos) > 0 &&
          Number.isFinite(Number(p.pesoPromedioKg)) &&
          Number(p.pesoPromedioKg) > 0
      )
      .sort(
        (a, b) =>
          a.fechaPesaje.localeCompare(b.fechaPesaje) ||
          Number(a.id) - Number(b.id)
      );

    // Utilizar un pesaje por fecha.
    const porFecha = new Map<string, Pesaje>();

    validos.forEach((p) =>
      porFecha.set(p.fechaPesaje, p)
    );

    const pesajes = [...porFecha.values()];

    if (pesajes.length < 2) return null;

    const inicial = pesajes[pesajes.length - 2];
    const final = pesajes[pesajes.length - 1];

    if (
      Number(inicial.cantidadBovinos) !==
      Number(final.cantidadBovinos)
    ) {
      return null;
    }

    const cantidad = Number(final.cantidadBovinos);

    const gananciaKg =
      (Number(final.pesoPromedioKg) -
        Number(inicial.pesoPromedioKg)) *
      cantidad;

    if (
      !Number.isFinite(gananciaKg) ||
      gananciaKg <= 0
    ) {
      return null;
    }

    const consumos = datos.consumosLoteV2.filter(
      (c) =>
        c.fecha > inicial.fechaPesaje &&
        c.fecha <= final.fechaPesaje &&
        Number.isFinite(Number(c.cantidadKg)) &&
        Number(c.cantidadKg) > 0
    );

    if (consumos.length === 0) return null;

    const alimentoKg = consumos.reduce(
      (total, c) => total + Number(c.cantidadKg),
      0
    );

    if (
      !Number.isFinite(alimentoKg) ||
      alimentoKg <= 0
    ) {
      return null;
    }

    return {
      inicio: inicial.fechaPesaje,
      fin: final.fechaPesaje,
      cantidad,
      alimentoKg,
      gananciaKg,
      conversion: alimentoKg / gananciaKg,
    };
  }, [datos]);

  return (
    <section className="space-y-4 rounded-3xl bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="rounded-2xl bg-amber-50 p-3 text-amber-700">
            <Activity size={24} />
          </span>

          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Conversión alimenticia estimada
            </h3>

            <p className="text-xs text-slate-500">
              Calculada con pesajes y consumos reales
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={cargando}
          onClick={() =>
            setRevision((n) => n + 1)
          }
          className="flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={
              cargando ? "animate-spin" : ""
            }
          />
          Actualizar
        </button>
      </div>

      {cargando && (
        <p className="text-sm text-slate-500">
          Consultando registros...
        </p>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {!cargando && !error && !calculo && (
        <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
          Todavía no se puede calcular. Se necesitan
          dos pesajes grupales en fechas distintas,
          con la misma cantidad de bovinos, aumento
          de peso y consumos registrados entre ambas
          fechas.
        </p>
      )}

      {!cargando && !error && calculo && (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-violet-50 p-4">
              <p className="text-xs text-slate-600">
                Conversión estimada
              </p>

              <p className="mt-2 text-2xl font-extrabold text-violet-700">
                {mostrar(calculo.conversion)}
              </p>

              <p className="text-xs text-slate-500">
                kg alimento / kg de peso ganado
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-50 p-4">
              <p className="flex items-center gap-1 text-xs text-slate-600">
                <Wheat size={14} />
                Alimento consumido
              </p>

              <p className="mt-2 text-xl font-extrabold text-emerald-700">
                {mostrar(calculo.alimentoKg)} kg
              </p>
            </div>

            <div className="rounded-2xl bg-blue-50 p-4">
              <p className="text-xs text-slate-600">
                Ganancia estimada de peso
              </p>

              <p className="mt-2 text-xl font-extrabold text-blue-700">
                {mostrar(calculo.gananciaKg)} kg
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            Período: {calculo.inicio} a {calculo.fin}
            {" · "}
            {calculo.cantidad} bovinos en cada pesaje.
          </p>

          <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
            Estimación orientativa: los pesajes deben
            corresponder al mismo grupo de animales.
            Se consideran los consumos posteriores a
            la fecha inicial y hasta la fecha final.
            No sustituye la conciliación de
            movimientos del ganado ni el control
            de horarios de alimentación.
          </p>
        </>
      )}
    </section>
  );
}
