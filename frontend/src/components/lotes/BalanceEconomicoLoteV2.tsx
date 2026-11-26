
import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowDownCircle,
  ArrowUpCircle,
  Beef,
  LoaderCircle,
  Package,
  RefreshCw,
  TrendingUp,
  Wallet,
} from "lucide-react";

const API = "";

type Props = {
  loteId: number;
  fechaInicio?: string;
};

type Balance = {
  ventasPeriodo: string;
  cobrosPeriodo: string;
  gastosPeriodo: string;
  gastosDirectosPeriodo: string;
  gastosAnimalesPeriodo: string;
  flujoOperativoParcial: string;
  saldoPendienteActual: string;
  animalesVendidosPeriodo: number;
  costoCompraVendidos: string;
  animalesSinCostoCompra: number;
  margenEstimadoPeriodo: string | null;
  comprasColectivasPeriodo: string;
  costoBajasPeriodo: string;
  valorInventarioColectivoActual: string | null;
};

type DatosGraphQL = {
  balanceEconomicoLoteV2: Balance | null;
  ingresosAdicionalesLoteV2: {
    total: string;
  }[];
};

type Resumen = {
  balance: Balance;
  ventas: number;
  cobros: number;
  compras: number;
  gastos: number;
  adicionales: number;
  saldoRegistrado: number;
  costoVendido: number;
  costoBajas: number;
  inventario: number | null;
  margen: number | null;
  pendiente: number;
};

// =======================================
// CONSULTA GRAPHQL
// =======================================

const CONSULTA = `
  query BalanceGestionLoteV2(
    $loteId: ID!
    $inicio: Date!
    $fin: Date!
  ) {
    balanceEconomicoLoteV2(
      loteId: $loteId
      fechaInicio: $inicio
      fechaFin: $fin
    ) {
      ventasPeriodo
      cobrosPeriodo
      gastosPeriodo
      gastosDirectosPeriodo
      gastosAnimalesPeriodo
      flujoOperativoParcial
      saldoPendienteActual
      animalesVendidosPeriodo
      costoCompraVendidos
      animalesSinCostoCompra
      margenEstimadoPeriodo
      comprasColectivasPeriodo
      costoBajasPeriodo
      valorInventarioColectivoActual
    }

    ingresosAdicionalesLoteV2(
      loteId: $loteId
      fechaInicio: $inicio
      fechaFin: $fin
    ) {
      total
    }
  }
`;

// =======================================
// FECHA BOLIVIA
// =======================================

function hoyBolivia(): string {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/La_Paz",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const obtener = (tipo: string) =>
    partes.find(
      (parte) => parte.type === tipo
    )?.value ?? "";

  return `${obtener("year")}-${obtener("month")}-${obtener("day")}`;
}

// =======================================
// COOKIE CSRF
// =======================================

function cookie(nombre: string): string {
  const item = document.cookie
    .split(";")
    .map((p) => p.trim())
    .find((p) =>
      p.startsWith(`${nombre}=`)
    );

  return item
    ? decodeURIComponent(
        item.slice(nombre.length + 1)
      )
    : "";
}

// =======================================
// MANEJO SEGURO DE IMPORTES
// =======================================

function aCentavos(valor: string): number {
  const encontrado = valor
    .trim()
    .match(
      /^(-?)(\d+)(?:\.(\d{1,2}))?$/
    );

  if (!encontrado) {
    throw new Error(
      `Importe inválido: ${valor}`
    );
  }

  const entero = Number(encontrado[2]);

  const decimal = Number(
    (encontrado[3] ?? "").padEnd(2, "0")
  );

  const centavos =
    entero * 100 + decimal;

  if (!Number.isSafeInteger(centavos)) {
    throw new Error(
      "El importe supera el límite seguro."
    );
  }

  return encontrado[1] === "-"
    ? -centavos
    : centavos;
}

function bs(centavos: number): string {
  return `Bs ${(centavos / 100).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

// =======================================
// CONSULTAR EL BALANCE
// =======================================

async function consultar(
  loteId: number,
  inicio: string,
  fin: string,
  signal: AbortSignal
): Promise<Resumen> {
  const csrfRespuesta = await fetch(
    `${API}/api/auth/csrf/`,
    {
      credentials: "include",
      signal,
    }
  );

  if (!csrfRespuesta.ok) {
    throw new Error(
      "No se pudo preparar la sesión Django."
    );
  }

  const csrf =
    (await csrfRespuesta.json()) as {
      csrfToken?: string;
      csrf_token?: string;
    };

  const token =
    cookie("csrftoken") ||
    csrf.csrfToken ||
    csrf.csrf_token ||
    "";

  if (!token) {
    throw new Error(
      "Falta el token CSRF."
    );
  }

  const respuesta = await fetch(
    `${API}/graphql/`,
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
        variables: {
          loteId: String(loteId),
          inicio,
          fin,
        },
      }),
    }
  );

  if (
    !(respuesta.headers.get("content-type") ?? "")
      .includes("json")
  ) {
    throw new Error(
      `Django no devolvió JSON. HTTP ${respuesta.status}`
    );
  }

  const json =
    (await respuesta.json()) as {
      data?: DatosGraphQL | null;
      errors?: {
        message: string;
      }[];
    };

  if (json.errors?.length) {
    throw new Error(
      json.errors
        .map((e) => e.message)
        .join("; ")
    );
  }

  const balance =
    json.data?.balanceEconomicoLoteV2;

  const adicionales =
    json.data?.ingresosAdicionalesLoteV2;

  if (
    !respuesta.ok ||
    !balance ||
    !Array.isArray(adicionales)
  ) {
    throw new Error(
      "No se recibió el balance completo."
    );
  }

  // =====================================
  // VENTAS Y COBROS
  // =====================================

  const ventas = aCentavos(
    balance.ventasPeriodo
  );

  const cobros = aCentavos(
    balance.cobrosPeriodo
  );

  const pendiente = aCentavos(
    balance.saldoPendienteActual
  );

  // =====================================
  // COMPRAS Y GASTOS
  // =====================================

  const compras = aCentavos(
    balance.comprasColectivasPeriodo
  );

  const gastos = aCentavos(
    balance.gastosPeriodo
  );

  const costoVendido = aCentavos(
    balance.costoCompraVendidos
  );

  const costoBajas = aCentavos(
    balance.costoBajasPeriodo
  );

  // =====================================
  // INGRESOS ADICIONALES
  // =====================================

  const adicionalesTotal =
    adicionales.reduce(
      (suma, ingreso) =>
        suma + aCentavos(ingreso.total),
      0
    );

  // =====================================
  // SALDO DE MOVIMIENTOS REGISTRADOS
  //
  // NO ES GANANCIA.
  //
  // Las compras colectivas ya fueron
  // excluidas de gastosPeriodo.
  // =====================================

  const saldoRegistrado =
    cobros +
    adicionalesTotal -
    compras -
    gastos;

  // =====================================
  // VALOR INVENTARIO
  // =====================================

  const inventario =
    balance.valorInventarioColectivoActual === null
      ? null
      : aCentavos(
          balance.valorInventarioColectivoActual
        );

  // =====================================
  // MARGEN DEL BACKEND
  // =====================================

  const margen =
    balance.margenEstimadoPeriodo === null
      ? null
      : aCentavos(
          balance.margenEstimadoPeriodo
        );

  if (
    ![
      ventas,
      cobros,
      compras,
      gastos,
      adicionalesTotal,
      saldoRegistrado,
      pendiente,
      costoVendido,
      costoBajas,
    ].every(Number.isSafeInteger)
  ) {
    throw new Error(
      "El resumen supera el rango numérico seguro."
    );
  }

  return {
    balance,
    ventas,
    cobros,
    compras,
    gastos,
    adicionales: adicionalesTotal,
    saldoRegistrado,
    pendiente,
    costoVendido,
    costoBajas,
    margen,
    inventario,
  };
}

// =======================================
// TARJETA DE INDICADORES
// =======================================

function Indicador({
  titulo,
  valor,
  descripcion,
}: {
  titulo: string;
  valor: string;
  descripcion?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <p className="text-xs font-semibold text-slate-500">
        {titulo}
      </p>

      <p className="mt-2 text-xl font-black text-slate-900">
        {valor}
      </p>

      {descripcion && (
        <p className="mt-1 text-xs leading-5 text-slate-500">
          {descripcion}
        </p>
      )}
    </div>
  );
}

// =======================================
// COMPONENTE PRINCIPAL
// =======================================

export default function BalanceEconomicoLoteV2({
  loteId,
  fechaInicio,
}: Props) {
  const [datos, setDatos] =
    useState<Resumen | null>(null);

  const [cargando, setCargando] =
    useState(true);

  const [error, setError] =
    useState("");

  const [recarga, setRecarga] =
    useState(0);

  const inicio =
    fechaInicio || "2000-01-01";

  const fin = hoyBolivia();

  // =====================================
  // ESCUCHAR CAMBIOS DEL LOTE
  // =====================================

  useEffect(() => {
    const actualizar = (evento: Event) => {
      const actualizado = (
        evento as CustomEvent<{
          loteId?: string | number;
        }>
      ).detail?.loteId;

      if (
        !actualizado ||
        String(actualizado) === String(loteId)
      ) {
        setRecarga(
          (valor) => valor + 1
        );
      }
    };

    window.addEventListener(
      "bovimec:lote-actualizado",
      actualizar
    );

    return () =>
      window.removeEventListener(
        "bovimec:lote-actualizado",
        actualizar
      );
  }, [loteId]);

  // =====================================
  // CARGAR INFORMACIÓN
  // =====================================

  useEffect(() => {
    const controlador =
      new AbortController();

    setCargando(true);
    setError("");

    void consultar(
      loteId,
      inicio,
      fin,
      controlador.signal
    )
      .then((resultado) => {
        if (!controlador.signal.aborted) {
          setDatos(resultado);
        }
      })
      .catch((fallo: unknown) => {
        if (!controlador.signal.aborted) {
          setDatos(null);

          setError(
            fallo instanceof Error
              ? fallo.message
              : "No se pudo cargar el balance."
          );
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      });

    return () =>
      controlador.abort();
  }, [loteId, inicio, fin, recarga]);

  return (
    <section className="space-y-4">

      {/* RESUMEN PRINCIPAL */}

      <div className="rounded-[30px] bg-gradient-to-br from-[#1d2d50] to-[#324c78] p-6 text-white shadow-lg">

        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm text-slate-200">
              Resumen económico del lote
            </p>

            <p className="mt-1 text-xs text-slate-300">
              Período: {inicio} al {fin}
            </p>
          </div>

          <button
            type="button"
            title="Actualizar balance"
            aria-label="Actualizar balance"
            disabled={cargando}
            onClick={() =>
              setRecarga(
                (valor) => valor + 1
              )
            }
            className="rounded-xl bg-white/10 p-2 disabled:opacity-50"
          >
            <RefreshCw
              size={20}
              className={
                cargando ? "animate-spin" : ""
              }
            />
          </button>
        </div>

        <p className="mt-5 text-sm text-slate-200">
          Saldo de entradas y salidas registradas
        </p>

        <h2 className="mt-1 text-4xl font-black text-[#ffff65]">
          {datos
            ? bs(datos.saldoRegistrado)
            : "Bs —"}
        </h2>

        <p className="mt-2 text-xs leading-5 text-slate-300">
          Cobros + ingresos adicionales − compras
          colectivas − gastos operativos.
          No es la ganancia neta ni verifica
          por sí solo que las compras hayan
          sido pagadas.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">

          <div className="rounded-2xl bg-white/10 p-3">
            <p className="flex items-center gap-2 text-sm text-emerald-200">
              <ArrowUpCircle size={18} />
              Entradas registradas
            </p>

            <p className="mt-1 font-bold">
              {datos
                ? bs(
                    datos.cobros +
                    datos.adicionales
                  )
                : "Bs —"}
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 p-3">
            <p className="flex items-center gap-2 text-sm text-orange-200">
              <ArrowDownCircle size={18} />
              Salidas registradas
            </p>

            <p className="mt-1 font-bold">
              {datos
                ? bs(
                    datos.compras +
                    datos.gastos
                  )
                : "Bs —"}
            </p>
          </div>
        </div>

        {cargando && (
          <p className="mt-3 flex items-center gap-2 text-sm text-slate-200">
            <LoaderCircle
              size={16}
              className="animate-spin"
            />
            Cargando...
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700"
          >
            <AlertCircle
              size={17}
              className="mr-2 inline"
            />
            {error}
          </p>
        )}
      </div>

      {datos && (
        <>

          {/* INDICADORES ECONÓMICOS */}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

            <Indicador
              titulo="Ventas confirmadas"
              valor={bs(datos.ventas)}
              descripcion={`${datos.balance.animalesVendidosPeriodo} cabezas vendidas en el período`}
            />

            <Indicador
              titulo="Cobros realizados"
              valor={bs(datos.cobros)}
              descripcion="Por fecha efectiva de cobro"
            />

            <Indicador
              titulo="Pendiente de cobro"
              valor={bs(datos.pendiente)}
              descripcion="Saldo histórico actual del lote"
            />

            <Indicador
              titulo="Compras colectivas"
              valor={bs(datos.compras)}
              descripcion="Adquisición de ganado, no gasto operativo"
            />

            <Indicador
              titulo="Gastos operativos"
              valor={bs(datos.gastos)}
              descripcion="Excluye compras colectivas reclasificadas"
            />

            <Indicador
              titulo="Ingresos adicionales"
              valor={bs(datos.adicionales)}
              descripcion="Separados de las ventas de ganado"
            />
          </div>

          {/* MARGEN ESTIMADO */}

          <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-5">

            <div className="flex items-center gap-2 text-emerald-800">
              <TrendingUp size={20} />

              <h3 className="font-extrabold">
                Margen económico estimado
              </h3>
            </div>

            <p className="mt-2 text-3xl font-black text-emerald-900">
              {datos.margen === null
                ? "Sin calcular"
                : bs(datos.margen)}
            </p>

            <p className="mt-2 text-xs leading-5 text-emerald-800">
              Ventas − costo de ganado vendido
              − costo de bajas − gastos operativos.
              No incluye ingresos adicionales,
              impuestos u otros ajustes
              no incorporados al modelo.
            </p>

            {datos.balance.animalesSinCostoCompra > 0 && (
              <p className="mt-2 text-sm font-semibold text-amber-800">
                Faltan costos para{" "}
                {
                  datos.balance
                    .animalesSinCostoCompra
                }{" "}
                animales vendidos.
              </p>
            )}
          </div>

          {/* COSTOS E INVENTARIO */}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

            <Indicador
              titulo="Costo de ganado vendido"
              valor={bs(datos.costoVendido)}
            />

            <Indicador
              titulo="Costo de bajas"
              valor={bs(datos.costoBajas)}
            />

            <Indicador
              titulo="Inventario colectivo actual"
              valor={
                datos.inventario === null
                  ? "Sin valoración"
                  : bs(datos.inventario)
              }
              descripcion="Valor actual, no exclusivamente del período filtrado"
            />
          </div>

          {/* EXPLICACIÓN */}

          <div className="rounded-2xl border bg-white p-4 text-xs leading-6 text-slate-500">

            <p className="flex items-center gap-2 font-semibold text-slate-700">
              <Beef size={17} />
              Ganado y capital del lote
            </p>

            <p className="mt-1">
              La compra de animales es adquisición
              de inventario. Al venderlos, su costo
              pasa al resultado; los animales
              restantes conservan su valor.
              Por eso el margen es diferente
              del saldo de movimientos.
            </p>

            <p className="mt-2 flex items-center gap-2">
              <Package size={16} />
              Los valores provienen del balance
              económico del backend, no de
              las descripciones de los gastos.
            </p>

            <p className="mt-2 flex items-center gap-2">
              <Wallet size={16} />
              El registro original de la compra
              histórica se conserva para auditoría.
            </p>
          </div>
        </>
      )}
    </section>
  );
}
