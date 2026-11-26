
from datetime import date, datetime, time
from decimal import Decimal, ROUND_HALF_UP
from zoneinfo import ZoneInfo

import strawberry

from django.db.models import Sum
from django.utils import timezone
from graphql import GraphQLError
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador

from comercial.models import (
    CobroDetalleVenta,
    CobroVentaCabezas,
    Venta,
)

from comercial.cobros_lote_graphql_v2 import (
    detalles_confirmados_del_lote,
)

from finanzas.models import (
    DetalleCompraGanado,
    DistribucionGasto,
    GastoOperativo,
    IngresoAdicionalLote,
)

from finanzas.models_compra_cabezas_v2 import (
    CompraCabezasLote,
)

from finanzas.costos_lote_v2 import calcular_costos_lote

from ganado.models import (
    Lote,
    MovimientoCabezasLote,
)


# =====================================================
# CONSTANTES
# =====================================================

CERO = Decimal("0.00")
DOS = Decimal("0.01")


# =====================================================
# FUNCIONES AUXILIARES
# =====================================================

def formato(valor):
    """Convierte un importe a texto con dos decimales."""
    return str(
        Decimal(valor).quantize(
            DOS,
            rounding=ROUND_HALF_UP,
        )
    )


def suma_campo(queryset, nombre):
    """Suma un campo del queryset sin devolver None."""
    resultado = queryset.aggregate(
        total=Sum(nombre)
    )

    return resultado["total"] or CERO


def obtener_id_venta_colectiva(movimiento):
    """
    Obtiene el identificador de la venta vinculada.

    Django genera venta_id para la relacion,
    aunque Pylance no siempre lo reconoce.
    """
    venta_id = getattr(
        movimiento,
        "venta_id",
        None,
    )

    if venta_id is None:
        raise GraphQLError(
            "Existe un movimiento de venta colectiva "
            "sin una venta vinculada."
        )

    return venta_id


def obtener_total_venta_colectiva(movimiento):
    """
    Recupera el importe de una venta colectiva.

    Se comprueba expresamente la relacion
    antes de acceder al importe.
    """
    venta = movimiento.venta

    if venta is None:
        raise GraphQLError(
            "La venta colectiva no tiene "
            "un registro de venta asociado."
        )

    return venta.total


def obtener_id_gasto_origen(compra):
    """
    Obtiene el gasto asociado a una adquisicion.

    gasto_origen_id es generado por Django
    para la relacion del modelo.
    """
    return getattr(
        compra,
        "gasto_origen_id",
        None,
    )


# =====================================================
# TIPO GRAPHQL: BALANCE ECONOMICO
# =====================================================

@strawberry.type
class BalanceEconomicoLoteV2:

    gastos_directos_periodo: str
    gastos_animales_periodo: str

    ventas_periodo: str
    cobros_periodo: str
    gastos_periodo: str

    flujo_operativo_parcial: str
    saldo_pendiente_actual: str

    animales_vendidos_periodo: int

    costo_compra_vendidos: str
    animales_sin_costo_compra: int

    margen_estimado_periodo: str | None

    compras_colectivas_periodo: str
    costo_bajas_periodo: str

    valor_inventario_colectivo_actual: str | None


# =====================================================
# CONSULTAS GRAPHQL
# =====================================================

@strawberry.type
class BalanceGeneralInicioV2:
    ventas_confirmadas: str
    cobros: str
    ingresos_adicionales: str
    gastos_operativos: str
    resultado_parcial: str


@strawberry.type
class ConsultasBalanceLoteV2:

    @strawberry.field
    def balance_general_inicio_v2(self, info: Info) -> BalanceGeneralInicioV2:
        verificar_administrador(info)

        zona = ZoneInfo("America/La_Paz")
        ahora = timezone.now()
        hoy = timezone.localdate(ahora, zona)
        inicio = hoy.replace(day=1)
        inicio_ventas = datetime.combine(inicio, time.min, tzinfo=zona)

        ventas = suma_campo(
            Venta.objects.filter(
                estado="CONFIRMADA",
                fecha__range=(inicio_ventas, ahora),
            ),
            "total",
        )
        cobros_individuales = suma_campo(
            CobroDetalleVenta.objects.filter(
                detalle_venta__venta__estado="CONFIRMADA",
                fecha_cobro__range=(inicio, hoy),
            ),
            "monto",
        )
        cobros_colectivos = suma_campo(
            CobroVentaCabezas.objects.filter(
                venta__estado="CONFIRMADA",
                fecha__range=(inicio, hoy),
            ),
            "monto",
        )
        gastos = suma_campo(
            GastoOperativo.objects.filter(
                fecha_gasto__range=(inicio, hoy),
                compra_colectiva_reclasificada__isnull=True,
            ),
            "monto",
        )
        ingresos = IngresoAdicionalLote.objects.filter(
            fecha__range=(inicio, hoy),
        ).only("cantidad", "precio_unitario")
        adicionales = sum((ingreso.total for ingreso in ingresos.iterator()), CERO)

        return BalanceGeneralInicioV2(
            ventas_confirmadas=formato(ventas),
            cobros=formato(cobros_individuales + cobros_colectivos),
            ingresos_adicionales=formato(adicionales),
            gastos_operativos=formato(gastos),
            resultado_parcial=formato(ventas + adicionales - gastos),
        )

    @strawberry.field
    def balance_economico_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
        fecha_inicio: date,
        fecha_fin: date,
    ) -> BalanceEconomicoLoteV2:

        # ===========================================
        # 1. AUTORIZACION Y VALIDACIONES
        # ===========================================

        verificar_administrador(info)

        try:
            pk_lote = int(str(lote_id))
        except (TypeError, ValueError):
            raise GraphQLError(
                "Identificador de lote inválido."
            )

        if pk_lote <= 0:
            raise GraphQLError(
                "Identificador de lote inválido."
            )

        lote = Lote.objects.filter(
            pk=pk_lote
        ).first()

        if lote is None:
            raise GraphQLError(
                "El lote no existe."
            )

        if (
            fecha_inicio > fecha_fin
            or fecha_fin > timezone.localdate()
        ):
            raise GraphQLError(
                "Intervalo de fechas inválido."
            )

        # ===========================================
        # 2. VENTAS INDIVIDUALES
        # ===========================================

        detalles = list(
            detalles_confirmados_del_lote(
                pk_lote
            )
        )

        detalles_periodo = [
            detalle
            for detalle in detalles
            if (
                fecha_inicio
                <= timezone.localtime(
                    detalle.venta.fecha
                ).date()
                <= fecha_fin
            )
        ]

        ids_detalles = [
            detalle.pk
            for detalle in detalles
        ]

        ventas_ind = sum(
            (
                detalle.precio_venta
                for detalle in detalles_periodo
            ),
            CERO,
        )

        historico_ind = sum(
            (
                detalle.precio_venta
                for detalle in detalles
            ),
            CERO,
        )

        # Cobros de ventas individuales
        # correspondientes al periodo.

        cobros_ind = suma_campo(
            CobroDetalleVenta.objects.filter(
                detalle_venta_id__in=ids_detalles,
                fecha_cobro__range=(
                    fecha_inicio,
                    fecha_fin,
                ),
            ),
            "monto",
        )

        # Cobros historicos de las ventas
        # individuales del lote.

        cobros_ind_total = suma_campo(
            CobroDetalleVenta.objects.filter(
                detalle_venta_id__in=ids_detalles,
            ),
            "monto",
        )

        # ===========================================
        # 3. VENTAS COLECTIVAS CONFIRMADAS
        # ===========================================

        movimientos = list(
            MovimientoCabezasLote.objects.filter(
                lote_id=pk_lote,
                tipo="VENTA",
                venta__estado="CONFIRMADA",
            ).select_related(
                "venta"
            )
        )

        ids_individuales = {
            detalle.venta_id
            for detalle in detalles
        }

        # CORRECCION PYLANCE:
        # Comprobar venta_id antes de utilizarlo.

        ids_colectivas = [
            obtener_id_venta_colectiva(
                movimiento
            )
            for movimiento in movimientos
        ]

        # Evitar que una misma venta colectiva
        # se cuente mas de una vez.

        if len(ids_colectivas) != len(
            set(ids_colectivas)
        ):
            raise GraphQLError(
                "Existen múltiples movimientos "
                "para una misma venta colectiva."
            )

        # Evitar doble conteo entre ventas
        # individuales y colectivas.

        if ids_individuales.intersection(
            ids_colectivas
        ):
            raise GraphQLError(
                "Una venta aparece como individual "
                "y colectiva al mismo tiempo."
            )

        movimientos_periodo = [
            movimiento
            for movimiento in movimientos
            if (
                fecha_inicio
                <= movimiento.fecha
                <= fecha_fin
            )
        ]

        # CORRECCION PYLANCE:
        # No acceder directamente a
        # movimiento.venta.total sin validar.

        ventas_cabezas = sum(
            (
                obtener_total_venta_colectiva(
                    movimiento
                )
                for movimiento in movimientos_periodo
            ),
            CERO,
        )

        historico_cabezas = sum(
            (
                obtener_total_venta_colectiva(
                    movimiento
                )
                for movimiento in movimientos
            ),
            CERO,
        )

        # Cobros colectivos del periodo.

        cobros_cabezas = suma_campo(
            CobroVentaCabezas.objects.filter(
                venta_id__in=ids_colectivas,
                fecha__range=(
                    fecha_inicio,
                    fecha_fin,
                ),
            ),
            "monto",
        )

        # Cobros colectivos historicos.

        cobros_cabezas_total = suma_campo(
            CobroVentaCabezas.objects.filter(
                venta_id__in=ids_colectivas,
            ),
            "monto",
        )

        # ===========================================
        # 4. INGRESOS Y SALDOS
        # ===========================================

        ventas = (
            ventas_ind
            + ventas_cabezas
        )

        cobros = (
            cobros_ind
            + cobros_cabezas
        )

        pendiente = (
            historico_ind
            + historico_cabezas
            - cobros_ind_total
            - cobros_cabezas_total
        )

        vendidos_cabezas = sum(
            movimiento.cantidad
            for movimiento in movimientos_periodo
        )

        vendidos = (
            len(detalles_periodo)
            + vendidos_cabezas
        )

        # ===========================================
        # 5. COMPRAS COLECTIVAS
        # ===========================================

        compras = list(
            CompraCabezasLote.objects.filter(
                lote_id=pk_lote
            )
        )

        compras_periodo = [
            compra
            for compra in compras
            if (
                fecha_inicio
                <= compra.fecha_compra
                <= fecha_fin
            )
        ]

        suma_compras_periodo = sum(
            (
                compra.total
                for compra in compras_periodo
            ),
            CERO,
        )

        compras_iniciales = sum(
            compra.cantidad
            for compra in compras
            if compra.tipo == "INICIAL"
        )

        compras_adicionales = sum(
            compra.cantidad
            for compra in compras
            if compra.tipo == "ADICIONAL"
        )

        cantidad_comprada = sum(
            compra.cantidad
            for compra in compras
        )

        valor_comprado = sum(
            (
                compra.total
                for compra in compras
            ),
            CERO,
        )

        # ===========================================
        # 6. GASTOS OPERATIVOS
        # ===========================================

        desglose = calcular_costos_lote(
            lote_id=pk_lote,
            fecha_inicio=fecha_inicio,
            fecha_fin=fecha_fin,
        )

        # CORRECCION PYLANCE:
        # Obtener los identificadores mediante
        # un acceso compatible con Django.

        ids_gastos = []

        for compra in compras:
            gasto_id = obtener_id_gasto_origen(
                compra
            )

            if gasto_id is not None:
                ids_gastos.append(gasto_id)

        # Las adquisiciones vinculadas ya
        # representan compras de ganado.
        # Sus gastos asociados no deben
        # contarse otra vez como gasto operativo.

        distribuciones = (
            DistribucionGasto.objects.filter(
                lote_id=pk_lote,
                gasto_id__in=ids_gastos,
                gasto__fecha_gasto__range=(
                    fecha_inicio,
                    fecha_fin,
                ),
            )
        )

        descontar_directos = suma_campo(
            distribuciones.filter(
                ganado__isnull=True,
            ),
            "monto_asignado",
        )

        descontar_animales = suma_campo(
            distribuciones.filter(
                ganado__isnull=False,
            ),
            "monto_asignado",
        )

        directos = (
            desglose.directos
            - descontar_directos
        )

        por_animal = (
            desglose.por_animal
            - descontar_animales
        )

        gastos = (
            directos
            + por_animal
        )

        if min(
            directos,
            por_animal,
            gastos,
        ) < CERO:
            raise GraphQLError(
                "Los gastos reclasificados superan "
                "los gastos operativos calculados."
            )

        # ===========================================
        # 7. COSTO DE VENTAS INDIVIDUALES
        # ===========================================

        ids_ganados = [
            detalle.ganado_id
            for detalle in detalles_periodo
        ]

        compras_individuales = dict(
            DetalleCompraGanado.objects.filter(
                ganado_id__in=ids_ganados,
            ).values_list(
                "ganado_id",
                "precio_compra",
            )
        )

        costo_individual = CERO
        sin_costo_individual = 0

        for detalle in detalles_periodo:

            costo = compras_individuales.get(
                detalle.ganado_id
            )

            if costo is None:
                sin_costo_individual += 1
            else:
                costo_individual += costo

        # ===========================================
        # 8. EXISTENCIAS FISICAS COLECTIVAS
        # ===========================================

        # El ganado inicial ya forma parte
        # de lote.cantidad_inicial.
        #
        # Las compras INICIALES respaldan
        # su costo, pero no agregan cabezas.
        #
        # Las compras ADICIONALES
        # incrementan las existencias.

        ventas_historicas_cabezas = sum(
            movimiento.cantidad
            for movimiento in movimientos
        )

        bajas_historicas_cabezas = suma_campo(
            MovimientoCabezasLote.objects.filter(
                lote_id=pk_lote,
                tipo="BAJA",
            ),
            "cantidad",
        )

        bajas_periodo_cabezas = suma_campo(
            MovimientoCabezasLote.objects.filter(
                lote_id=pk_lote,
                tipo="BAJA",
                fecha__range=(
                    fecha_inicio,
                    fecha_fin,
                ),
            ),
            "cantidad",
        )

        cabezas_disponibles_historicas = (
            lote.cantidad_inicial
            + compras_adicionales
        )

        cabezas_restantes = (
            cabezas_disponibles_historicas
            - ventas_historicas_cabezas
            - bajas_historicas_cabezas
        )

        if cabezas_restantes < 0:
            raise GraphQLError(
                "Las ventas y bajas superan las "
                "existencias físicas del lote. "
                "Conciliá el inventario."
            )

        # ===========================================
        # 9. VALORACION DEL GANADO COLECTIVO
        # ===========================================

        costos_iniciales_completos = (
            compras_iniciales
            == lote.cantidad_inicial
        )

        costos_colectivos_validos = (
            cantidad_comprada > 0
            and costos_iniciales_completos
            and cantidad_comprada == (
                compras_iniciales
                + compras_adicionales
            )
        )

        costo_unitario = None

        if costos_colectivos_validos:

            # Costo promedio ponderado de
            # las adquisiciones registradas.

            costo_unitario = (
                valor_comprado
                / Decimal(cantidad_comprada)
            )

        if costo_unitario is None:

            sin_costo_cabezas = (
                vendidos_cabezas
            )

            costo_cabezas_vendidas = CERO
            costo_bajas = CERO
            valor_restante = None

        else:

            sin_costo_cabezas = 0

            costo_cabezas_vendidas = (
                costo_unitario
                * vendidos_cabezas
            )

            costo_bajas = (
                costo_unitario
                * bajas_periodo_cabezas
            )

            valor_restante = (
                costo_unitario
                * cabezas_restantes
            )

        # ===========================================
        # 10. MARGEN ECONOMICO ESTIMADO
        # ===========================================

        faltantes = (
            sin_costo_individual
            + sin_costo_cabezas
        )

        costo_compra = (
            costo_individual
            + costo_cabezas_vendidas
        )

        margen = None

        # Mantener la correccion financiera
        # aprobada en el PASO 69.
        #
        # No se debe presentar una ganancia
        # calculada cuando faltan costos
        # iniciales del ganado.

        costo_inicial_pendiente = (
            lote.cantidad_inicial > 0
            and not costos_iniciales_completos
        )

        costos_ventas_completos = (
            faltantes == 0
        )

        costos_bajas_completos = (
            costo_unitario is not None
            or bajas_periodo_cabezas == 0
        )

        if (
            costos_ventas_completos
            and costos_bajas_completos
            and not costo_inicial_pendiente
        ):

            margen = (
                ventas
                - costo_compra
                - costo_bajas
                - gastos
            )

        # ===========================================
        # 11. RESPUESTA GRAPHQL
        # ===========================================

        return BalanceEconomicoLoteV2(

            gastos_directos_periodo=formato(
                directos
            ),

            gastos_animales_periodo=formato(
                por_animal
            ),

            ventas_periodo=formato(
                ventas
            ),

            cobros_periodo=formato(
                cobros
            ),

            gastos_periodo=formato(
                gastos
            ),

            # Indicador parcial historico:
            # cobros menos egresos registrados.
            #
            # No equivale a utilidad neta
            # ni a flujo de caja auditado.

            flujo_operativo_parcial=formato(
                cobros - desglose.total
            ),

            saldo_pendiente_actual=formato(
                pendiente
            ),

            animales_vendidos_periodo=vendidos,

            costo_compra_vendidos=formato(
                costo_compra
            ),

            animales_sin_costo_compra=faltantes,

            margen_estimado_periodo=(
                formato(margen)
                if margen is not None
                else None
            ),

            compras_colectivas_periodo=formato(
                suma_compras_periodo
            ),

            costo_bajas_periodo=formato(
                costo_bajas
            ),

            valor_inventario_colectivo_actual=(
                formato(valor_restante)
                if valor_restante is not None
                else None
            ),
        )
