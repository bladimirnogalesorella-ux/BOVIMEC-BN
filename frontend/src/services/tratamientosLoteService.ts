
import type {
  NuevoTratamientoV2,
  TratamientoV2,
} from "../components/lotes/ControlTratamientosV2";

const BASE = "";

// ============================================
// CONSULTA: HISTORIAL REAL POR LOTE
// ============================================

const CONSULTA = `
  query TratamientosLote($loteId: ID!) {
    tratamientosLoteV2(loteId: $loteId) {
      id
      fecha
      tipo
      medicamento
      dosis
      unidad
      via
      duracionDias
      hora
      observacion
    }
  }
`;

// ============================================
// MUTACIÓN: REGISTRAR TRATAMIENTO DE LOTE
// ============================================

const MUTACION = `
  mutation RegistrarTratamientoLote(
    $loteId: ID!
    $tipo: String!
    $medicamento: String!
    $dosis: String!
    $unidad: String!
    $via: String!
    $duracionDias: Int!
    $fecha: Date!
    $hora: String!
    $observacion: String!
  ) {
    registrarTratamientoLoteV2(
      loteId: $loteId
      tipo: $tipo
      medicamento: $medicamento
      dosis: $dosis
      unidad: $unidad
      via: $via
      duracionDias: $duracionDias
      fecha: $fecha
      hora: $hora
      observacion: $observacion
    ) {
      exito
      mensaje
    }
  }
`;

// ============================================
// CSRF
// ============================================

function cookie(nombre: string): string {
  const parte = document.cookie
    .split(";")
    .map((valor) => valor.trim())
    .find((valor) =>
      valor.startsWith(`${nombre}=`)
    );

  return parte
    ? decodeURIComponent(
        parte.slice(nombre.length + 1)
      )
    : "";
}

// ============================================
// EJECUTAR GRAPHQL
// ============================================

async function graphql<T>(
  query: string,
  variables: Record<string, unknown>
): Promise<T> {
  const csrfRespuesta = await fetch(
    `${BASE}/api/auth/csrf/`,
    {
      credentials: "include",
    }
  );

  if (!csrfRespuesta.ok) {
    throw new Error(
      "No se pudo comprobar la sesión administrativa."
    );
  }

  const csrfDatos: {
    csrfToken?: string;
    csrf_token?: string;
  } = await csrfRespuesta.json();

  const token =
    cookie("csrftoken") ||
    csrfDatos.csrfToken ||
    csrfDatos.csrf_token ||
    "";

  if (!token) {
    throw new Error("Falta el token CSRF.");
  }

  const respuesta = await fetch(
    `${BASE}/graphql/`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CSRFToken": token,
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      `Error HTTP ${respuesta.status} al consultar GraphQL.`
    );
  }

  const resultado: {
    data?: T;
    errors?: Array<{ message: string }>;
  } = await respuesta.json();

  if (resultado.errors?.length) {
    throw new Error(
      resultado.errors
        .map((e) => e.message)
        .join("; ")
    );
  }

  if (!resultado.data) {
    throw new Error(
      "GraphQL no devolvió datos."
    );
  }

  return resultado.data;
}

// ============================================
// LISTAR TRATAMIENTOS DEL LOTE
// ============================================

export async function listarTratamientosLoteV2(
  loteId: number
): Promise<TratamientoV2[]> {
  const datos = await graphql<{
    tratamientosLoteV2: TratamientoV2[];
  }>(
    CONSULTA,
    {
      loteId: String(loteId),
    }
  );

  if (!Array.isArray(datos.tratamientosLoteV2)) {
    throw new Error(
      "El servidor no devolvió la lista de tratamientos."
    );
  }

  return datos.tratamientosLoteV2;
}

// ============================================
// REGISTRAR TRATAMIENTO EN POSTGRESQL
// ============================================

export async function registrarTratamientoLoteV2(
  datos: NuevoTratamientoV2
): Promise<void> {
  const respuesta = await graphql<{
    registrarTratamientoLoteV2: {
      exito: boolean;
      mensaje: string;
    } | null;
  }>(
    MUTACION,
    {
      loteId: String(datos.loteId),
      tipo: datos.tipo,
      medicamento: datos.medicamento.trim(),
      dosis: datos.dosis.trim(),
      unidad: datos.unidad,
      via: datos.via,
      duracionDias: datos.duracionDias,
      fecha: datos.fecha,
      hora: datos.hora,
      observacion: datos.observacion.trim(),
    }
  );

  const resultado =
    respuesta.registrarTratamientoLoteV2;

  if (!resultado?.exito) {
    throw new Error(
      resultado?.mensaje ||
        "No se pudo registrar el tratamiento."
    );
  }
}
