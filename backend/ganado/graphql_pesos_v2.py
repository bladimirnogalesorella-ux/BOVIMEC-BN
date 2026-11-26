
from datetime import date
from decimal import Decimal, InvalidOperation

import strawberry

from django.core.exceptions import ValidationError
from django.db import transaction
from graphql import GraphQLError
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador
from ganado.models import Ganado, Lote, Pesaje


@strawberry.type
class AnimalPesosV2:
    id: strawberry.ID
    codigo: str
    nombre: str


@strawberry.type
class PesajeV2:
    id: strawberry.ID
    ganado_id: strawberry.ID
    ganado_codigo: str
    ganado_nombre: str
    peso: str
    fecha_pesaje: date
    observacion: str


@strawberry.type
class ResultadoPesajeV2:
    exito: bool
    mensaje: str
    pesaje_id: strawberry.ID | None


def validar_id(valor):
    try:
        numero = int(str(valor))
    except (ValueError, TypeError):
        raise GraphQLError("Identificador inválido.")

    if numero <= 0:
        raise GraphQLError("Identificador inválido.")

    return numero


def convertir_pesaje(pesaje):
    return PesajeV2(
        id=strawberry.ID(str(pesaje.pk)),
        ganado_id=strawberry.ID(str(pesaje.ganado_id)),
        ganado_codigo=pesaje.ganado.codigo,
        ganado_nombre=pesaje.ganado.nombre_identificador,
        peso=str(pesaje.peso),
        fecha_pesaje=pesaje.fecha_pesaje,
        observacion=pesaje.observacion,
    )


@strawberry.type
class ConsultasPesosV2:

    @strawberry.field
    def animales_lote_pesos_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
    ) -> list[AnimalPesosV2]:

        verificar_administrador(info)
        identificador = validar_id(lote_id)

        if not Lote.objects.filter(pk=identificador).exists():
            raise GraphQLError("El lote no existe.")

        animales = (
            Ganado.objects
            .filter(lote_actual_id=identificador)
            .order_by("codigo")
        )

        return [
            AnimalPesosV2(
                id=strawberry.ID(str(animal.pk)),
                codigo=animal.codigo,
                nombre=animal.nombre_identificador,
            )
            for animal in animales
        ]

    @strawberry.field
    def pesajes_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
    ) -> list[PesajeV2]:

        verificar_administrador(info)
        identificador = validar_id(lote_id)

        if not Lote.objects.filter(pk=identificador).exists():
            raise GraphQLError("El lote no existe.")

        registros = (
            Pesaje.objects
            .filter(ganado__lote_actual_id=identificador)
            .select_related("ganado")
            .order_by("-fecha_pesaje", "-id")
        )

        return [
            convertir_pesaje(registro)
            for registro in registros
        ]


@strawberry.type
class MutacionesPesosV2:

    @strawberry.mutation
    def registrar_pesaje_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        ganado_id: strawberry.ID,
        peso: str,
        fecha_pesaje: date,
        observacion: str = "",
    ) -> ResultadoPesajeV2:

        verificar_administrador(info)

        identificador_lote = validar_id(lote_id)
        identificador_ganado = validar_id(ganado_id)

        try:
            peso_decimal = Decimal(peso)
        except (InvalidOperation, ValueError, TypeError):
            return ResultadoPesajeV2(
                exito=False,
                mensaje="El peso no es válido.",
                pesaje_id=None,
            )

        if (
            not peso_decimal.is_finite()
            or peso_decimal <= 0
            or peso_decimal.as_tuple().exponent < -2
        ):
            return ResultadoPesajeV2(
                exito=False,
                mensaje="Ingresa un peso positivo con máximo dos decimales.",
                pesaje_id=None,
            )

        if fecha_pesaje > date.today():
            return ResultadoPesajeV2(
                exito=False,
                mensaje="La fecha del pesaje no puede ser futura.",
                pesaje_id=None,
            )

        try:
            with transaction.atomic():

                animal = (
                    Ganado.objects
                    .select_for_update()
                    .filter(
                        pk=identificador_ganado,
                        lote_actual_id=identificador_lote,
                    )
                    .first()
                )

                if animal is None:
                    return ResultadoPesajeV2(
                        exito=False,
                        mensaje="El animal no pertenece actualmente a este lote.",
                        pesaje_id=None,
                    )

                registro = Pesaje(
                    ganado=animal,
                    peso=peso_decimal,
                    fecha_pesaje=fecha_pesaje,
                    observacion=observacion.strip(),
                )

                registro.full_clean()
                registro.save()

                return ResultadoPesajeV2(
                    exito=True,
                    mensaje="Peso registrado correctamente.",
                    pesaje_id=strawberry.ID(str(registro.pk)),
                )

        except ValidationError as error:
            return ResultadoPesajeV2(
                exito=False,
                mensaje=" ".join(error.messages),
                pesaje_id=None,
            )
