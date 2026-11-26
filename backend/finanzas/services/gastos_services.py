
from dataclasses import dataclass
from datetime import date, datetime
from decimal import Decimal, InvalidOperation

from django.core.exceptions import ValidationError
from django.db import transaction
from django.db.models import Sum

from ganado.models import Ganado, Lote

from finanzas.modelos_gastos import (
    CategoriaGasto,
    GastoOperativo,
    DistribucionGasto,
)

from finanzas.services.calculos import convertir_importe


# ==========================================
# DATOS DE ENTRADA
# ==========================================

@dataclass(frozen=True)
class DistribucionGastoEntrada:
    monto_asignado: Decimal | str | int
    ganado_id: int | None = None
    lote_id: int | None = None


# ==========================================
# VALIDACIONES GENERALES
# ==========================================

def validar_id(valor, nombre="Identificador"):
    if (
        isinstance(valor, bool)
        or not isinstance(valor, int)
        or valor <= 0
    ):
        raise ValidationError(
            f"{nombre} debe ser un entero positivo."
        )

    return valor


def validar_monto_positivo(valor):
    try:
        monto = convertir_importe(valor)
    except (ValueError, ArithmeticError, InvalidOperation):
        raise ValidationError(
            "El monto ingresado no es válido."
        ) from None

    if monto <= 0:
        raise ValidationError(
            "El monto debe ser mayor a cero."
        )

    return monto


def validar_distribuciones(distribuciones):
    """
    Valida importes, destinos y duplicados.

    Retorna:
      lista de tuplas (tipo, id, monto)
      total distribuido
    """

    if not isinstance(distribuciones, (list, tuple)):
        raise ValidationError(
            "Las distribuciones deben ser una lista."
        )

    validadas = []
    destinos_utilizados = set()
    total = Decimal("0.00")

    for distribucion in distribuciones:
        if not isinstance(
            distribucion,
            DistribucionGastoEntrada,
        ):
            raise ValidationError(
                "El formato de distribución no es válido."
            )

        tiene_ganado = distribucion.ganado_id is not None
        tiene_lote = distribucion.lote_id is not None

        if tiene_ganado == tiene_lote:
            raise ValidationError(
                "Cada distribución debe indicar "
                "un animal o un lote, pero no ambos."
            )

        if tiene_ganado:
            tipo = "ganado"
            destino_id = validar_id(
                distribucion.ganado_id,
                "ID del animal",
            )
        else:
            tipo = "lote"
            destino_id = validar_id(
                distribucion.lote_id,
                "ID del lote",
            )

        destino = (tipo, destino_id)

        if destino in destinos_utilizados:
            raise ValidationError(
                f"El destino {tipo} #{destino_id} "
                "está repetido."
            )

        monto = validar_monto_positivo(
            distribucion.monto_asignado
        )

        destinos_utilizados.add(destino)
        validadas.append((tipo, destino_id, monto))
        total += monto

    return validadas, total


# ==========================================
# COMPROBAR DESTINOS EXISTENTES
# ==========================================

def comprobar_destinos_existentes(validadas):
    ids_ganado = {
        identificador
        for tipo, identificador, _ in validadas
        if tipo == "ganado"
    }

    ids_lotes = {
        identificador
        for tipo, identificador, _ in validadas
        if tipo == "lote"
    }

    ganado_existente = set(
        Ganado.objects.filter(
            pk__in=ids_ganado
        ).values_list("pk", flat=True)
    )

    lotes_existentes = Lote.objects.in_bulk(ids_lotes)
    for lote in lotes_existentes.values():
        lote.validar_disponible()

    faltantes_ganado = ids_ganado - ganado_existente
    faltantes_lotes = ids_lotes - lotes_existentes.keys()

    if faltantes_ganado:
        raise ValidationError(
            "No existen los animales: "
            + ", ".join(
                str(id_) for id_ in sorted(faltantes_ganado)
            )
        )

    if faltantes_lotes:
        raise ValidationError(
            "No existen los lotes: "
            + ", ".join(
                str(id_) for id_ in sorted(faltantes_lotes)
            )
        )


# ==========================================
# GUARDAR DISTRIBUCIONES
# ==========================================

def guardar_distribuciones(gasto, validadas):
    """
    Función interna.

    Se llama dentro de una transacción atómica.
    """

    for tipo, identificador, monto in validadas:
        distribucion = DistribucionGasto(
            gasto=gasto,
            monto_asignado=monto,
            ganado_id=(
                identificador
                if tipo == "ganado"
                else None
            ),
            lote_id=(
                identificador
                if tipo == "lote"
                else None
            ),
        )

        distribucion.full_clean()
        distribucion.save()


# ==========================================
# REGISTRAR GASTO OPERATIVO
# ==========================================

@transaction.atomic
def registrar_gasto_operativo(
    *,
    categoria_id: int,
    fecha_gasto: date,
    concepto: str,
    monto: Decimal | str | int,
    descripcion: str = "",
    distribuciones=None,
) -> GastoOperativo:

    validar_id(categoria_id, "ID de categoría")

    if (
        not isinstance(fecha_gasto, date)
        or isinstance(fecha_gasto, datetime)
    ):
        raise ValidationError(
            "La fecha del gasto no es válida."
        )

    if not isinstance(concepto, str):
        raise ValidationError(
            "El concepto debe ser texto."
        )

    concepto = concepto.strip()

    if not concepto:
        raise ValidationError(
            "El concepto es obligatorio."
        )

    if not isinstance(descripcion, str):
        raise ValidationError(
            "La descripción debe ser texto."
        )

    monto_validado = validar_monto_positivo(monto)

    categoria = CategoriaGasto.objects.filter(
        pk=categoria_id,
        activo=True,
    ).first()

    if categoria is None:
        raise ValidationError(
            "La categoría no existe o está inactiva."
        )

    if distribuciones is None:
        distribuciones = []

    validadas, total_distribuido = (
        validar_distribuciones(distribuciones)
    )

    if total_distribuido > monto_validado:
        raise ValidationError(
            "El total distribuido no puede "
            "superar el monto del gasto."
        )

    comprobar_destinos_existentes(validadas)

    # --------------------------------------
    # CREAR GASTO
    # --------------------------------------

    gasto = GastoOperativo(
        categoria=categoria,
        fecha_gasto=fecha_gasto,
        concepto=concepto,
        descripcion=descripcion.strip(),
        monto=monto_validado,
    )

    gasto.full_clean()
    gasto.save()

    # --------------------------------------
    # CREAR DISTRIBUCIONES
    # --------------------------------------

    guardar_distribuciones(gasto, validadas)

    return gasto


# ==========================================
# REEMPLAZAR DISTRIBUCIONES
# ==========================================

@transaction.atomic
def reemplazar_distribuciones_gasto(
    *,
    gasto_id: int,
    distribuciones: list[DistribucionGastoEntrada],
) -> GastoOperativo:

    validar_id(gasto_id, "ID del gasto")

    # Bloquea el gasto hasta terminar.
    # Evita dos actualizaciones simultáneas
    # a través de este servicio.

    gasto = (
        GastoOperativo.objects
        .select_for_update()
        .filter(pk=gasto_id)
        .first()
    )

    if gasto is None:
        raise ValidationError(
            "El gasto indicado no existe."
        )

    # Proteger compras colectivas conciliadas.
    from finanzas.models import CompraCabezasLote

    if CompraCabezasLote.objects.filter(
        gasto_origen_id=gasto_id
    ).exists():
        raise ValidationError(
            "Este gasto respalda una compra colectiva. "
            "No se pueden reemplazar sus distribuciones."
        )

    validadas, total_distribuido = (
        validar_distribuciones(distribuciones)
    )

    if total_distribuido > gasto.monto:
        raise ValidationError(
            "Las distribuciones superan "
            "el monto registrado del gasto."
        )

    comprobar_destinos_existentes(validadas)

    # Las operaciones siguientes son atómicas:
    # si falla la nueva distribución,
    # se restauran las anteriores.

    DistribucionGasto.objects.filter(
        gasto_id=gasto_id
    ).delete()

    guardar_distribuciones(gasto, validadas)

    return gasto


# ==========================================
# RESUMEN DEL GASTO
# ==========================================

def obtener_resumen_gasto(gasto_id: int):
    validar_id(gasto_id, "ID del gasto")

    gasto = GastoOperativo.objects.filter(
        pk=gasto_id
    ).first()

    if gasto is None:
        raise ValidationError(
            "El gasto indicado no existe."
        )

    resultado = (
        DistribucionGasto.objects
        .filter(gasto_id=gasto_id)
        .aggregate(
            total=Sum("monto_asignado")
        )
    )

    asignado = resultado["total"] or Decimal("0.00")

    return {
        "gasto_id": gasto.id,
        "monto_total": gasto.monto,
        "monto_asignado": asignado,
        "monto_sin_asignar": gasto.monto - asignado,
    }
