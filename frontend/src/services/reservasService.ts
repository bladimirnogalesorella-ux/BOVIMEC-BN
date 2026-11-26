
const API_BASE = "";

// ==========================================
// BOVIMEC - TIPOS DE RESERVAS
// ==========================================

export type EstadoReserva =
  | "ACTIVA"
  | "VENCIDA"
  | "CANCELADA"
  | "CONCRETADA";

export interface CompradorReserva {
  id: string;
  nombres: string;
  apellidos: string;
  telefono: string;
  email: string;
  estado: string;
}

export interface ReservaAdministrativa {
  id: string;
  comprador: CompradorReserva;
  fechaReserva: string;
  fechaVencimiento: string;
  estado: EstadoReserva;
  observacion: string;
  totalAnimales: number;
}

export interface AnimalReservado {
  id: string;
  codigo: string;
  nombreIdentificador: string;
  raza: string;
  sexo: string;
  precio: string;
  estado: string;
  publicado: boolean;
  loteActual: string | null;
}

export interface DetalleReservaAdministrativa {
  reserva: ReservaAdministrativa;
  animales: AnimalReservado[];
}

export interface CrearReservaDatos {
  compradorId: number;
  ganadoIds: number[];
  fechaVencimiento: string;
  observacion?: string;
}

export interface CancelarReservaDatos {
  reservaId: number;
  motivo?: string;
}

export interface GestionReservaResultado {
  exito: boolean;
  mensaje: string;
  reservaId: number | null;
}

interface RespuestaGraphQL<T> {
  data?: T | null;
  errors?: Array<{ message: string }>;
}

// ==========================================
// SEGURIDAD CSRF
// ==========================================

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
      `No se pudo preparar CSRF: ${respuesta.status}`
    );
  }

  const token = obtenerCookie("csrftoken");

  if (!token) {
    throw new Error(
      "No se encontró el token de seguridad CSRF."
    );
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
// LISTAR RESERVAS
// ==========================================

export async function obtenerReservasAdministrativas(
  signal?: AbortSignal
): Promise<ReservaAdministrativa[]> {
  const consulta = `
    query {
      reservasAdministrativas {
        id
        fechaReserva
        fechaVencimiento
        estado
        observacion
        totalAnimales
        comprador {
          id
          nombres
          apellidos
          telefono
          email
          estado
        }
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    reservasAdministrativas: ReservaAdministrativa[];
  }>(consulta, undefined, signal);

  return resultado.reservasAdministrativas;
}

// ==========================================
// DETALLE DE RESERVA
// ==========================================

export async function obtenerDetalleReserva(
  reservaId: number,
  signal?: AbortSignal
): Promise<DetalleReservaAdministrativa | null> {
  if (!Number.isSafeInteger(reservaId) || reservaId <= 0) {
    throw new Error("El ID de la reserva no es válido.");
  }

  const consulta = `
    query DetalleReserva($reservaId: Int!) {
      detalleReservaAdministrativa(
        reservaId: $reservaId
      ) {
        reserva {
          id
          fechaReserva
          fechaVencimiento
          estado
          observacion
          totalAnimales
          comprador {
            id
            nombres
            apellidos
            telefono
            email
            estado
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
          publicado
          loteActual
        }
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    detalleReservaAdministrativa:
      DetalleReservaAdministrativa | null;
  }>(
    consulta,
    { reservaId },
    signal
  );

  return resultado.detalleReservaAdministrativa;
}

// ==========================================
// REGISTRAR RESERVA
// ==========================================

export async function crearReservaAdministrativa(
  datos: CrearReservaDatos
): Promise<GestionReservaResultado> {
  const mutacion = `
    mutation CrearReserva(
      $datos: RegistroReservaAdministrativaInput!
    ) {
      crearReservaAdministrativa(datos: $datos) {
        exito
        mensaje
        reservaId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    crearReservaAdministrativa: GestionReservaResultado;
  }>(
    mutacion,
    { datos }
  );

  return resultado.crearReservaAdministrativa;
}

// ==========================================
// CANCELAR RESERVA
// ==========================================

export async function cancelarReservaAdministrativa(
  datos: CancelarReservaDatos
): Promise<GestionReservaResultado> {
  const mutacion = `
    mutation CancelarReserva(
      $datos: CancelarReservaAdministrativaInput!
    ) {
      cancelarReservaAdministrativa(datos: $datos) {
        exito
        mensaje
        reservaId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    cancelarReservaAdministrativa: GestionReservaResultado;
  }>(
    mutacion,
    { datos }
  );

  return resultado.cancelarReservaAdministrativa;
}
