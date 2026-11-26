
const API_BASE = "";

export interface CategoriaGasto {
  id: string;
  nombre: string;
  descripcion: string;
  activo: boolean;
}

export interface AnimalGasto {
  id: string;
  codigo: string;
  nombreIdentificador: string | null;
}

export interface DistribucionGasto {
  id: string;
  ganadoId: string | null;
  loteId: string | null;
  montoAsignado: string;
}

export interface GastoOperativo {
  id: string;
  categoriaId: string;
  categoriaNombre: string;
  fechaGasto: string;
  concepto: string;
  descripcion: string;
  monto: string;
  montoAsignado: string;
  montoSinAsignar: string;
  distribuciones: DistribucionGasto[];
}

export interface DistribucionGastoEntrada {
  ganadoId?: string | null;
  loteId?: string | null;
  montoAsignado: string;
}

export interface AdquisicionCabezasEntrada {
  loteId: string;
  tipo: "INICIAL" | "ADICIONAL";
  cantidad: number;
  precioUnitario: string;
  proveedorId?: string | null;
}

export interface NuevoGastoOperativo {
  categoriaId: string;
  fechaGasto: string;
  concepto: string;
  descripcion: string;
  monto: string;
  distribuciones: DistribucionGastoEntrada[];
  adquisicion?: AdquisicionCabezasEntrada | null;
}

interface ResultadoCategoria {
  exito: boolean;
  mensaje: string;
  categoria: CategoriaGasto | null;
}

interface ResultadoGasto {
  exito: boolean;
  mensaje: string;
  gasto: GastoOperativo | null;
}

interface RespuestaGraphQL<T> {
  data?: T | null;
  errors?: Array<{ message: string }>;
}

// =========================================
// CLIENTE GRAPHQL
// =========================================

function leerCookie(nombre: string): string {
  const encontrada = document.cookie
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${nombre}=`));

  if (!encontrada) return "";

  return decodeURIComponent(
    encontrada.substring(nombre.length + 1)
  );
}

async function ejecutarGraphQL<T>(
  consulta: string,
  variables: Record<string, unknown> = {},
  signal?: AbortSignal
): Promise<T> {
  // Mantiene el mismo flujo de sesión y CSRF
  // utilizado en compras de ganado.
  const csrfRespuesta = await fetch(
    `${API_BASE}/api/auth/csrf/`,
    {
      method: "GET",
      credentials: "include",
      signal,
    }
  );

  if (!csrfRespuesta.ok) {
    throw new Error(
      `No se pudo preparar CSRF (${csrfRespuesta.status}).`
    );
  }

  const token = leerCookie("csrftoken");

  if (!token) {
    throw new Error("No se encontró el token CSRF.");
  }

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
        variables,
      }),
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      `Error HTTP ${respuesta.status} al consultar GraphQL.`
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

// =========================================
// CONSULTAR CATEGORÍAS
// =========================================

export async function listarCategoriasGasto(
  signal?: AbortSignal
): Promise<CategoriaGasto[]> {
  const datos = await ejecutarGraphQL<{
    categoriasGasto: CategoriaGasto[];
  }>(
    `
      query {
        categoriasGasto {
          id
          nombre
          descripcion
          activo
        }
      }
    `,
    {},
    signal
  );

  return datos.categoriasGasto;
}

// =========================================
// CONSULTAR GASTOS
// =========================================

export async function listarGastosOperativos(
  signal?: AbortSignal
): Promise<GastoOperativo[]> {
  const datos = await ejecutarGraphQL<{
    gastosOperativos: GastoOperativo[];
  }>(
    `
      query {
        gastosOperativos {
          id
          categoriaId
          categoriaNombre
          fechaGasto
          concepto
          descripcion
          monto
          montoAsignado
          montoSinAsignar
          distribuciones {
            id
            ganadoId
            loteId
            montoAsignado
          }
        }
      }
    `,
    {},
    signal
  );

  return datos.gastosOperativos;
}

// =========================================
// CONSULTAR ANIMALES ADMINISTRATIVOS
// =========================================

export async function listarAnimalesGastos(
  signal?: AbortSignal
): Promise<AnimalGasto[]> {
  const datos = await ejecutarGraphQL<{
    ganadoAdministrativo: AnimalGasto[];
  }>(
    `
      query {
        ganadoAdministrativo {
          id
          codigo
          nombreIdentificador
        }
      }
    `,
    {},
    signal
  );

  return datos.ganadoAdministrativo;
}

// =========================================
// REGISTRAR CATEGORÍA
// =========================================

export async function registrarCategoriaGasto(
  nombre: string,
  descripcion: string
): Promise<ResultadoCategoria> {
  const datos = await ejecutarGraphQL<{
    registrarCategoriaGasto: ResultadoCategoria;
  }>(
    `
      mutation CrearCategoria(
        $datos: NuevaCategoriaGastoInput!
      ) {
        registrarCategoriaGasto(datos: $datos) {
          exito
          mensaje
          categoria {
            id
            nombre
            descripcion
            activo
          }
        }
      }
    `,
    {
      datos: {
        nombre,
        descripcion,
      },
    }
  );

  return datos.registrarCategoriaGasto;
}

// =========================================
// REGISTRAR GASTO
// =========================================

export async function registrarGastoOperativo(
  gasto: NuevoGastoOperativo
): Promise<ResultadoGasto> {
  const datos = await ejecutarGraphQL<{
    registrarGastoOperativo: ResultadoGasto;
  }>(
    `
      mutation CrearGasto(
        $datos: NuevoGastoOperativoInput!
      ) {
        registrarGastoOperativo(datos: $datos) {
          exito
          mensaje
          gasto {
            id
            concepto
            monto
            montoAsignado
            montoSinAsignar
          }
        }
      }
    `,
    { datos: gasto }
  );

  return datos.registrarGastoOperativo;
}

// =========================================
// REEMPLAZAR DISTRIBUCIONES
// =========================================

export async function reemplazarDistribucionesGasto(
  gastoId: string,
  distribuciones: DistribucionGastoEntrada[]
): Promise<ResultadoGasto> {
  const datos = await ejecutarGraphQL<{
    reemplazarDistribucionesGasto: ResultadoGasto;
  }>(
    `
      mutation ActualizarDistribuciones(
        $gastoId: ID!
        $distribuciones: [DistribucionGastoInput!]!
      ) {
        reemplazarDistribucionesGasto(
          gastoId: $gastoId
          distribuciones: $distribuciones
        ) {
          exito
          mensaje
          gasto {
            id
            concepto
            monto
            montoAsignado
            montoSinAsignar
          }
        }
      }
    `,
    {
      gastoId,
      distribuciones,
    }
  );

  return datos.reemplazarDistribucionesGasto;
}
