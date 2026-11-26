
export type TablaBalanceMensualV2 = {
  titulo: string;
  columnas: string[];
  filas: string[][];
  nota?: string;
};

type BalanceMes = {
  ventasPeriodo: string;
  cobrosPeriodo: string;
  gastosPeriodo: string;
  costoCompraVendidos: string;
  flujoOperativoParcial: string;
  margenEstimadoPeriodo: string | null;
};

type CompraMes = {
  mes: string;
  operaciones: number;
  cantidad: number;
  total: string;
};

type CostosMes = {
  mes: string;
  comprasColectivas: string;
  gastosOperativos: string;
  gastosDirectos: string;
  gastosAnimales: string;
  gastosReclasificados: string;
};

type IngresoExtra = {
  total: string;
};

type Mes = {
  etiqueta: string;
  desde: string;
  hasta: string;
};

function comprobarMonto(
  valor: string,
  campo: string
): string {
  if (
    typeof valor !== "string" ||
    valor.trim() === "" ||
    !/^-?\d+(\.\d{1,2})?$/.test(valor)
  ) {
    throw new Error(
      `Importe inválido en ${campo}.`
    );
  }

  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    throw new Error(
      `El importe de ${campo} está fuera de rango.`
    );
  }

  return numero.toFixed(2);
}

function obtenerPeriodos(
  hoy: string
): Mes[] {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(hoy)
  ) {
    throw new Error(
      "La fecha actual de Bolivia es inválida."
    );
  }

  const [anio, mes, dia] =
    hoy.split("-").map(Number);

  const fechaComprobada = new Date(
    Date.UTC(anio, mes - 1, dia)
  );

  if (
    fechaComprobada.getUTCFullYear() !== anio ||
    fechaComprobada.getUTCMonth() + 1 !== mes ||
    fechaComprobada.getUTCDate() !== dia
  ) {
    throw new Error(
      "La fecha actual de Bolivia no existe."
    );
  }

  return Array.from(
    { length: 12 },
    (_, indice): Mes => {
      const fecha = new Date(
        Date.UTC(
          anio,
          mes - 1 - 11 + indice,
          1
        )
      );

      const y = fecha.getUTCFullYear();
      const m = fecha.getUTCMonth() + 1;

      const etiqueta =
        `${y}-${String(m).padStart(2, "0")}`;

      const ultimoDia = new Date(
        Date.UTC(y, m, 0)
      ).getUTCDate();

      const finMes =
        `${etiqueta}-${String(ultimoDia).padStart(2, "0")}`;

      return {
        etiqueta,
        desde: `${etiqueta}-01`,
        hasta: finMes > hoy ? hoy : finMes,
      };
    }
  );
}

export async function prepararBalanceMensualV2(
  loteId: number,
  gql: <T>(
    consulta: string,
    variables?: Record<string, unknown>
  ) => Promise<T>,
  hoyBolivia: () => string
): Promise<TablaBalanceMensualV2> {

  if (
    !Number.isSafeInteger(loteId) ||
    loteId <= 0
  ) {
    throw new Error(
      "El identificador del lote no es válido."
    );
  }

  const periodos = obtenerPeriodos(
    hoyBolivia()
  );

  // Se conservan las consultas originales
  // de balance e ingresos por cada mes.
  const subconsultas = periodos.map(
    (periodo, indice) => `
      b${indice}: balanceEconomicoLoteV2(
        loteId: $loteId
        fechaInicio: "${periodo.desde}"
        fechaFin: "${periodo.hasta}"
      ) {
        ventasPeriodo
        cobrosPeriodo
        gastosPeriodo
        costoCompraVendidos
        flujoOperativoParcial
        margenEstimadoPeriodo
      }

      e${indice}: ingresosAdicionalesLoteV2(
        loteId: $loteId
        fechaInicio: "${periodo.desde}"
        fechaFin: "${periodo.hasta}"
      ) {
        total
      }
    `
  ).join("\n");

  const consulta = `
    query BalanceMensualLote($loteId: ID!) {
      ${subconsultas}

      comprasCabezasResumenMensualV2(
        loteId: $loteId
        fechaInicio: "${periodos[0].desde}"
        fechaFin: "${periodos[11].hasta}"
      ) {
        mes
        operaciones
        cantidad
        total
      }

      resumenCostosMensualV2(
        loteId: $loteId
        fechaInicio: "${periodos[0].desde}"
        fechaFin: "${periodos[11].hasta}"
      ) {
        mes
        comprasColectivas
        gastosOperativos
        gastosDirectos
        gastosAnimales
        gastosReclasificados
      }
    }
  `;

  const datos = await gql<
    Record<string, unknown>
  >(
    consulta,
    {
      loteId: String(loteId),
    }
  );

  const compras =
    datos.comprasCabezasResumenMensualV2;

  const costos =
    datos.resumenCostosMensualV2;

  if (!Array.isArray(compras)) {
    throw new Error(
      "No llegaron las compras colectivas mensuales."
    );
  }

  if (!Array.isArray(costos)) {
    throw new Error(
      "No llegó el resumen mensual de costos."
    );
  }

  const comprasPorMes =
    new Map<string, CompraMes>();

  for (const compra of compras as CompraMes[]) {
    if (comprasPorMes.has(compra.mes)) {
      throw new Error(
        `Compras duplicadas para ${compra.mes}.`
      );
    }

    comprobarMonto(
      compra.total,
      `compras de ${compra.mes}`
    );

    comprasPorMes.set(
      compra.mes,
      compra
    );
  }

  const costosPorMes =
    new Map<string, CostosMes>();

  for (const costo of costos as CostosMes[]) {
    if (costosPorMes.has(costo.mes)) {
      throw new Error(
        `Costos duplicados para ${costo.mes}.`
      );
    }

    comprobarMonto(
      costo.comprasColectivas,
      `adquisiciones de ${costo.mes}`
    );

    comprobarMonto(
      costo.gastosOperativos,
      `gastos operativos de ${costo.mes}`
    );

    comprobarMonto(
      costo.gastosReclasificados,
      `reclasificaciones de ${costo.mes}`
    );

    costosPorMes.set(
      costo.mes,
      costo
    );
  }

  const filas = periodos.map(
    (periodo, indice): string[] => {
      const balance = datos[`b${indice}`] as
        | BalanceMes
        | null
        | undefined;

      const extras = datos[`e${indice}`] as
        | IngresoExtra[]
        | null
        | undefined;

      const costo = costosPorMes.get(
        periodo.etiqueta
      );

      if (
        !balance ||
        !Array.isArray(extras) ||
        !costo
      ) {
        throw new Error(
          `Faltan datos del período ${periodo.etiqueta}.`
        );
      }

      const comprasOriginales =
        comprobarMonto(
          comprasPorMes.get(
            periodo.etiqueta
          )?.total ?? "0.00",
          "compras colectivas"
        );

      const comprasCostos =
        comprobarMonto(
          costo.comprasColectivas,
          "compras en resumen de costos"
        );

      if (comprasOriginales !== comprasCostos) {
        throw new Error(
          `Las compras del mes ${periodo.etiqueta} ` +
          "no coinciden entre los reportes."
        );
      }

      const gastosBalance =
        comprobarMonto(
          balance.gastosPeriodo,
          "gastos del balance"
        );

      const gastosMensuales =
        comprobarMonto(
          costo.gastosOperativos,
          "gastos del resumen mensual"
        );

      if (gastosBalance !== gastosMensuales) {
        throw new Error(
          `Diferencia en gastos operativos ` +
          `del mes ${periodo.etiqueta}. ` +
          "Revisá las distribuciones del lote."
        );
      }

      const ingresosAdicionales =
        extras.reduce(
          (total, ingreso) =>
            total + Number(
              comprobarMonto(
                ingreso.total,
                "ingreso adicional"
              )
            ),
          0
        );

      return [
        periodo.etiqueta,

        comprobarMonto(
          balance.ventasPeriodo,
          "ventas"
        ),

        comprobarMonto(
          balance.cobrosPeriodo,
          "cobros"
        ),

        ingresosAdicionales.toFixed(2),

        comprasCostos,

        gastosMensuales,

        comprobarMonto(
          costo.gastosReclasificados,
          "gastos reclasificados"
        ),

        comprobarMonto(
          balance.costoCompraVendidos,
          "costo del ganado vendido"
        ),

        comprobarMonto(
          balance.flujoOperativoParcial,
          "flujo parcial"
        ),

        balance.margenEstimadoPeriodo === null
          ? "No calculable"
          : comprobarMonto(
              balance.margenEstimadoPeriodo,
              "margen estimado"
            ),
      ];
    }
  );

  filas.reverse();

  return {
    titulo: "Balance mensual gerencial del lote",

    columnas: [
      "Mes",
      "Ventas Bs",
      "Cobros Bs",
      "Otros ingresos Bs",
      "Compras colectivas Bs",
      "Gastos operativos Bs",
      "Reclasificado Bs",
      "Costo vendidos Bs",
      "Flujo parcial Bs",
      "Margen estimado Bs",
    ],

    filas,

    nota:
      "Últimos 12 meses. Los importes provienen " +
      "de las consultas económicas de Django. " +
      "Las reclasificaciones son informativas: " +
      "no se suman nuevamente como gastos. " +
      "Las compras colectivas son adquisiciones " +
      "de ganado y no representan por sí mismas " +
      "pérdidas del período. " +
      "El flujo parcial no constituye un flujo " +
      "de caja auditado. Los ingresos adicionales " +
      "se muestran por separado y no se incorporan " +
      "automáticamente al margen estimado. " +
      "Este reporte no representa utilidad neta " +
      "ni balance general contable.",
  };
}
