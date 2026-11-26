
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Beef,
  Eye,
  EyeOff,
  LockKeyhole,
  UserRound,
  LoaderCircle,
  AlertCircle,
} from 'lucide-react'

import { iniciarSesion } from '../../services/authService'

export default function Login() {
  const navigate = useNavigate()

  const [usuario, setUsuario] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [mostrarContrasena, setMostrarContrasena] = useState(false)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()

    if (cargando) return

    setError('')
    setCargando(true)

    try {
      const respuesta = await iniciarSesion(
        usuario.trim(),
        contrasena,
      )

      if (respuesta.exito) {
        setContrasena('')
        navigate('/', { replace: true })
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No fue posible conectar con el servidor.',
      )
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <div className="rounded-2xl bg-emerald-600 p-4 text-white shadow-lg">
            <Beef size={36} />
          </div>

          <h1 className="mt-5 text-3xl font-bold text-white">
            BoviMec
          </h1>

          <p className="mt-2 text-center text-sm text-slate-400">
            Sistema de Gestión y Comercialización de Ganado Bovino
          </p>
        </div>

        <div className="rounded-2xl bg-white p-7 shadow-2xl sm:p-9">
          <h2 className="text-2xl font-bold text-slate-900">
            Iniciar sesión
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Acceso exclusivo para administradores autorizados.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={20} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={manejarEnvio} className="mt-7 space-y-5">
            <div>
              <label
                htmlFor="usuario"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Usuario
              </label>

              <div className="relative">
                <UserRound
                  size={19}
                  className="absolute left-4 top-3.5 text-slate-400"
                />

                <input
                  id="usuario"
                  type="text"
                  autoComplete="username"
                  required
                  disabled={cargando}
                  value={usuario}
                  onChange={(evento) => setUsuario(evento.target.value)}
                  placeholder="Ingresa tu usuario"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contrasena"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Contraseña
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-3.5 text-slate-400"
                />

                <input
                  id="contrasena"
                  type={mostrarContrasena ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  disabled={cargando}
                  value={contrasena}
                  onChange={(evento) => setContrasena(evento.target.value)}
                  placeholder="Ingresa tu contraseña"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-12 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                />

                <button
                  type="button"
                  onClick={() => setMostrarContrasena(!mostrarContrasena)}
                  aria-label={
                    mostrarContrasena
                      ? 'Ocultar contraseña'
                      : 'Mostrar contraseña'
                  }
                  className="absolute right-4 top-3.5 text-slate-400 hover:text-slate-700"
                >
                  {mostrarContrasena ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={cargando}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60"
            >
              {cargando ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  Verificando...
                </>
              ) : (
                'Ingresar al sistema'
              )}
            </button>
          </form>
        </div>

        <div className="mt-7 text-center">
          <Link
            to="/catalogo"
            className="text-sm font-medium text-emerald-300 hover:text-white"
          >
            Ver catálogo público de ganado
          </Link>
        </div>
      </div>
    </main>
  )
}
