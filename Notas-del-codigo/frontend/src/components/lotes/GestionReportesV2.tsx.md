# frontend/src/components/lotes/GestionReportesV2.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/lotes/GestionReportesV2.tsx)

2.189 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 5 | ` import { useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 9 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 13 | ` Activity, ` | Incluye ` Activity ` en la lista de elementos, argumentos o campos actual. |
| 17 | ` BriefcaseMedical, ` | Incluye ` BriefcaseMedical ` en la lista de elementos, argumentos o campos actual. |
| 21 | ` Calculator, ` | Incluye ` Calculator ` en la lista de elementos, argumentos o campos actual. |
| 25 | ` Download, ` | Incluye ` Download ` en la lista de elementos, argumentos o campos actual. |
| 29 | ` FileSpreadsheet, ` | Incluye ` FileSpreadsheet ` en la lista de elementos, argumentos o campos actual. |
| 33 | ` FileText, ` | Incluye ` FileText ` en la lista de elementos, argumentos o campos actual. |
| 37 | ` LoaderCircle, ` | Incluye ` LoaderCircle ` en la lista de elementos, argumentos o campos actual. |
| 41 | ` PiggyBank, ` | Incluye ` PiggyBank ` en la lista de elementos, argumentos o campos actual. |
| 45 | ` Receipt, ` | Incluye ` Receipt ` en la lista de elementos, argumentos o campos actual. |
| 49 | ` Scale, ` | Incluye ` Scale ` en la lista de elementos, argumentos o campos actual. |
| 53 | ` ShoppingCart, ` | Incluye ` ShoppingCart ` en la lista de elementos, argumentos o campos actual. |
| 57 | ` Wheat, ` | Incluye ` Wheat ` en la lista de elementos, argumentos o campos actual. |
| 61 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 65 | ` import { listarGastosOperativos } from "../../services/gastosService"; ` | Importa los símbolos indicados desde ` ../../services/gastosService `. |
| 73 | ` import { prepararBalanceMensualV2 } from "./BalanceMensualReporteV2"; ` | Importa los símbolos indicados desde ` ./BalanceMensualReporteV2 `. |
| 74 | ` import { agregarNavegacionImpresion } from "./navegacionImpresion"; ` | Importa los símbolos indicados desde ` ./navegacionImpresion `. |
| 76 | ` type Props = { loteId: number; archivado?: boolean }; ` | Declara un tipo con el nombre ` Props `. |
| 84 | ` type Tipo = ` | Declara un tipo con el nombre ` Tipo `. |
| 88 | ` \| "mensual" ` | Completa la declaración o expresión en ` Tipo ` con el fragmento indicado. |
| 89 | ` \| "general" ` | Completa la declaración o expresión en ` Tipo ` con el fragmento indicado. |
| 93 | ` \| "ventas" ` | Completa la declaración o expresión en ` Tipo ` con el fragmento indicado. |
| 97 | ` \| "gastos" ` | Completa la declaración o expresión en ` Tipo ` con el fragmento indicado. |
| 101 | ` \| "ingresos" ` | Completa la declaración o expresión en ` Tipo ` con el fragmento indicado. |
| 105 | ` \| "pesos" ` | Completa la declaración o expresión en ` Tipo ` con el fragmento indicado. |
| 109 | ` \| "mortalidad" ` | Completa la declaración o expresión en ` Tipo ` con el fragmento indicado. |
| 113 | ` \| "conversion" ` | Completa la declaración o expresión en ` Tipo ` con el fragmento indicado. |
| 117 | ` \| "tratamientos" ` | Completa la declaración o expresión en ` Tipo ` con el fragmento indicado. |
| 121 | ` \| "alimentacion"; ` | Completa la declaración o expresión en ` Tipo ` con el fragmento indicado. |
| 129 | ` type Formato = "pdf" \| "excel"; ` | Declara un tipo con el nombre ` Formato `. |
| 137 | ` type Tabla = { ` | Declara un tipo con el nombre ` Tabla `. |
| 141 | ` titulo: string; ` | Especifica el valor o tipo de ` titulo ` mediante ` string `. |
| 145 | ` columnas: string[]; ` | Especifica el valor o tipo de ` columnas ` mediante ` string[] `. |
| 149 | ` filas: string[][]; ` | Especifica el valor o tipo de ` filas ` mediante ` string[][] `. |
| 153 | ` nota?: string; ` | Define la propiedad opcional ` nota ` mediante ` string `. |
| 157 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 165 | ` type GqlRespuesta<T> = { ` | Declara un tipo con el nombre ` GqlRespuesta `. |
| 169 | ` data?: T; ` | Define la propiedad opcional ` data ` mediante ` T `. |
| 173 | ` errors?: { message: string }[]; ` | Define la propiedad opcional ` errors ` mediante ` { message: string }[] `. |
| 177 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` const API = ""; ` | Declara ` API ` y le asigna ` "" `. |
| 189 | ` const FECHA_INICIAL = "2000-01-01"; ` | Declara ` FECHA_INICIAL ` y le asigna ` "2000-01-01" `. |
| 197 | ` // ============================================ ` | Comentario o separador visual del código. |
| 201 | ` // REPORTES DE GESTIÓN ` | Comentario que describe ` REPORTES DE GESTIÓN `. |
| 205 | ` // ============================================ ` | Comentario o separador visual del código. |
| 213 | ` const REPORTES = [ ` | Declara ` REPORTES ` y le asigna ` [ `. |
| 217 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 218 | ` id: "mensual", ` | Especifica el valor o tipo de ` id ` mediante ` "mensual" `. |
| 219 | ` titulo: "Balance mensual", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Balance mensual" `. |
| 220 | ` descripcion: "Últimos 12 meses de ingresos, compras y resultados", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Últimos 12 meses de ingresos, compras y resultados" `. |
| 221 | ` icono: FileSpreadsheet, ` | Especifica el valor o tipo de ` icono ` mediante ` FileSpreadsheet `. |
| 222 | ` fondo: "bg-indigo-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-indigo-50" `. |
| 223 | ` color: "text-indigo-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-indigo-700" `. |
| 224 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 229 | ` id: "general", ` | Especifica el valor o tipo de ` id ` mediante ` "general" `. |
| 233 | ` titulo: "Resumen General", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Resumen General" `. |
| 237 | ` descripcion: "Balance, finanzas y estadísticas del lote", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Balance, finanzas y estadísticas del lote" `. |
| 241 | ` icono: FileText, ` | Especifica el valor o tipo de ` icono ` mediante ` FileText `. |
| 245 | ` fondo: "bg-slate-100", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-slate-100" `. |
| 249 | ` color: "text-slate-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-slate-700" `. |
| 253 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 257 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 261 | ` id: "ventas", ` | Especifica el valor o tipo de ` id ` mediante ` "ventas" `. |
| 265 | ` titulo: "Ventas", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Ventas" `. |
| 269 | ` descripcion: "Historial completo de ventas del lote", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Historial completo de ventas del lote" `. |
| 273 | ` icono: ShoppingCart, ` | Especifica el valor o tipo de ` icono ` mediante ` ShoppingCart `. |
| 277 | ` fondo: "bg-violet-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-violet-50" `. |
| 281 | ` color: "text-violet-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-violet-700" `. |
| 285 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 289 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 293 | ` id: "gastos", ` | Especifica el valor o tipo de ` id ` mediante ` "gastos" `. |
| 297 | ` titulo: "Gastos", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Gastos" `. |
| 301 | ` descripcion: "Registro de gastos e insumos por categoría", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Registro de gastos e insumos por categoría" `. |
| 305 | ` icono: Receipt, ` | Especifica el valor o tipo de ` icono ` mediante ` Receipt `. |
| 309 | ` fondo: "bg-orange-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-orange-50" `. |
| 313 | ` color: "text-orange-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-orange-700" `. |
| 317 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 321 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 325 | ` id: "ingresos", ` | Especifica el valor o tipo de ` id ` mediante ` "ingresos" `. |
| 329 | ` titulo: "Ingresos", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Ingresos" `. |
| 333 | ` descripcion: "Cobros e ingresos adicionales registrados", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Cobros e ingresos adicionales registrados" `. |
| 337 | ` icono: PiggyBank, ` | Especifica el valor o tipo de ` icono ` mediante ` PiggyBank `. |
| 341 | ` fondo: "bg-emerald-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-emerald-50" `. |
| 345 | ` color: "text-emerald-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-emerald-700" `. |
| 349 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 353 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 357 | ` id: "pesos", ` | Especifica el valor o tipo de ` id ` mediante ` "pesos" `. |
| 361 | ` titulo: "Pesos", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Pesos" `. |
| 365 | ` descripcion: "Historial individual y pesajes grupales del lote", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Historial individual y pesajes grupales del lote" `. |
| 369 | ` icono: Scale, ` | Especifica el valor o tipo de ` icono ` mediante ` Scale `. |
| 373 | ` fondo: "bg-blue-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-blue-50" `. |
| 377 | ` color: "text-blue-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-blue-700" `. |
| 381 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 385 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 389 | ` id: "mortalidad", ` | Especifica el valor o tipo de ` id ` mediante ` "mortalidad" `. |
| 393 | ` titulo: "Mortalidad", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Mortalidad" `. |
| 397 | ` descripcion: "Registro de bajas por fecha y motivo", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Registro de bajas por fecha y motivo" `. |
| 401 | ` icono: Activity, ` | Especifica el valor o tipo de ` icono ` mediante ` Activity `. |
| 405 | ` fondo: "bg-red-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-red-50" `. |
| 409 | ` color: "text-red-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-red-700" `. |
| 413 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 417 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 421 | ` id: "conversion", ` | Especifica el valor o tipo de ` id ` mediante ` "conversion" `. |
| 425 | ` titulo: "Conversión", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Conversión" `. |
| 429 | ` descripcion: "Conversión alimenticia por período", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Conversión alimenticia por período" `. |
| 433 | ` icono: Calculator, ` | Especifica el valor o tipo de ` icono ` mediante ` Calculator `. |
| 437 | ` fondo: "bg-amber-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-amber-50" `. |
| 441 | ` color: "text-amber-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-amber-700" `. |
| 445 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 449 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 453 | ` id: "tratamientos", ` | Especifica el valor o tipo de ` id ` mediante ` "tratamientos" `. |
| 457 | ` titulo: "Tratamientos", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Tratamientos" `. |
| 461 | ` descripcion: "Medicamentos y tratamientos aplicados", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Medicamentos y tratamientos aplicados" `. |
| 465 | ` icono: BriefcaseMedical, ` | Especifica el valor o tipo de ` icono ` mediante ` BriefcaseMedical `. |
| 469 | ` fondo: "bg-violet-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-violet-50" `. |
| 473 | ` color: "text-violet-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-violet-700" `. |
| 477 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 481 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 485 | ` id: "alimentacion", ` | Especifica el valor o tipo de ` id ` mediante ` "alimentacion" `. |
| 489 | ` titulo: "Alimentación", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Alimentación" `. |
| 493 | ` descripcion: "Consumos registrados de alimentos", ` | Especifica el valor o tipo de ` descripcion ` mediante ` "Consumos registrados de alimentos" `. |
| 497 | ` icono: Wheat, ` | Especifica el valor o tipo de ` icono ` mediante ` Wheat `. |
| 501 | ` fondo: "bg-teal-50", ` | Especifica el valor o tipo de ` fondo ` mediante ` "bg-teal-50" `. |
| 505 | ` color: "text-teal-700", ` | Especifica el valor o tipo de ` color ` mediante ` "text-teal-700" `. |
| 509 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` ] as const; ` | Completa la declaración o expresión en ` GqlRespuesta ` con el fragmento indicado. |
| 521 | ` // ============================================ ` | Comentario o separador visual del código. |
| 525 | ` // FECHA Y SEGURIDAD ` | Comentario que describe ` FECHA Y SEGURIDAD `. |
| 529 | ` // ============================================ ` | Comentario o separador visual del código. |
| 537 | ` function hoyBolivia(): string { ` | Declara una función con el nombre ` hoyBolivia `. |
| 541 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 545 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 549 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 553 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 557 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 561 | ` }).formatToParts(new Date()); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 569 | ` const parte = (nombre: string) => ` | Declara ` parte ` y le asigna ` (nombre: string) => `. |
| 573 | ` partes.find((x) => x.type === nombre)?.value ?? ""; ` | Invoca ` partes.find ` con los argumentos indicados. |
| 581 | `` return `${parte("year")}-${parte("month")}-${parte("day")}`; `` | Devuelve `` `${parte("year")}-${parte("month")}-${parte("day")}` `` al llamador. |
| 585 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 593 | ` function cookie(nombre: string): string { ` | Declara una función con el nombre ` cookie `. |
| 597 | ` const encontrada = document.cookie ` | Declara ` encontrada ` y le asigna ` document.cookie `. |
| 601 | ` .split(";") ` | Divide el texto según el separador indicado. |
| 605 | ` .map((s) => s.trim()) ` | Transforma cada elemento mediante la función indicada. |
| 609 | `` .find((s) => s.startsWith(`${nombre}=`)); `` | Invoca ` .find ` con los argumentos indicados. |
| 617 | ` return encontrada ` | Devuelve ` encontrada ` al llamador. |
| 621 | ` ? decodeURIComponent( ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 625 | ` encontrada.slice(nombre.length + 1) ` | Invoca ` encontrada.slice ` con los argumentos indicados. |
| 629 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 633 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 637 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 645 | ` async function gql<T>( ` | Declara una función con el nombre ` gql `. |
| 649 | ` consulta: string, ` | Especifica el valor o tipo de ` consulta ` mediante ` string `. |
| 653 | ` variables: Record<string, unknown> = {} ` | Especifica el valor o tipo de ` variables ` mediante ` Record<string, unknown> = {} `. |
| 657 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` gql ` con el fragmento indicado. |
| 661 | ` const csrf = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` csrf `. |
| 665 | `` `${API}/api/auth/csrf/`, `` | Incluye `` `${API}/api/auth/csrf/` `` en la lista de elementos, argumentos o campos actual. |
| 669 | ` { credentials: "include" } ` | Completa la declaración o expresión en ` gql ` con el fragmento indicado. |
| 673 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 681 | ` if (!csrf.ok) { ` | Decide si ejecuta la rama según ` (!csrf.ok) `. |
| 685 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 689 | ` "No se pudo preparar la sesión administrativa." ` | Completa la declaración o expresión en ` gql ` con el fragmento indicado. |
| 693 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 697 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 705 | ` const datosCsrf = (await csrf.json()) as { ` | Invoca ` csrf.json ` con los argumentos indicados y guarda el resultado en ` datosCsrf `. |
| 709 | ` csrfToken?: string; ` | Define la propiedad opcional ` csrfToken ` mediante ` string `. |
| 713 | ` csrf_token?: string; ` | Define la propiedad opcional ` csrf_token ` mediante ` string `. |
| 717 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 725 | ` const token = ` | Declara ` token ` con el tipo o valor que sigue. |
| 729 | ` cookie("csrftoken") \|\| ` | Invoca ` cookie ` con los argumentos indicados. |
| 733 | ` datosCsrf.csrfToken \|\| ` | Completa la declaración o expresión en ` gql ` con el fragmento indicado. |
| 737 | ` datosCsrf.csrf_token \|\| ` | Completa la declaración o expresión en ` gql ` con el fragmento indicado. |
| 741 | ` ""; ` | Completa la declaración o expresión en ` gql ` con el fragmento indicado. |
| 749 | ` if (!token) { ` | Decide si ejecuta la rama según ` (!token) `. |
| 753 | ` throw new Error("No se encontró el token CSRF."); ` | Interrumpe la operación con ` new Error("No se encontró el token CSRF."); `. |
| 757 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 765 | ` const respuesta = await fetch( ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` respuesta `. |
| 769 | `` `${API}/graphql/`, `` | Incluye `` `${API}/graphql/` `` en la lista de elementos, argumentos o campos actual. |
| 773 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 777 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 781 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 785 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 789 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 793 | ` "X-CSRFToken": token, ` | Especifica el valor o tipo de ` X-CSRFToken ` mediante ` token `. |
| 797 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 801 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 805 | ` query: consulta, ` | Especifica el valor o tipo de ` query ` mediante ` consulta `. |
| 809 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 813 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 817 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 821 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 829 | ` if (!respuesta.ok) { ` | Decide si ejecuta la rama según ` (!respuesta.ok) `. |
| 833 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 837 | `` `Error HTTP ${respuesta.status} al consultar el reporte.` `` | Completa la declaración o expresión en ` gql ` con el fragmento indicado. |
| 841 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 845 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 853 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 857 | ` (await respuesta.json()) as GqlRespuesta<T>; ` | Invoca ` respuesta.json ` con los argumentos indicados. |
| 865 | ` if (resultado.errors?.length) { ` | Decide si ejecuta la rama según ` (resultado.errors?.length) `. |
| 869 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 873 | ` resultado.errors ` | Completa la declaración o expresión en ` gql ` con el fragmento indicado. |
| 877 | ` .map((x) => x.message) ` | Transforma cada elemento mediante la función indicada. |
| 881 | ` .join("; ") ` | Invoca ` .join ` con los argumentos indicados. |
| 885 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 889 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 897 | ` if (!resultado.data) { ` | Decide si ejecuta la rama según ` (!resultado.data) `. |
| 901 | ` throw new Error("GraphQL no devolvió datos."); ` | Interrumpe la operación con ` new Error("GraphQL no devolvió datos."); `. |
| 905 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 913 | ` return resultado.data; ` | Devuelve ` resultado.data ` al llamador. |
| 917 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 925 | ` // ============================================ ` | Comentario o separador visual del código. |
| 929 | ` // TIPOS ECONÓMICOS ` | Comentario que describe ` TIPOS ECONÓMICOS `. |
| 933 | ` // ============================================ ` | Comentario o separador visual del código. |
| 941 | ` type Balance = { ` | Declara un tipo con el nombre ` Balance `. |
| 945 | ` ventasPeriodo: string; ` | Especifica el valor o tipo de ` ventasPeriodo ` mediante ` string `. |
| 949 | ` cobrosPeriodo: string; ` | Especifica el valor o tipo de ` cobrosPeriodo ` mediante ` string `. |
| 953 | ` gastosPeriodo: string; ` | Especifica el valor o tipo de ` gastosPeriodo ` mediante ` string `. |
| 957 | ` gastosDirectosPeriodo: string; ` | Especifica el valor o tipo de ` gastosDirectosPeriodo ` mediante ` string `. |
| 961 | ` gastosAnimalesPeriodo: string; ` | Especifica el valor o tipo de ` gastosAnimalesPeriodo ` mediante ` string `. |
| 965 | ` flujoOperativoParcial: string; ` | Especifica el valor o tipo de ` flujoOperativoParcial ` mediante ` string `. |
| 969 | ` costoCompraVendidos: string; ` | Especifica el valor o tipo de ` costoCompraVendidos ` mediante ` string `. |
| 973 | ` animalesSinCostoCompra: number; ` | Especifica el valor o tipo de ` animalesSinCostoCompra ` mediante ` number `. |
| 977 | ` margenEstimadoPeriodo: string \| null; ` | Especifica el valor o tipo de ` margenEstimadoPeriodo ` mediante ` string \| null `. |
| 981 | ` saldoPendienteActual: string; ` | Especifica el valor o tipo de ` saldoPendienteActual ` mediante ` string `. |
| 985 | ` animalesVendidosPeriodo: number; ` | Especifica el valor o tipo de ` animalesVendidosPeriodo ` mediante ` number `. |
| 989 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 997 | ` type Venta = { ` | Declara un tipo con el nombre ` Venta `. |
| 1001 | ` numeroVenta: string; ` | Especifica el valor o tipo de ` numeroVenta ` mediante ` string `. |
| 1005 | ` fechaVenta: string; ` | Especifica el valor o tipo de ` fechaVenta ` mediante ` string `. |
| 1009 | ` ganadoCodigo: string; ` | Especifica el valor o tipo de ` ganadoCodigo ` mediante ` string `. |
| 1013 | ` ganadoNombre: string \| null; ` | Especifica el valor o tipo de ` ganadoNombre ` mediante ` string \| null `. |
| 1017 | ` precioVenta: string; ` | Especifica el valor o tipo de ` precioVenta ` mediante ` string `. |
| 1021 | ` cobrado: string; ` | Especifica el valor o tipo de ` cobrado ` mediante ` string `. |
| 1025 | ` pendiente: string; ` | Especifica el valor o tipo de ` pendiente ` mediante ` string `. |
| 1029 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1037 | ` type Cobro = { ` | Declara un tipo con el nombre ` Cobro `. |
| 1041 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 1045 | ` numeroVenta: string; ` | Especifica el valor o tipo de ` numeroVenta ` mediante ` string `. |
| 1049 | ` ganadoCodigo: string; ` | Especifica el valor o tipo de ` ganadoCodigo ` mediante ` string `. |
| 1053 | ` monto: string; ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 1057 | ` medio: string; ` | Especifica el valor o tipo de ` medio ` mediante ` string `. |
| 1061 | ` observacion: string \| null; ` | Especifica el valor o tipo de ` observacion ` mediante ` string \| null `. |
| 1065 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1073 | ` type Extra = { ` | Declara un tipo con el nombre ` Extra `. |
| 1077 | ` categoria: string; ` | Especifica el valor o tipo de ` categoria ` mediante ` string `. |
| 1081 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 1085 | ` concepto: string; ` | Especifica el valor o tipo de ` concepto ` mediante ` string `. |
| 1089 | ` total: string; ` | Especifica el valor o tipo de ` total ` mediante ` string `. |
| 1093 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 1097 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1105 | ` type Consumo = { ` | Declara un tipo con el nombre ` Consumo `. |
| 1109 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 1113 | ` alimentoNombre: string; ` | Especifica el valor o tipo de ` alimentoNombre ` mediante ` string `. |
| 1117 | ` cantidadKg: string; ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` string `. |
| 1121 | ` observacion: string \| null; ` | Especifica el valor o tipo de ` observacion ` mediante ` string \| null `. |
| 1125 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1133 | ` // ============================================ ` | Comentario o separador visual del código. |
| 1137 | ` // CONSULTAS EXISTENTES ` | Comentario que describe ` CONSULTAS EXISTENTES `. |
| 1141 | ` // ============================================ ` | Comentario o separador visual del código. |
| 1149 | `` const QUERY_BALANCE = ` `` | Declara ` QUERY_BALANCE ` y le asigna `` ` ``. |
| 1153 | ` query($loteId: ID!, $desde: Date!, $hasta: Date!) { ` | Invoca ` query ` con los argumentos indicados. |
| 1157 | ` balanceEconomicoLoteV2( ` | Invoca ` balanceEconomicoLoteV2 ` con los argumentos indicados. |
| 1161 | ` loteId: $loteId ` | Especifica el valor o tipo de ` loteId ` mediante ` $loteId `. |
| 1165 | ` fechaInicio: $desde ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` $desde `. |
| 1169 | ` fechaFin: $hasta ` | Especifica el valor o tipo de ` fechaFin ` mediante ` $hasta `. |
| 1173 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1177 | ` ventasPeriodo ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1181 | ` cobrosPeriodo ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1185 | ` gastosPeriodo ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1189 | ` gastosDirectosPeriodo ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1193 | ` gastosAnimalesPeriodo ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1197 | ` flujoOperativoParcial ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1201 | ` costoCompraVendidos ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1205 | ` animalesSinCostoCompra ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1209 | ` margenEstimadoPeriodo ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1213 | ` saldoPendienteActual ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1217 | ` animalesVendidosPeriodo ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1221 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1229 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 1237 | `` const QUERY_VENTAS = ` `` | Declara ` QUERY_VENTAS ` y le asigna `` ` ``. |
| 1241 | ` query($loteId: ID!, $desde: Date!, $hasta: Date!) { ` | Invoca ` query ` con los argumentos indicados. |
| 1245 | ` resumenIngresosLoteV2( ` | Invoca ` resumenIngresosLoteV2 ` con los argumentos indicados. |
| 1249 | ` loteId: $loteId ` | Especifica el valor o tipo de ` loteId ` mediante ` $loteId `. |
| 1253 | ` fechaInicio: $desde ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` $desde `. |
| 1257 | ` fechaFin: $hasta ` | Especifica el valor o tipo de ` fechaFin ` mediante ` $hasta `. |
| 1261 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1265 | ` ventas { ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1269 | ` numeroVenta ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1273 | ` fechaVenta ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1277 | ` ganadoCodigo ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1281 | ` ganadoNombre ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1285 | ` precioVenta ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1289 | ` cobrado ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1293 | ` pendiente ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1297 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1301 | ` cobros { ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1305 | ` fecha ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1309 | ` numeroVenta ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1313 | ` ganadoCodigo ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1317 | ` monto ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1321 | ` medio ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1325 | ` observacion ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1329 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1333 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1337 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1341 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 1349 | `` const QUERY_EXTRAS = ` `` | Declara ` QUERY_EXTRAS ` y le asigna `` ` ``. |
| 1353 | ` query($loteId: ID!, $desde: Date!, $hasta: Date!) { ` | Invoca ` query ` con los argumentos indicados. |
| 1357 | ` ingresosAdicionalesLoteV2( ` | Invoca ` ingresosAdicionalesLoteV2 ` con los argumentos indicados. |
| 1361 | ` loteId: $loteId ` | Especifica el valor o tipo de ` loteId ` mediante ` $loteId `. |
| 1365 | ` fechaInicio: $desde ` | Especifica el valor o tipo de ` fechaInicio ` mediante ` $desde `. |
| 1369 | ` fechaFin: $hasta ` | Especifica el valor o tipo de ` fechaFin ` mediante ` $hasta `. |
| 1373 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1377 | ` categoria ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1381 | ` fecha ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1385 | ` concepto ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1389 | ` total ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1393 | ` observacion ` | Completa la declaración o expresión en ` Consumo ` con el fragmento indicado. |
| 1397 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1401 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1405 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 1413 | ` type PesajeIndividualInforme = { ` | Declara un tipo con el nombre ` PesajeIndividualInforme `. |
| 1417 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 1421 | ` fechaPesaje: string; ` | Especifica el valor o tipo de ` fechaPesaje ` mediante ` string `. |
| 1425 | ` ganadoCodigo: string; ` | Especifica el valor o tipo de ` ganadoCodigo ` mediante ` string `. |
| 1429 | ` ganadoNombre: string \| null; ` | Especifica el valor o tipo de ` ganadoNombre ` mediante ` string \| null `. |
| 1433 | ` peso: string; ` | Especifica el valor o tipo de ` peso ` mediante ` string `. |
| 1437 | ` observacion: string \| null; ` | Especifica el valor o tipo de ` observacion ` mediante ` string \| null `. |
| 1441 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1449 | ` type PesajeGrupalInforme = { ` | Declara un tipo con el nombre ` PesajeGrupalInforme `. |
| 1453 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 1457 | ` fechaPesaje: string; ` | Especifica el valor o tipo de ` fechaPesaje ` mediante ` string `. |
| 1461 | ` cantidadBovinos: number; ` | Especifica el valor o tipo de ` cantidadBovinos ` mediante ` number `. |
| 1465 | ` pesoPromedioKg: string; ` | Especifica el valor o tipo de ` pesoPromedioKg ` mediante ` string `. |
| 1469 | ` observacion: string \| null; ` | Especifica el valor o tipo de ` observacion ` mediante ` string \| null `. |
| 1473 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1481 | `` const QUERY_PESOS = ` `` | Declara ` QUERY_PESOS ` y le asigna `` ` ``. |
| 1485 | ` query($loteId: ID!) { ` | Invoca ` query ` con los argumentos indicados. |
| 1489 | ` pesajesLoteV2(loteId: $loteId) { ` | Invoca ` pesajesLoteV2 ` con los argumentos indicados. |
| 1493 | ` id ` | Completa la declaración o expresión en ` PesajeGrupalInforme ` con el fragmento indicado. |
| 1497 | ` fechaPesaje ` | Completa la declaración o expresión en ` PesajeGrupalInforme ` con el fragmento indicado. |
| 1501 | ` ganadoCodigo ` | Completa la declaración o expresión en ` PesajeGrupalInforme ` con el fragmento indicado. |
| 1505 | ` ganadoNombre ` | Completa la declaración o expresión en ` PesajeGrupalInforme ` con el fragmento indicado. |
| 1509 | ` peso ` | Completa la declaración o expresión en ` PesajeGrupalInforme ` con el fragmento indicado. |
| 1513 | ` observacion ` | Completa la declaración o expresión en ` PesajeGrupalInforme ` con el fragmento indicado. |
| 1517 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1521 | ` pesajesGrupalesLoteV2(loteId: $loteId) { ` | Invoca ` pesajesGrupalesLoteV2 ` con los argumentos indicados. |
| 1525 | ` id ` | Completa la declaración o expresión en ` PesajeGrupalInforme ` con el fragmento indicado. |
| 1529 | ` fechaPesaje ` | Completa la declaración o expresión en ` PesajeGrupalInforme ` con el fragmento indicado. |
| 1533 | ` cantidadBovinos ` | Completa la declaración o expresión en ` PesajeGrupalInforme ` con el fragmento indicado. |
| 1537 | ` pesoPromedioKg ` | Completa la declaración o expresión en ` PesajeGrupalInforme ` con el fragmento indicado. |
| 1541 | ` observacion ` | Completa la declaración o expresión en ` PesajeGrupalInforme ` con el fragmento indicado. |
| 1545 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1549 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1553 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 1561 | ` type VentaPorCabezasReporte = { ` | Declara un tipo con el nombre ` VentaPorCabezasReporte `. |
| 1565 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 1569 | ` numeroVenta: string; ` | Especifica el valor o tipo de ` numeroVenta ` mediante ` string `. |
| 1573 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 1577 | ` estado: string; ` | Especifica el valor o tipo de ` estado ` mediante ` string `. |
| 1581 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1589 | ` type BalancePorCabezasReporte = { ` | Declara un tipo con el nombre ` BalancePorCabezasReporte `. |
| 1593 | ` ventaId: string; ` | Especifica el valor o tipo de ` ventaId ` mediante ` string `. |
| 1597 | ` cantidadVendida: number; ` | Especifica el valor o tipo de ` cantidadVendida ` mediante ` number `. |
| 1601 | ` totalVenta: string; ` | Especifica el valor o tipo de ` totalVenta ` mediante ` string `. |
| 1605 | ` cobrado: string; ` | Especifica el valor o tipo de ` cobrado ` mediante ` string `. |
| 1609 | ` pendienteCobro: string; ` | Especifica el valor o tipo de ` pendienteCobro ` mediante ` string `. |
| 1613 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1621 | ` type DatosPorCabezasReporte = { ` | Declara un tipo con el nombre ` DatosPorCabezasReporte `. |
| 1625 | ` ventasAdministrativas: VentaPorCabezasReporte[]; ` | Especifica el valor o tipo de ` ventasAdministrativas ` mediante ` VentaPorCabezasReporte[] `. |
| 1629 | ` balancesVentasCabezasLoteV2: BalancePorCabezasReporte[]; ` | Especifica el valor o tipo de ` balancesVentasCabezasLoteV2 ` mediante ` BalancePorCabezasReporte[] `. |
| 1633 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1641 | `` const QUERY_CABEZAS_REPORTES = ` `` | Declara ` QUERY_CABEZAS_REPORTES ` y le asigna `` ` ``. |
| 1645 | ` query ReportesPorCabezas($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ReportesPorCabezas `. |
| 1649 | ` balancesVentasCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` balancesVentasCabezasLoteV2 ` y abre su selección de campos internos. |
| 1653 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 1657 | ` cantidadVendida ` | Solicita los campos GraphQL ` cantidadVendida ` para esta respuesta. |
| 1661 | ` totalVenta ` | Solicita los campos GraphQL ` totalVenta ` para esta respuesta. |
| 1665 | ` cobrado ` | Solicita los campos GraphQL ` cobrado ` para esta respuesta. |
| 1669 | ` pendienteCobro ` | Solicita los campos GraphQL ` pendienteCobro ` para esta respuesta. |
| 1673 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1681 | ` ventasAdministrativas { ` | Solicita el campo GraphQL ` ventasAdministrativas ` y abre su selección de campos internos. |
| 1685 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 1689 | ` numeroVenta ` | Solicita los campos GraphQL ` numeroVenta ` para esta respuesta. |
| 1693 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 1697 | ` estado ` | Solicita los campos GraphQL ` estado ` para esta respuesta. |
| 1701 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1705 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1709 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 1717 | ` function fechaLocalDeVenta(valor: string): string { ` | Declara una función con el nombre ` fechaLocalDeVenta `. |
| 1721 | ` const instante = new Date(valor); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` instante `. |
| 1729 | ` if (!Number.isFinite(instante.getTime())) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(instante.getTime())) `. |
| 1733 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1737 | ` "Fecha de venta inválida en el servidor." ` | Completa la declaración o expresión en ` fechaLocalDeVenta ` con el fragmento indicado. |
| 1741 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1745 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1753 | ` const partes = new Intl.DateTimeFormat("en-US", { ` | Invoca ` Intl.DateTimeFormat ` con los argumentos indicados y guarda el resultado en ` partes `. |
| 1757 | ` timeZone: "America/La_Paz", ` | Especifica el valor o tipo de ` timeZone ` mediante ` "America/La_Paz" `. |
| 1761 | ` year: "numeric", ` | Especifica el valor o tipo de ` year ` mediante ` "numeric" `. |
| 1765 | ` month: "2-digit", ` | Especifica el valor o tipo de ` month ` mediante ` "2-digit" `. |
| 1769 | ` day: "2-digit", ` | Especifica el valor o tipo de ` day ` mediante ` "2-digit" `. |
| 1773 | ` }).formatToParts(instante); ` | Invoca ` .formatToParts ` con los argumentos indicados. |
| 1781 | ` const dato = (tipo: string) => ` | Declara ` dato ` y le asigna ` (tipo: string) => `. |
| 1785 | ` partes.find((p) => p.type === tipo)?.value ?? ""; ` | Invoca ` partes.find ` con los argumentos indicados. |
| 1793 | `` return `${dato("year")}-${dato("month")}-${dato("day")}`; `` | Devuelve `` `${dato("year")}-${dato("month")}-${dato("day")}` `` al llamador. |
| 1797 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1805 | ` type VentaCabezasConciliada = { ` | Declara un tipo con el nombre ` VentaCabezasConciliada `. |
| 1809 | ` venta: VentaPorCabezasReporte; ` | Especifica el valor o tipo de ` venta ` mediante ` VentaPorCabezasReporte `. |
| 1813 | ` balance: BalancePorCabezasReporte; ` | Especifica el valor o tipo de ` balance ` mediante ` BalancePorCabezasReporte `. |
| 1817 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 1821 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 1829 | ` function conciliarVentasPorCabezas( ` | Declara una función con el nombre ` conciliarVentasPorCabezas `. |
| 1833 | ` datos: DatosPorCabezasReporte, ` | Especifica el valor o tipo de ` datos ` mediante ` DatosPorCabezasReporte `. |
| 1837 | ` desde: string, ` | Especifica el valor o tipo de ` desde ` mediante ` string `. |
| 1841 | ` hasta: string ` | Especifica el valor o tipo de ` hasta ` mediante ` string `. |
| 1845 | ` ): VentaCabezasConciliada[] { ` | Completa la declaración o expresión en ` conciliarVentasPorCabezas ` con el fragmento indicado. |
| 1849 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1853 | ` !Array.isArray(datos.ventasAdministrativas) \|\| ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 1857 | ` !Array.isArray(datos.balancesVentasCabezasLoteV2) ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 1861 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1865 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 1869 | ` "El historial de ventas por cabezas no es válido." ` | Completa la declaración o expresión en ` conciliarVentasPorCabezas ` con el fragmento indicado. |
| 1873 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1877 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1885 | ` const ventas = new Map( ` | Invoca ` Map ` con los argumentos indicados y guarda el resultado en ` ventas `. |
| 1889 | ` datos.ventasAdministrativas.map( ` | Transforma cada elemento mediante la función indicada. |
| 1893 | ` (venta) => [venta.id, venta] ` | Completa la declaración o expresión en ` conciliarVentasPorCabezas ` con el fragmento indicado. |
| 1897 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1901 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1909 | ` return datos.balancesVentasCabezasLoteV2.flatMap( ` | Devuelve ` datos.balancesVentasCabezasLoteV2.flatMap( ` al llamador. |
| 1913 | ` (balance) => { ` | Completa la declaración o expresión en ` conciliarVentasPorCabezas ` con el fragmento indicado. |
| 1917 | ` const venta = ventas.get(balance.ventaId); ` | Invoca ` ventas.get ` con los argumentos indicados y guarda el resultado en ` venta `. |
| 1925 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1929 | ` !venta \|\| ` | Completa la declaración o expresión en ` conciliarVentasPorCabezas ` con el fragmento indicado. |
| 1933 | ` venta.estado !== "CONFIRMADA" ` | Completa la declaración o expresión en ` conciliarVentasPorCabezas ` con el fragmento indicado. |
| 1937 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1941 | ` return []; ` | Devuelve ` [] ` al llamador. |
| 1945 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1953 | ` const fecha = fechaLocalDeVenta(venta.fecha); ` | Invoca ` fechaLocalDeVenta ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 1961 | ` if (fecha < desde \|\| fecha > hasta) { ` | Decide si ejecuta la rama según ` (fecha < desde \|\| fecha > hasta) `. |
| 1965 | ` return []; ` | Devuelve ` [] ` al llamador. |
| 1969 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1977 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1981 | ` !Number.isSafeInteger(balance.cantidadVendida) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 1985 | ` balance.cantidadVendida <= 0 \|\| ` | Completa la declaración o expresión en ` conciliarVentasPorCabezas ` con el fragmento indicado. |
| 1989 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1993 | ` balance.totalVenta, ` | Incluye ` balance.totalVenta ` en la lista de elementos, argumentos o campos actual. |
| 1997 | ` balance.cobrado, ` | Incluye ` balance.cobrado ` en la lista de elementos, argumentos o campos actual. |
| 2001 | ` balance.pendienteCobro, ` | Incluye ` balance.pendienteCobro ` en la lista de elementos, argumentos o campos actual. |
| 2005 | ` ].some( ` | Invoca ` .some ` con los argumentos indicados. |
| 2009 | ` (monto) => ` | Completa la declaración o expresión en ` conciliarVentasPorCabezas ` con el fragmento indicado. |
| 2013 | ` !Number.isFinite(Number(monto)) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 2017 | ` Number(monto) < 0 ` | Invoca ` Number ` con los argumentos indicados. |
| 2021 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 2025 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 2029 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 2033 | `` `Valores inválidos en la venta ${venta.numeroVenta}.` `` | Completa la declaración o expresión en ` conciliarVentasPorCabezas ` con el fragmento indicado. |
| 2037 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2041 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2049 | ` return [{ venta, balance, fecha }]; ` | Devuelve ` [{ venta, balance, fecha }] ` al llamador. |
| 2053 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2057 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2061 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2069 | ` // Historial real de cobros por cabezas. ` | Comentario que describe ` Historial real de cobros por cabezas. `. |
| 2073 | ` type CobroRealCabezasReporte = { ` | Declara un tipo con el nombre ` CobroRealCabezasReporte `. |
| 2077 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 2081 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 2085 | ` monto: string; ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 2089 | ` medio: string; ` | Especifica el valor o tipo de ` medio ` mediante ` string `. |
| 2093 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 2097 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 2105 | ` type HistorialCobrosCabezasReporte = { ` | Declara un tipo con el nombre ` HistorialCobrosCabezasReporte `. |
| 2109 | ` ventaId: string; ` | Especifica el valor o tipo de ` ventaId ` mediante ` string `. |
| 2113 | ` numeroVenta: string; ` | Especifica el valor o tipo de ` numeroVenta ` mediante ` string `. |
| 2117 | ` cobros: CobroRealCabezasReporte[]; ` | Especifica el valor o tipo de ` cobros ` mediante ` CobroRealCabezasReporte[] `. |
| 2121 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 2129 | `` const QUERY_HISTORIAL_COBROS_CABEZAS = ` `` | Declara ` QUERY_HISTORIAL_COBROS_CABEZAS ` y le asigna `` ` ``. |
| 2133 | ` query HistorialCobrosCabezas($ventaId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` HistorialCobrosCabezas `. |
| 2137 | ` historialVentaCabezasV2(ventaId: $ventaId) { ` | Solicita el campo GraphQL ` historialVentaCabezasV2 ` y abre su selección de campos internos. |
| 2141 | ` ventaId ` | Solicita los campos GraphQL ` ventaId ` para esta respuesta. |
| 2145 | ` numeroVenta ` | Solicita los campos GraphQL ` numeroVenta ` para esta respuesta. |
| 2149 | ` cobros { ` | Solicita el campo GraphQL ` cobros ` y abre su selección de campos internos. |
| 2153 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 2157 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 2161 | ` monto ` | Solicita los campos GraphQL ` monto ` para esta respuesta. |
| 2165 | ` medio ` | Solicita los campos GraphQL ` medio ` para esta respuesta. |
| 2169 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 2173 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2177 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2181 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2185 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 2193 | `` const QUERY_ALIMENTACION = ` `` | Declara ` QUERY_ALIMENTACION ` y le asigna `` ` ``. |
| 2197 | ` query($loteId: ID!) { ` | Invoca ` query ` con los argumentos indicados. |
| 2201 | ` consumosLoteV2(loteId: $loteId) { ` | Invoca ` consumosLoteV2 ` con los argumentos indicados. |
| 2205 | ` fecha ` | Completa la declaración o expresión en ` HistorialCobrosCabezasReporte ` con el fragmento indicado. |
| 2209 | ` alimentoNombre ` | Completa la declaración o expresión en ` HistorialCobrosCabezasReporte ` con el fragmento indicado. |
| 2213 | ` cantidadKg ` | Completa la declaración o expresión en ` HistorialCobrosCabezasReporte ` con el fragmento indicado. |
| 2217 | ` observacion ` | Completa la declaración o expresión en ` HistorialCobrosCabezasReporte ` con el fragmento indicado. |
| 2221 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2229 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 2237 | ` // ============================================ ` | Comentario o separador visual del código. |
| 2241 | ` // DETECTAR CONSULTAS DE CONTROL EN GRAPHQL ` | Comentario que describe ` DETECTAR CONSULTAS DE CONTROL EN GRAPHQL `. |
| 2245 | ` // ============================================ ` | Comentario o separador visual del código. |
| 2253 | ` type TipoGraphQL = { ` | Declara un tipo con el nombre ` TipoGraphQL `. |
| 2257 | ` kind: string; ` | Especifica el valor o tipo de ` kind ` mediante ` string `. |
| 2261 | ` name: string \| null; ` | Especifica el valor o tipo de ` name ` mediante ` string \| null `. |
| 2265 | ` ofType?: TipoGraphQL \| null; ` | Define la propiedad opcional ` ofType ` mediante ` TipoGraphQL \| null `. |
| 2269 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 2277 | ` type CampoGraphQL = { ` | Declara un tipo con el nombre ` CampoGraphQL `. |
| 2281 | ` name: string; ` | Especifica el valor o tipo de ` name ` mediante ` string `. |
| 2285 | ` type: TipoGraphQL; ` | Especifica el valor o tipo de ` type ` mediante ` TipoGraphQL `. |
| 2289 | ` args: { ` | Especifica el valor o tipo de ` args ` mediante ` { `. |
| 2293 | ` name: string; ` | Especifica el valor o tipo de ` name ` mediante ` string `. |
| 2297 | ` type: TipoGraphQL; ` | Especifica el valor o tipo de ` type ` mediante ` TipoGraphQL `. |
| 2301 | ` }[]; ` | Abre o cierra los delimitadores de la estructura. |
| 2305 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 2313 | `` const REFERENCIA_TIPO = ` `` | Declara ` REFERENCIA_TIPO ` y le asigna `` ` ``. |
| 2317 | ` kind ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2321 | ` name ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2325 | ` ofType { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2329 | ` kind ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2333 | ` name ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2337 | ` ofType { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2341 | ` kind ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2345 | ` name ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2349 | ` ofType { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2353 | ` kind ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2357 | ` name ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2361 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2365 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2369 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2373 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 2381 | `` const CONSULTA_ESQUEMA = ` `` | Declara ` CONSULTA_ESQUEMA ` y le asigna `` ` ``. |
| 2385 | ` query { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2389 | ` __schema { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2393 | ` queryType { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2397 | ` fields { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2401 | ` name ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2405 | ` args { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2409 | ` name ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2413 | ` type { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2417 | ` ${REFERENCIA_TIPO} ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2421 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2425 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2429 | ` type { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2433 | ` ${REFERENCIA_TIPO} ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2437 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2441 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2445 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2449 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2453 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2457 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 2465 | `` const CONSULTA_TIPO = ` `` | Declara ` CONSULTA_TIPO ` y le asigna `` ` ``. |
| 2469 | ` query($nombre: String!) { ` | Invoca ` query ` con los argumentos indicados. |
| 2473 | ` __type(name: $nombre) { ` | Invoca ` __type ` con los argumentos indicados. |
| 2477 | ` fields { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2481 | ` name ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2485 | ` args { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2489 | ` name ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2493 | ` type { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2497 | ` ${REFERENCIA_TIPO} ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2501 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2505 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2509 | ` type { ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2513 | ` ${REFERENCIA_TIPO} ` | Completa la declaración o expresión en ` CampoGraphQL ` con el fragmento indicado. |
| 2517 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2521 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2525 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2529 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2533 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 2541 | ` function tipoBase(tipo: TipoGraphQL): TipoGraphQL { ` | Declara una función con el nombre ` tipoBase `. |
| 2545 | ` let actual = tipo; ` | Declara ` actual ` y le asigna ` tipo `. |
| 2553 | ` while (actual.ofType) { ` | Repite mientras se cumpla ` (actual.ofType) `. |
| 2557 | ` actual = actual.ofType; ` | Asigna o pasa ` actual.ofType; ` al nombre ` actual `. |
| 2561 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2569 | ` return actual; ` | Devuelve ` actual ` al llamador. |
| 2573 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2581 | ` function tipoObligatorio(tipo: TipoGraphQL): boolean { ` | Declara una función con el nombre ` tipoObligatorio `. |
| 2585 | ` return tipo.kind === "NON_NULL"; ` | Devuelve ` tipo.kind === "NON_NULL" ` al llamador. |
| 2589 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2597 | ` function esCampoSimple(tipo: TipoGraphQL): boolean { ` | Declara una función con el nombre ` esCampoSimple `. |
| 2601 | ` return ["SCALAR", "ENUM"].includes( ` | Devuelve ` ["SCALAR", "ENUM"].includes( ` al llamador. |
| 2605 | ` tipoBase(tipo).kind ` | Invoca ` tipoBase ` con los argumentos indicados. |
| 2609 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2613 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2621 | ` async function consultarCamposTipo( ` | Declara una función con el nombre ` consultarCamposTipo `. |
| 2625 | ` nombre: string ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 2629 | ` ): Promise<CampoGraphQL[]> { ` | Completa la declaración o expresión en ` consultarCamposTipo ` con el fragmento indicado. |
| 2633 | ` const datos = await gql<{ ` | Declara ` datos ` y le asigna ` await gql<{ `. |
| 2637 | ` __type: { ` | Especifica el valor o tipo de ` __type ` mediante ` { `. |
| 2641 | ` fields: CampoGraphQL[] \| null; ` | Especifica el valor o tipo de ` fields ` mediante ` CampoGraphQL[] \| null `. |
| 2645 | ` } \| null; ` | Completa la declaración o expresión en ` consultarCamposTipo ` con el fragmento indicado. |
| 2649 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 2653 | ` CONSULTA_TIPO, ` | Incluye ` CONSULTA_TIPO ` en la lista de elementos, argumentos o campos actual. |
| 2657 | ` { nombre } ` | Completa la declaración o expresión en ` consultarCamposTipo ` con el fragmento indicado. |
| 2661 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2669 | ` if (!datos.__type?.fields) { ` | Decide si ejecuta la rama según ` (!datos.__type?.fields) `. |
| 2673 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 2677 | `` `No fue posible consultar los campos de ${nombre}.` `` | Completa la declaración o expresión en ` consultarCamposTipo ` con el fragmento indicado. |
| 2681 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2685 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2693 | ` return datos.__type.fields; ` | Devuelve ` datos.__type.fields ` al llamador. |
| 2697 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2705 | ` async function seleccionTipo( ` | Declara una función con el nombre ` seleccionTipo `. |
| 2709 | ` nombre: string, ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 2713 | ` profundidad: number ` | Especifica el valor o tipo de ` profundidad ` mediante ` number `. |
| 2717 | ` ): Promise<string> { ` | Completa la declaración o expresión en ` seleccionTipo ` con el fragmento indicado. |
| 2721 | ` const campos = await consultarCamposTipo(nombre); ` | Invoca ` consultarCamposTipo ` con los argumentos indicados y guarda el resultado en ` campos `. |
| 2729 | ` const sinArgumentos = campos.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` sinArgumentos `. |
| 2733 | ` (campo) => ` | Completa la declaración o expresión en ` seleccionTipo ` con el fragmento indicado. |
| 2737 | ` !campo.name.startsWith("__") && ` | Invoca ` campo.name.startsWith ` con los argumentos indicados. |
| 2741 | ` !campo.args.some((arg) => ` | Invoca ` campo.args.some ` con los argumentos indicados. |
| 2745 | ` tipoObligatorio(arg.type) ` | Invoca ` tipoObligatorio ` con los argumentos indicados. |
| 2749 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 2753 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2761 | ` const simples = sinArgumentos ` | Declara ` simples ` y le asigna ` sinArgumentos `. |
| 2765 | ` .filter((campo) => ` | Filtra los resultados con los criterios indicados. |
| 2769 | ` esCampoSimple(campo.type) ` | Invoca ` esCampoSimple ` con los argumentos indicados. |
| 2773 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 2777 | ` .slice(0, 24) ` | Invoca ` .slice ` con los argumentos indicados. |
| 2781 | ` .map((campo) => campo.name); ` | Transforma cada elemento mediante la función indicada. |
| 2789 | ` const partes = [...simples]; ` | Declara ` partes ` y le asigna ` [...simples] `. |
| 2797 | ` if (profundidad > 0) { ` | Decide si ejecuta la rama según ` (profundidad > 0) `. |
| 2801 | ` const anidados = sinArgumentos ` | Declara ` anidados ` y le asigna ` sinArgumentos `. |
| 2805 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 2809 | ` (campo) => ` | Completa la declaración o expresión en ` seleccionTipo ` con el fragmento indicado. |
| 2813 | ` tipoBase(campo.type).kind === "OBJECT" && ` | Invoca ` tipoBase ` con los argumentos indicados. |
| 2817 | ` /registros\|historial\|bajas\|mortalidad\|tratamientos\|conversiones\|detalles\|items\|resultados/i.test( ` | Invoca ` i.test ` con los argumentos indicados. |
| 2821 | ` campo.name ` | Completa la declaración o expresión en ` seleccionTipo ` con el fragmento indicado. |
| 2825 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 2829 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 2833 | ` .slice(0, 2); ` | Invoca ` .slice ` con los argumentos indicados. |
| 2841 | ` for (const campo of anidados) { ` | Recorre los elementos según ` (const campo of anidados) `. |
| 2845 | ` const tipo = tipoBase(campo.type).name; ` | Invoca ` tipoBase ` con los argumentos indicados y guarda el resultado en ` tipo `. |
| 2853 | ` if (!tipo) continue; ` | Decide si ejecuta la rama según ` (!tipo) continue; `. |
| 2861 | ` const seleccion = await seleccionTipo( ` | Invoca ` seleccionTipo ` con los argumentos indicados y guarda el resultado en ` seleccion `. |
| 2865 | ` tipo, ` | Incluye ` tipo ` en la lista de elementos, argumentos o campos actual. |
| 2869 | ` profundidad - 1 ` | Completa la declaración o expresión en ` seleccionTipo ` con el fragmento indicado. |
| 2873 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2881 | ` if (seleccion !== "{ __typename }") { ` | Decide si ejecuta la rama según ` (seleccion !== "{ __typename }") `. |
| 2885 | ` partes.push( ` | Invoca ` partes.push ` con los argumentos indicados. |
| 2889 | `` `${campo.name} ${seleccion}` `` | Completa la declaración o expresión en ` seleccionTipo ` con el fragmento indicado. |
| 2893 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 2897 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2901 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2905 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2913 | ` return partes.length ` | Devuelve ` partes.length ` al llamador. |
| 2917 | `` ? `{ ${partes.join(" ")} }` `` | Invoca ` partes.join ` con los argumentos indicados. |
| 2921 | ` : "{ __typename }"; ` | Continúa la expresión con ` : "{ __typename }"; `. |
| 2925 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 2933 | ` function argumentoConsulta( ` | Declara una función con el nombre ` argumentoConsulta `. |
| 2937 | ` campo: CampoGraphQL, ` | Especifica el valor o tipo de ` campo ` mediante ` CampoGraphQL `. |
| 2941 | ` loteId: number ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 2945 | ` ): string \| null { ` | Completa la declaración o expresión en ` argumentoConsulta ` con el fragmento indicado. |
| 2949 | ` const opciones: string[] = []; ` | Declara ` opciones ` y le asigna ` [] `. |
| 2953 | ` let tieneLote = false; ` | Declara ` tieneLote ` y le asigna ` false `. |
| 2961 | ` for (const argumento of campo.args) { ` | Recorre los elementos según ` (const argumento of campo.args) `. |
| 2965 | ` const nombre = argumento.name; ` | Declara ` nombre ` y le asigna ` argumento.name `. |
| 2973 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 2977 | ` /^(loteId\|idLote\|lote_id\|id_lote)$/i.test(nombre) ` | Invoca ` i.test ` con los argumentos indicados. |
| 2981 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 2985 | ` const clase = tipoBase( ` | Invoca ` tipoBase ` con los argumentos indicados y guarda el resultado en ` clase `. |
| 2989 | ` argumento.type ` | Completa la declaración o expresión en ` argumentoConsulta ` con el fragmento indicado. |
| 2993 | ` ).name; ` | Completa la declaración o expresión en ` argumentoConsulta ` con el fragmento indicado. |
| 3001 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 3005 | ` !clase \|\| ` | Completa la declaración o expresión en ` argumentoConsulta ` con el fragmento indicado. |
| 3009 | ` !["ID", "Int"].includes(clase) ` | Invoca ` .includes ` con los argumentos indicados. |
| 3013 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 3017 | ` return null; ` | Devuelve ` null ` al llamador. |
| 3021 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3029 | `` opciones.push(`${nombre}: ${loteId}`); `` | Invoca ` opciones.push ` con los argumentos indicados. |
| 3033 | ` tieneLote = true; ` | Asigna o pasa ` true; ` al nombre ` tieneLote `. |
| 3037 | ` } else if ( ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 3041 | ` /^(fechaInicio\|desde\|inicio\|fechaDesde\|fecha_inicial)$/i.test( ` | Invoca ` i.test ` con los argumentos indicados. |
| 3045 | ` nombre ` | Completa la declaración o expresión en ` argumentoConsulta ` con el fragmento indicado. |
| 3049 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 3053 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 3057 | ` opciones.push( ` | Invoca ` opciones.push ` con los argumentos indicados. |
| 3061 | `` `${nombre}: "${FECHA_INICIAL}"` `` | Completa la declaración o expresión en ` argumentoConsulta ` con el fragmento indicado. |
| 3065 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 3069 | ` } else if ( ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 3073 | ` /^(fechaFin\|hasta\|fin\|fechaHasta\|fecha_final)$/i.test( ` | Invoca ` i.test ` con los argumentos indicados. |
| 3077 | ` nombre ` | Completa la declaración o expresión en ` argumentoConsulta ` con el fragmento indicado. |
| 3081 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 3085 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 3089 | ` opciones.push( ` | Invoca ` opciones.push ` con los argumentos indicados. |
| 3093 | `` `${nombre}: "${hoyBolivia()}"` `` | Invoca ` hoyBolivia ` con los argumentos indicados. |
| 3097 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 3101 | ` } else if ( ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 3105 | ` tipoObligatorio(argumento.type) ` | Invoca ` tipoObligatorio ` con los argumentos indicados. |
| 3109 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 3113 | ` // Evitamos consultas que exigen una fecha ` | Comentario que describe ` Evitamos consultas que exigen una fecha `. |
| 3117 | ` // individual u otro filtro obligatorio. ` | Comentario que describe ` individual u otro filtro obligatorio. `. |
| 3121 | ` return null; ` | Devuelve ` null ` al llamador. |
| 3125 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3129 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3137 | ` return tieneLote ` | Devuelve ` tieneLote ` al llamador. |
| 3141 | ` ? opciones.join(", ") ` | Invoca ` opciones.join ` con los argumentos indicados. |
| 3145 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 3149 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3157 | ` function textoDato(valor: unknown): string { ` | Declara una función con el nombre ` textoDato `. |
| 3161 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 3165 | ` valor === null \|\| ` | Completa la declaración o expresión en ` textoDato ` con el fragmento indicado. |
| 3169 | ` valor === undefined ` | Completa la declaración o expresión en ` textoDato ` con el fragmento indicado. |
| 3173 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 3177 | ` return ""; ` | Devuelve ` "" ` al llamador. |
| 3181 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3189 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 3193 | ` typeof valor === "string" \|\| ` | Completa la declaración o expresión en ` textoDato ` con el fragmento indicado. |
| 3197 | ` typeof valor === "number" \|\| ` | Completa la declaración o expresión en ` textoDato ` con el fragmento indicado. |
| 3201 | ` typeof valor === "boolean" ` | Completa la declaración o expresión en ` textoDato ` con el fragmento indicado. |
| 3205 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 3209 | ` return String(valor); ` | Devuelve ` String(valor) ` al llamador. |
| 3213 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3221 | ` return JSON.stringify(valor); ` | Devuelve ` JSON.stringify(valor) ` al llamador. |
| 3225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3233 | ` function esObjeto( ` | Declara una función con el nombre ` esObjeto `. |
| 3237 | ` valor: unknown ` | Especifica el valor o tipo de ` valor ` mediante ` unknown `. |
| 3241 | ` ): valor is Record<string, unknown> { ` | Completa la declaración o expresión en ` esObjeto ` con el fragmento indicado. |
| 3245 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 3249 | ` typeof valor === "object" && ` | Completa la declaración o expresión en ` esObjeto ` con el fragmento indicado. |
| 3253 | ` valor !== null && ` | Completa la declaración o expresión en ` esObjeto ` con el fragmento indicado. |
| 3257 | ` !Array.isArray(valor) ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 3261 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 3265 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3273 | ` // ============================================ ` | Comentario o separador visual del código. |
| 3277 | ` // CONVERTIR HISTORIAL REAL A TABLA ` | Comentario que describe ` CONVERTIR HISTORIAL REAL A TABLA `. |
| 3281 | ` // ============================================ ` | Comentario o separador visual del código. |
| 3289 | ` function convertirRegistros( ` | Declara una función con el nombre ` convertirRegistros `. |
| 3293 | ` valor: unknown, ` | Especifica el valor o tipo de ` valor ` mediante ` unknown `. |
| 3297 | ` titulo: string ` | Especifica el valor o tipo de ` titulo ` mediante ` string `. |
| 3301 | ` ): Tabla { ` | Completa la declaración o expresión en ` convertirRegistros ` con el fragmento indicado. |
| 3305 | ` let registros: unknown[]; ` | Declara ` registros ` con el tipo o valor que sigue. |
| 3313 | ` if (Array.isArray(valor)) { ` | Decide si ejecuta la rama según ` (Array.isArray(valor)) `. |
| 3317 | ` registros = valor; ` | Asigna o pasa ` valor; ` al nombre ` registros `. |
| 3321 | ` } else if (esObjeto(valor)) { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 3325 | ` const lista = Object.entries(valor).find( ` | Invoca ` Object.entries ` con los argumentos indicados y guarda el resultado en ` lista `. |
| 3329 | ` ([nombre, dato]) => ` | Completa la declaración o expresión en ` convertirRegistros ` con el fragmento indicado. |
| 3333 | ` Array.isArray(dato) && ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 3337 | ` /registros\|historial\|bajas\|mortalidades\|tratamientos\|conversiones\|items\|resultados/i.test( ` | Invoca ` i.test ` con los argumentos indicados. |
| 3341 | ` nombre ` | Completa la declaración o expresión en ` convertirRegistros ` con el fragmento indicado. |
| 3345 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 3349 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 3357 | ` if (!lista) { ` | Decide si ejecuta la rama según ` (!lista) `. |
| 3361 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 3365 | `` `La consulta de ${titulo} no expone un historial para exportar.` `` | Completa la declaración o expresión en ` convertirRegistros ` con el fragmento indicado. |
| 3369 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 3373 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3381 | ` registros = lista[1] as unknown[]; ` | Asigna o pasa ` lista[1] as unknown[]; ` al nombre ` registros `. |
| 3385 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 3389 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 3393 | `` `La consulta de ${titulo} no devolvió una lista de registros.` `` | Completa la declaración o expresión en ` convertirRegistros ` con el fragmento indicado. |
| 3397 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 3401 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3409 | ` const objetos = registros.filter(esObjeto); ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` objetos `. |
| 3417 | ` if (objetos.length !== registros.length) { ` | Decide si ejecuta la rama según ` (objetos.length !== registros.length) `. |
| 3421 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 3425 | `` `Los registros de ${titulo} no tienen el formato esperado.` `` | Completa la declaración o expresión en ` convertirRegistros ` con el fragmento indicado. |
| 3429 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 3433 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3441 | ` const columnas = Array.from( ` | Invoca ` Array.from ` con los argumentos indicados y guarda el resultado en ` columnas `. |
| 3445 | ` new Set( ` | Invoca ` Set ` con los argumentos indicados. |
| 3449 | ` objetos.flatMap((item) => ` | Invoca ` objetos.flatMap ` con los argumentos indicados. |
| 3453 | ` Object.keys(item).filter( ` | Invoca ` Object.keys ` con los argumentos indicados. |
| 3457 | ` (clave) => ` | Completa la declaración o expresión en ` convertirRegistros ` con el fragmento indicado. |
| 3461 | ` !clave.startsWith("__") && ` | Invoca ` clave.startsWith ` con los argumentos indicados. |
| 3465 | ` !esObjeto(item[clave]) && ` | Invoca ` esObjeto ` con los argumentos indicados. |
| 3469 | ` !Array.isArray(item[clave]) ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 3473 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 3477 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 3481 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 3485 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 3493 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 3497 | ` registros.length > 0 && ` | Completa la declaración o expresión en ` convertirRegistros ` con el fragmento indicado. |
| 3501 | ` columnas.length === 0 ` | Completa la declaración o expresión en ` convertirRegistros ` con el fragmento indicado. |
| 3505 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 3509 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 3513 | `` `El historial de ${titulo} no contiene campos exportables.` `` | Completa la declaración o expresión en ` convertirRegistros ` con el fragmento indicado. |
| 3517 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 3521 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3529 | ` return { ` | Devuelve ` { ` al llamador. |
| 3533 | `` titulo: `${titulo} del lote`, `` | Especifica el valor o tipo de ` titulo ` mediante `` `${titulo} del lote` ``. |
| 3537 | ` columnas: columnas.length ` | Especifica el valor o tipo de ` columnas ` mediante ` columnas.length `. |
| 3541 | ` ? columnas.map((clave) => ` | Transforma cada elemento mediante la función indicada. |
| 3545 | ` clave.replace( ` | Invoca ` clave.replace ` con los argumentos indicados. |
| 3549 | ` /([a-z])([A-Z])/g, ` | Incluye ` /([a-z])([A-Z])/g ` en la lista de elementos, argumentos o campos actual. |
| 3553 | ` "$1 $2" ` | Completa la declaración o expresión en ` convertirRegistros ` con el fragmento indicado. |
| 3557 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 3561 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 3565 | ` : ["Registros"], ` | Continúa la expresión con ` : ["Registros"], `. |
| 3569 | ` filas: objetos.map((objeto) => ` | Especifica el valor o tipo de ` filas ` mediante ` objetos.map((objeto) => `. |
| 3573 | ` columnas.map((clave) => ` | Transforma cada elemento mediante la función indicada. |
| 3577 | ` textoDato(objeto[clave]) ` | Invoca ` textoDato ` con los argumentos indicados. |
| 3581 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 3585 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 3589 | ` nota: ` | Especifica el valor o tipo de ` nota ` con el contenido que sigue. |
| 3593 | ` "Solo se incluyen datos devueltos por el sistema para este lote.", ` | Incluye ` "Solo se incluyen datos devueltos por el sistema para este lote." ` en la lista de elementos, argumentos o campos actual. |
| 3597 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 3601 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3609 | ` // ============================================ ` | Comentario o separador visual del código. |
| 3613 | ` // REPORTES DE MORTALIDAD, CONVERSIÓN Y TRATAMIENTOS ` | Comentario que describe ` REPORTES DE MORTALIDAD, CONVERSIÓN Y TRATAMIENTOS `. |
| 3617 | ` // ============================================ ` | Comentario o separador visual del código. |
| 3625 | ` async function reporteDinamico( ` | Declara una función con el nombre ` reporteDinamico `. |
| 3629 | ` tipo: ` | Especifica el valor o tipo de ` tipo ` con el contenido que sigue. |
| 3633 | ` \| "mortalidad" ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3637 | ` \| "conversion" ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3641 | ` \| "tratamientos", ` | Incluye ` \| "tratamientos" ` en la lista de elementos, argumentos o campos actual. |
| 3645 | ` loteId: number ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 3649 | ` ): Promise<Tabla> { ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3653 | ` const nombres: Record< ` | Declara ` nombres ` con el tipo o valor que sigue. |
| 3657 | ` typeof tipo, ` | Incluye ` typeof tipo ` en la lista de elementos, argumentos o campos actual. |
| 3661 | ` string ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3665 | ` > = { ` | Abre o cierra los delimitadores de la estructura. |
| 3669 | ` mortalidad: "Mortalidad", ` | Especifica el valor o tipo de ` mortalidad ` mediante ` "Mortalidad" `. |
| 3673 | ` conversion: "Conversión", ` | Especifica el valor o tipo de ` conversion ` mediante ` "Conversión" `. |
| 3677 | ` tratamientos: "Tratamientos", ` | Especifica el valor o tipo de ` tratamientos ` mediante ` "Tratamientos" `. |
| 3681 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 3689 | ` // Consultar los historiales correctos del lote. ` | Comentario que describe ` Consultar los historiales correctos del lote. `. |
| 3693 | ` const campoCorrecto = ` | Declara ` campoCorrecto ` con el tipo o valor que sigue. |
| 3697 | ` tipo === "mortalidad" ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3701 | ` ? "bajasMortalidadLoteV2" ` | Continúa la expresión con ` ? "bajasMortalidadLoteV2" `. |
| 3705 | ` : tipo === "conversion" ` | Continúa la expresión con ` : tipo === "conversion" `. |
| 3709 | ` ? "conversionesLoteV2" ` | Continúa la expresión con ` ? "conversionesLoteV2" `. |
| 3713 | ` : "tratamientosLoteV2"; ` | Continúa la expresión con ` : "tratamientosLoteV2"; `. |
| 3721 | ` const datos = await gql<{ ` | Declara ` datos ` y le asigna ` await gql<{ `. |
| 3725 | ` __schema: { ` | Especifica el valor o tipo de ` __schema ` mediante ` { `. |
| 3729 | ` queryType: { ` | Especifica el valor o tipo de ` queryType ` mediante ` { `. |
| 3733 | ` fields: CampoGraphQL[]; ` | Especifica el valor o tipo de ` fields ` mediante ` CampoGraphQL[] `. |
| 3737 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 3741 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 3745 | ` }>(CONSULTA_ESQUEMA); ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3753 | ` const candidatos = ` | Declara ` candidatos ` con el tipo o valor que sigue. |
| 3757 | ` datos.__schema.queryType.fields ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3761 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 3765 | ` (campo) => ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3769 | ` campo.name === campoCorrecto && ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3773 | ` argumentoConsulta( ` | Invoca ` argumentoConsulta ` con los argumentos indicados. |
| 3777 | ` campo, ` | Incluye ` campo ` en la lista de elementos, argumentos o campos actual. |
| 3781 | ` loteId ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3785 | ` ) !== null && ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3789 | ` tipoBase(campo.type).kind === ` | Invoca ` tipoBase ` con los argumentos indicados. |
| 3793 | ` "OBJECT" ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3797 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 3801 | ` .sort((a, b) => { ` | Ordena la colección de acuerdo con el criterio indicado. |
| 3805 | ` const puntuacion = ( ` | Declara ` puntuacion ` y le asigna ` ( `. |
| 3809 | ` campo: CampoGraphQL ` | Especifica el valor o tipo de ` campo ` mediante ` CampoGraphQL `. |
| 3813 | ` ) => ` | Abre o cierra los delimitadores de la estructura. |
| 3817 | ` (/(historial\|registros\|lista)/i.test( ` | Invoca ` i.test ` con los argumentos indicados. |
| 3821 | ` campo.name ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3825 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 3829 | ` ? 4 ` | Continúa la expresión con ` ? 4 `. |
| 3833 | ` : 0) + ` | Continúa la expresión con ` : 0) + `. |
| 3837 | ` (/lote/i.test(campo.name) ` | Invoca ` i.test ` con los argumentos indicados. |
| 3841 | ` ? 2 ` | Continúa la expresión con ` ? 2 `. |
| 3845 | ` : 0) + ` | Continúa la expresión con ` : 0) + `. |
| 3849 | ` (campo.type.kind === "LIST" \|\| ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3853 | ` campo.type.ofType?.kind === "LIST" ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3857 | ` ? 3 ` | Continúa la expresión con ` ? 3 `. |
| 3861 | ` : 0); ` | Continúa la expresión con ` : 0); `. |
| 3869 | ` return puntuacion(b) - puntuacion(a); ` | Devuelve ` puntuacion(b) - puntuacion(a) ` al llamador. |
| 3873 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 3881 | ` if (!candidatos.length) { ` | Decide si ejecuta la rama según ` (!candidatos.length) `. |
| 3885 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 3889 | `` `El backend no expone una consulta de historial de ${nombres[tipo]} filtrada por lote. No se puede exportar todavía.` `` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3893 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 3897 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 3905 | ` const errores: string[] = []; ` | Declara ` errores ` y le asigna ` [] `. |
| 3913 | ` for (const campo of candidatos) { ` | Recorre los elementos según ` (const campo of candidatos) `. |
| 3917 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 3921 | ` const tipoRetorno = tipoBase( ` | Invoca ` tipoBase ` con los argumentos indicados y guarda el resultado en ` tipoRetorno `. |
| 3925 | ` campo.type ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3929 | ` ).name; ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3937 | ` if (!tipoRetorno) continue; ` | Decide si ejecuta la rama según ` (!tipoRetorno) continue; `. |
| 3945 | ` const seleccion = await seleccionTipo( ` | Invoca ` seleccionTipo ` con los argumentos indicados y guarda el resultado en ` seleccion `. |
| 3949 | ` tipoRetorno, ` | Incluye ` tipoRetorno ` en la lista de elementos, argumentos o campos actual. |
| 3953 | ` 1 ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3957 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 3965 | ` const argumentos = argumentoConsulta( ` | Invoca ` argumentoConsulta ` con los argumentos indicados y guarda el resultado en ` argumentos `. |
| 3969 | ` campo, ` | Incluye ` campo ` en la lista de elementos, argumentos o campos actual. |
| 3973 | ` loteId ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 3977 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 3985 | ` if (argumentos === null) continue; ` | Decide si ejecuta la rama según ` (argumentos === null) continue; `. |
| 3993 | `` const consulta = ` `` | Declara ` consulta ` y le asigna `` ` ``. |
| 3997 | ` query { ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 4001 | ` registrosInforme: ${campo.name}( ` | Especifica el valor o tipo de ` registrosInforme ` mediante ` ${campo.name}( `. |
| 4005 | ` ${argumentos} ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 4009 | ` ) ${seleccion} ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 4013 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 4017 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 4025 | ` const resultado = await gql<{ ` | Declara ` resultado ` y le asigna ` await gql<{ `. |
| 4029 | ` registrosInforme: unknown; ` | Especifica el valor o tipo de ` registrosInforme ` mediante ` unknown `. |
| 4033 | ` }>(consulta); ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 4041 | ` return convertirRegistros( ` | Devuelve ` convertirRegistros( ` al llamador. |
| 4045 | ` resultado.registrosInforme, ` | Incluye ` resultado.registrosInforme ` en la lista de elementos, argumentos o campos actual. |
| 4049 | ` nombres[tipo] ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 4053 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4057 | ` } catch (error) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 4061 | ` errores.push( ` | Invoca ` errores.push ` con los argumentos indicados. |
| 4065 | ` error instanceof Error ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 4069 | ` ? error.message ` | Continúa la expresión con ` ? error.message `. |
| 4073 | ` : "Consulta incompatible." ` | Continúa la expresión con ` : "Consulta incompatible." `. |
| 4077 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4081 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 4085 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 4093 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 4097 | `` `No se pudo exportar ${nombres[tipo]}: ${ `` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 4101 | ` errores[0] ?? ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 4105 | ` "No hay consultas compatibles." ` | Completa la declaración o expresión en ` reporteDinamico ` con el fragmento indicado. |
| 4109 | `` }` `` | Abre o cierra los delimitadores de la estructura. |
| 4113 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4117 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 4125 | ` // ============================================ ` | Comentario o separador visual del código. |
| 4129 | ` // GENERAR OTROS REPORTES EXISTENTES ` | Comentario que describe ` GENERAR OTROS REPORTES EXISTENTES `. |
| 4133 | ` // ============================================ ` | Comentario o separador visual del código. |
| 4145 | ` // ============================================ ` | Comentario o separador visual del código. |
| 4149 | ` // MORTALIDAD: BAJAS INDIVIDUALES Y POR CABEZAS ` | Comentario que describe ` MORTALIDAD: BAJAS INDIVIDUALES Y POR CABEZAS `. |
| 4153 | ` // ============================================ ` | Comentario o separador visual del código. |
| 4161 | ` type MovimientoMortalidadCabezasV2 = { ` | Declara un tipo con el nombre ` MovimientoMortalidadCabezasV2 `. |
| 4165 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 4169 | ` tipo: string; ` | Especifica el valor o tipo de ` tipo ` mediante ` string `. |
| 4173 | ` cantidad: number; ` | Especifica el valor o tipo de ` cantidad ` mediante ` number `. |
| 4177 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 4181 | ` causa: string; ` | Especifica el valor o tipo de ` causa ` mediante ` string `. |
| 4185 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 4189 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 4197 | `` const QUERY_MOVIMIENTOS_MORTALIDAD_CABEZAS = ` `` | Declara ` QUERY_MOVIMIENTOS_MORTALIDAD_CABEZAS ` y le asigna `` ` ``. |
| 4201 | ` query MortalidadPorCabezas($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` MortalidadPorCabezas `. |
| 4205 | ` movimientosCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` movimientosCabezasLoteV2 ` y abre su selección de campos internos. |
| 4209 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 4213 | ` tipo ` | Solicita los campos GraphQL ` tipo ` para esta respuesta. |
| 4217 | ` cantidad ` | Solicita los campos GraphQL ` cantidad ` para esta respuesta. |
| 4221 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 4225 | ` causa ` | Solicita los campos GraphQL ` causa ` para esta respuesta. |
| 4229 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 4233 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 4237 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 4241 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 4249 | ` async function prepararMortalidadConCabezas( ` | Declara una función con el nombre ` prepararMortalidadConCabezas `. |
| 4253 | ` loteId: number ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 4257 | ` ): Promise<Tabla> { ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4261 | ` const [individuales, grupales] = await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados y guarda el resultado en ` [individuales, grupales] `. |
| 4265 | ` reporteDinamico("mortalidad", loteId), ` | Invoca ` reporteDinamico ` con los argumentos indicados. |
| 4273 | ` gql<{ ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4277 | ` movimientosCabezasLoteV2: ` | Especifica el valor o tipo de ` movimientosCabezasLoteV2 ` con el contenido que sigue. |
| 4281 | ` MovimientoMortalidadCabezasV2[]; ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4285 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 4289 | ` QUERY_MOVIMIENTOS_MORTALIDAD_CABEZAS, ` | Incluye ` QUERY_MOVIMIENTOS_MORTALIDAD_CABEZAS ` en la lista de elementos, argumentos o campos actual. |
| 4293 | ` { loteId: String(loteId) } ` | Invoca ` String ` con los argumentos indicados. |
| 4297 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 4301 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 4309 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 4313 | ` !Array.isArray( ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 4317 | ` grupales.movimientosCabezasLoteV2 ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4321 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 4325 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 4329 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 4333 | ` "No se obtuvo el historial de movimientos por cabezas." ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4337 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4341 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 4349 | ` // Identificar las columnas del historial individual. ` | Comentario que describe ` Identificar las columnas del historial individual. `. |
| 4353 | ` const nombres = individuales.columnas.map( ` | Transforma cada elemento mediante la función indicada y guarda el resultado en ` nombres `. |
| 4357 | ` (nombre) => ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4361 | ` nombre ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4365 | ` .toLowerCase() ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 4369 | ` .normalize("NFD") ` | Invoca ` .normalize ` con los argumentos indicados. |
| 4373 | ` .replace(/[\u0300-\u036f]/g, "") ` | Invoca ` .replace ` con los argumentos indicados. |
| 4377 | ` .replace(/[^a-z0-9]/g, "") ` | Invoca ` .replace ` con los argumentos indicados. |
| 4381 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4389 | ` const dato = ( ` | Declara ` dato ` y le asigna ` ( `. |
| 4393 | ` fila: string[], ` | Especifica el valor o tipo de ` fila ` mediante ` string[] `. |
| 4397 | ` ...campos: string[] ` | Especifica el valor o tipo de ` ...campos ` mediante ` string[] `. |
| 4401 | ` ): string => { ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4405 | ` const posicion = nombres.findIndex( ` | Invoca ` nombres.findIndex ` con los argumentos indicados y guarda el resultado en ` posicion `. |
| 4409 | ` (nombre) => campos.includes(nombre) ` | Invoca ` campos.includes ` con los argumentos indicados. |
| 4413 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4421 | ` return posicion === -1 ` | Devuelve ` posicion === -1 ` al llamador. |
| 4425 | ` ? "" ` | Continúa la expresión con ` ? "" `. |
| 4429 | ` : fila[posicion] ?? ""; ` | Continúa la expresión con ` : fila[posicion] ?? ""; `. |
| 4433 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 4441 | ` const hasta = hoyBolivia(); ` | Invoca ` hoyBolivia ` con los argumentos indicados y guarda el resultado en ` hasta `. |
| 4449 | ` // ========================================== ` | Comentario o separador visual del código. |
| 4453 | ` // BAJAS DE BOVINOS CON FICHA INDIVIDUAL ` | Comentario que describe ` BAJAS DE BOVINOS CON FICHA INDIVIDUAL `. |
| 4457 | ` // ========================================== ` | Comentario o separador visual del código. |
| 4465 | ` const filasIndividuales = individuales.filas ` | Declara ` filasIndividuales ` y le asigna ` individuales.filas `. |
| 4469 | ` .map((fila) => { ` | Transforma cada elemento mediante la función indicada. |
| 4473 | ` const fecha = dato( ` | Invoca ` dato ` con los argumentos indicados y guarda el resultado en ` fecha `. |
| 4477 | ` fila, ` | Incluye ` fila ` en la lista de elementos, argumentos o campos actual. |
| 4481 | ` "fecha", ` | Incluye ` "fecha" ` en la lista de elementos, argumentos o campos actual. |
| 4485 | ` "fechabaja" ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4489 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4497 | ` if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) { ` | Decide si ejecuta la rama según ` (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) `. |
| 4501 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 4505 | ` "Una baja individual no tiene fecha válida." ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4509 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4513 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 4521 | ` const identificador = dato(fila, "id"); ` | Invoca ` dato ` con los argumentos indicados y guarda el resultado en ` identificador `. |
| 4529 | ` const codigo = dato( ` | Invoca ` dato ` con los argumentos indicados y guarda el resultado en ` codigo `. |
| 4533 | ` fila, ` | Incluye ` fila ` en la lista de elementos, argumentos o campos actual. |
| 4537 | ` "ganadocodigo", ` | Incluye ` "ganadocodigo" ` en la lista de elementos, argumentos o campos actual. |
| 4541 | ` "codigoganado", ` | Incluye ` "codigoganado" ` en la lista de elementos, argumentos o campos actual. |
| 4545 | ` "codigo" ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4549 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4557 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 4561 | ` fecha, ` | Incluye ` fecha ` en la lista de elementos, argumentos o campos actual. |
| 4565 | ` "Baja individual", ` | Incluye ` "Baja individual" ` en la lista de elementos, argumentos o campos actual. |
| 4569 | ` "1", ` | Incluye ` "1" ` en la lista de elementos, argumentos o campos actual. |
| 4573 | ` codigo \|\| ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4577 | ` (identificador ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4581 | `` ? `Baja #${identificador}` `` | Continúa la expresión con `` ? `Baja #${identificador}` ``. |
| 4585 | ` : "Sin referencia"), ` | Continúa la expresión con ` : "Sin referencia"), `. |
| 4589 | ` dato(fila, "causa", "motivo") \|\| ` | Invoca ` dato ` con los argumentos indicados. |
| 4593 | ` "No disponible", ` | Incluye ` "No disponible" ` en la lista de elementos, argumentos o campos actual. |
| 4597 | ` dato( ` | Invoca ` dato ` con los argumentos indicados. |
| 4601 | ` fila, ` | Incluye ` fila ` en la lista de elementos, argumentos o campos actual. |
| 4605 | ` "observacion", ` | Incluye ` "observacion" ` en la lista de elementos, argumentos o campos actual. |
| 4609 | ` "observaciones" ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4613 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 4617 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 4621 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 4625 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 4629 | ` (fila) => ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4633 | ` fila[0] >= FECHA_INICIAL && ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4637 | ` fila[0] <= hasta ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4641 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4649 | ` // ========================================== ` | Comentario o separador visual del código. |
| 4653 | ` // BAJAS REGISTRADAS POR CANTIDAD DE CABEZAS ` | Comentario que describe ` BAJAS REGISTRADAS POR CANTIDAD DE CABEZAS `. |
| 4657 | ` // ========================================== ` | Comentario o separador visual del código. |
| 4665 | ` const idsVistos = new Set<string>(); ` | Declara ` idsVistos ` y le asigna ` new Set<string>() `. |
| 4673 | ` const filasCabezas = ` | Declara ` filasCabezas ` con el tipo o valor que sigue. |
| 4677 | ` grupales.movimientosCabezasLoteV2 ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4681 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 4685 | ` (movimiento) => ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4689 | ` movimiento.tipo === "BAJA" ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4693 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 4697 | ` .map((movimiento) => { ` | Transforma cada elemento mediante la función indicada. |
| 4701 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 4705 | ` !/^\d{4}-\d{2}-\d{2}$/.test( ` | Invoca ` .test ` con los argumentos indicados. |
| 4709 | ` movimiento.fecha ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4713 | ` ) \|\| ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4717 | ` !Number.isSafeInteger( ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 4721 | ` movimiento.cantidad ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4725 | ` ) \|\| ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4729 | ` movimiento.cantidad <= 0 \|\| ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4733 | ` idsVistos.has(movimiento.id) ` | Invoca ` idsVistos.has ` con los argumentos indicados. |
| 4737 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 4741 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 4745 | ` "Movimiento de baja inválido o duplicado." ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4749 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4753 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 4761 | ` idsVistos.add(movimiento.id); ` | Invoca ` idsVistos.add ` con los argumentos indicados. |
| 4769 | ` return [ ` | Devuelve ` [ ` al llamador. |
| 4773 | ` movimiento.fecha, ` | Incluye ` movimiento.fecha ` en la lista de elementos, argumentos o campos actual. |
| 4777 | ` "Baja por cabezas", ` | Incluye ` "Baja por cabezas" ` en la lista de elementos, argumentos o campos actual. |
| 4781 | ` String(movimiento.cantidad), ` | Invoca ` String ` con los argumentos indicados. |
| 4785 | `` `Movimiento #${movimiento.id}`, `` | Incluye `` `Movimiento #${movimiento.id}` `` en la lista de elementos, argumentos o campos actual. |
| 4789 | ` movimiento.causa \|\| "Sin especificar", ` | Incluye ` movimiento.causa \|\| "Sin especificar" ` en la lista de elementos, argumentos o campos actual. |
| 4793 | ` movimiento.observacion \|\| "", ` | Incluye ` movimiento.observacion \|\| "" ` en la lista de elementos, argumentos o campos actual. |
| 4797 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 4801 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 4805 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 4809 | ` (fila) => ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4813 | ` fila[0] >= FECHA_INICIAL && ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4817 | ` fila[0] <= hasta ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4821 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4829 | ` // Mostrar ambas modalidades por separado. ` | Comentario que describe ` Mostrar ambas modalidades por separado. `. |
| 4833 | ` const filas = [ ` | Declara ` filas ` y le asigna ` [ `. |
| 4837 | ` ...filasIndividuales, ` | Continúa la expresión con ` ...filasIndividuales, `. |
| 4841 | ` ...filasCabezas, ` | Continúa la expresión con ` ...filasCabezas, `. |
| 4845 | ` ].sort( ` | Ordena la colección de acuerdo con el criterio indicado. |
| 4849 | ` (a, b) => b[0].localeCompare(a[0]) ` | Invoca ` .localeCompare ` con los argumentos indicados. |
| 4853 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 4861 | ` return { ` | Devuelve ` { ` al llamador. |
| 4865 | ` titulo: "Mortalidad del lote", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Mortalidad del lote" `. |
| 4873 | ` columnas: [ ` | Especifica el valor o tipo de ` columnas ` mediante ` [ `. |
| 4877 | ` "Fecha", ` | Incluye ` "Fecha" ` en la lista de elementos, argumentos o campos actual. |
| 4881 | ` "Modalidad", ` | Incluye ` "Modalidad" ` en la lista de elementos, argumentos o campos actual. |
| 4885 | ` "Bovinos dados de baja", ` | Incluye ` "Bovinos dados de baja" ` en la lista de elementos, argumentos o campos actual. |
| 4889 | ` "Bovino / referencia", ` | Incluye ` "Bovino / referencia" ` en la lista de elementos, argumentos o campos actual. |
| 4893 | ` "Causa", ` | Incluye ` "Causa" ` en la lista de elementos, argumentos o campos actual. |
| 4897 | ` "Observación", ` | Incluye ` "Observación" ` en la lista de elementos, argumentos o campos actual. |
| 4901 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 4909 | ` filas, ` | Incluye ` filas ` en la lista de elementos, argumentos o campos actual. |
| 4917 | ` nota: ` | Especifica el valor o tipo de ` nota ` con el contenido que sigue. |
| 4921 | ` "Las bajas individuales y las bajas por " + ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4925 | ` "cabezas se presentan separadas. No se " + ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4929 | ` "suman automáticamente porque ambas " + ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4933 | ` "modalidades no comparten una clave de " + ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4937 | ` "conciliación. La causa y observación " + ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4941 | ` "de cada baja grupal provienen de los " + ` | Completa la declaración o expresión en ` prepararMortalidadConCabezas ` con el fragmento indicado. |
| 4945 | ` "movimientos reales registrados en el lote.", ` | Incluye ` "movimientos reales registrados en el lote." ` en la lista de elementos, argumentos o campos actual. |
| 4949 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 4953 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 4961 | ` async function prepararReporteBase( ` | Declara una función con el nombre ` prepararReporteBase `. |
| 4965 | ` tipo: Tipo, ` | Especifica el valor o tipo de ` tipo ` mediante ` Tipo `. |
| 4969 | ` loteId: number ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 4973 | ` ): Promise<Tabla> { ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 4977 | ` if (tipo === "mortalidad") { ` | Decide si ejecuta la rama según ` (tipo === "mortalidad") `. |
| 4981 | ` return prepararMortalidadConCabezas(loteId); ` | Devuelve ` prepararMortalidadConCabezas(loteId) ` al llamador. |
| 4985 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 4993 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 4997 | ` tipo === "conversion" \|\| ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5001 | ` tipo === "tratamientos" ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5005 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 5009 | ` return reporteDinamico(tipo, loteId); ` | Devuelve ` reporteDinamico(tipo, loteId) ` al llamador. |
| 5013 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 5021 | ` const variables = { ` | Declara ` variables ` y le asigna ` { `. |
| 5025 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 5029 | ` desde: FECHA_INICIAL, ` | Especifica el valor o tipo de ` desde ` mediante ` FECHA_INICIAL `. |
| 5033 | ` hasta: hoyBolivia(), ` | Especifica el valor o tipo de ` hasta ` mediante ` hoyBolivia() `. |
| 5037 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 5045 | ` if (tipo === "pesos") { ` | Decide si ejecuta la rama según ` (tipo === "pesos") `. |
| 5049 | ` const datos = await gql<{ ` | Declara ` datos ` y le asigna ` await gql<{ `. |
| 5053 | ` pesajesLoteV2: PesajeIndividualInforme[]; ` | Especifica el valor o tipo de ` pesajesLoteV2 ` mediante ` PesajeIndividualInforme[] `. |
| 5057 | ` pesajesGrupalesLoteV2: PesajeGrupalInforme[]; ` | Especifica el valor o tipo de ` pesajesGrupalesLoteV2 ` mediante ` PesajeGrupalInforme[] `. |
| 5061 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 5065 | ` QUERY_PESOS, ` | Incluye ` QUERY_PESOS ` en la lista de elementos, argumentos o campos actual. |
| 5069 | ` { loteId: String(loteId) } ` | Invoca ` String ` con los argumentos indicados. |
| 5073 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 5081 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 5085 | ` !Array.isArray(datos.pesajesLoteV2) \|\| ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 5089 | ` !Array.isArray(datos.pesajesGrupalesLoteV2) ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 5093 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 5097 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 5101 | ` "No se obtuvo el historial completo de pesos." ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5105 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 5109 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 5117 | ` const filas: string[][] = [ ` | Declara ` filas ` y le asigna ` [ `. |
| 5121 | ` ...datos.pesajesLoteV2 ` | Continúa la expresión con ` ...datos.pesajesLoteV2 `. |
| 5125 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 5129 | ` (p) => ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5133 | ` p.fechaPesaje >= FECHA_INICIAL && ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5137 | ` p.fechaPesaje <= variables.hasta ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5141 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 5145 | ` .map((p) => [ ` | Transforma cada elemento mediante la función indicada. |
| 5149 | ` p.fechaPesaje, ` | Incluye ` p.fechaPesaje ` en la lista de elementos, argumentos o campos actual. |
| 5153 | ` "Individual", ` | Incluye ` "Individual" ` en la lista de elementos, argumentos o campos actual. |
| 5157 | `` `${p.ganadoCodigo} - ${p.ganadoNombre ?? ""}`, `` | Incluye `` `${p.ganadoCodigo} - ${p.ganadoNombre ?? ""}` `` en la lista de elementos, argumentos o campos actual. |
| 5161 | ` "1", ` | Incluye ` "1" ` en la lista de elementos, argumentos o campos actual. |
| 5165 | ` p.peso, ` | Incluye ` p.peso ` en la lista de elementos, argumentos o campos actual. |
| 5169 | ` p.observacion ?? "", ` | Incluye ` p.observacion ?? "" ` en la lista de elementos, argumentos o campos actual. |
| 5173 | ` ]), ` | Abre o cierra los delimitadores de la estructura. |
| 5181 | ` ...datos.pesajesGrupalesLoteV2 ` | Continúa la expresión con ` ...datos.pesajesGrupalesLoteV2 `. |
| 5185 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 5189 | ` (p) => ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5193 | ` p.fechaPesaje >= FECHA_INICIAL && ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5197 | ` p.fechaPesaje <= variables.hasta ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5201 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 5205 | ` .map((p) => [ ` | Transforma cada elemento mediante la función indicada. |
| 5209 | ` p.fechaPesaje, ` | Incluye ` p.fechaPesaje ` en la lista de elementos, argumentos o campos actual. |
| 5213 | ` "Grupal (promedio)", ` | Incluye ` "Grupal (promedio)" ` en la lista de elementos, argumentos o campos actual. |
| 5217 | ` "Lote completo o grupo pesado", ` | Incluye ` "Lote completo o grupo pesado" ` en la lista de elementos, argumentos o campos actual. |
| 5221 | ` String(p.cantidadBovinos), ` | Invoca ` String ` con los argumentos indicados. |
| 5225 | ` p.pesoPromedioKg, ` | Incluye ` p.pesoPromedioKg ` en la lista de elementos, argumentos o campos actual. |
| 5229 | ` p.observacion ?? "", ` | Incluye ` p.observacion ?? "" ` en la lista de elementos, argumentos o campos actual. |
| 5233 | ` ]), ` | Abre o cierra los delimitadores de la estructura. |
| 5237 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 5245 | ` filas.sort((a, b) => ` | Ordena la colección de acuerdo con el criterio indicado. |
| 5249 | ` b[0].localeCompare(a[0]) ` | Invoca ` .localeCompare ` con los argumentos indicados. |
| 5253 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 5261 | ` return { ` | Devuelve ` { ` al llamador. |
| 5265 | ` titulo: "Historial de pesos del lote", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Historial de pesos del lote" `. |
| 5269 | ` columnas: [ ` | Especifica el valor o tipo de ` columnas ` mediante ` [ `. |
| 5273 | ` "Fecha", ` | Incluye ` "Fecha" ` en la lista de elementos, argumentos o campos actual. |
| 5277 | ` "Tipo de pesaje", ` | Incluye ` "Tipo de pesaje" ` en la lista de elementos, argumentos o campos actual. |
| 5281 | ` "Bovino / grupo", ` | Incluye ` "Bovino / grupo" ` en la lista de elementos, argumentos o campos actual. |
| 5285 | ` "Cantidad bovinos", ` | Incluye ` "Cantidad bovinos" ` en la lista de elementos, argumentos o campos actual. |
| 5289 | ` "Peso (kg)", ` | Incluye ` "Peso (kg)" ` en la lista de elementos, argumentos o campos actual. |
| 5293 | ` "Observación", ` | Incluye ` "Observación" ` en la lista de elementos, argumentos o campos actual. |
| 5297 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5301 | ` filas, ` | Incluye ` filas ` en la lista de elementos, argumentos o campos actual. |
| 5305 | ` nota: ` | Especifica el valor o tipo de ` nota ` con el contenido que sigue. |
| 5309 | ` "En los pesajes grupales, el peso corresponde " + ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5313 | ` "al promedio por bovino; no es el peso total del grupo.", ` | Incluye ` "al promedio por bovino; no es el peso total del grupo." ` en la lista de elementos, argumentos o campos actual. |
| 5317 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 5321 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 5329 | ` if (tipo === "general") { ` | Decide si ejecuta la rama según ` (tipo === "general") `. |
| 5333 | ` const [resultado, adicionales, detalle] = ` | Declara ` [resultado, adicionales, detalle] ` con el tipo o valor que sigue. |
| 5337 | ` await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados. |
| 5341 | ` gql<{ ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5345 | ` balanceEconomicoLoteV2: Balance; ` | Especifica el valor o tipo de ` balanceEconomicoLoteV2 ` mediante ` Balance `. |
| 5349 | ` }>(QUERY_BALANCE, variables), ` | Incluye ` }>(QUERY_BALANCE, variables) ` en la lista de elementos, argumentos o campos actual. |
| 5357 | ` gql<{ ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5361 | ` ingresosAdicionalesLoteV2: Extra[]; ` | Especifica el valor o tipo de ` ingresosAdicionalesLoteV2 ` mediante ` Extra[] `. |
| 5365 | ` }>(QUERY_EXTRAS, variables), ` | Incluye ` }>(QUERY_EXTRAS, variables) ` en la lista de elementos, argumentos o campos actual. |
| 5373 | ` gql<{ ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5377 | ` resumenIngresosLoteV2: { ` | Especifica el valor o tipo de ` resumenIngresosLoteV2 ` mediante ` { `. |
| 5381 | ` ventas: Venta[]; ` | Especifica el valor o tipo de ` ventas ` mediante ` Venta[] `. |
| 5385 | ` cobros: Cobro[]; ` | Especifica el valor o tipo de ` cobros ` mediante ` Cobro[] `. |
| 5389 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 5393 | ` }>(QUERY_VENTAS, variables), ` | Incluye ` }>(QUERY_VENTAS, variables) ` en la lista de elementos, argumentos o campos actual. |
| 5397 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 5405 | ` const balance = ` | Declara ` balance ` con el tipo o valor que sigue. |
| 5409 | ` resultado.balanceEconomicoLoteV2; ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5417 | ` const extras = ` | Declara ` extras ` con el tipo o valor que sigue. |
| 5421 | ` adicionales.ingresosAdicionalesLoteV2.reduce( ` | Acumula los elementos en un resultado. |
| 5425 | ` (total, item) => ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5429 | ` total + Number(item.total), ` | Invoca ` Number ` con los argumentos indicados. |
| 5433 | ` 0 ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5437 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 5445 | ` if (!Number.isFinite(extras)) { ` | Decide si ejecuta la rama según ` (!Number.isFinite(extras)) `. |
| 5449 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 5453 | ` "Hay importes inválidos en ingresos adicionales." ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5457 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 5461 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 5469 | ` const ventasDetalle = ` | Declara ` ventasDetalle ` con el tipo o valor que sigue. |
| 5473 | ` detalle.resumenIngresosLoteV2.ventas; ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5481 | ` const cobrosDetalle = ` | Declara ` cobrosDetalle ` con el tipo o valor que sigue. |
| 5485 | ` detalle.resumenIngresosLoteV2.cobros; ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5493 | ` const faltaDetalleVentas = ` | Declara ` faltaDetalleVentas ` con el tipo o valor que sigue. |
| 5497 | ` Number(balance.ventasPeriodo) !== 0 && ` | Invoca ` Number ` con los argumentos indicados. |
| 5501 | ` ventasDetalle.length === 0; ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5509 | ` const faltaDetalleCobros = ` | Declara ` faltaDetalleCobros ` con el tipo o valor que sigue. |
| 5513 | ` Number(balance.cobrosPeriodo) !== 0 && ` | Invoca ` Number ` con los argumentos indicados. |
| 5517 | ` cobrosDetalle.length === 0; ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5525 | ` const pendiente = ` | Declara ` pendiente ` con el tipo o valor que sigue. |
| 5529 | ` faltaDetalleVentas \|\| ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5533 | ` faltaDetalleCobros; ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5541 | ` return { ` | Devuelve ` { ` al llamador. |
| 5545 | ` titulo: "Resumen general del lote", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Resumen general del lote" `. |
| 5553 | ` columnas: ["Concepto", "Valor"], ` | Especifica el valor o tipo de ` columnas ` mediante ` ["Concepto", "Valor"] `. |
| 5561 | ` filas: [ ` | Especifica el valor o tipo de ` filas ` mediante ` [ `. |
| 5565 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5569 | ` "Ventas según balance Bs", ` | Incluye ` "Ventas según balance Bs" ` en la lista de elementos, argumentos o campos actual. |
| 5573 | ` balance.ventasPeriodo, ` | Incluye ` balance.ventasPeriodo ` en la lista de elementos, argumentos o campos actual. |
| 5577 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5581 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5585 | ` "Cobros según balance Bs", ` | Incluye ` "Cobros según balance Bs" ` en la lista de elementos, argumentos o campos actual. |
| 5589 | ` balance.cobrosPeriodo, ` | Incluye ` balance.cobrosPeriodo ` en la lista de elementos, argumentos o campos actual. |
| 5593 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5597 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5601 | ` "Ingresos adicionales Bs", ` | Incluye ` "Ingresos adicionales Bs" ` en la lista de elementos, argumentos o campos actual. |
| 5605 | ` extras.toFixed(2), ` | Invoca ` extras.toFixed ` con los argumentos indicados. |
| 5609 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5613 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5617 | ` "Gastos operativos reconocidos Bs", ` | Incluye ` "Gastos operativos reconocidos Bs" ` en la lista de elementos, argumentos o campos actual. |
| 5621 | ` balance.gastosPeriodo, ` | Incluye ` balance.gastosPeriodo ` en la lista de elementos, argumentos o campos actual. |
| 5625 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5629 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5633 | ` "Gastos directos Bs", ` | Incluye ` "Gastos directos Bs" ` en la lista de elementos, argumentos o campos actual. |
| 5637 | ` balance.gastosDirectosPeriodo, ` | Incluye ` balance.gastosDirectosPeriodo ` en la lista de elementos, argumentos o campos actual. |
| 5641 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5645 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5649 | ` "Gastos asignados a animales Bs", ` | Incluye ` "Gastos asignados a animales Bs" ` en la lista de elementos, argumentos o campos actual. |
| 5653 | ` balance.gastosAnimalesPeriodo, ` | Incluye ` balance.gastosAnimalesPeriodo ` en la lista de elementos, argumentos o campos actual. |
| 5657 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5661 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5665 | ` "Costo compra bovinos vendidos Bs", ` | Incluye ` "Costo compra bovinos vendidos Bs" ` en la lista de elementos, argumentos o campos actual. |
| 5669 | ` balance.costoCompraVendidos, ` | Incluye ` balance.costoCompraVendidos ` en la lista de elementos, argumentos o campos actual. |
| 5673 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5677 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5681 | ` "Flujo operativo parcial Bs", ` | Incluye ` "Flujo operativo parcial Bs" ` en la lista de elementos, argumentos o campos actual. |
| 5685 | ` balance.flujoOperativoParcial, ` | Incluye ` balance.flujoOperativoParcial ` en la lista de elementos, argumentos o campos actual. |
| 5689 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5693 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5697 | ` "Margen estimado según balance Bs", ` | Incluye ` "Margen estimado según balance Bs" ` en la lista de elementos, argumentos o campos actual. |
| 5701 | ` balance.margenEstimadoPeriodo ?? ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5705 | ` "No calculado", ` | Incluye ` "No calculado" ` en la lista de elementos, argumentos o campos actual. |
| 5709 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5713 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5717 | ` "Saldo pendiente de cobro Bs", ` | Incluye ` "Saldo pendiente de cobro Bs" ` en la lista de elementos, argumentos o campos actual. |
| 5721 | ` balance.saldoPendienteActual, ` | Incluye ` balance.saldoPendienteActual ` en la lista de elementos, argumentos o campos actual. |
| 5725 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5729 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5733 | ` "Bovinos vendidos (total)", ` | Incluye ` "Bovinos vendidos (total)" ` en la lista de elementos, argumentos o campos actual. |
| 5737 | ` String(balance.animalesVendidosPeriodo), ` | Invoca ` String ` con los argumentos indicados. |
| 5741 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5745 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5749 | ` "Bovinos sin costo de compra", ` | Incluye ` "Bovinos sin costo de compra" ` en la lista de elementos, argumentos o campos actual. |
| 5753 | ` String(balance.animalesSinCostoCompra), ` | Invoca ` String ` con los argumentos indicados. |
| 5757 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5761 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5765 | ` "Ventas individuales con ficha", ` | Incluye ` "Ventas individuales con ficha" ` en la lista de elementos, argumentos o campos actual. |
| 5769 | ` String(ventasDetalle.length), ` | Invoca ` String ` con los argumentos indicados. |
| 5773 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5777 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5781 | ` "Cobros individuales con ficha", ` | Incluye ` "Cobros individuales con ficha" ` en la lista de elementos, argumentos o campos actual. |
| 5785 | ` String(cobrosDetalle.length), ` | Invoca ` String ` con los argumentos indicados. |
| 5789 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5793 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 5797 | ` "Estado de conciliación", ` | Incluye ` "Estado de conciliación" ` en la lista de elementos, argumentos o campos actual. |
| 5801 | ` pendiente ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5805 | ` ? "PENDIENTE: faltan detalles de ventas o cobros" ` | Continúa la expresión con ` ? "PENDIENTE: faltan detalles de ventas o cobros" `. |
| 5809 | ` : "Requiere verificación de importes", ` | Continúa la expresión con ` : "Requiere verificación de importes", `. |
| 5813 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5817 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 5825 | ` nota: ` | Especifica el valor o tipo de ` nota ` con el contenido que sigue. |
| 5829 | ` "Los indicadores financieros provienen del " + ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5833 | ` "balance del backend. El flujo operativo " + ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5837 | ` "parcial no equivale a utilidad neta. " + ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5841 | ` "El costo de compra de bovinos vendidos " + ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5845 | ` "no debe duplicarse como gasto operativo." + ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5849 | ` (pendiente ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5853 | ` ? " ATENCION: existen cifras en el balance " + ` | Continúa la expresión con ` ? " ATENCION: existen cifras en el balance " + `. |
| 5857 | ` "sin registros en el historial detallado." ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5861 | ` : ""), ` | Continúa la expresión con ` : ""), `. |
| 5865 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 5869 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 5877 | ` if (tipo === "ventas") { ` | Decide si ejecuta la rama según ` (tipo === "ventas") `. |
| 5881 | ` const [resultado, datosCabezas] = await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados y guarda el resultado en ` [resultado, datosCabezas] `. |
| 5885 | ` gql<{ ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5889 | ` resumenIngresosLoteV2: { ventas: Venta[] }; ` | Especifica el valor o tipo de ` resumenIngresosLoteV2 ` mediante ` { ventas: Venta[] } `. |
| 5893 | ` }>(QUERY_VENTAS, variables), ` | Incluye ` }>(QUERY_VENTAS, variables) ` en la lista de elementos, argumentos o campos actual. |
| 5901 | ` gql<DatosPorCabezasReporte>( ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5905 | ` QUERY_CABEZAS_REPORTES, ` | Incluye ` QUERY_CABEZAS_REPORTES ` en la lista de elementos, argumentos o campos actual. |
| 5909 | ` { loteId: String(loteId) } ` | Invoca ` String ` con los argumentos indicados. |
| 5913 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 5917 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 5925 | ` const grupos = conciliarVentasPorCabezas( ` | Invoca ` conciliarVentasPorCabezas ` con los argumentos indicados y guarda el resultado en ` grupos `. |
| 5929 | ` datosCabezas, ` | Incluye ` datosCabezas ` en la lista de elementos, argumentos o campos actual. |
| 5933 | ` FECHA_INICIAL, ` | Incluye ` FECHA_INICIAL ` en la lista de elementos, argumentos o campos actual. |
| 5937 | ` variables.hasta ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 5941 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 5949 | ` const numerosCabezas = new Set( ` | Invoca ` Set ` con los argumentos indicados y guarda el resultado en ` numerosCabezas `. |
| 5953 | ` grupos.map((g) => g.venta.numeroVenta) ` | Transforma cada elemento mediante la función indicada. |
| 5957 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 5965 | ` const filas: string[][] = [ ` | Declara ` filas ` y le asigna ` [ `. |
| 5969 | ` ...resultado.resumenIngresosLoteV2.ventas ` | Continúa la expresión con ` ...resultado.resumenIngresosLoteV2.ventas `. |
| 5973 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 5977 | ` (v) => !numerosCabezas.has(v.numeroVenta) ` | Invoca ` numerosCabezas.has ` con los argumentos indicados. |
| 5981 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 5985 | ` .map((venta) => [ ` | Transforma cada elemento mediante la función indicada. |
| 5989 | ` venta.fechaVenta, ` | Incluye ` venta.fechaVenta ` en la lista de elementos, argumentos o campos actual. |
| 5993 | ` venta.numeroVenta, ` | Incluye ` venta.numeroVenta ` en la lista de elementos, argumentos o campos actual. |
| 5997 | `` `Individual: ${venta.ganadoCodigo}`, `` | Incluye `` `Individual: ${venta.ganadoCodigo}` `` en la lista de elementos, argumentos o campos actual. |
| 6001 | ` venta.ganadoNombre ?? "", ` | Incluye ` venta.ganadoNombre ?? "" ` en la lista de elementos, argumentos o campos actual. |
| 6005 | ` venta.precioVenta, ` | Incluye ` venta.precioVenta ` en la lista de elementos, argumentos o campos actual. |
| 6009 | ` venta.cobrado, ` | Incluye ` venta.cobrado ` en la lista de elementos, argumentos o campos actual. |
| 6013 | ` venta.pendiente, ` | Incluye ` venta.pendiente ` en la lista de elementos, argumentos o campos actual. |
| 6017 | ` ]), ` | Abre o cierra los delimitadores de la estructura. |
| 6025 | ` ...grupos.map(({ venta, balance, fecha }) => [ ` | Transforma cada elemento mediante la función indicada. |
| 6029 | ` fecha, ` | Incluye ` fecha ` en la lista de elementos, argumentos o campos actual. |
| 6033 | ` venta.numeroVenta, ` | Incluye ` venta.numeroVenta ` en la lista de elementos, argumentos o campos actual. |
| 6037 | ` "Venta por cabezas", ` | Incluye ` "Venta por cabezas" ` en la lista de elementos, argumentos o campos actual. |
| 6045 | `` `${balance.cantidadVendida} ${ `` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6049 | ` balance.cantidadVendida === 1 ? "bovino" : "bovinos" ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6053 | `` }`, `` | Abre o cierra los delimitadores de la estructura. |
| 6061 | ` ]), ` | Abre o cierra los delimitadores de la estructura. |
| 6065 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 6073 | ` filas.sort( ` | Ordena la colección de acuerdo con el criterio indicado. |
| 6077 | ` (a, b) => b[0].localeCompare(a[0]) ` | Invoca ` .localeCompare ` con los argumentos indicados. |
| 6081 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 6089 | ` return { ` | Devuelve ` { ` al llamador. |
| 6093 | ` titulo: "Ventas del lote", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Ventas del lote" `. |
| 6101 | ` columnas: [ ` | Especifica el valor o tipo de ` columnas ` mediante ` [ `. |
| 6105 | ` "Fecha", ` | Incluye ` "Fecha" ` en la lista de elementos, argumentos o campos actual. |
| 6109 | ` "Venta", ` | Incluye ` "Venta" ` en la lista de elementos, argumentos o campos actual. |
| 6113 | ` "Modalidad", ` | Incluye ` "Modalidad" ` en la lista de elementos, argumentos o campos actual. |
| 6117 | ` "Bovino / cantidad", ` | Incluye ` "Bovino / cantidad" ` en la lista de elementos, argumentos o campos actual. |
| 6121 | ` "Vendido Bs", ` | Incluye ` "Vendido Bs" ` en la lista de elementos, argumentos o campos actual. |
| 6125 | ` "Cobrado Bs", ` | Incluye ` "Cobrado Bs" ` en la lista de elementos, argumentos o campos actual. |
| 6129 | ` "Pendiente Bs", ` | Incluye ` "Pendiente Bs" ` en la lista de elementos, argumentos o campos actual. |
| 6133 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 6141 | ` filas, ` | Incluye ` filas ` en la lista de elementos, argumentos o campos actual. |
| 6149 | ` nota: ` | Especifica el valor o tipo de ` nota ` con el contenido que sigue. |
| 6153 | ` "Las ventas por cabezas se presentan por " + ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6157 | ` "operación, sin inventar fichas individuales " + ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6161 | ` "ni duplicar ventas.", ` | Incluye ` "ni duplicar ventas." ` en la lista de elementos, argumentos o campos actual. |
| 6165 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 6169 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 6177 | ` if (tipo === "gastos") { ` | Decide si ejecuta la rama según ` (tipo === "gastos") `. |
| 6181 | ` const gastos = ` | Declara ` gastos ` con el tipo o valor que sigue. |
| 6185 | ` await listarGastosOperativos(); ` | Invoca ` listarGastosOperativos ` con los argumentos indicados. |
| 6193 | ` const filas: string[][] = []; ` | Declara ` filas ` y le asigna ` [] `. |
| 6201 | ` for (const gasto of gastos) { ` | Recorre los elementos según ` (const gasto of gastos) `. |
| 6205 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 6209 | ` gasto.fechaGasto < FECHA_INICIAL \|\| ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6213 | ` gasto.fechaGasto > variables.hasta ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6217 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 6221 | ` continue; ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 6233 | ` for ( ` | Recorre los elementos según ` ( `. |
| 6237 | ` const detalle of gasto.distribuciones ` | Declara ` detalle of gasto.distribuciones ` con el tipo o valor que sigue. |
| 6241 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 6245 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 6249 | ` String(detalle.loteId) === ` | Invoca ` String ` con los argumentos indicados. |
| 6253 | ` String(loteId) ` | Invoca ` String ` con los argumentos indicados. |
| 6257 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 6261 | ` filas.push([ ` | Invoca ` filas.push ` con los argumentos indicados. |
| 6265 | ` gasto.fechaGasto, ` | Incluye ` gasto.fechaGasto ` en la lista de elementos, argumentos o campos actual. |
| 6269 | ` gasto.categoriaNombre, ` | Incluye ` gasto.categoriaNombre ` en la lista de elementos, argumentos o campos actual. |
| 6273 | ` gasto.concepto, ` | Incluye ` gasto.concepto ` en la lista de elementos, argumentos o campos actual. |
| 6277 | ` detalle.montoAsignado, ` | Incluye ` detalle.montoAsignado ` en la lista de elementos, argumentos o campos actual. |
| 6281 | ` gasto.descripcion \|\| "", ` | Incluye ` gasto.descripcion \|\| "" ` en la lista de elementos, argumentos o campos actual. |
| 6285 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 6289 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 6293 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 6297 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 6305 | ` return { ` | Devuelve ` { ` al llamador. |
| 6309 | ` titulo: "Gastos del lote", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Gastos del lote" `. |
| 6313 | ` columnas: [ ` | Especifica el valor o tipo de ` columnas ` mediante ` [ `. |
| 6317 | ` "Fecha", ` | Incluye ` "Fecha" ` en la lista de elementos, argumentos o campos actual. |
| 6321 | ` "Categoría", ` | Incluye ` "Categoría" ` en la lista de elementos, argumentos o campos actual. |
| 6325 | ` "Concepto", ` | Incluye ` "Concepto" ` en la lista de elementos, argumentos o campos actual. |
| 6329 | ` "Monto Bs", ` | Incluye ` "Monto Bs" ` en la lista de elementos, argumentos o campos actual. |
| 6333 | ` "Descripción", ` | Incluye ` "Descripción" ` en la lista de elementos, argumentos o campos actual. |
| 6337 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 6341 | ` filas, ` | Incluye ` filas ` en la lista de elementos, argumentos o campos actual. |
| 6345 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 6349 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 6357 | ` if (tipo === "ingresos") { ` | Decide si ejecuta la rama según ` (tipo === "ingresos") `. |
| 6361 | ` const [resultado, adicionales, datosCabezas] = ` | Declara ` [resultado, adicionales, datosCabezas] ` con el tipo o valor que sigue. |
| 6365 | ` await Promise.all([ ` | Invoca ` Promise.all ` con los argumentos indicados. |
| 6369 | ` gql<{ ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6373 | ` resumenIngresosLoteV2: { cobros: Cobro[] }; ` | Especifica el valor o tipo de ` resumenIngresosLoteV2 ` mediante ` { cobros: Cobro[] } `. |
| 6377 | ` }>(QUERY_VENTAS, variables), ` | Incluye ` }>(QUERY_VENTAS, variables) ` en la lista de elementos, argumentos o campos actual. |
| 6385 | ` gql<{ ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6389 | ` ingresosAdicionalesLoteV2: Extra[]; ` | Especifica el valor o tipo de ` ingresosAdicionalesLoteV2 ` mediante ` Extra[] `. |
| 6393 | ` }>(QUERY_EXTRAS, variables), ` | Incluye ` }>(QUERY_EXTRAS, variables) ` en la lista de elementos, argumentos o campos actual. |
| 6401 | ` gql<DatosPorCabezasReporte>( ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6405 | ` QUERY_CABEZAS_REPORTES, ` | Incluye ` QUERY_CABEZAS_REPORTES ` en la lista de elementos, argumentos o campos actual. |
| 6409 | ` { loteId: String(loteId) } ` | Invoca ` String ` con los argumentos indicados. |
| 6413 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 6417 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 6425 | ` // Buscar las ventas del lote. ` | Comentario que describe ` Buscar las ventas del lote. `. |
| 6429 | ` // Los cobros se filtran por la fecha real del pago. ` | Comentario que describe ` Los cobros se filtran por la fecha real del pago. `. |
| 6433 | ` const grupos = conciliarVentasPorCabezas( ` | Invoca ` conciliarVentasPorCabezas ` con los argumentos indicados y guarda el resultado en ` grupos `. |
| 6437 | ` datosCabezas, ` | Incluye ` datosCabezas ` en la lista de elementos, argumentos o campos actual. |
| 6441 | ` "1900-01-01", ` | Incluye ` "1900-01-01" ` en la lista de elementos, argumentos o campos actual. |
| 6445 | ` "9999-12-31" ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6449 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 6457 | ` // Consultar los pagos originales de cada venta. ` | Comentario que describe ` Consultar los pagos originales de cada venta. `. |
| 6461 | ` const historiales = await Promise.all( ` | Invoca ` Promise.all ` con los argumentos indicados y guarda el resultado en ` historiales `. |
| 6465 | ` grupos.map(async ({ venta, balance }) => { ` | Transforma cada elemento mediante la función indicada. |
| 6469 | ` const respuesta = await gql<{ ` | Declara ` respuesta ` y le asigna ` await gql<{ `. |
| 6473 | ` historialVentaCabezasV2: ` | Especifica el valor o tipo de ` historialVentaCabezasV2 ` con el contenido que sigue. |
| 6477 | ` HistorialCobrosCabezasReporte; ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6481 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 6485 | ` QUERY_HISTORIAL_COBROS_CABEZAS, ` | Incluye ` QUERY_HISTORIAL_COBROS_CABEZAS ` en la lista de elementos, argumentos o campos actual. |
| 6489 | ` { ventaId: balance.ventaId } ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6493 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 6501 | ` const historial = ` | Declara ` historial ` con el tipo o valor que sigue. |
| 6505 | ` respuesta.historialVentaCabezasV2; ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6513 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 6517 | ` !historial \|\| ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6521 | ` String(historial.ventaId) !== ` | Invoca ` String ` con los argumentos indicados. |
| 6525 | ` String(balance.ventaId) \|\| ` | Invoca ` String ` con los argumentos indicados. |
| 6529 | ` historial.numeroVenta !== ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6533 | ` venta.numeroVenta \|\| ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6537 | ` !Array.isArray(historial.cobros) ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 6541 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 6545 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 6549 | `` `Historial incompleto de la venta ${venta.numeroVenta}.` `` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6553 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 6557 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 6565 | ` // Verificar contra el balance. ` | Comentario que describe ` Verificar contra el balance. `. |
| 6569 | ` const totalReal = historial.cobros.reduce( ` | Acumula los elementos en un resultado y guarda el resultado en ` totalReal `. |
| 6573 | ` (suma, cobro) => ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6577 | ` suma + Number(cobro.monto), ` | Invoca ` Number ` con los argumentos indicados. |
| 6581 | ` 0 ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6585 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 6593 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 6597 | ` !Number.isFinite(totalReal) \|\| ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 6601 | ` Math.round(totalReal * 100) !== ` | Invoca ` Math.round ` con los argumentos indicados. |
| 6605 | ` Math.round( ` | Invoca ` Math.round ` con los argumentos indicados. |
| 6609 | ` Number(balance.cobrado) * 100 ` | Invoca ` Number ` con los argumentos indicados. |
| 6613 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 6617 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 6621 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 6625 | `` `Los cobros de ${venta.numeroVenta} no ` + `` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6629 | ` "coinciden con el balance. Revisa la conciliación." ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6633 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 6637 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 6645 | ` return { venta, balance, historial }; ` | Devuelve ` { venta, balance, historial } ` al llamador. |
| 6649 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 6653 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 6661 | ` // Evitar duplicar ventas de cabezas en ` | Comentario que describe ` Evitar duplicar ventas de cabezas en `. |
| 6665 | ` // los cobros individuales. ` | Comentario que describe ` los cobros individuales. `. |
| 6669 | ` const numerosCabezas = new Set( ` | Invoca ` Set ` con los argumentos indicados y guarda el resultado en ` numerosCabezas `. |
| 6673 | ` grupos.map( ` | Transforma cada elemento mediante la función indicada. |
| 6677 | ` ({ venta }) => venta.numeroVenta ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6681 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 6685 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 6693 | ` const filasIndividuales = ` | Declara ` filasIndividuales ` con el tipo o valor que sigue. |
| 6697 | ` resultado.resumenIngresosLoteV2.cobros ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6701 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 6705 | ` (cobro) => ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6709 | ` !numerosCabezas.has( ` | Invoca ` numerosCabezas.has ` con los argumentos indicados. |
| 6713 | ` cobro.numeroVenta ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6717 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 6721 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 6725 | ` .map((cobro) => [ ` | Transforma cada elemento mediante la función indicada. |
| 6729 | ` cobro.fecha, ` | Incluye ` cobro.fecha ` en la lista de elementos, argumentos o campos actual. |
| 6733 | ` "Cobro individual", ` | Incluye ` "Cobro individual" ` en la lista de elementos, argumentos o campos actual. |
| 6737 | `` `Venta ${cobro.numeroVenta} · ${cobro.ganadoCodigo}`, `` | Incluye `` `Venta ${cobro.numeroVenta} · ${cobro.ganadoCodigo}` `` en la lista de elementos, argumentos o campos actual. |
| 6741 | ` cobro.monto, ` | Incluye ` cobro.monto ` en la lista de elementos, argumentos o campos actual. |
| 6745 | ` cobro.medio, ` | Incluye ` cobro.medio ` en la lista de elementos, argumentos o campos actual. |
| 6749 | ` cobro.observacion ?? "", ` | Incluye ` cobro.observacion ?? "" ` en la lista de elementos, argumentos o campos actual. |
| 6753 | ` ]); ` | Abre o cierra los delimitadores de la estructura. |
| 6761 | ` // Cobros reales de ventas por cabezas. ` | Comentario que describe ` Cobros reales de ventas por cabezas. `. |
| 6765 | ` const filasCabezas = historiales.flatMap( ` | Invoca ` historiales.flatMap ` con los argumentos indicados y guarda el resultado en ` filasCabezas `. |
| 6769 | ` ({ venta, balance, historial }) => ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6773 | ` historial.cobros ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6777 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 6781 | ` (cobro) => ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6785 | ` cobro.fecha >= variables.desde && ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6789 | ` cobro.fecha <= variables.hasta ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6793 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 6797 | ` .map((cobro) => [ ` | Transforma cada elemento mediante la función indicada. |
| 6801 | ` cobro.fecha, ` | Incluye ` cobro.fecha ` en la lista de elementos, argumentos o campos actual. |
| 6805 | ` "Cobro por cabezas", ` | Incluye ` "Cobro por cabezas" ` en la lista de elementos, argumentos o campos actual. |
| 6809 | `` `Venta ${venta.numeroVenta} · ${balance.cantidadVendida} ${ `` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6813 | ` balance.cantidadVendida === 1 ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6817 | ` ? "bovino" ` | Continúa la expresión con ` ? "bovino" `. |
| 6821 | ` : "bovinos" ` | Continúa la expresión con ` : "bovinos" `. |
| 6825 | `` }`, `` | Abre o cierra los delimitadores de la estructura. |
| 6829 | ` cobro.monto, ` | Incluye ` cobro.monto ` en la lista de elementos, argumentos o campos actual. |
| 6833 | ` cobro.medio === "EFECTIVO" ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6837 | ` ? "Efectivo" ` | Continúa la expresión con ` ? "Efectivo" `. |
| 6841 | ` : cobro.medio, ` | Continúa la expresión con ` : cobro.medio, `. |
| 6845 | ` cobro.observacion ?? "", ` | Incluye ` cobro.observacion ?? "" ` en la lista de elementos, argumentos o campos actual. |
| 6849 | ` ]) ` | Abre o cierra los delimitadores de la estructura. |
| 6853 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 6861 | ` // Ingresos adicionales del lote. ` | Comentario que describe ` Ingresos adicionales del lote. `. |
| 6865 | ` const filasExtras = ` | Declara ` filasExtras ` con el tipo o valor que sigue. |
| 6869 | ` adicionales.ingresosAdicionalesLoteV2.map( ` | Transforma cada elemento mediante la función indicada. |
| 6873 | ` (extra) => [ ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 6877 | ` extra.fecha, ` | Incluye ` extra.fecha ` en la lista de elementos, argumentos o campos actual. |
| 6881 | ` extra.categoria, ` | Incluye ` extra.categoria ` en la lista de elementos, argumentos o campos actual. |
| 6885 | ` extra.concepto, ` | Incluye ` extra.concepto ` en la lista de elementos, argumentos o campos actual. |
| 6889 | ` extra.total, ` | Incluye ` extra.total ` en la lista de elementos, argumentos o campos actual. |
| 6893 | ` "", ` | Incluye ` "" ` en la lista de elementos, argumentos o campos actual. |
| 6897 | ` extra.observacion, ` | Incluye ` extra.observacion ` en la lista de elementos, argumentos o campos actual. |
| 6901 | ` ] ` | Abre o cierra los delimitadores de la estructura. |
| 6905 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 6913 | ` const filas = [ ` | Declara ` filas ` y le asigna ` [ `. |
| 6917 | ` ...filasIndividuales, ` | Continúa la expresión con ` ...filasIndividuales, `. |
| 6921 | ` ...filasCabezas, ` | Continúa la expresión con ` ...filasCabezas, `. |
| 6925 | ` ...filasExtras, ` | Continúa la expresión con ` ...filasExtras, `. |
| 6929 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 6937 | ` filas.sort( ` | Ordena la colección de acuerdo con el criterio indicado. |
| 6941 | ` (a, b) => b[0].localeCompare(a[0]) ` | Invoca ` .localeCompare ` con los argumentos indicados. |
| 6945 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 6953 | ` return { ` | Devuelve ` { ` al llamador. |
| 6957 | ` titulo: "Ingresos del lote", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Ingresos del lote" `. |
| 6965 | ` columnas: [ ` | Especifica el valor o tipo de ` columnas ` mediante ` [ `. |
| 6969 | ` "Fecha", ` | Incluye ` "Fecha" ` en la lista de elementos, argumentos o campos actual. |
| 6973 | ` "Tipo", ` | Incluye ` "Tipo" ` en la lista de elementos, argumentos o campos actual. |
| 6977 | ` "Concepto", ` | Incluye ` "Concepto" ` en la lista de elementos, argumentos o campos actual. |
| 6981 | ` "Importe Bs", ` | Incluye ` "Importe Bs" ` en la lista de elementos, argumentos o campos actual. |
| 6985 | ` "Medio", ` | Incluye ` "Medio" ` en la lista de elementos, argumentos o campos actual. |
| 6989 | ` "Observación", ` | Incluye ` "Observación" ` en la lista de elementos, argumentos o campos actual. |
| 6993 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 7001 | ` filas, ` | Incluye ` filas ` en la lista de elementos, argumentos o campos actual. |
| 7009 | ` nota: ` | Especifica el valor o tipo de ` nota ` con el contenido que sigue. |
| 7013 | ` "Los cobros por cabezas provienen de " + ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 7017 | ` "movimientos reales y se filtran por " + ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 7021 | ` "la fecha de cada pago, sin duplicar " + ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 7025 | ` "saldos acumulados.", ` | Incluye ` "saldos acumulados." ` en la lista de elementos, argumentos o campos actual. |
| 7029 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 7033 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7041 | ` const alimentacion = await gql<{ ` | Declara ` alimentacion ` y le asigna ` await gql<{ `. |
| 7045 | ` consumosLoteV2: Consumo[]; ` | Especifica el valor o tipo de ` consumosLoteV2 ` mediante ` Consumo[] `. |
| 7049 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 7053 | ` QUERY_ALIMENTACION, ` | Incluye ` QUERY_ALIMENTACION ` en la lista de elementos, argumentos o campos actual. |
| 7057 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 7061 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 7065 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7069 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 7077 | ` return { ` | Devuelve ` { ` al llamador. |
| 7081 | ` titulo: "Alimentación del lote", ` | Especifica el valor o tipo de ` titulo ` mediante ` "Alimentación del lote" `. |
| 7085 | ` columnas: [ ` | Especifica el valor o tipo de ` columnas ` mediante ` [ `. |
| 7089 | ` "Fecha", ` | Incluye ` "Fecha" ` en la lista de elementos, argumentos o campos actual. |
| 7093 | ` "Alimento", ` | Incluye ` "Alimento" ` en la lista de elementos, argumentos o campos actual. |
| 7097 | ` "Consumo kg", ` | Incluye ` "Consumo kg" ` en la lista de elementos, argumentos o campos actual. |
| 7101 | ` "Observación", ` | Incluye ` "Observación" ` en la lista de elementos, argumentos o campos actual. |
| 7105 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 7109 | ` filas: alimentacion.consumosLoteV2 ` | Especifica el valor o tipo de ` filas ` mediante ` alimentacion.consumosLoteV2 `. |
| 7113 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 7117 | ` (consumo) => ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 7121 | ` consumo.fecha >= FECHA_INICIAL && ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 7125 | ` consumo.fecha <= variables.hasta ` | Completa la declaración o expresión en ` prepararReporteBase ` con el fragmento indicado. |
| 7129 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 7133 | ` .map((consumo) => [ ` | Transforma cada elemento mediante la función indicada. |
| 7137 | ` consumo.fecha, ` | Incluye ` consumo.fecha ` en la lista de elementos, argumentos o campos actual. |
| 7141 | ` consumo.alimentoNombre, ` | Incluye ` consumo.alimentoNombre ` en la lista de elementos, argumentos o campos actual. |
| 7145 | ` consumo.cantidadKg, ` | Incluye ` consumo.cantidadKg ` en la lista de elementos, argumentos o campos actual. |
| 7149 | ` consumo.observacion ?? "", ` | Incluye ` consumo.observacion ?? "" ` en la lista de elementos, argumentos o campos actual. |
| 7153 | ` ]), ` | Abre o cierra los delimitadores de la estructura. |
| 7157 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 7161 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7169 | ` // ============================================ ` | Comentario o separador visual del código. |
| 7173 | ` // EXPORTAR CSV PARA EXCEL ` | Comentario que describe ` EXPORTAR CSV PARA EXCEL `. |
| 7177 | ` // ============================================ ` | Comentario o separador visual del código. |
| 7185 | ` function celdaCsv(texto: string): string { ` | Declara una función con el nombre ` celdaCsv `. |
| 7189 | ` const seguro = /^\s*[=+\-@]/.test(texto) ` | Invoca ` .test ` con los argumentos indicados y guarda el resultado en ` seguro `. |
| 7193 | `` ? `'${texto}` `` | Continúa la expresión con `` ? `'${texto}` ``. |
| 7197 | ` : texto; ` | Continúa la expresión con ` : texto; `. |
| 7205 | `` return `"${seguro.replace(/"/g, '""')}"`; `` | Devuelve `` `"${seguro.replace(/"/g, '""')}"` `` al llamador. |
| 7209 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7217 | ` function exportarCsv( ` | Declara una función con el nombre ` exportarCsv `. |
| 7221 | ` tabla: Tabla, ` | Especifica el valor o tipo de ` tabla ` mediante ` Tabla `. |
| 7225 | ` loteId: number, ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 7229 | ` tipo: Tipo ` | Especifica el valor o tipo de ` tipo ` mediante ` Tipo `. |
| 7233 | ` ): void { ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 7237 | ` const contenido = ` | Declara ` contenido ` con el tipo o valor que sigue. |
| 7241 | ` "\uFEFF" + ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 7245 | ` [tabla.columnas, ...tabla.filas] ` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 7249 | ` .map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 7253 | ` fila.map(celdaCsv).join(";") ` | Transforma cada elemento mediante la función indicada. |
| 7257 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 7261 | ` .join("\r\n"); ` | Invoca ` .join ` con los argumentos indicados. |
| 7269 | ` const url = URL.createObjectURL( ` | Invoca ` URL.createObjectURL ` con los argumentos indicados y guarda el resultado en ` url `. |
| 7273 | ` new Blob([contenido], { ` | Invoca ` Blob ` con los argumentos indicados. |
| 7277 | ` type: "text/csv;charset=utf-8", ` | Especifica el valor o tipo de ` type ` mediante ` "text/csv;charset=utf-8" `. |
| 7281 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 7285 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 7293 | ` const enlace = ` | Declara ` enlace ` con el tipo o valor que sigue. |
| 7297 | ` document.createElement("a"); ` | Crea un elemento DOM de la etiqueta indicada. |
| 7305 | ` enlace.href = url; ` | Configura la dirección de destino de ` enlace.href ` con ` url `. |
| 7309 | ` enlace.download = ` | Asigna la propiedad ` enlace.download ` con `  `. |
| 7313 | `` `${tipo}-lote-${loteId}.csv`; `` | Completa la declaración o expresión en ` exportarCsv ` con el fragmento indicado. |
| 7321 | ` document.body.appendChild(enlace); ` | Invoca ` document.body.appendChild ` con los argumentos indicados. |
| 7325 | ` enlace.click(); ` | Invoca ` enlace.click ` con los argumentos indicados. |
| 7329 | ` enlace.remove(); ` | Invoca ` enlace.remove ` con los argumentos indicados. |
| 7337 | ` URL.revokeObjectURL(url); ` | Invoca ` URL.revokeObjectURL ` con los argumentos indicados. |
| 7341 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7349 | ` // ============================================ ` | Comentario o separador visual del código. |
| 7353 | ` // EXPORTACIÓN MEDIANTE IMPRESIÓN A PDF ` | Comentario que describe ` EXPORTACIÓN MEDIANTE IMPRESIÓN A PDF `. |
| 7357 | ` // ============================================ ` | Comentario o separador visual del código. |
| 7365 | ` function htmlSeguro(valor: string): string { ` | Declara una función con el nombre ` htmlSeguro `. |
| 7369 | ` return valor ` | Devuelve ` valor ` al llamador. |
| 7373 | ` .replace(/&/g, "&amp;") ` | Invoca ` .replace ` con los argumentos indicados. |
| 7377 | ` .replace(/</g, "&lt;") ` | Invoca ` .replace ` con los argumentos indicados. |
| 7381 | ` .replace(/>/g, "&gt;") ` | Invoca ` .replace ` con los argumentos indicados. |
| 7385 | ` .replace(/"/g, "&quot;") ` | Invoca ` .replace ` con los argumentos indicados. |
| 7389 | ` .replace(/'/g, "&#39;"); ` | Invoca ` .replace ` con los argumentos indicados. |
| 7393 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7401 | ` function mostrarInforme( ` | Declara una función con el nombre ` mostrarInforme `. |
| 7405 | ` ventana: Window, ` | Especifica el valor o tipo de ` ventana ` mediante ` Window `. |
| 7409 | ` tabla: Tabla, ` | Especifica el valor o tipo de ` tabla ` mediante ` Tabla `. |
| 7413 | ` loteId: number, ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 7414 | ` origen: string ` | Especifica el valor o tipo de ` origen ` mediante ` string `. |
| 7418 | ` ): void { ` | Completa la declaración o expresión en ` mostrarInforme ` con el fragmento indicado. |
| 7422 | ` const filas = tabla.filas.length ` | Declara ` filas ` y le asigna ` tabla.filas.length `. |
| 7426 | ` ? tabla.filas ` | Continúa la expresión con ` ? tabla.filas `. |
| 7430 | ` : [ ` | Continúa la expresión con ` : [ `. |
| 7434 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 7438 | ` "Sin registros", ` | Incluye ` "Sin registros" ` en la lista de elementos, argumentos o campos actual. |
| 7442 | ` ...tabla.columnas ` | Continúa la expresión con ` ...tabla.columnas `. |
| 7446 | ` .slice(1) ` | Invoca ` .slice ` con los argumentos indicados. |
| 7450 | ` .map(() => ""), ` | Transforma cada elemento mediante la función indicada. |
| 7454 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 7458 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 7466 | `` const pagina = ` `` | Declara ` pagina ` y le asigna `` ` ``. |
| 7470 | ` <!doctype html> ` | Completa la declaración o expresión en ` mostrarInforme ` con el fragmento indicado. |
| 7474 | ` <html lang="es"> ` | Abre el elemento ` html `. |
| 7478 | ` <head> ` | Abre el elemento ` head `. |
| 7482 | ` <meta charset="utf-8"/> ` | Abre el elemento ` meta `. |
| 7486 | ` <title>${htmlSeguro(tabla.titulo)}</title> ` | Abre el elemento ` title `. |
| 7490 | ` <style> ` | Abre el elemento ` style `. |
| 7494 | ` body { ` | Aporta texto o contenido al elemento abierto. |
| 7498 | ` font-family: Arial, sans-serif; ` | Especifica el valor o tipo de ` font-family ` mediante ` Arial, sans-serif `. |
| 7502 | ` color: #1c2c50; ` | Especifica el valor o tipo de ` color ` mediante ` #1c2c50 `. |
| 7506 | ` padding: 24px; ` | Especifica el valor o tipo de ` padding ` mediante ` 24px `. |
| 7510 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7514 | ` h1 { font-size: 22px; } ` | Aporta texto o contenido al elemento abierto. |
| 7518 | ` p { font-size: 12px; } ` | Aporta texto o contenido al elemento abierto. |
| 7522 | ` table { ` | Aporta texto o contenido al elemento abierto. |
| 7526 | ` width: 100%; ` | Especifica el valor o tipo de ` width ` mediante ` 100% `. |
| 7530 | ` border-collapse: collapse; ` | Especifica el valor o tipo de ` border-collapse ` mediante ` collapse `. |
| 7534 | ` font-size: 10px; ` | Especifica el valor o tipo de ` font-size ` mediante ` 10px `. |
| 7538 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7542 | ` th, td { ` | Aporta texto o contenido al elemento abierto. |
| 7546 | ` border: 1px solid #cbd5e1; ` | Especifica el valor o tipo de ` border ` mediante ` 1px solid #cbd5e1 `. |
| 7550 | ` padding: 7px; ` | Especifica el valor o tipo de ` padding ` mediante ` 7px `. |
| 7554 | ` text-align: left; ` | Especifica el valor o tipo de ` text-align ` mediante ` left `. |
| 7558 | ` word-break: break-word; ` | Especifica el valor o tipo de ` word-break ` mediante ` break-word `. |
| 7562 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7566 | ` th { ` | Aporta texto o contenido al elemento abierto. |
| 7570 | ` background: #1c2c50; ` | Especifica el valor o tipo de ` background ` mediante ` #1c2c50 `. |
| 7574 | ` color: #fff; ` | Especifica el valor o tipo de ` color ` mediante ` #fff `. |
| 7578 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7582 | ` tr:nth-child(even) { ` | Especifica el valor o tipo de ` tr ` mediante ` nth-child(even) { `. |
| 7586 | ` background: #f5f6f8; ` | Especifica el valor o tipo de ` background ` mediante ` #f5f6f8 `. |
| 7590 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7594 | ` @page { ` | Aporta texto o contenido al elemento abierto. |
| 7598 | ` size: A4 landscape; ` | Especifica el valor o tipo de ` size ` mediante ` A4 landscape `. |
| 7602 | ` margin: 15mm; ` | Especifica el valor o tipo de ` margin ` mediante ` 15mm `. |
| 7606 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7610 | ` </style> ` | Cierra el elemento ` style `. |
| 7614 | ` </head> ` | Cierra el elemento ` head `. |
| 7618 | ` <body> ` | Abre el elemento ` body `. |
| 7622 | ` <h1>${htmlSeguro(tabla.titulo)}</h1> ` | Muestra el encabezado principal. |
| 7626 | ` <p> ` | Añade un párrafo. |
| 7630 | ` BoviMec-V2 · Lote ${loteId} ` | Aporta texto o contenido al elemento abierto. |
| 7634 | ` · Emitido ${hoyBolivia()} ` | Invoca ` hoyBolivia ` con los argumentos indicados. |
| 7638 | ` </p> ` | Cierra el elemento ` p `. |
| 7642 | ` <table> ` | Organiza datos en una tabla. |
| 7646 | ` <thead> ` | Agrupa las filas de encabezado. |
| 7650 | ` <tr> ` | Define una fila de la tabla. |
| 7654 | ` ${tabla.columnas ` | Aporta texto o contenido al elemento abierto. |
| 7658 | ` .map( ` | Transforma cada elemento mediante la función indicada. |
| 7662 | ` (columna) => ` | Aporta texto o contenido al elemento abierto. |
| 7666 | `` `<th>${htmlSeguro(columna)}</th>` `` | Invoca ` htmlSeguro ` con los argumentos indicados. |
| 7670 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 7674 | ` .join("")} ` | Invoca ` .join ` con los argumentos indicados. |
| 7678 | ` </tr> ` | Cierra el elemento ` tr `. |
| 7682 | ` </thead> ` | Cierra el elemento ` thead `. |
| 7686 | ` <tbody> ` | Agrupa las filas de datos. |
| 7690 | ` ${filas ` | Aporta texto o contenido al elemento abierto. |
| 7694 | ` .map( ` | Transforma cada elemento mediante la función indicada. |
| 7698 | `` (fila) => ` `` | Aporta texto o contenido al elemento abierto. |
| 7702 | ` <tr> ` | Define una fila de la tabla. |
| 7706 | ` ${fila ` | Aporta texto o contenido al elemento abierto. |
| 7710 | ` .map( ` | Transforma cada elemento mediante la función indicada. |
| 7714 | ` (celda) => ` | Aporta texto o contenido al elemento abierto. |
| 7718 | `` `<td>${htmlSeguro(celda)}</td>` `` | Invoca ` htmlSeguro ` con los argumentos indicados. |
| 7722 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 7726 | ` .join("")} ` | Invoca ` .join ` con los argumentos indicados. |
| 7730 | ` </tr> ` | Cierra el elemento ` tr `. |
| 7734 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 7738 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 7742 | ` .join("")} ` | Invoca ` .join ` con los argumentos indicados. |
| 7746 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 7750 | ` </table> ` | Cierra el elemento ` table `. |
| 7754 | ` ${ ` | Completa la declaración o expresión en ` mostrarInforme ` con el fragmento indicado. |
| 7758 | ` tabla.nota ` | Completa la declaración o expresión en ` mostrarInforme ` con el fragmento indicado. |
| 7762 | `` ? `<p>${htmlSeguro(tabla.nota)}</p>` `` | Invoca ` htmlSeguro ` con los argumentos indicados. |
| 7766 | ` : "" ` | Continúa la expresión con ` : "" `. |
| 7770 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7774 | ` </body> ` | Cierra el elemento ` body `. |
| 7778 | ` </html> ` | Cierra el elemento ` html `. |
| 7782 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 7790 | ` ventana.document.open(); ` | Prepara el documento de la pestaña para recibir contenido. |
| 7791 | ` ventana.document.write(pagina); ` | Escribe el contenido HTML en la pestaña del informe. |
| 7792 | ` agregarNavegacionImpresion(ventana, origen, "Volver a reportes"); ` | Añade al informe los controles de regreso e impresión. |
| 7793 | ` ventana.document.close(); ` | Finaliza la escritura del documento. |
| 7794 | ` ventana.focus(); ` | Solicita mostrar la pestaña del informe en primer plano. |
| 7798 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7806 | ` // ============================================ ` | Comentario o separador visual del código. |
| 7810 | ` // COMPONENTE PRINCIPAL ` | Comentario que describe ` COMPONENTE PRINCIPAL `. |
| 7814 | ` // ============================================ ` | Comentario o separador visual del código. |
| 7826 | ` type ConciliacionResumenV2 = { ` | Declara un tipo con el nombre ` ConciliacionResumenV2 `. |
| 7830 | ` resumenCabezasLoteV2: { ` | Especifica el valor o tipo de ` resumenCabezasLoteV2 ` mediante ` { `. |
| 7834 | ` cantidadInicial: number; ` | Especifica el valor o tipo de ` cantidadInicial ` mediante ` number `. |
| 7838 | ` bajas: number; ` | Especifica el valor o tipo de ` bajas ` mediante ` number `. |
| 7842 | ` ventasConfirmadas: number; ` | Especifica el valor o tipo de ` ventasConfirmadas ` mediante ` number `. |
| 7846 | ` cabezasActuales: number; ` | Especifica el valor o tipo de ` cabezasActuales ` mediante ` number `. |
| 7850 | ` modoCompatible: boolean; ` | Especifica el valor o tipo de ` modoCompatible ` mediante ` boolean `. |
| 7854 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 7858 | ` balanceEconomicoLoteV2: { ` | Especifica el valor o tipo de ` balanceEconomicoLoteV2 ` mediante ` { `. |
| 7862 | ` flujoOperativoParcial: string; ` | Especifica el valor o tipo de ` flujoOperativoParcial ` mediante ` string `. |
| 7866 | ` costoCompraVendidos: string; ` | Especifica el valor o tipo de ` costoCompraVendidos ` mediante ` string `. |
| 7870 | ` margenEstimadoPeriodo: string \| null; ` | Especifica el valor o tipo de ` margenEstimadoPeriodo ` mediante ` string \| null `. |
| 7874 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 7878 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 7886 | `` const QUERY_CONCILIACION_RESUMEN_V2 = ` `` | Declara ` QUERY_CONCILIACION_RESUMEN_V2 ` y le asigna `` ` ``. |
| 7890 | ` query ConciliacionResumenV2( ` | Declara una operación GraphQL de tipo ` query ` llamada ` ConciliacionResumenV2 `. |
| 7894 | ` $loteId: ID! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $loteId: ID! `. |
| 7898 | ` $inicio: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $inicio: Date! `. |
| 7902 | ` $fin: Date! ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` $fin: Date! `. |
| 7906 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 7910 | ` resumenCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` resumenCabezasLoteV2 ` y abre su selección de campos internos. |
| 7914 | ` cantidadInicial ` | Solicita los campos GraphQL ` cantidadInicial ` para esta respuesta. |
| 7918 | ` bajas ` | Solicita los campos GraphQL ` bajas ` para esta respuesta. |
| 7922 | ` ventasConfirmadas ` | Solicita los campos GraphQL ` ventasConfirmadas ` para esta respuesta. |
| 7926 | ` cabezasActuales ` | Solicita los campos GraphQL ` cabezasActuales ` para esta respuesta. |
| 7930 | ` modoCompatible ` | Solicita los campos GraphQL ` modoCompatible ` para esta respuesta. |
| 7934 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7942 | ` balanceEconomicoLoteV2( ` | Invoca ` balanceEconomicoLoteV2 ` con los argumentos indicados. |
| 7946 | ` loteId: $loteId ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` loteId: $loteId `. |
| 7950 | ` fechaInicio: $inicio ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaInicio: $inicio `. |
| 7954 | ` fechaFin: $fin ` | Especifica valores o tipos para los argumentos GraphQL indicados en ` fechaFin: $fin `. |
| 7958 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 7962 | ` flujoOperativoParcial ` | Solicita los campos GraphQL ` flujoOperativoParcial ` para esta respuesta. |
| 7966 | ` costoCompraVendidos ` | Solicita los campos GraphQL ` costoCompraVendidos ` para esta respuesta. |
| 7970 | ` margenEstimadoPeriodo ` | Solicita los campos GraphQL ` margenEstimadoPeriodo ` para esta respuesta. |
| 7974 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7978 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 7982 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 7990 | ` async function prepararReporte( ` | Declara una función con el nombre ` prepararReporte `. |
| 7994 | ` tipo: Tipo, ` | Especifica el valor o tipo de ` tipo ` mediante ` Tipo `. |
| 7998 | ` loteId: number ` | Especifica el valor o tipo de ` loteId ` mediante ` number `. |
| 8002 | ` ): Promise<Tabla> { ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8003 | ` if (tipo === "mensual") { ` | Decide si ejecuta la rama según ` (tipo === "mensual") `. |
| 8004 | ` return prepararBalanceMensualV2( ` | Devuelve ` prepararBalanceMensualV2( ` al llamador. |
| 8005 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 8006 | ` gql, ` | Incluye ` gql ` en la lista de elementos, argumentos o campos actual. |
| 8007 | ` hoyBolivia ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8008 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8009 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8014 | ` const base = await prepararReporteBase(tipo, loteId); ` | Invoca ` prepararReporteBase ` con los argumentos indicados y guarda el resultado en ` base `. |
| 8022 | ` // Aclarar la naturaleza de las compras en Gastos. ` | Comentario que describe ` Aclarar la naturaleza de las compras en Gastos. `. |
| 8026 | ` if (tipo === "gastos") { ` | Decide si ejecuta la rama según ` (tipo === "gastos") `. |
| 8030 | ` return { ` | Devuelve ` { ` al llamador. |
| 8034 | ` ...base, ` | Continúa la expresión con ` ...base, `. |
| 8038 | ` nota: ` | Especifica el valor o tipo de ` nota ` con el contenido que sigue. |
| 8042 | ` "Las compras de ganado registradas como " + ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8046 | ` "gasto de origen corresponden a adquisiciones " + ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8050 | ` "de inventario. No deben duplicarse como " + ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8054 | ` "gastos operativos al calcular el margen.", ` | Incluye ` "gastos operativos al calcular el margen." ` en la lista de elementos, argumentos o campos actual. |
| 8058 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 8062 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8070 | ` // Conservar todos los demás reportes originales. ` | Comentario que describe ` Conservar todos los demás reportes originales. `. |
| 8074 | ` if (tipo !== "general") { ` | Decide si ejecuta la rama según ` (tipo !== "general") `. |
| 8078 | ` return base; ` | Devuelve ` base ` al llamador. |
| 8082 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8090 | ` const datos = await gql<ConciliacionResumenV2>( ` | Declara ` datos ` y le asigna ` await gql<ConciliacionResumenV2>( `. |
| 8094 | ` QUERY_CONCILIACION_RESUMEN_V2, ` | Incluye ` QUERY_CONCILIACION_RESUMEN_V2 ` en la lista de elementos, argumentos o campos actual. |
| 8098 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 8102 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 8106 | ` inicio: FECHA_INICIAL, ` | Especifica el valor o tipo de ` inicio ` mediante ` FECHA_INICIAL `. |
| 8110 | ` fin: hoyBolivia(), ` | Especifica el valor o tipo de ` fin ` mediante ` hoyBolivia() `. |
| 8114 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8118 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8128 | ` // BOVIMEC_VALORACION_RESUMEN_FIX ` | Comentario que describe ` BOVIMEC_VALORACION_RESUMEN_FIX `. |
| 8130 | ` const respuestaValoracion = await gql<{ ` | Declara ` respuestaValoracion ` y le asigna ` await gql<{ `. |
| 8132 | ` valoracionCabezasLoteV2: { ` | Especifica el valor o tipo de ` valoracionCabezasLoteV2 ` mediante ` { `. |
| 8134 | ` comprasRegistradas: number; ` | Especifica el valor o tipo de ` comprasRegistradas ` mediante ` number `. |
| 8136 | ` cabezasCompradas: number; ` | Especifica el valor o tipo de ` cabezasCompradas ` mediante ` number `. |
| 8138 | ` compraTotal: string; ` | Especifica el valor o tipo de ` compraTotal ` mediante ` string `. |
| 8140 | ` precioUnitarioUniforme: string \| null; ` | Especifica el valor o tipo de ` precioUnitarioUniforme ` mediante ` string \| null `. |
| 8142 | ` costoBajasEstimado: string \| null; ` | Especifica el valor o tipo de ` costoBajasEstimado ` mediante ` string \| null `. |
| 8144 | ` valorInventarioEstimado: string \| null; ` | Especifica el valor o tipo de ` valorInventarioEstimado ` mediante ` string \| null `. |
| 8146 | ` conciliado: boolean; ` | Especifica el valor o tipo de ` conciliado ` mediante ` boolean `. |
| 8148 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 8150 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 8152 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 8154 | `` ` `` | Abre o cierra los delimitadores de la estructura. |
| 8156 | ` query ValoracionParaReporte($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ValoracionParaReporte `. |
| 8158 | ` valoracionCabezasLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` valoracionCabezasLoteV2 ` y abre su selección de campos internos. |
| 8160 | ` comprasRegistradas ` | Solicita los campos GraphQL ` comprasRegistradas ` para esta respuesta. |
| 8162 | ` cabezasCompradas ` | Solicita los campos GraphQL ` cabezasCompradas ` para esta respuesta. |
| 8164 | ` compraTotal ` | Solicita los campos GraphQL ` compraTotal ` para esta respuesta. |
| 8166 | ` precioUnitarioUniforme ` | Solicita los campos GraphQL ` precioUnitarioUniforme ` para esta respuesta. |
| 8168 | ` costoBajasEstimado ` | Solicita los campos GraphQL ` costoBajasEstimado ` para esta respuesta. |
| 8170 | ` valorInventarioEstimado ` | Solicita los campos GraphQL ` valorInventarioEstimado ` para esta respuesta. |
| 8172 | ` conciliado ` | Solicita los campos GraphQL ` conciliado ` para esta respuesta. |
| 8174 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 8176 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8178 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8180 | `` `, `` | Abre o cierra los delimitadores de la estructura. |
| 8182 | ` { loteId: String(loteId) } ` | Invoca ` String ` con los argumentos indicados. |
| 8184 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8188 | ` const valoracion = ` | Declara ` valoracion ` con el tipo o valor que sigue. |
| 8190 | ` respuestaValoracion.valoracionCabezasLoteV2; ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8194 | ` if (!valoracion) { ` | Decide si ejecuta la rama según ` (!valoracion) `. |
| 8196 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 8198 | ` "El backend no devolvió la valoración del lote." ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8200 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8202 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8206 | ` const cabezas = datos.resumenCabezasLoteV2; ` | Declara ` cabezas ` y le asigna ` datos.resumenCabezasLoteV2 `. |
| 8210 | ` const balance = datos.balanceEconomicoLoteV2; ` | Declara ` balance ` y le asigna ` datos.balanceEconomicoLoteV2 `. |
| 8218 | ` if (!cabezas \|\| !balance) { ` | Decide si ejecuta la rama según ` (!cabezas \|\| !balance) `. |
| 8222 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 8226 | ` "No se pudo conciliar el resumen financiero." ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8230 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8234 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8242 | ` const cantidades = [ ` | Declara ` cantidades ` y le asigna ` [ `. |
| 8246 | ` cabezas.cantidadInicial, ` | Incluye ` cabezas.cantidadInicial ` en la lista de elementos, argumentos o campos actual. |
| 8250 | ` cabezas.bajas, ` | Incluye ` cabezas.bajas ` en la lista de elementos, argumentos o campos actual. |
| 8254 | ` cabezas.ventasConfirmadas, ` | Incluye ` cabezas.ventasConfirmadas ` en la lista de elementos, argumentos o campos actual. |
| 8258 | ` cabezas.cabezasActuales, ` | Incluye ` cabezas.cabezasActuales ` en la lista de elementos, argumentos o campos actual. |
| 8262 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 8270 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 8274 | ` cabezas.modoCompatible && ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8278 | ` !cantidades.every( ` | Invoca ` cantidades.every ` con los argumentos indicados. |
| 8282 | ` (cantidad) => ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8286 | ` Number.isSafeInteger(cantidad) && ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 8290 | ` cantidad >= 0 ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8294 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 8298 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 8302 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 8306 | ` "El balance contiene cantidades de ganado inválidas." ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8310 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8314 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8322 | ` const conciliado = ` | Declara ` conciliado ` con el tipo o valor que sigue. |
| 8326 | ` cabezas.cantidadInicial === ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8330 | ` cabezas.ventasConfirmadas + ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8334 | ` cabezas.bajas + ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8338 | ` cabezas.cabezasActuales; ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8346 | ` // Quitar indicadores antiguos que podrían ` | Comentario que describe ` Quitar indicadores antiguos que podrían `. |
| 8350 | ` // duplicar o recalcular incorrectamente el flujo. ` | Comentario que describe ` duplicar o recalcular incorrectamente el flujo. `. |
| 8354 | ` const filas = base.filas ` | Declara ` filas ` y le asigna ` base.filas `. |
| 8358 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 8362 | ` ([concepto]) => ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8366 | ` !/^(flujo (registrado\|operativo parcial)\|costo.*compra.*vendid\|margen estimado\|estado de conciliaci[oó]n)/i.test( ` | Invoca ` i.test ` con los argumentos indicados. |
| 8370 | ` concepto ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8374 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 8378 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 8382 | ` .map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 8386 | ` /^gastos bs$/i.test(fila[0]) ` | Invoca ` i.test ` con los argumentos indicados. |
| 8390 | ` ? [ ` | Continúa la expresión con ` ? [ `. |
| 8394 | ` "Gastos operativos según balance Bs", ` | Incluye ` "Gastos operativos según balance Bs" ` en la lista de elementos, argumentos o campos actual. |
| 8398 | ` fila[1], ` | Incluye ` fila[1] ` en la lista de elementos, argumentos o campos actual. |
| 8402 | ` ] ` | Abre o cierra los delimitadores de la estructura. |
| 8406 | ` : fila ` | Continúa la expresión con ` : fila `. |
| 8410 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8418 | ` // Indicadores económicos reales de Django. ` | Comentario que describe ` Indicadores económicos reales de Django. `. |
| 8422 | ` filas.push( ` | Invoca ` filas.push ` con los argumentos indicados. |
| 8426 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8430 | ` "Flujo operativo parcial según balance Bs", ` | Incluye ` "Flujo operativo parcial según balance Bs" ` en la lista de elementos, argumentos o campos actual. |
| 8434 | ` balance.flujoOperativoParcial, ` | Incluye ` balance.flujoOperativoParcial ` en la lista de elementos, argumentos o campos actual. |
| 8438 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8442 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8446 | ` "Costo de compra de vendidos Bs", ` | Incluye ` "Costo de compra de vendidos Bs" ` en la lista de elementos, argumentos o campos actual. |
| 8450 | ` balance.costoCompraVendidos, ` | Incluye ` balance.costoCompraVendidos ` en la lista de elementos, argumentos o campos actual. |
| 8454 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8458 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8462 | ` "Margen estimado según balance Bs", ` | Incluye ` "Margen estimado según balance Bs" ` en la lista de elementos, argumentos o campos actual. |
| 8466 | ` balance.margenEstimadoPeriodo ?? ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8470 | ` "No calculable", ` | Incluye ` "No calculable" ` en la lista de elementos, argumentos o campos actual. |
| 8474 | ` ] ` | Abre o cierra los delimitadores de la estructura. |
| 8478 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8486 | ` // Agregar cantidades solamente cuando el lote ` | Comentario que describe ` Agregar cantidades solamente cuando el lote `. |
| 8490 | ` // utiliza la modalidad compatible de cabezas. ` | Comentario que describe ` utiliza la modalidad compatible de cabezas. `. |
| 8494 | ` if (cabezas.modoCompatible) { ` | Decide si ejecuta la rama según ` (cabezas.modoCompatible) `. |
| 8498 | ` filas.push( ` | Invoca ` filas.push ` con los argumentos indicados. |
| 8502 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8506 | ` "Cabezas iniciales", ` | Incluye ` "Cabezas iniciales" ` en la lista de elementos, argumentos o campos actual. |
| 8510 | ` String(cabezas.cantidadInicial), ` | Invoca ` String ` con los argumentos indicados. |
| 8514 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8518 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8522 | ` "Cabezas vendidas", ` | Incluye ` "Cabezas vendidas" ` en la lista de elementos, argumentos o campos actual. |
| 8526 | ` String(cabezas.ventasConfirmadas), ` | Invoca ` String ` con los argumentos indicados. |
| 8530 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8534 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8538 | ` "Cabezas dadas de baja", ` | Incluye ` "Cabezas dadas de baja" ` en la lista de elementos, argumentos o campos actual. |
| 8542 | ` String(cabezas.bajas), ` | Invoca ` String ` con los argumentos indicados. |
| 8546 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8550 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8554 | ` "Cabezas restantes", ` | Incluye ` "Cabezas restantes" ` en la lista de elementos, argumentos o campos actual. |
| 8558 | ` String(cabezas.cabezasActuales), ` | Invoca ` String ` con los argumentos indicados. |
| 8562 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8566 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8570 | ` "Conciliación de cabezas", ` | Incluye ` "Conciliación de cabezas" ` en la lista de elementos, argumentos o campos actual. |
| 8574 | ` conciliado ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8578 | ` ? "COINCIDE" ` | Continúa la expresión con ` ? "COINCIDE" `. |
| 8582 | ` : "PENDIENTE DE REVISIÓN", ` | Continúa la expresión con ` : "PENDIENTE DE REVISIÓN", `. |
| 8586 | ` ] ` | Abre o cierra los delimitadores de la estructura. |
| 8590 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8594 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8604 | ` // Compras e inventario al costo histórico. ` | Comentario que describe ` Compras e inventario al costo histórico. `. |
| 8606 | ` if (valoracion.comprasRegistradas > 0) { ` | Decide si ejecuta la rama según ` (valoracion.comprasRegistradas > 0) `. |
| 8608 | ` filas.push( ` | Invoca ` filas.push ` con los argumentos indicados. |
| 8610 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8612 | ` "Compras colectivas registradas", ` | Incluye ` "Compras colectivas registradas" ` en la lista de elementos, argumentos o campos actual. |
| 8614 | ` String(valoracion.comprasRegistradas), ` | Invoca ` String ` con los argumentos indicados. |
| 8616 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8618 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8620 | ` "Cabezas compradas", ` | Incluye ` "Cabezas compradas" ` en la lista de elementos, argumentos o campos actual. |
| 8622 | ` String(valoracion.cabezasCompradas), ` | Invoca ` String ` con los argumentos indicados. |
| 8624 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8626 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8628 | ` "Inversión en compra de ganado Bs", ` | Incluye ` "Inversión en compra de ganado Bs" ` en la lista de elementos, argumentos o campos actual. |
| 8630 | ` valoracion.compraTotal, ` | Incluye ` valoracion.compraTotal ` en la lista de elementos, argumentos o campos actual. |
| 8632 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8634 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8636 | ` "Precio de compra uniforme Bs", ` | Incluye ` "Precio de compra uniforme Bs" ` en la lista de elementos, argumentos o campos actual. |
| 8638 | ` valoracion.precioUnitarioUniforme ?? ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8640 | ` "No calculable", ` | Incluye ` "No calculable" ` en la lista de elementos, argumentos o campos actual. |
| 8642 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8644 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8646 | ` "Costo estimado de bajas Bs", ` | Incluye ` "Costo estimado de bajas Bs" ` en la lista de elementos, argumentos o campos actual. |
| 8648 | ` valoracion.costoBajasEstimado ?? ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8650 | ` "No calculable", ` | Incluye ` "No calculable" ` en la lista de elementos, argumentos o campos actual. |
| 8652 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8654 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8656 | ` "Valor inventario restante al costo Bs", ` | Incluye ` "Valor inventario restante al costo Bs" ` en la lista de elementos, argumentos o campos actual. |
| 8658 | ` valoracion.valorInventarioEstimado ?? ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8660 | ` "No calculable", ` | Incluye ` "No calculable" ` en la lista de elementos, argumentos o campos actual. |
| 8662 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8664 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8666 | ` "Conciliación del costo de compra", ` | Incluye ` "Conciliación del costo de compra" ` en la lista de elementos, argumentos o campos actual. |
| 8668 | ` valoracion.conciliado ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8670 | ` ? "COINCIDE" ` | Continúa la expresión con ` ? "COINCIDE" `. |
| 8672 | ` : "PENDIENTE", ` | Continúa la expresión con ` : "PENDIENTE", `. |
| 8674 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8676 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8678 | ` "Observación de valoración", ` | Incluye ` "Observación de valoración" ` en la lista de elementos, argumentos o campos actual. |
| 8680 | ` valoracion.observacion, ` | Incluye ` valoracion.observacion ` en la lista de elementos, argumentos o campos actual. |
| 8682 | ` ] ` | Abre o cierra los delimitadores de la estructura. |
| 8684 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8686 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 8688 | ` filas.push( ` | Invoca ` filas.push ` con los argumentos indicados. |
| 8690 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8692 | ` "Compras colectivas registradas", ` | Incluye ` "Compras colectivas registradas" ` en la lista de elementos, argumentos o campos actual. |
| 8694 | ` "0", ` | Incluye ` "0" ` en la lista de elementos, argumentos o campos actual. |
| 8696 | ` ], ` | Abre o cierra los delimitadores de la estructura. |
| 8698 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 8700 | ` "Valoración del inventario", ` | Incluye ` "Valoración del inventario" ` en la lista de elementos, argumentos o campos actual. |
| 8702 | ` "No calculable: sin compras colectivas", ` | Incluye ` "No calculable: sin compras colectivas" ` en la lista de elementos, argumentos o campos actual. |
| 8704 | ` ] ` | Abre o cierra los delimitadores de la estructura. |
| 8706 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8708 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8712 | ` return { ` | Devuelve ` { ` al llamador. |
| 8716 | ` ...base, ` | Continúa la expresión con ` ...base, `. |
| 8720 | ` filas, ` | Incluye ` filas ` en la lista de elementos, argumentos o campos actual. |
| 8724 | ` nota: ` | Especifica el valor o tipo de ` nota ` con el contenido que sigue. |
| 8728 | ` "Las compras de ganado pueden aparecer como " + ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8732 | ` "gasto de origen, pero sus costos no deben " + ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8736 | ` "descontarse por duplicado. El flujo parcial " + ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8740 | ` "y el margen estimado provienen del backend; " + ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8744 | ` "no equivalen a utilidad neta. La conciliación " + ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8748 | ` "de cabezas corresponde a movimientos del lote " + ` | Completa la declaración o expresión en ` prepararReporte ` con el fragmento indicado. |
| 8752 | ` "y no valida las fichas individuales.", ` | Incluye ` "y no valida las fichas individuales." ` en la lista de elementos, argumentos o campos actual. |
| 8756 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 8760 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8768 | ` export default function GestionReportesV2({ ` | Declara una función con el nombre ` GestionReportesV2 `. |
| 8772 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 8773 | ` archivado = false, ` | Asigna o pasa ` false ` al nombre ` archivado `. |
| 8777 | ` }: Props) { ` | Completa la declaración o expresión en ` GestionReportesV2 ` con el fragmento indicado. |
| 8781 | ` const [generando, setGenerando] = ` | Declara ` [generando, setGenerando] ` con el tipo o valor que sigue. |
| 8785 | ` useState<string \| null>(null); ` | Completa la declaración o expresión en ` GestionReportesV2 ` con el fragmento indicado. |
| 8793 | ` const [error, setError] = ` | Declara ` [error, setError] ` con el tipo o valor que sigue. |
| 8797 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 8805 | ` const [mensaje, setMensaje] = ` | Declara ` [mensaje, setMensaje] ` con el tipo o valor que sigue. |
| 8809 | ` useState(""); ` | Declara un estado de React y la función para actualizarlo. |
| 8817 | ` async function exportar( ` | Declara una función con el nombre ` exportar `. |
| 8821 | ` tipo: Tipo, ` | Especifica el valor o tipo de ` tipo ` mediante ` Tipo `. |
| 8825 | ` formato: Formato ` | Especifica el valor o tipo de ` formato ` mediante ` Formato `. |
| 8829 | ` ): Promise<void> { ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 8833 | ` if (generando) return; ` | Decide si ejecuta la rama según ` (generando) return; `. |
| 8841 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 8845 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 8853 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 8857 | ` !Number.isSafeInteger(loteId) \|\| ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 8861 | ` loteId < 1 ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 8865 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 8869 | ` setError("El lote no es válido."); ` | Invoca ` setError ` con los argumentos indicados. |
| 8873 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 8877 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8885 | ` const origen = window.location.href; ` | Declara ` origen ` y le asigna ` window.location.href `. |
| 8886 | ` const ventana = ` | Declara ` ventana ` con el tipo o valor que sigue. |
| 8890 | ` formato === "pdf" ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 8894 | ` ? window.open("", "_blank") ` | Abre el documento, archivo o ventana indicada según el objeto receptor. |
| 8898 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 8906 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 8910 | ` formato === "pdf" && ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 8914 | ` !ventana ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 8918 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 8922 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 8926 | ` "Permite ventanas emergentes para ver el informe." ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 8930 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8934 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 8938 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 8946 | `` setGenerando(`${tipo}-${formato}`); `` | Invoca ` setGenerando ` con los argumentos indicados. |
| 8954 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 8958 | ` const tabla = await prepararReporte( ` | Invoca ` prepararReporte ` con los argumentos indicados y guarda el resultado en ` tabla `. |
| 8962 | ` tipo, ` | Incluye ` tipo ` en la lista de elementos, argumentos o campos actual. |
| 8966 | ` loteId ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 8970 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 8978 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 8982 | ` formato === "pdf" && ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 8986 | ` ventana ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 8990 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 8994 | ` mostrarInforme( ` | Invoca ` mostrarInforme ` con los argumentos indicados. |
| 8998 | ` ventana, ` | Incluye ` ventana ` en la lista de elementos, argumentos o campos actual. |
| 9002 | `` archivado ? { ...tabla, titulo: `${tabla.titulo} · Lote no disponible` } : tabla, `` | Incluye `` archivado ? { ...tabla, titulo: `${tabla.titulo} · Lote no disponible` } : tabla `` en la lista de elementos, argumentos o campos actual. |
| 9006 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 9007 | ` origen ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9011 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 9019 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 9023 | ` "Informe abierto. Puedes imprimirlo o guardarlo como PDF desde esa pestaña." ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9027 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 9031 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 9035 | ` exportarCsv( ` | Invoca ` exportarCsv ` con los argumentos indicados. |
| 9039 | ` tabla, ` | Incluye ` tabla ` en la lista de elementos, argumentos o campos actual. |
| 9043 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 9047 | ` tipo ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9051 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 9059 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 9063 | ` "Archivo CSV descargado para abrirlo en Excel." ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9067 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 9071 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 9075 | ` } catch (fallo) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 9079 | ` ventana?.close(); ` | Invoca ` .close ` con los argumentos indicados. |
| 9087 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 9091 | ` fallo instanceof Error ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9095 | ` ? fallo.message ` | Continúa la expresión con ` ? fallo.message `. |
| 9099 | ` : "Error al generar el reporte." ` | Continúa la expresión con ` : "Error al generar el reporte." `. |
| 9103 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 9107 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 9111 | ` setGenerando(null); ` | Invoca ` setGenerando ` con los argumentos indicados. |
| 9115 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 9119 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 9127 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 9131 | ` <div className="space-y-4 pb-8"> ` | Agrupa elementos en un contenedor. |
| 9139 | ` {/* ENCABEZADO AZUL */} ` | Comentario que describe ` ENCABEZADO AZUL `. |
| 9143 | ` <header className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-[#1c2c50] to-[#3c5c86] px-6 py-7 text-white"> ` | Identifica el encabezado de la página o sección. |
| 9147 | ` <div className="rounded-2xl bg-white/15 p-4"> ` | Agrupa elementos en un contenedor. |
| 9151 | ` <Download size={26} /> ` | Renderiza el componente ` Download `. |
| 9155 | ` </div> ` | Cierra el elemento ` div `. |
| 9163 | ` <div> ` | Agrupa elementos en un contenedor. |
| 9167 | ` <h2 className="text-xl font-bold"> ` | Muestra el encabezado de una sección. |
| 9171 | ` Exportar reportes ` | Aporta texto o contenido al elemento abierto. |
| 9175 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 9183 | ` <p className="mt-1 text-sm text-slate-200"> ` | Añade un párrafo. |
| 9187 | ` Elige el reporte y el formato que necesitas ` | Aporta texto o contenido al elemento abierto. |
| 9191 | ` </p> ` | Cierra el elemento ` p `. |
| 9195 | ` </div> ` | Cierra el elemento ` div `. |
| 9199 | ` </header> ` | Cierra el elemento ` header `. |
| 9207 | ` {error && ( ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9211 | ` <p ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9215 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 9219 | ` className="rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 9223 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 9227 | ` {error} ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9231 | ` </p> ` | Cierra el elemento ` p `. |
| 9235 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 9243 | ` {mensaje && ( ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9247 | ` <p ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9251 | ` role="status" ` | Asigna o pasa ` "status" ` al nombre ` role `. |
| 9255 | ` className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" ` | Aplica clases de estilo mediante ` "rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800" `. |
| 9259 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 9263 | ` {mensaje} ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9267 | ` </p> ` | Cierra el elemento ` p `. |
| 9271 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 9279 | ` {/* LISTADO EXCLUSIVO DE REPORTES */} ` | Comentario que describe ` LISTADO EXCLUSIVO DE REPORTES `. |
| 9283 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 9287 | ` {REPORTES.map((reporte) => { ` | Transforma cada elemento mediante la función indicada. |
| 9291 | ` const Icono = reporte.icono; ` | Declara ` Icono ` y le asigna ` reporte.icono `. |
| 9295 | ` const id = reporte.id; ` | Declara ` id ` y le asigna ` reporte.id `. |
| 9303 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 9307 | ` <article ` | Aporta texto o contenido al elemento abierto. |
| 9311 | ` key={id} ` | Identifica el elemento dentro de la lista de React mediante ` {id} `. |
| 9315 | ` className="flex items-center gap-3 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5" ` | Aplica clases de estilo mediante ` "flex items-center gap-3 rounded-3xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5" `. |
| 9319 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 9323 | ` <div ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9327 | `` className={`shrink-0 rounded-2xl p-3 ${reporte.fondo} ${reporte.color}`} `` | Aplica clases de estilo mediante `` {`shrink-0 rounded-2xl p-3 ${reporte.fondo} ${reporte.color}`} ``. |
| 9331 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 9335 | ` <Icono size={24} /> ` | Renderiza el componente ` Icono `. |
| 9339 | ` </div> ` | Cierra el elemento ` div `. |
| 9347 | ` <div className="min-w-0 flex-1"> ` | Agrupa elementos en un contenedor. |
| 9351 | ` <h3 className="font-bold text-slate-900"> ` | Abre el elemento ` h3 `. |
| 9355 | ` {reporte.titulo} ` | Aporta texto o contenido al elemento abierto. |
| 9359 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 9367 | ` <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm"> ` | Añade un párrafo. |
| 9371 | ` {reporte.descripcion} ` | Aporta texto o contenido al elemento abierto. |
| 9375 | ` </p> ` | Cierra el elemento ` p `. |
| 9379 | ` </div> ` | Cierra el elemento ` div `. |
| 9387 | ` <div className="flex shrink-0 gap-2"> ` | Agrupa elementos en un contenedor. |
| 9395 | ` {/* VISTA DEL INFORME */} ` | Comentario que describe ` VISTA DEL INFORME `. |
| 9399 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 9403 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 9407 | ` disabled={Boolean(generando)} ` | Determina si el control está deshabilitado mediante ` {Boolean(generando)} `. |
| 9411 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 9415 | ` void exportar(id, "pdf") ` | Invoca ` exportar ` con los argumentos indicados. |
| 9419 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 9423 | ` className="flex min-w-14 flex-col items-center gap-1 rounded-xl border border-orange-200 bg-orange-50 px-2 py-3 text-xs font-medium text-orange-700 disabl… ` | Aplica clases de estilo mediante ` "flex min-w-14 flex-col items-center gap-1 rounded-xl border border-orange-200 bg-orange-50 px-2 py-3 text-xs font-medium text-orange-… `. |
| 9427 | ` title="Abrir el informe para revisarlo" ` | Configura el atributo ` title ` mediante ` "Abrir el informe para revisarlo" `. |
| 9431 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 9435 | `` {generando === `${id}-pdf` ? ( `` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9439 | ` <LoaderCircle ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9443 | ` size={19} ` | Asigna o pasa ` {19} ` al nombre ` size `. |
| 9447 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 9451 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 9455 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 9459 | ` <FileText size={19} /> ` | Renderiza el componente ` FileText `. |
| 9463 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 9467 | ` Ver informe ` | Aporta texto o contenido al elemento abierto. |
| 9471 | ` </button> ` | Cierra el elemento ` button `. |
| 9479 | ` {/* BOTÓN EXCEL */} ` | Comentario que describe ` BOTÓN EXCEL `. |
| 9483 | ` <button ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9487 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 9491 | ` disabled={Boolean(generando)} ` | Determina si el control está deshabilitado mediante ` {Boolean(generando)} `. |
| 9495 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 9499 | ` void exportar(id, "excel") ` | Invoca ` exportar ` con los argumentos indicados. |
| 9503 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 9507 | ` className="flex min-w-14 flex-col items-center gap-1 rounded-xl border border-teal-200 bg-teal-50 px-2 py-3 text-xs font-medium text-teal-700 disabled:opa… ` | Aplica clases de estilo mediante ` "flex min-w-14 flex-col items-center gap-1 rounded-xl border border-teal-200 bg-teal-50 px-2 py-3 text-xs font-medium text-teal-700 di… `. |
| 9511 | ` title="Descargar archivo CSV para Excel" ` | Asigna o pasa ` "Descargar archivo CSV para Excel" ` al nombre ` title `. |
| 9515 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 9519 | `` {generando === `${id}-excel` ? ( `` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9523 | ` <LoaderCircle ` | Completa la declaración o expresión en ` exportar ` con el fragmento indicado. |
| 9527 | ` size={19} ` | Asigna o pasa ` {19} ` al nombre ` size `. |
| 9531 | ` className="animate-spin" ` | Aplica clases de estilo mediante ` "animate-spin" `. |
| 9535 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 9539 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 9543 | ` <FileSpreadsheet size={19} /> ` | Renderiza el componente ` FileSpreadsheet `. |
| 9547 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 9551 | ` Excel ` | Aporta texto o contenido al elemento abierto. |
| 9555 | ` </button> ` | Cierra el elemento ` button `. |
| 9559 | ` </div> ` | Cierra el elemento ` div `. |
| 9563 | ` </article> ` | Cierra el elemento ` article `. |
| 9567 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 9571 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 9575 | ` </div> ` | Cierra el elemento ` div `. |
| 9583 | ` <p className="px-2 text-xs text-slate-500"> ` | Añade un párrafo. |
| 9587 | ` Los informes contienen únicamente datos ` | Aporta texto o contenido al elemento abierto. |
| 9591 | ` registrados en el lote. Puedes revisar el informe antes de imprimirlo ` | Aporta texto o contenido al elemento abierto. |
| 9595 | ` o guardarlo como PDF. Excel descarga un CSV compatible. ` | Aporta texto o contenido al elemento abierto. |
| 9599 | ` </p> ` | Cierra el elemento ` p `. |
| 9603 | ` </div> ` | Cierra el elemento ` div `. |
| 9607 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 9611 | ` } ` | Abre o cierra los delimitadores de la estructura. |
