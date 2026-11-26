
from datetime import date
from decimal import Decimal, InvalidOperation

import strawberry

from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from django.utils import timezone
from graphql import GraphQLError
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador
from finanzas.models import (
    CategoriaGasto,
    GastoOperativo,
    DistribucionGasto,
)
from ganado.models import Lote


@strawberry.type
class CategoriaGastoLoteV2:
    id: strawberry.ID
    nombre: str


@strawberry.type
class GastoAsignadoLoteV2:
    id: strawberry.ID
    fecha: date
    categoria: str
    concepto: str
    descripcion: str
    monto_asignado: str


@strawberry.type
class ResumenGastosLoteV2:
    total_asignado: str
    cantidad_registros: int
    registros: list[GastoAsignadoLoteV2]


@strawberry.type
class ResultadoGastoLoteV2:
    exito: bool
    mensaje: str


def identificador(valor):
    try:
        pk = int(str(valor))
    except (ValueError, TypeError):
        raise ValueError("El identificador no es válido.")

    if pk <= 0:
        raise ValueError("El identificador no es válido.")

    return pk


@strawberry.type
class ConsultasGastosLoteV2:

    @strawberry.field
    def categorias_gasto_lote_v2(
        self,
        info: Info,
    ) -> list[CategoriaGastoLoteV2]:
        verificar_administrador(info)

        categorias = (
            CategoriaGasto.objects
            .filter(activo=True)
            .order_by("nombre")
        )

        return [
            CategoriaGastoLoteV2(
                id=str(categoria.pk),
                nombre=categoria.nombre,
            )
            for categoria in categorias
        ]

    @strawberry.field
    def gastos_asignados_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        fecha_inicio: date,
        fecha_fin: date,
    ) -> ResumenGastosLoteV2:

        verificar_administrador(info)

        try:
            pk = identificador(lote_id)
        except ValueError as error:
            raise GraphQLError(str(error))

        if fecha_inicio > fecha_fin:
            raise GraphQLError(
                "La fecha inicial supera la fecha final."
            )

        if not Lote.objects.filter(pk=pk).exists():
            raise GraphQLError("El lote no existe.")

        asignaciones = list(
            DistribucionGasto.objects
            .filter(
                lote_id=pk,
                gasto__fecha_gasto__range=(
                    fecha_inicio,
                    fecha_fin,
                ),
            )
            .select_related(
                "gasto",
                "gasto__categoria",
            )
            .order_by("-gasto__fecha_gasto", "-id")
        )

        total = sum(
            (
                registro.monto_asignado
                for registro in asignaciones
            ),
            Decimal("0.00"),
        )

        registros = [
            GastoAsignadoLoteV2(
                id=str(asignacion.pk),
                fecha=asignacion.gasto.fecha_gasto,
                categoria=asignacion.gasto.categoria.nombre,
                concepto=asignacion.gasto.concepto,
                descripcion=asignacion.gasto.descripcion or "",
                monto_asignado=f"{asignacion.monto_asignado:.2f}",
            )
            for asignacion in asignaciones
        ]

        return ResumenGastosLoteV2(
            total_asignado=f"{total:.2f}",
            cantidad_registros=len(registros),
            registros=registros,
        )


@strawberry.type
class MutacionesGastosLoteV2:

    @strawberry.mutation
    def registrar_gasto_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        categoria_id: strawberry.ID,
        fecha: date,
        concepto: str,
        monto: str,
        descripcion: str = "",
    ) -> ResultadoGastoLoteV2:

        verificar_administrador(info)

        try:
            pk_lote = identificador(lote_id)
            pk_categoria = identificador(categoria_id)
        except ValueError as error:
            return ResultadoGastoLoteV2(
                exito=False,
                mensaje=str(error),
            )

        concepto = concepto.strip()
        descripcion = descripcion.strip()

        if not concepto:
            return ResultadoGastoLoteV2(
                exito=False,
                mensaje="El concepto es obligatorio.",
            )

        if fecha > timezone.localdate():
            return ResultadoGastoLoteV2(
                exito=False,
                mensaje="La fecha no puede ser futura.",
            )

        try:
            importe = Decimal(monto)
        except (InvalidOperation, ValueError, TypeError):
            return ResultadoGastoLoteV2(
                exito=False,
                mensaje="Monto inválido.",
            )

        if (
            not importe.is_finite()
            or importe <= 0
            or importe.as_tuple().exponent < -2
        ):
            return ResultadoGastoLoteV2(
                exito=False,
                mensaje=(
                    "El monto debe ser positivo "
                    "y tener máximo dos decimales."
                ),
            )

        try:
            from finanzas.services.gastos_services import (
                DistribucionGastoEntrada,
                registrar_gasto_operativo,
            )

            registrar_gasto_operativo(
                categoria_id=pk_categoria,
                fecha_gasto=fecha,
                concepto=concepto,
                monto=importe,
                descripcion=descripcion,
                distribuciones=[
                    DistribucionGastoEntrada(
                        lote_id=pk_lote,
                        ganado_id=None,
                        monto_asignado=importe,
                    )
                ],
            )

        except (ValidationError, IntegrityError) as error:
            return ResultadoGastoLoteV2(
                exito=False,
                mensaje=f"No se pudo guardar: {error}",
            )

        return ResultadoGastoLoteV2(
            exito=True,
            mensaje="Gasto registrado correctamente.",
        )
