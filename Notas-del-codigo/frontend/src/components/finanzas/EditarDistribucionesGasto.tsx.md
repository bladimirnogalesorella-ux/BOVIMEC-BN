# frontend/src/components/finanzas/EditarDistribucionesGasto.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/finanzas/EditarDistribucionesGasto.tsx)

469 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useMemo, useState, type FormEvent } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 5 | ` AlertCircle, ` | Incluye ` AlertCircle ` en la lista de elementos, argumentos o campos actual. |
| 6 | ` Plus, ` | Incluye ` Plus ` en la lista de elementos, argumentos o campos actual. |
| 7 | ` Save, ` | Incluye ` Save ` en la lista de elementos, argumentos o campos actual. |
| 8 | ` Trash2, ` | Incluye ` Trash2 ` en la lista de elementos, argumentos o campos actual. |
| 9 | ` X, ` | Incluye ` X ` en la lista de elementos, argumentos o campos actual. |
| 10 | ` } from "lucide-react"; ` | Fragmento de la declaración en curso. Las líneas contiguas muestran su alcance. |
| 12 | ` import type { LoteAdministrativo } from "../../services/lotesService"; ` | Importa los símbolos indicados desde ` ../../services/lotesService `. |
| 14 | ` import { ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 15 | ` reemplazarDistribucionesGasto, ` | Incluye ` reemplazarDistribucionesGasto ` en la lista de elementos, argumentos o campos actual. |
| 16 | ` type AnimalGasto, ` | Declara un tipo con el nombre ` AnimalGasto `. |
| 17 | ` type GastoOperativo, ` | Declara un tipo con el nombre ` GastoOperativo `. |
| 18 | ` type DistribucionGastoEntrada, ` | Declara un tipo con el nombre ` DistribucionGastoEntrada `. |
| 19 | ` } from "../../services/gastosService"; ` | Completa la declaración o expresión en ` DistribucionGastoEntrada ` con el fragmento indicado. |
| 21 | ` type TipoDestino = "GANADO" \| "LOTE"; ` | Declara un tipo con el nombre ` TipoDestino `. |
| 23 | ` interface Fila { ` | Declara una interfaz con el nombre ` Fila `. |
| 24 | ` clave: string; ` | Especifica el valor o tipo de ` clave ` mediante ` string `. |
| 25 | ` tipo: TipoDestino; ` | Especifica el valor o tipo de ` tipo ` mediante ` TipoDestino `. |
| 26 | ` destinoId: string; ` | Especifica el valor o tipo de ` destinoId ` mediante ` string `. |
| 27 | ` monto: string; ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 28 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 30 | ` interface Props { ` | Declara una interfaz con el nombre ` Props `. |
| 31 | ` gasto: GastoOperativo; ` | Especifica el valor o tipo de ` gasto ` mediante ` GastoOperativo `. |
| 32 | ` animales: AnimalGasto[]; ` | Especifica el valor o tipo de ` animales ` mediante ` AnimalGasto[] `. |
| 33 | ` lotes: LoteAdministrativo[]; ` | Especifica el valor o tipo de ` lotes ` mediante ` LoteAdministrativo[] `. |
| 34 | ` onCerrar: () => void; ` | Especifica el valor o tipo de ` onCerrar ` mediante ` () => void `. |
| 35 | ` onGuardado: (mensaje: string) => void; ` | Especifica el valor o tipo de ` onGuardado ` mediante ` (mensaje: string) => void `. |
| 36 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 38 | ` // ========================================== ` | Comentario o separador visual del código. |
| 39 | ` // IMPORTES EN CENTAVOS ` | Comentario que describe ` IMPORTES EN CENTAVOS `. |
| 40 | ` // ========================================== ` | Comentario o separador visual del código. |
| 42 | ` function aCentavos(valor: string): number \| null { ` | Declara una función con el nombre ` aCentavos `. |
| 43 | ` const texto = valor.trim(); ` | Quita los espacios al inicio y al final del texto y guarda el resultado en ` texto `. |
| 45 | ` if (!/^(0\|[1-9]\d{0,11})(?:\.(\d{1,2}))?$/.test(texto)) { ` | Decide si ejecuta la rama según ` (!/^(0\|[1-9]\d{0,11})(?:\.(\d{1,2}))?$/.test(texto)) `. |
| 46 | ` return null; ` | Devuelve ` null ` al llamador. |
| 47 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 49 | ` const [parteEntera, parteDecimal = ""] = ` | Declara ` [parteEntera, parteDecimal ` y le asigna ` ""] = `. |
| 50 | ` texto.split("."); ` | Divide el texto según el separador indicado. |
| 52 | ` const centavos = ` | Declara ` centavos ` con el tipo o valor que sigue. |
| 53 | ` Number(parteEntera) * 100 + ` | Invoca ` Number ` con los argumentos indicados. |
| 54 | ` Number(parteDecimal.padEnd(2, "0")); ` | Invoca ` Number ` con los argumentos indicados. |
| 56 | ` return Number.isSafeInteger(centavos) ` | Devuelve ` Number.isSafeInteger(centavos) ` al llamador. |
| 57 | ` ? centavos ` | Continúa la expresión con ` ? centavos `. |
| 58 | ` : null; ` | Continúa la expresión con ` : null; `. |
| 59 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 61 | ` function dinero(centavos: number): string { ` | Declara una función con el nombre ` dinero `. |
| 62 | `` return `Bs ${(centavos / 100).toLocaleString( `` | Devuelve `` `Bs ${(centavos / 100).toLocaleString( `` al llamador. |
| 63 | ` "es-BO", ` | Incluye ` "es-BO" ` en la lista de elementos, argumentos o campos actual. |
| 64 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 65 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 66 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 67 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 68 | `` )}`; `` | Abre o cierra los delimitadores de la estructura. |
| 69 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` function nuevaFila(): Fila { ` | Declara una función con el nombre ` nuevaFila `. |
| 72 | ` return { ` | Devuelve ` { ` al llamador. |
| 73 | ` clave: crypto.randomUUID(), ` | Especifica el valor o tipo de ` clave ` mediante ` crypto.randomUUID() `. |
| 74 | ` tipo: "LOTE", ` | Especifica el valor o tipo de ` tipo ` mediante ` "LOTE" `. |
| 75 | ` destinoId: "", ` | Especifica el valor o tipo de ` destinoId ` mediante ` "" `. |
| 76 | ` monto: "", ` | Especifica el valor o tipo de ` monto ` mediante ` "" `. |
| 77 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 78 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 80 | ` // ========================================== ` | Comentario o separador visual del código. |
| 81 | ` // COMPONENTE ` | Comentario que describe ` COMPONENTE `. |
| 82 | ` // ========================================== ` | Comentario o separador visual del código. |
| 84 | ` export default function EditarDistribucionesGasto({ ` | Declara una función con el nombre ` EditarDistribucionesGasto `. |
| 85 | ` gasto, ` | Incluye ` gasto ` en la lista de elementos, argumentos o campos actual. |
| 86 | ` animales, ` | Incluye ` animales ` en la lista de elementos, argumentos o campos actual. |
| 87 | ` lotes, ` | Incluye ` lotes ` en la lista de elementos, argumentos o campos actual. |
| 88 | ` onCerrar, ` | Incluye ` onCerrar ` en la lista de elementos, argumentos o campos actual. |
| 89 | ` onGuardado, ` | Incluye ` onGuardado ` en la lista de elementos, argumentos o campos actual. |
| 90 | ` }: Props) { ` | Completa la declaración o expresión en ` EditarDistribucionesGasto ` con el fragmento indicado. |
| 91 | ` const [filas, setFilas] = useState<Fila[]>(() => ` | Declara ` [filas, setFilas] ` y le asigna ` useState<Fila[]>(() => `. |
| 92 | ` gasto.distribuciones.map((distribucion) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 93 | ` clave: crypto.randomUUID(), ` | Especifica el valor o tipo de ` clave ` mediante ` crypto.randomUUID() `. |
| 94 | ` tipo: ` | Especifica el valor o tipo de ` tipo ` con el contenido que sigue. |
| 95 | ` distribucion.ganadoId !== null ` | Completa la declaración o expresión en ` EditarDistribucionesGasto ` con el fragmento indicado. |
| 96 | ` ? "GANADO" ` | Continúa la expresión con ` ? "GANADO" `. |
| 97 | ` : "LOTE", ` | Continúa la expresión con ` : "LOTE", `. |
| 98 | ` destinoId: String( ` | Especifica el valor o tipo de ` destinoId ` mediante ` String( `. |
| 99 | ` distribucion.ganadoId ?? ` | Completa la declaración o expresión en ` EditarDistribucionesGasto ` con el fragmento indicado. |
| 100 | ` distribucion.loteId ?? ` | Completa la declaración o expresión en ` EditarDistribucionesGasto ` con el fragmento indicado. |
| 101 | ` "" ` | Completa la declaración o expresión en ` EditarDistribucionesGasto ` con el fragmento indicado. |
| 102 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 103 | ` monto: distribucion.montoAsignado, ` | Especifica el valor o tipo de ` monto ` mediante ` distribucion.montoAsignado `. |
| 104 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 105 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 108 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 110 | ` const resumen = useMemo(() => { ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` resumen `. |
| 111 | ` const total = aCentavos(gasto.monto); ` | Invoca ` aCentavos ` con los argumentos indicados y guarda el resultado en ` total `. |
| 112 | ` let asignado = 0; ` | Declara ` asignado ` y le asigna ` 0 `. |
| 113 | ` let importesValidos = true; ` | Declara ` importesValidos ` y le asigna ` true `. |
| 115 | ` for (const fila of filas) { ` | Recorre los elementos según ` (const fila of filas) `. |
| 116 | ` const valor = aCentavos(fila.monto); ` | Invoca ` aCentavos ` con los argumentos indicados y guarda el resultado en ` valor `. |
| 118 | ` if (valor === null \|\| valor <= 0) { ` | Decide si ejecuta la rama según ` (valor === null \|\| valor <= 0) `. |
| 119 | ` importesValidos = false; ` | Asigna o pasa ` false; ` al nombre ` importesValidos `. |
| 120 | ` continue; ` | Completa la declaración o expresión en ` EditarDistribucionesGasto ` con el fragmento indicado. |
| 121 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 123 | ` asignado += valor; ` | Completa la declaración o expresión en ` EditarDistribucionesGasto ` con el fragmento indicado. |
| 124 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 126 | ` return { ` | Devuelve ` { ` al llamador. |
| 127 | ` total, ` | Incluye ` total ` en la lista de elementos, argumentos o campos actual. |
| 128 | ` asignado, ` | Incluye ` asignado ` en la lista de elementos, argumentos o campos actual. |
| 129 | ` pendiente: ` | Especifica el valor o tipo de ` pendiente ` con el contenido que sigue. |
| 130 | ` total === null ? null : total - asignado, ` | Incluye ` total === null ? null : total - asignado ` en la lista de elementos, argumentos o campos actual. |
| 131 | ` importesValidos: ` | Especifica el valor o tipo de ` importesValidos ` con el contenido que sigue. |
| 132 | ` importesValidos && ` | Completa la declaración o expresión en ` EditarDistribucionesGasto ` con el fragmento indicado. |
| 133 | ` Number.isSafeInteger(asignado), ` | Invoca ` Number.isSafeInteger ` con los argumentos indicados. |
| 134 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 135 | ` }, [gasto.monto, filas]); ` | Completa la declaración o expresión en ` EditarDistribucionesGasto ` con el fragmento indicado. |
| 137 | ` // ======================================== ` | Comentario o separador visual del código. |
| 138 | ` // MODIFICAR FILAS ` | Comentario que describe ` MODIFICAR FILAS `. |
| 139 | ` // ======================================== ` | Comentario o separador visual del código. |
| 141 | ` function cambiarFila( ` | Declara una función con el nombre ` cambiarFila `. |
| 142 | ` clave: string, ` | Especifica el valor o tipo de ` clave ` mediante ` string `. |
| 143 | ` cambios: Partial<Fila> ` | Especifica el valor o tipo de ` cambios ` mediante ` Partial<Fila> `. |
| 144 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 145 | ` setFilas((anteriores) => ` | Invoca ` setFilas ` con los argumentos indicados. |
| 146 | ` anteriores.map((fila) => ` | Transforma cada elemento mediante la función indicada. |
| 147 | ` fila.clave === clave ` | Completa la declaración o expresión en ` cambiarFila ` con el fragmento indicado. |
| 148 | ` ? { ...fila, ...cambios } ` | Continúa la expresión con ` ? { ...fila, ...cambios } `. |
| 149 | ` : fila ` | Continúa la expresión con ` : fila `. |
| 150 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 151 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 152 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 154 | ` function eliminarFila(clave: string) { ` | Declara una función con el nombre ` eliminarFila `. |
| 155 | ` setFilas((anteriores) => ` | Invoca ` setFilas ` con los argumentos indicados. |
| 156 | ` anteriores.filter( ` | Filtra los resultados con los criterios indicados. |
| 157 | ` (fila) => fila.clave !== clave ` | Completa la declaración o expresión en ` eliminarFila ` con el fragmento indicado. |
| 158 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 159 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 160 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 162 | ` // ======================================== ` | Comentario o separador visual del código. |
| 163 | ` // GUARDAR DISTRIBUCIONES ` | Comentario que describe ` GUARDAR DISTRIBUCIONES `. |
| 164 | ` // ======================================== ` | Comentario o separador visual del código. |
| 166 | ` async function guardar( ` | Declara una función con el nombre ` guardar `. |
| 167 | ` evento: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` evento ` mediante ` FormEvent<HTMLFormElement> `. |
| 168 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 169 | ` evento.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 171 | ` if (guardando) return; ` | Decide si ejecuta la rama según ` (guardando) return; `. |
| 173 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 175 | ` if (resumen.total === null) { ` | Decide si ejecuta la rama según ` (resumen.total === null) `. |
| 176 | ` setError("El monto del gasto es inválido."); ` | Invoca ` setError ` con los argumentos indicados. |
| 177 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 178 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 180 | ` if (!resumen.importesValidos) { ` | Decide si ejecuta la rama según ` (!resumen.importesValidos) `. |
| 181 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 182 | ` "Cada importe asignado debe ser mayor a cero " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 183 | ` "y tener como máximo dos decimales." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 184 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 185 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 186 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 188 | ` if (resumen.asignado > resumen.total) { ` | Decide si ejecuta la rama según ` (resumen.asignado > resumen.total) `. |
| 189 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 190 | ` "La suma de las distribuciones supera " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 191 | ` "el monto original del gasto." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 192 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 193 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 194 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 196 | ` const destinosUtilizados = new Set<string>(); ` | Declara ` destinosUtilizados ` y le asigna ` new Set<string>() `. |
| 198 | ` const entradas: DistribucionGastoEntrada[] = []; ` | Declara ` entradas ` y le asigna ` [] `. |
| 200 | ` for (const fila of filas) { ` | Recorre los elementos según ` (const fila of filas) `. |
| 201 | ` if (!fila.destinoId) { ` | Decide si ejecuta la rama según ` (!fila.destinoId) `. |
| 202 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 203 | ` "Selecciona un animal o lote en cada fila." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 204 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 205 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 206 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 208 | ` const claveDestino = ` | Declara ` claveDestino ` con el tipo o valor que sigue. |
| 209 | `` `${fila.tipo}:${fila.destinoId}`; `` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 211 | ` if (destinosUtilizados.has(claveDestino)) { ` | Decide si ejecuta la rama según ` (destinosUtilizados.has(claveDestino)) `. |
| 212 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 213 | ` "No puedes repetir el mismo animal o lote " + ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 214 | ` "dentro de este gasto." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 215 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 216 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 217 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 219 | ` destinosUtilizados.add(claveDestino); ` | Invoca ` destinosUtilizados.add ` con los argumentos indicados. |
| 221 | ` entradas.push({ ` | Invoca ` entradas.push ` con los argumentos indicados. |
| 222 | ` ganadoId: ` | Especifica el valor o tipo de ` ganadoId ` con el contenido que sigue. |
| 223 | ` fila.tipo === "GANADO" ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 224 | ` ? fila.destinoId ` | Continúa la expresión con ` ? fila.destinoId `. |
| 225 | ` : null, ` | Continúa la expresión con ` : null, `. |
| 226 | ` loteId: ` | Especifica el valor o tipo de ` loteId ` con el contenido que sigue. |
| 227 | ` fila.tipo === "LOTE" ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 228 | ` ? fila.destinoId ` | Continúa la expresión con ` ? fila.destinoId `. |
| 229 | ` : null, ` | Continúa la expresión con ` : null, `. |
| 230 | ` montoAsignado: fila.monto.trim(), ` | Especifica el valor o tipo de ` montoAsignado ` mediante ` fila.monto.trim() `. |
| 231 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 232 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 234 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 236 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 237 | ` const resultado = ` | Declara ` resultado ` con el tipo o valor que sigue. |
| 238 | ` await reemplazarDistribucionesGasto( ` | Invoca ` reemplazarDistribucionesGasto ` con los argumentos indicados. |
| 239 | ` gasto.id, ` | Incluye ` gasto.id ` en la lista de elementos, argumentos o campos actual. |
| 240 | ` entradas ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 241 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 243 | ` if (!resultado.exito) { ` | Decide si ejecuta la rama según ` (!resultado.exito) `. |
| 244 | ` throw new Error(resultado.mensaje); ` | Interrumpe la operación con ` new Error(resultado.mensaje); `. |
| 245 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 247 | ` onGuardado(resultado.mensaje); ` | Invoca ` onGuardado ` con los argumentos indicados. |
| 248 | ` } catch (err) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 249 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 250 | ` err instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 251 | ` ? err.message ` | Continúa la expresión con ` ? err.message `. |
| 252 | ` : "No se pudieron actualizar las distribuciones." ` | Continúa la expresión con ` : "No se pudieron actualizar las distribuciones." `. |
| 253 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 254 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 255 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 256 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 257 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 259 | ` // ======================================== ` | Comentario o separador visual del código. |
| 260 | ` // INTERFAZ ` | Comentario que describe ` INTERFAZ `. |
| 261 | ` // ======================================== ` | Comentario o separador visual del código. |
| 263 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 264 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 265 | ` className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 p-3 sm:p-6" ` | Aplica clases de estilo mediante ` "fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 p-3 sm:p-6" `. |
| 266 | ` role="presentation" ` | Asigna o pasa ` "presentation" ` al nombre ` role `. |
| 267 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 268 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 269 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 270 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 271 | ` aria-labelledby="titulo-editar-gasto" ` | Configura el atributo ` aria-labelledby ` mediante ` "titulo-editar-gasto" `. |
| 272 | ` className="mx-auto my-5 w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl" ` | Aplica clases de estilo mediante ` "mx-auto my-5 w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl" `. |
| 273 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 274 | ` {/* ENCABEZADO */} ` | Comentario que describe ` ENCABEZADO `. |
| 276 | ` <div className="flex items-start justify-between gap-4 bg-[#DDE7FF] p-5 sm:p-7"> ` | Agrupa elementos en un contenedor. |
| 277 | ` <div> ` | Agrupa elementos en un contenedor. |
| 278 | ` <p className="text-sm font-semibold text-slate-700"> ` | Añade un párrafo. |
| 279 | ` BoviMec · Control económico ` | Aporta texto o contenido al elemento abierto. |
| 280 | ` </p> ` | Cierra el elemento ` p `. |
| 282 | ` <h2 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 283 | ` id="titulo-editar-gasto" ` | Asigna o pasa ` "titulo-editar-gasto" ` al nombre ` id `. |
| 284 | ` className="mt-2 text-2xl font-black text-slate-950" ` | Aplica clases de estilo mediante ` "mt-2 text-2xl font-black text-slate-950" `. |
| 285 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 286 | ` Distribuir gasto #{gasto.id} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 287 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 289 | ` <p className="mt-2 text-sm text-slate-700"> ` | Añade un párrafo. |
| 290 | ` {gasto.concepto} ` | Aporta texto o contenido al elemento abierto. |
| 291 | ` </p> ` | Cierra el elemento ` p `. |
| 292 | ` </div> ` | Cierra el elemento ` div `. |
| 294 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 295 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 296 | ` aria-label="Cerrar ventana" ` | Proporciona un nombre accesible mediante ` "Cerrar ventana" `. |
| 297 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 298 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 299 | ` className="rounded-xl bg-white/80 p-3 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl bg-white/80 p-3 disabled:opacity-50" `. |
| 300 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 301 | ` <X size={21} /> ` | Renderiza el componente ` X `. |
| 302 | ` </button> ` | Cierra el elemento ` button `. |
| 303 | ` </div> ` | Cierra el elemento ` div `. |
| 305 | ` <form onSubmit={guardar} className="space-y-6 p-5 sm:p-7"> ` | Agrupa los controles y el envío del formulario. |
| 307 | ` {/* IMPORTE ORIGINAL */} ` | Comentario que describe ` IMPORTE ORIGINAL `. |
| 309 | ` <div className="rounded-2xl bg-slate-100 p-5"> ` | Agrupa elementos en un contenedor. |
| 310 | ` <p className="text-sm text-slate-500"> ` | Añade un párrafo. |
| 311 | ` Gasto registrado ` | Aporta texto o contenido al elemento abierto. |
| 312 | ` </p> ` | Cierra el elemento ` p `. |
| 314 | ` <p className="mt-2 text-3xl font-black text-slate-950"> ` | Añade un párrafo. |
| 315 | ` {resumen.total === null ` | Aporta texto o contenido al elemento abierto. |
| 316 | ` ? "Bs —" ` | Continúa la expresión con ` ? "Bs —" `. |
| 317 | ` : dinero(resumen.total)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 318 | ` </p> ` | Cierra el elemento ` p `. |
| 320 | ` <p className="mt-2 text-xs text-slate-500"> ` | Añade un párrafo. |
| 321 | ` Este importe no se modifica al redistribuirlo. ` | Aporta texto o contenido al elemento abierto. |
| 322 | ` </p> ` | Cierra el elemento ` p `. |
| 323 | ` </div> ` | Cierra el elemento ` div `. |
| 325 | ` {/* AGREGAR DESTINOS */} ` | Comentario que describe ` AGREGAR DESTINOS `. |
| 327 | ` <div className="flex flex-wrap items-center justify-between gap-3"> ` | Agrupa elementos en un contenedor. |
| 328 | ` <div> ` | Agrupa elementos en un contenedor. |
| 329 | ` <h3 className="text-lg font-black"> ` | Abre el elemento ` h3 `. |
| 330 | ` Asignaciones ` | Aporta texto o contenido al elemento abierto. |
| 331 | ` </h3> ` | Cierra el elemento ` h3 `. |
| 333 | ` <p className="mt-1 text-sm text-slate-500"> ` | Añade un párrafo. |
| 334 | ` Puedes distribuir el costo entre ` | Aporta texto o contenido al elemento abierto. |
| 335 | ` diferentes animales o lotes. ` | Aporta texto o contenido al elemento abierto. |
| 336 | ` </p> ` | Cierra el elemento ` p `. |
| 337 | ` </div> ` | Cierra el elemento ` div `. |
| 339 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 340 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 341 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 342 | ` setFilas((anteriores) => [ ` | Invoca ` setFilas ` con los argumentos indicados. |
| 343 | ` ...anteriores, ` | Continúa la expresión con ` ...anteriores, `. |
| 344 | ` nuevaFila(), ` | Invoca ` nuevaFila ` con los argumentos indicados. |
| 345 | ` ]) ` | Abre o cierra los delimitadores de la estructura. |
| 346 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 347 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 348 | ` className="inline-flex items-center gap-2 rounded-xl bg-yellow-100 px-4 py-3 text-sm font-bold text-slate-900 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl bg-yellow-100 px-4 py-3 text-sm font-bold text-slate-900 disabled:opacity-50" `. |
| 349 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 350 | ` <Plus size={18} /> ` | Renderiza el componente ` Plus `. |
| 351 | ` Añadir destino ` | Aporta texto o contenido al elemento abierto. |
| 352 | ` </button> ` | Cierra el elemento ` button `. |
| 353 | ` </div> ` | Cierra el elemento ` div `. |
| 355 | ` {filas.length === 0 && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 356 | ` <div className="rounded-2xl border border-dashed border-slate-300 p-5 text-sm text-slate-500"> ` | Agrupa elementos en un contenedor. |
| 357 | ` Actualmente no hay asignaciones. ` | Aporta texto o contenido al elemento abierto. |
| 358 | ` Puedes agregar destinos o guardar ` | Aporta texto o contenido al elemento abierto. |
| 359 | ` el gasto sin distribuir. ` | Aporta texto o contenido al elemento abierto. |
| 360 | ` </div> ` | Cierra el elemento ` div `. |
| 361 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 363 | ` <div className="space-y-3"> ` | Agrupa elementos en un contenedor. |
| 364 | ` {filas.map((fila, indice) => { ` | Transforma cada elemento mediante la función indicada. |
| 365 | ` const opciones = ` | Declara ` opciones ` con el tipo o valor que sigue. |
| 366 | ` fila.tipo === "LOTE" ` | Aporta texto o contenido al elemento abierto. |
| 367 | ` ? lotes.map((lote) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 368 | ` id: String(lote.id), ` | Especifica el valor o tipo de ` id ` mediante ` String(lote.id) `. |
| 369 | ` nombre: ` | Especifica el valor o tipo de ` nombre ` con el contenido que sigue. |
| 370 | `` `${lote.codigo} - ${lote.nombre}`, `` | Aporta texto o contenido al elemento abierto. |
| 371 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 372 | ` : animales.map((animal) => ({ ` | Transforma cada elemento mediante la función indicada. |
| 373 | ` id: String(animal.id), ` | Especifica el valor o tipo de ` id ` mediante ` String(animal.id) `. |
| 374 | ` nombre: ` | Especifica el valor o tipo de ` nombre ` con el contenido que sigue. |
| 375 | `` `${animal.codigo} - ${ `` | Aporta texto o contenido al elemento abierto. |
| 376 | ` animal.nombreIdentificador \|\| ` | Aporta texto o contenido al elemento abierto. |
| 377 | ` "Sin nombre" ` | Aporta texto o contenido al elemento abierto. |
| 378 | `` }`, `` | Abre o cierra los delimitadores de la estructura. |
| 379 | ` })); ` | Abre o cierra los delimitadores de la estructura. |
| 381 | ` const destinoNoListado = ` | Declara ` destinoNoListado ` con el tipo o valor que sigue. |
| 382 | ` fila.destinoId !== "" && ` | Aporta texto o contenido al elemento abierto. |
| 383 | ` !opciones.some( ` | Invoca ` opciones.some ` con los argumentos indicados. |
| 384 | ` (item) => item.id === fila.destinoId ` | Aporta texto o contenido al elemento abierto. |
| 385 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 387 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 388 | ` <div ` | Aporta texto o contenido al elemento abierto. |
| 389 | ` key={fila.clave} ` | Identifica el elemento dentro de la lista de React mediante ` {fila.clave} `. |
| 390 | ` className="grid gap-3 rounded-2xl bg-slate-50 p-4 md:grid-cols-[120px_minmax(0,1fr)_135px_42px]" ` | Aplica clases de estilo mediante ` "grid gap-3 rounded-2xl bg-slate-50 p-4 md:grid-cols-[120px_minmax(0,1fr)_135px_42px]" `. |
| 391 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 392 | ` {/* TIPO */} ` | Comentario que describe ` TIPO `. |
| 394 | ` <select ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 395 | `` aria-label={`Tipo de destino ${indice + 1}`} `` | Proporciona un nombre accesible mediante `` {`Tipo de destino ${indice + 1}`} ``. |
| 396 | ` value={fila.tipo} ` | Establece el valor mostrado o seleccionado mediante ` {fila.tipo} `. |
| 397 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 398 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 399 | ` cambiarFila(fila.clave, { ` | Invoca ` cambiarFila ` con los argumentos indicados. |
| 400 | ` tipo: evento.target ` | Especifica el valor o tipo de ` tipo ` mediante ` evento.target `. |
| 401 | ` .value as TipoDestino, ` | Continúa la expresión con ` .value as TipoDestino, `. |
| 402 | ` destinoId: "", ` | Especifica el valor o tipo de ` destinoId ` mediante ` "" `. |
| 403 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 404 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 405 | ` className="min-w-0 rounded-xl border border-slate-200 bg-white p-3" ` | Aplica clases de estilo mediante ` "min-w-0 rounded-xl border border-slate-200 bg-white p-3" `. |
| 406 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 407 | ` <option value="LOTE">Lote</option> ` | Define una opción seleccionable. |
| 408 | ` <option value="GANADO">Animal</option> ` | Define una opción seleccionable. |
| 409 | ` </select> ` | Cierra el elemento ` select `. |
| 411 | ` {/* DESTINO */} ` | Comentario que describe ` DESTINO `. |
| 413 | ` <select ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 414 | `` aria-label={`Destino ${indice + 1}`} `` | Proporciona un nombre accesible mediante `` {`Destino ${indice + 1}`} ``. |
| 415 | ` value={fila.destinoId} ` | Establece el valor mostrado o seleccionado mediante ` {fila.destinoId} `. |
| 416 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 417 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 418 | ` cambiarFila(fila.clave, { ` | Invoca ` cambiarFila ` con los argumentos indicados. |
| 419 | ` destinoId: evento.target.value, ` | Especifica el valor o tipo de ` destinoId ` mediante ` evento.target.value `. |
| 420 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 421 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 422 | ` className="min-w-0 rounded-xl border border-slate-200 bg-white p-3" ` | Aplica clases de estilo mediante ` "min-w-0 rounded-xl border border-slate-200 bg-white p-3" `. |
| 423 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 424 | ` <option value=""> ` | Define una opción seleccionable. |
| 425 | ` Seleccionar destino ` | Aporta texto o contenido al elemento abierto. |
| 426 | ` </option> ` | Cierra el elemento ` option `. |
| 428 | ` {destinoNoListado && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 429 | ` <option value={fila.destinoId}> ` | Define una opción seleccionable. |
| 430 | ` Registro #{fila.destinoId} ` | Aporta texto o contenido al elemento abierto. |
| 431 | ` </option> ` | Cierra el elemento ` option `. |
| 432 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 434 | ` {opciones.map((opcion) => ( ` | Transforma cada elemento mediante la función indicada. |
| 435 | ` <option ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 436 | ` key={opcion.id} ` | Identifica el elemento dentro de la lista de React mediante ` {opcion.id} `. |
| 437 | ` value={opcion.id} ` | Establece el valor mostrado o seleccionado mediante ` {opcion.id} `. |
| 438 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 439 | ` {opcion.nombre} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 440 | ` </option> ` | Cierra el elemento ` option `. |
| 441 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 442 | ` </select> ` | Cierra el elemento ` select `. |
| 444 | ` {/* MONTO */} ` | Comentario que describe ` MONTO `. |
| 446 | ` <input ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 447 | `` aria-label={`Importe ${indice + 1}`} `` | Proporciona un nombre accesible mediante `` {`Importe ${indice + 1}`} ``. |
| 448 | ` type="text" ` | Asigna o pasa ` "text" ` al nombre ` type `. |
| 449 | ` inputMode="decimal" ` | Asigna o pasa ` "decimal" ` al nombre ` inputMode `. |
| 450 | ` placeholder="Monto Bs" ` | Asigna o pasa ` "Monto Bs" ` al nombre ` placeholder `. |
| 451 | ` value={fila.monto} ` | Establece el valor mostrado o seleccionado mediante ` {fila.monto} `. |
| 452 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 453 | ` onChange={(evento) => ` | Define la acción al cambiar el valor mediante ` {(evento) => `. |
| 454 | ` cambiarFila(fila.clave, { ` | Invoca ` cambiarFila ` con los argumentos indicados. |
| 455 | ` monto: evento.target.value, ` | Especifica el valor o tipo de ` monto ` mediante ` evento.target.value `. |
| 456 | ` }) ` | Abre o cierra los delimitadores de la estructura. |
| 457 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 458 | ` className="min-w-0 rounded-xl border border-slate-200 bg-white p-3" ` | Aplica clases de estilo mediante ` "min-w-0 rounded-xl border border-slate-200 bg-white p-3" `. |
| 459 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 461 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 462 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 463 | `` aria-label={`Eliminar asignación ${indice + 1}`} `` | Proporciona un nombre accesible mediante `` {`Eliminar asignación ${indice + 1}`} ``. |
| 464 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 465 | ` onClick={() => eliminarFila(fila.clave)} ` | Define la acción al pulsar mediante ` {() => eliminarFila(fila.clave)} `. |
| 466 | ` className="flex min-h-11 items-center justify-center rounded-xl bg-red-50 text-red-600 disabled:opacity-50" ` | Aplica clases de estilo mediante ` "flex min-h-11 items-center justify-center rounded-xl bg-red-50 text-red-600 disabled:opacity-50" `. |
| 467 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 468 | ` <Trash2 size={18} /> ` | Renderiza el componente ` Trash2 `. |
| 469 | ` </button> ` | Cierra el elemento ` button `. |
| 470 | ` </div> ` | Cierra el elemento ` div `. |
| 471 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 472 | ` })} ` | Abre o cierra los delimitadores de la estructura. |
| 473 | ` </div> ` | Cierra el elemento ` div `. |
| 475 | ` {/* RESUMEN */} ` | Comentario que describe ` RESUMEN `. |
| 477 | ` <div className="grid gap-3 sm:grid-cols-2"> ` | Agrupa elementos en un contenedor. |
| 478 | ` <div className="rounded-2xl bg-slate-100 p-5"> ` | Agrupa elementos en un contenedor. |
| 479 | ` <p className="text-sm text-slate-600"> ` | Añade un párrafo. |
| 480 | ` Total asignado ` | Aporta texto o contenido al elemento abierto. |
| 481 | ` </p> ` | Cierra el elemento ` p `. |
| 483 | ` <p className="mt-2 text-2xl font-black"> ` | Añade un párrafo. |
| 484 | ` {resumen.importesValidos ` | Aporta texto o contenido al elemento abierto. |
| 485 | ` ? dinero(resumen.asignado) ` | Invoca ` dinero ` con los argumentos indicados. |
| 486 | ` : "Bs —"} ` | Continúa la expresión con ` : "Bs —"} `. |
| 487 | ` </p> ` | Cierra el elemento ` p `. |
| 488 | ` </div> ` | Cierra el elemento ` div `. |
| 490 | ` <div className="rounded-2xl bg-yellow-100 p-5"> ` | Agrupa elementos en un contenedor. |
| 491 | ` <p className="text-sm text-slate-700"> ` | Añade un párrafo. |
| 492 | ` Sin asignar ` | Aporta texto o contenido al elemento abierto. |
| 493 | ` </p> ` | Cierra el elemento ` p `. |
| 495 | ` <p className="mt-2 text-2xl font-black"> ` | Añade un párrafo. |
| 496 | ` {resumen.pendiente === null \|\| ` | Aporta texto o contenido al elemento abierto. |
| 497 | ` !resumen.importesValidos ` | Aporta texto o contenido al elemento abierto. |
| 498 | ` ? "Bs —" ` | Continúa la expresión con ` ? "Bs —" `. |
| 499 | ` : dinero(resumen.pendiente)} ` | Invoca ` dinero ` con los argumentos indicados. |
| 500 | ` </p> ` | Cierra el elemento ` p `. |
| 501 | ` </div> ` | Cierra el elemento ` div `. |
| 502 | ` </div> ` | Cierra el elemento ` div `. |
| 504 | ` {error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 505 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 506 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 507 | ` className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700" ` | Aplica clases de estilo mediante ` "flex items-start gap-3 rounded-xl bg-red-50 p-4 text-sm text-red-700" `. |
| 508 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 509 | ` <AlertCircle ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 510 | ` size={19} ` | Asigna o pasa ` {19} ` al nombre ` size `. |
| 511 | ` className="shrink-0" ` | Aplica clases de estilo mediante ` "shrink-0" `. |
| 512 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 513 | ` {error} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 514 | ` </div> ` | Cierra el elemento ` div `. |
| 515 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 517 | ` {/* ACCIONES */} ` | Comentario que describe ` ACCIONES `. |
| 519 | ` <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5"> ` | Agrupa elementos en un contenedor. |
| 520 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 521 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 522 | ` onClick={onCerrar} ` | Define la acción al pulsar mediante ` {onCerrar} `. |
| 523 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 524 | ` className="rounded-xl border border-slate-200 px-5 py-3 font-semibold disabled:opacity-50" ` | Aplica clases de estilo mediante ` "rounded-xl border border-slate-200 px-5 py-3 font-semibold disabled:opacity-50" `. |
| 525 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 526 | ` Cancelar ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 527 | ` </button> ` | Cierra el elemento ` button `. |
| 529 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 530 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 531 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 532 | ` guardando \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 533 | ` !resumen.importesValidos \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 534 | ` resumen.total === null \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 535 | ` resumen.asignado > resumen.total ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 536 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 537 | ` className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-bold text-white disabled:opacity-50" ` | Aplica clases de estilo mediante ` "inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-bold text-white disabled:opacity-50" `. |
| 538 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 539 | ` <Save size={18} /> ` | Renderiza el componente ` Save `. |
| 540 | ` {guardando ` | Aporta texto o contenido al elemento abierto. |
| 541 | ` ? "Guardando..." ` | Continúa la expresión con ` ? "Guardando..." `. |
| 542 | ` : "Guardar distribuciones"} ` | Continúa la expresión con ` : "Guardar distribuciones"} `. |
| 543 | ` </button> ` | Cierra el elemento ` button `. |
| 544 | ` </div> ` | Cierra el elemento ` div `. |
| 545 | ` </form> ` | Cierra el elemento ` form `. |
| 546 | ` </div> ` | Cierra el elemento ` div `. |
| 547 | ` </div> ` | Cierra el elemento ` div `. |
| 548 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 549 | ` } ` | Abre o cierra los delimitadores de la estructura. |
