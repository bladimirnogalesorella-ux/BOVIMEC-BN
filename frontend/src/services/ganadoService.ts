
const API_URL = '/graphql/'

// Datos de un animal registrados en BoviMec
export interface GanadoAdministrativo {
  id: string
  codigo: string
  nombreIdentificador: string
  raza: string
  sexo: string
  fechaNacimiento: string | null
  precio: string
  estado: string
  publicado: boolean
  loteActual: string | null
  fechaRegistro: string
}

interface RespuestaGraphQL {
  data?: {
    ganadoAdministrativo: GanadoAdministrativo[]
  } | null
  errors?: Array<{
    message: string
  }>
}

// Consulta protegida: requiere sesion administrativa
const CONSULTA_GANADO = `
  query ObtenerGanadoAdministrativo {
    ganadoAdministrativo {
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
`

function obtenerCookie(nombre: string): string | null {
  const cookies = document.cookie.split(';')

  for (const cookie of cookies) {
    const [clave, ...valor] = cookie.trim().split('=')

    if (clave === nombre) {
      return decodeURIComponent(valor.join('='))
    }
  }

  return null
}

async function prepararCsrf(
  signal?: AbortSignal,
): Promise<string> {
  const respuesta = await fetch(
    '/api/auth/csrf/',
    {
      method: 'GET',
      credentials: 'include',
      signal,
    },
  )

  if (!respuesta.ok) {
    throw new Error(
      `No se pudo preparar CSRF. HTTP ${respuesta.status}`,
    )
  }

  const token = obtenerCookie('csrftoken')

  if (!token) {
    throw new Error('No se encontró el token CSRF.')
  }

  return token
}

export async function obtenerGanadoAdministrativo(
  signal?: AbortSignal,
): Promise<GanadoAdministrativo[]> {
  const csrfToken = await prepararCsrf(signal)

  const respuesta = await fetch(API_URL, {
    method: 'POST',
    credentials: 'include',
    signal,
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': csrfToken,
    },
    body: JSON.stringify({
      query: CONSULTA_GANADO,
    }),
  })

  if (!respuesta.ok) {
    throw new Error(
      `No se pudo consultar el ganado. HTTP ${respuesta.status}`,
    )
  }

  const resultado: RespuestaGraphQL = await respuesta.json()

  if (resultado.errors?.length) {
    throw new Error(resultado.errors[0].message)
  }

  if (!resultado.data?.ganadoAdministrativo) {
    throw new Error(
      'El servidor no devolvió los datos de ganado.',
    )
  }

  return resultado.data.ganadoAdministrativo
}

export interface RegistroGanadoInput {
  codigo: string
  nombreIdentificador: string
  razaId: number
  sexo: 'MACHO' | 'HEMBRA'
  precio: string
  fechaNacimiento?: string | null
  loteId?: number | null
  publicado?: boolean
}

export interface RegistroGanadoResultado {
  exito: boolean
  mensaje: string
  ganadoId: number | null
}

interface RespuestaRegistroGanado {
  data?: {
    registrarGanado: RegistroGanadoResultado
  } | null
  errors?: Array<{
    message: string
  }>
}

const MUTACION_REGISTRAR_GANADO = `
  mutation RegistrarGanado($datos: RegistroGanadoInput!) {
    registrarGanado(datos: $datos) {
      exito
      mensaje
      ganadoId
    }
  }
`

export async function crearGanado(
  datos: RegistroGanadoInput,
): Promise<RegistroGanadoResultado> {
  // Obtener token CSRF usando la función existente.
  const csrfToken = await prepararCsrf()

  const respuesta = await fetch(API_URL, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': csrfToken,
    },
    body: JSON.stringify({
      query: MUTACION_REGISTRAR_GANADO,
      variables: {
        datos,
      },
    }),
  })

  if (!respuesta.ok) {
    throw new Error(
      `No se pudo registrar el ganado. HTTP ${respuesta.status}`,
    )
  }

  const resultado: RespuestaRegistroGanado =
    await respuesta.json()

  if (resultado.errors?.length) {
    throw new Error(resultado.errors[0].message)
  }

  if (!resultado.data?.registrarGanado) {
    throw new Error(
      'El servidor no devolvió el resultado del registro.',
    )
  }

  return resultado.data.registrarGanado
}

export interface RazaAdministrativa {
  id: string
  nombre: string
  descripcion: string
}

export interface LoteActivo {
  id: string
  codigo: string
  nombre: string
  descripcion: string
}

export interface OpcionesRegistroGanado {
  razas: RazaAdministrativa[]
  lotes: LoteActivo[]
}

interface RespuestaOpcionesGraphQL {
  data?: {
    razasAdministrativas: RazaAdministrativa[]
    lotesActivos: LoteActivo[]
  } | null

  errors?: Array<{
    message: string
  }>
}

const CONSULTA_OPCIONES_GANADO = `
  query ObtenerOpcionesRegistroGanado {
    razasAdministrativas {
      id
      nombre
      descripcion
    }

    lotesActivos {
      id
      codigo
      nombre
      descripcion
    }
  }
`

export async function obtenerOpcionesRegistroGanado(
  signal?: AbortSignal,
): Promise<OpcionesRegistroGanado> {
  const csrfToken = await prepararCsrf(signal)

  const respuesta = await fetch(API_URL, {
    method: 'POST',
    credentials: 'include',
    signal,
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': csrfToken,
    },
    body: JSON.stringify({
      query: CONSULTA_OPCIONES_GANADO,
    }),
  })

  if (!respuesta.ok) {
    throw new Error(
      `No se pudieron cargar razas y lotes. HTTP ${respuesta.status}`,
    )
  }

  const resultado: RespuestaOpcionesGraphQL =
    await respuesta.json()

  if (resultado.errors?.length) {
    throw new Error(resultado.errors[0].message)
  }

  if (
    !Array.isArray(resultado.data?.razasAdministrativas) ||
    !Array.isArray(resultado.data?.lotesActivos)
  ) {
    throw new Error(
      'El servidor no devolvió las opciones del formulario.',
    )
  }

  return {
    razas: resultado.data.razasAdministrativas,
    lotes: resultado.data.lotesActivos,
  }
}

export interface MovimientoGanado {
  id: string
  tipoMovimiento: string
  loteOrigen: string | null
  loteDestino: string | null
  fechaMovimiento: string
  motivo: string
  usuario: string
}

export interface DetalleGanadoAdministrativo {
  animal: GanadoAdministrativo
  movimientos: MovimientoGanado[]
}

interface RespuestaDetalleGanado {
  data?: {
    detalleGanadoAdministrativo:
      | DetalleGanadoAdministrativo
      | null
  } | null

  errors?: Array<{
    message: string
  }>
}

const CONSULTA_DETALLE_GANADO = `
  query ConsultarDetalleGanado($ganadoId: Int!) {
    detalleGanadoAdministrativo(ganadoId: $ganadoId) {
      animal {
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

      movimientos {
        id
        tipoMovimiento
        loteOrigen
        loteDestino
        fechaMovimiento
        motivo
        usuario
      }
    }
  }
`

export async function obtenerDetalleGanado(
  ganadoId: number,
  signal?: AbortSignal,
): Promise<DetalleGanadoAdministrativo> {
  if (!Number.isSafeInteger(ganadoId) || ganadoId <= 0) {
    throw new Error('El identificador del animal no es válido.')
  }

  const csrfToken = await prepararCsrf(signal)

  const respuesta = await fetch(API_URL, {
    method: 'POST',
    credentials: 'include',
    signal,
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': csrfToken,
    },
    body: JSON.stringify({
      query: CONSULTA_DETALLE_GANADO,
      variables: {
        ganadoId,
      },
    }),
  })

  if (!respuesta.ok) {
    throw new Error(
      `No se pudo consultar el detalle. HTTP ${respuesta.status}`,
    )
  }

  const resultado: RespuestaDetalleGanado =
    await respuesta.json()

  if (resultado.errors?.length) {
    throw new Error(resultado.errors[0].message)
  }

  const detalle = resultado.data?.detalleGanadoAdministrativo

  if (!detalle) {
    throw new Error('No se encontró el animal solicitado.')
  }

  return detalle
}

export interface MovimientoGanadoResultado {
  exito: boolean
  mensaje: string
  movimientoId: number | null
  ganadoId: number | null
}

type NombreMutacionMovimiento =
  | 'ingresarGanadoALote'
  | 'trasladarGanadoDeLote'
  | 'retirarGanadoDeLote'

interface RespuestaMovimientoGraphQL {
  data?: Record<
    string,
    MovimientoGanadoResultado | null
  > | null
  errors?: Array<{
    message: string
  }>
}

const MUTACION_INGRESO = `
  mutation IngresarGanadoALote(
    $ganadoId: Int!
    $loteId: Int!
  ) {
    ingresarGanadoALote(
      ganadoId: $ganadoId
      loteId: $loteId
    ) {
      exito
      mensaje
      movimientoId
      ganadoId
    }
  }
`

const MUTACION_TRASLADO = `
  mutation TrasladarGanadoDeLote(
    $ganadoId: Int!
    $loteDestinoId: Int!
  ) {
    trasladarGanadoDeLote(
      ganadoId: $ganadoId
      loteDestinoId: $loteDestinoId
    ) {
      exito
      mensaje
      movimientoId
      ganadoId
    }
  }
`

const MUTACION_SALIDA = `
  mutation RetirarGanadoDeLote(
    $ganadoId: Int!
    $motivo: String!
  ) {
    retirarGanadoDeLote(
      ganadoId: $ganadoId
      motivo: $motivo
    ) {
      exito
      mensaje
      movimientoId
      ganadoId
    }
  }
`

function validarIdentificador(
  id: number,
  descripcion: string,
): void {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error(
      `El identificador de ${descripcion} no es válido.`,
    )
  }
}

async function ejecutarMovimientoGanado(
  consulta: string,
  variables: Record<string, string | number>,
  nombreMutacion: NombreMutacionMovimiento,
): Promise<MovimientoGanadoResultado> {
  const csrfToken = await prepararCsrf()

  const respuesta = await fetch(API_URL, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': csrfToken,
    },
    body: JSON.stringify({
      query: consulta,
      variables,
    }),
  })

  if (!respuesta.ok) {
    throw new Error(
      `No se pudo completar el movimiento. HTTP ${respuesta.status}`,
    )
  }

  const resultado: RespuestaMovimientoGraphQL =
    await respuesta.json()

  if (resultado.errors?.length) {
    throw new Error(resultado.errors[0].message)
  }

  const movimiento = resultado.data?.[nombreMutacion]

  if (!movimiento) {
    throw new Error(
      'El servidor no devolvió el resultado del movimiento.',
    )
  }

  return movimiento
}

export async function ingresarGanadoALote(
  ganadoId: number,
  loteId: number,
): Promise<MovimientoGanadoResultado> {
  validarIdentificador(ganadoId, 'ganado')
  validarIdentificador(loteId, 'lote')

  return ejecutarMovimientoGanado(
    MUTACION_INGRESO,
    { ganadoId, loteId },
    'ingresarGanadoALote',
  )
}

export async function trasladarGanadoDeLote(
  ganadoId: number,
  loteDestinoId: number,
): Promise<MovimientoGanadoResultado> {
  validarIdentificador(ganadoId, 'ganado')
  validarIdentificador(loteDestinoId, 'lote de destino')

  return ejecutarMovimientoGanado(
    MUTACION_TRASLADO,
    { ganadoId, loteDestinoId },
    'trasladarGanadoDeLote',
  )
}

export async function retirarGanadoDeLote(
  ganadoId: number,
  motivo: string,
): Promise<MovimientoGanadoResultado> {
  validarIdentificador(ganadoId, 'ganado')

  const motivoLimpio = motivo.trim()

  if (!motivoLimpio) {
    throw new Error(
      'Debes indicar el motivo de salida del animal.',
    )
  }

  return ejecutarMovimientoGanado(
    MUTACION_SALIDA,
    {
      ganadoId,
      motivo: motivoLimpio,
    },
    'retirarGanadoDeLote',
  )
}
 