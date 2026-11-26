
const API_URL = 'http://localhost:8000'

export interface RespuestaAutenticacion {
  exito: boolean
  mensaje: string
  usuario?: string
}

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

async function obtenerCsrf(): Promise<string> {
  const respuesta = await fetch(`${API_URL}/api/auth/csrf/`, {
    method: 'GET',
    credentials: 'include',
  })

  if (!respuesta.ok) {
    throw new Error('No se pudo preparar la protección CSRF.')
  }

  const token = obtenerCookie('csrftoken')

  if (!token) {
    throw new Error('No se encontró el token CSRF.')
  }

  return token
}

export async function iniciarSesion(
  usuario: string,
  contrasena: string,
): Promise<RespuestaAutenticacion> {
  const csrfToken = await obtenerCsrf()

  const respuesta = await fetch(`${API_URL}/api/auth/login/`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': csrfToken,
    },
    body: JSON.stringify({
      usuario,
      contrasena,
    }),
  })

  const datos: RespuestaAutenticacion = await respuesta.json()

  if (!respuesta.ok || !datos.exito) {
    throw new Error(datos.mensaje || 'No se pudo iniciar sesión.')
  }

  return datos
}

export async function cerrarSesion(): Promise<void> {
  const csrfToken = await obtenerCsrf()

  const respuesta = await fetch(`${API_URL}/api/auth/logout/`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': csrfToken,
    },
    body: JSON.stringify({}),
  })

  if (!respuesta.ok) {
    throw new Error('No se pudo cerrar la sesión.')
  }
}
