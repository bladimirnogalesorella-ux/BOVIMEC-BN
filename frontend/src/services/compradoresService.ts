
const API_BASE = "";

// ==========================================
// TIPOS DE COMPRADORES
// ==========================================

export type EstadoComprador = "ACTIVO" | "INACTIVO";

export interface CompradorAdministrativo {
  id: string;
  nombres: string;
  apellidos: string;
  ciNit: string | null;
  telefono: string;
  email: string;
  direccion: string;
  estado: EstadoComprador;
  fechaRegistro: string;
}

export interface RegistroCompradorDatos {
  nombres: string;
  apellidos: string;
  telefono: string;
  ciNit?: string | null;
  email?: string;
  direccion?: string;
  estado?: EstadoComprador;
}

export interface EditarCompradorDatos
  extends RegistroCompradorDatos {
  compradorId: number;
}

export interface CompradorResultado {
  exito: boolean;
  mensaje: string;
  compradorId: number | null;
}

interface RespuestaGraphQL<T> {
  data?: T | null;
  errors?: Array<{
    message: string;
  }>;
}

// ==========================================
// OBTENER COOKIE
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

// ==========================================
// PREPARAR CSRF
// ==========================================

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
// EJECUTAR GRAPHQL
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
// LISTAR COMPRADORES
// ==========================================

export async function obtenerCompradoresAdministrativos(
  signal?: AbortSignal
): Promise<CompradorAdministrativo[]> {
  const consulta = `
    query {
      compradoresAdministrativos {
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
  `;

  const resultado = await ejecutarGraphQL<{
    compradoresAdministrativos: CompradorAdministrativo[];
  }>(
    consulta,
    undefined,
    signal
  );

  return resultado.compradoresAdministrativos;
}

// ==========================================
// CONSULTAR DETALLE DE UN COMPRADOR
// ==========================================

export async function obtenerDetalleComprador(
  compradorId: number,
  signal?: AbortSignal
): Promise<CompradorAdministrativo | null> {
  const consulta = `
    query DetalleComprador($compradorId: Int!) {
      detalleCompradorAdministrativo(
        compradorId: $compradorId
      ) {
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
  `;

  const resultado = await ejecutarGraphQL<{
    detalleCompradorAdministrativo:
      CompradorAdministrativo | null;
  }>(
    consulta,
    { compradorId },
    signal
  );

  return resultado.detalleCompradorAdministrativo;
}

// ==========================================
// REGISTRAR COMPRADOR
// ==========================================

export async function crearComprador(
  datos: RegistroCompradorDatos
): Promise<CompradorResultado> {
  const mutacion = `
    mutation CrearComprador($datos: RegistroCompradorInput!) {
      crearComprador(datos: $datos) {
        exito
        mensaje
        compradorId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    crearComprador: CompradorResultado;
  }>(
    mutacion,
    { datos }
  );

  if (!resultado.crearComprador) {
    throw new Error(
      "El servidor no devolvió el resultado del registro."
    );
  }

  return resultado.crearComprador;
}

// ==========================================
// EDITAR COMPRADOR
// ==========================================

export async function actualizarComprador(
  datos: EditarCompradorDatos
): Promise<CompradorResultado> {
  const mutacion = `
    mutation ActualizarComprador($datos: EditarCompradorInput!) {
      actualizarComprador(datos: $datos) {
        exito
        mensaje
        compradorId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    actualizarComprador: CompradorResultado;
  }>(
    mutacion,
    { datos }
  );

  if (!resultado.actualizarComprador) {
    throw new Error(
      "El servidor no devolvió el resultado de la edición."
    );
  }

  return resultado.actualizarComprador;
}
