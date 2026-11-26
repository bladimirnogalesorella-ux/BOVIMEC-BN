# frontend/src/services/comprasGanadoService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/comprasGanadoService.ts)

250 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_BASE = ""; ` | Declara ` API_BASE ` y le asigna ` "" `. |
| 4 | ` // ========================================== ` | Comentario o separador visual del código. |
| 5 | ` // TIPOS ` | Comentario que describe ` TIPOS `. |
| 6 | ` // ========================================== ` | Comentario o separador visual del código. |
| 8 | ` export interface ProveedorGanado { ` | Declara una interfaz con el nombre ` ProveedorGanado `. |
| 9 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 10 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 11 | ` numeroDocumento: string \| null; ` | Especifica el valor o tipo de ` numeroDocumento ` mediante ` string \| null `. |
| 12 | ` telefono: string; ` | Especifica el valor o tipo de ` telefono ` mediante ` string `. |
| 13 | ` direccion: string; ` | Especifica el valor o tipo de ` direccion ` mediante ` string `. |
| 14 | ` activo: boolean; ` | Especifica el valor o tipo de ` activo ` mediante ` boolean `. |
| 15 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 17 | ` export interface NuevoProveedorGanado { ` | Declara una interfaz con el nombre ` NuevoProveedorGanado `. |
| 18 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 19 | ` numeroDocumento: string \| null; ` | Especifica el valor o tipo de ` numeroDocumento ` mediante ` string \| null `. |
| 20 | ` telefono: string; ` | Especifica el valor o tipo de ` telefono ` mediante ` string `. |
| 21 | ` direccion: string; ` | Especifica el valor o tipo de ` direccion ` mediante ` string `. |
| 22 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 24 | ` export interface DetalleCompraGanado { ` | Declara una interfaz con el nombre ` DetalleCompraGanado `. |
| 25 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 26 | ` ganadoId: string; ` | Especifica el valor o tipo de ` ganadoId ` mediante ` string `. |
| 27 | ` precioCompra: string; ` | Especifica el valor o tipo de ` precioCompra ` mediante ` string `. |
| 28 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 30 | ` export interface CompraGanado { ` | Declara una interfaz con el nombre ` CompraGanado `. |
| 31 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 32 | ` proveedorId: string; ` | Especifica el valor o tipo de ` proveedorId ` mediante ` string `. |
| 33 | ` proveedorNombre: string; ` | Especifica el valor o tipo de ` proveedorNombre ` mediante ` string `. |
| 34 | ` fechaCompra: string; ` | Especifica el valor o tipo de ` fechaCompra ` mediante ` string `. |
| 35 | ` observaciones: string; ` | Especifica el valor o tipo de ` observaciones ` mediante ` string `. |
| 36 | ` total: string; ` | Especifica el valor o tipo de ` total ` mediante ` string `. |
| 37 | ` detalles: DetalleCompraGanado[]; ` | Especifica el valor o tipo de ` detalles ` mediante ` DetalleCompraGanado[] `. |
| 38 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 40 | ` export interface NuevaCompraGanado { ` | Declara una interfaz con el nombre ` NuevaCompraGanado `. |
| 41 | ` proveedorId: string; ` | Especifica el valor o tipo de ` proveedorId ` mediante ` string `. |
| 42 | ` fechaCompra: string; ` | Especifica el valor o tipo de ` fechaCompra ` mediante ` string `. |
| 43 | ` observaciones: string; ` | Especifica el valor o tipo de ` observaciones ` mediante ` string `. |
| 44 | ` detalles: { ` | Especifica el valor o tipo de ` detalles ` mediante ` { `. |
| 45 | ` ganadoId: string; ` | Especifica el valor o tipo de ` ganadoId ` mediante ` string `. |
| 46 | ` precioCompra: string; ` | Especifica el valor o tipo de ` precioCompra ` mediante ` string `. |
| 47 | ` }[]; ` | Abre o cierra los delimitadores de la estructura. |
| 48 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 50 | ` interface ResultadoProveedor { ` | Declara una interfaz con el nombre ` ResultadoProveedor `. |
| 51 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 52 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 53 | ` proveedor: ProveedorGanado \| null; ` | Especifica el valor o tipo de ` proveedor ` mediante ` ProveedorGanado \| null `. |
| 54 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` interface ResultadoCompra { ` | Declara una interfaz con el nombre ` ResultadoCompra `. |
| 57 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 58 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 59 | ` compra: CompraGanado \| null; ` | Especifica el valor o tipo de ` compra ` mediante ` CompraGanado \| null `. |
| 60 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` interface RespuestaGraphQL<T> { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 63 | ` data?: T \| null; ` | Define la propiedad opcional ` data ` mediante ` T \| null `. |
| 64 | ` errors?: { message: string }[]; ` | Define la propiedad opcional ` errors ` mediante ` { message: string }[] `. |
| 65 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 67 | ` // ========================================== ` | Comentario o separador visual del código. |
| 68 | ` // CLIENTE GRAPHQL ` | Comentario que describe ` CLIENTE GRAPHQL `. |
| 69 | ` // ========================================== ` | Comentario o separador visual del código. |
| 71 | ` function obtenerCookie(nombre: string): string { ` | Declara una función con el nombre ` obtenerCookie `. |
| 72 | ` const cookies = document.cookie.split(";"); ` | Divide el texto según el separador indicado y guarda el resultado en ` cookies `. |
| 74 | ` for (const cookie of cookies) { ` | Recorre los elementos según ` (const cookie of cookies) `. |
| 75 | ` const [clave, ...valor] = ` | Declara ` [clave, ...valor] ` con el tipo o valor que sigue. |
| 76 | ` cookie.trim().split("="); ` | Quita los espacios al inicio y al final del texto. |
| 78 | ` if (clave === nombre) { ` | Decide si ejecuta la rama según ` (clave === nombre) `. |
| 79 | ` return decodeURIComponent(valor.join("=")); ` | Devuelve ` decodeURIComponent(valor.join("=")) ` al llamador. |
| 80 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 81 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 83 | ` return ""; ` | Devuelve ` "" ` al llamador. |
| 84 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 86 | ` async function graphql<T>( ` | Declara una función con el nombre ` graphql `. |
| 87 | ` consulta: string, ` | Especifica el valor o tipo de ` consulta ` mediante ` string `. |
| 88 | ` variables: Record<string, unknown> = {}, ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, unknown> = {} `. |
| 89 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 90 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 91 | ` const csrf = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrf `. |
| 92 | `` `${API_BASE}/api/auth/csrf/`, `` | Incluye `` `${API_BASE}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 93 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 94 | ` method: "GET", ` | Especifica el valor o tipo de ` method ` mediante ` "GET" `. |
| 95 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 96 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 97 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` if (!csrf.ok) { ` | Decide si ejecuta la rama según ` (!csrf.ok) `. |
| 101 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 102 | `` `Error al preparar CSRF: ${csrf.status}` `` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 103 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 104 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` const token = obtenerCookie("csrftoken"); ` | Invoca ` obtenerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 108 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 109 | ` throw new Error("No se encontró el token CSRF."); ` | Interrumpe la operación con ` new Error("No se encontró el token CSRF."); `. |
| 110 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 112 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 113 | `` `${API_BASE}/graphql/`, `` | Incluye `` `${API_BASE}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 114 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 116 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 117 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 118 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 119 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 120 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 121 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 122 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 123 | ` query: consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 124 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 125 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 130 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 131 | `` `Error GraphQL HTTP ${respuesta.status}` `` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 132 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 135 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 136 | ` (await respuesta.json()) as RespuestaGraphQL<T>; ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 138 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 139 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 140 | ` resultado.errors ` | Completa la declaración o expresión en ` graphql ` con el fragmento indicado. |
| 141 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 142 | ` .join(" \| ") ` | Invoca ` .join ` con los argumentos indicados. |
| 143 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 146 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 147 | ` throw new Error("GraphQL no devolvió datos."); ` | Interrumpe la operación con ` new Error("GraphQL no devolvió datos."); `. |
| 148 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 150 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 151 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 153 | ` // ========================================== ` | Comentario o separador visual del código. |
| 154 | ` // LISTAR PROVEEDORES ` | Comentario que describe ` LISTAR PROVEEDORES `. |
| 155 | ` // ========================================== ` | Comentario o separador visual del código. |
| 157 | ` export async function listarProveedoresGanado( ` | Declara una función con el nombre ` listarProveedoresGanado `. |
| 158 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 159 | ` ): Promise<ProveedorGanado[]> { ` | Completa la declaración o expresión en ` listarProveedoresGanado ` con el fragmento indicado. |
| 160 | ` const datos = await graphql<{ ` | Declara ` datos ` y le asigna ` await graphql<{ `. |
| 161 | ` proveedoresGanado: ProveedorGanado[]; ` | Especifica el valor o tipo de ` proveedoresGanado ` mediante ` ProveedorGanado[] `. |
| 162 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 163 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` query { ` | Completa la declaración o expresión en ` listarProveedoresGanado ` con el fragmento indicado. |
| 165 | ` proveedoresGanado { ` | Completa la declaración o expresión en ` listarProveedoresGanado ` con el fragmento indicado. |
| 166 | ` id ` | Completa la declaración o expresión en ` listarProveedoresGanado ` con el fragmento indicado. |
| 167 | ` nombre ` | Completa la declaración o expresión en ` listarProveedoresGanado ` con el fragmento indicado. |
| 168 | ` numeroDocumento ` | Completa la declaración o expresión en ` listarProveedoresGanado ` con el fragmento indicado. |
| 169 | ` telefono ` | Completa la declaración o expresión en ` listarProveedoresGanado ` con el fragmento indicado. |
| 170 | ` direccion ` | Completa la declaración o expresión en ` listarProveedoresGanado ` con el fragmento indicado. |
| 171 | ` activo ` | Completa la declaración o expresión en ` listarProveedoresGanado ` con el fragmento indicado. |
| 172 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 173 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 174 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 175 | ` {}, ` | Abre o cierra los delimitadores de la estructura. |
| 176 | ` signal ` | Completa la declaración o expresión en ` listarProveedoresGanado ` con el fragmento indicado. |
| 177 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 179 | ` return datos.proveedoresGanado; ` | Devuelve ` datos.proveedoresGanado ` al llamador. |
| 180 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` // ========================================== ` | Comentario o separador visual del código. |
| 183 | ` // REGISTRAR PROVEEDOR ` | Comentario que describe ` REGISTRAR PROVEEDOR `. |
| 184 | ` // ========================================== ` | Comentario o separador visual del código. |
| 186 | ` export async function crearProveedorGanado( ` | Declara una función con el nombre ` crearProveedorGanado `. |
| 187 | ` proveedor: NuevoProveedorGanado ` | Especifica el valor o tipo de ` proveedor ` mediante ` NuevoProveedorGanado `. |
| 188 | ` ): Promise<ResultadoProveedor> { ` | Completa la declaración o expresión en ` crearProveedorGanado ` con el fragmento indicado. |
| 189 | ` const datos = await graphql<{ ` | Declara ` datos ` y le asigna ` await graphql<{ `. |
| 190 | ` registrarProveedorGanado: ResultadoProveedor; ` | Especifica el valor o tipo de ` registrarProveedorGanado ` mediante ` ResultadoProveedor `. |
| 191 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 192 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 193 | ` mutation RegistrarProveedor( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarProveedor `. |
| 194 | ` $datos: NuevoProveedorGanadoInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: NuevoProveedorGanadoInput! `. |
| 195 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 196 | ` registrarProveedorGanado(datos: $datos) { ` | Solicita el campo GraphQL ` registrarProveedorGanado ` y abre su selección de campos internos. |
| 197 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 198 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 199 | ` proveedor { ` | Solicita el campo GraphQL ` proveedor ` y abre su selección de campos internos. |
| 200 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 201 | ` nombre ` | Solicita los campos GraphQL ` nombre ` para esta respuesta. |
| 202 | ` numeroDocumento ` | Solicita los campos GraphQL ` numeroDocumento ` para esta respuesta. |
| 203 | ` telefono ` | Solicita los campos GraphQL ` telefono ` para esta respuesta. |
| 204 | ` direccion ` | Solicita los campos GraphQL ` direccion ` para esta respuesta. |
| 205 | ` activo ` | Solicita los campos GraphQL ` activo ` para esta respuesta. |
| 206 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 207 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 208 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 209 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 210 | ` { datos: proveedor } ` | Completa la declaración o expresión en ` crearProveedorGanado ` con el fragmento indicado. |
| 211 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 213 | ` return datos.registrarProveedorGanado; ` | Devuelve ` datos.registrarProveedorGanado ` al llamador. |
| 214 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 216 | ` // ========================================== ` | Comentario o separador visual del código. |
| 217 | ` // LISTAR COMPRAS ` | Comentario que describe ` LISTAR COMPRAS `. |
| 218 | ` // ========================================== ` | Comentario o separador visual del código. |
| 220 | ` export async function listarComprasGanado( ` | Declara una función con el nombre ` listarComprasGanado `. |
| 221 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 222 | ` ): Promise<CompraGanado[]> { ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 223 | ` const datos = await graphql<{ ` | Declara ` datos ` y le asigna ` await graphql<{ `. |
| 224 | ` comprasGanado: CompraGanado[]; ` | Especifica el valor o tipo de ` comprasGanado ` mediante ` CompraGanado[] `. |
| 225 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 226 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 227 | ` query { ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 228 | ` comprasGanado { ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 229 | ` id ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 230 | ` proveedorId ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 231 | ` proveedorNombre ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 232 | ` fechaCompra ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 233 | ` observaciones ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 234 | ` total ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 235 | ` detalles { ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 236 | ` id ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 237 | ` ganadoId ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 238 | ` precioCompra ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 239 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 241 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 242 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 243 | ` {}, ` | Abre o cierra los delimitadores de la estructura. |
| 244 | ` signal ` | Completa la declaración o expresión en ` listarComprasGanado ` con el fragmento indicado. |
| 245 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` return datos.comprasGanado; ` | Devuelve ` datos.comprasGanado ` al llamador. |
| 248 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 250 | ` // ========================================== ` | Comentario o separador visual del código. |
| 251 | ` // REGISTRAR COMPRA COMPLETA ` | Comentario que describe ` REGISTRAR COMPRA COMPLETA `. |
| 252 | ` // ========================================== ` | Comentario o separador visual del código. |
| 254 | ` export async function crearCompraGanado( ` | Declara una función con el nombre ` crearCompraGanado `. |
| 255 | ` compra: NuevaCompraGanado ` | Especifica el valor o tipo de ` compra ` mediante ` NuevaCompraGanado `. |
| 256 | ` ): Promise<ResultadoCompra> { ` | Completa la declaración o expresión en ` crearCompraGanado ` con el fragmento indicado. |
| 257 | ` const datos = await graphql<{ ` | Declara ` datos ` y le asigna ` await graphql<{ `. |
| 258 | ` registrarCompraGanado: ResultadoCompra; ` | Especifica el valor o tipo de ` registrarCompraGanado ` mediante ` ResultadoCompra `. |
| 259 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 260 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 261 | ` mutation RegistrarCompra( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarCompra `. |
| 262 | ` $datos: NuevaCompraGanadoInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: NuevaCompraGanadoInput! `. |
| 263 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 264 | ` registrarCompraGanado(datos: $datos) { ` | Solicita el campo GraphQL ` registrarCompraGanado ` y abre su selección de campos internos. |
| 265 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 266 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 267 | ` compra { ` | Solicita el campo GraphQL ` compra ` y abre su selección de campos internos. |
| 268 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 269 | ` proveedorId ` | Solicita los campos GraphQL ` proveedorId ` para esta respuesta. |
| 270 | ` proveedorNombre ` | Solicita los campos GraphQL ` proveedorNombre ` para esta respuesta. |
| 271 | ` fechaCompra ` | Solicita los campos GraphQL ` fechaCompra ` para esta respuesta. |
| 272 | ` observaciones ` | Solicita los campos GraphQL ` observaciones ` para esta respuesta. |
| 273 | ` total ` | Solicita los campos GraphQL ` total ` para esta respuesta. |
| 274 | ` detalles { ` | Solicita el campo GraphQL ` detalles ` y abre su selección de campos internos. |
| 275 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 276 | ` ganadoId ` | Solicita los campos GraphQL ` ganadoId ` para esta respuesta. |
| 277 | ` precioCompra ` | Solicita los campos GraphQL ` precioCompra ` para esta respuesta. |
| 278 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 279 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 281 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 282 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 283 | ` { datos: compra } ` | Completa la declaración o expresión en ` crearCompraGanado ` con el fragmento indicado. |
| 284 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` return datos.registrarCompraGanado; ` | Devuelve ` datos.registrarCompraGanado ` al llamador. |
| 287 | ` } ` | Abre o cierra los delimitadores de la estructura. |
