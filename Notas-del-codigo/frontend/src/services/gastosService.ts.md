# frontend/src/services/gastosService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../frontend/src/services/gastosService.ts)

322 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` const API_BASE = ""; ` | Declara ` API_BASE ` y le asigna ` "" `. |
| 4 | ` export interface CategoriaGasto { ` | Declara una interfaz con el nombre ` CategoriaGasto `. |
| 5 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 6 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 7 | ` descripcion: string; ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 8 | ` activo: boolean; ` | Especifica el valor o tipo de ` activo ` mediante ` boolean `. |
| 9 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 11 | ` export interface AnimalGasto { ` | Declara una interfaz con el nombre ` AnimalGasto `. |
| 12 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 13 | ` codigo: string; ` | Especifica el valor o tipo de ` codigo ` mediante ` string `. |
| 14 | ` nombreIdentificador: string \| null; ` | Especifica el valor o tipo de ` nombreIdentificador ` mediante ` string \| null `. |
| 15 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 17 | ` export interface DistribucionGasto { ` | Declara una interfaz con el nombre ` DistribucionGasto `. |
| 18 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 19 | ` ganadoId: string \| null; ` | Especifica el valor o tipo de ` ganadoId ` mediante ` string \| null `. |
| 20 | ` loteId: string \| null; ` | Especifica el valor o tipo de ` loteId ` mediante ` string \| null `. |
| 21 | ` montoAsignado: string; ` | Especifica el valor o tipo de ` montoAsignado ` mediante ` string `. |
| 22 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 24 | ` export interface GastoOperativo { ` | Declara una interfaz con el nombre ` GastoOperativo `. |
| 25 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 26 | ` categoriaId: string; ` | Especifica el valor o tipo de ` categoriaId ` mediante ` string `. |
| 27 | ` categoriaNombre: string; ` | Especifica el valor o tipo de ` categoriaNombre ` mediante ` string `. |
| 28 | ` fechaGasto: string; ` | Especifica el valor o tipo de ` fechaGasto ` mediante ` string `. |
| 29 | ` concepto: string; ` | Especifica el valor o tipo de ` concepto ` mediante ` string `. |
| 30 | ` descripcion: string; ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 31 | ` monto: string; ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 32 | ` montoAsignado: string; ` | Especifica el valor o tipo de ` montoAsignado ` mediante ` string `. |
| 33 | ` montoSinAsignar: string; ` | Especifica el valor o tipo de ` montoSinAsignar ` mediante ` string `. |
| 34 | ` distribuciones: DistribucionGasto[]; ` | Especifica el valor o tipo de ` distribuciones ` mediante ` DistribucionGasto[] `. |
| 35 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 37 | ` export interface DistribucionGastoEntrada { ` | Declara una interfaz con el nombre ` DistribucionGastoEntrada `. |
| 38 | ` ganadoId?: string \| null; ` | Define la propiedad opcional ` ganadoId ` mediante ` string \| null `. |
| 39 | ` loteId?: string \| null; ` | Define la propiedad opcional ` loteId ` mediante ` string \| null `. |
| 40 | ` montoAsignado: string; ` | Especifica el valor o tipo de ` montoAsignado ` mediante ` string `. |
| 41 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 43 | ` export interface AdquisicionCabezasEntrada { ` | Declara una interfaz con el nombre ` AdquisicionCabezasEntrada `. |
| 44 | ` loteId: string; ` | Especifica el valor o tipo de ` loteId ` mediante ` string `. |
| 45 | ` tipo: "INICIAL" \| "ADICIONAL"; ` | Especifica el valor o tipo de ` tipo ` mediante ` "INICIAL" \| "ADICIONAL" `. |
| 46 | ` cantidad: number; ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 47 | ` precioUnitario: string; ` | Especifica el valor o tipo de ` precioUnitario ` mediante ` string `. |
| 48 | ` proveedorId?: string \| null; ` | Define la propiedad opcional ` proveedorId ` mediante ` string \| null `. |
| 49 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 51 | ` export interface NuevoGastoOperativo { ` | Declara una interfaz con el nombre ` NuevoGastoOperativo `. |
| 52 | ` categoriaId: string; ` | Especifica el valor o tipo de ` categoriaId ` mediante ` string `. |
| 53 | ` fechaGasto: string; ` | Especifica el valor o tipo de ` fechaGasto ` mediante ` string `. |
| 54 | ` concepto: string; ` | Especifica el valor o tipo de ` concepto ` mediante ` string `. |
| 55 | ` descripcion: string; ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 56 | ` monto: string; ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 57 | ` distribuciones: DistribucionGastoEntrada[]; ` | Especifica el valor o tipo de ` distribuciones ` mediante ` DistribucionGastoEntrada[] `. |
| 58 | ` adquisicion?: AdquisicionCabezasEntrada \| null; ` | Define la propiedad opcional ` adquisicion ` mediante ` AdquisicionCabezasEntrada \| null `. |
| 59 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 61 | ` interface ResultadoCategoria { ` | Declara una interfaz con el nombre ` ResultadoCategoria `. |
| 62 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 63 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 64 | ` categoria: CategoriaGasto \| null; ` | Especifica el valor o tipo de ` categoria ` mediante ` CategoriaGasto \| null `. |
| 65 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 67 | ` interface ResultadoGasto { ` | Declara una interfaz con el nombre ` ResultadoGasto `. |
| 68 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 69 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 70 | ` gasto: GastoOperativo \| null; ` | Especifica el valor o tipo de ` gasto ` mediante ` GastoOperativo \| null `. |
| 71 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 73 | ` interface RespuestaGraphQL<T> { ` | Declara una interfaz con el nombre ` RespuestaGraphQL `. |
| 74 | ` data?: T \| null; ` | Define la propiedad opcional ` data ` mediante ` T \| null `. |
| 75 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 76 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` // ========================================= ` | Comentario o separador visual del código. |
| 79 | ` // CLIENTE GRAPHQL ` | Comentario que describe ` CLIENTE GRAPHQL `. |
| 80 | ` // ========================================= ` | Comentario o separador visual del código. |
| 82 | ` function leerCookie(nombre: string): string { ` | Declara una función con el nombre ` leerCookie `. |
| 83 | ` const encontrada = document.cookie ` | Declara ` encontrada ` y le asigna ` document.cookie `. |
| 84 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 85 | ` .map((cookie) => cookie.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 86 | `` .find((cookie) => cookie.startsWith(`${nombre}=`)); `` | Invoca ` .find ` con los argumentos indicados. |
| 88 | ` if (!encontrada) return ""; ` | Decide si ejecuta la rama según ` (!encontrada) return ""; `. |
| 90 | ` return decodeURIComponent( ` | Devuelve ` decodeURIComponent( ` al llamador. |
| 91 | ` encontrada.substring(nombre.length + 1) ` | Invoca ` encontrada.substring ` con los argumentos indicados. |
| 92 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 93 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` async function ejecutarGraphQL<T>( ` | Declara una función con el nombre ` ejecutarGraphQL `. |
| 96 | ` consulta: string, ` | Especifica el valor o tipo de ` consulta ` mediante ` string `. |
| 97 | ` variables: Record<string, unknown> = {}, ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, unknown> = {} `. |
| 98 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 99 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 100 | ` // Mantiene el mismo flujo de sesión y CSRF ` | Comentario que describe ` Mantiene el mismo flujo de sesión y CSRF `. |
| 101 | ` // utilizado en compras de ganado. ` | Comentario que describe ` utilizado en compras de ganado. `. |
| 102 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 103 | `` `${API_BASE}/api/auth/csrf/`, `` | Incluye `` `${API_BASE}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 104 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` method: "GET", ` | Especifica el valor o tipo de ` method ` mediante ` "GET" `. |
| 106 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 107 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 108 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 111 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 112 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 113 | `` `No se pudo preparar CSRF (${csrfRespuesta.status}).` `` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 114 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 115 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 117 | ` const token = leerCookie("csrftoken"); ` | Invoca ` leerCookie ` con los argumentos indicados y guarda el resultado en ` token `. |
| 119 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 120 | ` throw new Error("No se encontró el token CSRF."); ` | Interrumpe la operación con ` new Error("No se encontró el token CSRF."); `. |
| 121 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 123 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 124 | `` `${API_BASE}/graphql/`, `` | Incluye `` `${API_BASE}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 125 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 127 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 128 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 129 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 130 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 131 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 132 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 133 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 134 | ` query: consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 135 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 136 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 137 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 138 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 140 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 141 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 142 | `` `Error HTTP ${respuesta.status} al consultar GraphQL.` `` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 143 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 146 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 147 | ` (await respuesta.json()) as RespuestaGraphQL<T>; ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 149 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 150 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 151 | ` resultado.errors ` | Completa la declaración o expresión en ` ejecutarGraphQL ` con el fragmento indicado. |
| 152 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 153 | ` .join(" \| ") ` | Invoca ` .join ` con los argumentos indicados. |
| 154 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 155 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 157 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 158 | ` throw new Error("GraphQL no devolvió datos."); ` | Interrumpe la operación con ` new Error("GraphQL no devolvió datos."); `. |
| 159 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 161 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 162 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` // ========================================= ` | Comentario o separador visual del código. |
| 165 | ` // CONSULTAR CATEGORÍAS ` | Comentario que describe ` CONSULTAR CATEGORÍAS `. |
| 166 | ` // ========================================= ` | Comentario o separador visual del código. |
| 168 | ` export async function listarCategoriasGasto( ` | Declara una función con el nombre ` listarCategoriasGasto `. |
| 169 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 170 | ` ): Promise<CategoriaGasto[]> { ` | Completa la declaración o expresión en ` listarCategoriasGasto ` con el fragmento indicado. |
| 171 | ` const datos = await ejecutarGraphQL<{ ` | Declara ` datos ` y le asigna ` await ejecutarGraphQL<{ `. |
| 172 | ` categoriasGasto: CategoriaGasto[]; ` | Especifica el valor o tipo de ` categoriasGasto ` mediante ` CategoriaGasto[] `. |
| 173 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 174 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 175 | ` query { ` | Completa la declaración o expresión en ` listarCategoriasGasto ` con el fragmento indicado. |
| 176 | ` categoriasGasto { ` | Completa la declaración o expresión en ` listarCategoriasGasto ` con el fragmento indicado. |
| 177 | ` id ` | Completa la declaración o expresión en ` listarCategoriasGasto ` con el fragmento indicado. |
| 178 | ` nombre ` | Completa la declaración o expresión en ` listarCategoriasGasto ` con el fragmento indicado. |
| 179 | ` descripcion ` | Completa la declaración o expresión en ` listarCategoriasGasto ` con el fragmento indicado. |
| 180 | ` activo ` | Completa la declaración o expresión en ` listarCategoriasGasto ` con el fragmento indicado. |
| 181 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 183 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 184 | ` {}, ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` signal ` | Completa la declaración o expresión en ` listarCategoriasGasto ` con el fragmento indicado. |
| 186 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 188 | ` return datos.categoriasGasto; ` | Devuelve ` datos.categoriasGasto ` al llamador. |
| 189 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 191 | ` // ========================================= ` | Comentario o separador visual del código. |
| 192 | ` // CONSULTAR GASTOS ` | Comentario que describe ` CONSULTAR GASTOS `. |
| 193 | ` // ========================================= ` | Comentario o separador visual del código. |
| 195 | ` export async function listarGastosOperativos( ` | Declara una función con el nombre ` listarGastosOperativos `. |
| 196 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 197 | ` ): Promise<GastoOperativo[]> { ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 198 | ` const datos = await ejecutarGraphQL<{ ` | Declara ` datos ` y le asigna ` await ejecutarGraphQL<{ `. |
| 199 | ` gastosOperativos: GastoOperativo[]; ` | Especifica el valor o tipo de ` gastosOperativos ` mediante ` GastoOperativo[] `. |
| 200 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 201 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 202 | ` query { ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 203 | ` gastosOperativos { ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 204 | ` id ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 205 | ` categoriaId ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 206 | ` categoriaNombre ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 207 | ` fechaGasto ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 208 | ` concepto ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 209 | ` descripcion ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 210 | ` monto ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 211 | ` montoAsignado ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 212 | ` montoSinAsignar ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 213 | ` distribuciones { ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 214 | ` id ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 215 | ` ganadoId ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 216 | ` loteId ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 217 | ` montoAsignado ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 218 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 219 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 220 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 221 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 222 | ` {}, ` | Abre o cierra los delimitadores de la estructura. |
| 223 | ` signal ` | Completa la declaración o expresión en ` listarGastosOperativos ` con el fragmento indicado. |
| 224 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 226 | ` return datos.gastosOperativos; ` | Devuelve ` datos.gastosOperativos ` al llamador. |
| 227 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` // ========================================= ` | Comentario o separador visual del código. |
| 230 | ` // CONSULTAR ANIMALES ADMINISTRATIVOS ` | Comentario que describe ` CONSULTAR ANIMALES ADMINISTRATIVOS `. |
| 231 | ` // ========================================= ` | Comentario o separador visual del código. |
| 233 | ` export async function listarAnimalesGastos( ` | Declara una función con el nombre ` listarAnimalesGastos `. |
| 234 | ` signal?: AbortSignal ` | Define la propiedad opcional ` signal ` mediante ` AbortSignal `. |
| 235 | ` ): Promise<AnimalGasto[]> { ` | Completa la declaración o expresión en ` listarAnimalesGastos ` con el fragmento indicado. |
| 236 | ` const datos = await ejecutarGraphQL<{ ` | Declara ` datos ` y le asigna ` await ejecutarGraphQL<{ `. |
| 237 | ` ganadoAdministrativo: AnimalGasto[]; ` | Especifica el valor o tipo de ` ganadoAdministrativo ` mediante ` AnimalGasto[] `. |
| 238 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 239 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` query { ` | Completa la declaración o expresión en ` listarAnimalesGastos ` con el fragmento indicado. |
| 241 | ` ganadoAdministrativo { ` | Completa la declaración o expresión en ` listarAnimalesGastos ` con el fragmento indicado. |
| 242 | ` id ` | Completa la declaración o expresión en ` listarAnimalesGastos ` con el fragmento indicado. |
| 243 | ` codigo ` | Completa la declaración o expresión en ` listarAnimalesGastos ` con el fragmento indicado. |
| 244 | ` nombreIdentificador ` | Completa la declaración o expresión en ` listarAnimalesGastos ` con el fragmento indicado. |
| 245 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 246 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 247 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 248 | ` {}, ` | Abre o cierra los delimitadores de la estructura. |
| 249 | ` signal ` | Completa la declaración o expresión en ` listarAnimalesGastos ` con el fragmento indicado. |
| 250 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 252 | ` return datos.ganadoAdministrativo; ` | Devuelve ` datos.ganadoAdministrativo ` al llamador. |
| 253 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` // ========================================= ` | Comentario o separador visual del código. |
| 256 | ` // REGISTRAR CATEGORÍA ` | Comentario que describe ` REGISTRAR CATEGORÍA `. |
| 257 | ` // ========================================= ` | Comentario o separador visual del código. |
| 259 | ` export async function registrarCategoriaGasto( ` | Declara una función con el nombre ` registrarCategoriaGasto `. |
| 260 | ` nombre: string, ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 261 | ` descripcion: string ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 262 | ` ): Promise<ResultadoCategoria> { ` | Completa la declaración o expresión en ` registrarCategoriaGasto ` con el fragmento indicado. |
| 263 | ` const datos = await ejecutarGraphQL<{ ` | Declara ` datos ` y le asigna ` await ejecutarGraphQL<{ `. |
| 264 | ` registrarCategoriaGasto: ResultadoCategoria; ` | Especifica el valor o tipo de ` registrarCategoriaGasto ` mediante ` ResultadoCategoria `. |
| 265 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 266 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 267 | ` mutation CrearCategoria( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CrearCategoria `. |
| 268 | ` $datos: NuevaCategoriaGastoInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: NuevaCategoriaGastoInput! `. |
| 269 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 270 | ` registrarCategoriaGasto(datos: $datos) { ` | Solicita el campo GraphQL ` registrarCategoriaGasto ` y abre su selección de campos internos. |
| 271 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 272 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 273 | ` categoria { ` | Solicita el campo GraphQL ` categoria ` y abre su selección de campos internos. |
| 274 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 275 | ` nombre ` | Solicita los campos GraphQL ` nombre ` para esta respuesta. |
| 276 | ` descripcion ` | Solicita los campos GraphQL ` descripcion ` para esta respuesta. |
| 277 | ` activo ` | Solicita los campos GraphQL ` activo ` para esta respuesta. |
| 278 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 279 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 281 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 282 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 283 | ` datos: { ` | Especifica el valor o tipo de ` datos ` mediante ` { `. |
| 284 | ` nombre, ` | Incluye ` nombre ` en la lista de elementos, argumentos o campos actual. |
| 285 | ` descripcion, ` | Incluye ` descripcion ` en la lista de elementos, argumentos o campos actual. |
| 286 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 287 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 288 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 290 | ` return datos.registrarCategoriaGasto; ` | Devuelve ` datos.registrarCategoriaGasto ` al llamador. |
| 291 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 293 | ` // ========================================= ` | Comentario o separador visual del código. |
| 294 | ` // REGISTRAR GASTO ` | Comentario que describe ` REGISTRAR GASTO `. |
| 295 | ` // ========================================= ` | Comentario o separador visual del código. |
| 297 | ` export async function registrarGastoOperativo( ` | Declara una función con el nombre ` registrarGastoOperativo `. |
| 298 | ` gasto: NuevoGastoOperativo ` | Especifica el valor o tipo de ` gasto ` mediante ` NuevoGastoOperativo `. |
| 299 | ` ): Promise<ResultadoGasto> { ` | Completa la declaración o expresión en ` registrarGastoOperativo ` con el fragmento indicado. |
| 300 | ` const datos = await ejecutarGraphQL<{ ` | Declara ` datos ` y le asigna ` await ejecutarGraphQL<{ `. |
| 301 | ` registrarGastoOperativo: ResultadoGasto; ` | Especifica el valor o tipo de ` registrarGastoOperativo ` mediante ` ResultadoGasto `. |
| 302 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 303 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 304 | ` mutation CrearGasto( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` CrearGasto `. |
| 305 | ` $datos: NuevoGastoOperativoInput! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $datos: NuevoGastoOperativoInput! `. |
| 306 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 307 | ` registrarGastoOperativo(datos: $datos) { ` | Solicita el campo GraphQL ` registrarGastoOperativo ` y abre su selección de campos internos. |
| 308 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 309 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 310 | ` gasto { ` | Solicita el campo GraphQL ` gasto ` y abre su selección de campos internos. |
| 311 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 312 | ` concepto ` | Solicita los campos GraphQL ` concepto ` para esta respuesta. |
| 313 | ` monto ` | Solicita los campos GraphQL ` monto ` para esta respuesta. |
| 314 | ` montoAsignado ` | Solicita los campos GraphQL ` montoAsignado ` para esta respuesta. |
| 315 | ` montoSinAsignar ` | Solicita los campos GraphQL ` montoSinAsignar ` para esta respuesta. |
| 316 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 317 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 318 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 319 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 320 | ` { datos: gasto } ` | Completa la declaración o expresión en ` registrarGastoOperativo ` con el fragmento indicado. |
| 321 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 323 | ` return datos.registrarGastoOperativo; ` | Devuelve ` datos.registrarGastoOperativo ` al llamador. |
| 324 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 326 | ` // ========================================= ` | Comentario o separador visual del código. |
| 327 | ` // REEMPLAZAR DISTRIBUCIONES ` | Comentario que describe ` REEMPLAZAR DISTRIBUCIONES `. |
| 328 | ` // ========================================= ` | Comentario o separador visual del código. |
| 330 | ` export async function reemplazarDistribucionesGasto( ` | Declara una función con el nombre ` reemplazarDistribucionesGasto `. |
| 331 | ` gastoId: string, ` | Especifica el valor o tipo de ` gastoId ` mediante ` string `. |
| 332 | ` distribuciones: DistribucionGastoEntrada[] ` | Especifica el valor o tipo de ` distribuciones ` mediante ` DistribucionGastoEntrada[] `. |
| 333 | ` ): Promise<ResultadoGasto> { ` | Completa la declaración o expresión en ` reemplazarDistribucionesGasto ` con el fragmento indicado. |
| 334 | ` const datos = await ejecutarGraphQL<{ ` | Declara ` datos ` y le asigna ` await ejecutarGraphQL<{ `. |
| 335 | ` reemplazarDistribucionesGasto: ResultadoGasto; ` | Especifica el valor o tipo de ` reemplazarDistribucionesGasto ` mediante ` ResultadoGasto `. |
| 336 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 337 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 338 | ` mutation ActualizarDistribuciones( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` ActualizarDistribuciones `. |
| 339 | ` $gastoId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $gastoId: ID! `. |
| 340 | ` $distribuciones: [DistribucionGastoInput!]! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $distribuciones: [DistribucionGastoInput!]! `. |
| 341 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 342 | ` reemplazarDistribucionesGasto( ` | Invoca ` reemplazarDistribucionesGasto ` con los argumentos indicados. |
| 343 | ` gastoId: $gastoId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` gastoId: $gastoId `. |
| 344 | ` distribuciones: $distribuciones ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` distribuciones: $distribuciones `. |
| 345 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 346 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 347 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 348 | ` gasto { ` | Solicita el campo GraphQL ` gasto ` y abre su selección de campos internos. |
| 349 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 350 | ` concepto ` | Solicita los campos GraphQL ` concepto ` para esta respuesta. |
| 351 | ` monto ` | Solicita los campos GraphQL ` monto ` para esta respuesta. |
| 352 | ` montoAsignado ` | Solicita los campos GraphQL ` montoAsignado ` para esta respuesta. |
| 353 | ` montoSinAsignar ` | Solicita los campos GraphQL ` montoSinAsignar ` para esta respuesta. |
| 354 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 355 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 356 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 357 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 358 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 359 | ` gastoId, ` | Incluye ` gastoId ` en la lista de elementos, argumentos o campos actual. |
| 360 | ` distribuciones, ` | Incluye ` distribuciones ` en la lista de elementos, argumentos o campos actual. |
| 361 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 362 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 364 | ` return datos.reemplazarDistribucionesGasto; ` | Devuelve ` datos.reemplazarDistribucionesGasto ` al llamador. |
| 365 | ` } ` | Abre o cierra los delimitadores de la estructura. |
