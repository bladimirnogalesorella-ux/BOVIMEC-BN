# frontend/src/pages/compras/ComprasGanadoPage.tsx

Pantalla o rutas de BoviMec y acciones disponibles en la interfaz.

[Abrir el archivo del proyecto](../../../../../frontend/src/pages/compras/ComprasGanadoPage.tsx)

1.026 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 3 | ` useEffect, ` | Incluye ` useEffect ` en la lista de elementos, argumentos o campos actual. |
| 4 | ` useMemo, ` | Incluye ` useMemo ` en la lista de elementos, argumentos o campos actual. |
| 5 | ` useState, ` | Incluye ` useState ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` type FormEvent, ` | Declara un tipo con el nombre ` FormEvent `. |
| 7 | ` } from "react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 9 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 10 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 11 | ` Beef, ` | Incluye ` Beef ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` CheckCircle2, ` | Incluye ` CheckCircle2 ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` History, ` | Incluye ` History ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` Search, ` | Incluye ` Search ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` ShoppingCart, ` | Incluye ` ShoppingCart ` en la lista de elementos, argumentos o campos actual. |
| 18 | ` UserRoundPlus, ` | Incluye ` UserRoundPlus ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 22 | ` import EnlaceVolver from "../../components/layout/EnlaceVolver"; ` | Importa los símbolos indicados desde ` ../../components/layout/EnlaceVolver `. |
| 24 | ` const API = ""; ` | Declara ` API ` y le asigna ` "" `. |
| 26 | ` // ============================================== ` | Comentario o separador visual del código. |
| 27 | ` // TIPOS REALES DEL BACKEND ` | Comentario que describe ` TIPOS REALES DEL BACKEND `. |
| 28 | ` // ============================================== ` | Comentario o separador visual del código. |
| 30 | ` type Proveedor = { ` | Declara un tipo con el nombre ` Proveedor `. |
| 31 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 32 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 33 | ` numeroDocumento: string \| null; ` | Especifica el valor o tipo de ` numeroDocumento ` mediante ` string \| null `. |
| 34 | ` telefono: string; ` | Especifica el valor o tipo de ` telefono ` mediante ` string `. |
| 35 | ` activo: boolean; ` | Especifica el valor o tipo de ` activo ` mediante ` boolean `. |
| 36 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 38 | ` type Ganado = { ` | Declara un tipo con el nombre ` Ganado `. |
| 39 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 40 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 41 | ` nombreIdentificador: string; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string `. |
| 42 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 43 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 45 | ` type DetalleCompra = { ` | Declara un tipo con el nombre ` DetalleCompra `. |
| 46 | ` ganadoId: string; ` | Especifica el valor o tipo de ` ganadoId ` mediante ` string `. |
| 47 | ` precioCompra: string; ` | Especifica el valor o tipo de ` precioCompra ` mediante ` string `. |
| 48 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` type Compra = { ` | Declara un tipo con el nombre ` Compra `. |
| 51 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 52 | ` proveedorNombre: string; ` | Especifica el valor o tipo de ` proveedorNombre ` mediante ` string `. |
| 53 | ` fechaCompra: string; ` | Especifica el valor o tipo de ` fechaCompra ` mediante ` string `. |
| 54 | ` observaciones: string; ` | Especifica el valor o tipo de ` observaciones ` mediante ` string `. |
| 55 | ` total: string; ` | Especifica el valor o tipo de ` total ` mediante ` string `. |
| 56 | ` detalles: DetalleCompra[]; ` | Especifica el valor o tipo de ` detalles ` mediante ` DetalleCompra[] `. |
| 57 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 59 | ` type DatosCompras = { ` | Declara un tipo con el nombre ` DatosCompras `. |
| 60 | ` proveedoresGanado: Proveedor[]; ` | Especifica el valor o tipo de ` proveedoresGanado ` mediante ` Proveedor[] `. |
| 61 | ` comprasGanado: Compra[]; ` | Especifica el valor o tipo de ` comprasGanado ` mediante ` Compra[] `. |
| 62 | ` ganadoAdministrativo: Ganado[]; ` | Especifica el valor o tipo de ` ganadoAdministrativo ` mediante ` Ganado[] `. |
| 63 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` type ResultadoProveedor = { ` | Declara un tipo con el nombre ` ResultadoProveedor `. |
| 66 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 67 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 68 | ` proveedor: { id: string } \| null; ` | Especifica el valor o tipo de ` proveedor ` mediante ` { id: string } \| null `. |
| 69 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` type ResultadoCompra = { ` | Declara un tipo con el nombre ` ResultadoCompra `. |
| 72 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 73 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 74 | ` compra: { id: string } \| null; ` | Especifica el valor o tipo de ` compra ` mediante ` { id: string } \| null `. |
| 75 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` // ============================================== ` | Comentario o separador visual del código. |
| 78 | ` // CONSULTAS GRAPHQL EXISTENTES ` | Comentario que describe ` CONSULTAS GRAPHQL EXISTENTES `. |
| 79 | ` // ============================================== ` | Comentario o separador visual del código. |
| 81 | `` const CONSULTA = ` `` | Declara ` CONSULTA ` y le asigna `` ` ``. |
| 82 | ` query ComprasBoviMec { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ComprasBoviMec `. |
| 83 | ` proveedoresGanado { ` | Solicita el campo GraphQL ` proveedoresGanado ` y abre su selección de campos internos. |
| 84 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 85 | ` nombre ` | Solicita los campos GraphQL ` nombre ` para esta respuesta. |
| 86 | ` numeroDocumento ` | Solicita los campos GraphQL ` numeroDocumento ` para esta respuesta. |
| 87 | ` telefono ` | Solicita los campos GraphQL ` telefono ` para esta respuesta. |
| 88 | ` activo ` | Solicita los campos GraphQL ` activo ` para esta respuesta. |
| 89 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 90 | ` comprasGanado { ` | Solicita el campo GraphQL ` comprasGanado ` y abre su selección de campos internos. |
| 91 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 92 | ` proveedorNombre ` | Solicita los campos GraphQL ` proveedorNombre ` para esta respuesta. |
| 93 | ` fechaCompra ` | Solicita los campos GraphQL ` fechaCompra ` para esta respuesta. |
| 94 | ` observaciones ` | Solicita los campos GraphQL ` observaciones ` para esta respuesta. |
| 95 | ` total ` | Solicita los campos GraphQL ` total ` para esta respuesta. |
| 96 | ` detalles { ` | Solicita el campo GraphQL ` detalles ` y abre su selección de campos internos. |
| 97 | ` ganadoId ` | Solicita los campos GraphQL ` ganadoId ` para esta respuesta. |
| 98 | ` precioCompra ` | Solicita los campos GraphQL ` precioCompra ` para esta respuesta. |
| 99 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 101 | ` ganadoAdministrativo { ` | Solicita el campo GraphQL ` ganadoAdministrativo ` y abre su selección de campos internos. |
| 102 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 103 | ` codigo ` | Solicita los campos GraphQL ` codigo ` para esta respuesta. |
| 104 | ` nombreIdentificador ` | Solicita los campos GraphQL ` nombreIdentificador ` para esta respuesta. |
| 105 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 106 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 108 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 110 | `` const CREAR_PROVEEDOR = ` `` | Declara ` CREAR_PROVEEDOR ` y le asigna `` ` ``. |
| 111 | ` mutation CrearProveedor( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CrearProveedor `. |
| 112 | ` $datos: NuevoProveedorGanadoInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: NuevoProveedorGanadoInput! `. |
| 113 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 114 | ` registrarProveedorGanado(datos: $datos) { ` | Solicita el campo GraphQL ` registrarProveedorGanado ` y abre su selección de campos internos. |
| 115 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 116 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 117 | ` proveedor { ` | Solicita el campo GraphQL ` proveedor ` y abre su selección de campos internos. |
| 118 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 119 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 122 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 124 | `` const CREAR_COMPRA = ` `` | Declara ` CREAR_COMPRA ` y le asigna `` ` ``. |
| 125 | ` mutation CrearCompra( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CrearCompra `. |
| 126 | ` $datos: NuevaCompraGanadoInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: NuevaCompraGanadoInput! `. |
| 127 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` registrarCompraGanado(datos: $datos) { ` | Solicita el campo GraphQL ` registrarCompraGanado ` y abre su selección de campos internos. |
| 129 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 130 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 131 | ` compra { ` | Solicita el campo GraphQL ` compra ` y abre su selección de campos internos. |
| 132 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 133 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 135 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 136 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 138 | ` // ============================================== ` | Comentario o separador visual del código. |
| 139 | ` // CONEXIÓN CON DJANGO ` | Comentario que describe ` CONEXIÓN CON DJANGO `. |
| 140 | ` // ============================================== ` | Comentario o separador visual del código. |
| 142 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 143 | ` const parte = document.cookie ` | Declara ` parte ` y le asigna ` document.cookie `. |
| 144 | ` .split("; ") ` | Divide el texto según el separador indicado. |
| 145 | ` .find((item) => item.startsWith(nombre + "=")); ` | Invoca ` .find ` con los argumentos indicados. |
| 147 | ` return parte ` | Devuelve ` parte ` al llamador. |
| 148 | ` ? decodeURIComponent(parte.substring(nombre.length + 1)) ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 149 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 150 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 152 | ` async function graphql<T>( ` | Declara una función con el nombre ` graphql `. |
| 153 | ` query: string, ` | Especifica el valor o tipo de ` query ` mediante ` string `. |
| 154 | ` variables: Record<string, unknown> = {}, ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, unknown> = {} `. |
| 155 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 156 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 157 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 158 | `` `${API}/api/auth/csrf/`, `` | Incluye `` `${API}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 159 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 160 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 161 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 162 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 163 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 165 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 166 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 167 | ` "No se pudo verificar la sesión administrativa." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 168 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 169 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 171 | ` const csrfDatos: { ` | Declara ` csrfDatos ` con el tipo o valor que sigue. |
| 172 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 173 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 174 | ` } = await csrfRespuesta.json(); ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados. |
| 176 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 177 | ` obtenerCookie("csrftoken") \|\| ` | Invoca ` obtenerCookie ` con los argumentos indicados. |
| 178 | ` csrfDatos.csrfToken \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 179 | ` csrfDatos.csrf_token \|\| ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 180 | ` ""; ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 182 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 183 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 184 | ` "No se encontró el token CSRF." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 185 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 186 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 188 | `` const respuesta = await fetch(`${API}/graphql/`, { `` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 189 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 190 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 191 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 192 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 193 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 194 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 195 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 196 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 197 | ` query, ` | Incluye ` query ` en la lista de elementos, argumentos o campos actual. |
| 198 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 199 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 200 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 202 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 203 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 204 | `` `Error HTTP ${respuesta.status} al consultar Django.` `` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 205 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 206 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 208 | ` const resultado: { ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 209 | ` data?: T; ` | Define la propiedad opcional ` data ` mediante ` T `. |
| 210 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 211 | ` } = await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 213 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 214 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 215 | ` resultado.errors ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 216 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 217 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 218 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 219 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 221 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 222 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 223 | ` "Django no devolvió los datos solicitados." ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 224 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 228 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 230 | ` // ============================================== ` | Comentario o separador visual del código. |
| 231 | ` // UTILIDADES ` | Comentario que describe ` UTILIDADES `. |
| 232 | ` // ============================================== ` | Comentario o separador visual del código. |
| 234 | ` function fechaHoy(): string { ` | Declara una función con el nombre ` fechaHoy `. |
| 235 | ` const partes = new Intl.DateTimeFormat("en-CA", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 236 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 237 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 238 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 239 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 240 | ` }).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 242 | ` const parte = (tipo: string) => ` | Declara ` parte ` y le asigna ` (tipo: string) => `. |
| 243 | ` partes.find((item) => item.type === tipo)?.value ?? ""; ` | Invoca ` partes.find ` con los argumentos indicados. |
| 245 | `` return `${parte("year")}-${parte("month")}-${parte("day")}`; `` | Devuelve `` `${parte("year")}-${parte("month")}-${parte("day")}` `` al llamador. |
| 246 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 248 | ` function precioValido(valor: string): string \| null { ` | Declara una función con el nombre ` precioValido `. |
| 249 | ` const texto = valor.trim().replace(",", "."); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 251 | ` if (!/^\d{1,10}(\.\d{1,2})?$/.test(texto)) { ` | Decide si ejecuta la rama según ` (!/^\d{1,10}(\.\d{1,2})?$/.test(texto)) `. |
| 252 | ` return null; ` | Devuelve ` null ` al llamador. |
| 253 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` const numero = Number(texto); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 257 | ` if (!Number.isFinite(numero)) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero)) `. |
| 258 | ` return null; ` | Devuelve ` null ` al llamador. |
| 259 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 261 | ` return numero.toFixed(2); ` | Devuelve ` numero.toFixed(2) ` al llamador. |
| 262 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 264 | ` function dinero(valor: number \| string): string { ` | Declara una función con el nombre ` dinero `. |
| 265 | `` return `Bs ${Number(valor).toLocaleString("es-BO", { `` | Devuelve `` `Bs ${Number(valor).toLocaleString("es-BO", { `` al llamador. |
| 266 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 267 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 268 | `` })}`; `` | Abre o cierra los delimitadores de la estructura. |
| 269 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 271 | ` const CAMPO = ` | Declara ` CAMPO ` con el tipo o valor que sigue. |
| 272 | ` "w-full rounded-xl border border-slate-300 bg-white " + ` | Completa la declaración o expresión en ` dinero ` con el fragmento indicado. |
| 273 | ` "px-3 py-2.5 text-sm outline-none focus:border-blue-500"; ` | Completa la declaración o expresión en ` dinero ` con el fragmento indicado. |
| 275 | ` const BOTON = ` | Declara ` BOTON ` con el tipo o valor que sigue. |
| 276 | ` "rounded-xl bg-yellow-200 px-4 py-2.5 " + ` | Completa la declaración o expresión en ` dinero ` con el fragmento indicado. |
| 277 | ` "text-sm font-bold text-slate-900 " + ` | Completa la declaración o expresión en ` dinero ` con el fragmento indicado. |
| 278 | ` "hover:bg-yellow-300 disabled:opacity-50"; ` | Especifica el valor o tipo de ` hover ` mediante ` bg-yellow-300 disabled:opacity-50" `. |
| 280 | ` // ============================================== ` | Comentario o separador visual del código. |
| 281 | ` // COMPONENTE PRINCIPAL ` | Comentario que describe ` COMPONENTE PRINCIPAL `. |
| 282 | ` // ============================================== ` | Comentario o separador visual del código. |
| 284 | ` export default function ComprasGanadoPage() { ` | Declara una función con el nombre ` ComprasGanadoPage `. |
| 285 | ` const hoy = fechaHoy(); ` | Invoca ` fechaHoy ` con los argumentos indicados y guarda el resultado en ` hoy `. |
| 287 | ` const [datos, setDatos] = ` | Declara ` [datos, setDatos] ` con el tipo o valor que sigue. |
| 288 | ` useState<DatosCompras \| null>(null); ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 290 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 291 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 292 | ` const [revision, setRevision] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [revision, setRevision] `. |
| 294 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 295 | ` const [exito, setExito] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [exito, setExito] `. |
| 297 | ` const [mostrarProveedor, setMostrarProveedor] = ` | Declara ` [mostrarProveedor, setMostrarProveedor] ` con el tipo o valor que sigue. |
| 298 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 300 | ` const [mostrarCompra, setMostrarCompra] = ` | Declara ` [mostrarCompra, setMostrarCompra] ` con el tipo o valor que sigue. |
| 301 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 303 | ` // Proveedor ` | Comentario que describe ` Proveedor `. |
| 304 | ` const [nombreProveedor, setNombreProveedor] = ` | Declara ` [nombreProveedor, setNombreProveedor] ` con el tipo o valor que sigue. |
| 305 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 307 | ` const [documento, setDocumento] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [documento, setDocumento] `. |
| 308 | ` const [telefono, setTelefono] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [telefono, setTelefono] `. |
| 309 | ` const [direccion, setDireccion] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [direccion, setDireccion] `. |
| 311 | ` // Compra ` | Comentario que describe ` Compra `. |
| 312 | ` const [proveedorId, setProveedorId] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [proveedorId, setProveedorId] `. |
| 313 | ` const [fechaCompra, setFechaCompra] = useState(hoy); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [fechaCompra, setFechaCompra] `. |
| 314 | ` const [observaciones, setObservaciones] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [observaciones, setObservaciones] `. |
| 315 | ` const [busqueda, setBusqueda] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [busqueda, setBusqueda] `. |
| 317 | ` const [seleccion, setSeleccion] = useState< ` | Declara ` [seleccion, setSeleccion] ` y le asigna ` useState< `. |
| 318 | ` Record<string, string> ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 319 | ` >({}); ` | Abre o cierra los delimitadores de la estructura. |
| 321 | ` // ========================================== ` | Comentario o separador visual del código. |
| 322 | ` // CARGAR DATOS ` | Comentario que describe ` CARGAR DATOS `. |
| 323 | ` // ========================================== ` | Comentario o separador visual del código. |
| 325 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 326 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 328 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 329 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 331 | ` graphql<DatosCompras>( ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 332 | ` CONSULTA, ` | Incluye ` CONSULTA ` en la lista de elementos, argumentos o campos actual. |
| 333 | ` {}, ` | Abre o cierra los delimitadores de la estructura. |
| 334 | ` controller.signal ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 335 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 336 | ` .then((respuesta) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 337 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 338 | ` setDatos(respuesta); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 339 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 340 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 341 | ` .catch((fallo: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 342 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 343 | ` setDatos(null); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 344 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 345 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 346 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 347 | ` : "No se pudieron cargar los datos." ` | Continúa la expresión con ` : "No se pudieron cargar los datos." `. |
| 348 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 349 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 350 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 351 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 352 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 353 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 354 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 355 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 357 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 358 | ` }, [revision]); ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 360 | ` // ========================================== ` | Comentario o separador visual del código. |
| 361 | ` // ANIMALES SIN COMPRA REGISTRADA ` | Comentario que describe ` ANIMALES SIN COMPRA REGISTRADA `. |
| 362 | ` // ========================================== ` | Comentario o separador visual del código. |
| 364 | ` const animalesDisponibles = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` animalesDisponibles `. |
| 365 | ` if (!datos) return []; ` | Decide si ejecuta la rama según ` (!datos) return []; `. |
| 367 | ` const comprados = new Set( ` | Invoca ` Set ` con los argumentos indicados y guarda el resultado en ` comprados `. |
| 368 | ` datos.comprasGanado.flatMap((compra) => ` | Invoca ` datos.comprasGanado.flatMap ` con los argumentos indicados. |
| 369 | ` compra.detalles.map((detalle) => ` | Transforma cada elemento mediante la función indicada. |
| 370 | ` String(detalle.ganadoId) ` | Invoca ` String ` con los argumentos indicados. |
| 371 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 372 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 373 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 375 | ` return datos.ganadoAdministrativo.filter( ` | Devuelve ` datos.ganadoAdministrativo.filter( ` al llamador. |
| 376 | ` (animal) => !comprados.has(String(animal.id)) ` | Invoca ` comprados.has ` con los argumentos indicados. |
| 377 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 378 | ` }, [datos]); ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 380 | ` const animalesFiltrados = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` animalesFiltrados `. |
| 381 | ` const texto = busqueda.trim().toLowerCase(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 383 | ` return animalesDisponibles.filter( ` | Devuelve ` animalesDisponibles.filter( ` al llamador. |
| 384 | ` (animal) => ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 385 | ` animal.codigo.toLowerCase().includes(texto) \|\| ` | Invoca ` animal.codigo.toLowerCase ` con los argumentos indicados. |
| 386 | ` animal.nombreIdentificador ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 387 | ` .toLowerCase() ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 388 | ` .includes(texto) ` | Invoca ` .includes ` con los argumentos indicados. |
| 389 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 390 | ` }, [animalesDisponibles, busqueda]); ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 392 | ` const seleccionados = Object.entries(seleccion); ` | Invoca ` Object.entries ` con los argumentos indicados y guarda el resultado en ` seleccionados `. |
| 394 | ` const preciosCorrectos = seleccionados.every( ` | Invoca ` seleccionados.every ` con los argumentos indicados y guarda el resultado en ` preciosCorrectos `. |
| 395 | ` ([, precio]) => precioValido(precio) !== null ` | Invoca ` precioValido ` con los argumentos indicados. |
| 396 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 398 | ` const totalCompra = seleccionados.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalCompra `. |
| 399 | ` (total, [, precio]) => ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 400 | ` total + Number(precioValido(precio) ?? 0), ` | Invoca ` Number ` con los argumentos indicados. |
| 401 | ` 0 ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 402 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 404 | ` const totalHistorico = ` | Declara ` totalHistorico ` con el tipo o valor que sigue. |
| 405 | ` datos?.comprasGanado.reduce( ` | Acumula los elementos en un resultado. |
| 406 | ` (total, compra) => total + Number(compra.total), ` | Invoca ` Number ` con los argumentos indicados. |
| 407 | ` 0 ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 408 | ` ) ?? 0; ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 410 | ` const mapaAnimales = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` mapaAnimales `. |
| 411 | ` return new Map( ` | Devuelve ` new Map( ` al llamador. |
| 412 | ` (datos?.ganadoAdministrativo ?? []).map( ` | Transforma cada elemento mediante la función indicada. |
| 413 | ` (animal) => [animal.id, animal] ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 414 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 415 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 416 | ` }, [datos]); ` | Completa la declaración o expresión en ` ComprasGanadoPage ` con el fragmento indicado. |
| 418 | ` function actualizar() { ` | Declara una función con el nombre ` actualizar `. |
| 419 | ` setRevision((valor) => valor + 1); ` | Invoca ` setRevision ` con los argumentos indicados. |
| 420 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 422 | ` // ========================================== ` | Comentario o separador visual del código. |
| 423 | ` // REGISTRAR PROVEEDOR ` | Comentario que describe ` REGISTRAR PROVEEDOR `. |
| 424 | ` // ========================================== ` | Comentario o separador visual del código. |
| 426 | ` async function guardarProveedor( ` | Declara una función con el nombre ` guardarProveedor `. |
| 427 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 428 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 429 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 431 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 433 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 434 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 435 | ` setExito(""); ` | Invoca ` setExito ` con los argumentos indicados. |
| 437 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 438 | ` const respuesta = await graphql<{ ` | Declara ` respuesta ` y le asigna ` await graphql<{ `. |
| 439 | ` registrarProveedorGanado: ResultadoProveedor; ` | Especifica el valor o tipo de ` registrarProveedorGanado ` mediante ` ResultadoProveedor `. |
| 440 | ` }>(CREAR_PROVEEDOR, { ` | Completa la declaración o expresión en ` guardarProveedor ` con el fragmento indicado. |
| 441 | ` datos: { ` | Especifica el valor o tipo de ` datos ` mediante ` { `. |
| 442 | ` nombre: nombreProveedor.trim(), ` | Especifica el valor o tipo de ` nombre ` mediante ` nombreProveedor.trim() `. |
| 443 | ` numeroDocumento: documento.trim() \|\| null, ` | Especifica el valor o tipo de ` numeroDocumento ` mediante ` documento.trim() \|\| null `. |
| 444 | ` telefono: telefono.trim(), ` | Especifica el valor o tipo de ` telefono ` mediante ` telefono.trim() `. |
| 445 | ` direccion: direccion.trim(), ` | Especifica el valor o tipo de ` direccion ` mediante ` direccion.trim() `. |
| 446 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 447 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 449 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 450 | ` respuesta.registrarProveedorGanado; ` | Completa la declaración o expresión en ` guardarProveedor ` con el fragmento indicado. |
| 452 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 453 | ` throw new Error(resultado.mensaje); ` | Interrumpe la operación con ` new Error(resultado.mensaje); `. |
| 454 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 456 | ` if (resultado.proveedor) { ` | Decide si ejecuta la rama según ` (resultado.proveedor) `. |
| 457 | ` setProveedorId(resultado.proveedor.id); ` | Invoca ` setProveedorId ` con los argumentos indicados. |
| 458 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 460 | ` setMostrarProveedor(false); ` | Invoca ` setMostrarProveedor ` con los argumentos indicados. |
| 461 | ` setNombreProveedor(""); ` | Invoca ` setNombreProveedor ` con los argumentos indicados. |
| 462 | ` setDocumento(""); ` | Invoca ` setDocumento ` con los argumentos indicados. |
| 463 | ` setTelefono(""); ` | Invoca ` setTelefono ` con los argumentos indicados. |
| 464 | ` setDireccion(""); ` | Invoca ` setDireccion ` con los argumentos indicados. |
| 466 | ` setExito(resultado.mensaje); ` | Invoca ` setExito ` con los argumentos indicados. |
| 467 | ` actualizar(); ` | Invoca ` actualizar ` con los argumentos indicados. |
| 468 | ` } catch (fallo: unknown) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 469 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 470 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` guardarProveedor ` con el fragmento indicado. |
| 471 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 472 | ` : "No se pudo registrar el proveedor." ` | Continúa la expresión con ` : "No se pudo registrar el proveedor." `. |
| 473 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 474 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 475 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 476 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 477 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 479 | ` // ========================================== ` | Comentario o separador visual del código. |
| 480 | ` // REGISTRAR COMPRA ` | Comentario que describe ` REGISTRAR COMPRA `. |
| 481 | ` // ========================================== ` | Comentario o separador visual del código. |
| 483 | ` async function guardarCompra( ` | Declara una función con el nombre ` guardarCompra `. |
| 484 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 485 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 486 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 488 | ` if (guardando \|\| cargando \|\| !datos) return; ` | Decide si ejecuta la rama según ` (guardando \|\| cargando \|\| !datos) return; `. |
| 490 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 491 | ` setExito(""); ` | Invoca ` setExito ` con los argumentos indicados. |
| 493 | ` if (!proveedorId) { ` | Decide si ejecuta la rama según ` (!proveedorId) `. |
| 494 | ` setError("Selecciona un proveedor."); ` | Invoca ` setError ` con los argumentos indicados. |
| 495 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 496 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 498 | ` if (!fechaCompra \|\| fechaCompra > hoy) { ` | Decide si ejecuta la rama según ` (!fechaCompra \|\| fechaCompra > hoy) `. |
| 499 | ` setError("La fecha de compra no es válida."); ` | Invoca ` setError ` con los argumentos indicados. |
| 500 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 501 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 503 | ` if (!seleccionados.length) { ` | Decide si ejecuta la rama según ` (!seleccionados.length) `. |
| 504 | ` setError("Selecciona al menos un animal."); ` | Invoca ` setError ` con los argumentos indicados. |
| 505 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 506 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 508 | ` if (!preciosCorrectos) { ` | Decide si ejecuta la rama según ` (!preciosCorrectos) `. |
| 509 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 510 | ` "Cada animal necesita un precio válido " + ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 511 | ` "con máximo dos decimales." ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 512 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 514 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 516 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 518 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 519 | ` const respuesta = await graphql<{ ` | Declara ` respuesta ` y le asigna ` await graphql<{ `. |
| 520 | ` registrarCompraGanado: ResultadoCompra; ` | Especifica el valor o tipo de ` registrarCompraGanado ` mediante ` ResultadoCompra `. |
| 521 | ` }>(CREAR_COMPRA, { ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 522 | ` datos: { ` | Especifica el valor o tipo de ` datos ` mediante ` { `. |
| 523 | ` proveedorId, ` | Incluye ` proveedorId ` en la lista de elementos, argumentos o campos actual. |
| 524 | ` fechaCompra, ` | Incluye ` fechaCompra ` en la lista de elementos, argumentos o campos actual. |
| 525 | ` observaciones: observaciones.trim(), ` | Especifica el valor o tipo de ` observaciones ` mediante ` observaciones.trim() `. |
| 526 | ` detalles: seleccionados.map( ` | Especifica el valor o tipo de ` detalles ` mediante ` seleccionados.map( `. |
| 527 | ` ([ganadoId, precioCompra]) => ({ ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 528 | ` ganadoId, ` | Incluye ` ganadoId ` en la lista de elementos, argumentos o campos actual. |
| 529 | ` precioCompra: precioValido(precioCompra), ` | Especifica el valor o tipo de ` precioCompra ` mediante ` precioValido(precioCompra) `. |
| 530 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 531 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 532 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 533 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 535 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 536 | ` respuesta.registrarCompraGanado; ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 538 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 539 | ` throw new Error(resultado.mensaje); ` | Interrumpe la operación con ` new Error(resultado.mensaje); `. |
| 540 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 542 | ` setExito(resultado.mensaje); ` | Invoca ` setExito ` con los argumentos indicados. |
| 543 | ` setMostrarCompra(false); ` | Invoca ` setMostrarCompra ` con los argumentos indicados. |
| 544 | ` setSeleccion({}); ` | Invoca ` setSeleccion ` con los argumentos indicados. |
| 545 | ` setProveedorId(""); ` | Invoca ` setProveedorId ` con los argumentos indicados. |
| 546 | ` setObservaciones(""); ` | Invoca ` setObservaciones ` con los argumentos indicados. |
| 547 | ` setFechaCompra(hoy); ` | Invoca ` setFechaCompra ` con los argumentos indicados. |
| 548 | ` setBusqueda(""); ` | Invoca ` setBusqueda ` con los argumentos indicados. |
| 550 | ` actualizar(); ` | Invoca ` actualizar ` con los argumentos indicados. |
| 551 | ` } catch (fallo: unknown) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 552 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 553 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 554 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 555 | ` : "No se pudo registrar la compra." ` | Continúa la expresión con ` : "No se pudo registrar la compra." `. |
| 556 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 557 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 558 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 559 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 560 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 562 | ` // ========================================== ` | Comentario o separador visual del código. |
| 563 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 564 | ` // ========================================== ` | Comentario o separador visual del código. |
| 566 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 567 | ` <main className="min-h-screen bg-[#f3f4f8] px-4 py-6"> ` | Identifica el contenido principal. |
| 568 | ` <div className="mx-auto max-w-6xl space-y-5"> ` | Agrupa elementos en un contenedor. |
| 569 | ` <EnlaceVolver /> ` | Renderiza el componente ` EnlaceVolver `. |
| 571 | ` {/* CABECERA */} ` | Comentario que describe ` CABECERA `. |
| 572 | ` <header className="flex flex-wrap items-center justify-between gap-3"> ` | Identifica el encabezado de la página o sección. |
| 573 | ` <div> ` | Agrupa elementos en un contenedor. |
| 574 | ` <div className="flex items-center gap-2"> ` | Agrupa elementos en un contenedor. |
| 575 | ` <ShoppingCart ` | Aporta texto o contenido al elemento abierto. |
| 576 | ` className="text-emerald-600" ` | Aplica clases de estilo mediante ` "text-emerald-600" `. |
| 577 | ` size={24} ` | Configura el atributo ` size ` mediante ` {24} `. |
| 578 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 579 | ` <h1 className="text-2xl font-bold text-slate-900"> ` | Muestra el encabezado principal. |
| 580 | ` Compras de ganado ` | Aporta texto o contenido al elemento abierto. |
| 581 | ` </h1> ` | Cierra el elemento ` h1 `. |
| 582 | ` </div> ` | Cierra el elemento ` div `. |
| 583 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 584 | ` Adquisiciones, proveedores y costos por animal. ` | Aporta texto o contenido al elemento abierto. |
| 585 | ` </p> ` | Cierra el elemento ` p `. |
| 586 | ` </div> ` | Cierra el elemento ` div `. |
| 588 | ` <div className="flex flex-wrap gap-2"> ` | Agrupa elementos en un contenedor. |
| 589 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 590 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 591 | ` onClick={actualizar} ` | Define la acción al pulsar mediante ` {actualizar} `. |
| 592 | ` disabled={cargando \|\| guardando} ` | Determina si el control está deshabilitado mediante ` {cargando \|\| guardando} `. |
| 593 | ` className="rounded-xl border bg-white p-3" ` | Aplica clases de estilo mediante ` "rounded-xl border bg-white p-3" `. |
| 594 | ` title="Actualizar" ` | Configura el atributo ` title ` mediante ` "Actualizar" `. |
| 595 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 596 | ` <RefreshCw size={18} /> ` | Renderiza el componente ` RefreshCw `. |
| 597 | ` </button> ` | Cierra el elemento ` button `. |
| 599 | ` <button ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 600 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 601 | ` onClick={() => setMostrarProveedor((v) => !v)} ` | Define la acción al pulsar mediante ` {() => setMostrarProveedor((v) => !v)} `. |
| 602 | ` className="rounded-xl border border-emerald-500 bg-white px-4 py-2.5 text-sm font-bold text-emerald-700" ` | Aplica clases de estilo mediante ` "rounded-xl border border-emerald-500 bg-white px-4 py-2.5 text-sm font-bold text-emerald-700" `. |
| 603 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 604 | ` <span className="inline-flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 605 | ` <UserRoundPlus size={17} /> ` | Renderiza el componente ` UserRoundPlus `. |
| 606 | ` Nuevo proveedor ` | Aporta texto o contenido al elemento abierto. |
| 607 | ` </span> ` | Cierra el elemento ` span `. |
| 608 | ` </button> ` | Cierra el elemento ` button `. |
| 610 | ` <button ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 611 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 612 | ` onClick={() => setMostrarCompra(true)} ` | Define la acción al pulsar mediante ` {() => setMostrarCompra(true)} `. |
| 613 | ` className={BOTON} ` | Aplica clases de estilo mediante ` {BOTON} `. |
| 614 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 615 | ` <span className="inline-flex items-center gap-2"> ` | Agrupa contenido dentro de una línea. |
| 616 | ` <Plus size={17} /> ` | Renderiza el componente ` Plus `. |
| 617 | ` Registrar compra ` | Aporta texto o contenido al elemento abierto. |
| 618 | ` </span> ` | Cierra el elemento ` span `. |
| 619 | ` </button> ` | Cierra el elemento ` button `. |
| 620 | ` </div> ` | Cierra el elemento ` div `. |
| 621 | ` </header> ` | Cierra el elemento ` header `. |
| 623 | ` {/* MENSAJES */} ` | Comentario que describe ` MENSAJES `. |
| 624 | ` {error && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 625 | ` <div ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 626 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 627 | ` className="flex gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 628 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 629 | ` <AlertCircle size={18} className="shrink-0" /> ` | Renderiza el componente ` AlertCircle `. |
| 630 | ` {error} ` | Aporta texto o contenido al elemento abierto. |
| 631 | ` </div> ` | Cierra el elemento ` div `. |
| 632 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 634 | ` {exito && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 635 | ` <div ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 636 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 637 | ` className="flex gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700" ` | Aplica clases de estilo mediante ` "flex gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700" `. |
| 638 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 639 | ` <CheckCircle2 size={18} className="shrink-0" /> ` | Renderiza el componente ` CheckCircle2 `. |
| 640 | ` {exito} ` | Aporta texto o contenido al elemento abierto. |
| 641 | ` </div> ` | Cierra el elemento ` div `. |
| 642 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 644 | ` {/* INDICADORES */} ` | Comentario que describe ` INDICADORES `. |
| 645 | ` <div className="grid gap-3 sm:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 646 | ` <div className="rounded-2xl bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 647 | ` <ShoppingCart className="text-blue-600" /> ` | Renderiza el componente ` ShoppingCart `. |
| 648 | ` <p className="mt-3 text-sm text-slate-500"> ` | Añade un párrafo. |
| 649 | ` Compras registradas ` | Aporta texto o contenido al elemento abierto. |
| 650 | ` </p> ` | Cierra el elemento ` p `. |
| 651 | ` <p className="text-2xl font-bold"> ` | Añade un párrafo. |
| 652 | ` {cargando \|\| !datos ` | Aporta texto o contenido al elemento abierto. |
| 653 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 654 | ` : datos.comprasGanado.length} ` | Continúa la expresión con ` : datos.comprasGanado.length} `. |
| 655 | ` </p> ` | Cierra el elemento ` p `. |
| 656 | ` </div> ` | Cierra el elemento ` div `. |
| 658 | ` <div className="rounded-2xl bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 659 | ` <Beef className="text-emerald-600" /> ` | Renderiza el componente ` Beef `. |
| 660 | ` <p className="mt-3 text-sm text-slate-500"> ` | Añade un párrafo. |
| 661 | ` Animales sin compra registrada ` | Aporta texto o contenido al elemento abierto. |
| 662 | ` </p> ` | Cierra el elemento ` p `. |
| 663 | ` <p className="text-2xl font-bold"> ` | Añade un párrafo. |
| 664 | ` {cargando \|\| !datos ` | Aporta texto o contenido al elemento abierto. |
| 665 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 666 | ` : animalesDisponibles.length} ` | Continúa la expresión con ` : animalesDisponibles.length} `. |
| 667 | ` </p> ` | Cierra el elemento ` p `. |
| 668 | ` </div> ` | Cierra el elemento ` div `. |
| 670 | ` <div className="rounded-2xl bg-white p-5 shadow-sm"> ` | Agrupa elementos en un contenedor. |
| 671 | ` <History className="text-amber-600" /> ` | Renderiza el componente ` History `. |
| 672 | ` <p className="mt-3 text-sm text-slate-500"> ` | Añade un párrafo. |
| 673 | ` Valor histórico de compras ` | Aporta texto o contenido al elemento abierto. |
| 674 | ` </p> ` | Cierra el elemento ` p `. |
| 675 | ` <p className="text-2xl font-bold"> ` | Añade un párrafo. |
| 676 | ` {cargando \|\| !datos ` | Aporta texto o contenido al elemento abierto. |
| 677 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 678 | ` : dinero(totalHistorico)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 679 | ` </p> ` | Cierra el elemento ` p `. |
| 680 | ` </div> ` | Cierra el elemento ` div `. |
| 681 | ` </div> ` | Cierra el elemento ` div `. |
| 683 | ` {/* NUEVO PROVEEDOR */} ` | Comentario que describe ` NUEVO PROVEEDOR `. |
| 684 | ` {mostrarProveedor && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 685 | ` <section className="rounded-2xl bg-white p-5 shadow-sm"> ` | Abre el elemento ` section `. |
| 686 | ` <div className="mb-4 flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 687 | ` <h2 className="text-lg font-bold"> ` | Muestra el encabezado de una sección. |
| 688 | ` Registrar proveedor ` | Aporta texto o contenido al elemento abierto. |
| 689 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 690 | ` <button ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 691 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 692 | ` onClick={() => setMostrarProveedor(false)} ` | Define la acción al pulsar mediante ` {() => setMostrarProveedor(false)} `. |
| 693 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 694 | ` aria-label="Cerrar proveedor" ` | Proporciona un nombre accesible mediante ` "Cerrar proveedor" `. |
| 695 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 696 | ` <X size={20} /> ` | Renderiza el componente ` X `. |
| 697 | ` </button> ` | Cierra el elemento ` button `. |
| 698 | ` </div> ` | Cierra el elemento ` div `. |
| 700 | ` <form ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 701 | ` onSubmit={guardarProveedor} ` | Define la acción al enviar el formulario mediante ` {guardarProveedor} `. |
| 702 | ` className="grid gap-4 sm:grid-cols-2" ` | Aplica clases de estilo mediante ` "grid gap-4 sm:grid-cols-2" `. |
| 703 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 704 | ` <div> ` | Agrupa elementos en un contenedor. |
| 705 | ` <label className="mb-1 block text-sm font-semibold"> ` | Etiqueta un campo. |
| 706 | ` Nombre * ` | Aporta texto o contenido al elemento abierto. |
| 707 | ` </label> ` | Cierra el elemento ` label `. |
| 708 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 709 | ` className={CAMPO} ` | Aplica clases de estilo mediante ` {CAMPO} `. |
| 710 | ` value={nombreProveedor} ` | Establece el valor mostrado o seleccionado mediante ` {nombreProveedor} `. |
| 711 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 712 | ` setNombreProveedor(e.target.value) ` | Invoca ` setNombreProveedor ` con los argumentos indicados. |
| 713 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 714 | ` required ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 715 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 716 | ` </div> ` | Cierra el elemento ` div `. |
| 718 | ` <div> ` | Agrupa elementos en un contenedor. |
| 719 | ` <label className="mb-1 block text-sm font-semibold"> ` | Etiqueta un campo. |
| 720 | ` CI / NIT ` | Aporta texto o contenido al elemento abierto. |
| 721 | ` </label> ` | Cierra el elemento ` label `. |
| 722 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 723 | ` className={CAMPO} ` | Aplica clases de estilo mediante ` {CAMPO} `. |
| 724 | ` value={documento} ` | Establece el valor mostrado o seleccionado mediante ` {documento} `. |
| 725 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 726 | ` setDocumento(e.target.value) ` | Invoca ` setDocumento ` con los argumentos indicados. |
| 727 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 728 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 729 | ` </div> ` | Cierra el elemento ` div `. |
| 731 | ` <div> ` | Agrupa elementos en un contenedor. |
| 732 | ` <label className="mb-1 block text-sm font-semibold"> ` | Etiqueta un campo. |
| 733 | ` Teléfono ` | Aporta texto o contenido al elemento abierto. |
| 734 | ` </label> ` | Cierra el elemento ` label `. |
| 735 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 736 | ` className={CAMPO} ` | Aplica clases de estilo mediante ` {CAMPO} `. |
| 737 | ` value={telefono} ` | Establece el valor mostrado o seleccionado mediante ` {telefono} `. |
| 738 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 739 | ` setTelefono(e.target.value) ` | Invoca ` setTelefono ` con los argumentos indicados. |
| 740 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 741 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 742 | ` </div> ` | Cierra el elemento ` div `. |
| 744 | ` <div> ` | Agrupa elementos en un contenedor. |
| 745 | ` <label className="mb-1 block text-sm font-semibold"> ` | Etiqueta un campo. |
| 746 | ` Dirección ` | Aporta texto o contenido al elemento abierto. |
| 747 | ` </label> ` | Cierra el elemento ` label `. |
| 748 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 749 | ` className={CAMPO} ` | Aplica clases de estilo mediante ` {CAMPO} `. |
| 750 | ` value={direccion} ` | Establece el valor mostrado o seleccionado mediante ` {direccion} `. |
| 751 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 752 | ` setDireccion(e.target.value) ` | Invoca ` setDireccion ` con los argumentos indicados. |
| 753 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 754 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 755 | ` </div> ` | Cierra el elemento ` div `. |
| 757 | ` <div className="sm:col-span-2"> ` | Agrupa elementos en un contenedor. |
| 758 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 759 | ` type="submit" ` | Configura el atributo ` type ` mediante ` "submit" `. |
| 760 | ` className={BOTON} ` | Aplica clases de estilo mediante ` {BOTON} `. |
| 761 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 762 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 763 | ` {guardando ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 764 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 765 | ` : "Guardar proveedor"} ` | Continúa la expresión con ` : "Guardar proveedor"} `. |
| 766 | ` </button> ` | Cierra el elemento ` button `. |
| 767 | ` </div> ` | Cierra el elemento ` div `. |
| 768 | ` </form> ` | Cierra el elemento ` form `. |
| 769 | ` </section> ` | Cierra el elemento ` section `. |
| 770 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 772 | ` {/* REGISTRAR COMPRA */} ` | Comentario que describe ` REGISTRAR COMPRA `. |
| 773 | ` {mostrarCompra && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 774 | ` <section className="rounded-2xl bg-white p-5 shadow-sm"> ` | Abre el elemento ` section `. |
| 775 | ` <div className="mb-5 flex items-center justify-between"> ` | Agrupa elementos en un contenedor. |
| 776 | ` <h2 className="text-lg font-bold"> ` | Muestra el encabezado de una sección. |
| 777 | ` Registrar compra de ganado ` | Aporta texto o contenido al elemento abierto. |
| 778 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 779 | ` <button ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 780 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 781 | ` onClick={() => setMostrarCompra(false)} ` | Define la acción al pulsar mediante ` {() => setMostrarCompra(false)} `. |
| 782 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 783 | ` aria-label="Cerrar compra" ` | Proporciona un nombre accesible mediante ` "Cerrar compra" `. |
| 784 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 785 | ` <X size={20} /> ` | Renderiza el componente ` X `. |
| 786 | ` </button> ` | Cierra el elemento ` button `. |
| 787 | ` </div> ` | Cierra el elemento ` div `. |
| 789 | ` <form onSubmit={guardarCompra} className="space-y-5"> ` | Agrupa los controles y el envío del formulario. |
| 790 | ` <div className="grid gap-4 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 791 | ` <div> ` | Agrupa elementos en un contenedor. |
| 792 | ` <label className="mb-1 block text-sm font-semibold"> ` | Etiqueta un campo. |
| 793 | ` Proveedor ` | Aporta texto o contenido al elemento abierto. |
| 794 | ` </label> ` | Cierra el elemento ` label `. |
| 795 | ` <select ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 796 | ` className={CAMPO} ` | Aplica clases de estilo mediante ` {CAMPO} `. |
| 797 | ` value={proveedorId} ` | Establece el valor mostrado o seleccionado mediante ` {proveedorId} `. |
| 798 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 799 | ` setProveedorId(e.target.value) ` | Invoca ` setProveedorId ` con los argumentos indicados. |
| 800 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 801 | ` required ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 802 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 803 | ` <option value="">Seleccionar proveedor</option> ` | Define una opción seleccionable. |
| 804 | ` {datos?.proveedoresGanado ` | Aporta texto o contenido al elemento abierto. |
| 805 | ` .filter((p) => p.activo) ` | Filtra los resultados con los criterios indicados. |
| 806 | ` .map((proveedor) => ( ` | Transforma cada elemento mediante la función indicada. |
| 807 | ` <option ` | Aporta texto o contenido al elemento abierto. |
| 808 | ` key={proveedor.id} ` | Identifica el elemento dentro de la lista de React mediante ` {proveedor.id} `. |
| 809 | ` value={proveedor.id} ` | Establece el valor mostrado o seleccionado mediante ` {proveedor.id} `. |
| 810 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 811 | ` {proveedor.nombre} ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 812 | ` </option> ` | Cierra el elemento ` option `. |
| 813 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 814 | ` </select> ` | Cierra el elemento ` select `. |
| 815 | ` </div> ` | Cierra el elemento ` div `. |
| 817 | ` <div> ` | Agrupa elementos en un contenedor. |
| 818 | ` <label className="mb-1 block text-sm font-semibold"> ` | Etiqueta un campo. |
| 819 | ` Fecha de compra ` | Aporta texto o contenido al elemento abierto. |
| 820 | ` </label> ` | Cierra el elemento ` label `. |
| 821 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 822 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 823 | ` className={CAMPO} ` | Aplica clases de estilo mediante ` {CAMPO} `. |
| 824 | ` value={fechaCompra} ` | Establece el valor mostrado o seleccionado mediante ` {fechaCompra} `. |
| 825 | ` max={hoy} ` | Asigna o pasa ` {hoy} ` al nombre ` max `. |
| 826 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 827 | ` setFechaCompra(e.target.value) ` | Invoca ` setFechaCompra ` con los argumentos indicados. |
| 828 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 829 | ` required ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 830 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 831 | ` </div> ` | Cierra el elemento ` div `. |
| 832 | ` </div> ` | Cierra el elemento ` div `. |
| 834 | ` <div> ` | Agrupa elementos en un contenedor. |
| 835 | ` <div className="mb-3 flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 836 | ` <h3 className="font-bold"> ` | Abre el elemento ` h3 `. |
| 837 | ` Seleccionar bovinos ` | Aporta texto o contenido al elemento abierto. |
| 838 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 839 | ` <div className="relative"> ` | Agrupa elementos en un contenedor. |
| 840 | ` <Search ` | Aporta texto o contenido al elemento abierto. |
| 841 | ` className="absolute left-3 top-3 text-slate-400" ` | Aplica clases de estilo mediante ` "absolute left-3 top-3 text-slate-400" `. |
| 842 | ` size={17} ` | Configura el atributo ` size ` mediante ` {17} `. |
| 843 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 844 | ` <input ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 845 | `` className={`${CAMPO} pl-9`} `` | Aplica clases de estilo mediante `` {`${CAMPO} pl-9`} ``. |
| 846 | ` placeholder="Buscar animal" ` | Asigna o pasa ` "Buscar animal" ` al nombre ` placeholder `. |
| 847 | ` value={busqueda} ` | Establece el valor mostrado o seleccionado mediante ` {busqueda} `. |
| 848 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 849 | ` setBusqueda(e.target.value) ` | Invoca ` setBusqueda ` con los argumentos indicados. |
| 850 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 851 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 852 | ` </div> ` | Cierra el elemento ` div `. |
| 853 | ` </div> ` | Cierra el elemento ` div `. |
| 855 | ` <div className="max-h-80 overflow-auto rounded-xl border"> ` | Agrupa elementos en un contenedor. |
| 856 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 857 | ` <thead className="sticky top-0 bg-slate-100"> ` | Agrupa las filas de encabezado. |
| 858 | ` <tr> ` | Define una fila de la tabla. |
| 859 | ` <th className="p-3">Elegir</th> ` | Define una celda de encabezado. |
| 860 | ` <th className="p-3">Código</th> ` | Define una celda de encabezado. |
| 861 | ` <th className="p-3">Animal</th> ` | Define una celda de encabezado. |
| 862 | ` <th className="p-3">Precio (Bs)</th> ` | Define una celda de encabezado. |
| 863 | ` </tr> ` | Cierra el elemento ` tr `. |
| 864 | ` </thead> ` | Cierra el elemento ` thead `. |
| 865 | ` <tbody className="divide-y"> ` | Agrupa las filas de datos. |
| 866 | ` {animalesFiltrados.map((animal) => { ` | Transforma cada elemento mediante la función indicada. |
| 867 | ` const elegido = ` | Declara ` elegido ` con el tipo o valor que sigue. |
| 868 | ` Object.prototype.hasOwnProperty.call( ` | Invoca ` Object.prototype.hasOwnProperty.call ` con los argumentos indicados. |
| 869 | ` seleccion, ` | Aporta texto o contenido al elemento abierto. |
| 870 | ` animal.id ` | Aporta texto o contenido al elemento abierto. |
| 871 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 873 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 874 | ` <tr key={animal.id}> ` | Define una fila de la tabla. |
| 875 | ` <td className="p-3"> ` | Define una celda de datos. |
| 876 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 877 | ` type="checkbox" ` | Configura el atributo ` type ` mediante ` "checkbox" `. |
| 878 | ` checked={elegido} ` | Configura el atributo ` checked ` mediante ` {elegido} `. |
| 879 | ` onChange={(e) => { ` | Define la acción al cambiar el valor mediante ` {(e) => { `. |
| 880 | ` const activo = e.target.checked; ` | Declara ` activo ` y le asigna ` e.target.checked `. |
| 882 | ` setSeleccion((actual) => { ` | Invoca ` setSeleccion ` con los argumentos indicados. |
| 883 | ` const copia = { ...actual }; ` | Declara ` copia ` y le asigna ` { ...actual } `. |
| 885 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 886 | ` copia[animal.id] = ""; ` | Aporta texto o contenido al elemento abierto. |
| 887 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 888 | ` delete copia[animal.id]; ` | Aporta texto o contenido al elemento abierto. |
| 889 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 891 | ` return copia; ` | Devuelve ` copia ` al llamador. |
| 892 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 893 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 894 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 895 | ` </td> ` | Cierra el elemento ` td `. |
| 896 | ` <td className="p-3 font-semibold"> ` | Define una celda de datos. |
| 897 | ` {animal.codigo} ` | Aporta texto o contenido al elemento abierto. |
| 898 | ` </td> ` | Cierra el elemento ` td `. |
| 899 | ` <td className="p-3"> ` | Define una celda de datos. |
| 900 | ` {animal.nombreIdentificador} ` | Aporta texto o contenido al elemento abierto. |
| 901 | ` </td> ` | Cierra el elemento ` td `. |
| 902 | ` <td className="p-3"> ` | Define una celda de datos. |
| 903 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 904 | ` type="text" ` | Configura el atributo ` type ` mediante ` "text" `. |
| 905 | ` inputMode="decimal" ` | Configura el atributo ` inputMode ` mediante ` "decimal" `. |
| 906 | ` placeholder="0.00" ` | Configura el atributo ` placeholder ` mediante ` "0.00" `. |
| 907 | ` disabled={!elegido} ` | Determina si el control está deshabilitado mediante ` {!elegido} `. |
| 908 | ` className="w-32 rounded-lg border px-2 py-2 disabled:bg-slate-100" ` | Aplica clases de estilo mediante ` "w-32 rounded-lg border px-2 py-2 disabled:bg-slate-100" `. |
| 909 | ` value={seleccion[animal.id] ?? ""} ` | Establece el valor mostrado o seleccionado mediante ` {seleccion[animal.id] ?? ""} `. |
| 910 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 911 | ` setSeleccion((actual) => ({ ` | Invoca ` setSeleccion ` con los argumentos indicados. |
| 912 | ` ...actual, ` | Continúa la expresión con ` ...actual, `. |
| 913 | ` [animal.id]: e.target.value, ` | Aporta texto o contenido al elemento abierto. |
| 914 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 915 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 916 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 917 | ` </td> ` | Cierra el elemento ` td `. |
| 918 | ` </tr> ` | Cierra el elemento ` tr `. |
| 919 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 920 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 922 | ` {!animalesFiltrados.length && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 923 | ` <tr> ` | Define una fila de la tabla. |
| 924 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 925 | ` colSpan={4} ` | Configura el atributo ` colSpan ` mediante ` {4} `. |
| 926 | ` className="p-6 text-center text-slate-500" ` | Aplica clases de estilo mediante ` "p-6 text-center text-slate-500" `. |
| 927 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 928 | ` {cargando ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 929 | ` ? "Cargando ganado..." ` | Continúa la expresión con ` ? "Cargando ganado..." `. |
| 930 | ` : !datos ` | Continúa la expresión con ` : !datos `. |
| 931 | ` ? "No se pudo consultar el ganado." ` | Continúa la expresión con ` ? "No se pudo consultar el ganado." `. |
| 932 | ` : "No hay animales pendientes de registrar compra."} ` | Continúa la expresión con ` : "No hay animales pendientes de registrar compra."} `. |
| 933 | ` </td> ` | Cierra el elemento ` td `. |
| 934 | ` </tr> ` | Cierra el elemento ` tr `. |
| 935 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 936 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 937 | ` </table> ` | Cierra el elemento ` table `. |
| 938 | ` </div> ` | Cierra el elemento ` div `. |
| 939 | ` </div> ` | Cierra el elemento ` div `. |
| 941 | ` <div className="flex items-center justify-between rounded-xl bg-slate-100 p-4"> ` | Agrupa elementos en un contenedor. |
| 942 | ` <div> ` | Agrupa elementos en un contenedor. |
| 943 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 944 | ` Animales seleccionados ` | Aporta texto o contenido al elemento abierto. |
| 945 | ` </p> ` | Cierra el elemento ` p `. |
| 946 | ` <strong>{seleccionados.length}</strong> ` | Abre el elemento ` strong `. |
| 947 | ` </div> ` | Cierra el elemento ` div `. |
| 948 | ` <div className="text-right"> ` | Agrupa elementos en un contenedor. |
| 949 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 950 | ` Total de compra ` | Aporta texto o contenido al elemento abierto. |
| 951 | ` </p> ` | Cierra el elemento ` p `. |
| 952 | ` <strong className="text-xl text-emerald-700"> ` | Abre el elemento ` strong `. |
| 953 | ` {dinero(totalCompra)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 954 | ` </strong> ` | Cierra el elemento ` strong `. |
| 955 | ` </div> ` | Cierra el elemento ` div `. |
| 956 | ` </div> ` | Cierra el elemento ` div `. |
| 958 | ` <div> ` | Agrupa elementos en un contenedor. |
| 959 | ` <label className="mb-1 block text-sm font-semibold"> ` | Etiqueta un campo. |
| 960 | ` Observaciones ` | Aporta texto o contenido al elemento abierto. |
| 961 | ` </label> ` | Cierra el elemento ` label `. |
| 962 | ` <textarea ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 963 | ` className={CAMPO} ` | Aplica clases de estilo mediante ` {CAMPO} `. |
| 964 | ` rows={3} ` | Asigna o pasa ` {3} ` al nombre ` rows `. |
| 965 | ` value={observaciones} ` | Establece el valor mostrado o seleccionado mediante ` {observaciones} `. |
| 966 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 967 | ` setObservaciones(e.target.value) ` | Invoca ` setObservaciones ` con los argumentos indicados. |
| 968 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 969 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 970 | ` </div> ` | Cierra el elemento ` div `. |
| 972 | ` <button ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 973 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 974 | ` className={BOTON} ` | Aplica clases de estilo mediante ` {BOTON} `. |
| 975 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 976 | ` guardando \|\| ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 977 | ` cargando \|\| ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 978 | ` !datos \|\| ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 979 | ` seleccionados.length === 0 \|\| ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 980 | ` !preciosCorrectos ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 981 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 982 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 983 | ` {guardando ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 984 | ` ? "Registrando..." ` | Continúa la expresión con ` ? "Registrando..." `. |
| 985 | ` : "Guardar compra"} ` | Continúa la expresión con ` : "Guardar compra"} `. |
| 986 | ` </button> ` | Cierra el elemento ` button `. |
| 987 | ` </form> ` | Cierra el elemento ` form `. |
| 988 | ` </section> ` | Cierra el elemento ` section `. |
| 989 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 991 | ` {/* ===================================== ` | Comentario o separador visual del código. |
| 992 | ` PROVEEDORES REGISTRADOS ` | Comentario que describe ` PROVEEDORES REGISTRADOS `. |
| 993 | ` ===================================== */} ` | Comentario o separador visual del código. |
| 994 | ` <section className="overflow-hidden rounded-2xl bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 995 | ` <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5"> ` | Agrupa elementos en un contenedor. |
| 996 | ` <div> ` | Agrupa elementos en un contenedor. |
| 997 | ` <h2 className="text-lg font-bold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 998 | ` Proveedores de ganado ` | Aporta texto o contenido al elemento abierto. |
| 999 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1000 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 1001 | ` Proveedores registrados en la finca ` | Aporta texto o contenido al elemento abierto. |
| 1002 | ` </p> ` | Cierra el elemento ` p `. |
| 1003 | ` </div> ` | Cierra el elemento ` div `. |
| 1005 | ` <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-bold text-slate-800"> ` | Agrupa contenido dentro de una línea. |
| 1006 | ` {datos?.proveedoresGanado.length ?? 0} proveedores ` | Aporta texto o contenido al elemento abierto. |
| 1007 | ` </span> ` | Cierra el elemento ` span `. |
| 1008 | ` </div> ` | Cierra el elemento ` div `. |
| 1010 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 1011 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 1012 | ` <thead className="bg-slate-800 text-white"> ` | Agrupa las filas de encabezado. |
| 1013 | ` <tr> ` | Define una fila de la tabla. |
| 1014 | ` <th className="px-4 py-3">Proveedor</th> ` | Define una celda de encabezado. |
| 1015 | ` <th className="px-4 py-3">CI / NIT</th> ` | Define una celda de encabezado. |
| 1016 | ` <th className="px-4 py-3">Teléfono</th> ` | Define una celda de encabezado. |
| 1017 | ` <th className="px-4 py-3">Estado</th> ` | Define una celda de encabezado. |
| 1018 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1019 | ` </thead> ` | Cierra el elemento ` thead `. |
| 1021 | ` <tbody className="divide-y divide-slate-100"> ` | Agrupa las filas de datos. |
| 1022 | ` {datos?.proveedoresGanado.map((proveedor) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1023 | ` <tr key={proveedor.id} className="hover:bg-slate-50"> ` | Define una fila de la tabla. |
| 1024 | ` <td className="px-4 py-4 font-semibold text-slate-900"> ` | Define una celda de datos. |
| 1025 | ` {proveedor.nombre} ` | Aporta texto o contenido al elemento abierto. |
| 1026 | ` </td> ` | Cierra el elemento ` td `. |
| 1028 | ` <td className="px-4 py-4 text-slate-600"> ` | Define una celda de datos. |
| 1029 | ` {proveedor.numeroDocumento \|\| "—"} ` | Aporta texto o contenido al elemento abierto. |
| 1030 | ` </td> ` | Cierra el elemento ` td `. |
| 1032 | ` <td className="px-4 py-4 text-slate-600"> ` | Define una celda de datos. |
| 1033 | ` {proveedor.telefono \|\| "—"} ` | Aporta texto o contenido al elemento abierto. |
| 1034 | ` </td> ` | Cierra el elemento ` td `. |
| 1036 | ` <td className="px-4 py-4"> ` | Define una celda de datos. |
| 1037 | ` <span ` | Aporta texto o contenido al elemento abierto. |
| 1038 | `` className={`rounded-full px-3 py-1 text-xs font-bold ${ `` | Aplica clases de estilo mediante `` {`rounded-full px-3 py-1 text-xs font-bold ${ ``. |
| 1039 | ` proveedor.activo ` | Aporta texto o contenido al elemento abierto. |
| 1040 | ` ? "bg-emerald-100 text-emerald-700" ` | Continúa la expresión con ` ? "bg-emerald-100 text-emerald-700" `. |
| 1041 | ` : "bg-slate-100 text-slate-500" ` | Continúa la expresión con ` : "bg-slate-100 text-slate-500" `. |
| 1042 | `` }`} `` | Abre o cierra los delimitadores de la estructura. |
| 1043 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1044 | ` {proveedor.activo ? "Activo" : "Inactivo"} ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1045 | ` </span> ` | Cierra el elemento ` span `. |
| 1046 | ` </td> ` | Cierra el elemento ` td `. |
| 1047 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1048 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1050 | ` {!datos?.proveedoresGanado.length && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1051 | ` <tr> ` | Define una fila de la tabla. |
| 1052 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 1053 | ` colSpan={4} ` | Configura el atributo ` colSpan ` mediante ` {4} `. |
| 1054 | ` className="px-4 py-8 text-center text-slate-500" ` | Aplica clases de estilo mediante ` "px-4 py-8 text-center text-slate-500" `. |
| 1055 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1056 | ` {cargando ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1057 | ` ? "Cargando proveedores..." ` | Continúa la expresión con ` ? "Cargando proveedores..." `. |
| 1058 | ` : !datos ` | Continúa la expresión con ` : !datos `. |
| 1059 | ` ? "No se pudieron consultar los proveedores." ` | Continúa la expresión con ` ? "No se pudieron consultar los proveedores." `. |
| 1060 | ` : "Todavía no hay proveedores registrados."} ` | Continúa la expresión con ` : "Todavía no hay proveedores registrados."} `. |
| 1061 | ` </td> ` | Cierra el elemento ` td `. |
| 1062 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1063 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1064 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 1065 | ` </table> ` | Cierra el elemento ` table `. |
| 1066 | ` </div> ` | Cierra el elemento ` div `. |
| 1067 | ` </section> ` | Cierra el elemento ` section `. |
| 1069 | ` {/* HISTORIAL */} ` | Comentario que describe ` HISTORIAL `. |
| 1070 | ` <section className="overflow-hidden rounded-2xl bg-white shadow-sm"> ` | Abre el elemento ` section `. |
| 1071 | ` <div className="border-b p-5"> ` | Agrupa elementos en un contenedor. |
| 1072 | ` <h2 className="text-lg font-bold"> ` | Muestra el encabezado de una sección. |
| 1073 | ` Historial de compras ` | Aporta texto o contenido al elemento abierto. |
| 1074 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1075 | ` </div> ` | Cierra el elemento ` div `. |
| 1077 | ` <div className="overflow-x-auto"> ` | Agrupa elementos en un contenedor. |
| 1078 | ` <table className="w-full text-left text-sm"> ` | Organiza datos en una tabla. |
| 1079 | ` <thead className="bg-slate-800 text-white"> ` | Agrupa las filas de encabezado. |
| 1080 | ` <tr> ` | Define una fila de la tabla. |
| 1081 | ` <th className="p-3">Fecha</th> ` | Define una celda de encabezado. |
| 1082 | ` <th className="p-3">Proveedor</th> ` | Define una celda de encabezado. |
| 1083 | ` <th className="p-3">Animales</th> ` | Define una celda de encabezado. |
| 1084 | ` <th className="p-3">Total</th> ` | Define una celda de encabezado. |
| 1085 | ` <th className="p-3">Detalle</th> ` | Define una celda de encabezado. |
| 1086 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1087 | ` </thead> ` | Cierra el elemento ` thead `. |
| 1089 | ` <tbody className="divide-y"> ` | Agrupa las filas de datos. |
| 1090 | ` {datos?.comprasGanado.map((compra) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1091 | ` <tr key={compra.id}> ` | Define una fila de la tabla. |
| 1092 | ` <td className="p-3"> ` | Define una celda de datos. |
| 1093 | ` {compra.fechaCompra} ` | Aporta texto o contenido al elemento abierto. |
| 1094 | ` </td> ` | Cierra el elemento ` td `. |
| 1095 | ` <td className="p-3"> ` | Define una celda de datos. |
| 1096 | ` {compra.proveedorNombre} ` | Aporta texto o contenido al elemento abierto. |
| 1097 | ` </td> ` | Cierra el elemento ` td `. |
| 1098 | ` <td className="p-3"> ` | Define una celda de datos. |
| 1099 | ` {compra.detalles.length} ` | Aporta texto o contenido al elemento abierto. |
| 1100 | ` </td> ` | Cierra el elemento ` td `. |
| 1101 | ` <td className="p-3 font-bold"> ` | Define una celda de datos. |
| 1102 | ` {dinero(compra.total)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 1103 | ` </td> ` | Cierra el elemento ` td `. |
| 1104 | ` <td className="p-3"> ` | Define una celda de datos. |
| 1105 | ` <details> ` | Abre el elemento ` details `. |
| 1106 | ` <summary className="cursor-pointer font-semibold text-blue-700"> ` | Abre el elemento ` summary `. |
| 1107 | ` Ver animales ` | Aporta texto o contenido al elemento abierto. |
| 1108 | ` </summary> ` | Cierra el elemento ` summary `. |
| 1109 | ` <div className="mt-3 space-y-2"> ` | Agrupa elementos en un contenedor. |
| 1110 | ` {compra.detalles.map((detalle) => { ` | Transforma cada elemento mediante la función indicada. |
| 1111 | ` const animal = mapaAnimales.get( ` | Invoca ` mapaAnimales.get ` con los argumentos indicados y guarda el resultado en ` animal `. |
| 1112 | ` detalle.ganadoId ` | Aporta texto o contenido al elemento abierto. |
| 1113 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1115 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1116 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 1117 | ` key={detalle.ganadoId} ` | Identifica el elemento dentro de la lista de React mediante ` {detalle.ganadoId} `. |
| 1118 | ` className="rounded-lg bg-slate-50 p-2" ` | Aplica clases de estilo mediante ` "rounded-lg bg-slate-50 p-2" `. |
| 1119 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1120 | ` <p> ` | Añade un párrafo. |
| 1121 | ` {animal ` | Aporta texto o contenido al elemento abierto. |
| 1122 | `` ? `${animal.codigo} — ${animal.nombreIdentificador}` `` | Continúa la expresión con `` ? `${animal.codigo} — ${animal.nombreIdentificador}` ``. |
| 1123 | `` : `Animal ID ${detalle.ganadoId}`} `` | Continúa la expresión con `` : `Animal ID ${detalle.ganadoId}`} ``. |
| 1124 | ` </p> ` | Cierra el elemento ` p `. |
| 1125 | ` <strong> ` | Abre el elemento ` strong `. |
| 1126 | ` {dinero(detalle.precioCompra)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 1127 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1128 | ` </div> ` | Cierra el elemento ` div `. |
| 1129 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1130 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 1132 | ` {compra.observaciones && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1133 | ` <p className="text-slate-500"> ` | Añade un párrafo. |
| 1134 | ` {compra.observaciones} ` | Aporta texto o contenido al elemento abierto. |
| 1135 | ` </p> ` | Cierra el elemento ` p `. |
| 1136 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1137 | ` </div> ` | Cierra el elemento ` div `. |
| 1138 | ` </details> ` | Cierra el elemento ` details `. |
| 1139 | ` </td> ` | Cierra el elemento ` td `. |
| 1140 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1141 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1143 | ` {!datos?.comprasGanado.length && ( ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1144 | ` <tr> ` | Define una fila de la tabla. |
| 1145 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 1146 | ` colSpan={5} ` | Configura el atributo ` colSpan ` mediante ` {5} `. |
| 1147 | ` className="p-8 text-center text-slate-500" ` | Aplica clases de estilo mediante ` "p-8 text-center text-slate-500" `. |
| 1148 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1149 | ` {cargando ` | Completa la declaración o expresión en ` guardarCompra ` con el fragmento indicado. |
| 1150 | ` ? "Cargando compras..." ` | Continúa la expresión con ` ? "Cargando compras..." `. |
| 1151 | ` : !datos ` | Continúa la expresión con ` : !datos `. |
| 1152 | ` ? "No se pudo cargar el historial." ` | Continúa la expresión con ` ? "No se pudo cargar el historial." `. |
| 1153 | ` : "Todavía no hay compras registradas."} ` | Continúa la expresión con ` : "Todavía no hay compras registradas."} `. |
| 1154 | ` </td> ` | Cierra el elemento ` td `. |
| 1155 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1156 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1157 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 1158 | ` </table> ` | Cierra el elemento ` table `. |
| 1159 | ` </div> ` | Cierra el elemento ` div `. |
| 1160 | ` </section> ` | Cierra el elemento ` section `. |
| 1161 | ` </div> ` | Cierra el elemento ` div `. |
| 1162 | ` </main> ` | Cierra el elemento ` main `. |
| 1163 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1164 | ` } ` | Abre o cierra los delimitadores de la estructura. |
