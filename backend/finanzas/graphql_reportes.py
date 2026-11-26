
import strawberry
from strawberry.types import Info

from finanzas.graphql import exigir_administrador

from finanzas.services.reportes_gastos import (
    obtener_resumen_gastos_mensual,
)


@strawberry.type
class ResumenCategoriaGastoTipo:
    categoria_id: strawberry.ID
    categoria_nombre: str
    cantidad_gastos: int
    monto_total: str


@strawberry.type
class ResumenGastosMensualTipo:
    anio: int
    mes: int
    cantidad_gastos: int
    monto_total: str
    monto_asignado: str
    monto_sin_asignar: str
    categorias: list[ResumenCategoriaGastoTipo]


@strawberry.type
class ConsultasReportesGastos:

    @strawberry.field
    def resumen_gastos_mensual(
        self,
        info: Info,
        anio: int,
        mes: int,
    ) -> ResumenGastosMensualTipo:

        exigir_administrador(info)

        resumen = obtener_resumen_gastos_mensual(
            anio=anio,
            mes=mes,
        )

        categorias = [
            ResumenCategoriaGastoTipo(
                categoria_id=strawberry.ID(
                    str(item.categoria_id)
                ),
                categoria_nombre=item.categoria_nombre,
                cantidad_gastos=item.cantidad_gastos,
                monto_total=f"{item.monto_total:.2f}",
            )
            for item in resumen.categorias
        ]

        return ResumenGastosMensualTipo(
            anio=resumen.anio,
            mes=resumen.mes,
            cantidad_gastos=resumen.cantidad_gastos,
            monto_total=f"{resumen.monto_total:.2f}",
            monto_asignado=f"{resumen.monto_asignado:.2f}",
            monto_sin_asignar=f"{resumen.monto_sin_asignar:.2f}",
            categorias=categorias,
        )
