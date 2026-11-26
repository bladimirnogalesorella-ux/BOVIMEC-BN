
from datetime import date
from decimal import Decimal, InvalidOperation

import strawberry

from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from django.utils import timezone
from graphql import GraphQLError
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador
from ganado.models import (
    Ganado,
    Lote,
    BajaGanado,
    TratamientoGanado,
)


# ============================================================
# TIPOS GRAPHQL
# ============================================================

@strawberry.type
class AnimalTratamientoV2:
    id: strawberry.ID
    codigo: str
    nombre: str


@strawberry.type
class TratamientoV2:
    id: strawberry.ID
    ganado_codigo: str
    ganado_nombre: str
    fecha: date
    tipo: str
    producto: str
    dosis: str
    unidad: str
    proxima_aplicacion: date | None
    observacion: str


@strawberry.type
class ResultadoTratamientoV2:
    exito: bool
    mensaje: str


def validar_pk(valor):
    try:
        pk = int(str(valor))
    except (TypeError, ValueError):
        raise ValueError("Identificador no válido.")

    if pk <= 0:
        raise ValueError("El identificador debe ser positivo.")

    return pk


def error_resultado(mensaje):
    return ResultadoTratamientoV2(
        exito=False,
        mensaje=str(mensaje),
    )


# ============================================================
# CONSULTAS
# ============================================================

@strawberry.type
class ConsultasTratamientosV2:

    @strawberry.field
    def animales_tratamiento_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
    ) -> list[AnimalTratamientoV2]:

        verificar_administrador(info)

        try:
            pk = validar_pk(lote_id)
        except ValueError as error:
            raise GraphQLError(str(error))

        if not Lote.objects.filter(pk=pk).exists():
            raise GraphQLError("El lote no existe.")

        animales = (
            Ganado.objects
            .filter(
                lote_actual_id=pk,
                baja_mortalidad__isnull=True,
            )
            .exclude(
                estado="VENDIDO",
            )
            .order_by("codigo")
        )

        return [
            AnimalTratamientoV2(
                id=str(animal.pk),
                codigo=animal.codigo,
                nombre=animal.nombre_identificador,
            )
            for animal in animales
        ]

    @strawberry.field
    def tratamientos_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
    ) -> list[TratamientoV2]:

        verificar_administrador(info)

        try:
            pk = validar_pk(lote_id)
        except ValueError as error:
            raise GraphQLError(str(error))

        if not Lote.objects.filter(pk=pk).exists():
            raise GraphQLError("El lote no existe.")

        tratamientos = (
            TratamientoGanado.objects
            .filter(lote_id=pk)
            .select_related("ganado")
            .order_by("-fecha", "-id")
        )

        return [
            TratamientoV2(
                id=str(registro.pk),
                ganado_codigo=registro.ganado.codigo,
                ganado_nombre=registro.ganado.nombre_identificador,
                fecha=registro.fecha,
                tipo=registro.tipo,
                producto=registro.producto,
                dosis=str(registro.dosis),
                unidad=registro.unidad,
                proxima_aplicacion=registro.proxima_aplicacion,
                observacion=registro.observacion,
            )
            for registro in tratamientos
        ]


# ============================================================
# MUTACIONES
# ============================================================

@strawberry.type
class MutacionesTratamientosV2:

    @strawberry.mutation
    def registrar_tratamiento_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        ganado_id: strawberry.ID,
        fecha: date,
        tipo: str,
        producto: str,
        dosis: str,
        unidad: str,
        proxima_aplicacion: date | None = None,
        observacion: str = "",
    ) -> ResultadoTratamientoV2:

        usuario = verificar_administrador(info)

        try:
            pk_lote = validar_pk(lote_id)
            pk_ganado = validar_pk(ganado_id)
        except ValueError as error:
            return error_resultado(error)

        tipo = tipo.strip().upper()
        unidad = unidad.strip().upper()
        producto = producto.strip()
        observacion = observacion.strip()

        if tipo not in TratamientoGanado.Tipo.values:
            return error_resultado(
                "Tipo de tratamiento no válido."
            )

        if unidad not in TratamientoGanado.Unidad.values:
            return error_resultado(
                "Unidad de dosis no válida."
            )

        if not producto or len(producto) > 120:
            return error_resultado(
                "El producto debe tener entre 1 y 120 caracteres."
            )

        try:
            cantidad = Decimal(dosis)
        except (InvalidOperation, TypeError, ValueError):
            return error_resultado(
                "La dosis debe ser numérica."
            )

        if not cantidad.is_finite() or cantidad <= 0:
            return error_resultado(
                "La dosis debe ser mayor que cero."
            )

        if cantidad.as_tuple().exponent < -2:
            return error_resultado(
                "La dosis admite hasta dos decimales."
            )

        if fecha > timezone.localdate():
            return error_resultado(
                "La fecha del tratamiento no puede ser futura."
            )

        if (
            proxima_aplicacion is not None
            and proxima_aplicacion < fecha
        ):
            return error_resultado(
                "La próxima aplicación no puede ser anterior "
                "al tratamiento."
            )

        try:
            with transaction.atomic():

                animal = (
                    Ganado.objects
                    .select_for_update()
                    .filter(pk=pk_ganado)
                    .first()
                )

                if animal is None:
                    return error_resultado(
                        "El animal no existe."
                    )

                if animal.lote_actual_id != pk_lote:
                    return error_resultado(
                        "El animal no pertenece actualmente al lote."
                    )

                if animal.estado == "VENDIDO":
                    return error_resultado(
                        "No se puede tratar un animal vendido."
                    )

                if BajaGanado.objects.filter(
                    ganado_id=pk_ganado
                ).exists():
                    return error_resultado(
                        "El animal tiene una baja por mortalidad."
                    )

                if (
                    animal.fecha_nacimiento
                    and fecha < animal.fecha_nacimiento
                ):
                    return error_resultado(
                        "El tratamiento no puede ser anterior "
                        "al nacimiento del animal."
                    )

                registro = TratamientoGanado(
                    ganado=animal,
                    lote_id=pk_lote,
                    fecha=fecha,
                    tipo=tipo,
                    producto=producto,
                    dosis=cantidad,
                    unidad=unidad,
                    proxima_aplicacion=proxima_aplicacion,
                    observacion=observacion,
                    registrado_por=usuario,
                )

                registro.full_clean()
                registro.save()

        except ValidationError as error:
            return error_resultado(error)

        except IntegrityError:
            return error_resultado(
                "No fue posible registrar el tratamiento."
            )

        return ResultadoTratamientoV2(
            exito=True,
            mensaje="Tratamiento registrado correctamente.",
        )
