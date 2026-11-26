
const API_BASE = "";

// ==========================================
// TIPOS
// ==========================================

export interface ProveedorGanado {
  id: string;
  nombre: string;
  numeroDocumento: string | null;
  telefono: string;
  direccion: string;
  activo: boolean;
}

export interface NuevoProveedorGanado {
  nombre: string;
  numeroDocumento: string | null;
  telefono: string;
  direccion: string;
}

export interface DetalleCompraGanado {
  id: string;
  ganadoId: string;
  precioCompra: string;
}

export interface CompraGanado {
  id: string;
  proveedorId: string;
  proveedorNombre: string;
  fechaCompra: string;
  observaciones: string;
  total: string;
  detalles: DetalleCompraGanado[];
}

export interface NuevaCompraGanado {
  proveedorId: string;
  fechaCompra: string;
  observaciones: string;
  detalles: {
    ganadoId: string;
    precioCompra: string;
  }[];
}

interface ResultadoProveedor {
  exito: boolean;
  mensaje: string;
  proveedor: ProveedorGanado | null;
}

interface ResultadoCompra {
  exito: boolean;
  mensaje: string;
  compra: CompraGanado | null;
}

interface RespuestaGraphQL<T> {
  data?: T | null;
  errors?: { message: string }[];
}

// ==========================================
// CLIENTE GRAPHQL
// ==========================================

function obtenerCookie(nombre: string): string {
  const cookies = document.cookie.split(";");

  for (const cookie of cookies) {
    const [clave, ...valor] =
      cookie.trim().split("=");

    if (clave === nombre) {
      return decodeURIComponent(valor.join("="));
    }
  }

  return "";
}

async function graphql<T>(
  consulta: string,
  variables: Record<string, unknown> = {},
  signal?: AbortSignal
): Promise<T> {
  const csrf = await fetch(
    `${API_BASE}/api/auth/csrf/`,
    {
      method: "GET",
      credentials: "include",
      signal,
    }
  );

  if (!csrf.ok) {
    throw new Error(
      `Error al preparar CSRF: ${csrf.status}`
    );
  }

  const token = obtenerCookie("csrftoken");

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

// ==========================================
// LISTAR PROVEEDORES
// ==========================================

export async function listarProveedoresGanado(
  signal?: AbortSignal
): Promise<ProveedorGanado[]> {
  const datos = await graphql<{
    proveedoresGanado: ProveedorGanado[];
  }>(
    `
    query {
      proveedoresGanado {
        id
        nombre
        numeroDocumento
        telefono
        direccion
        activo
      }
    }
    `,
    {},
    signal
  );

  return datos.proveedoresGanado;
}

// ==========================================
// REGISTRAR PROVEEDOR
// ==========================================

export async function crearProveedorGanado(
  proveedor: NuevoProveedorGanado
): Promise<ResultadoProveedor> {
  const datos = await graphql<{
    registrarProveedorGanado: ResultadoProveedor;
  }>(
    `
    mutation RegistrarProveedor(
      $datos: NuevoProveedorGanadoInput!
    ) {
      registrarProveedorGanado(datos: $datos) {
        exito
        mensaje
        proveedor {
          id
          nombre
          numeroDocumento
          telefono
          direccion
          activo
        }
      }
    }
    `,
    { datos: proveedor }
  );

  return datos.registrarProveedorGanado;
}

// ==========================================
// LISTAR COMPRAS
// ==========================================

export async function listarComprasGanado(
  signal?: AbortSignal
): Promise<CompraGanado[]> {
  const datos = await graphql<{
    comprasGanado: CompraGanado[];
  }>(
    `
    query {
      comprasGanado {
        id
        proveedorId
        proveedorNombre
        fechaCompra
        observaciones
        total
        detalles {
          id
          ganadoId
          precioCompra
        }
      }
    }
    `,
    {},
    signal
  );

  return datos.comprasGanado;
}

// ==========================================
// REGISTRAR COMPRA COMPLETA
// ==========================================

export async function crearCompraGanado(
  compra: NuevaCompraGanado
): Promise<ResultadoCompra> {
  const datos = await graphql<{
    registrarCompraGanado: ResultadoCompra;
  }>(
    `
    mutation RegistrarCompra(
      $datos: NuevaCompraGanadoInput!
    ) {
      registrarCompraGanado(datos: $datos) {
        exito
        mensaje
        compra {
          id
          proveedorId
          proveedorNombre
          fechaCompra
          observaciones
          total
          detalles {
            id
            ganadoId
            precioCompra
          }
        }
      }
    }
    `,
    { datos: compra }
  );

  return datos.registrarCompraGanado;
}
