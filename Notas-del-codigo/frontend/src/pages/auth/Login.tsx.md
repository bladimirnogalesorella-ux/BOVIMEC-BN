# frontend/src/pages/auth/Login.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/auth/Login.tsx)

168 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useState, type FormEvent } from 'react' ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { Link, useNavigate } from 'react-router-dom' ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` Eye, ` | Incluye ` Eye ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` EyeOff, ` | Incluye ` EyeOff ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` LockKeyhole, ` | Incluye ` LockKeyhole ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` UserRound, ` | Incluye ` UserRound ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` } from 'lucide-react' ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 14 | ` import { iniciarSesion } from '../../services/authService' ` | Importa los símbolos indicados desde ` ../../services/authService `. |
| 16 | ` export default function Login() { ` | Declara una función con el nombre ` Login `. |
| 17 | ` const navigate = useNavigate() ` | Obtiene la función de navegación de React Router y guarda el resultado en ` navigate `. |
| 19 | ` const [usuario, setUsuario] = useState('') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [usuario, setUsuario] `. |
| 20 | ` const [contrasena, setContrasena] = useState('') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [contrasena, setContrasena] `. |
| 21 | ` const [mostrarContrasena, setMostrarContrasena] = useState(false) ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mostrarContrasena, setMostrarContrasena] `. |
| 22 | ` const [cargando, setCargando] = useState(false) ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 23 | ` const [error, setError] = useState('') ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 25 | ` async function manejarEnvio(evento: FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` manejarEnvio `. |
| 26 | ` evento.preventDefault() ` | Cancela la acción predeterminada del evento. |
| 28 | ` if (cargando) return ` | Decide si ejecuta la rama según ` (cargando) return `. |
| 30 | ` setError('') ` | Invoca ` setError ` con los argumentos indicados. |
| 31 | ` setCargando(true) ` | Invoca ` setCargando ` con los argumentos indicados. |
| 33 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 34 | ` const respuesta = await iniciarSesion( ` | Invoca ` iniciarSesion ` con los argumentos indicados y guarda el resultado en ` respuesta `. |
| 35 | ` usuario.trim(), ` | Quita los espacios al inicio y al final del texto. |
| 36 | ` contrasena, ` | Incluye ` contrasena ` en la lista de elementos, argumentos o campos actual. |
| 37 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 39 | ` if (respuesta.exito) { ` | Decide si ejecuta la rama según ` (respuesta.exito) `. |
| 40 | ` setContrasena('') ` | Invoca ` setContrasena ` con los argumentos indicados. |
| 41 | ` navigate('/', { replace: true }) ` | Invoca ` navigate ` con los argumentos indicados. |
| 42 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 43 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 44 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 45 | ` err instanceof Error ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 46 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 47 | ` : 'No fue posible conectar con el servidor.', ` | Continúa la expresión con ` : 'No fue posible conectar con el servidor.', `. |
| 48 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 50 | ` setCargando(false) ` | Invoca ` setCargando ` con los argumentos indicados. |
| 51 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 52 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 54 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 55 | ` <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10"> ` | Identifica el contenido principal. |
| 56 | ` <div className="w-full max-w-md"> ` | Agrupa elementos en un contenedor. |
| 57 | ` <div className="mb-8 flex flex-col items-center"> ` | Agrupa elementos en un contenedor. |
| 58 | ` <div className="rounded-2xl bg-emerald-600 p-4 text-white shadow-lg"> ` | Agrupa elementos en un contenedor. |
| 59 | ` <Beef size={36} /> ` | Renderiza el componente ` Beef `. |
| 60 | ` </div> ` | Cierra el elemento ` div `. |
| 62 | ` <h1 className="mt-5 text-3xl font-bold text-white"> ` | Muestra el encabezado principal. |
| 63 | ` BoviMec ` | Aporta texto o contenido al elemento abierto. |
| 64 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 66 | ` <p className="mt-2 text-center text-sm text-slate-400"> ` | Añade un párrafo. |
| 67 | ` Sistema de Gestión y Comercialización de Ganado Bovino ` | Aporta texto o contenido al elemento abierto. |
| 68 | ` </p> ` | Cierra el elemento ` p `. |
| 69 | ` </div> ` | Cierra el elemento ` div `. |
| 71 | ` <div className="rounded-2xl bg-white p-7 shadow-2xl sm:p-9"> ` | Agrupa elementos en un contenedor. |
| 72 | ` <h2 className="text-2xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 73 | ` Iniciar sesión ` | Aporta texto o contenido al elemento abierto. |
| 74 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 76 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 77 | ` Acceso exclusivo para administradores autorizados. ` | Aporta texto o contenido al elemento abierto. |
| 78 | ` </p> ` | Cierra el elemento ` p `. |
| 80 | ` {error && ( ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 81 | ` <div ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 82 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 83 | ` className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" `. |
| 84 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 85 | ` <AlertCircle size={20} className="shrink-0" /> ` | Renderiza el componente ` AlertCircle `. |
| 86 | ` <span>{error}</span> ` | Agrupa contenido dentro de una línea. |
| 87 | ` </div> ` | Cierra el elemento ` div `. |
| 88 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` <form onSubmit={manejarEnvio} className="mt-7 space-y-5"> ` | Agrupa los controles y el envío del formulario. |
| 91 | ` <div> ` | Agrupa elementos en un contenedor. |
| 92 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 93 | ` htmlFor="usuario" ` | Configura el atributo ` htmlFor ` mediante ` "usuario" `. |
| 94 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 95 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 96 | ` Usuario ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 97 | ` </label> ` | Cierra el elemento ` label `. |
| 99 | ` <div className="relative"> ` | Agrupa elementos en un contenedor. |
| 100 | ` <UserRound ` | Aporta texto o contenido al elemento abierto. |
| 101 | ` size={19} ` | Configura el atributo ` size ` mediante ` {19} `. |
| 102 | ` className="absolute left-4 top-3.5 text-slate-400" ` | Aplica clases de estilo mediante ` "absolute left-4 top-3.5 text-slate-400" `. |
| 103 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` <input ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 106 | ` id="usuario" ` | Asigna o pasa ` "usuario" ` al nombre ` id `. |
| 107 | ` type="text" ` | Asigna o pasa ` "text" ` al nombre ` type `. |
| 108 | ` autoComplete="username" ` | Asigna o pasa ` "username" ` al nombre ` autoComplete `. |
| 109 | ` required ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 110 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 111 | ` value={usuario} ` | Establece el valor mostrado o seleccionado mediante ` {usuario} `. |
| 112 | ` onChange={(evento) => setUsuario(evento.target.value)} ` | Define la acción al cambiar el valor mediante ` {(evento) => setUsuario(evento.target.value)} `. |
| 113 | ` placeholder="Ingresa tu usuario" ` | Asigna o pasa ` "Ingresa tu usuario" ` al nombre ` placeholder `. |
| 114 | ` className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-em… `. |
| 115 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 116 | ` </div> ` | Cierra el elemento ` div `. |
| 117 | ` </div> ` | Cierra el elemento ` div `. |
| 119 | ` <div> ` | Agrupa elementos en un contenedor. |
| 120 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 121 | ` htmlFor="contrasena" ` | Configura el atributo ` htmlFor ` mediante ` "contrasena" `. |
| 122 | ` className="mb-2 block text-sm font-semibold text-slate-700" ` | Aplica clases de estilo mediante ` "mb-2 block text-sm font-semibold text-slate-700" `. |
| 123 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 124 | ` Contraseña ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 125 | ` </label> ` | Cierra el elemento ` label `. |
| 127 | ` <div className="relative"> ` | Agrupa elementos en un contenedor. |
| 128 | ` <LockKeyhole ` | Aporta texto o contenido al elemento abierto. |
| 129 | ` size={19} ` | Configura el atributo ` size ` mediante ` {19} `. |
| 130 | ` className="absolute left-4 top-3.5 text-slate-400" ` | Aplica clases de estilo mediante ` "absolute left-4 top-3.5 text-slate-400" `. |
| 131 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` <input ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 134 | ` id="contrasena" ` | Asigna o pasa ` "contrasena" ` al nombre ` id `. |
| 135 | ` type={mostrarContrasena ? 'text' : 'password'} ` | Asigna o pasa ` {mostrarContrasena ? 'text' : 'password'} ` al nombre ` type `. |
| 136 | ` autoComplete="current-password" ` | Asigna o pasa ` "current-password" ` al nombre ` autoComplete `. |
| 137 | ` required ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 138 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 139 | ` value={contrasena} ` | Establece el valor mostrado o seleccionado mediante ` {contrasena} `. |
| 140 | ` onChange={(evento) => setContrasena(evento.target.value)} ` | Define la acción al cambiar el valor mediante ` {(evento) => setContrasena(evento.target.value)} `. |
| 141 | ` placeholder="Ingresa tu contraseña" ` | Asigna o pasa ` "Ingresa tu contraseña" ` al nombre ` placeholder `. |
| 142 | ` className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-12 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" ` | Aplica clases de estilo mediante ` "w-full rounded-xl border border-slate-200 py-3 pl-12 pr-12 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-e… `. |
| 143 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 145 | ` <button ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 146 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 147 | ` onClick={() => setMostrarContrasena(!mostrarContrasena)} ` | Define la acción al pulsar mediante ` {() => setMostrarContrasena(!mostrarContrasena)} `. |
| 148 | ` aria-label={ ` | Proporciona un nombre accesible mediante ` { `. |
| 149 | ` mostrarContrasena ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 150 | ` ? 'Ocultar contraseña' ` | Continúa la expresión con ` ? 'Ocultar contraseña' `. |
| 151 | ` : 'Mostrar contraseña' ` | Continúa la expresión con ` : 'Mostrar contraseña' `. |
| 152 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 153 | ` className="absolute right-4 top-3.5 text-slate-400 hover:text-slate-700" ` | Aplica clases de estilo mediante ` "absolute right-4 top-3.5 text-slate-400 hover:text-slate-700" `. |
| 154 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` {mostrarContrasena ? ( ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 156 | ` <EyeOff size={19} /> ` | Renderiza el componente ` EyeOff `. |
| 157 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 158 | ` <Eye size={19} /> ` | Renderiza el componente ` Eye `. |
| 159 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 160 | ` </button> ` | Cierra el elemento ` button `. |
| 161 | ` </div> ` | Cierra el elemento ` div `. |
| 162 | ` </div> ` | Cierra el elemento ` div `. |
| 164 | ` <button ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 165 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 166 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 167 | ` className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:… ` | Aplica clases de estilo mediante ` "flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 font-semibold text-white transition hover:bg-emerald-800… `. |
| 168 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 169 | ` {cargando ? ( ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 170 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 171 | ` <LoaderCircle size={19} className="animate-spin" /> ` | Renderiza el componente ` LoaderCircle `. |
| 172 | ` Verificando... ` | Aporta texto o contenido al elemento abierto. |
| 173 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 175 | ` 'Ingresar al sistema' ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 176 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` </button> ` | Cierra el elemento ` button `. |
| 178 | ` </form> ` | Cierra el elemento ` form `. |
| 179 | ` </div> ` | Cierra el elemento ` div `. |
| 181 | ` <div className="mt-7 text-center"> ` | Agrupa elementos en un contenedor. |
| 182 | ` <Link ` | Aporta texto o contenido al elemento abierto. |
| 183 | ` to="/catalogo" ` | Indica la ruta de destino mediante ` "/catalogo" `. |
| 184 | ` className="text-sm font-medium text-emerald-300 hover:text-white" ` | Aplica clases de estilo mediante ` "text-sm font-medium text-emerald-300 hover:text-white" `. |
| 185 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 186 | ` Ver catálogo público de ganado ` | Completa la declaración o expresión en ` manejarEnvio ` con el fragmento indicado. |
| 187 | ` </Link> ` | Cierra el elemento ` Link `. |
| 188 | ` </div> ` | Cierra el elemento ` div `. |
| 189 | ` </div> ` | Cierra el elemento ` div `. |
| 190 | ` </main> ` | Cierra el elemento ` main `. |
| 191 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 192 | ` } ` | Abre o cierra los delimitadores de la estructura. |
