
const API_BASE = "";

// ==========================================
// TIPOS DE LOTES
// ==========================================

export interface LoteAdministrativo {
  cantidadInicial: number;
  machosIniciales: number;
  hembrasIniciales: number;
  fechaInicio: string | null;
  archivadoEn: string | null;
  id: string;
  codigo: string;
  nombre: string;
  descripcion: string;
  estado: string;
  totalAnimales: number;
  fechaCreacion: string;
}

// ==========================================
// TIPOS DE ANIMALES ASIGNADOS A UN LOTE
// ==========================================

export interface AnimalDeLote {
  id: string;
  codigo: string;
  nombreIdentificador: string;
  raza: string;
  sexo: string;
  fechaNacimiento: string | null;
  precio: string;
  estado: string;
  publicado: boolean;
  loteActual: string | null;
  fechaRegistro: string;
}

export interface DetalleLoteAdministrativo {
  lote: LoteAdministrativo;
  animales: AnimalDeLote[];
}

// ==========================================
// TIPOS PARA CREAR LOTES
// ==========================================

export interface RegistroLoteDatos {
  codigo: string;
  nombre: string;
  descripcion: string;
  estado: "ACTIVO" | "INACTIVO";
}

export interface RegistroLoteResultado {
  exito: boolean;
  mensaje: string;
  loteId: number | null;
}

// ==========================================
// TIPOS PARA EDITAR LOTES
// ==========================================

export interface EditarLoteDatos {
  loteId: number;
  nombre: string;
  descripcion: string;
  estado: "ACTIVO" | "INACTIVO";
  machosIniciales?: number;
  hembrasIniciales?: number;
}

export interface EditarLoteResultado {
  exito: boolean;
  mensaje: string;
  loteId: number | null;
}

// ==========================================
// RESPUESTAS GRAPHQL
// ==========================================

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
// PREPARAR SEGURIDAD CSRF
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
      `No se pudo preparar la seguridad CSRF: ${respuesta.status}`
    );
  }

  return obtenerCookie("csrftoken");
}

// ==========================================
// EJECUTAR CONSULTAS Y MUTACIONES GRAPHQL
// ==========================================

export async function ejecutarGraphQL<T>(
  consulta: string,
  variables?: Record<string, unknown>,
  signal?: AbortSignal
): Promise<T> {
  const csrfToken = await prepararCsrf(signal);

  if (!csrfToken) {
    throw new Error(
      "No se encontró el token CSRF. Comprueba la configuración de Django."
    );
  }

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
    throw new Error(
      resultado.errors[0].message
    );
  }

  if (!resultado.data) {
    throw new Error(
      "El servidor no devolvió información GraphQL."
    );
  }

  return resultado.data;
}

// ==========================================
// OBTENER LISTADO ADMINISTRATIVO DE LOTES
// ==========================================

export async function obtenerLotesAdministrativos(
  signal?: AbortSignal
): Promise<LoteAdministrativo[]> {
  // Consulta principal de lotes.
  // totalAnimales son fichas individuales;
  // cantidadInicial son cabezas declaradas.

  const consulta = `
    query {
      lotesAdministrativos {
        id
        codigo
        nombre
        descripcion
        estado
        cantidadInicial
        machosIniciales
        hembrasIniciales
        fechaInicio
        archivadoEn
        totalAnimales
        fechaCreacion
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    lotesAdministrativos: LoteAdministrativo[];
  }>(consulta, undefined, signal);

  if (!Array.isArray(resultado.lotesAdministrativos)) {
    throw new Error(
      "Django no devolvió el listado de lotes."
    );
  }

  const lotes = resultado.lotesAdministrativos;

  // Verificar los lotes que llegan sin cantidad inicial,
  // aunque pueden tener animales declarados en PostgreSQL.

  const porVerificar = lotes.filter(
    (lote) =>
      (lote.cantidadInicial === 0 ||
        lote.cantidadInicial == null) &&
      /^\d+$/.test(String(lote.id))
  );

  if (porVerificar.length === 0) {
    return lotes;
  }

  // Consultar los conteos de todos esos lotes
  // mediante una sola operación GraphQL.

  const campos = porVerificar
    .map(
      (lote, indice) =>
        `l${indice}: estadoGanadoLoteV2(loteId: ${JSON.stringify(
          String(lote.id)
        )}) { cantidadInicial }`
    )
    .join("\n");

  try {
    const estados = await ejecutarGraphQL<
      Record<
        string,
        { cantidadInicial: number | null } | null
      >
    >(
      `query ConteosInicialesLotes { ${campos} }`,
      undefined,
      signal
    );

    const conteos = new Map<string, number>();

    porVerificar.forEach((lote, indice) => {
      const cantidad =
        estados[`l${indice}`]?.cantidadInicial;

      if (
        typeof cantidad === "number" &&
        Number.isSafeInteger(cantidad) &&
        cantidad > 0
      ) {
        conteos.set(String(lote.id), cantidad);
      }
    });

    return lotes.map((lote) => {
      const cantidad = conteos.get(String(lote.id));

      return cantidad === undefined
        ? lote
        : {
            ...lote,
            cantidadInicial: cantidad,
          };
    });
  } catch (fallo) {
    if (signal?.aborted) {
      throw fallo;
    }

    console.warn(
      "No se pudo verificar la cantidad inicial:",
      fallo
    );

    return lotes;
  }
}

// ==========================================
// NUEVO: OBTENER DETALLE DE UN LOTE
// ==========================================

export async function obtenerDetalleLoteAdministrativo(
  loteId: number,
  signal?: AbortSignal
): Promise<DetalleLoteAdministrativo | null> {
  if (!Number.isSafeInteger(loteId) || loteId <= 0) {
    throw new Error(
      "El identificador del lote no es válido."
    );
  }

  const consulta = `
    query DetalleLote($loteId: Int!) {
      detalleLoteAdministrativo(loteId: $loteId) {
        lote {
          id
          codigo
          nombre
          descripcion
          estado
          cantidadInicial
          machosIniciales
          hembrasIniciales
          fechaInicio
          archivadoEn
          totalAnimales
          fechaCreacion
        }
        animales {
          id
          codigo
          nombreIdentificador
          raza
          sexo
          fechaNacimiento
          precio
          estado
          publicado
          loteActual
          fechaRegistro
        }
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    detalleLoteAdministrativo:
      DetalleLoteAdministrativo | null;
  }>(
    consulta,
    {
      loteId,
    },
    signal
  );

  return resultado.detalleLoteAdministrativo;
}

// ==========================================
// CREAR UN NUEVO LOTE
// ==========================================

export async function crearLote(
  datos: RegistroLoteDatos
): Promise<RegistroLoteResultado> {
  const mutacion = `
    mutation CrearLote($datos: RegistroLoteInput!) {
      crearLote(datos: $datos) {
        exito
        mensaje
        loteId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    crearLote: RegistroLoteResultado;
  }>(
    mutacion,
    { datos }
  );

  if (!resultado.crearLote) {
    throw new Error(
      "El servidor no devolvió el resultado del registro."
    );
  }

  return resultado.crearLote;
}

// ==========================================
// ACTUALIZAR UN LOTE EXISTENTE
// ==========================================

export async function actualizarLote(
  datos: EditarLoteDatos
): Promise<EditarLoteResultado> {
  const mutacion = `
    mutation ActualizarLote($datos: EditarLoteInput!) {
      actualizarLote(datos: $datos) {
        exito
        mensaje
        loteId
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    actualizarLote: EditarLoteResultado;
  }>(
    mutacion,
    { datos }
  );

  if (!resultado.actualizarLote) {
    throw new Error(
      "El servidor no devolvió el resultado de la edición."
    );
  }

  return resultado.actualizarLote;
}

export async function archivarLote(loteId: number): Promise<void> {
  const resultado = await ejecutarGraphQL<{ archivarLote: EditarLoteResultado }>(`
    mutation ArchivarLote($loteId: Int!) {
      archivarLote(loteId: $loteId) { exito mensaje }
    }
  `, { loteId });

  if (!resultado.archivarLote.exito) {
    throw new Error(resultado.archivarLote.mensaje);
  }
}
// ===========================================
// BOVIMEC-V2 | CONTEO REAL POR LOTE
// ===========================================

export interface ResumenCabezasLoteV2 {
  cantidadInicial: number;
  bajas: number;
  ventasConfirmadas: number;
  ventasPendientes: number;
  cabezasActuales: number;
  modoCompatible: boolean;
}

export async function obtenerResumenCabezasLoteV2(
  loteId: string | number,
  signal?: AbortSignal
): Promise<ResumenCabezasLoteV2> {

  const id = String(loteId);

  if (!/^[1-9]\d*$/.test(id)) {
    throw new Error("ID de lote inválido.");
  }

  const consulta = `
    query ConteoRealLote($loteId: ID!) {
      resumenCabezasLoteV2(loteId: $loteId) {
        cantidadInicial
        bajas
        ventasConfirmadas
        ventasPendientes
        cabezasActuales
        modoCompatible
      }
    }
  `;

  const resultado = await ejecutarGraphQL<{
    resumenCabezasLoteV2: ResumenCabezasLoteV2;
  }>(
    consulta,
    { loteId: id },
    signal
  );

  const resumen = resultado.resumenCabezasLoteV2;

  if (!resumen) {
    throw new Error(
      "No se recibió el inventario del lote."
    );
  }

  return resumen;
}
