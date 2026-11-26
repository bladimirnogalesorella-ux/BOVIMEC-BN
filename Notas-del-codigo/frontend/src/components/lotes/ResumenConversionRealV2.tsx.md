# frontend/src/components/lotes/ResumenConversionRealV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/ResumenConversionRealV2.tsx)

336 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import { Activity, RefreshCw, Wheat } from "lucide-react"; ` | Importa los símbolos indicados desde ` lucide-react `. |
| 5 | ` type Pesaje = { ` | Declara un tipo con el nombre ` Pesaje `. |
| 6 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 7 | ` fechaPesaje: string; ` | Especifica el valor o tipo de ` fechaPesaje ` mediante ` string `. |
| 8 | ` cantidadBovinos: number; ` | Especifica el valor o tipo de ` cantidadBovinos ` mediante ` number `. |
| 9 | ` pesoPromedioKg: string; ` | Especifica el valor o tipo de ` pesoPromedioKg ` mediante ` string `. |
| 10 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 12 | ` type Consumo = { ` | Declara un tipo con el nombre ` Consumo `. |
| 13 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 14 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 15 | ` cantidadKg: string; ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` string `. |
| 16 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 18 | ` type Datos = { ` | Declara un tipo con el nombre ` Datos `. |
| 19 | ` pesajesGrupalesLoteV2: Pesaje[]; ` | Especifica el valor o tipo de ` pesajesGrupalesLoteV2 ` mediante ` Pesaje[] `. |
| 20 | ` consumosLoteV2: Consumo[]; ` | Especifica el valor o tipo de ` consumosLoteV2 ` mediante ` Consumo[] `. |
| 21 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 23 | `` const CONSULTA = ` `` | Declara ` CONSULTA ` y le asigna `` ` ``. |
| 24 | ` query ConversionRealLote($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ConversionRealLote `. |
| 25 | ` pesajesGrupalesLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` pesajesGrupalesLoteV2 ` y abre su selección de campos internos. |
| 26 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 27 | ` fechaPesaje ` | Solicita los campos GraphQL ` fechaPesaje ` para esta respuesta. |
| 28 | ` cantidadBovinos ` | Solicita los campos GraphQL ` cantidadBovinos ` para esta respuesta. |
| 29 | ` pesoPromedioKg ` | Solicita los campos GraphQL ` pesoPromedioKg ` para esta respuesta. |
| 30 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 31 | ` consumosLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` consumosLoteV2 ` y abre su selección de campos internos. |
| 32 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 33 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 34 | ` cantidadKg ` | Solicita los campos GraphQL ` cantidadKg ` para esta respuesta. |
| 35 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 36 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 37 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 39 | ` function leerCookie(nombre: string): string { ` | Declara una función con el nombre ` leerCookie `. |
| 40 | ` const entrada = document.cookie ` | Declara ` entrada ` y le asigna ` document.cookie `. |
| 41 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 42 | ` .map((parte) => parte.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 43 | `` .find((parte) => parte.startsWith(`${nombre}=`)); `` | Invoca ` .find ` con los argumentos indicados. |
| 45 | ` return entrada ` | Devuelve ` entrada ` al llamador. |
| 46 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 47 | ` entrada.slice(nombre.length + 1) ` | Invoca ` entrada.slice ` con los argumentos indicados. |
| 48 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 50 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 52 | ` async function consultar( ` | Declara una función con el nombre ` consultar `. |
| 53 | ` loteId: number, ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 54 | ` signal: AbortSignal ` | Especifica el valor o tipo de ` signal ` mediante ` AbortSignal `. |
| 55 | ` ): Promise<Datos> { ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 56 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 57 | ` "/api/auth/csrf/", ` | Incluye ` "/api/auth/csrf/" ` en la lista de elementos, argumentos o campos actual. |
| 58 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 59 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 60 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 61 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 62 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 64 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 65 | ` throw new Error("No se pudo comprobar la sesión."); ` | Interrumpe la operación con ` new Error("No se pudo comprobar la sesión."); `. |
| 66 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 68 | ` const csrfDatos: { ` | Declara ` csrfDatos ` con el tipo o valor que sigue. |
| 69 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 70 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 71 | ` } = await csrfRespuesta.json(); ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados. |
| 73 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 74 | ` leerCookie("csrftoken") \|\| ` | Invoca ` leerCookie ` con los argumentos indicados. |
| 75 | ` csrfDatos.csrfToken \|\| ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 76 | ` csrfDatos.csrf_token \|\| ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 77 | ` ""; ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 79 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 80 | ` throw new Error("No se encontró el token CSRF."); ` | Interrumpe la operación con ` new Error("No se encontró el token CSRF."); `. |
| 81 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 83 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 84 | ` "/graphql/", ` | Incluye ` "/graphql/" ` en la lista de elementos, argumentos o campos actual. |
| 85 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 86 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 87 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 88 | ` signal, ` | Incluye ` signal ` en la lista de elementos, argumentos o campos actual. |
| 89 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 90 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 91 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 92 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 93 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 94 | ` query: CONSULTA, ` | Especifica el valor o tipo de ` query ` mediante ` CONSULTA `. |
| 95 | ` variables: { loteId: String(loteId) }, ` | Especifica el valor o tipo de ` variables ` mediante ` { loteId: String(loteId) } `. |
| 96 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 97 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 98 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 101 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 102 | `` `Error HTTP ${respuesta.status}` `` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 103 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 104 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` const resultado: { ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 107 | ` data?: Datos; ` | Define la propiedad opcional ` data ` mediante ` Datos `. |
| 108 | ` errors?: Array<{ message: string }>; ` | Define la propiedad opcional ` errors ` mediante ` Array<{ message: string }> `. |
| 109 | ` } = await respuesta.json(); ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 111 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 112 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 113 | ` resultado.errors ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 114 | ` .map((item) => item.message) ` | Transforma cada elemento mediante la función indicada. |
| 115 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 116 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 117 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 119 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 120 | ` !resultado.data \|\| ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 121 | ` !Array.isArray( ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 122 | ` resultado.data.pesajesGrupalesLoteV2 ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 123 | ` ) \|\| ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 124 | ` !Array.isArray(resultado.data.consumosLoteV2) ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 125 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 127 | ` "GraphQL devolvió información incompleta." ` | Completa la declaración o expresión en ` consultar ` con el fragmento indicado. |
| 128 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 129 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 132 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 134 | ` function mostrar( ` | Declara una función con el nombre ` mostrar `. |
| 135 | ` valor: number, ` | Especifica el valor o tipo de ` valor ` mediante ` number `. |
| 136 | ` decimales = 2 ` | Asigna o pasa ` 2 ` al nombre ` decimales `. |
| 137 | ` ): string { ` | Completa la declaración o expresión en ` mostrar ` con el fragmento indicado. |
| 138 | ` return valor.toLocaleString("es-BO", { ` | Devuelve ` valor.toLocaleString("es-BO", { ` al llamador. |
| 139 | ` minimumFractionDigits: decimales, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` decimales `. |
| 140 | ` maximumFractionDigits: decimales, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` decimales `. |
| 141 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 142 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 144 | ` export default function ResumenConversionRealV2({ ` | Declara una función con el nombre ` ResumenConversionRealV2 `. |
| 145 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 146 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 147 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 148 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` const [datos, setDatos] = useState<Datos \| null>(null); ` | Declara ` [datos, setDatos] ` y le asigna ` useState<Datos \| null>(null) `. |
| 150 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 151 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 152 | ` const [revision, setRevision] = useState(0); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [revision, setRevision] `. |
| 154 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 155 | ` const controller = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controller `. |
| 157 | ` setDatos(null); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 158 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 159 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 161 | ` void consultar(loteId, controller.signal) ` | Invoca ` consultar ` con los argumentos indicados. |
| 162 | ` .then((resultado) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 163 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 164 | ` setDatos(resultado); ` | Invoca ` setDatos ` con los argumentos indicados. |
| 165 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 166 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 167 | ` .catch((fallo: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 168 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 169 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 170 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 171 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 172 | ` : "No se pudo consultar Conversión." ` | Continúa la expresión con ` : "No se pudo consultar Conversión." `. |
| 173 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 175 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 176 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 177 | ` if (!controller.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controller.signal.aborted) `. |
| 178 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 179 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` return () => controller.abort(); ` | Devuelve ` () => controller.abort() ` al llamador. |
| 183 | ` }, [loteId, revision]); ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 185 | ` const calculo = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` calculo `. |
| 186 | ` if (!datos) return null; ` | Decide si ejecuta la rama según ` (!datos) return null; `. |
| 188 | ` const validos = datos.pesajesGrupalesLoteV2 ` | Declara ` validos ` y le asigna ` datos.pesajesGrupalesLoteV2 `. |
| 189 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 190 | ` (p) => ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 191 | ` p.fechaPesaje && ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 192 | ` Number.isSafeInteger( ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 193 | ` Number(p.cantidadBovinos) ` | Invoca ` Number ` con los argumentos indicados. |
| 194 | ` ) && ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 195 | ` Number(p.cantidadBovinos) > 0 && ` | Invoca ` Number ` con los argumentos indicados. |
| 196 | ` Number.isFinite(Number(p.pesoPromedioKg)) && ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 197 | ` Number(p.pesoPromedioKg) > 0 ` | Invoca ` Number ` con los argumentos indicados. |
| 198 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 199 | ` .sort( ` | Ordena la colección de acuerdo con el criterio indicado. |
| 200 | ` (a, b) => ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 201 | ` a.fechaPesaje.localeCompare(b.fechaPesaje) \|\| ` | Invoca ` a.fechaPesaje.localeCompare ` con los argumentos indicados. |
| 202 | ` Number(a.id) - Number(b.id) ` | Invoca ` Number ` con los argumentos indicados. |
| 203 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 205 | ` // Utilizar un pesaje por fecha. ` | Comentario que describe ` Utilizar un pesaje por fecha. `. |
| 206 | ` const porFecha = new Map<string, Pesaje>(); ` | Declara ` porFecha ` y le asigna ` new Map<string, Pesaje>() `. |
| 208 | ` validos.forEach((p) => ` | Invoca ` validos.forEach ` con los argumentos indicados. |
| 209 | ` porFecha.set(p.fechaPesaje, p) ` | Invoca ` porFecha.set ` con los argumentos indicados. |
| 210 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 212 | ` const pesajes = [...porFecha.values()]; ` | Invoca ` ...porFecha.values ` con los argumentos indicados y guarda el resultado en ` pesajes `. |
| 214 | ` if (pesajes.length < 2) return null; ` | Decide si ejecuta la rama según ` (pesajes.length < 2) return null; `. |
| 216 | ` const inicial = pesajes[pesajes.length - 2]; ` | Declara ` inicial ` y le asigna ` pesajes[pesajes.length - 2] `. |
| 217 | ` const final = pesajes[pesajes.length - 1]; ` | Declara ` final ` y le asigna ` pesajes[pesajes.length - 1] `. |
| 219 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 220 | ` Number(inicial.cantidadBovinos) !== ` | Invoca ` Number ` con los argumentos indicados. |
| 221 | ` Number(final.cantidadBovinos) ` | Invoca ` Number ` con los argumentos indicados. |
| 222 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 223 | ` return null; ` | Devuelve ` null ` al llamador. |
| 224 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 226 | ` const cantidad = Number(final.cantidadBovinos); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` cantidad `. |
| 228 | ` const gananciaKg = ` | Declara ` gananciaKg ` con el tipo o valor que sigue. |
| 229 | ` (Number(final.pesoPromedioKg) - ` | Invoca ` Number ` con los argumentos indicados. |
| 230 | ` Number(inicial.pesoPromedioKg)) * ` | Invoca ` Number ` con los argumentos indicados. |
| 231 | ` cantidad; ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 233 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 234 | ` !Number.isFinite(gananciaKg) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 235 | ` gananciaKg <= 0 ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 236 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 237 | ` return null; ` | Devuelve ` null ` al llamador. |
| 238 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` const consumos = datos.consumosLoteV2.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` consumos `. |
| 241 | ` (c) => ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 242 | ` c.fecha > inicial.fechaPesaje && ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 243 | ` c.fecha <= final.fechaPesaje && ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 244 | ` Number.isFinite(Number(c.cantidadKg)) && ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 245 | ` Number(c.cantidadKg) > 0 ` | Invoca ` Number ` con los argumentos indicados. |
| 246 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 248 | ` if (consumos.length === 0) return null; ` | Decide si ejecuta la rama según ` (consumos.length === 0) return null; `. |
| 250 | ` const alimentoKg = consumos.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` alimentoKg `. |
| 251 | ` (total, c) => total + Number(c.cantidadKg), ` | Invoca ` Number ` con los argumentos indicados. |
| 252 | ` 0 ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 253 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 256 | ` !Number.isFinite(alimentoKg) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 257 | ` alimentoKg <= 0 ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 258 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 259 | ` return null; ` | Devuelve ` null ` al llamador. |
| 260 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 262 | ` return { ` | Devuelve ` { ` al llamador. |
| 263 | ` inicio: inicial.fechaPesaje, ` | Especifica el valor o tipo de ` inicio ` mediante ` inicial.fechaPesaje `. |
| 264 | ` fin: final.fechaPesaje, ` | Especifica el valor o tipo de ` fin ` mediante ` final.fechaPesaje `. |
| 265 | ` cantidad, ` | Incluye ` cantidad ` en la lista de elementos, argumentos o campos actual. |
| 266 | ` alimentoKg, ` | Incluye ` alimentoKg ` en la lista de elementos, argumentos o campos actual. |
| 267 | ` gananciaKg, ` | Incluye ` gananciaKg ` en la lista de elementos, argumentos o campos actual. |
| 268 | ` conversion: alimentoKg / gananciaKg, ` | Especifica el valor o tipo de ` conversion ` mediante ` alimentoKg / gananciaKg `. |
| 269 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 270 | ` }, [datos]); ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 272 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 273 | ` <section className="space-y-4 rounded-3xl bg-white p-5 shadow-sm"> ` | Abre el elemento ` section `. |
| 274 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 275 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 276 | ` <span className="rounded-2xl bg-amber-50 p-3 text-amber-700"> ` | Agrupa contenido dentro de una línea. |
| 277 | ` <Activity size={24} /> ` | Renderiza el componente ` Activity `. |
| 278 | ` </span> ` | Cierra el elemento ` span `. |
| 280 | ` <div> ` | Agrupa elementos en un contenedor. |
| 281 | ` <h3 className="text-lg font-extrabold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 282 | ` Conversión alimenticia estimada ` | Aporta texto o contenido al elemento abierto. |
| 283 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 285 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 286 | ` Calculada con pesajes y consumos reales ` | Aporta texto o contenido al elemento abierto. |
| 287 | ` </p> ` | Cierra el elemento ` p `. |
| 288 | ` </div> ` | Cierra el elemento ` div `. |
| 289 | ` </div> ` | Cierra el elemento ` div `. |
| 291 | ` <button ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 292 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 293 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 294 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 295 | ` setRevision((n) => n + 1) ` | Invoca ` setRevision ` con los argumentos indicados. |
| 296 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 297 | ` className="flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold disabled:opacity-50" `. |
| 298 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 299 | ` <RefreshCw ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 300 | ` size={16} ` | Asigna o pasa ` {16} ` al nombre ` size `. |
| 301 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 302 | ` cargando ? "animate-spin" : "" ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 303 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 304 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 305 | ` Actualizar ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 306 | ` </button> ` | Cierra el elemento ` button `. |
| 307 | ` </div> ` | Cierra el elemento ` div `. |
| 309 | ` {cargando && ( ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 310 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 311 | ` Consultando registros... ` | Aporta texto o contenido al elemento abierto. |
| 312 | ` </p> ` | Cierra el elemento ` p `. |
| 313 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 315 | ` {error && ( ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 316 | ` <p ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 317 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 318 | ` className="rounded-xl bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-3 text-sm text-red-700" `. |
| 319 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 320 | ` {error} ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 321 | ` </p> ` | Cierra el elemento ` p `. |
| 322 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` {!cargando && !error && !calculo && ( ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 325 | ` <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800"> ` | Añade un párrafo. |
| 326 | ` Todavía no se puede calcular. Se necesitan ` | Aporta texto o contenido al elemento abierto. |
| 327 | ` dos pesajes grupales en fechas distintas, ` | Aporta texto o contenido al elemento abierto. |
| 328 | ` con la misma cantidad de bovinos, aumento ` | Aporta texto o contenido al elemento abierto. |
| 329 | ` de peso y consumos registrados entre ambas ` | Aporta texto o contenido al elemento abierto. |
| 330 | ` fechas. ` | Aporta texto o contenido al elemento abierto. |
| 331 | ` </p> ` | Cierra el elemento ` p `. |
| 332 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 334 | ` {!cargando && !error && calculo && ( ` | Completa la declaración o expresión en ` ResumenConversionRealV2 ` con el fragmento indicado. |
| 335 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 336 | ` <div className="grid grid-cols-2 gap-3 sm:grid-cols-3"> ` | Agrupa elementos en un contenedor. |
| 337 | ` <div className="rounded-2xl bg-violet-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 338 | ` <p className="text-xs text-slate-600"> ` | Añade un párrafo. |
| 339 | ` Conversión estimada ` | Aporta texto o contenido al elemento abierto. |
| 340 | ` </p> ` | Cierra el elemento ` p `. |
| 342 | ` <p className="mt-2 text-2xl font-extrabold text-violet-700"> ` | Añade un párrafo. |
| 343 | ` {mostrar(calculo.conversion)} ` | Invoca ` mostrar ` con los argumentos indicados. |
| 344 | ` </p> ` | Cierra el elemento ` p `. |
| 346 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 347 | ` kg alimento / kg de peso ganado ` | Aporta texto o contenido al elemento abierto. |
| 348 | ` </p> ` | Cierra el elemento ` p `. |
| 349 | ` </div> ` | Cierra el elemento ` div `. |
| 351 | ` <div className="rounded-2xl bg-emerald-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 352 | ` <p className="flex items-center gap-1 text-xs text-slate-600"> ` | Añade un párrafo. |
| 353 | ` <Wheat size={14} /> ` | Renderiza el componente ` Wheat `. |
| 354 | ` Alimento consumido ` | Aporta texto o contenido al elemento abierto. |
| 355 | ` </p> ` | Cierra el elemento ` p `. |
| 357 | ` <p className="mt-2 text-xl font-extrabold text-emerald-700"> ` | Añade un párrafo. |
| 358 | ` {mostrar(calculo.alimentoKg)} kg ` | Invoca ` mostrar ` con los argumentos indicados. |
| 359 | ` </p> ` | Cierra el elemento ` p `. |
| 360 | ` </div> ` | Cierra el elemento ` div `. |
| 362 | ` <div className="rounded-2xl bg-blue-50 p-4"> ` | Agrupa elementos en un contenedor. |
| 363 | ` <p className="text-xs text-slate-600"> ` | Añade un párrafo. |
| 364 | ` Ganancia estimada de peso ` | Aporta texto o contenido al elemento abierto. |
| 365 | ` </p> ` | Cierra el elemento ` p `. |
| 367 | ` <p className="mt-2 text-xl font-extrabold text-blue-700"> ` | Añade un párrafo. |
| 368 | ` {mostrar(calculo.gananciaKg)} kg ` | Invoca ` mostrar ` con los argumentos indicados. |
| 369 | ` </p> ` | Cierra el elemento ` p `. |
| 370 | ` </div> ` | Cierra el elemento ` div `. |
| 371 | ` </div> ` | Cierra el elemento ` div `. |
| 373 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 374 | ` Período: {calculo.inicio} a {calculo.fin} ` | Especifica el valor o tipo de ` Período ` mediante ` {calculo.inicio} a {calculo.fin} `. |
| 375 | ` {" · "} ` | Aporta texto o contenido al elemento abierto. |
| 376 | ` {calculo.cantidad} bovinos en cada pesaje. ` | Aporta texto o contenido al elemento abierto. |
| 377 | ` </p> ` | Cierra el elemento ` p `. |
| 379 | ` <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600"> ` | Añade un párrafo. |
| 380 | ` Estimación orientativa: los pesajes deben ` | Aporta texto o contenido al elemento abierto. |
| 381 | ` corresponder al mismo grupo de animales. ` | Aporta texto o contenido al elemento abierto. |
| 382 | ` Se consideran los consumos posteriores a ` | Aporta texto o contenido al elemento abierto. |
| 383 | ` la fecha inicial y hasta la fecha final. ` | Aporta texto o contenido al elemento abierto. |
| 384 | ` No sustituye la conciliación de ` | Aporta texto o contenido al elemento abierto. |
| 385 | ` movimientos del ganado ni el control ` | Aporta texto o contenido al elemento abierto. |
| 386 | ` de horarios de alimentación. ` | Aporta texto o contenido al elemento abierto. |
| 387 | ` </p> ` | Cierra el elemento ` p `. |
| 388 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 389 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 390 | ` </section> ` | Cierra el elemento ` section `. |
| 391 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 392 | ` } ` | Abre o cierra los delimitadores de la estructura. |
