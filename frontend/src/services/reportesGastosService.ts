
const API_BASE = "";

// ==========================================
// TIPOS DEL REPORTE
// ==========================================

export interface ResumenCategoriaGasto {
  categoriaId: string;
  categoriaNombre: string;
  cantidadGastos: number;
  montoTotal: string;
}

export interface ResumenGastosMensual {
  anio: number;
  mes: number;
  cantidadGastos: number;
  montoTotal: string;
  montoAsignado: string;
  montoSinAsignar: string;
  categorias: ResumenCategoriaGasto[];
}

interface RespuestaGraphQL<T> {
  data?: T | null;
  errors?: Array<{ message: string }>;
}

// ==========================================
// TOKEN CSRF
// ==========================================

function leerCookie(nombre: string): string {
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
// CONSULTAR EL REPORTE MENSUAL
// ==========================================

export async function obtenerReporteGastosMensual(
  anio: number,
  mes: number,
  signal?: AbortSignal
): Promise<ResumenGastosMensual> {
  if (
    !Number.isInteger(anio) ||
    anio < 1 ||
    anio > 9999 ||
    !Number.isInteger(mes) ||
    mes < 1 ||
    mes > 12
  ) {
    throw new Error("El período solicitado no es válido.");
  }

  // Preparar la sesión y el token CSRF.
  const respuestaCSRF = await fetch(
    `${API_BASE}/api/auth/csrf/`,
    {
      method: "GET",
      credentials: "include",
      signal,
    }
  );

  if (!respuestaCSRF.ok) {
    throw new Error(
      `No se pudo preparar la sesión (${respuestaCSRF.status}).`
    );
  }

  const token = leerCookie("csrftoken");

  if (!token) {
    throw new Error(
      "No se encontró el token CSRF. Verifica tu sesión."
    );
  }

  const consulta = `
    query ReporteGastosMensual($anio: Int!, $mes: Int!) {
      resumenGastosMensual(anio: $anio, mes: $mes) {
        anio
        mes
        cantidadGastos
        montoTotal
        montoAsignado
        montoSinAsignar
        categorias {
          categoriaId
          categoriaNombre
          cantidadGastos
          montoTotal
        }
      }
    }
  `;

  const respuesta = await fetch(
    `${API_BASE}/graphql/`,
    {
      method: "POST",
      credentials: "include",
      signal,
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": token,
      },
      body: JSON.stringify({
        query: consulta,
        variables: {
          anio,
          mes,
        },
      }),
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      `Error del servidor: HTTP ${respuesta.status}.`
    );
  }

  const resultado =
    (await respuesta.json()) as RespuestaGraphQL<{
      resumenGastosMensual: ResumenGastosMensual;
    }>;

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors
        .map((error) => error.message)
        .join(" | ")
    );
  }

  if (!resultado.data?.resumenGastosMensual) {
    throw new Error(
      "No se recibieron los datos del reporte mensual."
    );
  }

  return resultado.data.resumenGastosMensual;
}
