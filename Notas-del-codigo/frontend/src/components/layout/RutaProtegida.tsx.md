# frontend/src/components/layout/RutaProtegida.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/layout/RutaProtegida.tsx)

70 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useState } from 'react' ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { Navigate, Outlet } from 'react-router-dom' ` | Importa los símbolos indicados desde ` react-router-dom `. |
| 4 | ` import { LoaderCircle, ShieldCheck } from 'lucide-react' ` | Importa los símbolos indicados desde ` lucide-react `. |
| 6 | ` type EstadoSesion = 'verificando' \| 'autorizado' \| 'denegado' ` | Declara un tipo con el nombre ` EstadoSesion `. |
| 8 | ` type RespuestaSesion = { ` | Declara un tipo con el nombre ` RespuestaSesion `. |
| 9 | ` autenticado: boolean ` | Especifica el valor o tipo de ` autenticado ` mediante ` boolean `. |
| 10 | ` usuario: string \| null ` | Especifica el valor o tipo de ` usuario ` mediante ` string \| null `. |
| 11 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 13 | ` export default function RutaProtegida() { ` | Declara una función con el nombre ` RutaProtegida `. |
| 14 | ` const [estado, setEstado] = useState<EstadoSesion>('verificando') ` | Declara ` [estado, setEstado] ` y le asigna ` useState<EstadoSesion>('verificando') `. |
| 16 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 17 | ` const controlador = new AbortController() ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 19 | ` async function comprobarSesion() { ` | Declara una función con el nombre ` comprobarSesion `. |
| 20 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 21 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 22 | ` '/api/auth/session/', ` | Incluye ` '/api/auth/session/' ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 24 | ` method: 'GET', ` | Especifica el valor o tipo de ` method ` mediante ` 'GET' `. |
| 25 | ` credentials: 'include', ` | Especifica el valor o tipo de ` credentials ` mediante ` 'include' `. |
| 26 | ` signal: controlador.signal, ` | Especifica el valor o tipo de ` signal ` mediante ` controlador.signal `. |
| 27 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 28 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 30 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 31 | ` setEstado('denegado') ` | Invoca ` setEstado ` con los argumentos indicados. |
| 32 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 33 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 35 | ` const datos: RespuestaSesion = await respuesta.json() ` | Invoca ` respuesta.json ` con los argumentos indicados y guarda el resultado en ` datos `. |
| 37 | ` setEstado( ` | Invoca ` setEstado ` con los argumentos indicados. |
| 38 | ` datos.autenticado ? 'autorizado' : 'denegado', ` | Incluye ` datos.autenticado ? 'autorizado' : 'denegado' ` en la lista de elementos, argumentos o campos actual. |
| 39 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 40 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 41 | ` if (controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (controlador.signal.aborted) `. |
| 42 | ` return ` | Termina la función o inicia la construcción del valor devuelto. |
| 43 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 45 | ` console.error('Error al verificar la sesión:', error) ` | Invoca ` console.error ` con los argumentos indicados. |
| 46 | ` setEstado('denegado') ` | Invoca ` setEstado ` con los argumentos indicados. |
| 47 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 48 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` void comprobarSesion() ` | Invoca ` comprobarSesion ` con los argumentos indicados. |
| 52 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 53 | ` controlador.abort() ` | Invoca ` controlador.abort ` con los argumentos indicados. |
| 54 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 55 | ` }, []) ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` if (estado === 'verificando') { ` | Decide si ejecuta la rama según ` (estado === 'verificando') `. |
| 58 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 59 | ` <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4"> ` | Identifica el contenido principal. |
| 60 | ` <div className="text-center text-white"> ` | Agrupa elementos en un contenedor. |
| 61 | ` <ShieldCheck ` | Aporta texto o contenido al elemento abierto. |
| 62 | ` size={44} ` | Configura el atributo ` size ` mediante ` {44} `. |
| 63 | ` className="mx-auto mb-5 text-emerald-400" ` | Aplica clases de estilo mediante ` "mx-auto mb-5 text-emerald-400" `. |
| 64 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 66 | ` <LoaderCircle ` | Completa la declaración o expresión en ` comprobarSesion ` con el fragmento indicado. |
| 67 | ` size={28} ` | Asigna o pasa ` {28} ` al nombre ` size `. |
| 68 | ` className="mx-auto mb-4 animate-spin text-emerald-400" ` | Aplica clases de estilo mediante ` "mx-auto mb-4 animate-spin text-emerald-400" `. |
| 69 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` <h1 className="text-xl font-bold"> ` | Muestra el encabezado principal. |
| 72 | ` Verificando acceso ` | Aporta texto o contenido al elemento abierto. |
| 73 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 75 | ` <p className="mt-2 text-sm text-slate-400"> ` | Añade un párrafo. |
| 76 | ` Comprobando la sesión administrativa de BoviMec... ` | Aporta texto o contenido al elemento abierto. |
| 77 | ` </p> ` | Cierra el elemento ` p `. |
| 78 | ` </div> ` | Cierra el elemento ` div `. |
| 79 | ` </main> ` | Cierra el elemento ` main `. |
| 80 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 81 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 83 | ` if (estado === 'denegado') { ` | Decide si ejecuta la rama según ` (estado === 'denegado') `. |
| 84 | ` return <Navigate to="/login" replace /> ` | Devuelve ` <Navigate to="/login" replace /> ` al llamador. |
| 85 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 87 | ` return <Outlet /> ` | Devuelve ` <Outlet /> ` al llamador. |
| 88 | ` } ` | Abre o cierra los delimitadores de la estructura. |
