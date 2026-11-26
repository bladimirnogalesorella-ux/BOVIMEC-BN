import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { obtenerLotesAdministrativos, type LoteAdministrativo } from "../../services/lotesService";
import { NotificacionesBoviMec } from "./PanelesBoviMec";

const preguntas = [
  ["¿Cómo registro los bovinos que ingresan a un lote?", "En Inicio, elegí Nuevo lote. Indicá la cantidad de ingreso, la fecha y, si la conocés, cuántos son machos y hembras."],
  ["¿Cómo registro una compra de ganado?", "En el lote, abrí Gastos y elegí una compra inicial para respaldar los bovinos de ingreso o una compra adicional para aumentar las cabezas disponibles."],
  ["¿Cómo se descuenta alimento de la bodega?", "Entrá a Control → Alimentación y pulsá Registrar consumo en la fila del alimento. Guardá los kilos que usaste y revisá las existencias."],
  ["¿Dónde registro un abono por una venta?", "Abrí Ingresos → Nuevo ingreso → Cobro de venta. Seleccioná la venta pendiente e indicá el importe recibido y su fecha."],
  ["¿Cómo programo una entrega?", "En Ventas, abrí Entregar y elegí una fecha futura. Pulsá Programar entrega. Después de realizarla, guardá la entrega con la fecha real."],
  ["¿Dónde veo e imprimo un informe semanal?", "Abrí Control → Conversión. Seleccioná la semana, elegí Ver informe semanal y desde la vista del informe pulsá Imprimir informe."],
];

const pasos = [
  { titulo: "Revisar el ingreso y el inventario", texto: "Consultá las cabezas disponibles, el desglose por sexo al ingreso y los movimientos del lote.", ruta: "?tab=gestion&gestion=resumen" },
  { titulo: "Registrar alimento y pesajes", texto: "Registrá cada consumo en Bodega y anotá los pesajes del lote para seguir la evolución del peso.", ruta: "?tab=control&control=alimentacion" },
  { titulo: "Registrar el manejo sanitario", texto: "Anotá los tratamientos indicados por tu veterinario y consultá el historial del lote.", ruta: "?tab=control&control=tratamientos" },
  { titulo: "Registrar ventas, cobros y entregas", texto: "Confirmá la venta en el lote y registrá cada abono y entrega con la fecha en que se realizó.", ruta: "?tab=ventas" },
  { titulo: "Revisar el informe de cierre", texto: "Elegí la semana para reunir pesos, alimento, bajas, tratamientos, ventas y compras.", ruta: "?tab=control&control=conversion" },
];

function ManejoGanado() {
  const [lotes, setLotes] = useState<LoteAdministrativo[]>([]);
  const [seleccion, setSeleccion] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    obtenerLotesAdministrativos(controller.signal).then((lista) => {
      if (!controller.signal.aborted) setLotes(lista.filter((lote) => !lote.archivadoEn));
    }).catch(() => {
      if (!controller.signal.aborted) setError("No se pudieron cargar los lotes para abrir sus apartados.");
    });
    return () => controller.abort();
  }, []);

  const lote = lotes.find((fila) => fila.id === seleccion) ?? lotes.find((fila) => fila.estado === "ACTIVO") ?? lotes[0];
  return (
    <div className="space-y-4">
      {lote && (
        <label className="block text-sm font-semibold">
          Lote para los accesos de la guía
          <select value={lote.id} onChange={(evento) => setSeleccion(evento.target.value)}
            className="mt-1 block w-full max-w-xs rounded-lg border border-slate-300 bg-white px-3 py-2">
            {lotes.map((fila) => <option key={fila.id} value={fila.id}>{fila.nombre}</option>)}
          </select>
        </label>
      )}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <ol className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {pasos.map(({ titulo, texto, ruta }) => (
          <li key={titulo} className="p-4">
            <h2 className="font-bold">{titulo}</h2>
            <p className="mt-1 text-sm text-slate-600">{texto}</p>
            <Link to={lote ? `/lotes/${lote.id}${ruta}` : "/"} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-sky-800 hover:underline">
              {lote ? "Abrir apartado" : "Ver lotes"} <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

function buscarNormalizado(texto: string) {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("es");
}

function PreguntasRespuestas() {
  const [busqueda, setBusqueda] = useState("");
  const termino = buscarNormalizado(busqueda.trim());
  const filas = preguntas.filter(([pregunta, respuesta]) => buscarNormalizado(`${pregunta} ${respuesta}`).includes(termino));
  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold">Buscar una pregunta
        <input type="search" value={busqueda} onChange={(evento) => setBusqueda(evento.target.value)}
          className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2" />
      </label>
      {filas.map(([pregunta, respuesta]) => (
        <details key={pregunta} className="rounded-lg border border-slate-200 bg-white p-4">
          <summary className="cursor-pointer font-semibold">{pregunta}</summary>
          <p className="mt-2 text-sm text-slate-700">{respuesta}</p>
        </details>
      ))}
      {filas.length === 0 && <p role="status" className="text-sm text-slate-600">No hay preguntas que coincidan.</p>}
    </div>
  );
}

function Recomendaciones() {
  const recomendaciones = [
    ["Revisá el stock antes de planificar", "Compará las existencias de bodega con los kilos que espera consumir el lote durante la semana.", "/recursos/manejo", "Abrir guía de manejo"],
    ["Revisá entregas y saldos pendientes", "Consultá las ventas confirmadas con cantidades por entregar y pagos pendientes antes del cierre.", "/recursos/notificaciones", "Ver alertas"],
    ["Cerrá la semana con los registros al día", "Revisá pesajes, consumos, bajas, tratamientos, compras y ventas antes de abrir el informe semanal.", "/", "Ver lotes"],
  ];
  return (
    <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
      {recomendaciones.map(([titulo, texto, ruta, enlace]) => (
        <li key={titulo} className="p-4">
          <h2 className="font-bold">{titulo}</h2>
          <p className="mt-1 text-sm text-slate-600">{texto}</p>
          <Link to={ruta} className="mt-2 inline-block text-sm font-semibold text-sky-800 hover:underline">{enlace}</Link>
        </li>
      ))}
    </ul>
  );
}

function EnfermedadesComunes() {
  const fichas = [
    ["Diarrea en terneros", "Las heces muy acuosas y el decaimiento merecen atención. Si el ternero no se pone de pie o deja de beber, buscá atención veterinaria urgente.", "University of Minnesota Extension", "https://extension.umn.edu/agriculture/animals-and-livestock/beef/beef-calf-scours"],
    ["Mastitis", "Observá cambios en la leche, como grumos o variaciones de color, y señales en la ubre, como calor o hinchazón. Consultá al veterinario para evaluar el caso.", "University of Wisconsin Extension", "https://dairy.extension.wisc.edu/articles/managing-mastitis-in-automatic-milking-systems-ams/"],
    ["Sospecha de enfermedad de notificación obligatoria", "Si observás ampollas en la boca o en las patas de los bovinos, contactá de inmediato al servicio veterinario oficial más próximo.", "SENASAG · Vigilancia epidemiológica", "https://www.senasag.gob.bo/index.php/tramites-y-servicios/convocatorias/regensa-en-linea/484-capitulo-4-5-vigilancia-epidemiologica-de-la-fiebre-aftosa"],
  ];
  return (
    <div className="space-y-3">
      {fichas.map(([titulo, texto, fuente, url]) => (
        <article key={titulo} className="rounded-lg border border-slate-200 bg-white p-4">
          <h2 className="font-bold">{titulo}</h2>
          <p className="mt-1 text-sm text-slate-700">{texto}</p>
          <a href={url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-sky-800 hover:underline">{fuente}</a>
        </article>
      ))}
    </div>
  );
}

const secciones = {
  manejo: ["Manejo de Ganado", "Guía para registrar el ciclo de un lote.", ManejoGanado],
  preguntas: ["Preguntas y Respuestas", "Ayuda para usar BoviMec.", PreguntasRespuestas],
  recomendaciones: ["Recomendaciones", "Controles para preparar el trabajo de la semana.", Recomendaciones],
  enfermedades: ["Enfermedades comunes", "Señales para observar y consultar con un profesional.", EnfermedadesComunes],
  notificaciones: ["Notificaciones", "Alertas de cobros, entregas y existencias de alimento.", NotificacionesBoviMec],
} as const;

export default function RecursosBoviMec() {
  const { seccion = "" } = useParams();
  if (!Object.hasOwn(secciones, seccion)) return <Navigate to="/" replace />;
  const [titulo, descripcion, Contenido] = secciones[seccion as keyof typeof secciones];
  return (
    <main className="min-h-screen bg-[#f3f4f7] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
          <Link to={seccion === "notificaciones" ? "/" : "/?menu=abierto"} className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:underline">
            <ArrowLeft size={17} /> {seccion === "notificaciones" ? "Volver al inicio" : "Volver al menú"}
          </Link>
          <h1 className="text-2xl font-extrabold">{titulo}</h1>
          <p className="mt-1 text-sm text-slate-600">{descripcion}</p>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
        <Contenido key={seccion} />
      </div>
    </main>
  );
}
