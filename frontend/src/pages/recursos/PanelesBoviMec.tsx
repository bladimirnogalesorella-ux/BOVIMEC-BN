import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ejecutarGraphQL, obtenerLotesAdministrativos } from "../../services/lotesService";
import { fechaBolivia } from "../../services/conversionLoteService";

type VentaPendiente = {
  ventaId: string;
  pendienteCobro: string;
  cantidadPendienteEntrega: number;
  entregaProgramada: { fecha: string; cantidad: number } | null;
};
type Stock = { id: string; nombre: string; stockKg: string };
type Alerta = { id: string; titulo: string; detalle: string; ruta: string };
type VentasIndividuales = { ventas: { numeroVenta: string; pendiente: string }[] };

async function cargarAlertas(signal: AbortSignal): Promise<Alerta[]> {
  const lotes = (await obtenerLotesAdministrativos(signal)).filter((lote) => lote.estado === "ACTIVO");
  const referencias = lotes.map((lote, index) => ({ lote, clave: `lote${index}` }));
  const hoy = fechaBolivia();
  const parametros = referencias.length
    ? ["$hoy: Date!", ...referencias.map(({ clave }) => `$${clave}: ID!`)].join(", ")
    : "";
  const campos = referencias.map(({ clave }) => `
    ${clave}: balancesVentasCabezasLoteV2(loteId: $${clave}) {
      ventaId pendienteCobro cantidadPendienteEntrega entregaProgramada { fecha cantidad }
    }
    ${clave}Individual: resumenIngresosLoteV2(loteId: $${clave}, fechaInicio: $hoy, fechaFin: $hoy) {
      ventas { numeroVenta pendiente }
    }
  `).join("\n");
  const variables = {
    ...(referencias.length ? { hoy } : {}),
    ...Object.fromEntries(referencias.map(({ lote, clave }) => [clave, String(lote.id)])),
  };
  const datos = await ejecutarGraphQL<{
    inventarioAlimentosV2: Stock[];
    [clave: string]: Stock[] | VentaPendiente[] | VentasIndividuales;
  }>(`
    query AlertasBoviMec${parametros ? `(${parametros})` : ""} {
      inventarioAlimentosV2 { id nombre stockKg }
      ${campos}
    }
  `, variables, signal);
  const rutaBodega = lotes[0] ? `/lotes/${lotes[0].id}?tab=control&control=alimentacion` : "/";
  const alertas: Alerta[] = datos.inventarioAlimentosV2
    .filter((alimento) => Number(alimento.stockKg) <= 0)
    .map((alimento) => ({
      id: `stock-${alimento.id}`, titulo: "Alimento sin existencias",
      detalle: alimento.nombre, ruta: rutaBodega,
    }));
  const monedaBase = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  for (const { lote, clave } of referencias) {
    const ventas = datos[clave] as VentaPendiente[];
    const ruta = `/lotes/${lote.id}?tab=ventas`;
    for (const venta of ventas) {
      const entregas = venta.entregaProgramada;
      if (venta.cantidadPendienteEntrega > 0) {
        const fecha = entregas?.fecha.split("-").reverse().join("/");
        alertas.push({
          id: `entrega-${venta.ventaId}`,
          titulo: entregas && entregas.fecha < hoy ? "Entrega programada vencida" : "Entrega pendiente",
          detalle: `${lote.nombre} · ${venta.cantidadPendienteEntrega} bovinos${fecha ? ` · ${entregas?.cantidad} programados para el ${fecha}` : ""}`,
          ruta,
        });
      }
      const pendiente = Number(venta.pendienteCobro);
      if (pendiente > 0) alertas.push({
        id: `cobro-${venta.ventaId}`, titulo: "Cobro pendiente",
        detalle: `${lote.nombre} · Bs ${monedaBase.format(pendiente)}`, ruta,
      });
    }
    const individuales = datos[`${clave}Individual`] as VentasIndividuales;
    const pendientes = new Map<string, number>();
    for (const venta of individuales.ventas) {
      pendientes.set(venta.numeroVenta, (pendientes.get(venta.numeroVenta) ?? 0) + Number(venta.pendiente));
    }
    for (const [numeroVenta, pendiente] of pendientes) {
      if (pendiente > 0) alertas.push({
        id: `cobro-individual-${lote.id}-${numeroVenta}`,
        titulo: "Cobro pendiente",
        detalle: `${lote.nombre} · Venta ${numeroVenta} · Bs ${monedaBase.format(pendiente)}`,
        ruta: `/lotes/${lote.id}?tab=ingresos`,
      });
    }
  }
  return alertas;
}

export function NotificacionesBoviMec() {
  const [alertas, setAlertas] = useState<Alerta[]>([]);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setCargando(true);
    setError("");
    cargarAlertas(controller.signal).then((datos) => {
      if (!controller.signal.aborted) setAlertas(datos);
    }).catch((fallo: unknown) => {
      if (!controller.signal.aborted) setError(fallo instanceof Error ? fallo.message : "No se pudieron consultar las alertas.");
    }).finally(() => {
      if (!controller.signal.aborted) setCargando(false);
    });
    return () => controller.abort();
  }, [revision]);

  return (
    <section className="space-y-3">
      <button type="button" disabled={cargando} onClick={() => setRevision((valor) => valor + 1)}
        className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold disabled:opacity-50">
        Actualizar alertas
      </button>
      {cargando && <p role="status" className="text-sm text-slate-600">Consultando bodega y ventas…</p>}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      {!cargando && !error && (alertas.length ? (
        <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {alertas.map((alerta) => (
            <li key={alerta.id}>
              <Link to={alerta.ruta} className="block p-4 hover:bg-yellow-50">
                <p className="font-semibold">{alerta.titulo}</p>
                <p className="text-sm text-slate-600">{alerta.detalle}</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : <p className="text-sm text-slate-600">No hay alertas pendientes.</p>)}
    </section>
  );
}
