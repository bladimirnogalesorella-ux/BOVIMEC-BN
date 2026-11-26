# frontend/src/components/lotes/ControlTratamientosV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/ControlTratamientosV2.tsx)

1.218 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` // BOVIMEC_CONTROL_AJUSTE_SEGURO_20261117 ` | Comentario que describe ` BOVIMEC_CONTROL_AJUSTE_SEGURO_20261117 `. |
| 13 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 14 | ` useEffect, ` | Incluye ` useEffect ` en la lista de elementos, argumentos o campos actual. |
| 15 | ` useMemo, ` | Incluye ` useMemo ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` useState, ` | Incluye ` useState ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` type FormEvent, ` | Declara un tipo con el nombre ` FormEvent `. |
| 18 | ` } from "react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 20 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 21 | ` CalendarDays, ` | Incluye ` CalendarDays ` en la lista de elementos, argumentos o campos actual. |
| 22 | ` ChevronLeft, ` | Incluye ` ChevronLeft ` en la lista de elementos, argumentos o campos actual. |
| 23 | ` ChevronRight, ` | Incluye ` ChevronRight ` en la lista de elementos, argumentos o campos actual. |
| 24 | ` ClipboardPlus, ` | Incluye ` ClipboardPlus ` en la lista de elementos, argumentos o campos actual. |
| 25 | ` Clock3, ` | Incluye ` Clock3 ` en la lista de elementos, argumentos o campos actual. |
| 26 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 27 | ` Pill, ` | Incluye ` Pill ` en la lista de elementos, argumentos o campos actual. |
| 28 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 29 | ` ShieldPlus, ` | Incluye ` ShieldPlus ` en la lista de elementos, argumentos o campos actual. |
| 30 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 31 | ` } from "lucide-react"; ` | Completa la declaración o expresión en ` FormEvent ` con el fragmento indicado. |
| 33 | ` // ========================================== ` | Comentario o separador visual del código. |
| 34 | ` // BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 35 | ` // CONTROL → TRATAMIENTOS ` | Comentario que describe ` CONTROL → TRATAMIENTOS `. |
| 36 | ` // ========================================== ` | Comentario o separador visual del código. |
| 38 | ` export type TipoTratamientoV2 = ` | Declara un tipo con el nombre ` TipoTratamientoV2 `. |
| 39 | ` \| "VITAMINA" ` | Completa la declaración o expresión en ` TipoTratamientoV2 ` con el fragmento indicado. |
| 40 | ` \| "ANTIBIOTICO" ` | Completa la declaración o expresión en ` TipoTratamientoV2 ` con el fragmento indicado. |
| 41 | ` \| "OTRO"; ` | Completa la declaración o expresión en ` TipoTratamientoV2 ` con el fragmento indicado. |
| 43 | ` export type TratamientoV2 = { ` | Declara un tipo con el nombre ` TratamientoV2 `. |
| 44 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 45 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 46 | ` tipo: TipoTratamientoV2; ` | Especifica el valor o tipo de ` tipo ` mediante ` TipoTratamientoV2 `. |
| 47 | ` medicamento: string; ` | Especifica el valor o tipo de ` medicamento ` mediante ` string `. |
| 48 | ` dosis: string; ` | Especifica el valor o tipo de ` dosis ` mediante ` string `. |
| 49 | ` unidad: string; ` | Especifica el valor o tipo de ` unidad ` mediante ` string `. |
| 50 | ` via: string; ` | Especifica el valor o tipo de ` via ` mediante ` string `. |
| 51 | ` duracionDias: number; ` | Especifica el valor o tipo de ` duracionDias ` mediante ` number `. |
| 52 | ` hora: string; ` | Especifica el valor o tipo de ` hora ` mediante ` string `. |
| 53 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 54 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 56 | ` export type NuevoTratamientoV2 = Omit< ` | Declara un tipo con el nombre ` NuevoTratamientoV2 `. |
| 57 | ` TratamientoV2, ` | Incluye ` TratamientoV2 ` en la lista de elementos, argumentos o campos actual. |
| 58 | ` "id" ` | Completa la declaración o expresión en ` NuevoTratamientoV2 ` con el fragmento indicado. |
| 59 | ` > & { ` | Completa la declaración o expresión en ` NuevoTratamientoV2 ` con el fragmento indicado. |
| 60 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 61 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 63 | ` type Props = { ` | Declara un tipo con el nombre ` Props `. |
| 64 | ` loteId: number; ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 66 | ` // Conectores para reutilizar la API ` | Comentario que describe ` Conectores para reutilizar la API `. |
| 67 | ` // real cuando verifiquemos sus campos. ` | Comentario que describe ` real cuando verifiquemos sus campos. `. |
| 68 | ` listarTratamientos?: ( ` | Define la propiedad opcional ` listarTratamientos ` mediante ` ( `. |
| 69 | ` loteId: number ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 70 | ` ) => Promise<TratamientoV2[]>; ` | Completa la declaración o expresión en ` Props ` con el fragmento indicado. |
| 72 | ` registrarTratamiento?: ( ` | Define la propiedad opcional ` registrarTratamiento ` mediante ` ( `. |
| 73 | ` datos: NuevoTratamientoV2 ` | Especifica el valor o tipo de ` datos ` mediante ` NuevoTratamientoV2 `. |
| 74 | ` ) => Promise<void>; ` | Completa la declaración o expresión en ` Props ` con el fragmento indicado. |
| 75 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` const diasSemana = [ ` | Declara ` diasSemana ` y le asigna ` [ `. |
| 78 | ` "dom", ` | Incluye ` "dom" ` en la lista de elementos, argumentos o campos actual. |
| 79 | ` "lun", ` | Incluye ` "lun" ` en la lista de elementos, argumentos o campos actual. |
| 80 | ` "mar", ` | Incluye ` "mar" ` en la lista de elementos, argumentos o campos actual. |
| 81 | ` "mié", ` | Incluye ` "mié" ` en la lista de elementos, argumentos o campos actual. |
| 82 | ` "jue", ` | Incluye ` "jue" ` en la lista de elementos, argumentos o campos actual. |
| 83 | ` "vie", ` | Incluye ` "vie" ` en la lista de elementos, argumentos o campos actual. |
| 84 | ` "sáb", ` | Incluye ` "sáb" ` en la lista de elementos, argumentos o campos actual. |
| 85 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 87 | ` const campo = ` | Declara ` campo ` con el tipo o valor que sigue. |
| 88 | ` "w-full rounded-2xl border border-slate-200 " + ` | Completa la declaración o expresión en ` Props ` con el fragmento indicado. |
| 89 | ` "bg-[#f5f6f8] px-4 py-3.5 text-slate-900 " + ` | Completa la declaración o expresión en ` Props ` con el fragmento indicado. |
| 90 | ` "outline-none focus:border-[#1c2c50]"; ` | Completa la declaración o expresión en ` Props ` con el fragmento indicado. |
| 92 | ` // ========================================== ` | Comentario o separador visual del código. |
| 93 | ` // FECHA Y HORA DE BOLIVIA ` | Comentario que describe ` FECHA Y HORA DE BOLIVIA `. |
| 94 | ` // ========================================== ` | Comentario o separador visual del código. |
| 96 | ` function fechaBolivia(): string { ` | Declara una función con el nombre ` fechaBolivia `. |
| 97 | ` const partes = new Intl.DateTimeFormat( ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 98 | ` "en-US", ` | Incluye ` "en-US" ` en la lista de elementos, argumentos o campos actual. |
| 99 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 101 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 102 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 103 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 104 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` ).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 107 | ` const valor = (clave: string) => ` | Declara ` valor ` y le asigna ` (clave: string) => `. |
| 108 | ` partes.find( ` | Invoca ` partes.find ` con los argumentos indicados. |
| 109 | ` (parte) => parte.type === clave ` | Completa la declaración o expresión en ` fechaBolivia ` con el fragmento indicado. |
| 110 | ` )?.value ?? ""; ` | Completa la declaración o expresión en ` fechaBolivia ` con el fragmento indicado. |
| 112 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 113 | ` valor("year"), ` | Invoca ` valor ` con los argumentos indicados. |
| 114 | ` valor("month"), ` | Invoca ` valor ` con los argumentos indicados. |
| 115 | ` valor("day"), ` | Invoca ` valor ` con los argumentos indicados. |
| 116 | ` ].join("-"); ` | Invoca ` .join ` con los argumentos indicados. |
| 117 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 119 | ` function horaBolivia(): string { ` | Declara una función con el nombre ` horaBolivia `. |
| 120 | ` return new Intl.DateTimeFormat( ` | Devuelve ` new Intl.DateTimeFormat( ` al llamador. |
| 121 | ` "en-GB", ` | Incluye ` "en-GB" ` en la lista de elementos, argumentos o campos actual. |
| 122 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 123 | ` hour: "2-digit", ` | Especifica el valor o tipo de ` hour ` mediante ` "2-digit" `. |
| 124 | ` minute: "2-digit", ` | Especifica el valor o tipo de ` minute ` mediante ` "2-digit" `. |
| 125 | ` hourCycle: "h23", ` | Especifica el valor o tipo de ` hourCycle ` mediante ` "h23" `. |
| 126 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 127 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 128 | ` ).format(new Date()); ` | Invoca ` .format ` con los argumentos indicados. |
| 129 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` // ========================================== ` | Comentario o separador visual del código. |
| 132 | ` // FUNCIONES DEL CALENDARIO ` | Comentario que describe ` FUNCIONES DEL CALENDARIO `. |
| 133 | ` // ========================================== ` | Comentario o separador visual del código. |
| 135 | ` function fechaUTC(fecha: string): Date { ` | Declara una función con el nombre ` fechaUTC `. |
| 136 | ` const [anio, mes, dia] = fecha ` | Declara ` [anio, mes, dia] ` y le asigna ` fecha `. |
| 137 | ` .split("-") ` | Divide el texto según el separador indicado. |
| 138 | ` .map(Number); ` | Transforma cada elemento mediante la función indicada. |
| 140 | ` return new Date( ` | Devuelve ` new Date( ` al llamador. |
| 141 | ` Date.UTC(anio, mes - 1, dia) ` | Invoca ` Date.UTC ` con los argumentos indicados. |
| 142 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 143 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 145 | ` function claveFecha(fecha: Date): string { ` | Declara una función con el nombre ` claveFecha `. |
| 146 | ` return fecha.toISOString().slice(0, 10); ` | Devuelve ` fecha.toISOString().slice(0, 10) ` al llamador. |
| 147 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 149 | ` function moverDias( ` | Declara una función con el nombre ` moverDias `. |
| 150 | ` fecha: string, ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 151 | ` dias: number ` | Especifica el valor o tipo de ` dias ` mediante ` number `. |
| 152 | ` ): string { ` | Completa la declaración o expresión en ` moverDias ` con el fragmento indicado. |
| 153 | ` const nueva = fechaUTC(fecha); ` | Invoca ` fechaUTC ` con los argumentos indicados y guarda el resultado en ` nueva `. |
| 155 | ` nueva.setUTCDate( ` | Invoca ` nueva.setUTCDate ` con los argumentos indicados. |
| 156 | ` nueva.getUTCDate() + dias ` | Invoca ` nueva.getUTCDate ` con los argumentos indicados. |
| 157 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 159 | ` return claveFecha(nueva); ` | Devuelve ` claveFecha(nueva) ` al llamador. |
| 160 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 162 | ` function moverMes( ` | Declara una función con el nombre ` moverMes `. |
| 163 | ` fecha: string, ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 164 | ` cantidad: number ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 165 | ` ): string { ` | Completa la declaración o expresión en ` moverMes ` con el fragmento indicado. |
| 166 | ` const original = fechaUTC(fecha); ` | Invoca ` fechaUTC ` con los argumentos indicados y guarda el resultado en ` original `. |
| 168 | ` const dia = original.getUTCDate(); ` | Invoca ` original.getUTCDate ` con los argumentos indicados y guarda el resultado en ` dia `. |
| 170 | ` const nuevoMes = new Date( ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` nuevoMes `. |
| 171 | ` Date.UTC( ` | Invoca ` Date.UTC ` con los argumentos indicados. |
| 172 | ` original.getUTCFullYear(), ` | Invoca ` original.getUTCFullYear ` con los argumentos indicados. |
| 173 | ` original.getUTCMonth() + cantidad, ` | Invoca ` original.getUTCMonth ` con los argumentos indicados. |
| 174 | ` 1 ` | Completa la declaración o expresión en ` moverMes ` con el fragmento indicado. |
| 175 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 176 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` const ultimoDia = new Date( ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` ultimoDia `. |
| 179 | ` Date.UTC( ` | Invoca ` Date.UTC ` con los argumentos indicados. |
| 180 | ` nuevoMes.getUTCFullYear(), ` | Invoca ` nuevoMes.getUTCFullYear ` con los argumentos indicados. |
| 181 | ` nuevoMes.getUTCMonth() + 1, ` | Invoca ` nuevoMes.getUTCMonth ` con los argumentos indicados. |
| 182 | ` 0 ` | Completa la declaración o expresión en ` moverMes ` con el fragmento indicado. |
| 183 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 184 | ` ).getUTCDate(); ` | Invoca ` .getUTCDate ` con los argumentos indicados. |
| 186 | ` nuevoMes.setUTCDate( ` | Invoca ` nuevoMes.setUTCDate ` con los argumentos indicados. |
| 187 | ` Math.min(dia, ultimoDia) ` | Invoca ` Math.min ` con los argumentos indicados. |
| 188 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 190 | ` return claveFecha(nuevoMes); ` | Devuelve ` claveFecha(nuevoMes) ` al llamador. |
| 191 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 193 | ` function formatoMes(fecha: string): string { ` | Declara una función con el nombre ` formatoMes `. |
| 194 | ` return new Intl.DateTimeFormat( ` | Devuelve ` new Intl.DateTimeFormat( ` al llamador. |
| 195 | ` "es-BO", ` | Incluye ` "es-BO" ` en la lista de elementos, argumentos o campos actual. |
| 196 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 197 | ` month: "long", ` | Especifica el valor o tipo de ` month ` mediante ` "long" `. |
| 198 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 199 | ` timeZone: "UTC", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "UTC" `. |
| 200 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 201 | ` ).format(fechaUTC(fecha)); ` | Invoca ` .format ` con los argumentos indicados. |
| 202 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 204 | ` function formatoDia(fecha: string): string { ` | Declara una función con el nombre ` formatoDia `. |
| 205 | ` return new Intl.DateTimeFormat( ` | Devuelve ` new Intl.DateTimeFormat( ` al llamador. |
| 206 | ` "es-BO", ` | Incluye ` "es-BO" ` en la lista de elementos, argumentos o campos actual. |
| 207 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 208 | ` weekday: "long", ` | Especifica el valor o tipo de ` weekday ` mediante ` "long" `. |
| 209 | ` day: "numeric", ` | Especifica el valor o tipo de ` day ` mediante ` "numeric" `. |
| 210 | ` month: "long", ` | Especifica el valor o tipo de ` month ` mediante ` "long" `. |
| 211 | ` timeZone: "UTC", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "UTC" `. |
| 212 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 213 | ` ).format(fechaUTC(fecha)); ` | Invoca ` .format ` con los argumentos indicados. |
| 214 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 216 | ` function generarCalendario( ` | Declara una función con el nombre ` generarCalendario `. |
| 217 | ` fecha: string, ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 218 | ` semanal: boolean ` | Especifica el valor o tipo de ` semanal ` mediante ` boolean `. |
| 219 | ` ): string[] { ` | Completa la declaración o expresión en ` generarCalendario ` con el fragmento indicado. |
| 220 | ` const seleccionada = fechaUTC(fecha); ` | Invoca ` fechaUTC ` con los argumentos indicados y guarda el resultado en ` seleccionada `. |
| 222 | ` const inicio = new Date( ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` inicio `. |
| 223 | ` Date.UTC( ` | Invoca ` Date.UTC ` con los argumentos indicados. |
| 224 | ` seleccionada.getUTCFullYear(), ` | Invoca ` seleccionada.getUTCFullYear ` con los argumentos indicados. |
| 225 | ` seleccionada.getUTCMonth(), ` | Invoca ` seleccionada.getUTCMonth ` con los argumentos indicados. |
| 226 | ` semanal ` | Completa la declaración o expresión en ` generarCalendario ` con el fragmento indicado. |
| 227 | ` ? seleccionada.getUTCDate() ` | Invoca ` seleccionada.getUTCDate ` con los argumentos indicados. |
| 228 | ` : 1 ` | Continúa la expresión con ` : 1 `. |
| 229 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 230 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 232 | ` inicio.setUTCDate( ` | Invoca ` inicio.setUTCDate ` con los argumentos indicados. |
| 233 | ` inicio.getUTCDate() - ` | Invoca ` inicio.getUTCDate ` con los argumentos indicados. |
| 234 | ` inicio.getUTCDay() ` | Invoca ` inicio.getUTCDay ` con los argumentos indicados. |
| 235 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 237 | ` const cantidad = semanal ? 7 : 42; ` | Declara ` cantidad ` y le asigna ` semanal ? 7 : 42 `. |
| 239 | ` return Array.from( ` | Devuelve ` Array.from( ` al llamador. |
| 240 | ` { length: cantidad }, ` | Incluye ` { length: cantidad } ` en la lista de elementos, argumentos o campos actual. |
| 241 | ` (_, indice) => { ` | Completa la declaración o expresión en ` generarCalendario ` con el fragmento indicado. |
| 242 | ` const dia = new Date(inicio); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` dia `. |
| 244 | ` dia.setUTCDate( ` | Invoca ` dia.setUTCDate ` con los argumentos indicados. |
| 245 | ` dia.getUTCDate() + indice ` | Invoca ` dia.getUTCDate ` con los argumentos indicados. |
| 246 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 248 | ` return claveFecha(dia); ` | Devuelve ` claveFecha(dia) ` al llamador. |
| 249 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 250 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 251 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 253 | ` // ========================================== ` | Comentario o separador visual del código. |
| 254 | ` // FORMULARIO INICIAL ` | Comentario que describe ` FORMULARIO INICIAL `. |
| 255 | ` // ========================================== ` | Comentario o separador visual del código. |
| 257 | ` function formularioInicial( ` | Declara una función con el nombre ` formularioInicial `. |
| 258 | ` fecha: string, ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 259 | ` loteId: number ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 260 | ` ): NuevoTratamientoV2 { ` | Completa la declaración o expresión en ` formularioInicial ` con el fragmento indicado. |
| 261 | ` return { ` | Devuelve ` { ` al llamador. |
| 262 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 263 | ` fecha, ` | Incluye ` fecha ` en la lista de elementos, argumentos o campos actual. |
| 264 | ` tipo: "VITAMINA", ` | Especifica el valor o tipo de ` tipo ` mediante ` "VITAMINA" `. |
| 265 | ` medicamento: "", ` | Especifica el valor o tipo de ` medicamento ` mediante ` "" `. |
| 266 | ` dosis: "", ` | Especifica el valor o tipo de ` dosis ` mediante ` "" `. |
| 267 | ` unidad: "mL", ` | Especifica el valor o tipo de ` unidad ` mediante ` "mL" `. |
| 268 | ` via: "Oral", ` | Especifica el valor o tipo de ` via ` mediante ` "Oral" `. |
| 269 | ` duracionDias: 1, ` | Especifica el valor o tipo de ` duracionDias ` mediante ` 1 `. |
| 270 | ` hora: horaBolivia(), ` | Especifica el valor o tipo de ` hora ` mediante ` horaBolivia() `. |
| 271 | ` observacion: "", ` | Especifica el valor o tipo de ` observacion ` mediante ` "" `. |
| 272 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 273 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 275 | ` // ============================================= ` | Comentario o separador visual del código. |
| 276 | ` // BOVIMEC-V2 ` | Comentario que describe ` BOVIMEC-V2 `. |
| 277 | ` // CONEXIÓN REAL DE TRATAMIENTOS CON GRAPHQL ` | Comentario que describe ` CONEXIÓN REAL DE TRATAMIENTOS CON GRAPHQL `. |
| 278 | ` // ============================================= ` | Comentario o separador visual del código. |
| 280 | ` const API_TRATAMIENTOS = ""; ` | Declara ` API_TRATAMIENTOS ` y le asigna ` "" `. |
| 282 | `` const CONSULTAR_TRATAMIENTOS = ` `` | Declara ` CONSULTAR_TRATAMIENTOS ` y le asigna `` ` ``. |
| 283 | ` query TratamientosLoteV2($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` TratamientosLoteV2 `. |
| 284 | ` tratamientosLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` tratamientosLoteV2 ` y abre su selección de campos internos. |
| 285 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 286 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 287 | ` tipo ` | Solicita los campos GraphQL ` tipo ` para esta respuesta. |
| 288 | ` medicamento ` | Solicita los campos GraphQL ` medicamento ` para esta respuesta. |
| 289 | ` dosis ` | Solicita los campos GraphQL ` dosis ` para esta respuesta. |
| 290 | ` unidad ` | Solicita los campos GraphQL ` unidad ` para esta respuesta. |
| 291 | ` via ` | Solicita los campos GraphQL ` via ` para esta respuesta. |
| 292 | ` duracionDias ` | Solicita los campos GraphQL ` duracionDias ` para esta respuesta. |
| 293 | ` hora ` | Solicita los campos GraphQL ` hora ` para esta respuesta. |
| 294 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 295 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 296 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 297 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 299 | `` const GUARDAR_TRATAMIENTO = ` `` | Declara ` GUARDAR_TRATAMIENTO ` y le asigna `` ` ``. |
| 300 | ` mutation GuardarTratamientoLoteV2( ` | Declara una operación GraphQL de tipo ` mutation ` llamada ` GuardarTratamientoLoteV2 `. |
| 301 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 302 | ` $tipo: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $tipo: String! `. |
| 303 | ` $medicamento: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $medicamento: String! `. |
| 304 | ` $dosis: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $dosis: String! `. |
| 305 | ` $unidad: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $unidad: String! `. |
| 306 | ` $via: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $via: String! `. |
| 307 | ` $duracionDias: Int! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $duracionDias: Int! `. |
| 308 | ` $fecha: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fecha: Date! `. |
| 309 | ` $hora: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $hora: String! `. |
| 310 | ` $observacion: String! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $observacion: String! `. |
| 311 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 312 | ` registrarTratamientoLoteV2( ` | Invoca ` registrarTratamientoLoteV2 ` con los argumentos indicados. |
| 313 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 314 | ` tipo: $tipo ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` tipo: $tipo `. |
| 315 | ` medicamento: $medicamento ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` medicamento: $medicamento `. |
| 316 | ` dosis: $dosis ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` dosis: $dosis `. |
| 317 | ` unidad: $unidad ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` unidad: $unidad `. |
| 318 | ` via: $via ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` via: $via `. |
| 319 | ` duracionDias: $duracionDias ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` duracionDias: $duracionDias `. |
| 320 | ` fecha: $fecha ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fecha: $fecha `. |
| 321 | ` hora: $hora ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` hora: $hora `. |
| 322 | ` observacion: $observacion ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` observacion: $observacion `. |
| 323 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` exito ` | Solicita los campos GraphQL ` exito ` para esta respuesta. |
| 325 | ` mensaje ` | Solicita los campos GraphQL ` mensaje ` para esta respuesta. |
| 326 | ` tratamientoId ` | Solicita los campos GraphQL ` tratamientoId ` para esta respuesta. |
| 327 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 328 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 329 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 331 | ` function csrfCookieTratamiento(): string { ` | Declara una función con el nombre ` csrfCookieTratamiento `. |
| 332 | ` const parte = document.cookie ` | Declara ` parte ` y le asigna ` document.cookie `. |
| 333 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 334 | ` .map((item) => item.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 335 | ` .find((item) => ` | Invoca ` .find ` con los argumentos indicados. |
| 336 | ` item.startsWith("csrftoken=") ` | Invoca ` item.startsWith ` con los argumentos indicados. |
| 337 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 339 | ` return parte ` | Devuelve ` parte ` al llamador. |
| 340 | ` ? decodeURIComponent(parte.slice(10)) ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 341 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 342 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` async function graphqlTratamiento<T>( ` | Declara una función con el nombre ` graphqlTratamiento `. |
| 345 | ` query: string, ` | Especifica el valor o tipo de ` query ` mediante ` string `. |
| 346 | ` variables: Record<string, unknown> ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, unknown> `. |
| 347 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` graphqlTratamiento ` con el fragmento indicado. |
| 348 | ` const csrfRespuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrfRespuesta `. |
| 349 | `` `${API_TRATAMIENTOS}/api/auth/csrf/`, `` | Incluye `` `${API_TRATAMIENTOS}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 350 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 351 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 352 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 353 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 355 | ` if (!csrfRespuesta.ok) { ` | Decide si ejecuta la rama según ` (!csrfRespuesta.ok) `. |
| 356 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 357 | ` "No se pudo preparar la sesión." ` | Completa la declaración o expresión en ` graphqlTratamiento ` con el fragmento indicado. |
| 358 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 359 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 361 | ` const csrfDatos = ` | Declara ` csrfDatos ` con el tipo o valor que sigue. |
| 362 | ` (await csrfRespuesta.json()) as { ` | Invoca ` csrfRespuesta.json ` con los argumentos indicados. |
| 363 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 364 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 365 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 367 | ` const csrf = ` | Declara ` csrf ` con el tipo o valor que sigue. |
| 368 | ` csrfCookieTratamiento() \|\| ` | Invoca ` csrfCookieTratamiento ` con los argumentos indicados. |
| 369 | ` csrfDatos.csrfToken \|\| ` | Completa la declaración o expresión en ` graphqlTratamiento ` con el fragmento indicado. |
| 370 | ` csrfDatos.csrf_token; ` | Completa la declaración o expresión en ` graphqlTratamiento ` con el fragmento indicado. |
| 372 | ` if (!csrf) { ` | Decide si ejecuta la rama según ` (!csrf) `. |
| 373 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 374 | ` "No se obtuvo el token CSRF." ` | Completa la declaración o expresión en ` graphqlTratamiento ` con el fragmento indicado. |
| 375 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 376 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 378 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 379 | `` `${API_TRATAMIENTOS}/graphql/`, `` | Incluye `` `${API_TRATAMIENTOS}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 380 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 381 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 382 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 383 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 384 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 385 | ` "X-CSRFToken": csrf, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` csrf `. |
| 386 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 387 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 388 | ` query, ` | Incluye ` query ` en la lista de elementos, argumentos o campos actual. |
| 389 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 390 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 391 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 392 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 394 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 395 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 396 | `` `Error HTTP ${respuesta.status}` `` | Completa la declaración o expresión en ` graphqlTratamiento ` con el fragmento indicado. |
| 397 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 398 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 400 | ` const contenido = await respuesta.text(); ` | Invoca ` respuesta.text ` con los argumentos indicados y guarda el resultado en ` contenido `. |
| 402 | ` let resultado: { ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 403 | ` data?: T; ` | Define la propiedad opcional ` data ` mediante ` T `. |
| 404 | ` errors?: Array<{ ` | Define la propiedad opcional ` errors ` mediante ` Array<{ `. |
| 405 | ` message: string; ` | Especifica el valor o tipo de ` message ` mediante ` string `. |
| 406 | ` }>; ` | Abre o cierra los delimitadores de la estructura. |
| 407 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 409 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 410 | ` resultado = JSON.parse( ` | Asigna o pasa ` JSON.parse( ` al nombre ` resultado `. |
| 411 | ` contenido ` | Completa la declaración o expresión en ` graphqlTratamiento ` con el fragmento indicado. |
| 412 | ` ) as typeof resultado; ` | Completa la declaración o expresión en ` graphqlTratamiento ` con el fragmento indicado. |
| 413 | ` } catch { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 414 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 415 | ` "Django devolvió HTML, no JSON." ` | Completa la declaración o expresión en ` graphqlTratamiento ` con el fragmento indicado. |
| 416 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 417 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 419 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 420 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 421 | ` resultado.errors ` | Completa la declaración o expresión en ` graphqlTratamiento ` con el fragmento indicado. |
| 422 | ` .map((error) => error.message) ` | Transforma cada elemento mediante la función indicada. |
| 423 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 424 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 425 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 427 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 428 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 429 | ` "GraphQL no devolvió datos." ` | Completa la declaración o expresión en ` graphqlTratamiento ` con el fragmento indicado. |
| 430 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 431 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 433 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 434 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 436 | ` // ============================================= ` | Comentario o separador visual del código. |
| 437 | ` // LISTAR TRATAMIENTOS REALES DEL LOTE ` | Comentario que describe ` LISTAR TRATAMIENTOS REALES DEL LOTE `. |
| 438 | ` // ============================================= ` | Comentario o separador visual del código. |
| 440 | ` async function listarTratamientosGraphQL( ` | Declara una función con el nombre ` listarTratamientosGraphQL `. |
| 441 | ` loteId: number ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 442 | ` ): Promise<TratamientoV2[]> { ` | Completa la declaración o expresión en ` listarTratamientosGraphQL ` con el fragmento indicado. |
| 443 | ` const data = await graphqlTratamiento<{ ` | Declara ` data ` y le asigna ` await graphqlTratamiento<{ `. |
| 444 | ` tratamientosLoteV2: TratamientoV2[]; ` | Especifica el valor o tipo de ` tratamientosLoteV2 ` mediante ` TratamientoV2[] `. |
| 445 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 446 | ` CONSULTAR_TRATAMIENTOS, ` | Incluye ` CONSULTAR_TRATAMIENTOS ` en la lista de elementos, argumentos o campos actual. |
| 447 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 448 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 449 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 450 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 452 | ` if (!Array.isArray( ` | Decide si ejecuta la rama según ` (!Array.isArray( `. |
| 453 | ` data.tratamientosLoteV2 ` | Completa la declaración o expresión en ` listarTratamientosGraphQL ` con el fragmento indicado. |
| 454 | ` )) { ` | Abre o cierra los delimitadores de la estructura. |
| 455 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 456 | ` "El servidor no devolvió tratamientos válidos." ` | Completa la declaración o expresión en ` listarTratamientosGraphQL ` con el fragmento indicado. |
| 457 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 458 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 460 | ` return data.tratamientosLoteV2; ` | Devuelve ` data.tratamientosLoteV2 ` al llamador. |
| 461 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 463 | ` // ============================================= ` | Comentario o separador visual del código. |
| 464 | ` // GUARDAR TRATAMIENTO REAL ` | Comentario que describe ` GUARDAR TRATAMIENTO REAL `. |
| 465 | ` // ============================================= ` | Comentario o separador visual del código. |
| 467 | ` async function registrarTratamientoGraphQL( ` | Declara una función con el nombre ` registrarTratamientoGraphQL `. |
| 468 | ` datos: NuevoTratamientoV2 ` | Especifica el valor o tipo de ` datos ` mediante ` NuevoTratamientoV2 `. |
| 469 | ` ): Promise<void> { ` | Completa la declaración o expresión en ` registrarTratamientoGraphQL ` con el fragmento indicado. |
| 470 | ` const respuesta = await graphqlTratamiento<{ ` | Declara ` respuesta ` y le asigna ` await graphqlTratamiento<{ `. |
| 471 | ` registrarTratamientoLoteV2: { ` | Especifica el valor o tipo de ` registrarTratamientoLoteV2 ` mediante ` { `. |
| 472 | ` exito: boolean; ` | Especifica el valor o tipo de ` exito ` mediante ` boolean `. |
| 473 | ` mensaje: string; ` | Especifica el valor o tipo de ` mensaje ` mediante ` string `. |
| 474 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 475 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 476 | ` GUARDAR_TRATAMIENTO, ` | Incluye ` GUARDAR_TRATAMIENTO ` en la lista de elementos, argumentos o campos actual. |
| 477 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 478 | ` ...datos, ` | Continúa la expresión con ` ...datos, `. |
| 479 | ` loteId: String(datos.loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(datos.loteId) `. |
| 480 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 481 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 483 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 484 | ` respuesta.registrarTratamientoLoteV2; ` | Completa la declaración o expresión en ` registrarTratamientoGraphQL ` con el fragmento indicado. |
| 486 | ` if (!resultado?.exito) { ` | Decide si ejecuta la rama según ` (!resultado?.exito) `. |
| 487 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 488 | ` resultado?.mensaje \|\| ` | Completa la declaración o expresión en ` registrarTratamientoGraphQL ` con el fragmento indicado. |
| 489 | ` "No se pudo guardar el tratamiento." ` | Completa la declaración o expresión en ` registrarTratamientoGraphQL ` con el fragmento indicado. |
| 490 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 491 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 492 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 494 | ` // ========================================== ` | Comentario o separador visual del código. |
| 495 | ` // COMPONENTE PRINCIPAL ` | Comentario que describe ` COMPONENTE PRINCIPAL `. |
| 496 | ` // ========================================== ` | Comentario o separador visual del código. |
| 501 | ` export default function ControlTratamientosV2({ ` | Declara una función con el nombre ` ControlTratamientosV2 `. |
| 502 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 503 | ` listarTratamientos = listarTratamientosGraphQL, ` | Asigna o pasa ` listarTratamientosGraphQL ` al nombre ` listarTratamientos `. |
| 504 | ` registrarTratamiento = registrarTratamientoGraphQL, ` | Asigna o pasa ` registrarTratamientoGraphQL ` al nombre ` registrarTratamiento `. |
| 505 | ` }: Props) { ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 508 | ` // ESTADOS DEL CALENDARIO ` | Comentario que describe ` ESTADOS DEL CALENDARIO `. |
| 510 | ` const [fechaSeleccionada, setFechaSeleccionada] = ` | Declara ` [fechaSeleccionada, setFechaSeleccionada] ` con el tipo o valor que sigue. |
| 511 | ` useState(fechaBolivia); ` | Declara un estado de React y la función para actualizarlo. |
| 513 | ` const [vistaSemanal, setVistaSemanal] = ` | Declara ` [vistaSemanal, setVistaSemanal] ` con el tipo o valor que sigue. |
| 514 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 516 | ` const [modalAbierto, setModalAbierto] = ` | Declara ` [modalAbierto, setModalAbierto] ` con el tipo o valor que sigue. |
| 517 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 519 | ` // DATOS ` | Comentario que describe ` DATOS `. |
| 521 | ` const [tratamientos, setTratamientos] = ` | Declara ` [tratamientos, setTratamientos] ` con el tipo o valor que sigue. |
| 522 | ` useState<TratamientoV2[]>([]); ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 524 | ` const [formulario, setFormulario] = ` | Declara ` [formulario, setFormulario] ` con el tipo o valor que sigue. |
| 525 | ` useState<NuevoTratamientoV2>(() => ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 526 | ` formularioInicial( ` | Invoca ` formularioInicial ` con los argumentos indicados. |
| 527 | ` fechaBolivia(), ` | Invoca ` fechaBolivia ` con los argumentos indicados. |
| 528 | ` loteId ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 529 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 530 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 532 | ` // ESTADOS DE CARGA ` | Comentario que describe ` ESTADOS DE CARGA `. |
| 534 | ` const [cargando, setCargando] = ` | Declara ` [cargando, setCargando] ` con el tipo o valor que sigue. |
| 535 | ` useState(true); ` | Declara un estado de React y la función para actualizarlo. |
| 537 | ` const [guardando, setGuardando] = ` | Declara ` [guardando, setGuardando] ` con el tipo o valor que sigue. |
| 538 | ` useState(false); ` | Declara un estado de React y la función para actualizarlo. |
| 540 | ` const [error, setError] = ` | Declara ` [error, setError] ` con el tipo o valor que sigue. |
| 541 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 543 | ` const [errorFormulario, setErrorFormulario] = ` | Declara ` [errorFormulario, setErrorFormulario] ` con el tipo o valor que sigue. |
| 544 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 546 | ` const [mensaje, setMensaje] = ` | Declara ` [mensaje, setMensaje] ` con el tipo o valor que sigue. |
| 547 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 549 | ` const [recarga, setRecarga] = ` | Declara ` [recarga, setRecarga] ` con el tipo o valor que sigue. |
| 550 | ` useState(0); ` | Declara un estado de React y la función para actualizarlo. |
| 552 | ` // ======================================== ` | Comentario o separador visual del código. |
| 553 | ` // CONSULTAR TRATAMIENTOS ` | Comentario que describe ` CONSULTAR TRATAMIENTOS `. |
| 554 | ` // ======================================== ` | Comentario o separador visual del código. |
| 556 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 557 | ` if (!listarTratamientos) { ` | Decide si ejecuta la rama según ` (!listarTratamientos) `. |
| 558 | ` setTratamientos([]); ` | Invoca ` setTratamientos ` con los argumentos indicados. |
| 559 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 560 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 562 | ` let activo = true; ` | Declara ` activo ` y le asigna ` true `. |
| 564 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 565 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 567 | ` listarTratamientos(loteId) ` | Invoca ` listarTratamientos ` con los argumentos indicados. |
| 568 | ` .then((registros) => { ` | Invoca ` .then ` con los argumentos indicados. |
| 569 | ` if (!activo) return; ` | Decide si ejecuta la rama según ` (!activo) return; `. |
| 571 | ` if (!Array.isArray(registros)) { ` | Decide si ejecuta la rama según ` (!Array.isArray(registros)) `. |
| 572 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 573 | ` "El servidor no devolvió una lista válida." ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 574 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 575 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 577 | ` setTratamientos(registros); ` | Invoca ` setTratamientos ` con los argumentos indicados. |
| 578 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 579 | ` .catch((fallo: unknown) => { ` | Invoca ` .catch ` con los argumentos indicados. |
| 580 | ` if (!activo) return; ` | Decide si ejecuta la rama según ` (!activo) return; `. |
| 582 | ` setTratamientos([]); ` | Invoca ` setTratamientos ` con los argumentos indicados. |
| 583 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 584 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 585 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 586 | ` : "No se pudieron consultar los tratamientos." ` | Continúa la expresión con ` : "No se pudieron consultar los tratamientos." `. |
| 587 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 588 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 589 | ` .finally(() => { ` | Invoca ` .finally ` con los argumentos indicados. |
| 590 | ` if (activo) { ` | Decide si ejecuta la rama según ` (activo) `. |
| 591 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 592 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 593 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 595 | ` return () => { ` | Devuelve ` () => { ` al llamador. |
| 596 | ` activo = false; ` | Asigna o pasa ` false; ` al nombre ` activo `. |
| 597 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 598 | ` }, [ ` | Abre o cierra los delimitadores de la estructura. |
| 599 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 600 | ` listarTratamientos, ` | Incluye ` listarTratamientos ` en la lista de elementos, argumentos o campos actual. |
| 601 | ` recarga, ` | Incluye ` recarga ` en la lista de elementos, argumentos o campos actual. |
| 602 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 604 | ` // ======================================== ` | Comentario o separador visual del código. |
| 605 | ` // DÍAS DEL CALENDARIO ` | Comentario que describe ` DÍAS DEL CALENDARIO `. |
| 606 | ` // ======================================== ` | Comentario o separador visual del código. |
| 608 | ` const diasCalendario = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` diasCalendario `. |
| 609 | ` () => ` | Abre o cierra los delimitadores de la estructura. |
| 610 | ` generarCalendario( ` | Invoca ` generarCalendario ` con los argumentos indicados. |
| 611 | ` fechaSeleccionada, ` | Incluye ` fechaSeleccionada ` en la lista de elementos, argumentos o campos actual. |
| 612 | ` vistaSemanal ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 613 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 614 | ` [fechaSeleccionada, vistaSemanal] ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 615 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 617 | ` const tratamientosDelDia = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` tratamientosDelDia `. |
| 618 | ` () => ` | Abre o cierra los delimitadores de la estructura. |
| 619 | ` tratamientos ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 620 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 621 | ` (tratamiento) => ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 622 | ` tratamiento.fecha === fechaSeleccionada ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 623 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 624 | ` .sort((a, b) => ` | Ordena la colección de acuerdo con el criterio indicado. |
| 625 | ` a.hora.localeCompare(b.hora) ` | Invoca ` a.hora.localeCompare ` con los argumentos indicados. |
| 626 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 627 | ` [tratamientos, fechaSeleccionada] ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 628 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 630 | ` const diasConTratamientos = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` diasConTratamientos `. |
| 631 | ` () => ` | Abre o cierra los delimitadores de la estructura. |
| 632 | ` new Set( ` | Invoca ` Set ` con los argumentos indicados. |
| 633 | ` tratamientos.map( ` | Transforma cada elemento mediante la función indicada. |
| 634 | ` (tratamiento) => tratamiento.fecha ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 635 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 636 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 637 | ` [tratamientos] ` | Completa la declaración o expresión en ` ControlTratamientosV2 ` con el fragmento indicado. |
| 638 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 640 | ` // ======================================== ` | Comentario o separador visual del código. |
| 641 | ` // ABRIR FORMULARIO ` | Comentario que describe ` ABRIR FORMULARIO `. |
| 642 | ` // ======================================== ` | Comentario o separador visual del código. |
| 644 | ` function abrirFormulario() { ` | Declara una función con el nombre ` abrirFormulario `. |
| 645 | ` setFormulario( ` | Invoca ` setFormulario ` con los argumentos indicados. |
| 646 | ` formularioInicial( ` | Invoca ` formularioInicial ` con los argumentos indicados. |
| 647 | ` fechaSeleccionada, ` | Incluye ` fechaSeleccionada ` en la lista de elementos, argumentos o campos actual. |
| 648 | ` loteId ` | Completa la declaración o expresión en ` abrirFormulario ` con el fragmento indicado. |
| 649 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 650 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 652 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 653 | ` setModalAbierto(true); ` | Invoca ` setModalAbierto ` con los argumentos indicados. |
| 654 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 656 | ` // ======================================== ` | Comentario o separador visual del código. |
| 657 | ` // ACTUALIZAR CAMPOS ` | Comentario que describe ` ACTUALIZAR CAMPOS `. |
| 658 | ` // ======================================== ` | Comentario o separador visual del código. |
| 660 | ` function cambiarFormulario( ` | Declara una función con el nombre ` cambiarFormulario `. |
| 661 | ` cambios: Partial<NuevoTratamientoV2> ` | Especifica el valor o tipo de ` cambios ` mediante ` Partial<NuevoTratamientoV2> `. |
| 662 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 663 | ` setFormulario( ` | Invoca ` setFormulario ` con los argumentos indicados. |
| 664 | ` (anterior) => ({ ` | Completa la declaración o expresión en ` cambiarFormulario ` con el fragmento indicado. |
| 665 | ` ...anterior, ` | Continúa la expresión con ` ...anterior, `. |
| 666 | ` ...cambios, ` | Continúa la expresión con ` ...cambios, `. |
| 667 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 668 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 669 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 671 | ` // ======================================== ` | Comentario o separador visual del código. |
| 672 | ` // GUARDAR TRATAMIENTO ` | Comentario que describe ` GUARDAR TRATAMIENTO `. |
| 673 | ` // ======================================== ` | Comentario o separador visual del código. |
| 675 | ` async function guardarTratamiento( ` | Declara una función con el nombre ` guardarTratamiento `. |
| 676 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 677 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 678 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 680 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 682 | ` setErrorFormulario(""); ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 683 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 685 | ` if (!registrarTratamiento) { ` | Decide si ejecuta la rama según ` (!registrarTratamiento) `. |
| 686 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 687 | ` "El registro todavía no está conectado " + ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 688 | ` "a la mutación real de GraphQL." ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 689 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 690 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 691 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 693 | ` if (!formulario.medicamento.trim()) { ` | Decide si ejecuta la rama según ` (!formulario.medicamento.trim()) `. |
| 694 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 695 | ` "Introduce el nombre del medicamento." ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 696 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 697 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 698 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 700 | ` const dosisTexto = formulario.dosis ` | Declara ` dosisTexto ` y le asigna ` formulario.dosis `. |
| 701 | ` .trim() ` | Quita los espacios al inicio y al final del texto. |
| 702 | ` .replace(",", "."); ` | Invoca ` .replace ` con los argumentos indicados. |
| 704 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 705 | ` !/^\d+(?:\.\d{1,2})?$/.test( ` | Invoca ` .test ` con los argumentos indicados. |
| 706 | ` dosisTexto ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 707 | ` ) \|\| ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 708 | ` Number(dosisTexto) <= 0 ` | Invoca ` Number ` con los argumentos indicados. |
| 709 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 710 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 711 | ` "Introduce una dosis válida y positiva " + ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 712 | ` "con máximo dos decimales." ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 713 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 714 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 715 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 717 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 718 | ` !Number.isSafeInteger( ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 719 | ` formulario.duracionDias ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 720 | ` ) \|\| ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 721 | ` formulario.duracionDias < 1 \|\| ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 722 | ` formulario.duracionDias > 365 ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 723 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 724 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 725 | ` "La duración debe estar entre 1 y 365 días." ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 726 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 727 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 728 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 730 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 731 | ` !formulario.fecha \|\| ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 732 | ` !formulario.hora ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 733 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 734 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 735 | ` "Selecciona la fecha y la hora." ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 736 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 737 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 738 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 740 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 742 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 743 | ` await registrarTratamiento({ ` | Invoca ` registrarTratamiento ` con los argumentos indicados. |
| 744 | ` ...formulario, ` | Continúa la expresión con ` ...formulario, `. |
| 745 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 746 | ` medicamento: ` | Especifica el valor o tipo de ` medicamento ` con el contenido que sigue. |
| 747 | ` formulario.medicamento.trim(), ` | Quita los espacios al inicio y al final del texto. |
| 748 | ` dosis: dosisTexto, ` | Especifica el valor o tipo de ` dosis ` mediante ` dosisTexto `. |
| 749 | ` observacion: ` | Especifica el valor o tipo de ` observacion ` con el contenido que sigue. |
| 750 | ` formulario.observacion.trim(), ` | Quita los espacios al inicio y al final del texto. |
| 751 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 753 | ` setModalAbierto(false); ` | Invoca ` setModalAbierto ` con los argumentos indicados. |
| 755 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 756 | ` "Tratamiento registrado correctamente." ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 757 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 759 | ` setRecarga( ` | Invoca ` setRecarga ` con los argumentos indicados. |
| 760 | ` (anterior) => anterior + 1 ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 761 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 762 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 763 | ` setErrorFormulario( ` | Invoca ` setErrorFormulario ` con los argumentos indicados. |
| 764 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 765 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 766 | ` : "No se pudo guardar el tratamiento." ` | Continúa la expresión con ` : "No se pudo guardar el tratamiento." `. |
| 767 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 768 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 769 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 770 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 771 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 773 | ` // ======================================== ` | Comentario o separador visual del código. |
| 774 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 775 | ` // ======================================== ` | Comentario o separador visual del código. |
| 777 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 778 | ` <section className="space-y-6 bg-[#f3f4f7] px-4 py-5 pb-12"> ` | Abre el elemento ` section `. |
| 780 | ` {/* ===================================== ` | Comentario o separador visual del código. |
| 781 | ` CALENDARIO ` | Comentario que describe ` CALENDARIO `. |
| 782 | ` ===================================== */} ` | Comentario o separador visual del código. |
| 784 | ` <div className="rounded-3xl bg-white p-4 shadow-sm sm:p-6"> ` | Agrupa elementos en un contenedor. |
| 786 | ` {/* MES Y NAVEGACIÓN */} ` | Comentario que describe ` MES Y NAVEGACIÓN `. |
| 788 | ` <div className="mb-5 flex items-center justify-between gap-2"> ` | Agrupa elementos en un contenedor. |
| 790 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 791 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 792 | ` aria-label="Mes anterior" ` | Proporciona un nombre accesible mediante ` "Mes anterior" `. |
| 793 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 794 | ` setFechaSeleccionada( ` | Invoca ` setFechaSeleccionada ` con los argumentos indicados. |
| 795 | ` (actual) => ` | Aporta texto o contenido al elemento abierto. |
| 796 | ` vistaSemanal ` | Aporta texto o contenido al elemento abierto. |
| 797 | ` ? moverDias(actual, -7) ` | Invoca ` moverDias ` con los argumentos indicados. |
| 798 | ` : moverMes(actual, -1) ` | Invoca ` moverMes ` con los argumentos indicados. |
| 799 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 800 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 801 | ` className="p-2 text-violet-600" ` | Aplica clases de estilo mediante ` "p-2 text-violet-600" `. |
| 802 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 803 | ` <ChevronLeft size={25} /> ` | Renderiza el componente ` ChevronLeft `. |
| 804 | ` </button> ` | Cierra el elemento ` button `. |
| 806 | ` <h3 className="text-center text-lg font-bold capitalize text-slate-900 sm:text-xl"> ` | Abre el elemento ` h3 `. |
| 807 | ` {formatoMes(fechaSeleccionada)} ` | Invoca ` formatoMes ` con los argumentos indicados. |
| 808 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 810 | ` <button ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 811 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 812 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 813 | ` setVistaSemanal( ` | Invoca ` setVistaSemanal ` con los argumentos indicados. |
| 814 | ` (actual) => !actual ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 815 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 816 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 817 | ` className="rounded-xl bg-[#1c2c50] px-3 py-2 text-sm font-semibold text-white" ` | Aplica clases de estilo mediante ` "rounded-xl bg-[#1c2c50] px-3 py-2 text-sm font-semibold text-white" `. |
| 818 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 819 | ` {vistaSemanal ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 820 | ` ? "Mes" ` | Continúa la expresión con ` ? "Mes" `. |
| 821 | ` : "Semana"} ` | Continúa la expresión con ` : "Semana"} `. |
| 822 | ` </button> ` | Cierra el elemento ` button `. |
| 824 | ` <button ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 825 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 826 | ` aria-label="Mes siguiente" ` | Proporciona un nombre accesible mediante ` "Mes siguiente" `. |
| 827 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 828 | ` setFechaSeleccionada( ` | Invoca ` setFechaSeleccionada ` con los argumentos indicados. |
| 829 | ` (actual) => ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 830 | ` vistaSemanal ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 831 | ` ? moverDias(actual, 7) ` | Invoca ` moverDias ` con los argumentos indicados. |
| 832 | ` : moverMes(actual, 1) ` | Invoca ` moverMes ` con los argumentos indicados. |
| 833 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 834 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 835 | ` className="p-2 text-violet-600" ` | Aplica clases de estilo mediante ` "p-2 text-violet-600" `. |
| 836 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 837 | ` <ChevronRight size={25} /> ` | Renderiza el componente ` ChevronRight `. |
| 838 | ` </button> ` | Cierra el elemento ` button `. |
| 840 | ` </div> ` | Cierra el elemento ` div `. |
| 842 | ` {/* DÍAS */} ` | Comentario que describe ` DÍAS `. |
| 844 | ` <div className="grid grid-cols-7 text-center"> ` | Agrupa elementos en un contenedor. |
| 846 | ` {diasSemana.map((dia) => ( ` | Transforma cada elemento mediante la función indicada. |
| 847 | ` <span ` | Aporta texto o contenido al elemento abierto. |
| 848 | ` key={dia} ` | Identifica el elemento dentro de la lista de React mediante ` {dia} `. |
| 849 | ` className="py-3 text-sm text-slate-500" ` | Aplica clases de estilo mediante ` "py-3 text-sm text-slate-500" `. |
| 850 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 851 | ` {dia} ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 852 | ` </span> ` | Cierra el elemento ` span `. |
| 853 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 855 | ` {diasCalendario.map((fecha) => { ` | Transforma cada elemento mediante la función indicada. |
| 856 | ` const seleccionado = ` | Declara ` seleccionado ` con el tipo o valor que sigue. |
| 857 | ` fecha === fechaSeleccionada; ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 859 | ` const hoy = ` | Declara ` hoy ` con el tipo o valor que sigue. |
| 860 | ` fecha === fechaBolivia(); ` | Invoca ` fechaBolivia ` con los argumentos indicados. |
| 862 | ` const otroMes = ` | Declara ` otroMes ` con el tipo o valor que sigue. |
| 863 | ` fecha.slice(0, 7) !== ` | Invoca ` fecha.slice ` con los argumentos indicados. |
| 864 | ` fechaSeleccionada.slice(0, 7); ` | Invoca ` fechaSeleccionada.slice ` con los argumentos indicados. |
| 866 | ` const tieneTratamientos = ` | Declara ` tieneTratamientos ` con el tipo o valor que sigue. |
| 867 | ` diasConTratamientos.has(fecha); ` | Invoca ` diasConTratamientos.has ` con los argumentos indicados. |
| 869 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 870 | ` <button ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 871 | ` key={fecha} ` | Identifica el elemento dentro de la lista de React mediante ` {fecha} `. |
| 872 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 873 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 874 | ` setFechaSeleccionada(fecha) ` | Invoca ` setFechaSeleccionada ` con los argumentos indicados. |
| 875 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 876 | ` aria-label={formatoDia(fecha)} ` | Proporciona un nombre accesible mediante ` {formatoDia(fecha)} `. |
| 877 | ` aria-pressed={seleccionado} ` | Configura el atributo ` aria-pressed ` mediante ` {seleccionado} `. |
| 878 | ` className="flex min-h-14 flex-col items-center justify-center gap-0.5 py-2" ` | Aplica clases de estilo mediante ` "flex min-h-14 flex-col items-center justify-center gap-0.5 py-2" `. |
| 879 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 880 | ` <span ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 881 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 882 | ` "flex h-10 w-10 items-center justify-center rounded-full text-sm sm:text-base " + ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 883 | ` ( ` | Abre o cierra los delimitadores de la estructura. |
| 884 | ` seleccionado ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 885 | ` ? "bg-[#1c2c50] text-white" ` | Continúa la expresión con ` ? "bg-[#1c2c50] text-white" `. |
| 886 | ` : hoy ` | Continúa la expresión con ` : hoy `. |
| 887 | ` ? "bg-violet-100 text-violet-700" ` | Continúa la expresión con ` ? "bg-violet-100 text-violet-700" `. |
| 888 | ` : otroMes ` | Continúa la expresión con ` : otroMes `. |
| 889 | ` ? "text-slate-300" ` | Continúa la expresión con ` ? "text-slate-300" `. |
| 890 | ` : "text-slate-800" ` | Continúa la expresión con ` : "text-slate-800" `. |
| 891 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 892 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 893 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 894 | ` {fechaUTC( ` | Invoca ` fechaUTC ` con los argumentos indicados. |
| 895 | ` fecha ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 896 | ` ).getUTCDate()} ` | Invoca ` .getUTCDate ` con los argumentos indicados. |
| 897 | ` </span> ` | Cierra el elemento ` span `. |
| 899 | ` <span ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 900 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 901 | ` "h-1.5 w-1.5 rounded-full " + ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 902 | ` ( ` | Abre o cierra los delimitadores de la estructura. |
| 903 | ` tieneTratamientos ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 904 | ` ? "bg-violet-600" ` | Continúa la expresión con ` ? "bg-violet-600" `. |
| 905 | ` : "bg-transparent" ` | Continúa la expresión con ` : "bg-transparent" `. |
| 906 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 907 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 908 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 909 | ` </button> ` | Cierra el elemento ` button `. |
| 910 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 911 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 913 | ` </div> ` | Cierra el elemento ` div `. |
| 914 | ` </div> ` | Cierra el elemento ` div `. |
| 916 | ` {/* ===================================== ` | Comentario o separador visual del código. |
| 917 | ` HISTORIAL Y BOTÓN AGREGAR ` | Comentario que describe ` HISTORIAL Y BOTÓN AGREGAR `. |
| 918 | ` ===================================== */} ` | Comentario o separador visual del código. |
| 920 | ` <div className="flex items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 922 | ` <h3 className="text-lg font-bold capitalize text-slate-900 sm:text-xl"> ` | Abre el elemento ` h3 `. |
| 923 | ` {formatoDia(fechaSeleccionada)} ` | Invoca ` formatoDia ` con los argumentos indicados. |
| 924 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 926 | ` <button ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 927 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 928 | ` onClick={abrirFormulario} ` | Define la acción al pulsar mediante ` {abrirFormulario} `. |
| 929 | ` className="flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-bold text-slate-950" ` | Aplica clases de estilo mediante ` "flex items-center gap-2 rounded-2xl bg-[#ffff65] px-5 py-3 font-bold text-slate-950" `. |
| 930 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 931 | ` <Plus size={22} /> ` | Renderiza el componente ` Plus `. |
| 932 | ` Agregar ` | Aporta texto o contenido al elemento abierto. |
| 933 | ` </button> ` | Cierra el elemento ` button `. |
| 935 | ` </div> ` | Cierra el elemento ` div `. |
| 937 | ` {mensaje && ( ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 938 | ` <p ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 939 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 940 | ` className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" `. |
| 941 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 942 | ` {mensaje} ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 943 | ` </p> ` | Cierra el elemento ` p `. |
| 944 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 946 | ` {error && ( ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 947 | ` <p ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 948 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 949 | ` className="rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 950 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 951 | ` {error} ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 952 | ` </p> ` | Cierra el elemento ` p `. |
| 953 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 955 | ` {/* ===================================== ` | Comentario o separador visual del código. |
| 956 | ` HISTORIAL DE TRATAMIENTOS ` | Comentario que describe ` HISTORIAL DE TRATAMIENTOS `. |
| 957 | ` ===================================== */} ` | Comentario o separador visual del código. |
| 959 | ` {cargando ? ( ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 960 | ` <div className="flex items-center justify-center gap-2 py-12 text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 961 | ` <LoaderCircle ` | Aporta texto o contenido al elemento abierto. |
| 962 | ` size={20} ` | Configura el atributo ` size ` mediante ` {20} `. |
| 963 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 964 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 966 | ` Consultando tratamientos... ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 967 | ` </div> ` | Cierra el elemento ` div `. |
| 968 | ` ) : error ? null : !listarTratamientos ? ( ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 969 | ` <div className="flex min-h-44 flex-col items-center justify-center gap-3 text-center text-slate-400"> ` | Agrupa elementos en un contenedor. |
| 970 | ` <ClipboardPlus ` | Aporta texto o contenido al elemento abierto. |
| 971 | ` size={45} ` | Configura el atributo ` size ` mediante ` {45} `. |
| 972 | ` strokeWidth={1.5} ` | Configura el atributo ` strokeWidth ` mediante ` {1.5} `. |
| 973 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 975 | ` <p> ` | Añade un párrafo. |
| 976 | ` Historial pendiente de conexión con GraphQL ` | Aporta texto o contenido al elemento abierto. |
| 977 | ` </p> ` | Cierra el elemento ` p `. |
| 978 | ` </div> ` | Cierra el elemento ` div `. |
| 979 | ` ) : tratamientosDelDia.length === 0 ? ( ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 980 | ` <div className="flex min-h-44 flex-col items-center justify-center gap-3 text-center text-slate-400"> ` | Agrupa elementos en un contenedor. |
| 981 | ` <ClipboardPlus ` | Aporta texto o contenido al elemento abierto. |
| 982 | ` size={45} ` | Configura el atributo ` size ` mediante ` {45} `. |
| 983 | ` strokeWidth={1.5} ` | Configura el atributo ` strokeWidth ` mediante ` {1.5} `. |
| 984 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 986 | ` <p> ` | Añade un párrafo. |
| 987 | ` Sin tratamientos este día ` | Aporta texto o contenido al elemento abierto. |
| 988 | ` </p> ` | Cierra el elemento ` p `. |
| 989 | ` </div> ` | Cierra el elemento ` div `. |
| 990 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 991 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 993 | ` {tratamientosDelDia.map( ` | Transforma cada elemento mediante la función indicada. |
| 994 | ` (tratamiento) => ( ` | Aporta texto o contenido al elemento abierto. |
| 995 | ` <article ` | Aporta texto o contenido al elemento abierto. |
| 996 | ` key={tratamiento.id} ` | Identifica el elemento dentro de la lista de React mediante ` {tratamiento.id} `. |
| 997 | ` className="rounded-2xl bg-white p-4 shadow-sm" ` | Aplica clases de estilo mediante ` "rounded-2xl bg-white p-4 shadow-sm" `. |
| 998 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1000 | ` <div className="flex items-start justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 1002 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1003 | ` <p className="font-bold text-slate-900"> ` | Añade un párrafo. |
| 1004 | ` {tratamiento.medicamento} ` | Aporta texto o contenido al elemento abierto. |
| 1005 | ` </p> ` | Cierra el elemento ` p `. |
| 1007 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 1008 | ` {tratamiento.tipo} ` | Aporta texto o contenido al elemento abierto. |
| 1009 | ` {" · "} ` | Aporta texto o contenido al elemento abierto. |
| 1010 | ` {tratamiento.via} ` | Aporta texto o contenido al elemento abierto. |
| 1011 | ` </p> ` | Cierra el elemento ` p `. |
| 1012 | ` </div> ` | Cierra el elemento ` div `. |
| 1014 | ` <span className="text-sm font-semibold text-violet-700"> ` | Agrupa contenido dentro de una línea. |
| 1015 | ` {tratamiento.hora} ` | Aporta texto o contenido al elemento abierto. |
| 1016 | ` </span> ` | Cierra el elemento ` span `. |
| 1018 | ` </div> ` | Cierra el elemento ` div `. |
| 1020 | ` <p className="mt-2 text-sm text-slate-700"> ` | Añade un párrafo. |
| 1021 | ` Dosis: {tratamiento.dosis} ` | Especifica el valor o tipo de ` Dosis ` mediante ` {tratamiento.dosis} `. |
| 1022 | ` {" "} ` | Aporta texto o contenido al elemento abierto. |
| 1023 | ` {tratamiento.unidad} ` | Aporta texto o contenido al elemento abierto. |
| 1024 | ` {" · "} ` | Aporta texto o contenido al elemento abierto. |
| 1025 | ` Duración: {tratamiento.duracionDias} ` | Especifica el valor o tipo de ` Duración ` mediante ` {tratamiento.duracionDias} `. |
| 1026 | ` {" "} ` | Aporta texto o contenido al elemento abierto. |
| 1027 | ` día(s) ` | Invoca ` día ` con los argumentos indicados. |
| 1028 | ` </p> ` | Cierra el elemento ` p `. |
| 1030 | ` {tratamiento.observacion && ( ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1031 | ` <p className="mt-2 text-sm text-slate-500"> ` | Añade un párrafo. |
| 1032 | ` {tratamiento.observacion} ` | Aporta texto o contenido al elemento abierto. |
| 1033 | ` </p> ` | Cierra el elemento ` p `. |
| 1034 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1036 | ` </article> ` | Cierra el elemento ` article `. |
| 1037 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1038 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1040 | ` </div> ` | Cierra el elemento ` div `. |
| 1041 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1043 | ` {/* ===================================== ` | Comentario o separador visual del código. |
| 1044 | ` MODAL NUEVO TRATAMIENTO ` | Comentario que describe ` MODAL NUEVO TRATAMIENTO `. |
| 1045 | ` ===================================== */} ` | Comentario o separador visual del código. |
| 1047 | ` {modalAbierto && ( ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1048 | ` <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 sm:items-center sm:p-5"> ` | Agrupa elementos en un contenedor. |
| 1050 | ` {/* FONDO PARA CERRAR */} ` | Comentario que describe ` FONDO PARA CERRAR `. |
| 1052 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1053 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1054 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 1055 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1056 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1057 | ` setModalAbierto(false) ` | Invoca ` setModalAbierto ` con los argumentos indicados. |
| 1058 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1059 | ` className="absolute inset-0" ` | Aplica clases de estilo mediante ` "absolute inset-0" `. |
| 1060 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1062 | ` {/* VENTANA */} ` | Comentario que describe ` VENTANA `. |
| 1064 | ` <div ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1065 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 1066 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 1067 | ` aria-labelledby="titulo-tratamiento" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-tratamiento" `. |
| 1068 | ` className="relative z-10 flex max-h-[96vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[34px] bg-white sm:rounded-3xl" ` | Aplica clases de estilo mediante ` "relative z-10 flex max-h-[96vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[34px] bg-white sm:rounded-3xl" `. |
| 1069 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1071 | ` {/* CABECERA */} ` | Comentario que describe ` CABECERA `. |
| 1073 | ` <div className="border-b border-slate-100 p-5"> ` | Agrupa elementos en un contenedor. |
| 1075 | ` <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-300 sm:hidden" /> ` | Agrupa elementos en un contenedor. |
| 1077 | ` <div className="flex items-center gap-3"> ` | Agrupa elementos en un contenedor. |
| 1079 | ` <span className="rounded-xl bg-violet-50 p-3 text-violet-600"> ` | Agrupa contenido dentro de una línea. |
| 1080 | ` <ClipboardPlus size={25} /> ` | Renderiza el componente ` ClipboardPlus `. |
| 1081 | ` </span> ` | Cierra el elemento ` span `. |
| 1083 | ` <div className="flex-1"> ` | Agrupa elementos en un contenedor. |
| 1084 | ` <h2 ` | Aporta texto o contenido al elemento abierto. |
| 1085 | ` id="titulo-tratamiento" ` | Configura el atributo ` id ` mediante ` "titulo-tratamiento" `. |
| 1086 | ` className="text-xl font-extrabold sm:text-2xl" ` | Aplica clases de estilo mediante ` "text-xl font-extrabold sm:text-2xl" `. |
| 1087 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1088 | ` Nuevo Tratamiento ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1089 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1091 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 1092 | ` Registra un tratamiento para tus bovinos ` | Aporta texto o contenido al elemento abierto. |
| 1093 | ` </p> ` | Cierra el elemento ` p `. |
| 1094 | ` </div> ` | Cierra el elemento ` div `. |
| 1096 | ` <button ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1097 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1098 | ` aria-label="Cerrar" ` | Proporciona un nombre accesible mediante ` "Cerrar" `. |
| 1099 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1100 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1101 | ` setModalAbierto(false) ` | Invoca ` setModalAbierto ` con los argumentos indicados. |
| 1102 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1103 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1104 | ` <X size={24} /> ` | Renderiza el componente ` X `. |
| 1105 | ` </button> ` | Cierra el elemento ` button `. |
| 1107 | ` </div> ` | Cierra el elemento ` div `. |
| 1108 | ` </div> ` | Cierra el elemento ` div `. |
| 1110 | ` {/* FORMULARIO */} ` | Comentario que describe ` FORMULARIO `. |
| 1112 | ` <form ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1113 | ` onSubmit={(evento) => ` | Define la acción al enviar el formulario mediante ` {(evento) => `. |
| 1114 | ` void guardarTratamiento(evento) ` | Invoca ` guardarTratamiento ` con los argumentos indicados. |
| 1115 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1116 | ` className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5" ` | Aplica clases de estilo mediante ` "min-h-0 flex-1 space-y-5 overflow-y-auto p-5" `. |
| 1117 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1119 | ` {/* TIPO DE TRATAMIENTO */} ` | Comentario que describe ` TIPO DE TRATAMIENTO `. |
| 1121 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 1123 | ` <p className="text-sm font-semibold text-slate-600"> ` | Añade un párrafo. |
| 1124 | ` Tipo de tratamiento ` | Aporta texto o contenido al elemento abierto. |
| 1125 | ` </p> ` | Cierra el elemento ` p `. |
| 1127 | ` <div className="grid grid-cols-3 gap-2"> ` | Agrupa elementos en un contenedor. |
| 1129 | ` {( ` | Abre o cierra los delimitadores de la estructura. |
| 1130 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1131 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1132 | ` "VITAMINA", ` | Aporta texto o contenido al elemento abierto. |
| 1133 | ` "Vitamina", ` | Aporta texto o contenido al elemento abierto. |
| 1134 | ` ShieldPlus, ` | Aporta texto o contenido al elemento abierto. |
| 1135 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 1136 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1137 | ` "ANTIBIOTICO", ` | Aporta texto o contenido al elemento abierto. |
| 1138 | ` "Antibiótico", ` | Aporta texto o contenido al elemento abierto. |
| 1139 | ` Pill, ` | Aporta texto o contenido al elemento abierto. |
| 1140 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 1141 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1142 | ` "OTRO", ` | Aporta texto o contenido al elemento abierto. |
| 1143 | ` "Otro", ` | Aporta texto o contenido al elemento abierto. |
| 1144 | ` ClipboardPlus, ` | Aporta texto o contenido al elemento abierto. |
| 1145 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 1146 | ` ] as const ` | Aporta texto o contenido al elemento abierto. |
| 1147 | ` ).map( ` | Transforma cada elemento mediante la función indicada. |
| 1148 | ` ([ ` | Abre o cierra los delimitadores de la estructura. |
| 1149 | ` tipo, ` | Aporta texto o contenido al elemento abierto. |
| 1150 | ` etiqueta, ` | Aporta texto o contenido al elemento abierto. |
| 1151 | ` Icono, ` | Aporta texto o contenido al elemento abierto. |
| 1152 | ` ]) => ( ` | Abre o cierra los delimitadores de la estructura. |
| 1153 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1154 | ` key={tipo} ` | Identifica el elemento dentro de la lista de React mediante ` {tipo} `. |
| 1155 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1156 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1157 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1158 | ` cambiarFormulario({ ` | Invoca ` cambiarFormulario ` con los argumentos indicados. |
| 1159 | ` tipo, ` | Aporta texto o contenido al elemento abierto. |
| 1160 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1161 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1162 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 1163 | ` "flex flex-col items-center gap-2 rounded-2xl border px-2 py-4 text-sm font-semibold " + ` | Aporta texto o contenido al elemento abierto. |
| 1164 | ` ( ` | Abre o cierra los delimitadores de la estructura. |
| 1165 | ` formulario.tipo === tipo ` | Aporta texto o contenido al elemento abierto. |
| 1166 | ` ? "border-[#1c2c50] bg-[#1c2c50] text-white" ` | Continúa la expresión con ` ? "border-[#1c2c50] bg-[#1c2c50] text-white" `. |
| 1167 | ` : "border-slate-200 bg-[#f5f6f8] text-slate-600" ` | Continúa la expresión con ` : "border-slate-200 bg-[#f5f6f8] text-slate-600" `. |
| 1168 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1169 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1170 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1171 | ` <Icono size={22} /> ` | Renderiza el componente ` Icono `. |
| 1172 | ` {etiqueta} ` | Aporta texto o contenido al elemento abierto. |
| 1173 | ` </button> ` | Cierra el elemento ` button `. |
| 1174 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1175 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1177 | ` </div> ` | Cierra el elemento ` div `. |
| 1178 | ` </div> ` | Cierra el elemento ` div `. |
| 1180 | ` {/* MEDICAMENTO */} ` | Comentario que describe ` MEDICAMENTO `. |
| 1182 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1184 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1185 | ` Producto / medicamento ` | Aporta texto o contenido al elemento abierto. |
| 1186 | ` </span> ` | Cierra el elemento ` span `. |
| 1188 | ` <input ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1189 | ` type="text" ` | Asigna o pasa ` "text" ` al nombre ` type `. |
| 1190 | ` required ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1191 | ` maxLength={150} ` | Asigna o pasa ` {150} ` al nombre ` maxLength `. |
| 1192 | ` placeholder="Nombre del medicamento" ` | Asigna o pasa ` "Nombre del medicamento" ` al nombre ` placeholder `. |
| 1193 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1194 | ` value={formulario.medicamento} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.medicamento} `. |
| 1195 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1196 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1197 | ` cambiarFormulario({ ` | Invoca ` cambiarFormulario ` con los argumentos indicados. |
| 1198 | ` medicamento: ` | Especifica el valor o tipo de ` medicamento ` con el contenido que sigue. |
| 1199 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 1200 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1201 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1202 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1203 | ` </label> ` | Cierra el elemento ` label `. |
| 1205 | ` {/* DOSIS Y UNIDAD */} ` | Comentario que describe ` DOSIS Y UNIDAD `. |
| 1207 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 1209 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1211 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1212 | ` Dosis ` | Aporta texto o contenido al elemento abierto. |
| 1213 | ` </span> ` | Cierra el elemento ` span `. |
| 1215 | ` <input ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1216 | ` type="text" ` | Asigna o pasa ` "text" ` al nombre ` type `. |
| 1217 | ` required ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1218 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 1219 | ` placeholder="Cantidad" ` | Asigna o pasa ` "Cantidad" ` al nombre ` placeholder `. |
| 1220 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1221 | ` value={formulario.dosis} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.dosis} `. |
| 1222 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1223 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1224 | ` cambiarFormulario({ ` | Invoca ` cambiarFormulario ` con los argumentos indicados. |
| 1225 | ` dosis: ` | Especifica el valor o tipo de ` dosis ` con el contenido que sigue. |
| 1226 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 1227 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1228 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1229 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1230 | ` </label> ` | Cierra el elemento ` label `. |
| 1232 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1234 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1235 | ` Unidad ` | Aporta texto o contenido al elemento abierto. |
| 1236 | ` </span> ` | Cierra el elemento ` span `. |
| 1238 | ` <select ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1239 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1240 | ` value={formulario.unidad} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.unidad} `. |
| 1241 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1242 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1243 | ` cambiarFormulario({ ` | Invoca ` cambiarFormulario ` con los argumentos indicados. |
| 1244 | ` unidad: ` | Especifica el valor o tipo de ` unidad ` con el contenido que sigue. |
| 1245 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 1246 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1247 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1248 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1249 | ` <option value="mL"> ` | Define una opción seleccionable. |
| 1250 | ` mL ` | Aporta texto o contenido al elemento abierto. |
| 1251 | ` </option> ` | Cierra el elemento ` option `. |
| 1253 | ` <option value="mg"> ` | Define una opción seleccionable. |
| 1254 | ` mg ` | Aporta texto o contenido al elemento abierto. |
| 1255 | ` </option> ` | Cierra el elemento ` option `. |
| 1257 | ` <option value="g"> ` | Define una opción seleccionable. |
| 1258 | ` g ` | Aporta texto o contenido al elemento abierto. |
| 1259 | ` </option> ` | Cierra el elemento ` option `. |
| 1261 | ` <option value="L"> ` | Define una opción seleccionable. |
| 1262 | ` L ` | Aporta texto o contenido al elemento abierto. |
| 1263 | ` </option> ` | Cierra el elemento ` option `. |
| 1265 | ` <option value="dosis"> ` | Define una opción seleccionable. |
| 1266 | ` dosis ` | Aporta texto o contenido al elemento abierto. |
| 1267 | ` </option> ` | Cierra el elemento ` option `. |
| 1268 | ` </select> ` | Cierra el elemento ` select `. |
| 1270 | ` </label> ` | Cierra el elemento ` label `. |
| 1271 | ` </div> ` | Cierra el elemento ` div `. |
| 1273 | ` {/* VÍA DE ADMINISTRACIÓN */} ` | Comentario que describe ` VÍA DE ADMINISTRACIÓN `. |
| 1275 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1277 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1278 | ` Vía de administración ` | Aporta texto o contenido al elemento abierto. |
| 1279 | ` </span> ` | Cierra el elemento ` span `. |
| 1281 | ` <select ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1282 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1283 | ` value={formulario.via} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.via} `. |
| 1284 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1285 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1286 | ` cambiarFormulario({ ` | Invoca ` cambiarFormulario ` con los argumentos indicados. |
| 1287 | ` via: ` | Especifica el valor o tipo de ` via ` con el contenido que sigue. |
| 1288 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 1289 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1290 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1291 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1292 | ` <option value="Oral"> ` | Define una opción seleccionable. |
| 1293 | ` Oral ` | Aporta texto o contenido al elemento abierto. |
| 1294 | ` </option> ` | Cierra el elemento ` option `. |
| 1296 | ` <option value="En agua"> ` | Define una opción seleccionable. |
| 1297 | ` En agua ` | Aporta texto o contenido al elemento abierto. |
| 1298 | ` </option> ` | Cierra el elemento ` option `. |
| 1300 | ` <option value="Inyectable"> ` | Define una opción seleccionable. |
| 1301 | ` Inyectable ` | Aporta texto o contenido al elemento abierto. |
| 1302 | ` </option> ` | Cierra el elemento ` option `. |
| 1304 | ` <option value="Tópica"> ` | Define una opción seleccionable. |
| 1305 | ` Tópica ` | Aporta texto o contenido al elemento abierto. |
| 1306 | ` </option> ` | Cierra el elemento ` option `. |
| 1308 | ` <option value="Otra"> ` | Define una opción seleccionable. |
| 1309 | ` Otra ` | Aporta texto o contenido al elemento abierto. |
| 1310 | ` </option> ` | Cierra el elemento ` option `. |
| 1311 | ` </select> ` | Cierra el elemento ` select `. |
| 1312 | ` </label> ` | Cierra el elemento ` label `. |
| 1314 | ` {/* DURACIÓN */} ` | Comentario que describe ` DURACIÓN `. |
| 1316 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1318 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1319 | ` Duración del tratamiento (días) ` | Aporta texto o contenido al elemento abierto. |
| 1320 | ` </span> ` | Cierra el elemento ` span `. |
| 1322 | ` <input ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1323 | ` type="number" ` | Asigna o pasa ` "number" ` al nombre ` type `. |
| 1324 | ` required ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1325 | ` min={1} ` | Asigna o pasa ` {1} ` al nombre ` min `. |
| 1326 | ` max={365} ` | Asigna o pasa ` {365} ` al nombre ` max `. |
| 1327 | ` step={1} ` | Asigna o pasa ` {1} ` al nombre ` step `. |
| 1328 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1329 | ` value={formulario.duracionDias} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.duracionDias} `. |
| 1330 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1331 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1332 | ` cambiarFormulario({ ` | Invoca ` cambiarFormulario ` con los argumentos indicados. |
| 1333 | ` duracionDias: ` | Especifica el valor o tipo de ` duracionDias ` con el contenido que sigue. |
| 1334 | ` Number( ` | Invoca ` Number ` con los argumentos indicados. |
| 1335 | ` evento.target.value ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1336 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 1337 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1338 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1339 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1340 | ` </label> ` | Cierra el elemento ` label `. |
| 1342 | ` {/* FECHA Y HORA */} ` | Comentario que describe ` FECHA Y HORA `. |
| 1344 | ` <div className="grid grid-cols-2 gap-3"> ` | Agrupa elementos en un contenedor. |
| 1346 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1348 | ` <span className="flex items-center gap-2 text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1349 | ` <CalendarDays size={17} /> ` | Renderiza el componente ` CalendarDays `. |
| 1350 | ` Fecha ` | Aporta texto o contenido al elemento abierto. |
| 1351 | ` </span> ` | Cierra el elemento ` span `. |
| 1353 | ` <input ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1354 | ` type="date" ` | Asigna o pasa ` "date" ` al nombre ` type `. |
| 1355 | ` required ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1356 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1357 | ` value={formulario.fecha} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.fecha} `. |
| 1358 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1359 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1360 | ` cambiarFormulario({ ` | Invoca ` cambiarFormulario ` con los argumentos indicados. |
| 1361 | ` fecha: ` | Especifica el valor o tipo de ` fecha ` con el contenido que sigue. |
| 1362 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 1363 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1364 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1365 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1366 | ` </label> ` | Cierra el elemento ` label `. |
| 1368 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1370 | ` <span className="flex items-center gap-2 text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1371 | ` <Clock3 size={17} /> ` | Renderiza el componente ` Clock3 `. |
| 1372 | ` Hora ` | Aporta texto o contenido al elemento abierto. |
| 1373 | ` </span> ` | Cierra el elemento ` span `. |
| 1375 | ` <input ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1376 | ` type="time" ` | Asigna o pasa ` "time" ` al nombre ` type `. |
| 1377 | ` required ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1378 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1379 | ` value={formulario.hora} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.hora} `. |
| 1380 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1381 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1382 | ` cambiarFormulario({ ` | Invoca ` cambiarFormulario ` con los argumentos indicados. |
| 1383 | ` hora: ` | Especifica el valor o tipo de ` hora ` con el contenido que sigue. |
| 1384 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 1385 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1386 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1387 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1388 | ` </label> ` | Cierra el elemento ` label `. |
| 1389 | ` </div> ` | Cierra el elemento ` div `. |
| 1391 | ` {/* OBSERVACIONES */} ` | Comentario que describe ` OBSERVACIONES `. |
| 1393 | ` <label className="block space-y-2"> ` | Etiqueta un campo. |
| 1395 | ` <span className="text-sm font-semibold"> ` | Agrupa contenido dentro de una línea. |
| 1396 | ` Observaciones (opcional) ` | Aporta texto o contenido al elemento abierto. |
| 1397 | ` </span> ` | Cierra el elemento ` span `. |
| 1399 | ` <textarea ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1400 | ` rows={2} ` | Asigna o pasa ` {2} ` al nombre ` rows `. |
| 1401 | ` maxLength={1000} ` | Asigna o pasa ` {1000} ` al nombre ` maxLength `. |
| 1402 | ` className={campo} ` | Aplica clases de estilo mediante ` {campo} `. |
| 1403 | ` placeholder="Descripción u observaciones" ` | Asigna o pasa ` "Descripción u observaciones" ` al nombre ` placeholder `. |
| 1404 | ` value={formulario.observacion} ` | Establece el valor mostrado o seleccionado mediante ` {formulario.observacion} `. |
| 1405 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1406 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 1407 | ` cambiarFormulario({ ` | Invoca ` cambiarFormulario ` con los argumentos indicados. |
| 1408 | ` observacion: ` | Especifica el valor o tipo de ` observacion ` con el contenido que sigue. |
| 1409 | ` evento.target.value, ` | Incluye ` evento.target.value ` en la lista de elementos, argumentos o campos actual. |
| 1410 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 1411 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1412 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1413 | ` </label> ` | Cierra el elemento ` label `. |
| 1415 | ` {/* ESTADO DE CONEXIÓN */} ` | Comentario que describe ` ESTADO DE CONEXIÓN `. |
| 1417 | ` {!registrarTratamiento && ( ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1418 | ` <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800"> ` | Añade un párrafo. |
| 1419 | ` Falta conectar la mutación real ` | Aporta texto o contenido al elemento abierto. |
| 1420 | ` de tratamientos en GraphQL. ` | Aporta texto o contenido al elemento abierto. |
| 1421 | ` No se guardarán registros ficticios. ` | Aporta texto o contenido al elemento abierto. |
| 1422 | ` </p> ` | Cierra el elemento ` p `. |
| 1423 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1425 | ` {errorFormulario && ( ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1426 | ` <p ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1427 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1428 | ` className="rounded-xl bg-red-50 p-3 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-3 text-sm text-red-700" `. |
| 1429 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1430 | ` {errorFormulario} ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1431 | ` </p> ` | Cierra el elemento ` p `. |
| 1432 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1434 | ` {/* BOTÓN GUARDAR */} ` | Comentario que describe ` BOTÓN GUARDAR `. |
| 1436 | ` <button ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1437 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1438 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1439 | ` guardando \|\| ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1440 | ` !registrarTratamiento ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1441 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1442 | ` className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] p-4 font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacit… ` | Aplica clases de estilo mediante ` "flex w-full items-center justify-center gap-2 rounded-2xl bg-[#ffff65] p-4 font-bold text-slate-950 disabled:cursor-not-allowed disab… `. |
| 1443 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1444 | ` {guardando && ( ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1445 | ` <LoaderCircle ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1446 | ` size={18} ` | Asigna o pasa ` {18} ` al nombre ` size `. |
| 1447 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 1448 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1449 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1451 | ` {guardando ` | Completa la declaración o expresión en ` guardarTratamiento ` con el fragmento indicado. |
| 1452 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 1453 | ` : "Agregar Tratamiento"} ` | Continúa la expresión con ` : "Agregar Tratamiento"} `. |
| 1454 | ` </button> ` | Cierra el elemento ` button `. |
| 1456 | ` </form> ` | Cierra el elemento ` form `. |
| 1457 | ` </div> ` | Cierra el elemento ` div `. |
| 1458 | ` </div> ` | Cierra el elemento ` div `. |
| 1459 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1461 | ` </section> ` | Cierra el elemento ` section `. |
| 1462 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1463 | ` } ` | Abre o cierra los delimitadores de la estructura. |
