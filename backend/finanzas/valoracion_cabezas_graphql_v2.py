
from decimal import Decimal

import strawberry
from graphql import GraphQLError
from strawberry.types import Info

from autenticacion.permissions import verificar_administrador
from finanzas.models import CompraCabezasLote
from ganado.models import Lote, MovimientoCabezasLote


@strawberry.type
class ValoracionCabezasLoteV2Tipo:
    compras_registradas: int
    cabezas_compradas: int
    compra_total: str

    cabezas_iniciales: int
    cabezas_vendidas: int
    cabezas_baja: int
    cabezas_restantes: int

    precio_unitario_uniforme: str | None
    costo_vendidos_estimado: str | None
    costo_bajas_estimado: str | None
    valor_inventario_estimado: str | None

    conciliado: bool
    observacion: str


@strawberry.type
class ConsultasValoracionCabezasV2:

    @strawberry.field
    def valoracion_cabezas_lote_v2(
        self,
        info: Info,
        lote_id: strawberry.ID,
    ) -> ValoracionCabezasLoteV2Tipo:

        verificar_administrador(info)

        try:
            pk = int(str(lote_id))

            if pk <= 0:
                raise ValueError

        except (ValueError, TypeError):
            raise GraphQLError(
                "Identificador de lote inválido."
            )

        lote = Lote.objects.filter(
            pk=pk
        ).first()

        if lote is None:
            raise GraphQLError(
                "El lote no existe."
            )

        compras = list(
            CompraCabezasLote.objects
            .filter(lote_id=pk)
            .order_by("fecha_compra", "id")
        )

        movimientos = list(
            MovimientoCabezasLote.objects
            .filter(lote_id=pk)
            .select_related("venta")
            .order_by("fecha", "id")
        )

        cantidad_comprada = sum(
            compra.cantidad
            for compra in compras
        )

        total_compra = sum(
            (
                compra.precio_unitario
                * compra.cantidad
                for compra in compras
            ),
            Decimal("0.00"),
        )

        ventas_validas = [
            movimiento
            for movimiento in movimientos
            if (
                movimiento.tipo == "VENTA"
                and movimiento.venta_id is not None
                and movimiento.venta.estado == "CONFIRMADA"
            )
        ]

        ventas_invalidas = any(
            movimiento.tipo == "VENTA"
            and (
                movimiento.venta_id is None
                or movimiento.venta.estado != "CONFIRMADA"
            )
            for movimiento in movimientos
        )

        bajas = [
            movimiento
            for movimiento in movimientos
            if movimiento.tipo == "BAJA"
        ]

        otros_movimientos = any(
            movimiento.tipo not in (
                "VENTA",
                "BAJA",
            )
            for movimiento in movimientos
        )

        vendidos = sum(
            movimiento.cantidad
            for movimiento in ventas_validas
        )

        dados_baja = sum(
            movimiento.cantidad
            for movimiento in bajas
        )

        # Las compras INICIALES respaldan
        # las cabezas con las que comenzó el lote.
        # Las ADICIONALES aumentan las existencias.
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

        restantes = (
            lote.cantidad_inicial
            + compras_adicionales
            - vendidos
            - dados_baja
        )

        precios = {
            compra.precio_unitario
            for compra in compras
        }

        # La totalidad del costo inicial debe
        # estar respaldada por compras INICIALES.
        # Las compras ADICIONALES se verifican
        # por separado para no duplicar cabezas.
        cantidades_coinciden = (
            bool(compras)
            and compras_iniciales == lote.cantidad_inicial
            and cantidad_comprada == (
                compras_iniciales
                + compras_adicionales
            )
            and all(
                compra.cantidad > 0
                for compra in compras
            )
            and restantes >= 0
            and not ventas_invalidas
            and not otros_movimientos
        )

        # La valoracion requiere que las cabezas
        # iniciales tengan su costo respaldado.
        #
        # Los precios diferentes no impiden
        # calcular un costo promedio ponderado.
        costo_uniforme = (
            cantidades_coinciden
            and len(precios) == 1
        )

        costo_calculable = (
            cantidades_coinciden
            and cantidad_comprada > 0
        )

        unitario = (
            total_compra / Decimal(cantidad_comprada)
            if costo_calculable
            else None
        )

        costo_vendidos = (
            unitario * vendidos
            if unitario is not None
            else None
        )

        costo_bajas = (
            unitario * dados_baja
            if unitario is not None
            else None
        )

        inventario = (
            unitario * restantes
            if unitario is not None
            else None
        )

        conciliado = (
            unitario is not None
            and (
                costo_vendidos
                + costo_bajas
                + inventario
            ) - total_compra <= Decimal("0.01")
            and (
                costo_vendidos
                + costo_bajas
                + inventario
                - total_compra
            ) >= Decimal("-0.01")
        )

        if not compras:
            observacion = (
                "No existen compras colectivas "
                "registradas para este lote."
            )

        elif not cantidades_coinciden:
            observacion = (
                "Las compras y movimientos no están "
                "conciliados. No se calcula el inventario."
            )

        elif not conciliado:
            observacion = (
                "El costo de compra no coincide "
                "con su distribución."
            )

        elif not costo_uniforme:
            observacion = (
                "Valoración estimada al costo promedio "
                "ponderado de las adquisiciones. "
                "No representa precio de mercado."
            )

        else:
            observacion = (
                "Valoración estimada al costo histórico "
                "uniforme. No representa precio de "
                "mercado ni utilidad neta."
            )

        return ValoracionCabezasLoteV2Tipo(
            compras_registradas=len(compras),
            cabezas_compradas=cantidad_comprada,
            compra_total=str(total_compra),

            cabezas_iniciales=lote.cantidad_inicial,
            cabezas_vendidas=vendidos,
            cabezas_baja=dados_baja,
            cabezas_restantes=restantes,

            precio_unitario_uniforme=(
                str(next(iter(precios)))
                if costo_uniforme
                else None
            ),
            costo_vendidos_estimado=(
                str(costo_vendidos)
                if costo_vendidos is not None
                else None
            ),
            costo_bajas_estimado=(
                str(costo_bajas)
                if costo_bajas is not None
                else None
            ),
            valor_inventario_estimado=(
                str(inventario)
                if inventario is not None
                else None
            ),

            conciliado=conciliado,
            observacion=observacion,
        )
