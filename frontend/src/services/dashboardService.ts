
const API_URL = ''

export interface EstadisticasDashboard {
  ganadoRegistrado: number
  solicitudesPendientes: number
  ventasRealizadas: number
  lotesRegistrados: number
}

interface RespuestaGraphQL {
  data?: {
    estadisticasDashboard: EstadisticasDashboard
  } | null

  errors?: Array<{
    message: string
  }>
}

const CONSULTA_ESTADISTICAS = `
  query ObtenerEstadisticasDashboard {
    estadisticasDashboard {
      ganadoRegistrado
      solicitudesPendientes
      ventasRealizadas
      lotesRegistrados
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

async function prepararCsrf(signal?: AbortSignal): Promise<string> {
  const respuesta = await fetch(`${API_URL}/api/auth/csrf/`, {
    method: 'GET',
    credentials: 'include',
    signal,
  })

  if (!respuesta.ok) {
    throw new Error(
      `No se pudo preparar CSRF. HTTP ${respuesta.status}`,
    )
  }

  const token = obtenerCookie('csrftoken')

  if (!token) {
    throw new Error(
      'No se encontró la cookie CSRF. Verifica que React y Django utilicen localhost.',
    )
  }

  return token
}

export async function obtenerEstadisticasDashboard(
  signal?: AbortSignal,
): Promise<EstadisticasDashboard> {
  // Obtener token CSRF antes de consultar GraphQL
  const csrfToken = await prepararCsrf(signal)

  const respuesta = await fetch(`${API_URL}/graphql/`, {
    method: 'POST',
    credentials: 'include',
    signal,
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': csrfToken,
    },
    body: JSON.stringify({
      query: CONSULTA_ESTADISTICAS,
    }),
  })

  if (!respuesta.ok) {
    throw new Error(
      `No se pudieron consultar las estadísticas. HTTP ${respuesta.status}`,
    )
  }

  const resultado: RespuestaGraphQL = await respuesta.json()

  if (resultado.errors?.length) {
    throw new Error(resultado.errors[0].message)
  }

  if (!resultado.data?.estadisticasDashboard) {
    throw new Error(
      'El servidor no devolvió las estadísticas del dashboard.',
    )
  }

  return resultado.data.estadisticasDashboard
}
