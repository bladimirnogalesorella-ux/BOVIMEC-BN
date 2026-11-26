import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { BarChart3, ChevronLeft, ChevronRight, FileText, Printer } from "lucide-react";
import { ejecutarGraphQLConversion, fechaBolivia } from "../../services/conversionLoteService";
import { ResumenSexoInicialLote } from "./SexoInicialLote";

const METRICAS = {
  PESAJE_GRUPAL: { nombre: "Peso grupal promedio", unidad: "kg", color: "#0369a1", promedio: true },
  PESAJE_INDIVIDUAL: { nombre: "Peso individual promedio", unidad: "kg", color: "#2563eb", promedio: true },
  ALIMENTACION: { nombre: "Alimento consumido", unidad: "kg", color: "#047857", promedio: false },
  MORTALIDAD: { nombre: "Bajas", unidad: "bovinos", color: "#b91c1c", promedio: false },
  TRATAMIENTO: { nombre: "Tratamientos", unidad: "registros", color: "#6d28d9", promedio: false },
  CONVERSION: { nombre: "Conversión alimenticia promedio", unidad: "kg/kg", color: "#b45309", promedio: true },
  VENTA: { nombre: "Ventas confirmadas", unidad: "Bs", color: "#0f766e", promedio: false },
  COMPRA: { nombre: "Compras de ganado", unidad: "Bs", color: "#9a3412", promedio: false },
};

type TipoRegistro = keyof typeof METRICAS;
type Registro = {
  id: string;
  fecha: string;
  tipo: TipoRegistro;
  detalle: string;
  valor: string;
  cantidad: number;
  observacion: string;
};
type Informe = {
  loteNombre: string;
  loteCodigo: string;
  archivadoEn: string | null;
  cantidadInicial: number;
  machosIniciales: number;
  hembrasIniciales: number;
  hasta: string;
  registros: Registro[];
};
type Respuesta = { clave: string; informe: Informe } | { clave: string; error: string };
type Props = {
  loteId: number;
  hoy: string;
  revision: number;
  historialInicial?: boolean;
};

const CONSULTA = `
  query InformeControlConversion($loteId: ID!, $desde: Date, $hasta: Date) {
    informeControlLoteV2(loteId: $loteId, fechaInicio: $desde, fechaFin: $hasta) {
      loteNombre loteCodigo archivadoEn hasta
      cantidadInicial machosIniciales hembrasIniciales
      registros { id fecha tipo detalle valor cantidad observacion }
    }
  }
`;

const formatoNumero = new Intl.NumberFormat("es-BO", { maximumFractionDigits: 2 });

function moverDias(fecha: string, dias: number) {
  const dia = new Date(`${fecha}T00:00:00Z`);
  dia.setUTCDate(dia.getUTCDate() + dias);
  return dia.toISOString().slice(0, 10);
}

function inicioSemana(fecha: string) {
  const dia = new Date(`${fecha}T00:00:00Z`).getUTCDay();
  return moverDias(fecha, -((dia + 6) % 7));
}

function semanaDeParametro(fecha: string | null, hoy: string) {
  if (fecha && /^\d{4}-\d{2}-\d{2}$/.test(fecha) && fecha <= hoy) {
    const dia = new Date(`${fecha}T00:00:00Z`);
    if (Number.isFinite(dia.getTime()) && dia.toISOString().slice(0, 10) === fecha) {
      return inicioSemana(fecha);
    }
  }
  return inicioSemana(hoy);
}

function fechaVisible(fecha: string) {
  return fecha.split("-").reverse().join("/");
}

function graficos(registros: Registro[], semana: string | null) {
  const fechas = semana
    ? Array.from({ length: 7 }, (_, indice) => moverDias(semana, indice))
    : [...new Set(registros.map((fila) => inicioSemana(fila.fecha)))].sort();
  const valores = new Map<string, { suma: number; muestra: number }>();

  for (const fila of registros) {
    const fecha = semana ? fila.fecha : inicioSemana(fila.fecha);
    const clave = `${fila.tipo}:${fecha}`;
    const agregado = valores.get(clave) ?? { suma: 0, muestra: 0 };
    const muestra = fila.tipo === "PESAJE_GRUPAL" ? fila.cantidad : 1;
    agregado.suma += Number(fila.valor) * muestra;
    agregado.muestra += muestra;
    valores.set(clave, agregado);
  }

  return (Object.keys(METRICAS) as TipoRegistro[]).flatMap((tipo) => {
    const metrica = METRICAS[tipo];
    const puntos = fechas.map((fecha) => {
      const agregado = valores.get(`${tipo}:${fecha}`);
      const valor = agregado
        ? agregado.suma / (metrica.promedio ? agregado.muestra : 1)
        : null;
      return { fecha, valor };
    });
    return puntos.some(({ valor }) => valor !== null) ? [{ tipo, ...metrica, puntos }] : [];
  });
}

function ContenidoInforme({ informe, semana }: { informe: Informe; semana: string | null }) {
  const sexoInicial = (
    <div className="mb-4">
      <ResumenSexoInicialLote
        cantidadInicial={informe.cantidadInicial}
        machosIniciales={informe.machosIniciales}
        hembrasIniciales={informe.hembrasIniciales}
      />
    </div>
  );
  if (!informe.registros.length) {
    return (
      <>
        {sexoInicial}
        <p className="py-5 text-sm text-slate-600">Sin registros para este período.</p>
      </>
    );
  }

  const series = graficos(informe.registros, semana);
  const movimientosComerciales = (["VENTA", "COMPRA"] as const).map((tipo) => {
    const filas = informe.registros.filter((fila) => fila.tipo === tipo);
    return {
      tipo,
      monto: filas.reduce((total, fila) => total + Math.round(Number(fila.valor) * 100), 0) / 100,
      bovinos: filas.reduce((total, fila) => total + fila.cantidad, 0),
    };
  });
  return (
    <>
      {sexoInicial}
      <dl className="mb-4 grid grid-cols-2 gap-3 rounded-lg border border-slate-200 p-3">
        {movimientosComerciales.map(({ tipo, monto, bovinos }) => (
          <div key={tipo} className="min-w-0">
            <dt className="text-sm font-semibold text-slate-700">{METRICAS[tipo].nombre}</dt>
            <dd className="break-words font-bold tabular-nums">
              Bs {monto.toLocaleString("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </dd>
            <dd className="text-xs text-slate-600">{formatoNumero.format(bovinos)} bovinos</dd>
          </div>
        ))}
      </dl>
      <div className="informe-control-graficos grid gap-3 md:grid-cols-2">
        {series.map((serie) => {
          const maximo = serie.puntos.reduce((max, punto) => Math.max(max, punto.valor ?? 0), 1);
          return (
            <figure key={serie.tipo} className="informe-control-grafico min-w-0 rounded-lg border border-slate-200 p-3">
              <figcaption className="mb-2 text-sm font-bold text-slate-800">
                {serie.nombre} <span className="font-normal text-slate-600">({serie.unidad})</span>
              </figcaption>
              <div className="overflow-x-auto">
                <div
                  className="grid gap-1"
                  style={{ gridTemplateColumns: `repeat(${serie.puntos.length}, minmax(${semana ? 35 : 56}px, 1fr))` }}
                >
                  {serie.puntos.map(({ fecha, valor }) => (
                    <div key={fecha} className="flex min-w-0 flex-col items-center">
                      <div
                        className="relative flex h-20 w-full items-end justify-center border-b border-slate-200"
                        title={`${fechaVisible(fecha)} · ${valor === null ? "Sin registros" : `${formatoNumero.format(valor)} ${serie.unidad}`}`}
                      >
                        {valor !== null && (
                          <div
                            className="w-2/3 max-w-8 rounded-t-sm"
                            style={{ height: `${valor / maximo * 100}%`, backgroundColor: serie.color }}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <span className="mt-1 text-[10px] font-semibold tabular-nums">
                        {valor === null ? "—" : formatoNumero.format(valor)}
                      </span>
                      <span className="text-[10px] text-slate-600">
                        {fechaVisible(fecha).slice(0, semana ? 5 : 10)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </figure>
          );
        })}
      </div>

      <h4 className="mt-5 text-base font-bold">Registro de actividades ({informe.registros.length})</h4>
      <div className="informe-control-tabla mt-2 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-300 bg-slate-50">
              <th scope="col" className="px-2 py-2">Fecha</th>
              <th scope="col" className="px-2 py-2">Actividad</th>
              <th scope="col" className="px-2 py-2">Detalle</th>
              <th scope="col" className="px-2 py-2 text-right">Valor</th>
            </tr>
          </thead>
          <tbody>
            {informe.registros.map((fila) => {
              const metrica = METRICAS[fila.tipo];
              return (
                <tr key={fila.id} className="border-b border-slate-200 align-top">
                  <td className="whitespace-nowrap px-2 py-2">{fechaVisible(fila.fecha)}</td>
                  <td className="px-2 py-2 font-medium">{metrica.nombre.replace(" promedio", "")}</td>
                  <td className="break-words px-2 py-2">
                    {fila.detalle}
                    {fila.observacion && <div className="text-xs text-slate-600">{fila.observacion}</div>}
                  </td>
                  <td className="whitespace-nowrap px-2 py-2 text-right tabular-nums">
                    {formatoNumero.format(Number(fila.valor))} {metrica.unidad}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

function useInforme(loteId: number, desde: string | null, hasta: string | null, revision: number, hoy: string) {
  const [respuesta, setRespuesta] = useState<Respuesta | null>(null);
  const clave = `${loteId}:${desde}:${hasta}:${revision}:${hoy}`;

  useEffect(() => {
    if (!Number.isSafeInteger(loteId) || loteId <= 0) return;

    const controller = new AbortController();
    ejecutarGraphQLConversion<{ informeControlLoteV2: Informe }>(
      CONSULTA, { loteId: String(loteId), desde, hasta }, controller.signal
    ).then(({ informeControlLoteV2 }) => {
      if (!controller.signal.aborted) {
        setRespuesta({ clave, informe: informeControlLoteV2 });
      }
    }).catch((fallo: unknown) => {
      if (!controller.signal.aborted) {
        setRespuesta({
          clave, error: fallo instanceof Error ? fallo.message : "No se pudo cargar el informe.",
        });
      }
    });
    return () => controller.abort();
  }, [clave, desde, hasta, loteId]);

  return respuesta?.clave === clave ? respuesta : null;
}

export default function InformeControlConversionV2({ loteId, hoy, revision, historialInicial = false }: Props) {
  const [parametros] = useSearchParams();
  const [semana, setSemana] = useState(() => semanaDeParametro(parametros.get("semana"), hoy));
  const [historial, setHistorial] = useState(historialInicial);
  const desde = historial ? null : semana;
  const hasta = historial ? null : moverDias(semana, 6);
  const datos = useInforme(loteId, desde, hasta, revision, hoy);
  const informe = datos && "informe" in datos ? datos.informe : null;
  const periodo = hasta ? `${fechaVisible(semana)} – ${fechaVisible(hasta)}` : "Historial completo";

  return (
    <section aria-labelledby="informe-control-titulo" className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 id="informe-control-titulo" className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <BarChart3 size={21} className="text-orange-600" />
            Informe de control del lote
          </h3>
          <p className="mt-1 text-sm text-slate-600">{periodo}</p>
        </div>
        {!historial && (
          <Link
            to={`/lotes/${loteId}/informe-semanal?semana=${semana}`}
            className="flex items-center gap-2 rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white"
          >
            <FileText size={17} /> Ver informe semanal
          </Link>
        )}
      </div>

      <div className="my-4 flex flex-wrap items-center gap-2 border-y border-slate-200 py-3 text-sm">
        <button type="button" aria-pressed={!historial} onClick={() => setHistorial(false)}
          className="rounded-md border px-3 py-2 aria-pressed:border-orange-400 aria-pressed:bg-orange-50">
          Por semana
        </button>
        <button type="button" aria-pressed={historial} onClick={() => setHistorial(true)}
          className="rounded-md border px-3 py-2 aria-pressed:border-orange-400 aria-pressed:bg-orange-50">
          Todo el historial
        </button>
        {!historial && (
          <div className="flex items-center gap-1 sm:ml-auto">
            <button type="button" aria-label="Semana anterior" onClick={() => setSemana(moverDias(semana, -7))}
              className="rounded-md border p-2"><ChevronLeft size={18} /></button>
            <input
              type="date"
              aria-label="Elegir fecha de la semana"
              max={hoy}
              value={semana}
              onChange={(evento) => {
                const fecha = evento.target.value;
                if (fecha && fecha <= hoy) setSemana(inicioSemana(fecha));
              }}
              className="rounded-md border px-2 py-2"
            />
            <button type="button" aria-label="Semana siguiente" disabled={semana >= inicioSemana(hoy)}
              onClick={() => setSemana(moverDias(semana, 7))}
              className="rounded-md border p-2 disabled:opacity-40"><ChevronRight size={18} /></button>
          </div>
        )}
      </div>

      {!datos && <p role="status" className="text-sm text-slate-600">Cargando informe…</p>}
      {datos && "error" in datos && <p role="alert" className="text-sm text-red-700">{datos.error}</p>}
      {informe && <ContenidoInforme informe={informe} semana={desde} />}
    </section>
  );
}

export function InformeSemanalConversionV2() {
  const { loteId } = useParams();
  const [parametros] = useSearchParams();
  const id = Number(loteId);
  const hoy = fechaBolivia();
  const lunes = semanaDeParametro(parametros.get("semana"), hoy);
  const domingo = moverDias(lunes, 6);
  const datos = useInforme(id, lunes, domingo, 0, hoy);
  const informe = datos && "informe" in datos ? datos.informe : null;

  useEffect(() => {
    const tituloAnterior = document.title;
    document.title = "Informe semanal del lote · BoviMec";
    return () => { document.title = tituloAnterior; };
  }, []);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return <p role="alert" className="p-6 text-red-700">Identificador de lote inválido.</p>;
  }

  return (
    <main id="informe-semanal-lote" className="mx-auto max-w-5xl px-4 py-5 text-slate-900 sm:px-8">
      <style>{`
        @media print {
          @page { size: A4; margin: 13mm; }
          html, body { min-height: 0; background: white; }
          #informe-semanal-lote { max-width: none; margin: 0; padding: 0; }
          #informe-semanal-lote .informe-semanal-acciones { display: none !important; }
          #informe-semanal-lote * { print-color-adjust: exact; }
          #informe-semanal-lote .informe-control-graficos { grid-template-columns: 1fr 1fr; }
          #informe-semanal-lote .informe-control-grafico,
          #informe-semanal-lote tr { break-inside: avoid; }
          #informe-semanal-lote .informe-control-tabla { overflow: visible; }
          #informe-semanal-lote thead { display: table-header-group; }
        }
      `}</style>
      <nav className="informe-semanal-acciones mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          to={informe?.archivadoEn
            ? `/lotes/${id}?semana=${lunes}`
            : `/lotes/${id}?tab=control&control=conversion&semana=${lunes}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:underline"
        >
          <ChevronLeft size={18} /> {informe?.archivadoEn ? "Volver al informe de control" : "Volver a Conversión"}
        </Link>
        <button
          type="button"
          disabled={!informe}
          onClick={() => window.print()}
          className="flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
        >
          <Printer size={17} /> Imprimir informe
        </button>
      </nav>
      <header className="mb-4 border-b border-slate-300 pb-3">
        <h1 className="text-2xl font-bold">BoviMec · Informe semanal del lote</h1>
        {informe && <p className="mt-1 font-semibold">{informe.loteNombre} · {informe.loteCodigo}</p>}
        {informe?.archivadoEn && <p className="font-semibold">Lote no disponible</p>}
        <p className="text-sm">{fechaVisible(lunes)} – {fechaVisible(domingo)}</p>
        {informe && informe.hasta < domingo && (
          <p className="text-sm">Registros disponibles hasta el {fechaVisible(informe.hasta)}.</p>
        )}
      </header>
      {!datos && <p role="status" className="text-sm text-slate-600">Cargando informe…</p>}
      {datos && "error" in datos && <p role="alert" className="text-sm text-red-700">{datos.error}</p>}
      {informe && <ContenidoInforme informe={informe} semana={lunes} />}
    </main>
  );
}
