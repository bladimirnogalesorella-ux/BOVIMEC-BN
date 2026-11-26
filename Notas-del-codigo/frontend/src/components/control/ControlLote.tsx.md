# frontend/src/components/control/ControlLote.tsx

Componente de interfaz y lógica de interacción.

[Abrir el archivo del proyecto](../../../../../frontend/src/components/control/ControlLote.tsx)

1.548 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import { useCallback, useEffect, useMemo, useState } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 3 | ` import type { FormEvent, ReactNode } from "react"; ` | Importa los símbolos indicados desde ` react `. |
| 4 | ` import "./ControlLote.css"; ` | Importa la dependencia o inicia la lista de nombres que se usarán en este archivo. |
| 6 | ` type Pestana = ` | Declara un tipo con el nombre ` Pestana `. |
| 7 | ` \| "pesos" ` | Completa la declaración o expresión en ` Pestana ` con el fragmento indicado. |
| 8 | ` \| "alimentacion" ` | Completa la declaración o expresión en ` Pestana ` con el fragmento indicado. |
| 9 | ` \| "mortalidad" ` | Completa la declaración o expresión en ` Pestana ` con el fragmento indicado. |
| 10 | ` \| "tratamientos" ` | Completa la declaración o expresión en ` Pestana ` con el fragmento indicado. |
| 11 | ` \| "conversion"; ` | Completa la declaración o expresión en ` Pestana ` con el fragmento indicado. |
| 13 | ` type Accion = "alimento" \| "entrada" \| "consumo"; ` | Declara un tipo con el nombre ` Accion `. |
| 15 | ` type Alimento = { ` | Declara un tipo con el nombre ` Alimento `. |
| 16 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 17 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 18 | ` stockKg: string; ` | Especifica el valor o tipo de ` stockKg ` mediante ` string `. |
| 19 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 21 | ` type Registro = { ` | Declara un tipo con el nombre ` Registro `. |
| 22 | ` id: string; ` | Especifica el valor o tipo de ` id ` mediante ` string `. |
| 23 | ` alimentoNombre: string; ` | Especifica el valor o tipo de ` alimentoNombre ` mediante ` string `. |
| 24 | ` cantidadKg: string; ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` string `. |
| 25 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 26 | ` observacion?: string \| null; ` | Define la propiedad opcional ` observacion ` mediante ` string \| null `. |
| 27 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 29 | ` type Resumen = { ` | Declara un tipo con el nombre ` Resumen `. |
| 30 | ` enLote?: number \| null; ` | Define la propiedad opcional ` enLote ` mediante ` number \| null `. |
| 31 | ` bajas?: number \| null; ` | Define la propiedad opcional ` bajas ` mediante ` number \| null `. |
| 32 | ` vendidos?: number \| null; ` | Define la propiedad opcional ` vendidos ` mediante ` number \| null `. |
| 33 | ` registrados?: number \| null; ` | Define la propiedad opcional ` registrados ` mediante ` number \| null `. |
| 34 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 36 | ` type SeccionPrincipal = ` | Declara un tipo con el nombre ` SeccionPrincipal `. |
| 37 | ` \| "Ventas" ` | Completa la declaración o expresión en ` SeccionPrincipal ` con el fragmento indicado. |
| 38 | ` \| "Gastos" ` | Completa la declaración o expresión en ` SeccionPrincipal ` con el fragmento indicado. |
| 39 | ` \| "Ingresos" ` | Completa la declaración o expresión en ` SeccionPrincipal ` con el fragmento indicado. |
| 40 | ` \| "Control" ` | Completa la declaración o expresión en ` SeccionPrincipal ` con el fragmento indicado. |
| 41 | ` \| "Gestión"; ` | Completa la declaración o expresión en ` SeccionPrincipal ` con el fragmento indicado. |
| 43 | ` export interface ControlLoteProps { ` | Declara una interfaz con el nombre ` ControlLoteProps `. |
| 44 | ` loteId: string \| number; ` | Especifica el valor o tipo de ` loteId ` mediante ` string \| number `. |
| 45 | ` nombreLote: string; ` | Especifica el valor o tipo de ` nombreLote ` mediante ` string `. |
| 46 | ` volver?: () => void; ` | Define la propiedad opcional ` volver ` mediante ` () => void `. |
| 47 | ` pestañaInicial?: Pestana; ` | Define la propiedad opcional ` pestañaInicial ` mediante ` Pestana `. |
| 48 | ` resumen?: Resumen; ` | Define la propiedad opcional ` resumen ` mediante ` Resumen `. |
| 49 | ` alNavegar?: (seccion: SeccionPrincipal) => void; ` | Define la propiedad opcional ` alNavegar ` mediante ` (seccion: SeccionPrincipal) => void `. |
| 50 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 52 | ` type EstadoForm = { ` | Declara un tipo con el nombre ` EstadoForm `. |
| 53 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 54 | ` alimentoId: string; ` | Especifica el valor o tipo de ` alimentoId ` mediante ` string `. |
| 55 | ` cantidadKg: string; ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` string `. |
| 56 | ` fecha: string; ` | Especifica el valor o tipo de ` fecha ` mediante ` string `. |
| 57 | ` observacion: string; ` | Especifica el valor o tipo de ` observacion ` mediante ` string `. |
| 58 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 60 | ` type GType = { ` | Declara un tipo con el nombre ` GType `. |
| 61 | ` kind: string; ` | Especifica el valor o tipo de ` kind ` mediante ` string `. |
| 62 | ` name: string \| null; ` | Especifica el valor o tipo de ` name ` mediante ` string \| null `. |
| 63 | ` ofType?: GType \| null; ` | Define la propiedad opcional ` ofType ` mediante ` GType \| null `. |
| 64 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 66 | ` type GArg = { ` | Declara un tipo con el nombre ` GArg `. |
| 67 | ` name: string; ` | Especifica el valor o tipo de ` name ` mediante ` string `. |
| 68 | ` type: GType; ` | Especifica el valor o tipo de ` type ` mediante ` GType `. |
| 69 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 71 | ` type GField = { ` | Declara un tipo con el nombre ` GField `. |
| 72 | ` name: string; ` | Especifica el valor o tipo de ` name ` mediante ` string `. |
| 73 | ` args: GArg[]; ` | Especifica el valor o tipo de ` args ` mediante ` GArg[] `. |
| 74 | ` type: GType; ` | Especifica el valor o tipo de ` type ` mediante ` GType `. |
| 75 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 77 | ` type IconName = ` | Declara un tipo con el nombre ` IconName `. |
| 78 | ` \| "back" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 79 | ` \| "scale" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 80 | ` \| "food" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 81 | ` \| "minus" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 82 | ` \| "health" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 83 | ` \| "calc" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 84 | ` \| "home" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 85 | ` \| "down" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 86 | ` \| "truck" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 87 | ` \| "user" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 88 | ` \| "add" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 89 | ` \| "box" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 90 | ` \| "refresh" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 91 | ` \| "document" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 92 | ` \| "wallet" ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 93 | ` \| "check"; ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 95 | ` const PESTANAS: { ` | Declara ` PESTANAS ` con el tipo o valor que sigue. |
| 96 | ` clave: Pestana; ` | Especifica el valor o tipo de ` clave ` mediante ` Pestana `. |
| 97 | ` nombre: string; ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 98 | ` icono: IconName; ` | Especifica el valor o tipo de ` icono ` mediante ` IconName `. |
| 99 | ` }[] = [ ` | Abre o cierra los delimitadores de la estructura. |
| 100 | ` { clave = [valor omitido], nombre: "Pesos", icono: "scale" }, ` | Incluye ` { clave = [valor omitido], nombre: "Pesos", icono: "scale" } ` en la lista de elementos, argumentos o campos actual. |
| 101 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 102 | ` clave = [valor omitido], ` | Especifica el valor o tipo de ` clave ` mediante ` "alimentacion" `. |
| 103 | ` nombre: "Alimentación", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Alimentación" `. |
| 104 | ` icono: "food", ` | Especifica el valor o tipo de ` icono ` mediante ` "food" `. |
| 105 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 106 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 107 | ` clave = [valor omitido], ` | Especifica el valor o tipo de ` clave ` mediante ` "mortalidad" `. |
| 108 | ` nombre: "Mortalidad", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Mortalidad" `. |
| 109 | ` icono: "minus", ` | Especifica el valor o tipo de ` icono ` mediante ` "minus" `. |
| 110 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 111 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 112 | ` clave = [valor omitido], ` | Especifica el valor o tipo de ` clave ` mediante ` "tratamientos" `. |
| 113 | ` nombre: "Tratamientos", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Tratamientos" `. |
| 114 | ` icono: "health", ` | Especifica el valor o tipo de ` icono ` mediante ` "health" `. |
| 115 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 116 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 117 | ` clave = [valor omitido], ` | Especifica el valor o tipo de ` clave ` mediante ` "conversion" `. |
| 118 | ` nombre: "Conversión", ` | Especifica el valor o tipo de ` nombre ` mediante ` "Conversión" `. |
| 119 | ` icono: "calc", ` | Especifica el valor o tipo de ` icono ` mediante ` "calc" `. |
| 120 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 121 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 123 | `` const CONSULTAS = ` `` | Declara ` CONSULTAS ` y le asigna `` ` ``. |
| 124 | ` query ControlAlimentacion($loteId: ID!) { ` | Declara una operación GraphQL de tipo ` query ` llamada ` ControlAlimentacion `. |
| 125 | ` inventarioAlimentosV2 { ` | Solicita el campo GraphQL ` inventarioAlimentosV2 ` y abre su selección de campos internos. |
| 126 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 127 | ` nombre ` | Solicita los campos GraphQL ` nombre ` para esta respuesta. |
| 128 | ` stockKg ` | Solicita los campos GraphQL ` stockKg ` para esta respuesta. |
| 129 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 131 | ` entradasAlimentoV2 { ` | Solicita el campo GraphQL ` entradasAlimentoV2 ` y abre su selección de campos internos. |
| 132 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 133 | ` alimentoNombre ` | Solicita los campos GraphQL ` alimentoNombre ` para esta respuesta. |
| 134 | ` cantidadKg ` | Solicita los campos GraphQL ` cantidadKg ` para esta respuesta. |
| 135 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 136 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 137 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 139 | ` consumosLoteV2(loteId: $loteId) { ` | Solicita el campo GraphQL ` consumosLoteV2 ` y abre su selección de campos internos. |
| 140 | ` id ` | Solicita los campos GraphQL ` id ` para esta respuesta. |
| 141 | ` alimentoNombre ` | Solicita los campos GraphQL ` alimentoNombre ` para esta respuesta. |
| 142 | ` cantidadKg ` | Solicita los campos GraphQL ` cantidadKg ` para esta respuesta. |
| 143 | ` fecha ` | Solicita los campos GraphQL ` fecha ` para esta respuesta. |
| 144 | ` observacion ` | Solicita los campos GraphQL ` observacion ` para esta respuesta. |
| 145 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 146 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 147 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 149 | `` const TYPE_FRAGMENT = ` `` | Declara ` TYPE_FRAGMENT ` y le asigna `` ` ``. |
| 150 | ` kind ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 151 | ` name ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 152 | ` ofType { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 153 | ` kind ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 154 | ` name ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 155 | ` ofType { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 156 | ` kind ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 157 | ` name ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 158 | ` ofType { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 159 | ` kind ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 160 | ` name ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 161 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 162 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 163 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 164 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 166 | `` const MUTATIONS_SCHEMA = ` `` | Declara ` MUTATIONS_SCHEMA ` y le asigna `` ` ``. |
| 167 | ` query { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 168 | ` __schema { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 169 | ` mutationType { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 170 | ` fields { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 171 | ` name ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 172 | ` args { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 173 | ` name ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 174 | ` type { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 175 | ` ${TYPE_FRAGMENT} ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 176 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 177 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 178 | ` type { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 179 | ` ${TYPE_FRAGMENT} ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 180 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 181 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 182 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 183 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 184 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 185 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 187 | `` const QUERIES_SCHEMA = ` `` | Declara ` QUERIES_SCHEMA ` y le asigna `` ` ``. |
| 188 | ` query { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 189 | ` __schema { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 190 | ` queryType { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 191 | ` fields { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 192 | ` name ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 193 | ` args { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 194 | ` name ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 195 | ` type { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 196 | ` ${TYPE_FRAGMENT} ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 197 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 198 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 199 | ` type { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 200 | ` ${TYPE_FRAGMENT} ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 201 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 202 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 203 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 204 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 205 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 206 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 208 | `` const NAMED_TYPE = ` `` | Declara ` NAMED_TYPE ` y le asigna `` ` ``. |
| 209 | ` query ($name: String!) { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 210 | ` __type(name: $name) { ` | Invoca ` __type ` con los argumentos indicados. |
| 211 | ` kind ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 212 | ` inputFields { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 213 | ` name ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 214 | ` type { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 215 | ` ${TYPE_FRAGMENT} ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 216 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 217 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 218 | ` fields { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 219 | ` name ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 220 | ` type { ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 221 | ` ${TYPE_FRAGMENT} ` | Completa la declaración o expresión en ` IconName ` con el fragmento indicado. |
| 222 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 223 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 224 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 225 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 226 | `` `; `` | Abre o cierra los delimitadores de la estructura. |
| 228 | ` function endpoint(): string { ` | Declara una función con el nombre ` endpoint `. |
| 229 | ` const manual = import.meta.env.VITE_GRAPHQL_URL as ` | Declara ` manual ` y le asigna ` import.meta.env.VITE_GRAPHQL_URL as `. |
| 230 | ` \| string ` | Completa la declaración o expresión en ` endpoint ` con el fragmento indicado. |
| 231 | ` \| undefined; ` | Completa la declaración o expresión en ` endpoint ` con el fragmento indicado. |
| 233 | ` if (manual) return manual; ` | Decide si ejecuta la rama según ` (manual) return manual; `. |
| 235 | ` if (window.location.port === "5173") { ` | Decide si ejecuta la rama según ` (window.location.port === "5173") `. |
| 236 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 237 | `` `${window.location.protocol}//` + `` | Completa la declaración o expresión en ` endpoint ` con el fragmento indicado. |
| 238 | `` `${window.location.hostname}:8000/graphql/` `` | Completa la declaración o expresión en ` endpoint ` con el fragmento indicado. |
| 239 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 240 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 242 | ` return "/graphql/"; ` | Devuelve ` "/graphql/" ` al llamador. |
| 243 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 245 | ` function cookie(name: string): string { ` | Declara una función con el nombre ` cookie `. |
| 246 | ` const entry = document.cookie ` | Declara ` entry ` y le asigna ` document.cookie `. |
| 247 | ` .split("; ") ` | Divide el texto según el separador indicado. |
| 248 | `` .find((v) => v.startsWith(`${name}=`)); `` | Invoca ` .find ` con los argumentos indicados. |
| 250 | ` return entry ` | Devuelve ` entry ` al llamador. |
| 251 | ` ? decodeURIComponent(entry.slice(name.length + 1)) ` | Invoca ` decodeURIComponent ` con los argumentos indicados. |
| 252 | ` : ""; ` | Continúa la expresión con ` : ""; `. |
| 253 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 255 | ` async function asegurarCSRF(): Promise<void> { ` | Declara una función con el nombre ` asegurarCSRF `. |
| 256 | ` if (cookie("csrftoken")) return; ` | Decide si ejecuta la rama según ` (cookie("csrftoken")) return; `. |
| 258 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 259 | ` const url = new URL(endpoint(), window.location.href); ` | Invoca ` URL ` con los argumentos indicados y guarda el resultado en ` url `. |
| 260 | ` url.pathname = "/api/auth/csrf/"; ` | Asigna la propiedad ` url.pathname ` con ` "/api/auth/csrf/" `. |
| 262 | ` await fetch(url.toString(), { ` | Realiza la solicitud HTTP indicada. |
| 263 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 264 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 265 | ` } catch { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 266 | ` // Si CSRF falla, el backend devolverá el error. ` | Comentario que describe ` Si CSRF falla, el backend devolverá el error. `. |
| 267 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 268 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 270 | ` async function gql<T = Record<string, unknown>>( ` | Declara una función con el nombre ` gql `. |
| 271 | ` query: string, ` | Especifica el valor o tipo de ` query ` mediante ` string `. |
| 272 | ` variables?: Record<string, unknown> ` | Define la propiedad opcional ` variables ` mediante ` Record<string, unknown> `. |
| 273 | ` ): Promise<T> { ` | Completa la declaración o expresión en ` gql ` con el fragmento indicado. |
| 274 | ` await asegurarCSRF(); ` | Invoca ` asegurarCSRF ` con los argumentos indicados. |
| 276 | ` const res = await fetch(endpoint(), { ` | Realiza la solicitud HTTP indicada y guarda el resultado en ` res `. |
| 277 | ` method: "POST", ` | Especifica el valor o tipo de ` method ` mediante ` "POST" `. |
| 278 | ` credentials: "include", ` | Especifica el valor o tipo de ` credentials ` mediante ` "include" `. |
| 279 | ` headers: { ` | Especifica el valor o tipo de ` headers ` mediante ` { `. |
| 280 | ` "Content-Type": "application/json", ` | Especifica el valor o tipo de ` Content-Type ` mediante ` "application/json" `. |
| 281 | ` ...(cookie("csrftoken") ` | Invoca ` ... ` con los argumentos indicados. |
| 282 | ` ? { "X-CSRFToken": cookie("csrftoken") } ` | Invoca ` cookie ` con los argumentos indicados. |
| 283 | ` : {}), ` | Continúa la expresión con ` : {}), `. |
| 284 | ` }, ` | Abre o cierra los delimitadores de la estructura. |
| 285 | ` body: JSON.stringify({ ` | Especifica el valor o tipo de ` body ` mediante ` JSON.stringify({ `. |
| 286 | ` query, ` | Incluye ` query ` en la lista de elementos, argumentos o campos actual. |
| 287 | ` variables, ` | Incluye ` variables ` en la lista de elementos, argumentos o campos actual. |
| 288 | ` }), ` | Abre o cierra los delimitadores de la estructura. |
| 289 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 291 | ` const responseText = await res.text(); ` | Invoca ` res.text ` con los argumentos indicados y guarda el resultado en ` responseText `. |
| 293 | ` let parsed: { ` | Declara ` parsed ` con el tipo o valor que sigue. |
| 294 | ` data?: T; ` | Define la propiedad opcional ` data ` mediante ` T `. |
| 295 | ` errors?: { message?: string }[]; ` | Define la propiedad opcional ` errors ` mediante ` { message?: string }[] `. |
| 296 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 298 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 299 | ` parsed = JSON.parse(responseText); ` | Asigna o pasa ` JSON.parse(responseText); ` al nombre ` parsed `. |
| 300 | ` } catch { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 301 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 302 | `` `Respuesta no válida del servidor (HTTP ${res.status}).` `` | Completa la declaración o expresión en ` gql ` con el fragmento indicado. |
| 303 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 304 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 306 | ` if (!res.ok \|\| parsed.errors?.length) { ` | Decide si ejecuta la rama según ` (!res.ok \|\| parsed.errors?.length) `. |
| 307 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 308 | ` parsed.errors?.map((e) => e.message).join(" · ") \|\| ` | Transforma cada elemento mediante la función indicada. |
| 309 | `` `HTTP ${res.status}` `` | Completa la declaración o expresión en ` gql ` con el fragmento indicado. |
| 310 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 311 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 313 | ` if (!parsed.data) { ` | Decide si ejecuta la rama según ` (!parsed.data) `. |
| 314 | ` throw new Error("El servidor no devolvió información."); ` | Interrumpe la operación con ` new Error("El servidor no devolvió información."); `. |
| 315 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 317 | ` return parsed.data; ` | Devuelve ` parsed.data ` al llamador. |
| 318 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 320 | ` function core(t: GType): GType { ` | Declara una función con el nombre ` core `. |
| 321 | ` return t.ofType ? core(t.ofType) : t; ` | Devuelve ` t.ofType ? core(t.ofType) : t ` al llamador. |
| 322 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 324 | ` function printType(t: GType): string { ` | Declara una función con el nombre ` printType `. |
| 325 | ` if (t.kind === "NON_NULL") { ` | Decide si ejecuta la rama según ` (t.kind === "NON_NULL") `. |
| 326 | `` return `${printType(t.ofType!)}!`; `` | Devuelve `` `${printType(t.ofType!)}!` `` al llamador. |
| 327 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 329 | ` if (t.kind === "LIST") { ` | Decide si ejecuta la rama según ` (t.kind === "LIST") `. |
| 330 | `` return `[${printType(t.ofType!)}]`; `` | Devuelve `` `[${printType(t.ofType!)}]` `` al llamador. |
| 331 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 333 | ` return t.name \|\| "String"; ` | Devuelve ` t.name \|\| "String" ` al llamador. |
| 334 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 336 | ` function simple(s: string): string { ` | Declara una función con el nombre ` simple `. |
| 337 | ` return s ` | Devuelve ` s ` al llamador. |
| 338 | ` .normalize("NFD") ` | Invoca ` .normalize ` con los argumentos indicados. |
| 339 | ` .replace(/[\u0300-\u036f]/g, "") ` | Invoca ` .replace ` con los argumentos indicados. |
| 340 | ` .replace(/[^a-zA-Z0-9]/g, "") ` | Invoca ` .replace ` con los argumentos indicados. |
| 341 | ` .toLowerCase(); ` | Invoca ` .toLowerCase ` con los argumentos indicados. |
| 342 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 344 | ` function fmt(num: string \| number): string { ` | Declara una función con el nombre ` fmt `. |
| 345 | ` return Number(num \|\| 0).toLocaleString("es-BO", { ` | Devuelve ` Number(num \|\| 0).toLocaleString("es-BO", { ` al llamador. |
| 346 | ` minimumFractionDigits: 2, ` | Especifica el valor o tipo de ` minimumFractionDigits ` mediante ` 2 `. |
| 347 | ` maximumFractionDigits: 2, ` | Especifica el valor o tipo de ` maximumFractionDigits ` mediante ` 2 `. |
| 348 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 349 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 351 | ` function fechaHoy(): string { ` | Declara una función con el nombre ` fechaHoy `. |
| 352 | ` const hoy = new Date(); ` | Invoca ` Date ` con los argumentos indicados y guarda el resultado en ` hoy `. |
| 353 | ` const year = hoy.getFullYear(); ` | Invoca ` hoy.getFullYear ` con los argumentos indicados y guarda el resultado en ` year `. |
| 354 | ` const mes = String(hoy.getMonth() + 1).padStart(2, "0"); ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` mes `. |
| 355 | ` const dia = String(hoy.getDate()).padStart(2, "0"); ` | Invoca ` String ` con los argumentos indicados y guarda el resultado en ` dia `. |
| 357 | `` return `${year}-${mes}-${dia}`; `` | Devuelve `` `${year}-${mes}-${dia}` `` al llamador. |
| 358 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 360 | ` function nuevoForm(): EstadoForm { ` | Declara una función con el nombre ` nuevoForm `. |
| 361 | ` return { ` | Devuelve ` { ` al llamador. |
| 362 | ` nombre: "", ` | Especifica el valor o tipo de ` nombre ` mediante ` "" `. |
| 363 | ` alimentoId: "", ` | Especifica el valor o tipo de ` alimentoId ` mediante ` "" `. |
| 364 | ` cantidadKg: "", ` | Especifica el valor o tipo de ` cantidadKg ` mediante ` "" `. |
| 365 | ` fecha: fechaHoy(), ` | Especifica el valor o tipo de ` fecha ` mediante ` fechaHoy() `. |
| 366 | ` observacion: "", ` | Especifica el valor o tipo de ` observacion ` mediante ` "" `. |
| 367 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 368 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 370 | ` function nombreTipo(t: GType): string { ` | Declara una función con el nombre ` nombreTipo `. |
| 371 | ` return core(t).name ?? ""; ` | Devuelve ` core(t).name ?? "" ` al llamador. |
| 372 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 374 | ` async function resolverArgumentos( ` | Declara una función con el nombre ` resolverArgumentos `. |
| 375 | ` args: GArg[], ` | Especifica el valor o tipo de ` args ` mediante ` GArg[] `. |
| 376 | ` form: EstadoForm, ` | Especifica el valor o tipo de ` form ` mediante ` EstadoForm `. |
| 377 | ` loteId: string \| number ` | Especifica el valor o tipo de ` loteId ` mediante ` string \| number `. |
| 378 | ` ): Promise<Record<string, unknown>> { ` | Completa la declaración o expresión en ` resolverArgumentos ` con el fragmento indicado. |
| 379 | ` const variables: Record<string, unknown> = {}; ` | Declara ` variables ` y le asigna ` {} `. |
| 381 | ` async function campo( ` | Declara una función con el nombre ` campo `. |
| 382 | ` nombre: string, ` | Especifica el valor o tipo de ` nombre ` mediante ` string `. |
| 383 | ` tipo: GType, ` | Especifica el valor o tipo de ` tipo ` mediante ` GType `. |
| 384 | ` nivel: number ` | Especifica el valor o tipo de ` nivel ` mediante ` number `. |
| 385 | ` ): Promise<unknown> { ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 386 | ` if (nivel > 3) { ` | Decide si ejecuta la rama según ` (nivel > 3) `. |
| 387 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 388 | ` "La mutación contiene demasiados niveles de datos." ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 389 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 390 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 392 | ` if (core(tipo).kind === "INPUT_OBJECT") { ` | Decide si ejecuta la rama según ` (core(tipo).kind === "INPUT_OBJECT") `. |
| 393 | ` const detalle = await gql<{ ` | Declara ` detalle ` y le asigna ` await gql<{ `. |
| 394 | ` __type: { inputFields: GArg[] }; ` | Especifica el valor o tipo de ` __type ` mediante ` { inputFields: GArg[] } `. |
| 395 | ` }>(NAMED_TYPE, { ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 396 | ` name: nombreTipo(tipo), ` | Especifica el valor o tipo de ` name ` mediante ` nombreTipo(tipo) `. |
| 397 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 399 | ` const anidado: Record<string, unknown> = {}; ` | Declara ` anidado ` y le asigna ` {} `. |
| 401 | ` for (const item of detalle.__type?.inputFields \|\| []) { ` | Recorre los elementos según ` (const item of detalle.__type?.inputFields \|\| []) `. |
| 402 | ` const valor = await campo( ` | Invoca ` campo ` con los argumentos indicados y guarda el resultado en ` valor `. |
| 403 | ` item.name, ` | Incluye ` item.name ` en la lista de elementos, argumentos o campos actual. |
| 404 | ` item.type, ` | Incluye ` item.type ` en la lista de elementos, argumentos o campos actual. |
| 405 | ` nivel + 1 ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 406 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 408 | ` if (valor !== undefined) { ` | Decide si ejecuta la rama según ` (valor !== undefined) `. |
| 409 | ` anidado[item.name] = valor; ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 410 | ` } else if (item.type.kind === "NON_NULL") { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 411 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 412 | `` `El backend requiere '${item.name}'. ` + `` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 413 | ` "Falta asociar este dato al formulario." ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 414 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 415 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 416 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 418 | ` return anidado; ` | Devuelve ` anidado ` al llamador. |
| 419 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 421 | ` const n = simple(nombre); ` | Invoca ` simple ` con los argumentos indicados y guarda el resultado en ` n `. |
| 422 | ` let v: string \| undefined; ` | Declara ` v ` con el tipo o valor que sigue. |
| 424 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 425 | ` n.includes("alimento") && ` | Invoca ` n.includes ` con los argumentos indicados. |
| 426 | ` (n.includes("id") \|\| n === "alimento") ` | Invoca ` n.includes ` con los argumentos indicados. |
| 427 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 428 | ` v = form.alimentoId; ` | Asigna o pasa ` form.alimentoId; ` al nombre ` v `. |
| 429 | ` } else if ( ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 430 | ` n.includes("lote") && ` | Invoca ` n.includes ` con los argumentos indicados. |
| 431 | ` (n.includes("id") \|\| n === "lote") ` | Invoca ` n.includes ` con los argumentos indicados. |
| 432 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 433 | ` v = String(loteId); ` | Asigna o pasa ` String(loteId); ` al nombre ` v `. |
| 434 | ` } else if ( ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 435 | ` n === "nombre" \|\| ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 436 | ` n === "nombrealimento" ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 437 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 438 | ` v = form.nombre; ` | Asigna o pasa ` form.nombre; ` al nombre ` v `. |
| 439 | ` } else if ( ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 440 | ` n.includes("cantidad") && ` | Invoca ` n.includes ` con los argumentos indicados. |
| 441 | ` (n.includes("kg") \|\| n === "cantidad") ` | Invoca ` n.includes ` con los argumentos indicados. |
| 442 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 443 | ` v = form.cantidadKg; ` | Asigna o pasa ` form.cantidadKg; ` al nombre ` v `. |
| 444 | ` } else if ( ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 445 | ` n === "fecha" \|\| ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 446 | ` n === "fechaconsumo" \|\| ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 447 | ` n === "fechaentrada" ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 448 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 449 | ` v = form.fecha; ` | Asigna o pasa ` form.fecha; ` al nombre ` v `. |
| 450 | ` } else if ( ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 451 | ` n === "observacion" \|\| ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 452 | ` n === "observaciones" \|\| ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 453 | ` n === "detalle" \|\| ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 454 | ` n === "descripcion" ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 455 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 456 | ` v = form.observacion; ` | Asigna o pasa ` form.observacion; ` al nombre ` v `. |
| 457 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 459 | ` if (!v) return undefined; ` | Decide si ejecuta la rama según ` (!v) return undefined; `. |
| 461 | ` if (["Float", "Int"].includes(nombreTipo(tipo))) { ` | Decide si ejecuta la rama según ` (["Float", "Int"].includes(nombreTipo(tipo))) `. |
| 462 | ` return Number(v); ` | Devuelve ` Number(v) ` al llamador. |
| 463 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 465 | ` return v; ` | Devuelve ` v ` al llamador. |
| 466 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 468 | ` for (const arg of args) { ` | Recorre los elementos según ` (const arg of args) `. |
| 469 | ` const v = await campo(arg.name, arg.type, 0); ` | Invoca ` campo ` con los argumentos indicados y guarda el resultado en ` v `. |
| 471 | ` if (v !== undefined) { ` | Decide si ejecuta la rama según ` (v !== undefined) `. |
| 472 | ` variables[arg.name] = v; ` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 473 | ` } else if (arg.type.kind === "NON_NULL") { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 474 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 475 | `` `El backend requiere el argumento '${arg.name}'.` `` | Completa la declaración o expresión en ` campo ` con el fragmento indicado. |
| 476 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 477 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 478 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 480 | ` return variables; ` | Devuelve ` variables ` al llamador. |
| 481 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 483 | ` async function mutarAlimentacion( ` | Declara una función con el nombre ` mutarAlimentacion `. |
| 484 | ` accion: Accion, ` | Especifica el valor o tipo de ` accion ` mediante ` Accion `. |
| 485 | ` form: EstadoForm, ` | Especifica el valor o tipo de ` form ` mediante ` EstadoForm `. |
| 486 | ` loteId: string \| number ` | Especifica el valor o tipo de ` loteId ` mediante ` string \| number `. |
| 487 | ` ): Promise<void> { ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 488 | ` const nombreMutacion = { ` | Declara ` nombreMutacion ` y le asigna ` { `. |
| 489 | ` alimento: "crearAlimentoV2", ` | Especifica el valor o tipo de ` alimento ` mediante ` "crearAlimentoV2" `. |
| 490 | ` entrada: "registrarEntradaAlimentoV2", ` | Especifica el valor o tipo de ` entrada ` mediante ` "registrarEntradaAlimentoV2" `. |
| 491 | ` consumo: "registrarConsumoAlimentoV2", ` | Especifica el valor o tipo de ` consumo ` mediante ` "registrarConsumoAlimentoV2" `. |
| 492 | ` }[accion]; ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 494 | ` const s = await gql<{ ` | Declara ` s ` y le asigna ` await gql<{ `. |
| 495 | ` __schema: { ` | Especifica el valor o tipo de ` __schema ` mediante ` { `. |
| 496 | ` mutationType: { fields: GField[] } \| null; ` | Especifica el valor o tipo de ` mutationType ` mediante ` { fields: GField[] } \| null `. |
| 497 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 498 | ` }>(MUTATIONS_SCHEMA); ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 500 | ` const mut = s.__schema.mutationType?.fields.find( ` | Invoca ` .fields.find ` con los argumentos indicados y guarda el resultado en ` mut `. |
| 501 | ` (f) => f.name === nombreMutacion ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 502 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 504 | ` if (!mut) { ` | Decide si ejecuta la rama según ` (!mut) `. |
| 505 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 506 | `` `No está registrada la mutación ${nombreMutacion}.` `` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 507 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 508 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 510 | ` const vars = await resolverArgumentos( ` | Invoca ` resolverArgumentos ` con los argumentos indicados y guarda el resultado en ` vars `. |
| 511 | ` mut.args, ` | Incluye ` mut.args ` en la lista de elementos, argumentos o campos actual. |
| 512 | ` form, ` | Incluye ` form ` en la lista de elementos, argumentos o campos actual. |
| 513 | ` loteId ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 514 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 516 | ` let seleccion = ""; ` | Declara ` seleccion ` y le asigna ` "" `. |
| 517 | ` const tipoRetorno = core(mut.type); ` | Invoca ` core ` con los argumentos indicados y guarda el resultado en ` tipoRetorno `. |
| 519 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 520 | ` ["OBJECT", "INTERFACE", "UNION"].includes( ` | Invoca ` .includes ` con los argumentos indicados. |
| 521 | ` tipoRetorno.kind ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 522 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 523 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 524 | ` seleccion = " { __typename }"; ` | Asigna o pasa ` " { __typename }"; ` al nombre ` seleccion `. |
| 526 | ` if (tipoRetorno.kind === "OBJECT") { ` | Decide si ejecuta la rama según ` (tipoRetorno.kind === "OBJECT") `. |
| 527 | ` const r = await gql<{ ` | Declara ` r ` y le asigna ` await gql<{ `. |
| 528 | ` __type: { ` | Especifica el valor o tipo de ` __type ` mediante ` { `. |
| 529 | ` fields: { ` | Especifica el valor o tipo de ` fields ` mediante ` { `. |
| 530 | ` name: string; ` | Especifica el valor o tipo de ` name ` mediante ` string `. |
| 531 | ` type: GType; ` | Especifica el valor o tipo de ` type ` mediante ` GType `. |
| 532 | ` }[]; ` | Abre o cierra los delimitadores de la estructura. |
| 533 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 534 | ` }>(NAMED_TYPE, { ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 535 | ` name: nombreTipo(mut.type), ` | Especifica el valor o tipo de ` name ` mediante ` nombreTipo(mut.type) `. |
| 536 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 538 | ` const campos = (r.__type?.fields \|\| []) ` | Declara ` campos ` y le asigna ` (r.__type?.fields \|\| []) `. |
| 539 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 540 | ` (f) => ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 541 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 542 | ` "exito", ` | Incluye ` "exito" ` en la lista de elementos, argumentos o campos actual. |
| 543 | ` "ok", ` | Incluye ` "ok" ` en la lista de elementos, argumentos o campos actual. |
| 544 | ` "success", ` | Incluye ` "success" ` en la lista de elementos, argumentos o campos actual. |
| 545 | ` "mensaje", ` | Incluye ` "mensaje" ` en la lista de elementos, argumentos o campos actual. |
| 546 | ` "error", ` | Incluye ` "error" ` en la lista de elementos, argumentos o campos actual. |
| 547 | ` ].includes(f.name) && ` | Invoca ` .includes ` con los argumentos indicados. |
| 548 | ` core(f.type).kind === "SCALAR" ` | Invoca ` core ` con los argumentos indicados. |
| 549 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 550 | ` .map((f) => f.name); ` | Transforma cada elemento mediante la función indicada. |
| 552 | ` seleccion = ` | Inicia el valor de ` seleccion `. |
| 553 | `` ` { __typename ${campos.join(" ")} }`; `` | Invoca ` campos.join ` con los argumentos indicados. |
| 554 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 555 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 557 | ` const definiciones = mut.args ` | Declara ` definiciones ` y le asigna ` mut.args `. |
| 558 | `` .map((a) => `$${a.name}: ${printType(a.type)}`) `` | Transforma cada elemento mediante la función indicada. |
| 559 | ` .join(", "); ` | Invoca ` .join ` con los argumentos indicados. |
| 561 | ` const pases = mut.args ` | Declara ` pases ` y le asigna ` mut.args `. |
| 562 | `` .map((a) => `${a.name}: $${a.name}`) `` | Transforma cada elemento mediante la función indicada. |
| 563 | ` .join(", "); ` | Invoca ` .join ` con los argumentos indicados. |
| 565 | ` const q = ` | Declara ` q ` con el tipo o valor que sigue. |
| 566 | `` `mutation ${nombreMutacion}` + `` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 567 | `` `${definiciones ? `(${definiciones})` : ""}` + `` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 568 | `` ` { ${nombreMutacion}` + `` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 569 | `` `${pases ? `(${pases})` : ""}` + `` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 570 | `` `${seleccion} }`; `` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 572 | ` const respuesta = await gql<Record<string, unknown>>( ` | Declara ` respuesta ` y le asigna ` await gql<Record<string, unknown>>( `. |
| 573 | ` q, ` | Incluye ` q ` en la lista de elementos, argumentos o campos actual. |
| 574 | ` vars ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 575 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 577 | ` const valor = respuesta[nombreMutacion]; ` | Declara ` valor ` y le asigna ` respuesta[nombreMutacion] `. |
| 579 | ` if (valor === false \|\| valor === null) { ` | Decide si ejecuta la rama según ` (valor === false \|\| valor === null) `. |
| 580 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 581 | ` "No se pudo completar la operación." ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 582 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 583 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 585 | ` if (valor && typeof valor === "object") { ` | Decide si ejecuta la rama según ` (valor && typeof valor === "object") `. |
| 586 | ` const r = valor as Record<string, unknown>; ` | Declara ` r ` y le asigna ` valor as Record<string, unknown> `. |
| 588 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 589 | ` r.exito === false \|\| ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 590 | ` r.ok === false \|\| ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 591 | ` r.success === false \|\| ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 592 | ` /error\|fallo/i.test(String(r.__typename \|\| "")) ` | Invoca ` i.test ` con los argumentos indicados. |
| 593 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 594 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 595 | ` String( ` | Invoca ` String ` con los argumentos indicados. |
| 596 | ` r.mensaje \|\| ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 597 | ` r.error \|\| ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 598 | ` "El servidor rechazó la operación." ` | Completa la declaración o expresión en ` mutarAlimentacion ` con el fragmento indicado. |
| 599 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 600 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 601 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 602 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 603 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 605 | ` const ICONS: Record<IconName, ReactNode> = { ` | Declara ` ICONS ` y le asigna ` { `. |
| 606 | ` back: <path d="m15 18-6-6 6-6" />, ` | Especifica el valor o tipo de ` back ` mediante ` <path d="m15 18-6-6 6-6" /> `. |
| 608 | ` scale: ( ` | Especifica el valor o tipo de ` scale ` mediante ` ( `. |
| 609 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 610 | ` <path d="M4 4h16v4H4zM6 8v12h12V8M9 12h6M9 16h6" /> ` | Dibuja el trazado vectorial descrito por sus coordenadas. |
| 611 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 612 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 614 | ` food: ( ` | Especifica el valor o tipo de ` food ` mediante ` ( `. |
| 615 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 616 | ` <path d="M4 3v7m4-7v7M2 7h8M6 10v11M15 3v8M20 3c-4 0-5 4-5 8h5V3Zm-2 8v10" /> ` | Dibuja el trazado vectorial descrito por sus coordenadas. |
| 617 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 618 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 620 | ` minus: ( ` | Especifica el valor o tipo de ` minus ` mediante ` ( `. |
| 621 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 622 | ` <circle cx="12" cy="12" r="9" /> ` | Abre el elemento ` circle `. |
| 623 | ` <path d="M8 12h8" /> ` | Dibuja el trazado vectorial descrito por sus coordenadas. |
| 624 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 625 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 627 | ` health: ( ` | Especifica el valor o tipo de ` health ` mediante ` ( `. |
| 628 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 629 | ` <path d="M4 7h16v14H4zM9 7V4h6v3M12 10v8M8 14h8" /> ` | Dibuja el trazado vectorial descrito por sus coordenadas. |
| 630 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 631 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 633 | ` calc: ( ` | Especifica el valor o tipo de ` calc ` mediante ` ( `. |
| 634 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 635 | ` <rect x="4" y="3" width="16" height="18" rx="2" /> ` | Abre el elemento ` rect `. |
| 636 | ` <path d="M8 8h8M8 12h2M14 12h2M8 16h2M14 16h2" /> ` | Dibuja el trazado vectorial descrito por sus coordenadas. |
| 637 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 638 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 640 | ` home: ( ` | Especifica el valor o tipo de ` home ` mediante ` ( `. |
| 641 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 642 | ` <path d="m3 11 9-8 9 8M5 10v11h14V10M9 21v-7h6v7" /> ` | Dibuja el trazado vectorial descrito por sus coordenadas. |
| 643 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 644 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 646 | ` down: <path d="m6 9 6 6 6-6" />, ` | Especifica el valor o tipo de ` down ` mediante ` <path d="m6 9 6 6 6-6" /> `. |
| 648 | ` truck: ( ` | Especifica el valor o tipo de ` truck ` mediante ` ( `. |
| 649 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 650 | ` <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7M6 20h.01M18 20h.01" /> ` | Dibuja el trazado vectorial descrito por sus coordenadas. |
| 651 | ` <circle cx="6" cy="19" r="2" /> ` | Abre el elemento ` circle `. |
| 652 | ` <circle cx="18" cy="19" r="2" /> ` | Abre el elemento ` circle `. |
| 653 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 654 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 656 | ` user: ( ` | Especifica el valor o tipo de ` user ` mediante ` ( `. |
| 657 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 658 | ` <circle cx="12" cy="8" r="4" /> ` | Abre el elemento ` circle `. |
| 659 | ` <path d="M4 21c0-5 3-7 8-7s8 2 8 7" /> ` | Dibuja el trazado vectorial descrito por sus coordenadas. |
| 660 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 661 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 663 | ` add: <path d="M12 5v14M5 12h14" />, ` | Especifica el valor o tipo de ` add ` mediante ` <path d="M12 5v14M5 12h14" /> `. |
| 665 | ` box: ( ` | Especifica el valor o tipo de ` box ` mediante ` ( `. |
| 666 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 667 | ` <path d="M3 7 12 3l9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10" /> ` | Dibuja el trazado vectorial descrito por sus coordenadas. |
| 668 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 669 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 671 | ` refresh: ( ` | Especifica el valor o tipo de ` refresh ` mediante ` ( `. |
| 672 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 673 | ` <path d="M20 11a8 8 0 0 0-14-5L3 9M3 4v5h5M4 13a8 8 0 0 0 14 5l3-3M16 15h5v5" /> ` | Dibuja el trazado vectorial descrito por sus coordenadas. |
| 674 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 675 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 677 | ` document: ( ` | Especifica el valor o tipo de ` document ` mediante ` ( `. |
| 678 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 679 | ` <path d="M6 2h9l4 4v16H6zM14 2v5h5M9 12h7M9 16h7" /> ` | Dibuja el trazado vectorial descrito por sus coordenadas. |
| 680 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 681 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 683 | ` wallet: ( ` | Especifica el valor o tipo de ` wallet ` mediante ` ( `. |
| 684 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 685 | ` <rect x="3" y="6" width="18" height="15" rx="2" /> ` | Abre el elemento ` rect `. |
| 686 | ` <path d="M3 10h18M6 3h12" /> ` | Dibuja el trazado vectorial descrito por sus coordenadas. |
| 687 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 688 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 690 | ` check: <path d="m4 12 5 5L20 6" />, ` | Especifica el valor o tipo de ` check ` mediante ` <path d="m4 12 5 5L20 6" /> `. |
| 691 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 693 | ` function Icon({ ` | Declara una función con el nombre ` Icon `. |
| 694 | ` nombre, ` | Incluye ` nombre ` en la lista de elementos, argumentos o campos actual. |
| 695 | ` tamaño = 21, ` | Asigna o pasa ` 21 ` al nombre ` tamaño `. |
| 696 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 697 | ` nombre: IconName; ` | Especifica el valor o tipo de ` nombre ` mediante ` IconName `. |
| 698 | ` tamaño?: number; ` | Define la propiedad opcional ` tamaño ` mediante ` number `. |
| 699 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 700 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 701 | ` <svg ` | Completa la declaración o expresión en ` Icon ` con el fragmento indicado. |
| 702 | ` width={tamaño} ` | Asigna o pasa ` {tamaño} ` al nombre ` width `. |
| 703 | ` height={tamaño} ` | Asigna o pasa ` {tamaño} ` al nombre ` height `. |
| 704 | ` viewBox="0 0 24 24" ` | Asigna o pasa ` "0 0 24 24" ` al nombre ` viewBox `. |
| 705 | ` fill="none" ` | Asigna o pasa ` "none" ` al nombre ` fill `. |
| 706 | ` stroke="currentColor" ` | Asigna o pasa ` "currentColor" ` al nombre ` stroke `. |
| 707 | ` strokeWidth="1.9" ` | Asigna o pasa ` "1.9" ` al nombre ` strokeWidth `. |
| 708 | ` strokeLinecap="round" ` | Asigna o pasa ` "round" ` al nombre ` strokeLinecap `. |
| 709 | ` strokeLinejoin="round" ` | Asigna o pasa ` "round" ` al nombre ` strokeLinejoin `. |
| 710 | ` aria-hidden="true" ` | Configura el atributo ` aria-hidden ` mediante ` "true" `. |
| 711 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 712 | ` {ICONS[nombre]} ` | Completa la declaración o expresión en ` Icon ` con el fragmento indicado. |
| 713 | ` </svg> ` | Cierra el elemento ` svg `. |
| 714 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 715 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 717 | ` function Vacio({ ` | Declara una función con el nombre ` Vacio `. |
| 718 | ` titulo, ` | Incluye ` titulo ` en la lista de elementos, argumentos o campos actual. |
| 719 | ` detalle, ` | Incluye ` detalle ` en la lista de elementos, argumentos o campos actual. |
| 720 | ` }: { ` | Abre o cierra los delimitadores de la estructura. |
| 721 | ` titulo: string; ` | Especifica el valor o tipo de ` titulo ` mediante ` string `. |
| 722 | ` detalle?: string; ` | Define la propiedad opcional ` detalle ` mediante ` string `. |
| 723 | ` }) { ` | Abre o cierra los delimitadores de la estructura. |
| 724 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 725 | ` <div className="bvm-empty"> ` | Agrupa elementos en un contenedor. |
| 726 | ` <Icon nombre="document" tamaño={45} /> ` | Renderiza el componente ` Icon `. |
| 727 | ` <strong>{titulo}</strong> ` | Abre el elemento ` strong `. |
| 728 | ` {detalle && <p>{detalle}</p>} ` | Aporta texto o contenido al elemento abierto. |
| 729 | ` </div> ` | Cierra el elemento ` div `. |
| 730 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 731 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 733 | ` export default function ControlLote({ ` | Declara una función con el nombre ` ControlLote `. |
| 734 | ` loteId, ` | Incluye ` loteId ` en la lista de elementos, argumentos o campos actual. |
| 735 | ` nombreLote, ` | Incluye ` nombreLote ` en la lista de elementos, argumentos o campos actual. |
| 736 | ` volver, ` | Incluye ` volver ` en la lista de elementos, argumentos o campos actual. |
| 737 | ` pestañaInicial = "alimentacion", ` | Asigna o pasa ` "alimentacion" ` al nombre ` pestañaInicial `. |
| 738 | ` resumen, ` | Incluye ` resumen ` en la lista de elementos, argumentos o campos actual. |
| 739 | ` alNavegar, ` | Incluye ` alNavegar ` en la lista de elementos, argumentos o campos actual. |
| 740 | ` }: ControlLoteProps) { ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 741 | ` const [pestaña, setPestaña] = ` | Declara ` [pestaña, setPestaña] ` con el tipo o valor que sigue. |
| 742 | ` useState<Pestana>(pestañaInicial); ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 744 | ` const [alimentos, setAlimentos] = ` | Declara ` [alimentos, setAlimentos] ` con el tipo o valor que sigue. |
| 745 | ` useState<Alimento[]>([]); ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 747 | ` const [entradas, setEntradas] = ` | Declara ` [entradas, setEntradas] ` con el tipo o valor que sigue. |
| 748 | ` useState<Registro[]>([]); ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 750 | ` const [consumos, setConsumos] = ` | Declara ` [consumos, setConsumos] ` con el tipo o valor que sigue. |
| 751 | ` useState<Registro[]>([]); ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 753 | ` const [pesajes, setPesajes] = ` | Declara ` [pesajes, setPesajes] ` con el tipo o valor que sigue. |
| 754 | ` useState<Record<string, unknown>[]>([]); ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 756 | ` const [columnasPesos, setColumnasPesos] = ` | Declara ` [columnasPesos, setColumnasPesos] ` con el tipo o valor que sigue. |
| 757 | ` useState<string[]>([]); ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 759 | ` const [cargando, setCargando] = useState(true); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [cargando, setCargando] `. |
| 760 | ` const [error, setError] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [error, setError] `. |
| 761 | ` const [accion, setAccion] = useState<Accion \| null>(null); ` | Declara ` [accion, setAccion] ` y le asigna ` useState<Accion \| null>(null) `. |
| 762 | ` const [form, setForm] = useState<EstadoForm>(nuevoForm); ` | Declara ` [form, setForm] ` y le asigna ` useState<EstadoForm>(nuevoForm) `. |
| 763 | ` const [guardando, setGuardando] = useState(false); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [guardando, setGuardando] `. |
| 764 | ` const [mensaje, setMensaje] = useState(""); ` | Declara un estado de React y la función para actualizarlo y guarda el resultado en ` [mensaje, setMensaje] `. |
| 766 | ` const totalStock = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` totalStock `. |
| 767 | ` () => ` | Abre o cierra los delimitadores de la estructura. |
| 768 | ` alimentos.reduce( ` | Acumula los elementos en un resultado. |
| 769 | ` (s, a) => s + Number(a.stockKg \|\| 0), ` | Invoca ` Number ` con los argumentos indicados. |
| 770 | ` 0 ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 771 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 772 | ` [alimentos] ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 773 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 775 | ` const totalConsumido = useMemo( ` | Conserva un valor calculado según sus dependencias y guarda el resultado en ` totalConsumido `. |
| 776 | ` () => ` | Abre o cierra los delimitadores de la estructura. |
| 777 | ` consumos.reduce( ` | Acumula los elementos en un resultado. |
| 778 | ` (s, a) => s + Number(a.cantidadKg \|\| 0), ` | Invoca ` Number ` con los argumentos indicados. |
| 779 | ` 0 ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 780 | ` ), ` | Abre o cierra los delimitadores de la estructura. |
| 781 | ` [consumos] ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 782 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 784 | ` const cargarAlimentos = useCallback(async () => { ` | Invoca ` useCallback ` con los argumentos indicados y guarda el resultado en ` cargarAlimentos `. |
| 785 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 786 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 788 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 789 | ` const d = await gql<{ ` | Declara ` d ` y le asigna ` await gql<{ `. |
| 790 | ` inventarioAlimentosV2: Alimento[]; ` | Especifica el valor o tipo de ` inventarioAlimentosV2 ` mediante ` Alimento[] `. |
| 791 | ` entradasAlimentoV2: Registro[]; ` | Especifica el valor o tipo de ` entradasAlimentoV2 ` mediante ` Registro[] `. |
| 792 | ` consumosLoteV2: Registro[]; ` | Especifica el valor o tipo de ` consumosLoteV2 ` mediante ` Registro[] `. |
| 793 | ` }>(CONSULTAS, { ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 794 | ` loteId: String(loteId), ` | Especifica el valor o tipo de ` loteId ` mediante ` String(loteId) `. |
| 795 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 797 | ` setAlimentos(d.inventarioAlimentosV2 \|\| []); ` | Invoca ` setAlimentos ` con los argumentos indicados. |
| 798 | ` setEntradas(d.entradasAlimentoV2 \|\| []); ` | Invoca ` setEntradas ` con los argumentos indicados. |
| 799 | ` setConsumos(d.consumosLoteV2 \|\| []); ` | Invoca ` setConsumos ` con los argumentos indicados. |
| 800 | ` } catch (e) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 801 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 802 | ` e instanceof Error ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 803 | ` ? e.message ` | Continúa la expresión con ` ? e.message `. |
| 804 | ` : "Error al conectar con el servidor." ` | Continúa la expresión con ` : "Error al conectar con el servidor." `. |
| 805 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 806 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 807 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 808 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 809 | ` }, [loteId]); ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 811 | ` const cargarPesos = useCallback(async () => { ` | Invoca ` useCallback ` con los argumentos indicados y guarda el resultado en ` cargarPesos `. |
| 812 | ` setCargando(true); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 813 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 815 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 816 | ` const s = await gql<{ ` | Declara ` s ` y le asigna ` await gql<{ `. |
| 817 | ` __schema: { ` | Especifica el valor o tipo de ` __schema ` mediante ` { `. |
| 818 | ` queryType: { fields: GField[] }; ` | Especifica el valor o tipo de ` queryType ` mediante ` { fields: GField[] } `. |
| 819 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 820 | ` }>(QUERIES_SCHEMA); ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 822 | ` const q = s.__schema.queryType.fields.find( ` | Invoca ` s.__schema.queryType.fields.find ` con los argumentos indicados y guarda el resultado en ` q `. |
| 823 | ` (f) => f.name === "pesajesLoteV2" ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 824 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 826 | ` if (!q) { ` | Decide si ejecuta la rama según ` (!q) `. |
| 827 | ` setPesajes([]); ` | Invoca ` setPesajes ` con los argumentos indicados. |
| 828 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 829 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 831 | ` const info = await gql<{ ` | Declara ` info ` y le asigna ` await gql<{ `. |
| 832 | ` __type: { ` | Especifica el valor o tipo de ` __type ` mediante ` { `. |
| 833 | ` fields: { ` | Especifica el valor o tipo de ` fields ` mediante ` { `. |
| 834 | ` name: string; ` | Especifica el valor o tipo de ` name ` mediante ` string `. |
| 835 | ` type: GType; ` | Especifica el valor o tipo de ` type ` mediante ` GType `. |
| 836 | ` }[]; ` | Abre o cierra los delimitadores de la estructura. |
| 837 | ` }; ` | Abre o cierra los delimitadores de la estructura. |
| 838 | ` }>(NAMED_TYPE, { ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 839 | ` name: nombreTipo(q.type), ` | Especifica el valor o tipo de ` name ` mediante ` nombreTipo(q.type) `. |
| 840 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 842 | ` const camposPosibles = [ ` | Declara ` camposPosibles ` y le asigna ` [ `. |
| 843 | ` "id", ` | Incluye ` "id" ` en la lista de elementos, argumentos o campos actual. |
| 844 | ` "fecha", ` | Incluye ` "fecha" ` en la lista de elementos, argumentos o campos actual. |
| 845 | ` "pesoKg", ` | Incluye ` "pesoKg" ` en la lista de elementos, argumentos o campos actual. |
| 846 | ` "pesoPromedioKg", ` | Incluye ` "pesoPromedioKg" ` en la lista de elementos, argumentos o campos actual. |
| 847 | ` "pesoPromedio", ` | Incluye ` "pesoPromedio" ` en la lista de elementos, argumentos o campos actual. |
| 848 | ` "pesoTotalKg", ` | Incluye ` "pesoTotalKg" ` en la lista de elementos, argumentos o campos actual. |
| 849 | ` "pesoMachosKg", ` | Incluye ` "pesoMachosKg" ` en la lista de elementos, argumentos o campos actual. |
| 850 | ` "pesoHembrasKg", ` | Incluye ` "pesoHembrasKg" ` en la lista de elementos, argumentos o campos actual. |
| 851 | ` "observacion", ` | Incluye ` "observacion" ` en la lista de elementos, argumentos o campos actual. |
| 852 | ` "ganadoCodigo", ` | Incluye ` "ganadoCodigo" ` en la lista de elementos, argumentos o campos actual. |
| 853 | ` "cantidadAnimales", ` | Incluye ` "cantidadAnimales" ` en la lista de elementos, argumentos o campos actual. |
| 854 | ` ]; ` | Abre o cierra los delimitadores de la estructura. |
| 856 | ` const permitidos = new Set( ` | Invoca ` Set ` con los argumentos indicados y guarda el resultado en ` permitidos `. |
| 857 | ` (info.__type?.fields \|\| []) ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 858 | ` .filter( ` | Filtra los resultados con los criterios indicados. |
| 859 | ` (f) => core(f.type).kind === "SCALAR" ` | Invoca ` core ` con los argumentos indicados. |
| 860 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 861 | ` .map((f) => f.name) ` | Transforma cada elemento mediante la función indicada. |
| 862 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 864 | ` const cols = camposPosibles.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` cols `. |
| 865 | ` (f) => permitidos.has(f) ` | Invoca ` permitidos.has ` con los argumentos indicados. |
| 866 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 868 | ` setColumnasPesos(cols); ` | Invoca ` setColumnasPesos ` con los argumentos indicados. |
| 870 | ` const requeridos = q.args.filter( ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` requeridos `. |
| 871 | ` (a) => ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 872 | ` a.type.kind === "NON_NULL" && ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 873 | ` !simple(a.name).includes("lote") ` | Invoca ` simple ` con los argumentos indicados. |
| 874 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 876 | ` if (requeridos.length) { ` | Decide si ejecuta la rama según ` (requeridos.length) `. |
| 877 | ` throw new Error( ` | Interrumpe la operación con ` new Error( `. |
| 878 | ` "La consulta de pesajes requiere argumentos adicionales." ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 879 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 880 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 882 | ` const argDef = q.args.filter((a) => ` | Filtra los resultados con los criterios indicados y guarda el resultado en ` argDef `. |
| 883 | ` simple(a.name).includes("lote") ` | Invoca ` simple ` con los argumentos indicados. |
| 884 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 886 | ` const v: Record<string, string> = {}; ` | Declara ` v ` y le asigna ` {} `. |
| 888 | ` argDef.forEach((a) => { ` | Invoca ` argDef.forEach ` con los argumentos indicados. |
| 889 | ` v[a.name] = String(loteId); ` | Invoca ` String ` con los argumentos indicados. |
| 890 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 892 | ` const argsTxt = argDef ` | Declara ` argsTxt ` y le asigna ` argDef `. |
| 893 | ` .map( ` | Transforma cada elemento mediante la función indicada. |
| 894 | ` (a) => ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 895 | `` `$${a.name}: ${printType(a.type)}` `` | Invoca ` printType ` con los argumentos indicados. |
| 896 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 897 | ` .join(", "); ` | Invoca ` .join ` con los argumentos indicados. |
| 899 | ` const invoke = argDef ` | Declara ` invoke ` y le asigna ` argDef `. |
| 900 | `` .map((a) => `${a.name}: $${a.name}`) `` | Transforma cada elemento mediante la función indicada. |
| 901 | ` .join(", "); ` | Invoca ` .join ` con los argumentos indicados. |
| 903 | ` const query = ` | Declara ` query ` con el tipo o valor que sigue. |
| 904 | `` `query PesajesLote` + `` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 905 | `` `${argsTxt ? `(${argsTxt})` : ""}` + `` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 906 | `` ` { pesajesLoteV2` + `` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 907 | `` `${invoke ? `(${invoke})` : ""}` + `` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 908 | `` ` { ${cols.length ? cols.join(" ") : "__typename"} } }`; `` | Invoca ` cols.join ` con los argumentos indicados. |
| 910 | ` const d = await gql<{ ` | Declara ` d ` y le asigna ` await gql<{ `. |
| 911 | ` pesajesLoteV2: Record<string, unknown>[]; ` | Especifica el valor o tipo de ` pesajesLoteV2 ` mediante ` Record<string, unknown>[] `. |
| 912 | ` }>(query, v); ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 914 | ` setPesajes( ` | Invoca ` setPesajes ` con los argumentos indicados. |
| 915 | ` Array.isArray(d.pesajesLoteV2) ` | Invoca ` Array.isArray ` con los argumentos indicados. |
| 916 | ` ? d.pesajesLoteV2 ` | Continúa la expresión con ` ? d.pesajesLoteV2 `. |
| 917 | ` : [] ` | Continúa la expresión con ` : [] `. |
| 918 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 919 | ` } catch (e) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 920 | ` setError( ` | Invoca ` setError ` con los argumentos indicados. |
| 921 | ` e instanceof Error ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 922 | ` ? e.message ` | Continúa la expresión con ` ? e.message `. |
| 923 | ` : "No fue posible obtener los pesajes." ` | Continúa la expresión con ` : "No fue posible obtener los pesajes." `. |
| 924 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 925 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 926 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 927 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 928 | ` }, [loteId]); ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 930 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 931 | ` if (pestaña === "alimentacion") { ` | Decide si ejecuta la rama según ` (pestaña === "alimentacion") `. |
| 932 | ` void cargarAlimentos(); ` | Invoca ` cargarAlimentos ` con los argumentos indicados. |
| 933 | ` } else if (pestaña === "pesos") { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 934 | ` void cargarPesos(); ` | Invoca ` cargarPesos ` con los argumentos indicados. |
| 935 | ` } else { ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 936 | ` setCargando(false); ` | Invoca ` setCargando ` con los argumentos indicados. |
| 937 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 938 | ` }, [pestaña, cargarAlimentos, cargarPesos]); ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 940 | ` useEffect(() => { ` | Registra un efecto de React según sus dependencias. |
| 941 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 942 | ` setError(""); ` | Invoca ` setError ` con los argumentos indicados. |
| 943 | ` }, [pestaña]); ` | Completa la declaración o expresión en ` ControlLote ` con el fragmento indicado. |
| 945 | ` function abrir(a: Accion) { ` | Declara una función con el nombre ` abrir `. |
| 946 | ` setForm({ ` | Invoca ` setForm ` con los argumentos indicados. |
| 947 | ` ...nuevoForm(), ` | Invoca ` ...nuevoForm ` con los argumentos indicados. |
| 948 | ` alimentoId: alimentos[0]?.id \|\| "", ` | Especifica el valor o tipo de ` alimentoId ` mediante ` alimentos[0]?.id \|\| "" `. |
| 949 | ` }); ` | Abre o cierra los delimitadores de la estructura. |
| 951 | ` setAccion(a); ` | Invoca ` setAccion ` con los argumentos indicados. |
| 952 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 953 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 955 | ` async function guardar( ` | Declara una función con el nombre ` guardar `. |
| 956 | ` e: FormEvent<HTMLFormElement> ` | Especifica el valor o tipo de ` e ` mediante ` FormEvent<HTMLFormElement> `. |
| 957 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 958 | ` e.preventDefault(); ` | Cancela la acción predeterminada del evento. |
| 960 | ` if (!accion) return; ` | Decide si ejecuta la rama según ` (!accion) return; `. |
| 962 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 963 | ` accion === "alimento" && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 964 | ` !form.nombre.trim() ` | Quita los espacios al inicio y al final del texto. |
| 965 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 966 | ` setMensaje("Escribí el nombre del alimento."); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 967 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 968 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 970 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 971 | ` accion !== "alimento" && ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 972 | ` ( ` | Abre o cierra los delimitadores de la estructura. |
| 973 | ` !form.alimentoId \|\| ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 974 | ` Number(form.cantidadKg) <= 0 \|\| ` | Invoca ` Number ` con los argumentos indicados. |
| 975 | ` !Number.isFinite( ` | Invoca ` Number.isFinite ` con los argumentos indicados. |
| 976 | ` Number(form.cantidadKg) ` | Invoca ` Number ` con los argumentos indicados. |
| 977 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 978 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 979 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 980 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 981 | ` "Elegí un alimento y una cantidad positiva." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 982 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 983 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 984 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 986 | ` if (accion === "consumo") { ` | Decide si ejecuta la rama según ` (accion === "consumo") `. |
| 987 | ` const disponible = Number( ` | Invoca ` Number ` con los argumentos indicados y guarda el resultado en ` disponible `. |
| 988 | ` alimentos.find( ` | Invoca ` alimentos.find ` con los argumentos indicados. |
| 989 | ` (a) => a.id === form.alimentoId ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 990 | ` )?.stockKg \|\| 0 ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 991 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 993 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 994 | ` Number(form.cantidadKg) > disponible ` | Invoca ` Number ` con los argumentos indicados. |
| 995 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 996 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 997 | `` `Stock insuficiente: quedan ${fmt(disponible)} kg.` `` | Invoca ` fmt ` con los argumentos indicados. |
| 998 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 999 | ` return; ` | Termina la función o inicia la construcción del valor devuelto. |
| 1000 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1001 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1003 | ` setGuardando(true); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 1004 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1006 | ` try { ` | Inicia un bloque que maneja posibles errores. |
| 1007 | ` await mutarAlimentacion( ` | Invoca ` mutarAlimentacion ` con los argumentos indicados. |
| 1008 | ` accion, ` | Incluye ` accion ` en la lista de elementos, argumentos o campos actual. |
| 1009 | ` form, ` | Incluye ` form ` en la lista de elementos, argumentos o campos actual. |
| 1010 | ` loteId ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1011 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1013 | ` setAccion(null); ` | Invoca ` setAccion ` con los argumentos indicados. |
| 1014 | ` await cargarAlimentos(); ` | Invoca ` cargarAlimentos ` con los argumentos indicados. |
| 1016 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1017 | ` "Registro guardado correctamente." ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1018 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1019 | ` } catch (ex) { ` | Atiende la excepción que se produjo en el bloque anterior. |
| 1020 | ` setMensaje( ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1021 | ` ex instanceof Error ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1022 | ` ? ex.message ` | Continúa la expresión con ` ? ex.message `. |
| 1023 | ` : "Error al registrar." ` | Continúa la expresión con ` : "Error al registrar." `. |
| 1024 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1025 | ` } finally { ` | Ejecuta este bloque al terminar el intento, incluso si falla. |
| 1026 | ` setGuardando(false); ` | Invoca ` setGuardando ` con los argumentos indicados. |
| 1027 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1028 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1030 | ` const stat = ( ` | Declara ` stat ` y le asigna ` ( `. |
| 1031 | ` n: number \| null \| undefined ` | Especifica el valor o tipo de ` n ` mediante ` number \| null \| undefined `. |
| 1032 | ` ) => ` | Abre o cierra los delimitadores de la estructura. |
| 1033 | ` n == null ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1034 | ` ? "—" ` | Continúa la expresión con ` ? "—" `. |
| 1035 | ` : n.toLocaleString("es-BO"); ` | Invoca ` n.toLocaleString ` con los argumentos indicados. |
| 1037 | ` return ( ` | Termina la función o inicia la construcción del valor devuelto. |
| 1038 | ` <div className="bvm-screen"> ` | Agrupa elementos en un contenedor. |
| 1039 | ` <header className="bvm-header"> ` | Identifica el encabezado de la página o sección. |
| 1040 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1041 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1042 | ` className="bvm-back" ` | Aplica clases de estilo mediante ` "bvm-back" `. |
| 1043 | ` onClick={ ` | Define la acción al pulsar mediante ` { `. |
| 1044 | ` volver \|\| ` | Aporta texto o contenido al elemento abierto. |
| 1045 | ` (() => window.history.back()) ` | Invoca ` window.history.back ` con los argumentos indicados. |
| 1046 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1047 | ` aria-label="Volver" ` | Proporciona un nombre accesible mediante ` "Volver" `. |
| 1048 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1049 | ` <Icon nombre="back" tamaño={28} /> ` | Renderiza el componente ` Icon `. |
| 1050 | ` </button> ` | Cierra el elemento ` button `. |
| 1052 | ` <h1>{nombreLote}</h1> ` | Muestra el encabezado principal. |
| 1054 | ` <span className="bvm-header-badge"> ` | Agrupa contenido dentro de una línea. |
| 1055 | ` Control ` | Aporta texto o contenido al elemento abierto. |
| 1056 | ` </span> ` | Cierra el elemento ` span `. |
| 1057 | ` </header> ` | Cierra el elemento ` header `. |
| 1059 | ` <nav ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1060 | ` className="bvm-tabs" ` | Aplica clases de estilo mediante ` "bvm-tabs" `. |
| 1061 | ` aria-label="Controles del lote" ` | Proporciona un nombre accesible mediante ` "Controles del lote" `. |
| 1062 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1063 | ` {PESTANAS.map((t) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1064 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1065 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1066 | ` key={t.clave} ` | Identifica el elemento dentro de la lista de React mediante ` {t.clave} `. |
| 1067 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1068 | ` setPestaña(t.clave) ` | Invoca ` setPestaña ` con los argumentos indicados. |
| 1069 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1070 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 1071 | ` pestaña === t.clave ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1072 | ` ? "bvm-tab active" ` | Continúa la expresión con ` ? "bvm-tab active" `. |
| 1073 | ` : "bvm-tab" ` | Continúa la expresión con ` : "bvm-tab" `. |
| 1074 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1075 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1076 | ` <Icon ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1077 | ` nombre={t.icono} ` | Asigna o pasa ` {t.icono} ` al nombre ` nombre `. |
| 1078 | ` tamaño={20} ` | Asigna o pasa ` {20} ` al nombre ` tamaño `. |
| 1079 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1080 | ` {t.nombre} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1081 | ` </button> ` | Cierra el elemento ` button `. |
| 1082 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1083 | ` </nav> ` | Cierra el elemento ` nav `. |
| 1085 | ` <div className="bvm-stats"> ` | Agrupa elementos en un contenedor. |
| 1086 | ` <div className="green"> ` | Agrupa elementos en un contenedor. |
| 1087 | ` <Icon nombre="home" /> ` | Renderiza el componente ` Icon `. |
| 1088 | ` <strong> ` | Abre el elemento ` strong `. |
| 1089 | ` {stat(resumen?.enLote)} ` | Invoca ` stat ` con los argumentos indicados. |
| 1090 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1091 | ` <small>En lote</small> ` | Abre el elemento ` small `. |
| 1092 | ` </div> ` | Cierra el elemento ` div `. |
| 1094 | ` <div className="red"> ` | Agrupa elementos en un contenedor. |
| 1095 | ` <Icon nombre="down" /> ` | Renderiza el componente ` Icon `. |
| 1096 | ` <strong> ` | Abre el elemento ` strong `. |
| 1097 | ` {stat(resumen?.bajas)} ` | Invoca ` stat ` con los argumentos indicados. |
| 1098 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1099 | ` <small>Bajas</small> ` | Abre el elemento ` small `. |
| 1100 | ` </div> ` | Cierra el elemento ` div `. |
| 1102 | ` <div className="amber"> ` | Agrupa elementos en un contenedor. |
| 1103 | ` <Icon nombre="truck" /> ` | Renderiza el componente ` Icon `. |
| 1104 | ` <strong> ` | Abre el elemento ` strong `. |
| 1105 | ` {stat(resumen?.vendidos)} ` | Invoca ` stat ` con los argumentos indicados. |
| 1106 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1107 | ` <small>Vendidos</small> ` | Abre el elemento ` small `. |
| 1108 | ` </div> ` | Cierra el elemento ` div `. |
| 1110 | ` <div className="dark"> ` | Agrupa elementos en un contenedor. |
| 1111 | ` <Icon nombre="user" /> ` | Renderiza el componente ` Icon `. |
| 1112 | ` <strong> ` | Abre el elemento ` strong `. |
| 1113 | ` {stat(resumen?.registrados)} ` | Invoca ` stat ` con los argumentos indicados. |
| 1114 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1115 | ` <small>Registrados</small> ` | Abre el elemento ` small `. |
| 1116 | ` </div> ` | Cierra el elemento ` div `. |
| 1117 | ` </div> ` | Cierra el elemento ` div `. |
| 1119 | ` <main className="bvm-body"> ` | Identifica el contenido principal. |
| 1120 | ` {mensaje && !accion && ( ` | Aporta texto o contenido al elemento abierto. |
| 1121 | ` <p ` | Aporta texto o contenido al elemento abierto. |
| 1122 | ` className="bvm-notice" ` | Aplica clases de estilo mediante ` "bvm-notice" `. |
| 1123 | ` role="status" ` | Configura el atributo ` role ` mediante ` "status" `. |
| 1124 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1125 | ` {mensaje} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1126 | ` </p> ` | Cierra el elemento ` p `. |
| 1127 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1129 | ` {error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1130 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1131 | ` className="bvm-error" ` | Aplica clases de estilo mediante ` "bvm-error" `. |
| 1132 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1133 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1134 | ` {error} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1136 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1137 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1138 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1139 | ` void ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1140 | ` pestaña === "pesos" ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1141 | ` ? cargarPesos() ` | Invoca ` cargarPesos ` con los argumentos indicados. |
| 1142 | ` : cargarAlimentos() ` | Invoca ` cargarAlimentos ` con los argumentos indicados. |
| 1143 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1144 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1145 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1146 | ` Reintentar ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1147 | ` </button> ` | Cierra el elemento ` button `. |
| 1148 | ` </div> ` | Cierra el elemento ` div `. |
| 1149 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1151 | ` {pestaña === "alimentacion" && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1152 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 1153 | ` <section className="bvm-card bvm-stock-card"> ` | Abre el elemento ` section `. |
| 1154 | ` <div className="bvm-section-heading"> ` | Agrupa elementos en un contenedor. |
| 1155 | ` <Icon ` | Aporta texto o contenido al elemento abierto. |
| 1156 | ` nombre="food" ` | Configura el atributo ` nombre ` mediante ` "food" `. |
| 1157 | ` tamaño={25} ` | Configura el atributo ` tamaño ` mediante ` {25} `. |
| 1158 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1160 | ` <h2> ` | Muestra el encabezado de una sección. |
| 1161 | ` Inventario de alimentos ` | Aporta texto o contenido al elemento abierto. |
| 1162 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1164 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1165 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1166 | ` className="bvm-circle-button" ` | Aplica clases de estilo mediante ` "bvm-circle-button" `. |
| 1167 | ` title="Actualizar" ` | Asigna o pasa ` "Actualizar" ` al nombre ` title `. |
| 1168 | ` aria-label="Actualizar" ` | Proporciona un nombre accesible mediante ` "Actualizar" `. |
| 1169 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1170 | ` void cargarAlimentos() ` | Invoca ` cargarAlimentos ` con los argumentos indicados. |
| 1171 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1172 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1173 | ` <Icon nombre="refresh" /> ` | Renderiza el componente ` Icon `. |
| 1174 | ` </button> ` | Cierra el elemento ` button `. |
| 1175 | ` </div> ` | Cierra el elemento ` div `. |
| 1177 | ` <div className="bvm-summary-pills"> ` | Agrupa elementos en un contenedor. |
| 1178 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1179 | ` <span>Disponible</span> ` | Agrupa contenido dentro de una línea. |
| 1180 | ` <strong> ` | Abre el elemento ` strong `. |
| 1181 | ` {fmt(totalStock)} kg ` | Invoca ` fmt ` con los argumentos indicados. |
| 1182 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1183 | ` </div> ` | Cierra el elemento ` div `. |
| 1185 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1186 | ` <span> ` | Agrupa contenido dentro de una línea. |
| 1187 | ` Consumido en este lote ` | Aporta texto o contenido al elemento abierto. |
| 1188 | ` </span> ` | Cierra el elemento ` span `. |
| 1189 | ` <strong> ` | Abre el elemento ` strong `. |
| 1190 | ` {fmt(totalConsumido)} kg ` | Invoca ` fmt ` con los argumentos indicados. |
| 1191 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1192 | ` </div> ` | Cierra el elemento ` div `. |
| 1193 | ` </div> ` | Cierra el elemento ` div `. |
| 1195 | ` {cargando ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1196 | ` <p className="bvm-loading"> ` | Añade un párrafo. |
| 1197 | ` Cargando información… ` | Aporta texto o contenido al elemento abierto. |
| 1198 | ` </p> ` | Cierra el elemento ` p `. |
| 1199 | ` ) : alimentos.length ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1200 | ` <div className="bvm-table-wrap"> ` | Agrupa elementos en un contenedor. |
| 1201 | ` <table className="bvm-table"> ` | Organiza datos en una tabla. |
| 1202 | ` <thead> ` | Agrupa las filas de encabezado. |
| 1203 | ` <tr> ` | Define una fila de la tabla. |
| 1204 | ` <th>Alimento</th> ` | Define una celda de encabezado. |
| 1205 | ` <th>Stock (kg)</th> ` | Define una celda de encabezado. |
| 1206 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1207 | ` </thead> ` | Cierra el elemento ` thead `. |
| 1209 | ` <tbody> ` | Agrupa las filas de datos. |
| 1210 | ` {alimentos.map((a) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1211 | ` <tr key={a.id}> ` | Define una fila de la tabla. |
| 1212 | ` <td>{a.nombre}</td> ` | Define una celda de datos. |
| 1213 | ` <td> ` | Define una celda de datos. |
| 1214 | ` {fmt(a.stockKg)} ` | Invoca ` fmt ` con los argumentos indicados. |
| 1215 | ` </td> ` | Cierra el elemento ` td `. |
| 1216 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1217 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1218 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 1219 | ` </table> ` | Cierra el elemento ` table `. |
| 1220 | ` </div> ` | Cierra el elemento ` div `. |
| 1221 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1222 | ` !error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1223 | ` <Vacio ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1224 | ` titulo="No hay alimentos registrados" ` | Asigna o pasa ` "No hay alimentos registrados" ` al nombre ` titulo `. |
| 1225 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1226 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1227 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1229 | ` <div className="bvm-inline-actions"> ` | Agrupa elementos en un contenedor. |
| 1230 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1231 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1232 | ` className="bvm-secondary" ` | Aplica clases de estilo mediante ` "bvm-secondary" `. |
| 1233 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1234 | ` abrir("alimento") ` | Invoca ` abrir ` con los argumentos indicados. |
| 1235 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1236 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1237 | ` <Icon ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1238 | ` nombre="add" ` | Asigna o pasa ` "add" ` al nombre ` nombre `. |
| 1239 | ` tamaño={17} ` | Asigna o pasa ` {17} ` al nombre ` tamaño `. |
| 1240 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1241 | ` Nuevo alimento ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1242 | ` </button> ` | Cierra el elemento ` button `. |
| 1244 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1245 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1246 | ` className="bvm-yellow" ` | Aplica clases de estilo mediante ` "bvm-yellow" `. |
| 1247 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1248 | ` abrir("entrada") ` | Invoca ` abrir ` con los argumentos indicados. |
| 1249 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1250 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1251 | ` <Icon nombre="add" /> ` | Renderiza el componente ` Icon `. |
| 1252 | ` Registrar entrada ` | Aporta texto o contenido al elemento abierto. |
| 1253 | ` </button> ` | Cierra el elemento ` button `. |
| 1254 | ` </div> ` | Cierra el elemento ` div `. |
| 1255 | ` </section> ` | Cierra el elemento ` section `. |
| 1257 | ` <section className="bvm-history"> ` | Abre el elemento ` section `. |
| 1258 | ` <div className="bvm-history-title"> ` | Agrupa elementos en un contenedor. |
| 1259 | ` <h2> ` | Muestra el encabezado de una sección. |
| 1260 | ` Consumos del lote ` | Aporta texto o contenido al elemento abierto. |
| 1261 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1263 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1264 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1265 | ` className="bvm-yellow" ` | Aplica clases de estilo mediante ` "bvm-yellow" `. |
| 1266 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1267 | ` abrir("consumo") ` | Invoca ` abrir ` con los argumentos indicados. |
| 1268 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1269 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1270 | ` <Icon nombre="add" /> ` | Renderiza el componente ` Icon `. |
| 1271 | ` Registrar ` | Aporta texto o contenido al elemento abierto. |
| 1272 | ` </button> ` | Cierra el elemento ` button `. |
| 1273 | ` </div> ` | Cierra el elemento ` div `. |
| 1275 | ` {cargando ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1276 | ` <p className="bvm-loading"> ` | Añade un párrafo. |
| 1277 | ` Cargando consumos… ` | Aporta texto o contenido al elemento abierto. |
| 1278 | ` </p> ` | Cierra el elemento ` p `. |
| 1279 | ` ) : consumos.length ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1280 | ` <div className="bvm-card bvm-record-list"> ` | Agrupa elementos en un contenedor. |
| 1281 | ` {consumos.map((c) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1282 | ` <article ` | Aporta texto o contenido al elemento abierto. |
| 1283 | ` className="bvm-record" ` | Aplica clases de estilo mediante ` "bvm-record" `. |
| 1284 | ` key={c.id} ` | Identifica el elemento dentro de la lista de React mediante ` {c.id} `. |
| 1285 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1286 | ` <div className="bvm-record-icon"> ` | Agrupa elementos en un contenedor. |
| 1287 | ` <Icon nombre="food" /> ` | Renderiza el componente ` Icon `. |
| 1288 | ` </div> ` | Cierra el elemento ` div `. |
| 1290 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1291 | ` <strong> ` | Abre el elemento ` strong `. |
| 1292 | ` {c.alimentoNombre} ` | Aporta texto o contenido al elemento abierto. |
| 1293 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1295 | ` <small> ` | Abre el elemento ` small `. |
| 1296 | ` {c.fecha} ` | Aporta texto o contenido al elemento abierto. |
| 1297 | ` {c.observacion ` | Aporta texto o contenido al elemento abierto. |
| 1298 | `` ? ` · ${c.observacion}` `` | Continúa la expresión con `` ? ` · ${c.observacion}` ``. |
| 1299 | ` : ""} ` | Continúa la expresión con ` : ""} `. |
| 1300 | ` </small> ` | Cierra el elemento ` small `. |
| 1301 | ` </div> ` | Cierra el elemento ` div `. |
| 1303 | ` <b> ` | Abre el elemento ` b `. |
| 1304 | ` {fmt(c.cantidadKg)} kg ` | Invoca ` fmt ` con los argumentos indicados. |
| 1305 | ` </b> ` | Cierra el elemento ` b `. |
| 1306 | ` </article> ` | Cierra el elemento ` article `. |
| 1307 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1308 | ` </div> ` | Cierra el elemento ` div `. |
| 1309 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1310 | ` !error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1311 | ` <Vacio ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1312 | ` titulo="Sin registros de consumo" ` | Asigna o pasa ` "Sin registros de consumo" ` al nombre ` titulo `. |
| 1313 | ` detalle="Los consumos de este lote aparecerán aquí." ` | Asigna o pasa ` "Los consumos de este lote aparecerán aquí." ` al nombre ` detalle `. |
| 1314 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1315 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1316 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1317 | ` </section> ` | Cierra el elemento ` section `. |
| 1319 | ` <section className="bvm-history bvm-entry-section"> ` | Abre el elemento ` section `. |
| 1320 | ` <div className="bvm-history-title"> ` | Agrupa elementos en un contenedor. |
| 1321 | ` <h2> ` | Muestra el encabezado de una sección. |
| 1322 | ` Historial de entradas ` | Aporta texto o contenido al elemento abierto. |
| 1323 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1324 | ` </div> ` | Cierra el elemento ` div `. |
| 1326 | ` {cargando ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1327 | ` <p className="bvm-loading"> ` | Añade un párrafo. |
| 1328 | ` Cargando entradas… ` | Aporta texto o contenido al elemento abierto. |
| 1329 | ` </p> ` | Cierra el elemento ` p `. |
| 1330 | ` ) : entradas.length ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1331 | ` <div className="bvm-card bvm-record-list"> ` | Agrupa elementos en un contenedor. |
| 1332 | ` {entradas.map((a) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1333 | ` <article ` | Aporta texto o contenido al elemento abierto. |
| 1334 | ` className="bvm-record" ` | Aplica clases de estilo mediante ` "bvm-record" `. |
| 1335 | ` key={a.id} ` | Identifica el elemento dentro de la lista de React mediante ` {a.id} `. |
| 1336 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1337 | ` <div className="bvm-record-icon"> ` | Agrupa elementos en un contenedor. |
| 1338 | ` <Icon nombre="box" /> ` | Renderiza el componente ` Icon `. |
| 1339 | ` </div> ` | Cierra el elemento ` div `. |
| 1341 | ` <div> ` | Agrupa elementos en un contenedor. |
| 1342 | ` <strong> ` | Abre el elemento ` strong `. |
| 1343 | ` {a.alimentoNombre} ` | Aporta texto o contenido al elemento abierto. |
| 1344 | ` </strong> ` | Cierra el elemento ` strong `. |
| 1346 | ` <small> ` | Abre el elemento ` small `. |
| 1347 | ` {a.fecha} ` | Aporta texto o contenido al elemento abierto. |
| 1348 | ` {a.observacion ` | Aporta texto o contenido al elemento abierto. |
| 1349 | `` ? ` · ${a.observacion}` `` | Continúa la expresión con `` ? ` · ${a.observacion}` ``. |
| 1350 | ` : ""} ` | Continúa la expresión con ` : ""} `. |
| 1351 | ` </small> ` | Cierra el elemento ` small `. |
| 1352 | ` </div> ` | Cierra el elemento ` div `. |
| 1354 | ` <b> ` | Abre el elemento ` b `. |
| 1355 | ` +{fmt(a.cantidadKg)} kg ` | Invoca ` fmt ` con los argumentos indicados. |
| 1356 | ` </b> ` | Cierra el elemento ` b `. |
| 1357 | ` </article> ` | Cierra el elemento ` article `. |
| 1358 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1359 | ` </div> ` | Cierra el elemento ` div `. |
| 1360 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1361 | ` !error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1362 | ` <Vacio ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1363 | ` titulo="Sin entradas registradas" ` | Asigna o pasa ` "Sin entradas registradas" ` al nombre ` titulo `. |
| 1364 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1365 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1366 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1367 | ` </section> ` | Cierra el elemento ` section `. |
| 1368 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 1369 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1371 | ` {pestaña === "pesos" && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1372 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 1373 | ` <section className="bvm-card bvm-ideal-card"> ` | Abre el elemento ` section `. |
| 1374 | ` <div className="bvm-section-heading"> ` | Agrupa elementos en un contenedor. |
| 1375 | ` <Icon ` | Aporta texto o contenido al elemento abierto. |
| 1376 | ` nombre="scale" ` | Configura el atributo ` nombre ` mediante ` "scale" `. |
| 1377 | ` tamaño={25} ` | Configura el atributo ` tamaño ` mediante ` {25} `. |
| 1378 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1380 | ` <h2> ` | Muestra el encabezado de una sección. |
| 1381 | ` Tabla de Peso Ideal ` | Aporta texto o contenido al elemento abierto. |
| 1382 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1384 | ` <Icon nombre="down" /> ` | Renderiza el componente ` Icon `. |
| 1385 | ` </div> ` | Cierra el elemento ` div `. |
| 1387 | ` <div className="bvm-table-wrap"> ` | Agrupa elementos en un contenedor. |
| 1388 | ` <table className="bvm-table"> ` | Organiza datos en una tabla. |
| 1389 | ` <thead> ` | Agrupa las filas de encabezado. |
| 1390 | ` <tr> ` | Define una fila de la tabla. |
| 1391 | ` <th> ` | Define una celda de encabezado. |
| 1392 | ` Edad (meses) ` | Aporta texto o contenido al elemento abierto. |
| 1393 | ` </th> ` | Cierra el elemento ` th `. |
| 1394 | ` <th> ` | Define una celda de encabezado. |
| 1395 | ` Machos (kg) ` | Aporta texto o contenido al elemento abierto. |
| 1396 | ` </th> ` | Cierra el elemento ` th `. |
| 1397 | ` <th> ` | Define una celda de encabezado. |
| 1398 | ` Hembras (kg) ` | Aporta texto o contenido al elemento abierto. |
| 1399 | ` </th> ` | Cierra el elemento ` th `. |
| 1400 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1401 | ` </thead> ` | Cierra el elemento ` thead `. |
| 1403 | ` <tbody> ` | Agrupa las filas de datos. |
| 1404 | ` <tr> ` | Define una fila de la tabla. |
| 1405 | ` <td ` | Aporta texto o contenido al elemento abierto. |
| 1406 | ` colSpan={3} ` | Configura el atributo ` colSpan ` mediante ` {3} `. |
| 1407 | ` className="bvm-table-muted" ` | Aplica clases de estilo mediante ` "bvm-table-muted" `. |
| 1408 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1409 | ` Pendiente definir ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1410 | ` referencias por raza ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1411 | ` y edad. No se utilizan ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1412 | ` pesos de pollos. ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1413 | ` </td> ` | Cierra el elemento ` td `. |
| 1414 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1415 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 1416 | ` </table> ` | Cierra el elemento ` table `. |
| 1417 | ` </div> ` | Cierra el elemento ` div `. |
| 1418 | ` </section> ` | Cierra el elemento ` section `. |
| 1420 | ` <section className="bvm-history"> ` | Abre el elemento ` section `. |
| 1421 | ` <div className="bvm-history-title"> ` | Agrupa elementos en un contenedor. |
| 1422 | ` <h2> ` | Muestra el encabezado de una sección. |
| 1423 | ` Historial de pesos ` | Aporta texto o contenido al elemento abierto. |
| 1424 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1426 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1427 | ` type="button" ` | Asigna o pasa ` "button" ` al nombre ` type `. |
| 1428 | ` className="bvm-text-action" ` | Aplica clases de estilo mediante ` "bvm-text-action" `. |
| 1429 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1430 | ` void cargarPesos() ` | Invoca ` cargarPesos ` con los argumentos indicados. |
| 1431 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1432 | ` title="Actualizar pesajes" ` | Asigna o pasa ` "Actualizar pesajes" ` al nombre ` title `. |
| 1433 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1434 | ` <Icon nombre="refresh" /> ` | Renderiza el componente ` Icon `. |
| 1435 | ` </button> ` | Cierra el elemento ` button `. |
| 1436 | ` </div> ` | Cierra el elemento ` div `. |
| 1438 | ` {cargando ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1439 | ` <p className="bvm-loading"> ` | Añade un párrafo. |
| 1440 | ` Cargando pesajes… ` | Aporta texto o contenido al elemento abierto. |
| 1441 | ` </p> ` | Cierra el elemento ` p `. |
| 1442 | ` ) : pesajes.length ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1443 | ` <div className="bvm-card bvm-table-wrap"> ` | Agrupa elementos en un contenedor. |
| 1444 | ` <table className="bvm-table"> ` | Organiza datos en una tabla. |
| 1445 | ` <thead> ` | Agrupa las filas de encabezado. |
| 1446 | ` <tr> ` | Define una fila de la tabla. |
| 1447 | ` {columnasPesos.map( ` | Transforma cada elemento mediante la función indicada. |
| 1448 | ` (col) => ( ` | Aporta texto o contenido al elemento abierto. |
| 1449 | ` <th key={col}> ` | Define una celda de encabezado. |
| 1450 | ` {col.replace( ` | Invoca ` col.replace ` con los argumentos indicados. |
| 1451 | ` /([A-Z])/g, ` | Aporta texto o contenido al elemento abierto. |
| 1452 | ` " $1" ` | Aporta texto o contenido al elemento abierto. |
| 1453 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1454 | ` </th> ` | Cierra el elemento ` th `. |
| 1455 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1456 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1457 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1458 | ` </thead> ` | Cierra el elemento ` thead `. |
| 1460 | ` <tbody> ` | Agrupa las filas de datos. |
| 1461 | ` {pesajes.map((p, i) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1462 | ` <tr key={i}> ` | Define una fila de la tabla. |
| 1463 | ` {columnasPesos.map( ` | Transforma cada elemento mediante la función indicada. |
| 1464 | ` (c) => ( ` | Aporta texto o contenido al elemento abierto. |
| 1465 | ` <td key={c}> ` | Define una celda de datos. |
| 1466 | ` {String( ` | Invoca ` String ` con los argumentos indicados. |
| 1467 | ` p[c] ?? "—" ` | Aporta texto o contenido al elemento abierto. |
| 1468 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1469 | ` </td> ` | Cierra el elemento ` td `. |
| 1470 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1471 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1472 | ` </tr> ` | Cierra el elemento ` tr `. |
| 1473 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1474 | ` </tbody> ` | Cierra el elemento ` tbody `. |
| 1475 | ` </table> ` | Cierra el elemento ` table `. |
| 1476 | ` </div> ` | Cierra el elemento ` div `. |
| 1477 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1478 | ` !error && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1479 | ` <Vacio ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1480 | ` titulo="Sin registros de peso" ` | Asigna o pasa ` "Sin registros de peso" ` al nombre ` titulo `. |
| 1481 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1482 | ` ) ` | Abre o cierra los delimitadores de la estructura. |
| 1483 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1484 | ` </section> ` | Cierra el elemento ` section `. |
| 1485 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 1486 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1488 | ` {( ` | Abre o cierra los delimitadores de la estructura. |
| 1489 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1490 | ` "mortalidad", ` | Incluye ` "mortalidad" ` en la lista de elementos, argumentos o campos actual. |
| 1491 | ` "tratamientos", ` | Incluye ` "tratamientos" ` en la lista de elementos, argumentos o campos actual. |
| 1492 | ` "conversion", ` | Incluye ` "conversion" ` en la lista de elementos, argumentos o campos actual. |
| 1493 | ` ] as Pestana[] ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1494 | ` ).includes(pestaña) && ( ` | Invoca ` .includes ` con los argumentos indicados. |
| 1495 | ` <section className="bvm-history"> ` | Abre el elemento ` section `. |
| 1496 | ` <Vacio ` | Aporta texto o contenido al elemento abierto. |
| 1497 | ` titulo={ ` | Configura el atributo ` titulo ` mediante ` { `. |
| 1498 | `` `${ `` | Aporta texto o contenido al elemento abierto. |
| 1499 | ` PESTANAS.find( ` | Invoca ` PESTANAS.find ` con los argumentos indicados. |
| 1500 | ` (x) => ` | Aporta texto o contenido al elemento abierto. |
| 1501 | ` x.clave === pestaña ` | Aporta texto o contenido al elemento abierto. |
| 1502 | ` )?.nombre ` | Aporta texto o contenido al elemento abierto. |
| 1503 | `` }: sin registros disponibles` `` | Aporta texto o contenido al elemento abierto. |
| 1504 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1505 | ` detalle="La pantalla respeta el diseño de Control. Esta función requiere conectar sus modelos y operaciones GraphQL." ` | Configura el atributo ` detalle ` mediante ` "La pantalla respeta el diseño de Control. Esta función requiere conectar sus modelos y operaciones GraphQL." `. |
| 1506 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1507 | ` </section> ` | Cierra el elemento ` section `. |
| 1508 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1509 | ` </main> ` | Cierra el elemento ` main `. |
| 1511 | ` <footer className="bvm-nav"> ` | Abre el elemento ` footer `. |
| 1512 | ` {( ` | Abre o cierra los delimitadores de la estructura. |
| 1513 | ` [ ` | Abre o cierra los delimitadores de la estructura. |
| 1514 | ` ["wallet", "Ventas"], ` | Aporta texto o contenido al elemento abierto. |
| 1515 | ` ["document", "Gastos"], ` | Aporta texto o contenido al elemento abierto. |
| 1516 | ` ["box", "Ingresos"], ` | Aporta texto o contenido al elemento abierto. |
| 1517 | ` ["scale", "Control"], ` | Aporta texto o contenido al elemento abierto. |
| 1518 | ` ["calc", "Gestión"], ` | Aporta texto o contenido al elemento abierto. |
| 1519 | ` ] as const ` | Aporta texto o contenido al elemento abierto. |
| 1520 | ` ).map(([i, texto]) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1521 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1522 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1523 | ` key={texto} ` | Identifica el elemento dentro de la lista de React mediante ` {texto} `. |
| 1524 | ` className={ ` | Aplica clases de estilo mediante ` { `. |
| 1525 | ` texto === "Control" ` | Aporta texto o contenido al elemento abierto. |
| 1526 | ` ? "bvm-nav-item selected" ` | Continúa la expresión con ` ? "bvm-nav-item selected" `. |
| 1527 | ` : "bvm-nav-item" ` | Continúa la expresión con ` : "bvm-nav-item" `. |
| 1528 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1529 | ` aria-current={ ` | Configura el atributo ` aria-current ` mediante ` { `. |
| 1530 | ` texto === "Control" ` | Aporta texto o contenido al elemento abierto. |
| 1531 | ` ? "page" ` | Continúa la expresión con ` ? "page" `. |
| 1532 | ` : undefined ` | Continúa la expresión con ` : undefined `. |
| 1533 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1534 | ` disabled={ ` | Determina si el control está deshabilitado mediante ` { `. |
| 1535 | ` !alNavegar && ` | Aporta texto o contenido al elemento abierto. |
| 1536 | ` texto !== "Control" ` | Aporta texto o contenido al elemento abierto. |
| 1537 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1538 | ` onClick={() => ` | Define la acción al pulsar mediante ` {() => `. |
| 1539 | ` alNavegar?.(texto) ` | Invoca ` . ` con los argumentos indicados. |
| 1540 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1541 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1542 | ` <Icon ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1543 | ` nombre={i} ` | Asigna o pasa ` {i} ` al nombre ` nombre `. |
| 1544 | ` tamaño={27} ` | Asigna o pasa ` {27} ` al nombre ` tamaño `. |
| 1545 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1547 | ` <span>{texto}</span> ` | Agrupa contenido dentro de una línea. |
| 1548 | ` </button> ` | Cierra el elemento ` button `. |
| 1549 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1550 | ` </footer> ` | Cierra el elemento ` footer `. |
| 1552 | ` {accion && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1553 | ` <div ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1554 | ` className="bvm-modal-overlay" ` | Aplica clases de estilo mediante ` "bvm-modal-overlay" `. |
| 1555 | ` role="presentation" ` | Asigna o pasa ` "presentation" ` al nombre ` role `. |
| 1556 | ` onMouseDown={(e) => { ` | Asigna o pasa ` {(e) => { ` al nombre ` onMouseDown `. |
| 1557 | ` if ( ` | Decide si ejecuta la rama según ` ( `. |
| 1558 | ` e.target === ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1559 | ` e.currentTarget ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1560 | ` ) { ` | Abre o cierra los delimitadores de la estructura. |
| 1561 | ` setAccion(null); ` | Invoca ` setAccion ` con los argumentos indicados. |
| 1562 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1563 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1564 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1565 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1566 | ` <section ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1567 | ` className="bvm-modal" ` | Aplica clases de estilo mediante ` "bvm-modal" `. |
| 1568 | ` role="dialog" ` | Asigna o pasa ` "dialog" ` al nombre ` role `. |
| 1569 | ` aria-modal="true" ` | Configura el atributo ` aria-modal ` mediante ` "true" `. |
| 1570 | ` aria-labelledby="bvm-dialog-title" ` | Configura el atributo ` aria-labelledby ` mediante ` "bvm-dialog-title" `. |
| 1571 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1572 | ` <div className="bvm-modal-handle" /> ` | Agrupa elementos en un contenedor. |
| 1574 | ` <h2 id="bvm-dialog-title"> ` | Muestra el encabezado de una sección. |
| 1575 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1576 | ` { ` | Abre o cierra los delimitadores de la estructura. |
| 1577 | ` alimento: "Nuevo alimento", ` | Especifica el valor o tipo de ` alimento ` mediante ` "Nuevo alimento" `. |
| 1578 | ` entrada: ` | Especifica el valor o tipo de ` entrada ` con el contenido que sigue. |
| 1579 | ` "Registrar entrada de alimento", ` | Aporta texto o contenido al elemento abierto. |
| 1580 | ` consumo: ` | Especifica el valor o tipo de ` consumo ` con el contenido que sigue. |
| 1581 | ` "Registrar consumo del lote", ` | Aporta texto o contenido al elemento abierto. |
| 1582 | ` }[accion] ` | Aporta texto o contenido al elemento abierto. |
| 1583 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1584 | ` </h2> ` | Cierra el elemento ` h2 `. |
| 1586 | ` <form ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1587 | ` onSubmit={(e) => ` | Define la acción al enviar el formulario mediante ` {(e) => `. |
| 1588 | ` void guardar(e) ` | Invoca ` guardar ` con los argumentos indicados. |
| 1589 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1590 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1591 | ` {accion === "alimento" ? ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1592 | ` <label> ` | Etiqueta un campo. |
| 1593 | ` Nombre del alimento ` | Aporta texto o contenido al elemento abierto. |
| 1595 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1596 | ` autoFocus ` | Aporta texto o contenido al elemento abierto. |
| 1597 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1598 | ` maxLength={120} ` | Configura el atributo ` maxLength ` mediante ` {120} `. |
| 1599 | ` value={form.nombre} ` | Establece el valor mostrado o seleccionado mediante ` {form.nombre} `. |
| 1600 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1601 | ` setForm((f) => ({ ` | Invoca ` setForm ` con los argumentos indicados. |
| 1602 | ` ...f, ` | Continúa la expresión con ` ...f, `. |
| 1603 | ` nombre: e.target.value, ` | Especifica el valor o tipo de ` nombre ` mediante ` e.target.value `. |
| 1604 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 1605 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1606 | ` placeholder="Ej. Pasto, sal mineral" ` | Configura el atributo ` placeholder ` mediante ` "Ej. Pasto, sal mineral" `. |
| 1607 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1608 | ` </label> ` | Cierra el elemento ` label `. |
| 1609 | ` ) : ( ` | Abre o cierra los delimitadores de la estructura. |
| 1610 | ` <> ` | Abre o cierra los delimitadores de la estructura. |
| 1611 | ` <label> ` | Etiqueta un campo. |
| 1612 | ` Alimento ` | Aporta texto o contenido al elemento abierto. |
| 1614 | ` <select ` | Aporta texto o contenido al elemento abierto. |
| 1615 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1616 | ` value={form.alimentoId} ` | Establece el valor mostrado o seleccionado mediante ` {form.alimentoId} `. |
| 1617 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1618 | ` setForm((f) => ({ ` | Invoca ` setForm ` con los argumentos indicados. |
| 1619 | ` ...f, ` | Continúa la expresión con ` ...f, `. |
| 1620 | ` alimentoId: ` | Especifica el valor o tipo de ` alimentoId ` con el contenido que sigue. |
| 1621 | ` e.target.value, ` | Aporta texto o contenido al elemento abierto. |
| 1622 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 1623 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1624 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1625 | ` <option value=""> ` | Define una opción seleccionable. |
| 1626 | ` Seleccionar alimento ` | Aporta texto o contenido al elemento abierto. |
| 1627 | ` </option> ` | Cierra el elemento ` option `. |
| 1629 | ` {alimentos.map((a) => ( ` | Transforma cada elemento mediante la función indicada. |
| 1630 | ` <option ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1631 | ` value={a.id} ` | Establece el valor mostrado o seleccionado mediante ` {a.id} `. |
| 1632 | ` key={a.id} ` | Identifica el elemento dentro de la lista de React mediante ` {a.id} `. |
| 1633 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1634 | ` {a.nombre} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1635 | ` {" "} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1636 | ` (stock: ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1637 | ` {" "} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1638 | ` {fmt(a.stockKg)} ` | Invoca ` fmt ` con los argumentos indicados. |
| 1639 | ` {" "}kg) ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1640 | ` </option> ` | Cierra el elemento ` option `. |
| 1641 | ` ))} ` | Abre o cierra los delimitadores de la estructura. |
| 1642 | ` </select> ` | Cierra el elemento ` select `. |
| 1643 | ` </label> ` | Cierra el elemento ` label `. |
| 1645 | ` {accion === "consumo" && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1646 | ` <label> ` | Etiqueta un campo. |
| 1647 | ` Lote ` | Aporta texto o contenido al elemento abierto. |
| 1649 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1650 | ` readOnly ` | Aporta texto o contenido al elemento abierto. |
| 1651 | ` value={ ` | Establece el valor mostrado o seleccionado mediante ` { `. |
| 1652 | `` `${nombreLote} ` + `` | Aporta texto o contenido al elemento abierto. |
| 1653 | `` `(ID ${loteId})` `` | Aporta texto o contenido al elemento abierto. |
| 1654 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1655 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1656 | ` </label> ` | Cierra el elemento ` label `. |
| 1657 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1659 | ` <label> ` | Etiqueta un campo. |
| 1660 | ` Cantidad en kg ` | Aporta texto o contenido al elemento abierto. |
| 1662 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1663 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1664 | ` type="number" ` | Configura el atributo ` type ` mediante ` "number" `. |
| 1665 | ` min="0.01" ` | Configura el atributo ` min ` mediante ` "0.01" `. |
| 1666 | ` step="0.01" ` | Configura el atributo ` step ` mediante ` "0.01" `. |
| 1667 | ` value={form.cantidadKg} ` | Establece el valor mostrado o seleccionado mediante ` {form.cantidadKg} `. |
| 1668 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1669 | ` setForm((f) => ({ ` | Invoca ` setForm ` con los argumentos indicados. |
| 1670 | ` ...f, ` | Continúa la expresión con ` ...f, `. |
| 1671 | ` cantidadKg: ` | Especifica el valor o tipo de ` cantidadKg ` con el contenido que sigue. |
| 1672 | ` e.target.value, ` | Aporta texto o contenido al elemento abierto. |
| 1673 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 1674 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1675 | ` placeholder="0.00" ` | Configura el atributo ` placeholder ` mediante ` "0.00" `. |
| 1676 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1677 | ` </label> ` | Cierra el elemento ` label `. |
| 1679 | ` <label> ` | Etiqueta un campo. |
| 1680 | ` Fecha ` | Aporta texto o contenido al elemento abierto. |
| 1682 | ` <input ` | Aporta texto o contenido al elemento abierto. |
| 1683 | ` type="date" ` | Configura el atributo ` type ` mediante ` "date" `. |
| 1684 | ` required ` | Aporta texto o contenido al elemento abierto. |
| 1685 | ` value={form.fecha} ` | Establece el valor mostrado o seleccionado mediante ` {form.fecha} `. |
| 1686 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1687 | ` setForm((f) => ({ ` | Invoca ` setForm ` con los argumentos indicados. |
| 1688 | ` ...f, ` | Continúa la expresión con ` ...f, `. |
| 1689 | ` fecha: ` | Especifica el valor o tipo de ` fecha ` con el contenido que sigue. |
| 1690 | ` e.target.value, ` | Aporta texto o contenido al elemento abierto. |
| 1691 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 1692 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1693 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1694 | ` </label> ` | Cierra el elemento ` label `. |
| 1696 | ` <label> ` | Etiqueta un campo. |
| 1697 | ` Observación ` | Aporta texto o contenido al elemento abierto. |
| 1699 | ` <textarea ` | Aporta texto o contenido al elemento abierto. |
| 1700 | ` rows={2} ` | Configura el atributo ` rows ` mediante ` {2} `. |
| 1701 | ` value={form.observacion} ` | Establece el valor mostrado o seleccionado mediante ` {form.observacion} `. |
| 1702 | ` onChange={(e) => ` | Define la acción al cambiar el valor mediante ` {(e) => `. |
| 1703 | ` setForm((f) => ({ ` | Invoca ` setForm ` con los argumentos indicados. |
| 1704 | ` ...f, ` | Continúa la expresión con ` ...f, `. |
| 1705 | ` observacion: ` | Especifica el valor o tipo de ` observacion ` con el contenido que sigue. |
| 1706 | ` e.target.value, ` | Aporta texto o contenido al elemento abierto. |
| 1707 | ` })) ` | Abre o cierra los delimitadores de la estructura. |
| 1708 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 1709 | ` placeholder="Opcional" ` | Configura el atributo ` placeholder ` mediante ` "Opcional" `. |
| 1710 | ` /> ` | Abre o cierra los delimitadores de la estructura. |
| 1711 | ` </label> ` | Cierra el elemento ` label `. |
| 1712 | ` </> ` | Abre o cierra los delimitadores de la estructura. |
| 1713 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1715 | ` {mensaje && ( ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1716 | ` <p ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1717 | ` className="bvm-form-error" ` | Aplica clases de estilo mediante ` "bvm-form-error" `. |
| 1718 | ` role="alert" ` | Asigna o pasa ` "alert" ` al nombre ` role `. |
| 1719 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1720 | ` {mensaje} ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1721 | ` </p> ` | Cierra el elemento ` p `. |
| 1722 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1724 | ` <div className="bvm-form-actions"> ` | Agrupa elementos en un contenedor. |
| 1725 | ` <button ` | Aporta texto o contenido al elemento abierto. |
| 1726 | ` type="button" ` | Configura el atributo ` type ` mediante ` "button" `. |
| 1727 | ` onClick={() => { ` | Define la acción al pulsar mediante ` {() => { `. |
| 1728 | ` setAccion(null); ` | Invoca ` setAccion ` con los argumentos indicados. |
| 1729 | ` setMensaje(""); ` | Invoca ` setMensaje ` con los argumentos indicados. |
| 1730 | ` }} ` | Abre o cierra los delimitadores de la estructura. |
| 1731 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1732 | ` className="bvm-secondary" ` | Aplica clases de estilo mediante ` "bvm-secondary" `. |
| 1733 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1734 | ` Cancelar ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1735 | ` </button> ` | Cierra el elemento ` button `. |
| 1737 | ` <button ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1738 | ` type="submit" ` | Asigna o pasa ` "submit" ` al nombre ` type `. |
| 1739 | ` disabled={guardando} ` | Determina si el control está deshabilitado mediante ` {guardando} `. |
| 1740 | ` className="bvm-yellow" ` | Aplica clases de estilo mediante ` "bvm-yellow" `. |
| 1741 | ` > ` | Abre o cierra los delimitadores de la estructura. |
| 1742 | ` {guardando ` | Completa la declaración o expresión en ` guardar ` con el fragmento indicado. |
| 1743 | ` ? "Guardando…" ` | Continúa la expresión con ` ? "Guardando…" `. |
| 1744 | ` : "Guardar"} ` | Continúa la expresión con ` : "Guardar"} `. |
| 1745 | ` </button> ` | Cierra el elemento ` button `. |
| 1746 | ` </div> ` | Cierra el elemento ` div `. |
| 1747 | ` </form> ` | Cierra el elemento ` form `. |
| 1748 | ` </section> ` | Cierra el elemento ` section `. |
| 1749 | ` </div> ` | Cierra el elemento ` div `. |
| 1750 | ` )} ` | Abre o cierra los delimitadores de la estructura. |
| 1751 | ` </div> ` | Cierra el elemento ` div `. |
| 1752 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 1753 | ` } ` | Abre o cierra los delimitadores de la estructura. |
