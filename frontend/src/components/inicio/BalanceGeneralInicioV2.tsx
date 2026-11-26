import { useEffect, useState } from "react";
import { Beef, ChartNoAxesColumnIncreasing, ChartNoAxesCombined, ReceiptText } from "lucide-react";

type BalanceGeneral = {
  ventasConfirmadas: string;
  cobros: string;
  ingresosAdicionales: string;
  gastosOperativos: string;
  resultadoParcial: string;
};

type Resumen = {
  ventas: number;
  cobros: number;
  adicionales: number;
  gastos: number;
  resultadoParcial: number;
};

const CONSULTA = `
  query BalanceInicioBoviMec {
    balanceGeneralInicioV2 {
      ventasConfirmadas
      cobros
      ingresosAdicionales
      gastosOperativos
      resultadoParcial
    }
  }
`;

function aCentavos(valor: string): number {
  const centavos = Math.round(Number(valor) * 100);
  if (
    typeof valor !== "string" ||
    !valor.trim() ||
    !Number.isSafeInteger(centavos)
  ) {
    throw new Error("El servidor devolvió un importe inválido.");
  }

  return centavos;
}

function dinero(centavos: number): string {
  return `Bs ${(centavos / 100).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

async function obtenerResumen(signal: AbortSignal): Promise<Resumen> {
  const csrfRespuesta = await fetch("/api/auth/csrf/", {
    credentials: "include",
    signal,
  });
  if (!csrfRespuesta.ok) {
    throw new Error("No se pudo verificar la sesión.");
  }

  const cookie = document.cookie
    .split(";")
    .map((parte) => parte.trim())
    .find((parte) => parte.startsWith("csrftoken="));
  const token = cookie && decodeURIComponent(cookie.slice("csrftoken=".length));
  if (!token) {
    throw new Error("No se encontró el token de seguridad.");
  }

  const respuesta = await fetch("/graphql/", {
    method: "POST",
    credentials: "include",
    signal,
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": token,
    },
    body: JSON.stringify({ query: CONSULTA }),
  });
  if (!respuesta.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`Respuesta inválida: HTTP ${respuesta.status}`);
  }

  const resultado: {
    data?: { balanceGeneralInicioV2: BalanceGeneral | null };
    errors?: Array<{ message: string }>;
  } = await respuesta.json();
  const balance = resultado.data?.balanceGeneralInicioV2;
  if (!respuesta.ok || resultado.errors?.length || !balance) {
    throw new Error(resultado.errors?.[0]?.message ?? "No se pudo cargar el balance.");
  }

  return {
    ventas: aCentavos(balance.ventasConfirmadas),
    cobros: aCentavos(balance.cobros),
    adicionales: aCentavos(balance.ingresosAdicionales),
    gastos: aCentavos(balance.gastosOperativos),
    resultadoParcial: aCentavos(balance.resultadoParcial),
  };
}

export default function BalanceGeneralInicioV2() {
  const [resumen, setResumen] = useState<Resumen | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    obtenerResumen(controller.signal)
      .then((datos) => {
        if (!controller.signal.aborted) {
          setResumen(datos);
        }
      })
      .catch((fallo: unknown) => {
        if (!controller.signal.aborted) {
          setError(fallo instanceof Error ? fallo.message : "No se pudo cargar el balance.");
        }
      });

    return () => controller.abort();
  }, []);

  const disponible = !error && resumen !== null;


  return (
    <section className="bm-finance" aria-label="Balance general del mes" aria-busy={!resumen && !error}>
      <div className="bm-balance">
        <span>Balance general del mes</span>
        <strong>{disponible ? dinero(resumen.resultadoParcial) : "—"}</strong>
        <small>Resultado parcial del mes</small>
      </div>

      {error && <p role="alert" className="bm-finance-error">{error}</p>}

      <dl className="bm-finance-grid">
        <div className="bm-metric bm-metric-green">
          <span className="bm-metric-icon" aria-hidden="true"><Beef size={30} /></span>
          <div className="bm-metric-copy">
            <dt>Gastos operativos</dt>
            <dd>{disponible ? dinero(resumen.gastos) : "—"}</dd>
          </div>
          <ChartNoAxesColumnIncreasing className="bm-metric-art" aria-hidden="true" />
        </div>

        <div className="bm-metric bm-metric-gold">
          <span className="bm-metric-icon" aria-hidden="true"><ReceiptText size={29} /></span>
          <div className="bm-metric-copy">
            <dt>Ventas confirmadas</dt>
            <dd>{disponible ? dinero(resumen.ventas) : "—"}</dd>
            {disponible && (
              <dd className="bm-metric-details">
                <span>Cobrado este mes <b>{dinero(resumen.cobros)}</b></span>
                <span>Ingresos adicionales <b>{dinero(resumen.adicionales)}</b></span>
              </dd>
            )}
          </div>
          <ChartNoAxesCombined className="bm-metric-art" aria-hidden="true" />
        </div>
      </dl>
    </section>
  );
}
