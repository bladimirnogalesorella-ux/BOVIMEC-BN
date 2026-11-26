# frontend/src/pages/compradores/CompradoresPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/compradores/CompradoresPage.tsx)

551 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 4 | ` Users, ` | Incluye ` Users ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` UserPlus, ` | Incluye ` UserPlus ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` XCircle, ` | Incluye ` XCircle ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` Eye, ` | Incluye ` Eye ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` Pencil, ` | Incluye ` Pencil ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` Phone, ` | Incluye ` Phone ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 17 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 18 | ` obtenerCompradoresAdministrativos, ` | Incluye ` obtenerCompradoresAdministrativos ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` crearComprador, ` | Incluye ` crearComprador ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` actualizarComprador, ` | Incluye ` actualizarComprador ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` type CompradorAdministrativo, ` | Declara un tipo con el nombre ` CompradorAdministrativo `. |
| 22 | ` type EstadoComprador, ` | Declara un tipo con el nombre ` EstadoComprador `. |
| 23 | ` type RegistroCompradorDatos, ` | Declara un tipo con el nombre ` RegistroCompradorDatos `. |
| 24 | ` } from "../../services/compradoresService"; ` | Completa la declaración o expresión en ` RegistroCompradorDatos ` con el fragmento indicado. |
| 26 | ` type Filtro = "TODOS" \| EstadoComprador; ` | Declara un tipo con el nombre ` Filtro `. |
| 27 | ` type ModoFormulario = "CREAR" \| "EDITAR"; ` | Declara un tipo con el nombre ` ModoFormulario `. |
| 29 | ` const formularioVacio: RegistroCompradorDatos = { ` | Declara ` formularioVacio ` y le asigna ` { `. |
| 30 | ` nombres: "", ` | Especifica el valor o tipo de ` nombres ` mediante ` "" `. |
| 31 | ` apellidos: "", ` | Especifica el valor o tipo de ` apellidos ` mediante ` "" `. |
| 32 | ` telefono: "", ` | Especifica el valor o tipo de ` telefono ` mediante ` "" `. |
| 33 | ` ciNit: "", ` | Especifica el valor o tipo de ` ciNit ` mediante ` "" `. |
| 34 | ` email: "", ` | Especifica el valor o tipo de ` email ` mediante ` "" `. |
| 35 | ` direccion: "", ` | Especifica el valor o tipo de ` direccion ` mediante ` "" `. |
| 36 | ` estado: "ACTIVO", ` | Especifica el valor o tipo de ` estado ` mediante ` "ACTIVO" `. |
| 37 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 39 | ` export default function CompradoresPage() { ` | Declara una función con el nombre ` CompradoresPage `. |
| 40 | ` const [compradores, setCompradores] = useState< ` | Declara ` [compradores, setCompradores] ` y le asigna ` useState< `. |
| 41 | ` CompradorAdministrativo[] ` | Completa la declaración o expresión en ` CompradoresPage ` con el fragmento indicado. |
| 42 | ` >([]); ` | Abre o cierra los delimitadores de la estructura. |
| 44 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 45 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 46 | ` const [exito, setExito] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [exito, setExito] `. |
| 47 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 48 | ` const [filtro, setFiltro] = useState<Filtro>("TODOS"); ` | Declara ` [filtro, setFiltro] ` y le asigna ` useState<Filtro>("TODOS") `. |
| 49 | ` const [recarga, setRecarga] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [recarga, setRecarga] `. |
| 51 | ` const [modo, setModo] = useState<ModoFormulario>("CREAR"); ` | Declara ` [modo, setModo] ` y le asigna ` useState<ModoFormulario>("CREAR") `. |
| 52 | ` const [formularioAbierto, setFormularioAbierto] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [formularioAbierto, setFormularioAbierto] `. |
| 53 | ` const [datos, setDatos] = useState<RegistroCompradorDatos>( ` | Declara ` [datos, setDatos] ` y le asigna ` useState<RegistroCompradorDatos>( `. |
| 54 | ` formularioVacio ` | Completa la declaración o expresión en ` CompradoresPage ` con el fragmento indicado. |
| 55 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 57 | ` const [compradorEditar, setCompradorEditar] = ` | Declara ` [compradorEditar, setCompradorEditar] ` con el tipo o valor que sigue. |
| 58 | ` useState<CompradorAdministrativo \| null>(null); ` | Completa la declaración o expresión en ` CompradoresPage ` con el fragmento indicado. |
| 60 | ` const [compradorDetalle, setCompradorDetalle] = ` | Declara ` [compradorDetalle, setCompradorDetalle] ` con el tipo o valor que sigue. |
| 61 | ` useState<CompradorAdministrativo \| null>(null); ` | Completa la declaración o expresión en ` CompradoresPage ` con el fragmento indicado. |
| 63 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 64 | ` const [errorFormulario, setErrorFormulario] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [errorFormulario, setErrorFormulario] `. |
| 66 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 67 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 69 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 70 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 71 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 73 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 74 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 75 | ` await obtenerCompradoresAdministrativos( ` | Invoca ` obtenerCompradoresAdministrativos ` con los argumentos indicados. |
| 76 | ` controller.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 77 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 79 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 80 | ` setCompradores(resultado); ` | Invoca ` setCompradores ` con los argumentos indicados. |
| 81 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 82 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 83 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 84 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 85 | ` err instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 86 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 87 | ` : "No se pudieron cargar los compradores." ` | Continúa la expresión con ` : "No se pudieron cargar los compradores." `. |
| 88 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 89 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 91 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 92 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 93 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 94 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 97 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 99 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 100 | ` }, [recarga]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 102 | ` const estadisticas = useMemo(() => ({ ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` estadisticas `. |
| 103 | ` total: compradores.length, ` | Especifica el valor o tipo de ` total ` mediante ` compradores.length `. |
| 104 | ` activos: compradores.filter( ` | Especifica el valor o tipo de ` activos ` mediante ` compradores.filter( `. |
| 105 | ` (c) => c.estado === "ACTIVO" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 106 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 107 | ` inactivos: compradores.filter( ` | Especifica el valor o tipo de ` inactivos ` mediante ` compradores.filter( `. |
| 108 | ` (c) => c.estado === "INACTIVO" ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 109 | ` ).length, ` | Incluye ` ).length ` en la lista de elementos, argumentos o campos actual. |
| 110 | ` }), [compradores]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 112 | ` const filtrados = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` filtrados `. |
| 113 | ` const texto = busqueda.trim().toLowerCase(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 115 | ` return compradores.filter((c) => { ` | Devuelve ` compradores.filter((c) => { ` al llamador. |
| 116 | ` const busquedaValida = [ ` | Declara ` busquedaValida ` y le asigna ` [ `. |
| 117 | ` c.nombres, ` | Incluye ` c.nombres ` en la lista de elementos, argumentos o campos actual. |
| 118 | ` c.apellidos, ` | Incluye ` c.apellidos ` en la lista de elementos, argumentos o campos actual. |
| 119 | ` c.ciNit \|\| "", ` | Incluye ` c.ciNit \|\| "" ` en la lista de elementos, argumentos o campos actual. |
| 120 | ` c.telefono, ` | Incluye ` c.telefono ` en la lista de elementos, argumentos o campos actual. |
| 121 | ` c.email, ` | Incluye ` c.email ` en la lista de elementos, argumentos o campos actual. |
| 122 | ` ].some((valor) => valor.toLowerCase().includes(texto)); ` | Invoca ` .some ` con los argumentos indicados. |
| 124 | ` const estadoValido = ` | Declara ` estadoValido ` con el tipo o valor que sigue. |
| 125 | ` filtro === "TODOS" \|\| c.estado === filtro; ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 127 | ` return busquedaValida && estadoValido; ` | Devuelve ` busquedaValida && estadoValido ` al llamador. |
| 128 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` }, [compradores, busqueda, filtro]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 131 | ` function abrirCreacion() { ` | Declara una función con el nombre ` abrirCreacion `. |
| 132 | ` setModo("CREAR"); ` | Invoca ` setModo ` con los argumentos indicados. |
| 133 | ` setCompradorEditar(null); ` | Invoca ` setCompradorEditar ` con los argumentos indicados. |
| 134 | ` setDatos({ ...formularioVacio }); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 135 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 136 | ` setFormularioAbierto(true); ` | Invoca ` setFormularioAbierto ` con los argumentos indicados. |
| 137 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 139 | ` function abrirEdicion(c: CompradorAdministrativo) { ` | Declara una función con el nombre ` abrirEdicion `. |
| 140 | ` setModo("EDITAR"); ` | Invoca ` setModo ` con los argumentos indicados. |
| 141 | ` setCompradorEditar(c); ` | Invoca ` setCompradorEditar ` con los argumentos indicados. |
| 142 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 144 | ` setDatos({ ` | Invoca ` setDatos ` con los argumentos indicados. |
| 145 | ` nombres: c.nombres, ` | Especifica el valor o tipo de ` nombres ` mediante ` c.nombres `. |
| 146 | ` apellidos: c.apellidos, ` | Especifica el valor o tipo de ` apellidos ` mediante ` c.apellidos `. |
| 147 | ` telefono: c.telefono, ` | Especifica el valor o tipo de ` telefono ` mediante ` c.telefono `. |
| 148 | ` ciNit: c.ciNit \|\| "", ` | Especifica el valor o tipo de ` ciNit ` mediante ` c.ciNit \|\| "" `. |
| 149 | ` email: c.email, ` | Especifica el valor o tipo de ` email ` mediante ` c.email `. |
| 150 | ` direccion: c.direccion, ` | Especifica el valor o tipo de ` direccion ` mediante ` c.direccion `. |
| 151 | ` estado: c.estado, ` | Especifica el valor o tipo de ` estado ` mediante ` c.estado `. |
| 152 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 154 | ` setFormularioAbierto(true); ` | Invoca ` setFormularioAbierto ` con los argumentos indicados. |
| 155 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 157 | ` function cambiarCampo( ` | Declara una función con el nombre ` cambiarCampo `. |
| 158 | ` campo: keyof RegistroCompradorDatos, ` | Especifica el valor o tipo de ` campo ` mediante ` keyof RegistroCompradorDatos `. |
| 159 | ` valor: string ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 160 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` setDatos((actual) => ({ ` | Invoca ` setDatos ` con los argumentos indicados. |
| 162 | ` ...actual, ` | Continúa la expresión con ` ...actual, `. |
| 163 | ` [campo]: valor, ` | Incluye ` [campo]: valor ` en la lista de elementos, argumentos o campos actual. |
| 164 | ` })); ` | Abre o cierra los delimitadores de la estructura. |
| 165 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` async function guardar(evento: React.FormEvent<HTMLFormElement>) { ` | Declara una función con el nombre ` guardar `. |
| 168 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 169 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 171 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 173 | ` const limpio = { ` | Declara ` limpio ` y le asigna ` { `. |
| 174 | ` nombres: datos.nombres.trim(), ` | Especifica el valor o tipo de ` nombres ` mediante ` datos.nombres.trim() `. |
| 175 | ` apellidos: datos.apellidos.trim(), ` | Especifica el valor o tipo de ` apellidos ` mediante ` datos.apellidos.trim() `. |
| 176 | ` telefono: datos.telefono.trim(), ` | Especifica el valor o tipo de ` telefono ` mediante ` datos.telefono.trim() `. |
| 177 | ` ciNit: datos.ciNit?.trim() \|\| null, ` | Especifica el valor o tipo de ` ciNit ` mediante ` datos.ciNit?.trim() \|\| null `. |
| 178 | ` email: datos.email?.trim() \|\| "", ` | Especifica el valor o tipo de ` email ` mediante ` datos.email?.trim() \|\| "" `. |
| 179 | ` direccion: datos.direccion?.trim() \|\| "", ` | Especifica el valor o tipo de ` direccion ` mediante ` datos.direccion?.trim() \|\| "" `. |
| 180 | ` estado: datos.estado \|\| "ACTIVO", ` | Especifica el valor o tipo de ` estado ` mediante ` datos.estado \|\| "ACTIVO" `. |
| 181 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` if (!limpio.nombres \|\| !limpio.apellidos) { ` | Decide si ejecuta la rama según ` (!limpio.nombres \|\| !limpio.apellidos) `. |
| 184 | ` setErrorFormulario("Ingresa nombres y apellidos."); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 185 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 186 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 188 | ` if (!/^[0-9]{8}$/.test(limpio.telefono)) { ` | Decide si ejecuta la rama según ` (!/^[0-9]{8}$/.test(limpio.telefono)) `. |
| 189 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 190 | ` "El teléfono debe tener exactamente 8 dígitos." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 191 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 192 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 193 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 195 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 197 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 198 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 199 | ` modo === "CREAR" ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 200 | ` ? await crearComprador(limpio) ` | Invoca ` crearComprador ` con los argumentos indicados. |
| 201 | ` : await actualizarComprador({ ` | Invoca ` actualizarComprador ` con los argumentos indicados. |
| 202 | ` ...limpio, ` | Continúa la expresión con ` ...limpio, `. |
| 203 | ` compradorId: Number(compradorEditar?.id), ` | Especifica el valor o tipo de ` compradorId ` mediante ` Number(compradorEditar?.id) `. |
| 204 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 206 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 207 | ` setErrorFormulario(resultado.mensaje); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 208 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 209 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 211 | ` setFormularioAbierto(false); ` | Invoca ` setFormularioAbierto ` con los argumentos indicados. |
| 212 | ` setCompradorEditar(null); ` | Invoca ` setCompradorEditar ` con los argumentos indicados. |
| 213 | ` setExito(resultado.mensaje); ` | Invoca ` setExito ` con los argumentos indicados. |
| 214 | ` setRecarga((actual) => actual + 1); ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 215 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 216 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 217 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 218 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 219 | ` : "No fue posible guardar el comprador." ` | Continúa la expresión con ` : "No fue posible guardar el comprador." `. |
| 220 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 222 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 223 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 224 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 226 | ` function fecha(valor: string) { ` | Declara una función con el nombre ` fecha `. |
| 227 | ` const fechaRegistro = new Date(valor); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` fechaRegistro `. |
| 229 | ` return Number.isNaN(fechaRegistro.getTime()) ` | Devuelve ` Number.isNaN(fechaRegistro.getTime()) ` al llamador. |
| 230 | ` ? "Sin fecha" ` | Continúa la expresión con ` ? "Sin fecha" `. |
| 231 | ` : fechaRegistro.toLocaleDateString("es-BO"); ` | Invoca ` fechaRegistro.toLocaleDateString ` con los argumentos indicados. |
| 232 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 234 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 235 | ` <div className="space-y-6"> ` | Agrupa elementos en un contenedor. |
| 236 | ` <div className="flex flex-wrap items-center justify-between gap-4"> ` | Agrupa elementos en un contenedor. |
| 237 | ` <div> ` | Agrupa elementos en un contenedor. |
| 238 | ` <p className="text-sm font-semibold text-emerald-600"> ` | Añade un párrafo. |
| 239 | ` Administración ganadera ` | Aporta texto o contenido al elemento abierto. |
| 240 | ` </p> ` | Cierra el elemento ` p `. |
| 241 | ` <h1 className="mt-1 text-3xl font-bold text-slate-900"> ` | Muestra el encabezado principal. |
| 242 | ` Gestión de compradores ` | Aporta texto o contenido al elemento abierto. |
| 243 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 244 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 245 | ` Administra los datos de los compradores de ganado. ` | Aporta texto o contenido al elemento abierto. |
| 246 | ` </p> ` | Cierra el elemento ` p `. |
| 247 | ` </div> ` | Cierra el elemento ` div `. |
| 249 | ` <div className="flex gap-2"> ` | Agrupa elementos en un contenedor. |
| 250 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 251 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 252 | ` onClick={() => setRecarga((n) => n + 1)} ` | Define la acción al pulsar mediante ` {() => setRecarga((n) => n + 1)} `. |
| 253 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 254 | ` className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 disabled:opacity-5… `. |
| 255 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 256 | ` <RefreshCw size={17} /> ` | Renderiza el componente ` RefreshCw `. |
| 257 | ` Actualizar ` | Aporta texto o contenido al elemento abierto. |
| 258 | ` </button> ` | Cierra el elemento ` button `. |
| 260 | ` <button ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 261 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 262 | ` onClick={abrirCreacion} ` | Define la acción al pulsar mediante ` {abrirCreacion} `. |
| 263 | ` className="flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800" `. |
| 264 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` <UserPlus size={18} /> ` | Renderiza el componente ` UserPlus `. |
| 266 | ` Nuevo comprador ` | Aporta texto o contenido al elemento abierto. |
| 267 | ` </button> ` | Cierra el elemento ` button `. |
| 268 | ` </div> ` | Cierra el elemento ` div `. |
| 269 | ` </div> ` | Cierra el elemento ` div `. |
| 271 | ` {exito && ( ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 272 | ` <div ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 273 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 274 | ` className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700" `. |
| 275 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 276 | ` <CheckCircle2 size={19} /> ` | Renderiza el componente ` CheckCircle2 `. |
| 277 | ` {exito} ` | Aporta texto o contenido al elemento abierto. |
| 278 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 279 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 280 | ` className="ml-auto" ` | Aplica clases de estilo mediante ` "ml-auto" `. |
| 281 | ` onClick={() => setExito("")} ` | Define la acción al pulsar mediante ` {() => setExito("")} `. |
| 282 | ` aria-label="Cerrar mensaje" ` | Proporciona un nombre accesible mediante ` "Cerrar mensaje" `. |
| 283 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 284 | ` <X size={18} /> ` | Renderiza el componente ` X `. |
| 285 | ` </button> ` | Cierra el elemento ` button `. |
| 286 | ` </div> ` | Cierra el elemento ` div `. |
| 287 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 289 | ` <div className="grid gap-4 sm:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 290 | ` {[ ` | Abre o cierra los delimitadores de la estructura. |
| 291 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 292 | ` titulo: "Total compradores", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Total compradores" `. |
| 293 | ` valor: estadisticas.total, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.total `. |
| 294 | ` icono: Users, ` | Especifica el valor o tipo de ` icono ` mediante ` Users `. |
| 295 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 296 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 297 | ` titulo: "Compradores activos", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Compradores activos" `. |
| 298 | ` valor: estadisticas.activos, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.activos `. |
| 299 | ` icono: CheckCircle2, ` | Especifica el valor o tipo de ` icono ` mediante ` CheckCircle2 `. |
| 300 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 301 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 302 | ` titulo: "Compradores inactivos", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Compradores inactivos" `. |
| 303 | ` valor: estadisticas.inactivos, ` | Especifica el valor o tipo de ` valor ` mediante ` estadisticas.inactivos `. |
| 304 | ` icono: XCircle, ` | Especifica el valor o tipo de ` icono ` mediante ` XCircle `. |
| 305 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 306 | ` ].map((tarjeta) => { ` | Transforma cada elemento mediante la función indicada. |
| 307 | ` const Icono = tarjeta.icono; ` | Declara ` Icono ` y le asigna ` tarjeta.icono `. |
| 308 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 309 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 310 | ` key={tarjeta.titulo} ` | Identifica el elemento dentro de la lista de React mediante ` {tarjeta.titulo} `. |
| 311 | ` className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" `. |
| 312 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 313 | ` <div className="flex justify-between"> ` | Agrupa elementos en un contenedor. |
| 314 | ` <span className="text-sm text-slate-500"> ` | Agrupa contenido dentro de una línea. |
| 315 | ` {tarjeta.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 316 | ` </span> ` | Cierra el elemento ` span `. |
| 317 | ` <Icono size={21} className="text-emerald-600" /> ` | Renderiza el componente ` Icono `. |
| 318 | ` </div> ` | Cierra el elemento ` div `. |
| 319 | ` <p className="mt-4 text-3xl font-bold text-slate-900"> ` | Añade un párrafo. |
| 320 | ` {tarjeta.valor} ` | Aporta texto o contenido al elemento abierto. |
| 321 | ` </p> ` | Cierra el elemento ` p `. |
| 322 | ` </div> ` | Cierra el elemento ` div `. |
| 323 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 325 | ` </div> ` | Cierra el elemento ` div `. |
| 327 | ` <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 328 | ` <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5"> ` | Agrupa elementos en un contenedor. |
| 329 | ` <div> ` | Agrupa elementos en un contenedor. |
| 330 | ` <h2 className="text-lg font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 331 | ` Compradores registrados ` | Aporta texto o contenido al elemento abierto. |
| 332 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 333 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 334 | ` {filtrados.length} resultados ` | Aporta texto o contenido al elemento abierto. |
| 335 | ` </p> ` | Cierra el elemento ` p `. |
| 336 | ` </div> ` | Cierra el elemento ` div `. |
| 338 | ` <div className="flex flex-wrap gap-3"> ` | Agrupa elementos en un contenedor. |
| 339 | ` <div className="relative"> ` | Agrupa elementos en un contenedor. |
| 340 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 341 | ` size={17} ` | Configura el atributo ` size ` mediante ` {17} `. |
| 342 | ` className="absolute left-3 top-3 text-slate-400" ` | Aplica clases de estilo mediante ` "absolute left-3 top-3 text-slate-400" `. |
| 343 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` <input ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 345 | ` type="search" ` | Asigna o pasa ` "search" ` al nombre ` type `. |
| 346 | ` placeholder="Buscar comprador..." ` | Asigna o pasa ` "Buscar comprador..." ` al nombre ` placeholder `. |
| 347 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 348 | ` onChange={(e) => setBusqueda(e.target.value)} ` | Define la acción al cambiar el valor mediante ` {(e) => setBusqueda(e.target.value)} `. |
| 349 | ` className="rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm" `. |
| 350 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 351 | ` </div> ` | Cierra el elemento ` div `. |
| 353 | ` <select ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 354 | ` value={filtro} ` | Establece el valor mostrado o seleccionado mediante ` {filtro} `. |
| 355 | ` onChange={(e) => setFiltro(e.target.value as Filtro)} ` | Define la acción al cambiar el valor mediante ` {(e) => setFiltro(e.target.value as Filtro)} `. |
| 356 | ` className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-4 py-2.5 text-sm" `. |
| 357 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 358 | ` <option value="TODOS">Todos</option> ` | Define una opción seleccionable. |
| 359 | ` <option value="ACTIVO">Activos</option> ` | Define una opción seleccionable. |
| 360 | ` <option value="INACTIVO">Inactivos</option> ` | Define una opción seleccionable. |
| 361 | ` </select> ` | Cierra el elemento ` select `. |
| 362 | ` </div> ` | Cierra el elemento ` div `. |
| 363 | ` </div> ` | Cierra el elemento ` div `. |
| 365 | ` {error && ( ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 366 | ` <p ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 367 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 368 | ` className="flex items-center gap-2 p-5 text-sm text-red-600" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 p-5 text-sm text-red-600" `. |
| 369 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 370 | ` <AlertCircle size={18} /> ` | Renderiza el componente ` AlertCircle `. |
| 371 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 372 | ` </p> ` | Cierra el elemento ` p `. |
| 373 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 375 | ` {cargando ? ( ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 376 | ` <div className="p-12 text-center text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 377 | ` Cargando compradores... ` | Aporta texto o contenido al elemento abierto. |
| 378 | ` </div> ` | Cierra el elemento ` div `. |
| 379 | ` ) : !error && filtrados.length === 0 ? ( ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 380 | ` <div className="p-12 text-center text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 381 | ` No se encontraron compradores. ` | Aporta texto o contenido al elemento abierto. |
| 382 | ` </div> ` | Cierra el elemento ` div `. |
| 383 | ` ) : !error ? ( ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 384 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 385 | ` <table className="w-full min-w-[850px] text-left text-sm"> ` | Organiza datos en una tabla. |
| 386 | ` <thead className="bg-slate-50 text-xs uppercase text-slate-500"> ` | Agrupa las filas de encabezado. |
| 387 | ` <tr> ` | Define una fila de la tabla. |
| 388 | ` <th className="px-5 py-4">Comprador</th> ` | Define una celda de encabezado. |
| 389 | ` <th className="px-5 py-4">CI/NIT</th> ` | Define una celda de encabezado. |
| 390 | ` <th className="px-5 py-4">Teléfono</th> ` | Define una celda de encabezado. |
| 391 | ` <th className="px-5 py-4">Estado</th> ` | Define una celda de encabezado. |
| 392 | ` <th className="px-5 py-4">Registro</th> ` | Define una celda de encabezado. |
| 393 | ` <th className="px-5 py-4 text-right">Acciones</th> ` | Define una celda de encabezado. |
| 394 | ` </tr> ` | Cierra el elemento ` tr `. |
| 395 | ` </thead> ` | Cierra el elemento ` thead `. |
| 396 | ` <tbody className="divide-y divide-slate-100"> ` | Agrupa las filas de datos. |
| 397 | ` {filtrados.map((c) => ( ` | Transforma cada elemento mediante la función indicada. |
| 398 | ` <tr key={c.id} className="hover:bg-slate-50"> ` | Define una fila de la tabla. |
| 399 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 400 | ` <p className="font-semibold text-slate-900"> ` | Añade un párrafo. |
| 401 | ` {c.nombres} {c.apellidos} ` | Aporta texto o contenido al elemento abierto. |
| 402 | ` </p> ` | Cierra el elemento ` p `. |
| 403 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 404 | ` {c.email \|\| "Sin correo"} ` | Aporta texto o contenido al elemento abierto. |
| 405 | ` </p> ` | Cierra el elemento ` p `. |
| 406 | ` </td> ` | Cierra el elemento ` td `. |
| 407 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 408 | ` {c.ciNit \|\| "Sin CI/NIT"} ` | Aporta texto o contenido al elemento abierto. |
| 409 | ` </td> ` | Cierra el elemento ` td `. |
| 410 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 411 | ` <span className="inline-flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 412 | ` <Phone size={15} /> ` | Renderiza el componente ` Phone `. |
| 413 | ` {c.telefono} ` | Aporta texto o contenido al elemento abierto. |
| 414 | ` </span> ` | Cierra el elemento ` span `. |
| 415 | ` </td> ` | Cierra el elemento ` td `. |
| 416 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 417 | ` <span ` | Aporta texto o contenido al elemento abierto. |
| 418 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 419 | ` c.estado === "ACTIVO" ` | Aporta texto o contenido al elemento abierto. |
| 420 | ` ? "rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700" ` | Continúa la expresión con ` ? "rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700" `. |
| 421 | ` : "rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700" ` | Continúa la expresión con ` : "rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700" `. |
| 422 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 423 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 424 | ` {c.estado} ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 425 | ` </span> ` | Cierra el elemento ` span `. |
| 426 | ` </td> ` | Cierra el elemento ` td `. |
| 427 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 428 | ` {fecha(c.fechaRegistro)} ` | Invoca ` fecha ` con los argumentos indicados. |
| 429 | ` </td> ` | Cierra el elemento ` td `. |
| 430 | ` <td className="px-5 py-4"> ` | Define una celda de datos. |
| 431 | ` <div className="flex justify-end gap-2"> ` | Agrupa elementos en un contenedor. |
| 432 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 433 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 434 | ` onClick={() => setCompradorDetalle(c)} ` | Define la acción al pulsar mediante ` {() => setCompradorDetalle(c)} `. |
| 435 | ` className="flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700" ` | Aplica clases de estilo mediante ` "flex items-center gap-1 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700" `. |
| 436 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 437 | ` <Eye size={15} /> ` | Renderiza el componente ` Eye `. |
| 438 | ` Detalle ` | Aporta texto o contenido al elemento abierto. |
| 439 | ` </button> ` | Cierra el elemento ` button `. |
| 440 | ` <button ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 441 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 442 | ` onClick={() => abrirEdicion(c)} ` | Define la acción al pulsar mediante ` {() => abrirEdicion(c)} `. |
| 443 | ` className="flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700" ` | Aplica clases de estilo mediante ` "flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700" `. |
| 444 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 445 | ` <Pencil size={15} /> ` | Renderiza el componente ` Pencil `. |
| 446 | ` Editar ` | Aporta texto o contenido al elemento abierto. |
| 447 | ` </button> ` | Cierra el elemento ` button `. |
| 448 | ` </div> ` | Cierra el elemento ` div `. |
| 449 | ` </td> ` | Cierra el elemento ` td `. |
| 450 | ` </tr> ` | Cierra el elemento ` tr `. |
| 451 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 452 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 453 | ` </table> ` | Cierra el elemento ` table `. |
| 454 | ` </div> ` | Cierra el elemento ` div `. |
| 455 | ` ) : null} ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 456 | ` </section> ` | Cierra el elemento ` section `. |
| 458 | ` {formularioAbierto && ( ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 459 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 460 | ` <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 461 | ` <div className="mb-5 flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 462 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 463 | ` {modo === "CREAR" ` | Aporta texto o contenido al elemento abierto. |
| 464 | ` ? "Nuevo comprador" ` | Continúa la expresión con ` ? "Nuevo comprador" `. |
| 465 | ` : "Editar comprador"} ` | Continúa la expresión con ` : "Editar comprador"} `. |
| 466 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 467 | ` <button ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 468 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 469 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 470 | ` onClick={() => setFormularioAbierto(false)} ` | Define la acción al pulsar mediante ` {() => setFormularioAbierto(false)} `. |
| 471 | ` aria-label="Cerrar formulario" ` | Proporciona un nombre accesible mediante ` "Cerrar formulario" `. |
| 472 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 474 | ` </button> ` | Cierra el elemento ` button `. |
| 475 | ` </div> ` | Cierra el elemento ` div `. |
| 477 | ` <form onSubmit={guardar} className="space-y-4"> ` | Agrupa los controles y el envío del formulario. |
| 478 | ` {([ ` | Abre o cierra los delimitadores de la estructura. |
| 479 | ` ["nombres", "Nombres", true], ` | Aporta texto o contenido al elemento abierto. |
| 480 | ` ["apellidos", "Apellidos", true], ` | Aporta texto o contenido al elemento abierto. |
| 481 | ` ["telefono", "Teléfono", true], ` | Aporta texto o contenido al elemento abierto. |
| 482 | ` ["ciNit", "CI/NIT", false], ` | Aporta texto o contenido al elemento abierto. |
| 483 | ` ["email", "Correo electrónico", false], ` | Aporta texto o contenido al elemento abierto. |
| 484 | ` ] as const).map(([campo, etiqueta, obligatorio]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 485 | ` <label ` | Aporta texto o contenido al elemento abierto. |
| 486 | ` key={campo} ` | Identifica el elemento dentro de la lista de React mediante ` {campo} `. |
| 487 | ` className="block text-sm font-medium text-slate-700" ` | Aplica clases de estilo mediante ` "block text-sm font-medium text-slate-700" `. |
| 488 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 489 | ` {etiqueta} ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 490 | ` <input ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 491 | ` type={campo === "email" ? "email" : "text"} ` | Asigna o pasa ` {campo === "email" ? "email" : "text"} ` al nombre ` type `. |
| 492 | ` required={obligatorio} ` | Asigna o pasa ` {obligatorio} ` al nombre ` required `. |
| 493 | ` value={datos[campo] ?? ""} ` | Establece el valor mostrado o seleccionado mediante ` {datos[campo] ?? ""} `. |
| 494 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 495 | ` cambiarCampo(campo, e.target.value) ` | Invoca ` cambiarCampo ` con los argumentos indicados. |
| 496 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 497 | ` className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500" ` | Aplica clases de estilo mediante ` "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500" `. |
| 498 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 499 | ` </label> ` | Cierra el elemento ` label `. |
| 500 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 502 | ` <label className="block text-sm font-medium text-slate-700"> ` | Etiqueta un campo. |
| 503 | ` Dirección ` | Aporta texto o contenido al elemento abierto. |
| 504 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 505 | ` rows={3} ` | Configura el atributo ` rows ` mediante ` {3} `. |
| 506 | ` value={datos.direccion ?? ""} ` | Establece el valor mostrado o seleccionado mediante ` {datos.direccion ?? ""} `. |
| 507 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 508 | ` cambiarCampo("direccion", e.target.value) ` | Invoca ` cambiarCampo ` con los argumentos indicados. |
| 509 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 510 | ` className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500" ` | Aplica clases de estilo mediante ` "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500" `. |
| 511 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 512 | ` </label> ` | Cierra el elemento ` label `. |
| 514 | ` <label className="block text-sm font-medium text-slate-700"> ` | Etiqueta un campo. |
| 515 | ` Estado ` | Aporta texto o contenido al elemento abierto. |
| 516 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 517 | ` value={datos.estado ?? "ACTIVO"} ` | Establece el valor mostrado o seleccionado mediante ` {datos.estado ?? "ACTIVO"} `. |
| 518 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 519 | ` cambiarCampo("estado", e.target.value) ` | Invoca ` cambiarCampo ` con los argumentos indicados. |
| 520 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 521 | ` className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" ` | Aplica clases de estilo mediante ` "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3" `. |
| 522 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 523 | ` <option value="ACTIVO">Activo</option> ` | Define una opción seleccionable. |
| 524 | ` <option value="INACTIVO">Inactivo</option> ` | Define una opción seleccionable. |
| 525 | ` </select> ` | Cierra el elemento ` select `. |
| 526 | ` </label> ` | Cierra el elemento ` label `. |
| 528 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 529 | ` <p role="alert" className="text-sm text-red-600"> ` | Añade un párrafo. |
| 530 | ` {errorFormulario} ` | Aporta texto o contenido al elemento abierto. |
| 531 | ` </p> ` | Cierra el elemento ` p `. |
| 532 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 534 | ` <div className="flex justify-end gap-3 pt-3"> ` | Agrupa elementos en un contenedor. |
| 535 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 536 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 537 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 538 | ` onClick={() => setFormularioAbierto(false)} ` | Define la acción al pulsar mediante ` {() => setFormularioAbierto(false)} `. |
| 539 | ` className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold" `. |
| 540 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 541 | ` Cancelar ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 542 | ` </button> ` | Cierra el elemento ` button `. |
| 543 | ` <button ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 544 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 545 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 546 | ` className="rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50" `. |
| 547 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 548 | ` {guardando ? "Guardando..." : "Guardar comprador"} ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 549 | ` </button> ` | Cierra el elemento ` button `. |
| 550 | ` </div> ` | Cierra el elemento ` div `. |
| 551 | ` </form> ` | Cierra el elemento ` form `. |
| 552 | ` </div> ` | Cierra el elemento ` div `. |
| 553 | ` </div> ` | Cierra el elemento ` div `. |
| 554 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 556 | ` {compradorDetalle && ( ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 557 | ` <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"> ` | Agrupa elementos en un contenedor. |
| 558 | ` <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"> ` | Agrupa elementos en un contenedor. |
| 559 | ` <div className="mb-5 flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 560 | ` <h2 className="text-xl font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 561 | ` Detalle del comprador ` | Aporta texto o contenido al elemento abierto. |
| 562 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 563 | ` <button ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 564 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 565 | ` onClick={() => setCompradorDetalle(null)} ` | Define la acción al pulsar mediante ` {() => setCompradorDetalle(null)} `. |
| 566 | ` aria-label="Cerrar detalle" ` | Proporciona un nombre accesible mediante ` "Cerrar detalle" `. |
| 567 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 568 | ` <X size={22} /> ` | Renderiza el componente ` X `. |
| 569 | ` </button> ` | Cierra el elemento ` button `. |
| 570 | ` </div> ` | Cierra el elemento ` div `. |
| 572 | ` <div className="space-y-3 text-sm"> ` | Agrupa elementos en un contenedor. |
| 573 | ` {[ ` | Abre o cierra los delimitadores de la estructura. |
| 574 | ` ["Nombres", compradorDetalle.nombres], ` | Aporta texto o contenido al elemento abierto. |
| 575 | ` ["Apellidos", compradorDetalle.apellidos], ` | Aporta texto o contenido al elemento abierto. |
| 576 | ` ["CI/NIT", compradorDetalle.ciNit \|\| "No registrado"], ` | Aporta texto o contenido al elemento abierto. |
| 577 | ` ["Teléfono", compradorDetalle.telefono], ` | Aporta texto o contenido al elemento abierto. |
| 578 | ` ["Correo", compradorDetalle.email \|\| "No registrado"], ` | Aporta texto o contenido al elemento abierto. |
| 579 | ` ["Dirección", compradorDetalle.direccion \|\| "No registrada"], ` | Aporta texto o contenido al elemento abierto. |
| 580 | ` ["Estado", compradorDetalle.estado], ` | Aporta texto o contenido al elemento abierto. |
| 581 | ` ["Registro", fecha(compradorDetalle.fechaRegistro)], ` | Invoca ` fecha ` con los argumentos indicados. |
| 582 | ` ].map(([etiqueta, valor]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 583 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 584 | ` key={etiqueta} ` | Identifica el elemento dentro de la lista de React mediante ` {etiqueta} `. |
| 585 | ` className="flex justify-between gap-4 border-b border-slate-100 py-2" ` | Aplica clases de estilo mediante ` "flex justify-between gap-4 border-b border-slate-100 py-2" `. |
| 586 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 587 | ` <span className="text-slate-500">{etiqueta}</span> ` | Agrupa contenido dentro de una línea. |
| 588 | ` <span className="text-right font-semibold text-slate-900"> ` | Agrupa contenido dentro de una línea. |
| 589 | ` {valor} ` | Aporta texto o contenido al elemento abierto. |
| 590 | ` </span> ` | Cierra el elemento ` span `. |
| 591 | ` </div> ` | Cierra el elemento ` div `. |
| 592 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 593 | ` </div> ` | Cierra el elemento ` div `. |
| 595 | ` <button ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 596 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 597 | ` onClick={() => setCompradorDetalle(null)} ` | Define la acción al pulsar mediante ` {() => setCompradorDetalle(null)} `. |
| 598 | ` className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white" ` | Aplica clases de estilo mediante ` "mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white" `. |
| 599 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 600 | ` Cerrar ` | Completa la declaración o expresión en ` fecha ` con el fragmento indicado. |
| 601 | ` </button> ` | Cierra el elemento ` button `. |
| 602 | ` </div> ` | Cierra el elemento ` div `. |
| 603 | ` </div> ` | Cierra el elemento ` div `. |
| 604 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 605 | ` </div> ` | Cierra el elemento ` div `. |
| 606 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 607 | ` } ` | Abre o cierra los delimitadores de la estructura. |
