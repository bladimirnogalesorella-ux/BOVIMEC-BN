
// Agregar AL FINAL de src/services/transportesService.ts.
// Usa las interfaces CostoTransporte y ResultadoCostoTransporte del PASO 49.

export async function editarCostoTransporte(
  costoId: string,
  tipoCosto: string,
  monto: string,
  descripcion: string
): Promise<ResultadoCostoTransporte> {
  const resultado = await graphql<{
    editarCostoTransporte: ResultadoCostoTransporte;
  }>(
    `mutation EditarCostoTransporte($costoId: ID!, $tipoCosto: String!, $monto: String!, $descripcion: String!) {
      editarCostoTransporte(costoId: $costoId, tipoCosto: $tipoCosto, monto: $monto, descripcion: $descripcion) {
        exito
        mensaje
        costo { id tipoCosto descripcion monto }
      }
    }`,
    { costoId, tipoCosto, monto, descripcion }
  );
  return resultado.editarCostoTransporte;
}

export async function eliminarCostoTransporte(
  costoId: string
): Promise<ResultadoCostoTransporte> {
  const resultado = await graphql<{
    eliminarCostoTransporte: ResultadoCostoTransporte;
  }>(
    `mutation EliminarCostoTransporte($costoId: ID!) {
      eliminarCostoTransporte(costoId: $costoId) {
        exito
        mensaje
        costo { id tipoCosto descripcion monto }
      }
    }`,
    { costoId }
  );
  return resultado.eliminarCostoTransporte;
}
