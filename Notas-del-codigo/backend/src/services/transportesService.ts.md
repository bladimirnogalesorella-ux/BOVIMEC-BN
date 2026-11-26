# backend/src/services/transportesService.ts

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../../backend/src/services/transportesService.ts)

39 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` // Agregar AL FINAL de src/services/transportesService.ts. ` | Comentario que describe ` Agregar AL FINAL de src/services/transportesService.ts. `. |
| 3 | ` // Usa las interfaces CostoTransporte y ResultadoCostoTransporte del PASO 49. ` | Comentario que describe ` Usa las interfaces CostoTransporte y ResultadoCostoTransporte del PASO 49. `. |
| 5 | ` export async function editarCostoTransporte( ` | Declara una función con el nombre ` editarCostoTransporte `. |
| 6 | ` costoId: string, ` | Especifica el valor o tipo de ` costoId ` mediante ` string `. |
| 7 | ` tipoCosto: string, ` | Especifica el valor o tipo de ` tipoCosto ` mediante ` string `. |
| 8 | ` monto: string, ` | Especifica el valor o tipo de ` monto ` mediante ` string `. |
| 9 | ` descripcion: string ` | Especifica el valor o tipo de ` descripcion ` mediante ` string `. |
| 10 | ` ): Promise<ResultadoCostoTransporte> { ` | Completa la declaración o expresión en ` editarCostoTransporte ` con el fragmento indicado. |
| 11 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 12 | ` editarCostoTransporte: ResultadoCostoTransporte; ` | Especifica el valor o tipo de ` editarCostoTransporte ` mediante ` ResultadoCostoTransporte `. |
| 13 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 14 | `` `mutation EditarCostoTransporte($costoId: ID!, $tipoCosto: String!, $monto: String!, $descripcion: String!) { `` | Invoca ` EditarCostoTransporte ` con los argumentos indicados. |
| 15 | ` editarCostoTransporte(costoId: $costoId, tipoCosto: $tipoCosto, monto: $monto, descripcion: $descripcion) { ` | Invoca ` editarCostoTransporte ` con los argumentos indicados. |
| 16 | ` exito ` | Completa la declaración o expresión en ` editarCostoTransporte ` con el fragmento indicado. |
| 17 | ` mensaje ` | Completa la declaración o expresión en ` editarCostoTransporte ` con el fragmento indicado. |
| 18 | ` costo { id tipoCosto descripcion monto } ` | Completa la declaración o expresión en ` editarCostoTransporte ` con el fragmento indicado. |
| 19 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 20 | `` }`, `` | Abre o cierra los delimitadores de la estructura. |
| 21 | ` { costoId, tipoCosto, monto, descripcion } ` | Completa la declaración o expresión en ` editarCostoTransporte ` con el fragmento indicado. |
| 22 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 23 | ` return resultado.editarCostoTransporte; ` | Devuelve ` resultado.editarCostoTransporte ` al llamador. |
| 24 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 26 | ` export async function eliminarCostoTransporte( ` | Declara una función con el nombre ` eliminarCostoTransporte `. |
| 27 | ` costoId: string ` | Especifica el valor o tipo de ` costoId ` mediante ` string `. |
| 28 | ` ): Promise<ResultadoCostoTransporte> { ` | Completa la declaración o expresión en ` eliminarCostoTransporte ` con el fragmento indicado. |
| 29 | ` const resultado = await graphql<{ ` | Declara ` resultado ` y le asigna ` await graphql<{ `. |
| 30 | ` eliminarCostoTransporte: ResultadoCostoTransporte; ` | Especifica el valor o tipo de ` eliminarCostoTransporte ` mediante ` ResultadoCostoTransporte `. |
| 31 | ` }>( ` | Abre o cierra los delimitadores de la estructura. |
| 32 | `` `mutation EliminarCostoTransporte($costoId: ID!) { `` | Invoca ` EliminarCostoTransporte ` con los argumentos indicados. |
| 33 | ` eliminarCostoTransporte(costoId: $costoId) { ` | Invoca ` eliminarCostoTransporte ` con los argumentos indicados. |
| 34 | ` exito ` | Completa la declaración o expresión en ` eliminarCostoTransporte ` con el fragmento indicado. |
| 35 | ` mensaje ` | Completa la declaración o expresión en ` eliminarCostoTransporte ` con el fragmento indicado. |
| 36 | ` costo { id tipoCosto descripcion monto } ` | Completa la declaración o expresión en ` eliminarCostoTransporte ` con el fragmento indicado. |
| 37 | ` } ` | Abre o cierra los delimitadores de la estructura. |
| 38 | `` }`, `` | Abre o cierra los delimitadores de la estructura. |
| 39 | ` { costoId } ` | Completa la declaración o expresión en ` eliminarCostoTransporte ` con el fragmento indicado. |
| 40 | ` ); ` | Abre o cierra los delimitadores de la estructura. |
| 41 | ` return resultado.eliminarCostoTransporte; ` | Devuelve ` resultado.eliminarCostoTransporte ` al llamador. |
| 42 | ` } ` | Abre o cierra los delimitadores de la estructura. |
