
const API_BASE = "";

// ==========================================
// BOVIMEC - TIPOS DE VENTAS
// ==========================================

export type EstadoVenta =
  | "PENDIENTE"
  | "CONFIRMADA"
  | "CANCELADA";

export interface CompradorVenta {
  id: string;
  nombres: string;
  apellidos: string;
  telefono: string;
  email: string;
  estado: string;
}

export interface VentaAdministrativa {
  id: string;
  numeroVenta: string;
  comprador: CompradorVenta;
  fecha: string;
  total: string;
  estado: EstadoVenta;
  observacion: string;
  totalAnimales: number;
}

export interface AnimalVenta {
  id: string;
  codigo: string;
  nombreIdentificador: string;
  raza: string;
  precioVenta: string;
  estado: string;
}

export interface DetalleVentaAdministrativa {
  venta: VentaAdministrativa;
  animales: AnimalVenta[];
}

export interface DetalleVentaDatos {
  ganadoId: number;
  precioVenta: string;
}

export interface RegistrarVentaDatos {
  compradorId: number;
  detalles: DetalleVentaDatos[];
  observacion?: string;
}

export interface CancelarVentaDatos {
  ventaId: number;
  motivo?: string;
}

export interface GestionVentaResultado {
  exito: boolean;
  mensaje: string;
  ventaId: number | null;
}

interface RespuestaGraphQL<T> {
  data?: T | null;
  errors?: Array<{
    message: string;
  }>;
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
// LISTAR VENTAS ADMINISTRATIVAS
// ==========================================

export async function obtenerVentasAdministrativas(
  signal?: AbortSignal
): Promise<VentaAdministrativa[]> {
  const consulta = `
    query {
      ventasAdministrativas {
        id
        numeroVenta
        fecha
        total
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
    ventasAdministrativas: VentaAdministrativa[];
  }>(
    consulta,
    undefined,
    signal
  );

  return resultado.ventasAdministrativas;
}

// ==========================================
// CONSULTAR DETALLE DE VENTA
// ==========================================

export async function obtenerDetalleVenta(
  ventaId: number,
  signal?: AbortSignal
): Promise<DetalleVentaAdministrativa | null> {
  if (
    !Number.isSafeInteger(ventaId) ||
    ventaId <= 0
  ) {
    throw new Error(
      "El identificador de la venta no es válido."
    );
  }

  const consulta = `
    query DetalleVenta($ventaId: Int!) {
      detalleVentaAdministrativa(
        ventaId: $ventaId
      ) {
        venta {
          id
          numeroVenta
          fecha
          total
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
          precioVenta
          estado
        }
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    detalleVentaAdministrativa:
      DetalleVentaAdministrativa | null;
  }>(
    consulta,
    { ventaId },
    signal
  );

  return resultado.detalleVentaAdministrativa;
}

// ==========================================
// REGISTRAR VENTA PENDIENTE
// ==========================================

export async function registrarVentaPendiente(
  datos: RegistrarVentaDatos
): Promise<GestionVentaResultado> {
  const mutacion = `
    mutation RegistrarVenta(
      $datos: RegistrarVentaInput!
    ) {
      registrarVentaPendiente(datos: $datos) {
        exito
        mensaje
        ventaId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    registrarVentaPendiente: GestionVentaResultado;
  }>(
    mutacion,
    { datos }
  );

  return resultado.registrarVentaPendiente;
}

// ==========================================
// CONFIRMAR VENTA
// ==========================================

export async function confirmarVentaAdministrativa(
  ventaId: number
): Promise<GestionVentaResultado> {
  const mutacion = `
    mutation ConfirmarVenta($ventaId: Int!) {
      confirmarVentaAdministrativa(
        ventaId: $ventaId
      ) {
        exito
        mensaje
        ventaId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    confirmarVentaAdministrativa: GestionVentaResultado;
  }>(
    mutacion,
    { ventaId }
  );

  return resultado.confirmarVentaAdministrativa;
}

// ==========================================
// CANCELAR VENTA PENDIENTE
// ==========================================

export async function cancelarVentaAdministrativa(
  datos: CancelarVentaDatos
): Promise<GestionVentaResultado> {
  const mutacion = `
    mutation CancelarVenta(
      $datos: CancelarVentaInput!
    ) {
      cancelarVentaAdministrativa(datos: $datos) {
        exito
        mensaje
        ventaId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    cancelarVentaAdministrativa: GestionVentaResultado;
  }>(
    mutacion,
    { datos }
  );

  return resultado.cancelarVentaAdministrativa;
}

// ==========================================
// BOVIMEC - VENTAS DESDE RESERVAS
// ==========================================

export interface RegistrarVentaReservadaDatos {
  reservaId: number;
  detalles: DetalleVentaDatos[];
  observacion?: string;
}

export async function registrarVentaReservada(
  datos: RegistrarVentaReservadaDatos
): Promise<GestionVentaResultado> {
  if (
    !Number.isSafeInteger(datos.reservaId) ||
    datos.reservaId <= 0
  ) {
    throw new Error(
      "El identificador de la reserva no es válido."
    );
  }

  if (!Array.isArray(datos.detalles) || datos.detalles.length === 0) {
    throw new Error(
      "Debe seleccionar al menos un animal de la reserva."
    );
  }

  const mutacion = `
    mutation RegistrarVentaReservada(
      $datos: RegistrarVentaReservadaInput!
    ) {
      registrarVentaReservada(datos: $datos) {
        exito
        mensaje
        ventaId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    registrarVentaReservada: GestionVentaResultado;
  }>(
    mutacion,
    { datos }
  );

  return resultado.registrarVentaReservada;
}

//
// ==========================================
// BOVIMEC - VENTAS POR LOTES
// ==========================================
//

export interface RegistrarVentaLoteDatos {
  loteId: number;
  compradorId: number;
  ganadoIds?: number[] | null;
  precioTotalNegociado?: string | null;
  observacion?: string;
}

export async function registrarVentaLotePendiente(
  datos: RegistrarVentaLoteDatos
): Promise<GestionVentaResultado> {

  // Validar identificador del lote.
  if (
    !Number.isSafeInteger(datos.loteId) ||
    datos.loteId <= 0
  ) {
    throw new Error(
      "Debe seleccionar un lote válido."
    );
  }

  // Validar identificador del comprador.
  if (
    !Number.isSafeInteger(datos.compradorId) ||
    datos.compradorId <= 0
  ) {
    throw new Error(
      "Debe seleccionar un comprador válido."
    );
  }

  // Si se proporcionan animales, validar sus IDs.
  if (datos.ganadoIds != null) {

    if (
      !Array.isArray(datos.ganadoIds) ||
      datos.ganadoIds.length === 0
    ) {
      throw new Error(
        "Debe seleccionar al menos un animal."
      );
    }

    if (
      datos.ganadoIds.some(
        (id) => !Number.isSafeInteger(id) || id <= 0
      )
    ) {
      throw new Error(
        "La selección de animales no es válida."
      );
    }

    if (
      new Set(datos.ganadoIds).size !==
      datos.ganadoIds.length
    ) {
      throw new Error(
        "No puede seleccionar el mismo animal dos veces."
      );
    }
  }

  // Validar precio negociado, cuando corresponda.
  if (datos.precioTotalNegociado != null) {

    const precio = datos.precioTotalNegociado.trim();

    if (
      !/^\d+(\.\d{1,2})?$/.test(precio) ||
      !Number.isFinite(Number(precio)) ||
      Number(precio) > 999999999999.99
    ) {
      throw new Error(
        "El precio negociado debe ser no negativo " +
        "y admitir máximo dos decimales."
      );
    }
  }

  // ======================================
  // MUTACIÓN GRAPHQL
  // ======================================

  const mutacion = `
    mutation RegistrarVentaLote(
      $datos: RegistrarVentaLoteInput!
    ) {
      registrarVentaLotePendiente(
        datos: $datos
      ) {
        exito
        mensaje
        ventaId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    registrarVentaLotePendiente: GestionVentaResultado;
  }>(
    mutacion,
    {
      datos: {
        loteId: datos.loteId,
        compradorId: datos.compradorId,
        ganadoIds: datos.ganadoIds ?? null,
        precioTotalNegociado:
          datos.precioTotalNegociado ?? null,
        observacion: datos.observacion ?? "",
      },
    }
  );

  return resultado.registrarVentaLotePendiente;
}
