
import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { LoaderCircle, ShieldCheck } from 'lucide-react'

type EstadoSesion = 'verificando' | 'autorizado' | 'denegado'

type RespuestaSesion = {
  autenticado: boolean
  usuario: string | null
}

export default function RutaProtegida() {
  const [estado, setEstado] = useState<EstadoSesion>('verificando')

  useEffect(() => {
    const controlador = new AbortController()

    async function comprobarSesion() {
      try {
        const respuesta = await fetch(
          '/api/auth/session/',
          {
            method: 'GET',
            credentials: 'include',
            signal: controlador.signal,
          },
        )

        if (!respuesta.ok) {
          setEstado('denegado')
          return
        }

        const datos: RespuestaSesion = await respuesta.json()

        setEstado(
          datos.autenticado ? 'autorizado' : 'denegado',
        )
      } catch (error) {
        if (controlador.signal.aborted) {
          return
        }

        console.error('Error al verificar la sesión:', error)
        setEstado('denegado')
      }
    }

    void comprobarSesion()

    return () => {
      controlador.abort()
    }
  }, [])

  if (estado === 'verificando') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
        <div className="text-center text-white">
          <ShieldCheck
            size={44}
            className="mx-auto mb-5 text-emerald-400"
          />

          <LoaderCircle
            size={28}
            className="mx-auto mb-4 animate-spin text-emerald-400"
          />

          <h1 className="text-xl font-bold">
            Verificando acceso
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Comprobando la sesión administrativa de BoviMec...
          </p>
        </div>
      </main>
    )
  }

  if (estado === 'denegado') {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
