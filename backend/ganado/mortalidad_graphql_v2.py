
from datetime import date

import strawberry

from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from django.utils import timezone
from graphql import GraphQLError
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador

from ganado.models import (
    BajaGanado,
    Ganado,
    Lote,
    MovimientoLote,
)


# ============================================================
# TIPOS GRAPHQL
# ============================================================

@strawberry.type
class AnimalMortalidadV2Type:
    id: strawberry.ID
    codigo: str
    nombre: str


@strawberry.type
class BajaMortalidadV2Type:
    id: strawberry.ID
    ganado_codigo: str
    ganado_nombre: str
    fecha: date
    causa: str
    observacion: str


@strawberry.type
class ResultadoMortalidadV2:
    exito: bool
    mensaje: str


# ============================================================
# VALIDACIONES
# ============================================================

def validar_id(valor):
    try:
        numero = int(str(valor))
    except (ValueError, TypeError):
        raise ValueError("El identificador no es válido.")

    if numero <= 0:
        raise ValueError("El identificador debe ser positivo.")

    return numero


def resultado_error(mensaje):
    return ResultadoMortalidadV2(
        exito=False,
        mensaje=mensaje,
    )


# ============================================================
# CONSULTAS GRAPHQL
# ============================================================

@strawberry.type
class ConsultasMortalidadV2:

    @strawberry.field
    def animales_disponibles_mortalidad_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
    ) -> list[AnimalMortalidadV2Type]:

        verificar_administrador(info)

        try:
            pk_lote = validar_id(lote_id)
        except ValueError as error:
            raise GraphQLError(str(error))

        if not Lote.objects.filter(pk=pk_lote).exists():
            raise GraphQLError("El lote no existe.")

        animales = (
            Ganado.objects
            .filter(
                lote_actual_id=pk_lote,
                estado="DISPONIBLE",
                baja_mortalidad__isnull=True,
            )
            .order_by("codigo")
        )

        return [
            AnimalMortalidadV2Type(
                id=str(animal.pk),
                codigo=animal.codigo,
                nombre=animal.nombre_identificador,
            )
            for animal in animales
        ]

    @strawberry.field
    def bajas_mortalidad_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
    ) -> list[BajaMortalidadV2Type]:

        verificar_administrador(info)

        try:
            pk_lote = validar_id(lote_id)
        except ValueError as error:
            raise GraphQLError(str(error))

        if not Lote.objects.filter(pk=pk_lote).exists():
            raise GraphQLError("El lote no existe.")

        bajas = (
            BajaGanado.objects
            .filter(lote_id=pk_lote)
            .select_related("ganado")
            .order_by("-fecha", "-id")
        )

        return [
            BajaMortalidadV2Type(
                id=str(baja.pk),
                ganado_codigo=baja.ganado.codigo,
                ganado_nombre=baja.ganado.nombre_identificador,
                fecha=baja.fecha,
                causa=baja.causa,
                observacion=baja.observacion,
            )
            for baja in bajas
        ]


# ============================================================
# MUTACIONES GRAPHQL
# ============================================================

@strawberry.type
class MutacionesMortalidadV2:

    @strawberry.mutation
    def registrar_baja_mortalidad_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        ganado_id: strawberry.ID,
        fecha: date,
        causa: str,
        observacion: str = "",
    ) -> ResultadoMortalidadV2:

        usuario = verificar_administrador(info)

        try:
            pk_lote = validar_id(lote_id)
            pk_ganado = validar_id(ganado_id)
        except ValueError as error:
            return resultado_error(str(error))

        causa = causa.strip()
        observacion = observacion.strip()

        if not causa:
            return resultado_error(
                "Debes especificar la causa de la baja."
            )

        if len(causa) > 150:
            return resultado_error(
                "La causa no puede superar 150 caracteres."
            )

        if fecha > timezone.localdate():
            return resultado_error(
                "La fecha de baja no puede ser futura."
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
                    return resultado_error(
                        "El animal no existe."
                    )

                if animal.lote_actual_id != pk_lote:
                    return resultado_error(
                        "El animal no pertenece actualmente "
                        "al lote seleccionado."
                    )

                if BajaGanado.objects.filter(
                    ganado_id=pk_ganado
                ).exists():
                    return resultado_error(
                        "Este animal ya tiene una baja registrada."
                    )

                if animal.estado != "DISPONIBLE":
                    return resultado_error(
                        "No se puede registrar la baja de "
                        "un animal reservado, vendido o "
                        "no disponible."
                    )

                # 1. GUARDAR REGISTRO HISTÓRICO
                baja = BajaGanado(
                    ganado=animal,
                    lote_id=pk_lote,
                    fecha=fecha,
                    causa=causa,
                    observacion=observacion,
                    registrado_por=usuario,
                )

                baja.full_clean()
                baja.save()

                # 2. GUARDAR MOVIMIENTO DE SALIDA
                movimiento = MovimientoLote(
                    ganado=animal,
                    lote_origen_id=pk_lote,
                    lote_destino=None,
                    tipo_movimiento=MovimientoLote.Tipo.SALIDA,
                    motivo="Baja por mortalidad",
                    usuario=usuario,
                )

                movimiento.full_clean()
                movimiento.save()

                # 3. RETIRAR GANADO DEL LOTE
                animal.estado = "NO_DISPONIBLE"
                animal.publicado = False
                animal.lote_actual = None

                animal.full_clean()

                animal.save(
                    update_fields=[
                        "estado",
                        "publicado",
                        "lote_actual",
                    ]
                )

        except ValidationError as error:
            return resultado_error(str(error))

        except IntegrityError:
            return resultado_error(
                "No se pudo registrar la baja. "
                "Comprueba que el animal no tenga "
                "una baja previa."
            )

        return ResultadoMortalidadV2(
            exito=True,
            mensaje=(
                "Baja registrada correctamente. "
                "El animal fue retirado del lote."
            ),
        )
