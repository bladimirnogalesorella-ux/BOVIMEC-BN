
import { memo, useEffect, useState } from "react";

import {
  listarResumenesTransportes,
  type ResumenTransporte,
} from "../../services/transportesService";

// ==========================================
// PROPIEDADES
// ==========================================

interface Props {
  transporteId: string;
}

// ==========================================
// CACHE COMPARTIDA
// ==========================================

interface EntradaCache {
  datos: ResumenTransporte;
  vence: number;
}

interface SolicitudPendiente {
  promesa: Promise<ResumenTransporte>;
  resolver: (datos: ResumenTransporte) => void;
  rechazar: (error: unknown) => void;
}

const DURACION_CACHE = 60_000;

const cache = new Map<string, EntradaCache>();

const pendientes = new Map<
  string,
  SolicitudPendiente
>();

let loteProgramado = false;
let versionDatos = 0;

// Evita invalidar varias veces por el mismo evento.
let ultimoEventoActualizacion: Event | null = null;

// ==========================================
// INVALIDAR CACHE
// ==========================================

function invalidarCache() {
  versionDatos += 1;
  cache.clear();
}

// ==========================================
// ENVIAR CONSULTAS AGRUPADAS
// ==========================================

async function enviarLote() {
  loteProgramado = false;

  const solicitudes = Array.from(
    pendientes.entries()
  );

  pendientes.clear();

  if (solicitudes.length === 0) {
    return;
  }

  const ids = solicitudes.map(([id]) => id);
  const versionConsulta = versionDatos;

  try {
    const resultados =
      await listarResumenesTransportes(ids);

    const resultadosPorId = new Map(
      resultados.map((item) => [
        String(item.transporteId),
        item,
      ])
    );

    for (const [id, pendiente] of solicitudes) {
      // Si hubo cambios mientras se ejecutaba
      // la consulta, solicitar datos actualizados.
      if (versionConsulta !== versionDatos) {
        void consultarResumen(id).then(
          pendiente.resolver,
          pendiente.rechazar
        );
        continue;
      }

      const resultado = resultadosPorId.get(id);

      if (!resultado) {
        pendiente.rechazar(
          new Error(
            `No se encontró el resumen del transporte #${id}`
          )
        );
        continue;
      }

      cache.set(id, {
        datos: resultado,
        vence: Date.now() + DURACION_CACHE,
      });

      pendiente.resolver(resultado);
    }
  } catch (error) {
    for (const [id, pendiente] of solicitudes) {
      if (versionConsulta !== versionDatos) {
        void consultarResumen(id).then(
          pendiente.resolver,
          pendiente.rechazar
        );
      } else {
        pendiente.rechazar(error);
      }
    }
  }
}

// ==========================================
// CONSULTAR RESUMEN
// ==========================================

function consultarResumen(
  transporteId: string
): Promise<ResumenTransporte> {
  const entrada = cache.get(transporteId);

  // Reutilizar datos válidos.
  if (entrada && entrada.vence > Date.now()) {
    return Promise.resolve(entrada.datos);
  }

  // Compartir consultas pendientes del mismo ID.
  const existente = pendientes.get(transporteId);

  if (existente) {
    return existente.promesa;
  }

  let resolver!: (datos: ResumenTransporte) => void;
  let rechazar!: (error: unknown) => void;

  const promesa = new Promise<ResumenTransporte>(
    (resolve, reject) => {
      resolver = resolve;
      rechazar = reject;
    }
  );

  pendientes.set(transporteId, {
    promesa,
    resolver,
    rechazar,
  });

  // Agrupar las solicitudes próximas.
  if (!loteProgramado) {
    loteProgramado = true;

    void Promise.resolve().then(() => {
      void enviarLote();
    });
  }

  return promesa;
}

// ==========================================
// FORMATEAR DINERO
// ==========================================

function mostrarDinero(valor: string): string {
  const numero = Number(valor);

  if (!Number.isFinite(numero)) {
    return "—";
  }

  return `Bs ${numero.toFixed(2)}`;
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

function ResumenTransporteFila({
  transporteId,
}: Props) {
  // ==========================================
  // ESTADOS
  // ==========================================

  const [resumen, setResumen] =
    useState<ResumenTransporte | null>(null);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);
  const [recarga, setRecarga] = useState(0);

  // ==========================================
  // ESCUCHAR CAMBIOS EN GANADO Y GASTOS
  // ==========================================

  useEffect(() => {
    function actualizarResumen(evento: Event) {
      // El mismo evento llega a todas las filas.
      // La caché solo debe invalidarse una vez.
      if (ultimoEventoActualizacion !== evento) {
        ultimoEventoActualizacion = evento;
        invalidarCache();
      }

      // Cada fila solicita datos actualizados.
      // Las solicitudes se agrupan automáticamente.
      setRecarga((actual) => actual + 1);
    }

    window.addEventListener(
      "bovimec:resumen-transporte-actualizado",
      actualizarResumen
    );

    return () => {
      window.removeEventListener(
        "bovimec:resumen-transporte-actualizado",
        actualizarResumen
      );
    };
  }, []);

  // ==========================================
  // CONSULTAR RESUMEN AGRUPADO
  // ==========================================

  useEffect(() => {
    let activo = true;

    async function cargarResumen() {
      setCargando(true);
      setError(false);
      setResumen(null);

      if (!transporteId) {
        setCargando(false);
        return;
      }

      try {
        const datos = await consultarResumen(
          transporteId
        );

        if (!activo) {
          return;
        }

        setResumen(datos);
      } catch (err) {
        if (!activo) {
          return;
        }

        console.error(
          `Error al consultar transporte #${transporteId}:`,
          err
        );

        setError(true);
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    void cargarResumen();

    return () => {
      activo = false;
    };
  }, [transporteId, recarga]);

  // ==========================================
  // ESTADO CARGANDO
  // ==========================================

  if (cargando) {
    return (
      <>
        <td className="p-3 text-center text-slate-400">
          <span className="animate-pulse">
            ...
          </span>
        </td>

        <td className="p-3 text-right text-slate-400">
          <span className="animate-pulse">
            ...
          </span>
        </td>
      </>
    );
  }

  // ==========================================
  // ESTADO ERROR
  // ==========================================

  if (error || !resumen) {
    return (
      <>
        <td className="p-3 text-center text-red-600">
          Error
        </td>

        <td className="p-3 text-right text-red-600">
          Error
        </td>
      </>
    );
  }

  // ==========================================
  // MOSTRAR RESULTADOS
  // ==========================================

  return (
    <>
      {/* CANTIDAD DE GANADO */}

      <td className="p-3 text-center">
        <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
          {resumen.cantidadGanado}
        </span>
      </td>

      {/* COSTO TOTAL */}

      <td className="p-3 text-right">
        <span className="font-semibold text-emerald-700">
          {mostrarDinero(resumen.costoTotal)}
        </span>
      </td>
    </>
  );
}

export default memo(ResumenTransporteFila);
