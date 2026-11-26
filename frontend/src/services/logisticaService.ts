const API_BASE = "";

export type EstadoRuta = "ACTIVA" | "INACTIVA";

export interface RutaLogistica {
  id: string;
  origen: string;
  destino: string;
  distanciaKm: string;
  estado: EstadoRuta;
}

export interface DatosRuta {
  origen: string;
  destino: string;
  distanciaKm: string;
  estado: EstadoRuta;
}

interface ResultadoRuta {
  exito: boolean;
  mensaje: string;
  ruta: RutaLogistica | null;
}

interface RespuestaGraphQL<T> {
  data?: T | null;
  errors?: Array<{ message: string }>;
}

function obtenerCookie(nombre: string): string {
  for (const cookie of document.cookie.split(";")) {
    const [clave, ...partes] = cookie.trim().split("=");

    if (clave === nombre) {
      return decodeURIComponent(partes.join("="));
    }
  }

  return "";
}

async function ejecutarGraphQL<T>(
  query: string,
  variables?: Record<string, unknown>,
  signal?: AbortSignal
): Promise<T> {
  const csrf = await fetch(`${API_BASE}/api/auth/csrf/`, {
    credentials: "include",
    signal,
  });

  if (!csrf.ok) {
    throw new Error("No se pudo preparar la protección CSRF.");
  }

  const token = obtenerCookie("csrftoken");

  if (!token) {
    throw new Error("No se encontró el token CSRF.");
  }

  const respuesta = await fetch(`${API_BASE}/graphql/`, {
    method: "POST",
    credentials: "include",
    signal,
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": token,
    },
    body: JSON.stringify({
      query,
      variables: variables ?? {},
    }),
  });

  if (!respuesta.ok) {
    throw new Error(`Error del servidor: ${respuesta.status}`);
  }

  const resultado =
    (await respuesta.json()) as RespuestaGraphQL<T>;

  if (resultado.errors?.length) {
    throw new Error(resultado.errors[0].message);
  }

  if (!resultado.data) {
    throw new Error("GraphQL no devolvió información.");
  }

  return resultado.data;
}

const CAMPOS_RUTA = `
  id
  origen
  destino
  distanciaKm
  estado
`;

export async function obtenerRutas(
  signal?: AbortSignal
): Promise<RutaLogistica[]> {
  const data = await ejecutarGraphQL<{
    rutas: RutaLogistica[];
  }>(
    `query {
      rutas {
        ${CAMPOS_RUTA}
      }
    }`,
    undefined,
    signal
  );

  return data.rutas;
}

export async function registrarRuta(
  datos: DatosRuta
): Promise<ResultadoRuta> {
  const data = await ejecutarGraphQL<{
    registrarRuta: ResultadoRuta;
  }>(
    `mutation RegistrarRuta(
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
          ${CAMPOS_RUTA}
        }
      }
    }`,
    {
      origen: datos.origen,
      destino: datos.destino,
      distanciaKm: datos.distanciaKm,
    }
  );

  return data.registrarRuta;
}

export async function actualizarRuta(
  id: string,
  datos: DatosRuta
): Promise<ResultadoRuta> {
  const data = await ejecutarGraphQL<{
    actualizarRuta: ResultadoRuta;
  }>(
    `mutation ActualizarRuta(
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
          ${CAMPOS_RUTA}
        }
      }
    }`,
    {
      rutaId: id,
      origen: datos.origen,
      destino: datos.destino,
      distanciaKm: datos.distanciaKm,
      estado: datos.estado,
    }
  );

  return data.actualizarRuta;
}