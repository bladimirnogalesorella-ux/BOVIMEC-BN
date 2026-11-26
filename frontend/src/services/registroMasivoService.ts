
const API_URL = "/graphql/";

export interface AnimalMasivoInput {
  codigo: string;
  nombreIdentificador: string;
  razaId: number;
  sexo: "MACHO" | "HEMBRA";
  precio: string;
  fechaNacimiento: string | null;
}

export interface ResultadoRegistroMasivo {
  exito: boolean;
  mensaje: string;
  totalAnimales: number;
  codigos: string[];
}

interface RespuestaGraphQL {
  data?: {
    registrarGanadoMasivo: ResultadoRegistroMasivo;
  } | null;
  errors?: Array<{ message: string }>;
}

const MUTACION = `
  mutation RegistrarGanadoMasivo(
    $loteId: Int!
    $animales: [AnimalRegistroMasivoInput!]!
    $publicado: Boolean!
  ) {
    registrarGanadoMasivo(
      loteId: $loteId
      animales: $animales
      publicado: $publicado
    ) {
      exito
      mensaje
      totalAnimales
      codigos
    }
  }
`;

function obtenerCookie(nombre: string): string | null {
  for (const cookie of document.cookie.split(";")) {
    const [clave, ...partes] = cookie.trim().split("=");

    if (clave === nombre) {
      return decodeURIComponent(partes.join("="));
    }
  }

  return null;
}

async function obtenerCsrf(): Promise<string> {
  const respuesta = await fetch(
    "/api/auth/csrf/",
    {
      method: "GET",
      credentials: "include",
    }
  );

  if (!respuesta.ok) {
    throw new Error("No se pudo preparar la sesión.");
  }

  const token = obtenerCookie("csrftoken");

  if (!token) {
    throw new Error("No se encontró el token CSRF.");
  }

  return token;
}

export async function registrarGanadoMasivo(
  loteId: number,
  animales: AnimalMasivoInput[]
): Promise<ResultadoRegistroMasivo> {
  if (!Number.isSafeInteger(loteId) || loteId <= 0) {
    throw new Error("El lote no es válido.");
  }

  if (!animales.length) {
    throw new Error("Debes agregar al menos un animal.");
  }

  const csrf = await obtenerCsrf();

  const respuesta = await fetch(API_URL, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrf,
    },
    body: JSON.stringify({
      query: MUTACION,
      variables: {
        loteId,
        animales,
        publicado: false,
      },
    }),
  });

  if (!respuesta.ok) {
    throw new Error(
      `Error HTTP ${respuesta.status} al registrar el ganado.`
    );
  }

  const resultado: RespuestaGraphQL =
    await respuesta.json();

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors.map((e) => e.message).join(" | ")
    );
  }

  const registro = resultado.data?.registrarGanadoMasivo;

  if (!registro) {
    throw new Error(
      "El servidor no devolvió el resultado del registro."
    );
  }

  return registro;
}
