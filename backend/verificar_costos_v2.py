
from datetime import date
from decimal import Decimal

from django.apps import apps
from django.db.models import Sum
from django.utils import timezone


HOY = timezone.localdate()
INICIO = date(HOY.year, HOY.month, 1)
CERO = Decimal("0.00")


def modelo(app, nombre):
    try:
        return apps.get_model(app, nombre)
    except LookupError:
        return None


def campos(modelo_django):
    return {
        campo.name
        for campo in modelo_django._meta.fields
    }


def total(consulta, campo):
    resultado = consulta.aggregate(
        total=Sum(campo)
    )["total"]

    return resultado or CERO


def mostrar_modelo(app, nombre):
    clase = modelo(app, nombre)

    print(f"\nMODELO: {app}.{nombre}")

    if clase is None:
        print("NO EXISTE")
        return None

    print("TABLA:", clase._meta.db_table)
    print("CAMPOS:")

    for campo in clase._meta.fields:
        print(
            f"  {campo.name}: "
            f"{campo.get_internal_type()}"
        )

    print("REGISTROS:", clase.objects.count())

    return clase


print("=" * 65)
print("BOVIMEC-V2 - CONCILIACION DE COSTOS")
print("=" * 65)

print("PERIODO:", INICIO, "hasta", HOY)

# ==================================================
# 1. ALIMENTACION
# ==================================================

print("\n" + "=" * 65)
print("1. ALIMENTACION")
print("=" * 65)

alimento = mostrar_modelo(
    "alimentacion",
    "Alimento",
)

entrada = mostrar_modelo(
    "alimentacion",
    "EntradaAlimento",
)

consumo = mostrar_modelo(
    "alimentacion",
    "ConsumoAlimento",
)

if consumo is not None:

    disponibles = campos(consumo)

    if {
        "lote",
        "cantidad_kg",
    }.issubset(disponibles):

        consumos = consumo.objects.all()

        if "fecha" in disponibles:
            consumos = consumos.filter(
                fecha__range=(INICIO, HOY)
            )

        filas = (
            consumos
            .values("lote_id")
            .annotate(
                cantidad=Sum("cantidad_kg")
            )
            .order_by("lote_id")
        )

        print("\nCONSUMO POR LOTE (KG):")

        for fila in filas:
            print(
                "LOTE:",
                fila["lote_id"],
                "| KG:",
                fila["cantidad"],
            )

    monetarios = [
        campo
        for campo in disponibles
        if (
            "precio" in campo.lower()
            or "costo" in campo.lower()
            or "monto" in campo.lower()
        )
    ]

    print(
        "\nCAMPOS MONETARIOS EN CONSUMO:",
        monetarios or "NINGUNO",
    )

# ==================================================
# 2. TRANSPORTE
# ==================================================

print("\n" + "=" * 65)
print("2. TRANSPORTE")
print("=" * 65)

transporte = mostrar_modelo(
    "logistica",
    "Transporte",
)

asignacion = mostrar_modelo(
    "logistica",
    "TransporteGanado",
)

costo_transporte = mostrar_modelo(
    "logistica",
    "CostoTransporte",
)

if (
    transporte is not None
    and costo_transporte is not None
    and "monto" in campos(costo_transporte)
):

    gastos_transporte = (
        costo_transporte.objects.all()
    )

    if "fecha" in campos(transporte):

        campo_fecha = transporte._meta.get_field(
            "fecha"
        )

        if (
            campo_fecha.get_internal_type()
            == "DateTimeField"
        ):
            filtro = (
                "transporte__fecha__date__range"
            )
        else:
            filtro = "transporte__fecha__range"

        gastos_transporte = (
            gastos_transporte.filter(
                **{
                    filtro: (INICIO, HOY)
                }
            )
        )

    print(
        "\nCOSTO TOTAL DE TRANSPORTE:",
        "Bs",
        total(gastos_transporte, "monto"),
    )

    print(
        "NOTA: Es un total de transporte, "
        "no una distribucion entre lotes."
    )

# ==================================================
# 3. GASTOS OPERATIVOS
# ==================================================

print("\n" + "=" * 65)
print("3. GASTOS OPERATIVOS")
print("=" * 65)

Gasto = mostrar_modelo(
    "finanzas",
    "GastoOperativo",
)

Distribucion = mostrar_modelo(
    "finanzas",
    "DistribucionGasto",
)

if (
    Gasto is not None
    and Distribucion is not None
):

    gastos_periodo = Gasto.objects.filter(
        fecha_gasto__range=(INICIO, HOY)
    )

    distribuciones = (
        Distribucion.objects
        .filter(
            gasto__fecha_gasto__range=(
                INICIO,
                HOY,
            )
        )
    )

    asignados_lote = distribuciones.filter(
        lote__isnull=False
    )

    asignados_animal = distribuciones.filter(
        lote__isnull=True,
        ganado__isnull=False,
    )

    print(
        "\nTOTAL GASTOS REGISTRADOS:",
        "Bs",
        total(gastos_periodo, "monto"),
    )

    print(
        "ASIGNADO EXPLICITAMENTE A LOTES:",
        "Bs",
        total(
            asignados_lote,
            "monto_asignado",
        ),
    )

    print(
        "ASIGNADO SOLO A ANIMALES:",
        "Bs",
        total(
            asignados_animal,
            "monto_asignado",
        ),
    )

    print(
        "SIN DESTINO:",
        distribuciones.filter(
            lote__isnull=True,
            ganado__isnull=True,
        ).count(),
    )

    print(
        "AMBOS DESTINOS:",
        distribuciones.filter(
            lote__isnull=False,
            ganado__isnull=False,
        ).count(),
    )

    # Revisar las distribuciones por gasto.
    asignaciones = {
        fila["gasto_id"]: fila["total"]
        for fila in (
            distribuciones
            .values("gasto_id")
            .annotate(
                total=Sum("monto_asignado")
            )
        )
    }

    sin_asignar = 0
    sobreasignados = 0
    diferencia_pendiente = CERO

    for gasto in gastos_periodo:

        asignado = asignaciones.get(
            gasto.pk,
            CERO,
        )

        if asignado < gasto.monto:
            sin_asignar += 1
            diferencia_pendiente += (
                gasto.monto - asignado
            )

        elif asignado > gasto.monto:
            sobreasignados += 1

    print(
        "\nGASTOS CON ASIGNACION INCOMPLETA:",
        sin_asignar,
    )

    print(
        "MONTO PENDIENTE DE ASIGNAR:",
        "Bs",
        diferencia_pendiente,
    )

    print(
        "GASTOS SOBREASIGNADOS:",
        sobreasignados,
    )

# ==================================================
# 4. COSTOS CALCULADOS POR LOTE
# ==================================================

print("\n" + "=" * 65)
print("4. CONCILIACION POR LOTE")
print("=" * 65)

Lote = modelo("ganado", "Lote")

try:
    from finanzas.costos_lote_v2 import (
        calcular_costos_lote,
    )
except ImportError as error:
    calcular_costos_lote = None
    print("ERROR IMPORTACION:", error)

if Lote is not None and calcular_costos_lote:

    for lote in Lote.objects.order_by("id"):

        print(
            "\nLOTE:",
            lote.codigo,
            "-",
            lote.nombre,
        )

        try:
            costos = calcular_costos_lote(
                lote_id=lote.pk,
                fecha_inicio=INICIO,
                fecha_fin=HOY,
            )

            print(
                "DIRECTOS:",
                "Bs",
                costos.directos,
            )

            print(
                "POR ANIMAL:",
                "Bs",
                costos.por_animal,
            )

            print(
                "TOTAL CONCILIADO:",
                "Bs",
                costos.total,
            )

        except Exception as error:
            print(
                "ERROR CALCULANDO:",
                error,
            )

print("\n" + "=" * 65)
print("VERIFICACION TERMINADA")
print("=" * 65)
