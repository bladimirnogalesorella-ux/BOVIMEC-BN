# frontend/src/components/lotes/ControlConversionV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/ControlConversionV2.tsx)

895 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` // BOVIMEC_CONTROL_AJUSTE_SEGURO_20261117 ` | Comentario que describe ` BOVIMEC_CONTROL_AJUSTE_SEGURO_20261117 `. |
| 10 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 11 | ` useEffect, ` | Incluye ` useEffect ` en la lista de elementos, argumentos o campos actual. |
| 12 | ` useMemo, ` | Incluye ` useMemo ` en la lista de elementos, argumentos o campos actual. |
| 13 | ` useState, ` | Incluye ` useState ` en la lista de elementos, argumentos o campos actual. |
| 14 | ` type FormEvent, ` | Declara un tipo con el nombre ` FormEvent `. |
| 15 | ` } from "react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 17 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 18 | ` Activity, ` | Incluye ` Activity ` en la lista de elementos, argumentos o campos actual. |
| 19 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 20 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` Calculator, ` | Incluye ` Calculator ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` ClipboardList, ` | Incluye ` ClipboardList ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 24 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 25 | ` RefreshCw, ` | Incluye ` RefreshCw ` en la lista de elementos, argumentos o campos actual. |
| 26 | ` TrendingDown, ` | Incluye ` TrendingDown ` en la lista de elementos, argumentos o campos actual. |
| 27 | ` Wheat, ` | Incluye ` Wheat ` en la lista de elementos, argumentos o campos actual. |
| 28 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 29 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 30 | ` import InformeControlConversionV2 from "./InformeControlConversionV2"; ` | Importa los símbolos indicados desde ` ./InformeControlConversionV2 `. |
| 31 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 32 | ` ejecutarGraphQLConversion as ejecutarGraphQL, ` | Incluye ` ejecutarGraphQLConversion as ejecutarGraphQL ` en la lista de elementos, argumentos o campos actual. |
| 33 | ` fechaBolivia, ` | Incluye ` fechaBolivia ` en la lista de elementos, argumentos o campos actual. |
| 34 | ` } from "../../services/conversionLoteService"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 36 | ` type Props = { ` | Declara un tipo con el nombre ` Props `. |
| 37 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 38 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 40 | ` type Conversion = { ` | Declara un tipo con el nombre ` Conversion `. |
| 41 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 42 | ` fechaInicio: string; ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` string `. |
| 43 | ` fechaFin: string; ` | Especifica el valor o tipo de ` fechaFin ` mediante ` string `. |
| 44 | ` cantidadBovinos: number; ` | Especifica el valor o tipo de ` cantidadBovinos ` mediante ` number `. |
| 45 | ` pesoInicialKg: string; ` | Especifica el valor o tipo de ` pesoInicialKg ` mediante ` string `. |
| 46 | ` pesoFinalKg: string; ` | Especifica el valor o tipo de ` pesoFinalKg ` mediante ` string `. |
| 47 | ` alimentoConsumidoKg: string; ` | Especifica el valor o tipo de ` alimentoConsumidoKg ` mediante ` string `. |
| 48 | ` conversionAlimenticia: string; ` | Especifica el valor o tipo de ` conversionAlimenticia ` mediante ` string `. |
| 49 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 50 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 52 | ` type RespuestaRegistro = { ` | Declara un tipo con el nombre ` RespuestaRegistro `. |
| 53 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 54 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 55 | ` registroId: string \| null; ` | Especifica el valor o tipo de ` registroId ` mediante ` string \| null `. |
| 56 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 58 | ` type Formulario = { ` | Declara un tipo con el nombre ` Formulario `. |
| 59 | ` fechaInicio: string; ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` string `. |
| 60 | ` fechaFin: string; ` | Especifica el valor o tipo de ` fechaFin ` mediante ` string `. |
| 61 | ` cantidadBovinos: string; ` | Especifica el valor o tipo de ` cantidadBovinos ` mediante ` string `. |
| 62 | ` pesoInicialKg: string; ` | Especifica el valor o tipo de ` pesoInicialKg ` mediante ` string `. |
| 63 | ` pesoFinalKg: string; ` | Especifica el valor o tipo de ` pesoFinalKg ` mediante ` string `. |
| 64 | ` alimentoConsumidoKg: string; ` | Especifica el valor o tipo de ` alimentoConsumidoKg ` mediante ` string `. |
| 65 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 66 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 68 | `` const LISTAR = ` `` | Declara ` LISTAR ` y le asigna `` ` ``. |
| 69 | ` query ConversionesLote($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ConversionesLote `. |
| 70 | ` conversionesLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` conversionesLoteV2 ` y abre su selección de campos internos. |
| 71 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 72 | ` fechaInicio ` | Solicita los campos GraphQL ` fechaInicio ` para esta respuesta. |
| 73 | ` fechaFin ` | Solicita los campos GraphQL ` fechaFin ` para esta respuesta. |
| 74 | ` cantidadBovinos ` | Solicita los campos GraphQL ` cantidadBovinos ` para esta respuesta. |
| 75 | ` pesoInicialKg ` | Solicita los campos GraphQL ` pesoInicialKg ` para esta respuesta. |
| 76 | ` pesoFinalKg ` | Solicita los campos GraphQL ` pesoFinalKg ` para esta respuesta. |
| 77 | ` alimentoConsumidoKg ` | Solicita los campos GraphQL ` alimentoConsumidoKg ` para esta respuesta. |
| 78 | ` conversionAlimenticia ` | Solicita los campos GraphQL ` conversionAlimenticia ` para esta respuesta. |
| 79 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 80 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 81 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 82 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 84 | `` const REGISTRAR = ` `` | Declara ` REGISTRAR ` y le asigna `` ` ``. |
| 85 | ` mutation RegistrarConversion( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` RegistrarConversion `. |
| 86 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 87 | ` $fechaInicio: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fechaInicio: Date! `. |
| 88 | ` $fechaFin: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fechaFin: Date! `. |
| 89 | ` $cantidadBovinos: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $cantidadBovinos: Int! `. |
| 90 | ` $pesoInicialKg: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $pesoInicialKg: String! `. |
| 91 | ` $pesoFinalKg: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $pesoFinalKg: String! `. |
| 92 | ` $alimentoConsumidoKg: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $alimentoConsumidoKg: String! `. |
| 93 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 94 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 95 | ` registrarConversionLoteV2( ` | Invoca ` registrarConversionLoteV2 ` con los argumentos indicados. |
| 96 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 97 | ` fechaInicio: $fechaInicio ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaInicio: $fechaInicio `. |
| 98 | ` fechaFin: $fechaFin ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaFin: $fechaFin `. |
| 99 | ` cantidadBovinos: $cantidadBovinos ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` cantidadBovinos: $cantidadBovinos `. |
| 100 | ` pesoInicialKg: $pesoInicialKg ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` pesoInicialKg: $pesoInicialKg `. |
| 101 | ` pesoFinalKg: $pesoFinalKg ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` pesoFinalKg: $pesoFinalKg `. |
| 102 | ` alimentoConsumidoKg: $alimentoConsumidoKg ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` alimentoConsumidoKg: $alimentoConsumidoKg `. |
| 103 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 104 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 106 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 107 | ` registroId ` | Solicita los campos GraphQL ` registroId ` para esta respuesta. |
| 108 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 109 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 110 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 112 | ` function diasAtras( ` | Declara una función con el nombre ` diasAtras `. |
| 113 | ` fecha: string, ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 114 | ` cantidad: number ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 115 | ` ): string { ` | Completa la declaración o expresión en ` diasAtras ` con el fragmento indicado. |
| 116 | ` const dia = new Date( ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` dia `. |
| 117 | `` `${fecha}T00:00:00Z` `` | Completa la declaración o expresión en ` diasAtras ` con el fragmento indicado. |
| 118 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 120 | ` dia.setUTCDate( ` | Invoca ` dia.setUTCDate ` con los argumentos indicados. |
| 121 | ` dia.getUTCDate() - cantidad ` | Invoca ` dia.getUTCDate ` con los argumentos indicados. |
| 122 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 124 | ` return dia.toISOString().slice(0, 10); ` | Devuelve ` dia.toISOString().slice(0, 10) ` al llamador. |
| 125 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 127 | ` function formularioInicial(): Formulario { ` | Declara una función con el nombre ` formularioInicial `. |
| 128 | ` const hoy = fechaBolivia(); ` | Invoca ` fechaBolivia ` con los argumentos indicados y guarda el resultado en ` hoy `. |
| 130 | ` return { ` | Devuelve ` { ` al llamador. |
| 131 | ` fechaInicio: diasAtras(hoy, 7), ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` diasAtras(hoy, 7) `. |
| 132 | ` fechaFin: hoy, ` | Especifica el valor o tipo de ` fechaFin ` mediante ` hoy `. |
| 133 | ` cantidadBovinos: "", ` | Especifica el valor o tipo de ` cantidadBovinos ` mediante ` "" `. |
| 134 | ` pesoInicialKg: "", ` | Especifica el valor o tipo de ` pesoInicialKg ` mediante ` "" `. |
| 135 | ` pesoFinalKg: "", ` | Especifica el valor o tipo de ` pesoFinalKg ` mediante ` "" `. |
| 136 | ` alimentoConsumidoKg: "", ` | Especifica el valor o tipo de ` alimentoConsumidoKg ` mediante ` "" `. |
| 137 | ` observacion: "", ` | Especifica el valor o tipo de ` observacion ` mediante ` "" `. |
| 138 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 139 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 141 | ` function decimalValido( ` | Declara una función con el nombre ` decimalValido `. |
| 142 | ` valor: string ` | Especifica el valor o tipo de ` valor ` mediante ` string `. |
| 143 | ` ): number \| null { ` | Completa la declaración o expresión en ` decimalValido ` con el fragmento indicado. |
| 144 | ` const texto = valor ` | Declara ` texto ` y le asigna ` valor `. |
| 145 | ` .trim() ` | Quita los espacios al inicio y al final del texto. |
| 146 | ` .replace(",", "."); ` | Invoca ` .replace ` con los argumentos indicados. |
| 148 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 149 | ` !/^\d{1,8}(?:\.\d{1,2})?$/.test( ` | Invoca ` .test ` con los argumentos indicados. |
| 150 | ` texto ` | Completa la declaración o expresión en ` decimalValido ` con el fragmento indicado. |
| 151 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 152 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 153 | ` return null; ` | Devuelve ` null ` al llamador. |
| 154 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 156 | ` const numero = Number(texto); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 158 | ` return Number.isFinite(numero) && ` | Devuelve ` Number.isFinite(numero) && ` al llamador. |
| 159 | ` numero > 0 ` | Completa la declaración o expresión en ` decimalValido ` con el fragmento indicado. |
| 160 | ` ? numero ` | Continúa la expresión con ` ? numero `. |
| 161 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 162 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 164 | ` function mostrarNumero( ` | Declara una función con el nombre ` mostrarNumero `. |
| 165 | ` valor: number \| string, ` | Especifica el valor o tipo de ` valor ` mediante ` number \| string `. |
| 166 | ` decimales = 2 ` | Asigna o pasa ` 2 ` al nombre ` decimales `. |
| 167 | ` ): string { ` | Completa la declaración o expresión en ` mostrarNumero ` con el fragmento indicado. |
| 168 | ` const numero = Number(valor); ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` numero `. |
| 170 | ` if (!Number.isFinite(numero)) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(numero)) `. |
| 171 | ` return "—"; ` | Devuelve ` "—" ` al llamador. |
| 172 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 174 | ` return numero.toLocaleString( ` | Devuelve ` numero.toLocaleString( ` al llamador. |
| 175 | ` "es-BO", ` | Incluye ` "es-BO" ` en la lista de elementos, argumentos o campos actual. |
| 176 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` minimumFractionDigits: decimales, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` decimales `. |
| 178 | ` maximumFractionDigits: decimales, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` decimales `. |
| 179 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 181 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` function mostrarFecha(fecha: string): string { ` | Declara una función con el nombre ` mostrarFecha `. |
| 184 | ` const partes = fecha.split("-"); ` | Divide el texto según el separador indicado y guarda el resultado en ` partes `. |
| 186 | ` return partes.length === 3 ` | Devuelve ` partes.length === 3 ` al llamador. |
| 187 | `` ? `${partes[2]}/${partes[1]}/${partes[0]}` `` | Continúa la expresión con `` ? `${partes[2]}/${partes[1]}/${partes[0]}` ``. |
| 188 | ` : fecha; ` | Continúa la expresión con ` : fecha; `. |
| 189 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 191 | ` const claseCampo = ` | Declara ` claseCampo ` con el tipo o valor que sigue. |
| 192 | ` "w-full rounded-2xl border border-slate-200 " + ` | Completa la declaración o expresión en ` mostrarFecha ` con el fragmento indicado. |
| 193 | ` "bg-[#f5f6f8] px-4 py-3.5 outline-none " + ` | Completa la declaración o expresión en ` mostrarFecha ` con el fragmento indicado. |
| 194 | ` "focus:border-orange-400 focus:ring-2 " + ` | Especifica el valor o tipo de ` focus ` mediante ` border-orange-400 focus:ring-2 " + `. |
| 195 | ` "focus:ring-orange-100"; ` | Especifica el valor o tipo de ` focus ` mediante ` ring-orange-100" `. |
| 197 | ` // ============================================== ` | Comentario o separador visual del código. |
| 198 | ` // COMPONENTE PRINCIPAL ` | Comentario que describe ` COMPONENTE PRINCIPAL `. |
| 199 | ` // ============================================== ` | Comentario o separador visual del código. |
| 201 | ` export default function ControlConversionV2({ ` | Declara una función con el nombre ` ControlConversionV2 `. |
| 202 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 203 | ` }: Props) { ` | Completa la declaración o expresión en ` ControlConversionV2 ` con el fragmento indicado. |
| 204 | ` const [registros, setRegistros] = ` | Declara ` [registros, setRegistros] ` con el tipo o valor que sigue. |
| 205 | ` useState<Conversion[]>([]); ` | Completa la declaración o expresión en ` ControlConversionV2 ` con el fragmento indicado. |
| 207 | ` const [cargando, setCargando] = ` | Declara ` [cargando, setCargando] ` con el tipo o valor que sigue. |
| 208 | ` useState(true); ` | Declara un estado de React y la función para actualizarlo. |
| 210 | ` const [guardando, setGuardando] = ` | Declara ` [guardando, setGuardando] ` con el tipo o valor que sigue. |
| 211 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 213 | ` const [error, setError] = ` | Declara ` [error, setError] ` con el tipo o valor que sigue. |
| 214 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 216 | ` const [errorFormulario, setErrorFormulario] = ` | Declara ` [errorFormulario, setErrorFormulario] ` con el tipo o valor que sigue. |
| 217 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 219 | ` const [mensaje, setMensaje] = ` | Declara ` [mensaje, setMensaje] ` con el tipo o valor que sigue. |
| 220 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 222 | ` const [modalAbierto, setModalAbierto] = ` | Declara ` [modalAbierto, setModalAbierto] ` con el tipo o valor que sigue. |
| 223 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 225 | ` const [revision, setRevision] = ` | Declara ` [revision, setRevision] ` con el tipo o valor que sigue. |
| 226 | ` useState(0); ` | Declara un estado de React y la función para actualizarlo. |
| 228 | ` const [formulario, setFormulario] = ` | Declara ` [formulario, setFormulario] ` con el tipo o valor que sigue. |
| 229 | ` useState<Formulario>(formularioInicial); ` | Completa la declaración o expresión en ` ControlConversionV2 ` con el fragmento indicado. |
| 231 | ` // ========================================== ` | Comentario o separador visual del código. |
| 232 | ` // CONSULTAR HISTORIAL REAL ` | Comentario que describe ` CONSULTAR HISTORIAL REAL `. |
| 233 | ` // ========================================== ` | Comentario o separador visual del código. |
| 235 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 236 | ` const controlador = new AbortController(); ` | Invoca ` AbortController ` con los argumentos indicados y guarda el resultado en ` controlador `. |
| 238 | ` async function cargar() { ` | Declara una función con el nombre ` cargar `. |
| 239 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 240 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 242 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 243 | ` const datos = await ejecutarGraphQL<{ ` | Declara ` datos ` y le asigna ` await ejecutarGraphQL<{ `. |
| 244 | ` conversionesLoteV2: Conversion[]; ` | Especifica el valor o tipo de ` conversionesLoteV2 ` mediante ` Conversion[] `. |
| 245 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 246 | ` LISTAR, ` | Incluye ` LISTAR ` en la lista de elementos, argumentos o campos actual. |
| 247 | ` { loteId: String(loteId) }, ` | Invoca ` String ` con los argumentos indicados. |
| 248 | ` controlador.signal ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 249 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 251 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 252 | ` !Array.isArray( ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 253 | ` datos.conversionesLoteV2 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 254 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 256 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 257 | ` "El servidor no devolvió un historial válido." ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 258 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 259 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 261 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 262 | ` setRegistros( ` | Invoca ` setRegistros ` con los argumentos indicados. |
| 263 | ` datos.conversionesLoteV2 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 264 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 266 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 267 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 268 | ` setRegistros([]); ` | Invoca ` setRegistros ` con los argumentos indicados. |
| 270 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 271 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 272 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 273 | ` : "No se pudieron consultar las conversiones." ` | Continúa la expresión con ` : "No se pudieron consultar las conversiones." `. |
| 274 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 276 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 277 | ` if (!controlador.signal.aborted) { ` | Decide si ejecuta la rama según ` (!controlador.signal.aborted) `. |
| 278 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 279 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 280 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 281 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 283 | ` void cargar(); ` | Invoca ` cargar ` con los argumentos indicados. |
| 285 | ` return () => controlador.abort(); ` | Devuelve ` () => controlador.abort() ` al llamador. |
| 286 | ` }, [loteId, revision]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 288 | ` // ========================================== ` | Comentario o separador visual del código. |
| 289 | ` // CALCULAR INDICADORES DEL HISTORIAL ` | Comentario que describe ` CALCULAR INDICADORES DEL HISTORIAL `. |
| 290 | ` // ========================================== ` | Comentario o separador visual del código. |
| 292 | ` const registrosOrdenados = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` registrosOrdenados `. |
| 293 | ` () => [...registros].sort((a, b) => ` | Ordena la colección de acuerdo con el criterio indicado. |
| 294 | ` b.fechaFin.localeCompare(a.fechaFin) \|\| ` | Invoca ` b.fechaFin.localeCompare ` con los argumentos indicados. |
| 295 | ` b.fechaInicio.localeCompare(a.fechaInicio) \|\| ` | Invoca ` b.fechaInicio.localeCompare ` con los argumentos indicados. |
| 296 | ` b.id.localeCompare(a.id) ` | Invoca ` b.id.localeCompare ` con los argumentos indicados. |
| 297 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 298 | ` [registros] ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 299 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 301 | ` const resumen = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` resumen `. |
| 302 | ` const ultimoNumero = registrosOrdenados.length ` | Declara ` ultimoNumero ` y le asigna ` registrosOrdenados.length `. |
| 303 | ` ? Number(registrosOrdenados[0].conversionAlimenticia) ` | Invoca ` Number ` con los argumentos indicados. |
| 304 | ` : NaN; ` | Continúa la expresión con ` : NaN; `. |
| 305 | ` const valores = registrosOrdenados ` | Declara ` valores ` y le asigna ` registrosOrdenados `. |
| 306 | ` .map((registro) => ` | Transforma cada elemento mediante la función indicada. |
| 307 | ` Number( ` | Invoca ` Number ` con los argumentos indicados. |
| 308 | ` registro.conversionAlimenticia ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 309 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 310 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 311 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 312 | ` (valor) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 313 | ` Number.isFinite(valor) && ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 314 | ` valor > 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 315 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 317 | ` return { ` | Devuelve ` { ` al llamador. |
| 318 | ` ultimo: ` | Especifica el valor o tipo de ` ultimo ` con el contenido que sigue. |
| 319 | ` Number.isFinite(ultimoNumero) && ultimoNumero > 0 ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 320 | ` ? ultimoNumero ` | Continúa la expresión con ` ? ultimoNumero `. |
| 321 | ` : null, ` | Continúa la expresión con ` : null, `. |
| 323 | ` mejor: ` | Especifica el valor o tipo de ` mejor ` con el contenido que sigue. |
| 324 | ` valores.length > 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 325 | ` ? Math.min(...valores) ` | Invoca ` Math.min ` con los argumentos indicados. |
| 326 | ` : null, ` | Continúa la expresión con ` : null, `. |
| 328 | ` promedio: ` | Especifica el valor o tipo de ` promedio ` con el contenido que sigue. |
| 329 | ` valores.length > 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 330 | ` ? valores.reduce( ` | Acumula los elementos en un resultado. |
| 331 | ` (total, valor) => ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 332 | ` total + valor, ` | Incluye ` total + valor ` en la lista de elementos, argumentos o campos actual. |
| 333 | ` 0 ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 334 | ` ) / valores.length ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 335 | ` : null, ` | Continúa la expresión con ` : null, `. |
| 336 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 337 | ` }, [registrosOrdenados]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 339 | ` // ========================================== ` | Comentario o separador visual del código. |
| 340 | ` // VISTA PREVIA DEL CÁLCULO ` | Comentario que describe ` VISTA PREVIA DEL CÁLCULO `. |
| 341 | ` // ========================================== ` | Comentario o separador visual del código. |
| 343 | ` const conversionPrevia = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` conversionPrevia `. |
| 344 | ` const inicial = decimalValido( ` | Invoca ` decimalValido ` con los argumentos indicados y guarda el resultado en ` inicial `. |
| 345 | ` formulario.pesoInicialKg ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 346 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 348 | ` const final = decimalValido( ` | Invoca ` decimalValido ` con los argumentos indicados y guarda el resultado en ` final `. |
| 349 | ` formulario.pesoFinalKg ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 350 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 352 | ` const alimento = decimalValido( ` | Invoca ` decimalValido ` con los argumentos indicados y guarda el resultado en ` alimento `. |
| 353 | ` formulario.alimentoConsumidoKg ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 354 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 356 | ` const cantidad = Number( ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` cantidad `. |
| 357 | ` formulario.cantidadBovinos ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 358 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 360 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 361 | ` inicial === null \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 362 | ` final === null \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 363 | ` alimento === null \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 364 | ` !/^\d+$/.test( ` | Invoca ` .test ` con los argumentos indicados. |
| 365 | ` formulario.cantidadBovinos.trim() ` | Quita los espacios al inicio y al final del texto. |
| 366 | ` ) \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 367 | ` !Number.isSafeInteger(cantidad) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 368 | ` cantidad <= 0 \|\| ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 369 | ` final <= inicial ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 370 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 371 | ` return null; ` | Devuelve ` null ` al llamador. |
| 372 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 374 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 375 | ` alimento / ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 376 | ` ((final - inicial) * cantidad) ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 377 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 378 | ` }, [formulario]); ` | Completa la declaración o expresión en ` cargar ` con el fragmento indicado. |
| 380 | ` function cambiar( ` | Declara una función con el nombre ` cambiar `. |
| 381 | ` valores: Partial<Formulario> ` | Especifica el valor o tipo de ` valores ` mediante ` Partial<Formulario> `. |
| 382 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 383 | ` setFormulario( ` | Invoca ` setFormulario ` con los argumentos indicados. |
| 384 | ` (anterior) => ({ ` | Completa la declaración o expresión en ` cambiar ` con el fragmento indicado. |
| 385 | ` ...anterior, ` | Continúa la expresión con ` ...anterior, `. |
| 386 | ` ...valores, ` | Continúa la expresión con ` ...valores, `. |
| 387 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 388 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 389 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 391 | ` function abrirFormulario() { ` | Declara una función con el nombre ` abrirFormulario `. |
| 392 | ` setFormulario(formularioInicial()); ` | Invoca ` setFormulario ` con los argumentos indicados. |
| 393 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 394 | ` setModalAbierto(true); ` | Invoca ` setModalAbierto ` con los argumentos indicados. |
| 395 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 397 | ` // ========================================== ` | Comentario o separador visual del código. |
| 398 | ` // GUARDAR REGISTRO ` | Comentario que describe ` GUARDAR REGISTRO `. |
| 399 | ` // ========================================== ` | Comentario o separador visual del código. |
| 401 | ` async function guardar( ` | Declara una función con el nombre ` guardar `. |
| 402 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 403 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 404 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 406 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 408 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 409 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 411 | ` const inicial = decimalValido( ` | Invoca ` decimalValido ` con los argumentos indicados y guarda el resultado en ` inicial `. |
| 412 | ` formulario.pesoInicialKg ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 413 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 415 | ` const final = decimalValido( ` | Invoca ` decimalValido ` con los argumentos indicados y guarda el resultado en ` final `. |
| 416 | ` formulario.pesoFinalKg ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 417 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 419 | ` const alimento = decimalValido( ` | Invoca ` decimalValido ` con los argumentos indicados y guarda el resultado en ` alimento `. |
| 420 | ` formulario.alimentoConsumidoKg ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 421 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 423 | ` const cantidad = Number( ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` cantidad `. |
| 424 | ` formulario.cantidadBovinos ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 425 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 427 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 428 | ` !formulario.fechaInicio \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 429 | ` !formulario.fechaFin \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 430 | ` formulario.fechaInicio >= formulario.fechaFin \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 431 | ` formulario.fechaFin > fechaBolivia() ` | Invoca ` fechaBolivia ` con los argumentos indicados. |
| 432 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 433 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 434 | ` "El período debe tener fechas válidas, " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 435 | ` "sin fechas futuras." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 436 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 437 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 438 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 440 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 441 | ` !/^\d+$/.test( ` | Invoca ` .test ` con los argumentos indicados. |
| 442 | ` formulario.cantidadBovinos.trim() ` | Quita los espacios al inicio y al final del texto. |
| 443 | ` ) \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 444 | ` !Number.isSafeInteger(cantidad) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 445 | ` cantidad <= 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 446 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 447 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 448 | ` "Introduce una cantidad válida de bovinos." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 449 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 450 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 451 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 453 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 454 | ` inicial === null \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 455 | ` final === null \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 456 | ` alimento === null ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 457 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 458 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 459 | ` "Todos los valores deben ser positivos, " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 460 | ` "con máximo dos decimales." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 461 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 462 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 463 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 465 | ` if (final <= inicial) { ` | Decide si ejecuta la rama según ` (final <= inicial) `. |
| 466 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 467 | ` "El peso final debe superar al inicial." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 468 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 469 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 470 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 472 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 474 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 475 | ` const datos = await ejecutarGraphQL<{ ` | Declara ` datos ` y le asigna ` await ejecutarGraphQL<{ `. |
| 476 | ` registrarConversionLoteV2: ` | Especifica el valor o tipo de ` registrarConversionLoteV2 ` con el contenido que sigue. |
| 477 | ` RespuestaRegistro; ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 478 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 479 | ` REGISTRAR, ` | Incluye ` REGISTRAR ` en la lista de elementos, argumentos o campos actual. |
| 480 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 481 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 482 | ` fechaInicio: formulario.fechaInicio, ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` formulario.fechaInicio `. |
| 483 | ` fechaFin: formulario.fechaFin, ` | Especifica el valor o tipo de ` fechaFin ` mediante ` formulario.fechaFin `. |
| 484 | ` cantidadBovinos: cantidad, ` | Especifica el valor o tipo de ` cantidadBovinos ` mediante ` cantidad `. |
| 485 | ` pesoInicialKg: inicial.toFixed(2), ` | Especifica el valor o tipo de ` pesoInicialKg ` mediante ` inicial.toFixed(2) `. |
| 486 | ` pesoFinalKg: final.toFixed(2), ` | Especifica el valor o tipo de ` pesoFinalKg ` mediante ` final.toFixed(2) `. |
| 487 | ` alimentoConsumidoKg: ` | Especifica el valor o tipo de ` alimentoConsumidoKg ` con el contenido que sigue. |
| 488 | ` alimento.toFixed(2), ` | Invoca ` alimento.toFixed ` con los argumentos indicados. |
| 489 | ` observacion: ` | Especifica el valor o tipo de ` observacion ` con el contenido que sigue. |
| 490 | ` formulario.observacion.trim(), ` | Quita los espacios al inicio y al final del texto. |
| 491 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 492 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 494 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 495 | ` datos.registrarConversionLoteV2; ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 497 | ` if (!resultado?.exito) { ` | Decide si ejecuta la rama según ` (!resultado?.exito) `. |
| 498 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 499 | ` resultado?.mensaje \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 500 | ` "No se pudo registrar la conversión." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 501 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 502 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 504 | ` setModalAbierto(false); ` | Invoca ` setModalAbierto ` con los argumentos indicados. |
| 505 | ` setMensaje(resultado.mensaje); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 507 | ` setRevision( ` | Invoca ` setRevision ` con los argumentos indicados. |
| 508 | ` (actual) => actual + 1 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 509 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 510 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 511 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 512 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 513 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 514 | ` : "No se pudo guardar el registro." ` | Continúa la expresión con ` : "No se pudo guardar el registro." `. |
| 515 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 516 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 517 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 518 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 519 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 521 | ` // ========================================== ` | Comentario o separador visual del código. |
| 522 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 523 | ` // ========================================== ` | Comentario o separador visual del código. |
| 525 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 526 | ` <section className="space-y-6 bg-[#f3f4f7] px-4 py-6 pb-12"> ` | Abre el elemento ` section `. |
| 528 | ` <div className="flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 529 | ` <div> ` | Agrupa elementos en un contenedor. |
| 530 | ` <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900"> ` | Muestra el encabezado de una sección. |
| 531 | ` <Activity ` | Aporta texto o contenido al elemento abierto. |
| 532 | ` size={25} ` | Configura el atributo ` size ` mediante ` {25} `. |
| 533 | ` className="text-orange-500" ` | Aplica clases de estilo mediante ` "text-orange-500" `. |
| 534 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 535 | ` Conversión Alimenticia ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 536 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 538 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 539 | ` Control por períodos de producción ` | Aporta texto o contenido al elemento abierto. |
| 540 | ` </p> ` | Cierra el elemento ` p `. |
| 541 | ` </div> ` | Cierra el elemento ` div `. |
| 543 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 544 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 545 | ` disabled={cargando} ` | Determina si el control está deshabilitado mediante ` {cargando} `. |
| 546 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 547 | ` setRevision( ` | Invoca ` setRevision ` con los argumentos indicados. |
| 548 | ` (actual) => actual + 1 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 549 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 550 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 551 | ` title="Actualizar" ` | Asigna o pasa ` "Actualizar" ` al nombre ` title `. |
| 552 | ` aria-label="Actualizar conversiones" ` | Proporciona un nombre accesible mediante ` "Actualizar conversiones" `. |
| 553 | ` className="rounded-xl border bg-white p-3 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl border bg-white p-3 disabled:opacity-50" `. |
| 554 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 555 | ` <RefreshCw ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 556 | ` size={20} ` | Asigna o pasa ` {20} ` al nombre ` size `. |
| 557 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 558 | ` cargando ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 559 | ` ? "animate-spin" ` | Continúa la expresión con ` ? "animate-spin" `. |
| 560 | ` : "" ` | Continúa la expresión con ` : "" `. |
| 561 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 562 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 563 | ` </button> ` | Cierra el elemento ` button `. |
| 564 | ` </div> ` | Cierra el elemento ` div `. |
| 566 | ` {/* TRES TARJETAS DE CONVERSIÓN */} ` | Comentario que describe ` TRES TARJETAS DE CONVERSIÓN `. |
| 567 | ` <div className="grid grid-cols-3 gap-2 sm:gap-3"> ` | Agrupa elementos en un contenedor. |
| 569 | ` <div className="rounded-2xl bg-white p-3 text-center shadow-sm sm:p-5"> ` | Agrupa elementos en un contenedor. |
| 570 | ` <Calculator ` | Aporta texto o contenido al elemento abierto. |
| 571 | ` size={24} ` | Configura el atributo ` size ` mediante ` {24} `. |
| 572 | ` className="mx-auto text-sky-600" ` | Aplica clases de estilo mediante ` "mx-auto text-sky-600" `. |
| 573 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 575 | ` <p className="mt-3 text-2xl font-extrabold"> ` | Añade un párrafo. |
| 576 | ` {resumen.ultimo !== null ` | Aporta texto o contenido al elemento abierto. |
| 577 | ` ? mostrarNumero(resumen.ultimo) ` | Invoca ` mostrarNumero ` con los argumentos indicados. |
| 578 | ` : "—"} ` | Continúa la expresión con ` : "—"} `. |
| 579 | ` </p> ` | Cierra el elemento ` p `. |
| 581 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 582 | ` Última CA ` | Aporta texto o contenido al elemento abierto. |
| 583 | ` </p> ` | Cierra el elemento ` p `. |
| 584 | ` </div> ` | Cierra el elemento ` div `. |
| 586 | ` <div className="rounded-2xl bg-white p-3 text-center shadow-sm sm:p-5"> ` | Agrupa elementos en un contenedor. |
| 587 | ` <TrendingDown ` | Aporta texto o contenido al elemento abierto. |
| 588 | ` size={24} ` | Configura el atributo ` size ` mediante ` {24} `. |
| 589 | ` className="mx-auto text-emerald-600" ` | Aplica clases de estilo mediante ` "mx-auto text-emerald-600" `. |
| 590 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 592 | ` <p className="mt-3 text-2xl font-extrabold"> ` | Añade un párrafo. |
| 593 | ` {resumen.mejor !== null ` | Aporta texto o contenido al elemento abierto. |
| 594 | ` ? mostrarNumero(resumen.mejor) ` | Invoca ` mostrarNumero ` con los argumentos indicados. |
| 595 | ` : "—"} ` | Continúa la expresión con ` : "—"} `. |
| 596 | ` </p> ` | Cierra el elemento ` p `. |
| 598 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 599 | ` Mejor CA ` | Aporta texto o contenido al elemento abierto. |
| 600 | ` </p> ` | Cierra el elemento ` p `. |
| 601 | ` </div> ` | Cierra el elemento ` div `. |
| 603 | ` <div className="rounded-2xl bg-white p-3 text-center shadow-sm sm:p-5"> ` | Agrupa elementos en un contenedor. |
| 604 | ` <Wheat ` | Aporta texto o contenido al elemento abierto. |
| 605 | ` size={24} ` | Configura el atributo ` size ` mediante ` {24} `. |
| 606 | ` className="mx-auto text-orange-500" ` | Aplica clases de estilo mediante ` "mx-auto text-orange-500" `. |
| 607 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 609 | ` <p className="mt-3 text-2xl font-extrabold"> ` | Añade un párrafo. |
| 610 | ` {resumen.promedio !== null ` | Aporta texto o contenido al elemento abierto. |
| 611 | ` ? mostrarNumero(resumen.promedio) ` | Invoca ` mostrarNumero ` con los argumentos indicados. |
| 612 | ` : "—"} ` | Continúa la expresión con ` : "—"} `. |
| 613 | ` </p> ` | Cierra el elemento ` p `. |
| 615 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 616 | ` CA promedio ` | Aporta texto o contenido al elemento abierto. |
| 617 | ` </p> ` | Cierra el elemento ` p `. |
| 618 | ` </div> ` | Cierra el elemento ` div `. |
| 619 | ` </div> ` | Cierra el elemento ` div `. |
| 621 | ` <InformeControlConversionV2 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 622 | ` loteId={loteId} ` | Asigna o pasa ` {loteId} ` al nombre ` loteId `. |
| 623 | ` hoy={fechaBolivia()} ` | Asigna o pasa ` {fechaBolivia()} ` al nombre ` hoy `. |
| 624 | ` revision={revision} ` | Asigna o pasa ` {revision} ` al nombre ` revision `. |
| 625 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 627 | ` <div className="flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 628 | ` <h3 className="text-xl font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 629 | ` Historial de Conversión ` | Aporta texto o contenido al elemento abierto. |
| 630 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 632 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 633 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 634 | ` onClick={abrirFormulario} ` | Define la acción al pulsar mediante ` {abrirFormulario} `. |
| 635 | ` className="flex items-center gap-2 rounded-2xl bg-orange-400 px-5 py-3 font-bold text-white" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-2xl bg-orange-400 px-5 py-3 font-bold text-white" `. |
| 636 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 637 | ` <Plus size={20} /> ` | Renderiza el componente ` Plus `. |
| 638 | ` Registrar ` | Aporta texto o contenido al elemento abierto. |
| 639 | ` </button> ` | Cierra el elemento ` button `. |
| 640 | ` </div> ` | Cierra el elemento ` div `. |
| 642 | ` {mensaje && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 643 | ` <p ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 644 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 645 | ` className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" `. |
| 646 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 647 | ` {mensaje} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 648 | ` </p> ` | Cierra el elemento ` p `. |
| 649 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 651 | ` {error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 652 | ` <p ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 653 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 654 | ` className="rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 655 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 656 | ` {error} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 657 | ` </p> ` | Cierra el elemento ` p `. |
| 658 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 660 | ` {cargando ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 661 | ` <div className="flex items-center justify-center gap-3 py-12 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 662 | ` <LoaderCircle ` | Aporta texto o contenido al elemento abierto. |
| 663 | ` size={23} ` | Configura el atributo ` size ` mediante ` {23} `. |
| 664 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 665 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 666 | ` Consultando conversiones... ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 667 | ` </div> ` | Cierra el elemento ` div `. |
| 668 | ` ) : !error && registros.length === 0 ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 669 | ` <div className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-2xl bg-white text-center text-slate-400"> ` | Agrupa elementos en un contenedor. |
| 670 | ` <ClipboardList ` | Aporta texto o contenido al elemento abierto. |
| 671 | ` size={48} ` | Configura el atributo ` size ` mediante ` {48} `. |
| 672 | ` strokeWidth={1.5} ` | Configura el atributo ` strokeWidth ` mediante ` {1.5} `. |
| 673 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 675 | ` <p> ` | Añade un párrafo. |
| 676 | ` Sin registros de conversión ` | Aporta texto o contenido al elemento abierto. |
| 677 | ` </p> ` | Cierra el elemento ` p `. |
| 678 | ` </div> ` | Cierra el elemento ` div `. |
| 679 | ` ) : !error ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 680 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 681 | ` {registrosOrdenados.map((registro) => ( ` | Transforma cada elemento mediante la función indicada. |
| 682 | ` <article ` | Aporta texto o contenido al elemento abierto. |
| 683 | ` key={registro.id} ` | Identifica el elemento dentro de la lista de React mediante ` {registro.id} `. |
| 684 | ` className="rounded-2xl bg-white p-5 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl bg-white p-5 shadow-sm" `. |
| 685 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 686 | ` <div className="flex items-start justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 687 | ` <div> ` | Agrupa elementos en un contenedor. |
| 688 | ` <p className="flex items-center gap-2 font-bold text-slate-900"> ` | Añade un párrafo. |
| 689 | ` <CalendarDays size={18} /> ` | Renderiza el componente ` CalendarDays `. |
| 691 | ` {mostrarFecha( ` | Invoca ` mostrarFecha ` con los argumentos indicados. |
| 692 | ` registro.fechaInicio ` | Aporta texto o contenido al elemento abierto. |
| 693 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 694 | ` {" - "} ` | Aporta texto o contenido al elemento abierto. |
| 695 | ` {mostrarFecha( ` | Invoca ` mostrarFecha ` con los argumentos indicados. |
| 696 | ` registro.fechaFin ` | Aporta texto o contenido al elemento abierto. |
| 697 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 698 | ` </p> ` | Cierra el elemento ` p `. |
| 700 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 701 | ` {registro.cantidadBovinos}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 702 | ` bovinos ` | Aporta texto o contenido al elemento abierto. |
| 703 | ` </p> ` | Cierra el elemento ` p `. |
| 704 | ` </div> ` | Cierra el elemento ` div `. |
| 706 | ` <div className="text-right"> ` | Agrupa elementos en un contenedor. |
| 707 | ` <p className="text-xs text-slate-500"> ` | Añade un párrafo. |
| 708 | ` Conversión ` | Aporta texto o contenido al elemento abierto. |
| 709 | ` </p> ` | Cierra el elemento ` p `. |
| 711 | ` <p className="text-2xl font-extrabold text-orange-500"> ` | Añade un párrafo. |
| 712 | ` {mostrarNumero( ` | Invoca ` mostrarNumero ` con los argumentos indicados. |
| 713 | ` registro.conversionAlimenticia ` | Aporta texto o contenido al elemento abierto. |
| 714 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 715 | ` </p> ` | Cierra el elemento ` p `. |
| 716 | ` </div> ` | Cierra el elemento ` div `. |
| 717 | ` </div> ` | Cierra el elemento ` div `. |
| 719 | ` <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-center text-xs"> ` | Agrupa elementos en un contenedor. |
| 720 | ` <div> ` | Agrupa elementos en un contenedor. |
| 721 | ` <p className="text-slate-500"> ` | Añade un párrafo. |
| 722 | ` Peso inicial ` | Aporta texto o contenido al elemento abierto. |
| 723 | ` </p> ` | Cierra el elemento ` p `. |
| 724 | ` <strong> ` | Abre el elemento ` strong `. |
| 725 | ` {mostrarNumero( ` | Invoca ` mostrarNumero ` con los argumentos indicados. |
| 726 | ` registro.pesoInicialKg ` | Aporta texto o contenido al elemento abierto. |
| 727 | ` )}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 728 | ` kg ` | Aporta texto o contenido al elemento abierto. |
| 729 | ` </strong> ` | Cierra el elemento ` strong `. |
| 730 | ` </div> ` | Cierra el elemento ` div `. |
| 732 | ` <div> ` | Agrupa elementos en un contenedor. |
| 733 | ` <p className="text-slate-500"> ` | Añade un párrafo. |
| 734 | ` Peso final ` | Aporta texto o contenido al elemento abierto. |
| 735 | ` </p> ` | Cierra el elemento ` p `. |
| 736 | ` <strong> ` | Abre el elemento ` strong `. |
| 737 | ` {mostrarNumero( ` | Invoca ` mostrarNumero ` con los argumentos indicados. |
| 738 | ` registro.pesoFinalKg ` | Aporta texto o contenido al elemento abierto. |
| 739 | ` )}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 740 | ` kg ` | Aporta texto o contenido al elemento abierto. |
| 741 | ` </strong> ` | Cierra el elemento ` strong `. |
| 742 | ` </div> ` | Cierra el elemento ` div `. |
| 744 | ` <div> ` | Agrupa elementos en un contenedor. |
| 745 | ` <p className="text-slate-500"> ` | Añade un párrafo. |
| 746 | ` Alimento ` | Aporta texto o contenido al elemento abierto. |
| 747 | ` </p> ` | Cierra el elemento ` p `. |
| 748 | ` <strong> ` | Abre el elemento ` strong `. |
| 749 | ` {mostrarNumero( ` | Invoca ` mostrarNumero ` con los argumentos indicados. |
| 750 | ` registro.alimentoConsumidoKg ` | Aporta texto o contenido al elemento abierto. |
| 751 | ` )}{" "} ` | Aporta texto o contenido al elemento abierto. |
| 752 | ` kg ` | Aporta texto o contenido al elemento abierto. |
| 753 | ` </strong> ` | Cierra el elemento ` strong `. |
| 754 | ` </div> ` | Cierra el elemento ` div `. |
| 755 | ` </div> ` | Cierra el elemento ` div `. |
| 757 | ` {registro.observacion && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 758 | ` <p className="mt-3 text-sm text-slate-500"> ` | Añade un párrafo. |
| 759 | ` {registro.observacion} ` | Aporta texto o contenido al elemento abierto. |
| 760 | ` </p> ` | Cierra el elemento ` p `. |
| 761 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 762 | ` </article> ` | Cierra el elemento ` article `. |
| 763 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 764 | ` </div> ` | Cierra el elemento ` div `. |
| 765 | ` ) : null} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 767 | ` {/* FORMULARIO DE REGISTRO */} ` | Comentario que describe ` FORMULARIO DE REGISTRO `. |
| 768 | ` {modalAbierto && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 769 | ` <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-5"> ` | Agrupa elementos en un contenedor. |
| 771 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 772 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 773 | ` aria-label="Cerrar formulario" ` | Proporciona un nombre accesible mediante ` "Cerrar formulario" `. |
| 774 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 775 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 776 | ` setModalAbierto(false) ` | Invoca ` setModalAbierto ` con los argumentos indicados. |
| 777 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 778 | ` className="absolute inset-0" ` | Aplica clases de estilo mediante ` "absolute inset-0" `. |
| 779 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 781 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 782 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 783 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 784 | ` aria-labelledby="titulo-conversion" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-conversion" `. |
| 785 | ` className="relative z-10 flex max-h-[95vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[34px] bg-white sm:rounded-3xl" ` | Aplica clases de estilo mediante ` "relative z-10 flex max-h-[95vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[34px] bg-white sm:rounded-3xl" `. |
| 786 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 788 | ` <div className="flex items-center justify-between border-b p-5"> ` | Agrupa elementos en un contenedor. |
| 789 | ` <div> ` | Agrupa elementos en un contenedor. |
| 790 | ` <h2 ` | Aporta texto o contenido al elemento abierto. |
| 791 | ` id="titulo-conversion" ` | Configura el atributo ` id ` mediante ` "titulo-conversion" `. |
| 792 | ` className="text-2xl font-extrabold text-slate-900" ` | Aplica clases de estilo mediante ` "text-2xl font-extrabold text-slate-900" `. |
| 793 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 794 | ` Registrar Conversión ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 795 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 797 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 798 | ` Control semanal o por período ` | Aporta texto o contenido al elemento abierto. |
| 799 | ` </p> ` | Cierra el elemento ` p `. |
| 800 | ` </div> ` | Cierra el elemento ` div `. |
| 802 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 803 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 804 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 805 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 806 | ` setModalAbierto(false) ` | Invoca ` setModalAbierto ` con los argumentos indicados. |
| 807 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 808 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 809 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 810 | ` <X size={24} /> ` | Renderiza el componente ` X `. |
| 811 | ` </button> ` | Cierra el elemento ` button `. |
| 812 | ` </div> ` | Cierra el elemento ` div `. |
| 814 | ` <form ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 815 | ` onSubmit={(evento) => ` | Define la acción al enviar el formulario mediante ` {(evento) => `. |
| 816 | ` void guardar(evento) ` | Invoca ` guardar ` con los argumentos indicados. |
| 817 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 818 | ` className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5" ` | Aplica clases de estilo mediante ` "min-h-0 flex-1 space-y-4 overflow-y-auto p-5" `. |
| 819 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 820 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 821 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 822 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 823 | ` Inicio del período ` | Aporta texto o contenido al elemento abierto. |
| 824 | ` </span> ` | Cierra el elemento ` span `. |
| 826 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 827 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 828 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 829 | ` max={fechaBolivia()} ` | Asigna o pasa ` {fechaBolivia()} ` al nombre ` max `. |
| 830 | ` className={claseCampo} ` | Aplica clases de estilo mediante ` {claseCampo} `. |
| 831 | ` value={formulario.fechaInicio} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.fechaInicio} `. |
| 832 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 833 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 834 | ` cambiar({ ` | Invoca ` cambiar ` con los argumentos indicados. |
| 835 | ` fechaInicio: ` | Especifica el valor o tipo de ` fechaInicio ` con el contenido que sigue. |
| 836 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 837 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 838 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 839 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 840 | ` </label> ` | Cierra el elemento ` label `. |
| 842 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 843 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 844 | ` Fin del período ` | Aporta texto o contenido al elemento abierto. |
| 845 | ` </span> ` | Cierra el elemento ` span `. |
| 847 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 848 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 849 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 850 | ` max={fechaBolivia()} ` | Asigna o pasa ` {fechaBolivia()} ` al nombre ` max `. |
| 851 | ` className={claseCampo} ` | Aplica clases de estilo mediante ` {claseCampo} `. |
| 852 | ` value={formulario.fechaFin} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.fechaFin} `. |
| 853 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 854 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 855 | ` cambiar({ ` | Invoca ` cambiar ` con los argumentos indicados. |
| 856 | ` fechaFin: ` | Especifica el valor o tipo de ` fechaFin ` con el contenido que sigue. |
| 857 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 858 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 859 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 860 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 861 | ` </label> ` | Cierra el elemento ` label `. |
| 862 | ` </div> ` | Cierra el elemento ` div `. |
| 864 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 865 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 866 | ` Número de bovinos ` | Aporta texto o contenido al elemento abierto. |
| 867 | ` </span> ` | Cierra el elemento ` span `. |
| 869 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 870 | ` type="number" ` | Asigna o pasa ` "number" ` al nombre ` type `. |
| 871 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 872 | ` min="1" ` | Asigna o pasa ` "1" ` al nombre ` min `. |
| 873 | ` step="1" ` | Asigna o pasa ` "1" ` al nombre ` step `. |
| 874 | ` placeholder="Ej.: 100" ` | Asigna o pasa ` "Ej.: 100" ` al nombre ` placeholder `. |
| 875 | ` className={claseCampo} ` | Aplica clases de estilo mediante ` {claseCampo} `. |
| 876 | ` value={formulario.cantidadBovinos} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.cantidadBovinos} `. |
| 877 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 878 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 879 | ` cambiar({ ` | Invoca ` cambiar ` con los argumentos indicados. |
| 880 | ` cantidadBovinos: ` | Especifica el valor o tipo de ` cantidadBovinos ` con el contenido que sigue. |
| 881 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 882 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 883 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 884 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 885 | ` </label> ` | Cierra el elemento ` label `. |
| 887 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 888 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 889 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 890 | ` Peso promedio inicial (kg/bovino) ` | Aporta texto o contenido al elemento abierto. |
| 891 | ` </span> ` | Cierra el elemento ` span `. |
| 893 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 894 | ` type="text" ` | Asigna o pasa ` "text" ` al nombre ` type `. |
| 895 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 896 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 897 | ` placeholder="Ej.: 300" ` | Asigna o pasa ` "Ej.: 300" ` al nombre ` placeholder `. |
| 898 | ` className={claseCampo} ` | Aplica clases de estilo mediante ` {claseCampo} `. |
| 899 | ` value={formulario.pesoInicialKg} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.pesoInicialKg} `. |
| 900 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 901 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 902 | ` cambiar({ ` | Invoca ` cambiar ` con los argumentos indicados. |
| 903 | ` pesoInicialKg: ` | Especifica el valor o tipo de ` pesoInicialKg ` con el contenido que sigue. |
| 904 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 905 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 906 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 907 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 908 | ` </label> ` | Cierra el elemento ` label `. |
| 910 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 911 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 912 | ` Peso promedio final (kg/bovino) ` | Aporta texto o contenido al elemento abierto. |
| 913 | ` </span> ` | Cierra el elemento ` span `. |
| 915 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 916 | ` type="text" ` | Asigna o pasa ` "text" ` al nombre ` type `. |
| 917 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 918 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 919 | ` placeholder="Ej.: 320" ` | Asigna o pasa ` "Ej.: 320" ` al nombre ` placeholder `. |
| 920 | ` className={claseCampo} ` | Aplica clases de estilo mediante ` {claseCampo} `. |
| 921 | ` value={formulario.pesoFinalKg} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.pesoFinalKg} `. |
| 922 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 923 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 924 | ` cambiar({ ` | Invoca ` cambiar ` con los argumentos indicados. |
| 925 | ` pesoFinalKg: ` | Especifica el valor o tipo de ` pesoFinalKg ` con el contenido que sigue. |
| 926 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 927 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 928 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 929 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 930 | ` </label> ` | Cierra el elemento ` label `. |
| 931 | ` </div> ` | Cierra el elemento ` div `. |
| 933 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 934 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 935 | ` Alimento total consumido (kg) ` | Aporta texto o contenido al elemento abierto. |
| 936 | ` </span> ` | Cierra el elemento ` span `. |
| 938 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 939 | ` type="text" ` | Asigna o pasa ` "text" ` al nombre ` type `. |
| 940 | ` required ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 941 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 942 | ` placeholder="Ej.: 12000" ` | Asigna o pasa ` "Ej.: 12000" ` al nombre ` placeholder `. |
| 943 | ` className={claseCampo} ` | Aplica clases de estilo mediante ` {claseCampo} `. |
| 944 | ` value={formulario.alimentoConsumidoKg} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.alimentoConsumidoKg} `. |
| 945 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 946 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 947 | ` cambiar({ ` | Invoca ` cambiar ` con los argumentos indicados. |
| 948 | ` alimentoConsumidoKg: ` | Especifica el valor o tipo de ` alimentoConsumidoKg ` con el contenido que sigue. |
| 949 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 950 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 951 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 952 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 953 | ` </label> ` | Cierra el elemento ` label `. |
| 955 | ` <div className="rounded-2xl bg-orange-50 p-5 text-center"> ` | Agrupa elementos en un contenedor. |
| 956 | ` <p className="text-sm font-semibold text-orange-800"> ` | Añade un párrafo. |
| 957 | ` Conversión alimenticia calculada ` | Aporta texto o contenido al elemento abierto. |
| 958 | ` </p> ` | Cierra el elemento ` p `. |
| 960 | ` <p className="mt-2 text-4xl font-extrabold text-orange-600"> ` | Añade un párrafo. |
| 961 | ` {conversionPrevia !== null ` | Aporta texto o contenido al elemento abierto. |
| 962 | ` ? mostrarNumero(conversionPrevia) ` | Invoca ` mostrarNumero ` con los argumentos indicados. |
| 963 | ` : "—"} ` | Continúa la expresión con ` : "—"} `. |
| 964 | ` </p> ` | Cierra el elemento ` p `. |
| 966 | ` <p className="mt-2 text-xs text-orange-700"> ` | Añade un párrafo. |
| 967 | ` Alimento consumido ÷ ganancia ` | Aporta texto o contenido al elemento abierto. |
| 968 | ` total de peso ` | Aporta texto o contenido al elemento abierto. |
| 969 | ` </p> ` | Cierra el elemento ` p `. |
| 970 | ` </div> ` | Cierra el elemento ` div `. |
| 972 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 973 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 974 | ` Observaciones (opcional) ` | Aporta texto o contenido al elemento abierto. |
| 975 | ` </span> ` | Cierra el elemento ` span `. |
| 977 | ` <textarea ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 978 | ` rows={2} ` | Asigna o pasa ` {2} ` al nombre ` rows `. |
| 979 | ` maxLength={1000} ` | Asigna o pasa ` {1000} ` al nombre ` maxLength `. |
| 980 | ` className={claseCampo} ` | Aplica clases de estilo mediante ` {claseCampo} `. |
| 981 | ` placeholder="Observaciones del período" ` | Asigna o pasa ` "Observaciones del período" ` al nombre ` placeholder `. |
| 982 | ` value={formulario.observacion} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.observacion} `. |
| 983 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 984 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 985 | ` cambiar({ ` | Invoca ` cambiar ` con los argumentos indicados. |
| 986 | ` observacion: ` | Especifica el valor o tipo de ` observacion ` con el contenido que sigue. |
| 987 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 988 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 989 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 990 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 991 | ` </label> ` | Cierra el elemento ` label `. |
| 993 | ` <p className="text-xs leading-5 text-slate-500"> ` | Añade un párrafo. |
| 994 | ` Utiliza el peso promedio de los ` | Aporta texto o contenido al elemento abierto. |
| 995 | ` mismos bovinos, o una muestra ` | Aporta texto o contenido al elemento abierto. |
| 996 | ` representativa comparable, al inicio ` | Aporta texto o contenido al elemento abierto. |
| 997 | ` y al final. La cantidad introducida ` | Aporta texto o contenido al elemento abierto. |
| 998 | ` debe corresponder a los bovinos cuyo ` | Aporta texto o contenido al elemento abierto. |
| 999 | ` consumo estás contabilizando. ` | Aporta texto o contenido al elemento abierto. |
| 1000 | ` </p> ` | Cierra el elemento ` p `. |
| 1002 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1003 | ` <p ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1004 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1005 | ` className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-700" `. |
| 1006 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1007 | ` <AlertCircle size={18} /> ` | Renderiza el componente ` AlertCircle `. |
| 1008 | ` {errorFormulario} ` | Aporta texto o contenido al elemento abierto. |
| 1009 | ` </p> ` | Cierra el elemento ` p `. |
| 1010 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1012 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1013 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1014 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1015 | ` className="flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-400 p-4 font-bold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-400 p-4 font-bold text-white disabled:opacity-50" `. |
| 1016 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1017 | ` {guardando && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1018 | ` <LoaderCircle ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1019 | ` size={18} ` | Asigna o pasa ` {18} ` al nombre ` size `. |
| 1020 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 1021 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1022 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1024 | ` {guardando ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1025 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 1026 | ` : "Registrar Conversión"} ` | Continúa la expresión con ` : "Registrar Conversión"} `. |
| 1027 | ` </button> ` | Cierra el elemento ` button `. |
| 1028 | ` </form> ` | Cierra el elemento ` form `. |
| 1029 | ` </div> ` | Cierra el elemento ` div `. |
| 1030 | ` </div> ` | Cierra el elemento ` div `. |
| 1031 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1032 | ` </section> ` | Cierra el elemento ` section `. |
| 1033 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1034 | ` } ` | Abre o cierra los delimitadores de la estructura. |
