
const API_BASE = "";

// ======================================
// TIPOS - RUTAS
// ======================================

export interface RutaTransporte {
  id: string;
  origen: string;
  destino: string;
  distanciaKm: string;
  estado: string;
}

export interface NuevaRuta {
  origen: string;
  destino: string;
  distanciaKm: string | number;
}

export interface EditarRuta extends NuevaRuta {
  rutaId: string | number;
  estado: string;
}

export interface ResultadoRuta {
  exito: boolean;
  mensaje: string;
  ruta: RutaTransporte | null;
}

// ======================================
// TIPOS - TRANSPORTES
// ======================================

export interface Transporte {
  id: string;
  ruta: RutaTransporte;
  fecha: string;
  conductor: string;
  transportista: string;
  estado: string;
}

export interface NuevoTransporte {
  rutaId: string | number;
  fecha: string;
  conductor: string;
  transportista: string;
}

export interface ResultadoTransporte {
  exito: boolean;
  mensaje: string;
  transporte: Transporte | null;
}

export interface ResultadoCambioEstadoTransporte {
  exito: boolean;
  mensaje: string;
  transporteId: string | null;
  estado: string | null;
}

// ======================================
// TIPOS - GANADO
// ======================================

export interface GanadoParaTransporte {
  id: string;
  codigo: string;
  nombreIdentificador: string;
  raza: string;
  estado: string;
}

export interface GanadoAsignado {
  id: string;
  transporteId: string;
  ganadoId: string;
}

export interface ResultadoAsignacionGanado {
  exito: boolean;
  mensaje: string;
  asignacion: GanadoAsignado | null;
}

// ======================================
// TIPOS - COSTOS
// ======================================

export interface CostoTransporte {
  id: string;
  transporteId?: string;
  tipoCosto: string;
  descripcion: string;
  monto: string;
}

export interface ResultadoCostoTransporte {
  exito: boolean;
  mensaje: string;
  costo: CostoTransporte | null;
}

// ======================================
// CLIENTE GRAPHQL
// ======================================

interface RespuestaGraphQL<T> {
  data?: T | null;
  errors?: Array<{ message: string }>;
}

function obtenerCookie(nombre: string): string {
  const cookies = document.cookie.split(";");

  for (const cookie of cookies) {
    const [clave, ...valor] = cookie.trim().split("=");

    if (clave === nombre) {
      return decodeURIComponent(valor.join("="));
    }
  }

  return "";
}

async function prepararCsrf(
  signal?: AbortSignal
): Promise<string> {
  const respuesta = await fetch(
    `${API_BASE}/api/auth/csrf/`,
    {
      method: "GET",
      credentials: "include",
      signal,
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      `Error al preparar CSRF: ${respuesta.status}`
    );
  }

  const token = obtenerCookie("csrftoken");

  if (!token) {
    throw new Error("No se encontró el token CSRF.");
  }

  return token;
}

async function graphql<T>(
  consulta: string,
  variables?: Record<string, unknown>,
  signal?: AbortSignal
): Promise<T> {
  const csrfToken = await prepararCsrf(signal);

  const respuesta = await fetch(
    `${API_BASE}/graphql/`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": csrfToken,
      },
      body: JSON.stringify({
        query: consulta,
        variables: variables ?? {},
      }),
      signal,
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      `Error GraphQL HTTP ${respuesta.status}`
    );
  }

  const resultado =
    (await respuesta.json()) as RespuestaGraphQL<T>;

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors
        .map((error) => error.message)
        .join(" | ")
    );
  }

  if (!resultado.data) {
    throw new Error("GraphQL no devolvió datos.");
  }

  return resultado.data;
}

// ======================================
// RUTAS - LISTAR
// ======================================

export async function listarRutasTransporte(
  signal?: AbortSignal
): Promise<RutaTransporte[]> {
  const resultado = await graphql<{
    rutas: RutaTransporte[];
  }>(
    `
    query {
      rutas {
        id
        origen
        destino
        distanciaKm
        estado
      }
    }
    `,
    undefined,
    signal
  );

  return resultado.rutas;
}

// ======================================
// RUTAS - REGISTRAR
// ======================================

export async function registrarRuta(
  datos: NuevaRuta
): Promise<ResultadoRuta> {
  const resultado = await graphql<{
    registrarRuta: ResultadoRuta;
  }>(
    `
    mutation RegistrarRuta(
      $origen: String!
      $destino: String!
      $distanciaKm: String!
    ) {
      registrarRuta(
        origen: $origen
        destino: $destino
        distanciaKm: $distanciaKm
      ) {
        exito
        mensaje
        ruta {
          id
          origen
          destino
          distanciaKm
          estado
        }
      }
    }
    `,
    {
      origen: datos.origen,
      destino: datos.destino,
      distanciaKm: String(datos.distanciaKm),
    }
  );

  return resultado.registrarRuta;
}

// ======================================
// RUTAS - ACTUALIZAR
// ======================================

export async function actualizarRuta(
  datos: EditarRuta
): Promise<ResultadoRuta> {
  const resultado = await graphql<{
    actualizarRuta: ResultadoRuta;
  }>(
    `
    mutation ActualizarRuta(
      $rutaId: ID!
      $origen: String!
      $destino: String!
      $distanciaKm: String!
      $estado: String!
    ) {
      actualizarRuta(
        rutaId: $rutaId
        origen: $origen
        destino: $destino
        distanciaKm: $distanciaKm
        estado: $estado
      ) {
        exito
        mensaje
        ruta {
          id
          origen
          destino
          distanciaKm
          estado
        }
      }
    }
    `,
    {
      rutaId: String(datos.rutaId),
      origen: datos.origen,
      destino: datos.destino,
      distanciaKm: String(datos.distanciaKm),
      estado: datos.estado,
    }
  );

  return resultado.actualizarRuta;
}

// ======================================
// TRANSPORTES - LISTAR
// ======================================

export async function listarTransportes(
  signal?: AbortSignal
): Promise<Transporte[]> {
  const resultado = await graphql<{
    transportes: Transporte[];
  }>(
    `
    query {
      transportes {
        id
        fecha
        conductor
        transportista
        estado
        ruta {
          id
          origen
          destino
          distanciaKm
          estado
        }
      }
    }
    `,
    undefined,
    signal
  );

  return resultado.transportes;
}

// ======================================
// TRANSPORTES - REGISTRAR
// ======================================

export async function crearTransporte(
  datos: NuevoTransporte
): Promise<ResultadoTransporte> {
  const resultado = await graphql<{
    registrarTransporte: ResultadoTransporte;
  }>(
    `
    mutation RegistrarTransporte(
      $rutaId: ID!
      $fecha: DateTime!
      $conductor: String!
      $transportista: String!
    ) {
      registrarTransporte(
        rutaId: $rutaId
        fecha: $fecha
        conductor: $conductor
        transportista: $transportista
      ) {
        exito
        mensaje
        transporte {
          id
          fecha
          conductor
          transportista
          estado
          ruta {
            id
            origen
            destino
            distanciaKm
            estado
          }
        }
      }
    }
    `,
    {
      rutaId: String(datos.rutaId),
      fecha: datos.fecha,
      conductor: datos.conductor,
      transportista: datos.transportista,
    }
  );

  return resultado.registrarTransporte;
}

// ======================================
// TRANSPORTES - CAMBIAR ESTADO
// ======================================

export async function cambiarEstadoTransporte(
  transporteId: string,
  nuevoEstado: string
): Promise<ResultadoCambioEstadoTransporte> {
  const resultado = await graphql<{
    cambiarEstadoTransporte:
      ResultadoCambioEstadoTransporte;
  }>(
    `
    mutation CambiarEstadoTransporte(
      $transporteId: ID!
      $nuevoEstado: String!
    ) {
      cambiarEstadoTransporte(
        transporteId: $transporteId
        nuevoEstado: $nuevoEstado
      ) {
        exito
        mensaje
        transporteId
        estado
      }
    }
    `,
    {
      transporteId,
      nuevoEstado,
    }
  );

  return resultado.cambiarEstadoTransporte;
}

// ======================================
// GANADO - LISTAR
// ======================================

export async function listarGanadoParaTransporte():
  Promise<GanadoParaTransporte[]> {
  const resultado = await graphql<{
    ganadoAdministrativo: GanadoParaTransporte[];
  }>(
    `
    query {
      ganadoAdministrativo {
        id
        codigo
        nombreIdentificador
        raza
        estado
      }
    }
    `
  );

  return resultado.ganadoAdministrativo;
}

// ======================================
// GANADO - CONSULTAR ASIGNACIONES
// ======================================

export async function consultarGanadoAsignado(
  transporteId: string
): Promise<GanadoAsignado[]> {
  const resultado = await graphql<{
    ganadoAsignadoTransporte: GanadoAsignado[];
  }>(
    `
    query ConsultarGanadoAsignado(
      $transporteId: ID!
    ) {
      ganadoAsignadoTransporte(
        transporteId: $transporteId
      ) {
        id
        transporteId
        ganadoId
      }
    }
    `,
    { transporteId }
  );

  return resultado.ganadoAsignadoTransporte;
}

// ======================================
// GANADO - ASIGNAR A TRANSPORTE
// ======================================

export async function registrarAsignacionGanado(
  transporteId: string,
  ganadoId: string
): Promise<ResultadoAsignacionGanado> {
  const resultado = await graphql<{
    asignarGanadoTransporte:
      ResultadoAsignacionGanado;
  }>(
    `
    mutation AsignarGanado(
      $transporteId: ID!
      $ganadoId: ID!
    ) {
      asignarGanadoTransporte(
        transporteId: $transporteId
        ganadoId: $ganadoId
      ) {
        exito
        mensaje
        asignacion {
          id
          transporteId
          ganadoId
        }
      }
    }
    `,
    {
      transporteId,
      ganadoId,
    }
  );
if (resultado.asignarGanadoTransporte.exito) {
  window.dispatchEvent(
    new Event("bovimec:resumen-transporte-actualizado")
  );
}

return resultado.asignarGanadoTransporte;
}

// ======================================
// COSTOS - LISTAR
// ======================================

export async function listarCostosTransporte(
  transporteId: string
): Promise<CostoTransporte[]> {
  const resultado = await graphql<{
    costosTransporte: CostoTransporte[];
  }>(
    `
    query ListarCostos(
      $transporteId: ID!
    ) {
      costosTransporte(
        transporteId: $transporteId
      ) {
        id
        transporteId
        tipoCosto
        descripcion
        monto
      }
    }
    `,
    { transporteId }
  );

  return resultado.costosTransporte;
}

// ======================================
// COSTOS - TOTAL
// ======================================

export async function obtenerTotalCostosTransporte(
  transporteId: string
): Promise<string> {
  const resultado = await graphql<{
    totalCostosTransporte: string;
  }>(
    `
    query TotalCostos(
      $transporteId: ID!
    ) {
      totalCostosTransporte(
        transporteId: $transporteId
      )
    }
    `,
    { transporteId }
  );

  return resultado.totalCostosTransporte;
}

// ======================================
// COSTOS - REGISTRAR
// ======================================

export async function crearCostoTransporte(
  transporteId: string,
  tipoCosto: string,
  monto: string,
  descripcion: string
): Promise<ResultadoCostoTransporte> {
  const resultado = await graphql<{
    registrarCostoTransporte:
      ResultadoCostoTransporte;
  }>(
    `
    mutation RegistrarCosto(
      $transporteId: ID!
      $tipoCosto: String!
      $monto: String!
      $descripcion: String!
    ) {
      registrarCostoTransporte(
        transporteId: $transporteId
        tipoCosto: $tipoCosto
        monto: $monto
        descripcion: $descripcion
      ) {
        exito
        mensaje
        costo {
          id
          transporteId
          tipoCosto
          descripcion
          monto
        }
      }
    }
    `,
    {
      transporteId,
      tipoCosto,
      monto,
      descripcion,
    }
    
  );
if (resultado.registrarCostoTransporte.exito) {
  window.dispatchEvent(
    new Event("bovimec:resumen-transporte-actualizado")
  );
}

return resultado.registrarCostoTransporte;

}

// ======================================
// COSTOS - EDITAR
// ======================================

export async function editarCostoTransporte(
  costoId: string,
  tipoCosto: string,
  monto: string,
  descripcion: string
): Promise<ResultadoCostoTransporte> {
  const resultado = await graphql<{
    editarCostoTransporte:
      ResultadoCostoTransporte;
  }>(
    `
    mutation EditarCosto(
      $costoId: ID!
      $tipoCosto: String!
      $monto: String!
      $descripcion: String!
    ) {
      editarCostoTransporte(
        costoId: $costoId
        tipoCosto: $tipoCosto
        monto: $monto
        descripcion: $descripcion
      ) {
        exito
        mensaje
        costo {
          id
          transporteId
          tipoCosto
          descripcion
          monto
        }
      }
    }
    `,
    {
      costoId,
      tipoCosto,
      monto,
      descripcion,
    }
  );

if (resultado.editarCostoTransporte.exito) {
  window.dispatchEvent(
    new Event("bovimec:resumen-transporte-actualizado")
  );
}

return resultado.editarCostoTransporte;
}

// ======================================
// COSTOS - ELIMINAR
// ======================================

export async function eliminarCostoTransporte(
  costoId: string
): Promise<ResultadoCostoTransporte> {
  const resultado = await graphql<{
    eliminarCostoTransporte:
      ResultadoCostoTransporte;
  }>(
    `
    mutation EliminarCosto(
      $costoId: ID!
    ) {
      eliminarCostoTransporte(
        costoId: $costoId
      ) {
        exito
        mensaje
        costo {
          id
          transporteId
          tipoCosto
          descripcion
          monto
        }
      }
    }
    `,
    { costoId }
  );

  if (resultado.eliminarCostoTransporte.exito) {
    window.dispatchEvent(
      new Event("bovimec:resumen-transporte-actualizado")
    );
  }

  return resultado.eliminarCostoTransporte;
}
// ======================================
// TRANSPORTES - RESÚMENES AGRUPADOS
// PASO 95
// ======================================

export interface ResumenTransporte {
  transporteId: string;
  cantidadGanado: number;
  costoTotal: string;
}

// ======================================
// CONSULTAR VARIOS TRANSPORTES
// EN UNA SOLA OPERACIÓN GRAPHQL
// ======================================

export async function listarResumenesTransportes(
  transporteIds: string[]
): Promise<ResumenTransporte[]> {
  // Eliminar identificadores repetidos o vacíos.
  const ids = [
    ...new Set(
      transporteIds
        .map((id) => String(id).trim())
        .filter((id) => id.length > 0)
    ),
  ];

  // No realizar consultas si no hay transportes.
  if (ids.length === 0) {
    return [];
  }

  // La tabla utiliza cinco transportes por página.
  // Limitamos cada operación para evitar consultas
  // GraphQL excesivamente grandes.
  const TAMANO_LOTE = 10;

  const resumenes: ResumenTransporte[] = [];

  for (
    let inicio = 0;
    inicio < ids.length;
    inicio += TAMANO_LOTE
  ) {
    const lote = ids.slice(
      inicio,
      inicio + TAMANO_LOTE
    );

    // Crear variables GraphQL:
    // $transporte0, $transporte1, etc.
    const definiciones = lote
      .map(
        (_, indice) =>
          `$transporte${indice}: ID!`
      )
      .join(", ");

    // Crear alias independientes por transporte.
    // Ejemplo:
    // ganado0: ganadoAsignadoTransporte(...)
    // costo0: totalCostosTransporte(...)
    const campos = lote
      .map(
        (_, indice) => `
          ganado${indice}: ganadoAsignadoTransporte(
            transporteId: $transporte${indice}
          ) {
            id
          }

          costo${indice}: totalCostosTransporte(
            transporteId: $transporte${indice}
          )
        `
      )
      .join("\n");

    const consulta = `
      query ResumenesTransportes(${definiciones}) {
        ${campos}
      }
    `;

    // Los identificadores se envían como variables,
    // sin insertarlos directamente en la consulta.
    const variables: Record<string, unknown> = {};

    lote.forEach((id, indice) => {
      variables[`transporte${indice}`] = id;
    });

    // Reutilizar el cliente GraphQL existente:
    // mantiene cookies, CSRF y errores.
    const resultado = await graphql<
      Record<string, unknown>
    >(consulta, variables);

    lote.forEach((id, indice) => {
      const ganado = resultado[`ganado${indice}`];
      const costo = resultado[`costo${indice}`];

      if (!Array.isArray(ganado)) {
        throw new Error(
          `Ganado inválido del transporte #${id}`
        );
      }

      const numeroCosto = Number(costo);

      if (
        (typeof costo !== "string" &&
          typeof costo !== "number") ||
        !Number.isFinite(numeroCosto)
      ) {
        throw new Error(
          `Costo inválido del transporte #${id}`
        );
      }

      resumenes.push({
        transporteId: id,
        cantidadGanado: ganado.length,
        costoTotal: numeroCosto.toFixed(2),
      });
    });
  }

  return resumenes;
}