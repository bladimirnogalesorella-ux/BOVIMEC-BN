
const API_BASE = "";

// ==========================================
// TIPOS DE SOLICITUDES
// ==========================================

export type EstadoSolicitud =
  | "PENDIENTE"
  | "REVISADA"
  | "ACEPTADA"
  | "RECHAZADA"
  | "CANCELADA";

export interface CompradorSolicitud {
  id: string;
  nombres: string;
  apellidos: string;
  ciNit: string | null;
  telefono: string;
  email: string;
  direccion: string;
  estado: string;
  fechaRegistro: string;
}

export interface SolicitudAdministrativa {
  id: string;
  comprador: CompradorSolicitud;
  fecha: string;
  estado: EstadoSolicitud;
  observacion: string;
  totalAnimales: number;
}

export interface AnimalSolicitado {
  id: string;
  codigo: string;
  nombreIdentificador: string;
  raza: string;
  sexo: string;
  precio: string;
  estado: string;
}

export interface DetalleSolicitudAdministrativa {
  solicitud: SolicitudAdministrativa;
  animales: AnimalSolicitado[];
}

export interface RegistroSolicitudDatos {
  compradorId: number;
  ganadoIds: number[];
  observacion?: string;
}

export interface ActualizarEstadoSolicitudDatos {
  solicitudId: number;
  estado: EstadoSolicitud;
  observacion?: string | null;
}

export interface GestionSolicitudResultado {
  exito: boolean;
  mensaje: string;
  solicitudId: number | null;
}

interface RespuestaGraphQL<T> {
  data?: T | null;
  errors?: Array<{ message: string }>;
}

// ==========================================
// SEGURIDAD CSRF
// ==========================================

function obtenerCookie(nombre: string): string {
  for (const cookie of document.cookie.split(";")) {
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
      `No se pudo preparar CSRF: ${respuesta.status}`
    );
  }

  const token = obtenerCookie("csrftoken");

  if (!token) {
    throw new Error("No se encontró el token CSRF.");
  }

  return token;
}

// ==========================================
// CLIENTE GRAPHQL
// ==========================================

async function ejecutarGraphQL<T>(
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
      `Error del servidor: ${respuesta.status}`
    );
  }

  const resultado =
    (await respuesta.json()) as RespuestaGraphQL<T>;

  if (resultado.errors?.length) {
    throw new Error(resultado.errors[0].message);
  }

  if (!resultado.data) {
    throw new Error(
      "GraphQL no devolvió información."
    );
  }

  return resultado.data;
}

// ==========================================
// LISTAR SOLICITUDES
// ==========================================

export async function obtenerSolicitudesAdministrativas(
  signal?: AbortSignal
): Promise<SolicitudAdministrativa[]> {
  const consulta = `
    query {
      solicitudesAdministrativas {
        id
        fecha
        estado
        observacion
        totalAnimales
        comprador {
          id
          nombres
          apellidos
          ciNit
          telefono
          email
          direccion
          estado
          fechaRegistro
        }
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    solicitudesAdministrativas: SolicitudAdministrativa[];
  }>(consulta, undefined, signal);

  return resultado.solicitudesAdministrativas;
}

// ==========================================
// DETALLE DE SOLICITUD
// ==========================================

export async function obtenerDetalleSolicitud(
  solicitudId: number,
  signal?: AbortSignal
): Promise<DetalleSolicitudAdministrativa | null> {
  if (!Number.isSafeInteger(solicitudId) || solicitudId <= 0) {
    throw new Error("ID de solicitud no válido.");
  }

  const consulta = `
    query DetalleSolicitud($solicitudId: Int!) {
      detalleSolicitudAdministrativa(
        solicitudId: $solicitudId
      ) {
        solicitud {
          id
          fecha
          estado
          observacion
          totalAnimales
          comprador {
            id
            nombres
            apellidos
            ciNit
            telefono
            email
            direccion
            estado
            fechaRegistro
          }
        }
        animales {
          id
          codigo
          nombreIdentificador
          raza
          sexo
          precio
          estado
        }
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    detalleSolicitudAdministrativa:
      DetalleSolicitudAdministrativa | null;
  }>(
    consulta,
    { solicitudId },
    signal
  );

  return resultado.detalleSolicitudAdministrativa;
}

// ==========================================
// CREAR SOLICITUD ADMINISTRATIVA
// ==========================================

export async function crearSolicitudAdministrativa(
  datos: RegistroSolicitudDatos
): Promise<GestionSolicitudResultado> {
  const mutacion = `
    mutation CrearSolicitud(
      $datos: RegistroSolicitudAdministrativaInput!
    ) {
      crearSolicitudAdministrativa(datos: $datos) {
        exito
        mensaje
        solicitudId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    crearSolicitudAdministrativa: GestionSolicitudResultado;
  }>(
    mutacion,
    { datos }
  );

  return resultado.crearSolicitudAdministrativa;
}

// ==========================================
// ACTUALIZAR ESTADO DE SOLICITUD
// ==========================================

export async function actualizarEstadoSolicitud(
  datos: ActualizarEstadoSolicitudDatos
): Promise<GestionSolicitudResultado> {
  const mutacion = `
    mutation ActualizarSolicitud(
      $datos: ActualizarEstadoSolicitudInput!
    ) {
      actualizarEstadoSolicitud(datos: $datos) {
        exito
        mensaje
        solicitudId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    actualizarEstadoSolicitud: GestionSolicitudResultado;
  }>(
    mutacion,
    { datos }
  );

  return resultado.actualizarEstadoSolicitud;
}


 // ==========================================
 // APROBAR SOLICITUD Y GENERAR RESERVA
 // ==========================================

export interface AprobarSolicitudDatos {
  solicitudId: number;
  fechaVencimiento: string;
  observacion?: string;
}

export interface AprobarSolicitudResultado {
  exito: boolean;
  mensaje: string;
  reservaId: number | null;
}

export async function aprobarSolicitudCompra(
  datos: AprobarSolicitudDatos
): Promise<AprobarSolicitudResultado> {
  const mutacion = `
    mutation AprobarSolicitud(
      $datos: AprobarSolicitudCompraInput!
    ) {
      aprobarSolicitudCompra(datos: $datos) {
        exito
        mensaje
        reservaId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    aprobarSolicitudCompra: AprobarSolicitudResultado;
  }>(
    mutacion,
    { datos }
  );

  return resultado.aprobarSolicitudCompra;
}
