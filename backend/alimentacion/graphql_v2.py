
from datetime import date
from decimal import Decimal, InvalidOperation
from zoneinfo import ZoneInfo

import strawberry
from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from django.db.models import Sum
from django.db.models.deletion import ProtectedError
from django.utils import timezone
from graphql import GraphQLError
from strawberry.types import Info

from alimentacion.models import (
    Alimento,
    EntradaAlimento,
    ConsumoAlimento,
)
from autenticacion.permissions import verificar_administrador
from ganado.models import Lote


ZONA_HORARIA_BOLIVIA = ZoneInfo("America/La_Paz")


# ============================================================
# TIPOS GRAPHQL - ALIMENTACION
# ============================================================

@strawberry.type
class InventarioAlimentoV2:
    id: strawberry.ID
    nombre: str
    stock_kg: str


@strawberry.type
class MovimientoAlimentoV2:
    id: strawberry.ID
    alimento_nombre: str
    cantidad_kg: str
    fecha: date
    observacion: str


@strawberry.type
class ResultadoAlimentacionV2:
    exito: bool
    mensaje: str


# ============================================================
# FUNCIONES AUXILIARES
# ============================================================

def _pk(valor: strawberry.ID) -> int:
    try:
        numero = int(str(valor))
    except (TypeError, ValueError):
        raise GraphQLError("Identificador inválido.")

    if numero <= 0:
        raise GraphQLError("Identificador inválido.")

    return numero


def _cantidad(valor: str) -> Decimal:
    try:
        numero = Decimal(valor.strip().replace(",", "."))
    except (InvalidOperation, ValueError):
        raise ValidationError(
            "La cantidad debe ser un número válido."
        )

    if (
        not numero.is_finite()
        or numero <= 0
        or numero.as_tuple().exponent < -2
    ):
        raise ValidationError(
            "La cantidad debe ser positiva "
            "y tener máximo dos decimales."
        )

    return numero


def _stock(alimento_id: int) -> Decimal:
    entradas = (
        EntradaAlimento.objects
        .filter(alimento_id=alimento_id)
        .aggregate(total=Sum("cantidad_kg"))["total"]
        or Decimal("0")
    )

    consumos = (
        ConsumoAlimento.objects
        .filter(alimento_id=alimento_id)
        .aggregate(total=Sum("cantidad_kg"))["total"]
        or Decimal("0")
    )

    return (entradas - consumos).quantize(Decimal("0.01"))


def _validar_fecha(fecha: date) -> None:
    if fecha > timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA):
        raise ValidationError("La fecha no puede ser futura.")


def _guardar_entrada(alimento, cantidad, fecha, observacion, usuario):
    registro = EntradaAlimento(
        alimento=alimento,
        cantidad_kg=cantidad,
        fecha=fecha,
        observacion=observacion.strip(),
        registrado_por=usuario,
    )
    registro.full_clean()
    registro.save()


def _bloquear_movimiento(registros, mensaje):
    alimento_id = registros.values_list("alimento_id", flat=True).first()
    if alimento_id is None:
        raise ValidationError(mensaje)

    if Alimento.objects.select_for_update().filter(pk=alimento_id).first() is None:
        raise ValidationError(mensaje)
    registro = registros.select_for_update().first()
    if registro is None:
        raise ValidationError(mensaje)
    return registro


def _resultado_error(
    error: ValidationError,
) -> ResultadoAlimentacionV2:
    if any('alimento_nombre_ci_unico' in str(m) for m in error.messages):
        return ResultadoAlimentacionV2(
            exito=False,
            mensaje='Ese alimento ya existe. Selecciónalo en Bodega.',
        )

    return ResultadoAlimentacionV2(
        exito=False,
        mensaje="; ".join(error.messages),
    )


# ============================================================
# CONSULTAS GRAPHQL
# ============================================================

@strawberry.type
class ConsultasAlimentacionV2:

    # --------------------------------------------------------
    # INVENTARIO DE ALIMENTOS
    # --------------------------------------------------------

    @strawberry.field
    def inventario_alimentos_v2(
        self,
        info: Info,
    ) -> list[InventarioAlimentoV2]:

        verificar_administrador(info)

        alimentos = (
            Alimento.objects
            .filter(activo=True)
            .order_by("nombre")
        )

        return [
            InventarioAlimentoV2(
                id=strawberry.ID(str(alimento.pk)),
                nombre=alimento.nombre,
                stock_kg=f"{_stock(alimento.pk):.2f}",
            )
            for alimento in alimentos
        ]

    # --------------------------------------------------------
    # ENTRADAS A BODEGA
    # --------------------------------------------------------

    @strawberry.field
    def entradas_alimento_v2(
        self,
        info: Info,
    ) -> list[MovimientoAlimentoV2]:

        verificar_administrador(info)

        registros = (
            EntradaAlimento.objects
            .select_related("alimento")
            .order_by("-fecha", "-id")[:100]
        )

        return [
            MovimientoAlimentoV2(
                id=strawberry.ID(str(registro.pk)),
                alimento_nombre=registro.alimento.nombre,
                cantidad_kg=str(registro.cantidad_kg),
                fecha=registro.fecha,
                observacion=registro.observacion,
            )
            for registro in registros
        ]

    # --------------------------------------------------------
    # CONSUMOS POR LOTE
    # --------------------------------------------------------

    @strawberry.field
    def consumos_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
    ) -> list[MovimientoAlimentoV2]:

        verificar_administrador(info)

        identificador = _pk(lote_id)

        if not Lote.objects.filter(
            pk=identificador
        ).exists():
            raise GraphQLError(
                "El lote no existe."
            )

        registros = (
            ConsumoAlimento.objects
            .filter(lote_id=identificador)
            .select_related("alimento")
            .order_by("-fecha", "-id")[:100]
        )

        return [
            MovimientoAlimentoV2(
                id=strawberry.ID(str(registro.pk)),
                alimento_nombre=registro.alimento.nombre,
                cantidad_kg=str(registro.cantidad_kg),
                fecha=registro.fecha,
                observacion=registro.observacion,
            )
            for registro in registros
        ]


# ============================================================
# MUTACIONES GRAPHQL
# ============================================================

@strawberry.type
class MutacionesAlimentacionV2:

    # --------------------------------------------------------
    # CREAR ALIMENTO
    # --------------------------------------------------------

    @strawberry.mutation
    def crear_alimento_v2(
        self,
        info: Info,
        nombre: str,
        cantidad_inicial_kg: str | None = None,
        fecha: date | None = None,
        observacion: str = "",
    ) -> ResultadoAlimentacionV2:

        usuario = verificar_administrador(info)

        nombre = nombre.strip()

        if not nombre:
            return ResultadoAlimentacionV2(
                exito=False,
                mensaje="Escribe el nombre del alimento.",
            )

        if Alimento.objects.filter(nombre__iexact=nombre).exists():
            return ResultadoAlimentacionV2(
                exito=False,
                mensaje='Ese alimento ya existe. Selecciónalo para registrar una entrada.',
            )

        try:
            cantidad = None if cantidad_inicial_kg is None else _cantidad(cantidad_inicial_kg)
            if cantidad is not None:
                fecha = fecha or timezone.localdate(timezone=ZONA_HORARIA_BOLIVIA)
                _validar_fecha(fecha)

            with transaction.atomic():
                registro = Alimento(
                    nombre=nombre,
                )

                registro.full_clean()
                registro.save()
                if cantidad is not None:
                    _guardar_entrada(registro, cantidad, fecha, observacion, usuario)

        except ValidationError as error:
            return _resultado_error(error)

        except IntegrityError:
            return ResultadoAlimentacionV2(
                exito=False,
                mensaje=(
                    "Ya existe un alimento "
                    "con ese nombre."
                ),
            )

        return ResultadoAlimentacionV2(
            exito=True,
            mensaje=(
                "Alimento creado y entrada registrada en bodega."
                if cantidad is not None
                else "Alimento creado correctamente."
            ),
        )

    # --------------------------------------------------------
    # REGISTRAR ENTRADA A BODEGA
    # --------------------------------------------------------

    @strawberry.mutation
    def registrar_entrada_alimento_v2(
        self,
        info: Info,
        alimento_id: strawberry.ID,
        cantidad_kg: str,
        fecha: date,
        observacion: str = "",
    ) -> ResultadoAlimentacionV2:

        usuario = verificar_administrador(info)

        try:
            cantidad = _cantidad(cantidad_kg)
            _validar_fecha(fecha)
            with transaction.atomic():

                alimento = (
                    Alimento.objects
                    .select_for_update()
                    .filter(
                        pk=_pk(alimento_id),
                        activo=True,
                    )
                    .first()
                )

                if alimento is None:
                    return ResultadoAlimentacionV2(
                        exito=False,
                        mensaje=(
                            "El alimento no existe "
                            "o está inactivo."
                        ),
                    )

                _guardar_entrada(alimento, cantidad, fecha, observacion, usuario)

        except ValidationError as error:
            return _resultado_error(error)

        return ResultadoAlimentacionV2(
            exito=True,
            mensaje="Entrada registrada en bodega.",
        )

    # --------------------------------------------------------
    # REGISTRAR CONSUMO DE ALIMENTO
    # --------------------------------------------------------

    @strawberry.mutation
    def registrar_consumo_alimento_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        alimento_id: strawberry.ID,
        cantidad_kg: str,
        fecha: date,
        observacion: str = "",
    ) -> ResultadoAlimentacionV2:

        usuario = verificar_administrador(info)

        try:
            cantidad = _cantidad(cantidad_kg)
            _validar_fecha(fecha)
            with transaction.atomic():

                # Bloqueamos el alimento mientras se registra
                # el consumo para evitar operaciones simultáneas
                # que utilicen el mismo stock.

                alimento = (
                    Alimento.objects
                    .select_for_update()
                    .filter(
                        pk=_pk(alimento_id),
                        activo=True,
                    )
                    .first()
                )

                if alimento is None:
                    return ResultadoAlimentacionV2(
                        exito=False,
                        mensaje=(
                            "El alimento no existe "
                            "o está inactivo."
                        ),
                    )

                lote = (
                    Lote.objects
                    .select_for_update()
                    .filter(pk=_pk(lote_id))
                    .first()
                )

                if lote is None:
                    return ResultadoAlimentacionV2(
                        exito=False,
                        mensaje="El lote no existe.",
                    )

                lote.validar_disponible()
                stock_disponible = _stock(alimento.pk)

                if cantidad > stock_disponible:
                    return ResultadoAlimentacionV2(
                        exito=False,
                        mensaje=(
                            "La cantidad supera "
                            "el stock disponible."
                        ),
                    )

                registro = ConsumoAlimento(
                    alimento=alimento,
                    lote=lote,
                    cantidad_kg=cantidad,
                    fecha=fecha,
                    observacion=observacion.strip(),
                    registrado_por=usuario,
                )

                registro.full_clean()
                registro.save()

        except ValidationError as error:
            return _resultado_error(error)

        return ResultadoAlimentacionV2(
            exito=True,
            mensaje="Consumo registrado correctamente.",
        )

    @strawberry.mutation
    def eliminar_entrada_alimento_v2(
        self, info: Info, entrada_id: strawberry.ID,
    ) -> ResultadoAlimentacionV2:
        verificar_administrador(info)
        try:
            with transaction.atomic():
                entrada = _bloquear_movimiento(
                    EntradaAlimento.objects.filter(pk=_pk(entrada_id)),
                    "La entrada ya no existe.",
                )
                disponible = _stock(entrada.alimento_id)
                if entrada.cantidad_kg > disponible:
                    raise ValidationError(
                        f"Esta entrada tiene {entrada.cantidad_kg:.2f} kg y quedan "
                        f"{disponible:.2f} kg en bodega. Eliminarla dejaría el stock "
                        "en negativo.",
                    )
                entrada.delete()
        except ValidationError as error:
            return _resultado_error(error)
        return ResultadoAlimentacionV2(exito=True, mensaje="Entrada eliminada.")

    @strawberry.mutation
    def eliminar_consumo_alimento_v2(
        self, info: Info, lote_id: strawberry.ID, consumo_id: strawberry.ID,
    ) -> ResultadoAlimentacionV2:
        verificar_administrador(info)
        try:
            with transaction.atomic():
                consumo = _bloquear_movimiento(
                    ConsumoAlimento.objects.filter(
                        pk=_pk(consumo_id), lote_id=_pk(lote_id),
                    ),
                    "El consumo ya no existe en este lote.",
                )
                lote = Lote.objects.select_for_update().get(pk=consumo.lote_id)
                lote.validar_disponible()
                consumo.delete()
        except ValidationError as error:
            return _resultado_error(error)
        return ResultadoAlimentacionV2(
            exito=True, mensaje="Consumo eliminado. Los kilos volvieron a bodega.",
        )

    @strawberry.mutation
    def eliminar_alimento_v2(
        self, info: Info, alimento_id: strawberry.ID,
    ) -> ResultadoAlimentacionV2:
        verificar_administrador(info)
        try:
            with transaction.atomic():
                alimento = Alimento.objects.select_for_update().filter(pk=_pk(alimento_id)).first()
                if alimento is None:
                    raise ValidationError("El alimento ya no existe.")
                alimento.delete()
        except ProtectedError:
            return ResultadoAlimentacionV2(
                exito=False,
                mensaje="El alimento tiene entradas o consumos registrados y no se puede eliminar.",
            )
        except ValidationError as error:
            return _resultado_error(error)
        return ResultadoAlimentacionV2(exito=True, mensaje="Alimento eliminado.")
