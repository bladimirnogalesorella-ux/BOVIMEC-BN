
from datetime import date
from decimal import Decimal

import strawberry
from strawberry.types import Info

from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction

from finanzas.graphql import (
    exigir_administrador,
    validar_id,
)

from finanzas.modelos_gastos import (
    CategoriaGasto,
    GastoOperativo,
)

from finanzas.services.adquisiciones_cabezas_services import (
    registrar_gasto_y_compra_cabezas,
)

from finanzas.services.gastos_services import (
    DistribucionGastoEntrada,
    registrar_gasto_operativo as crear_gasto_en_bd,
    reemplazar_distribuciones_gasto as actualizar_distribuciones_en_bd,
)


# ==========================================
# TIPOS GRAPHQL
# ==========================================

@strawberry.type
class CategoriaGastoTipo:
    id: strawberry.ID
    nombre: str
    descripcion: str
    activo: bool


@strawberry.type
class DistribucionGastoTipo:
    id: strawberry.ID
    ganado_id: strawberry.ID | None
    lote_id: strawberry.ID | None
    monto_asignado: str


@strawberry.type
class GastoOperativoTipo:
    id: strawberry.ID
    categoria_id: strawberry.ID
    categoria_nombre: str
    fecha_gasto: date
    concepto: str
    descripcion: str
    monto: str
    monto_asignado: str
    monto_sin_asignar: str
    distribuciones: list[DistribucionGastoTipo]


# ==========================================
# ENTRADAS GRAPHQL
# ==========================================

@strawberry.input
class NuevaCategoriaGastoInput:
    nombre: str
    descripcion: str = ""


@strawberry.input
class DistribucionGastoInput:
    monto_asignado: str
    ganado_id: strawberry.ID | None = None
    lote_id: strawberry.ID | None = None


@strawberry.input
class AdquisicionCabezasInput:
    lote_id: strawberry.ID
    tipo: str
    cantidad: int
    precio_unitario: str
    proveedor_id: strawberry.ID | None = None


@strawberry.input
class NuevoGastoOperativoInput:
    categoria_id: strawberry.ID
    fecha_gasto: date
    concepto: str
    monto: str
    distribuciones: list[DistribucionGastoInput]
    descripcion: str = ""
    adquisicion: AdquisicionCabezasInput | None = None


# ==========================================
# RESULTADOS DE MUTACIONES
# ==========================================

@strawberry.type
class ResultadoCategoriaGasto:
    exito: bool
    mensaje: str
    categoria: CategoriaGastoTipo | None


@strawberry.type
class ResultadoGastoOperativo:
    exito: bool
    mensaje: str
    gasto: GastoOperativoTipo | None


# ==========================================
# FUNCIONES DE CONVERSIÓN
# ==========================================

def convertir_categoria(
    categoria: CategoriaGasto,
) -> CategoriaGastoTipo:

    return CategoriaGastoTipo(
        id=strawberry.ID(str(categoria.pk)),
        nombre=categoria.nombre,
        descripcion=categoria.descripcion,
        activo=categoria.activo,
    )


def convertir_gasto(
    gasto: GastoOperativo,
) -> GastoOperativoTipo:

    distribuciones_modelo = list(
        gasto.distribuciones.all()
    )

    distribuciones = []

    total_asignado = Decimal("0.00")

    for distribucion in distribuciones_modelo:

        total_asignado += distribucion.monto_asignado

        distribuciones.append(
            DistribucionGastoTipo(
                id=strawberry.ID(
                    str(distribucion.pk)
                ),
                ganado_id=(
                    strawberry.ID(
                        str(distribucion.ganado_id)
                    )
                    if distribucion.ganado_id is not None
                    else None
                ),
                lote_id=(
                    strawberry.ID(
                        str(distribucion.lote_id)
                    )
                    if distribucion.lote_id is not None
                    else None
                ),
                monto_asignado=(
                    f"{distribucion.monto_asignado:.2f}"
                ),
            )
        )

    monto_sin_asignar = (
        gasto.monto - total_asignado
    )

    return GastoOperativoTipo(
        id=strawberry.ID(str(gasto.pk)),
        categoria_id=strawberry.ID(
            str(gasto.categoria_id)
        ),
        categoria_nombre=gasto.categoria.nombre,
        fecha_gasto=gasto.fecha_gasto,
        concepto=gasto.concepto,
        descripcion=gasto.descripcion,
        monto=f"{gasto.monto:.2f}",
        monto_asignado=f"{total_asignado:.2f}",
        monto_sin_asignar=f"{monto_sin_asignar:.2f}",
        distribuciones=distribuciones,
    )


def convertir_distribuciones_entrada(
    entradas: list[DistribucionGastoInput],
) -> list[DistribucionGastoEntrada]:

    resultado = []

    for entrada in entradas:

        ganado_id = (
            validar_id(entrada.ganado_id)
            if entrada.ganado_id is not None
            else None
        )

        lote_id = (
            validar_id(entrada.lote_id)
            if entrada.lote_id is not None
            else None
        )

        resultado.append(
            DistribucionGastoEntrada(
                ganado_id=ganado_id,
                lote_id=lote_id,
                monto_asignado=entrada.monto_asignado,
            )
        )

    return resultado


def recuperar_gasto(gasto_id: int):
    return (
        GastoOperativo.objects
        .select_related("categoria")
        .prefetch_related("distribuciones")
        .get(pk=gasto_id)
    )


def mensaje_validacion(error: ValidationError) -> str:
    return "; ".join(error.messages)


# ==========================================
# CONSULTAS GRAPHQL
# ==========================================

@strawberry.type
class ConsultasGastos:

    # --------------------------------------
    # LISTAR CATEGORÍAS
    # --------------------------------------

    @strawberry.field
    def categorias_gasto(
        self,
        info: Info,
    ) -> list[CategoriaGastoTipo]:

        exigir_administrador(info)

        categorias = (
            CategoriaGasto.objects
            .all()
            .order_by("nombre", "id")
        )

        return [
            convertir_categoria(categoria)
            for categoria in categorias
        ]

    # --------------------------------------
    # LISTAR GASTOS
    # --------------------------------------

    @strawberry.field
    def gastos_operativos(
        self,
        info: Info,
    ) -> list[GastoOperativoTipo]:

        exigir_administrador(info)

        gastos = (
            GastoOperativo.objects
            .select_related("categoria")
            .prefetch_related("distribuciones")
            .order_by("-fecha_gasto", "-id")
        )

        return [
            convertir_gasto(gasto)
            for gasto in gastos
        ]

    # --------------------------------------
    # CONSULTAR UN GASTO
    # --------------------------------------

    @strawberry.field
    def gasto_operativo(
        self,
        info: Info,
        gasto_id: strawberry.ID,
    ) -> GastoOperativoTipo | None:

        exigir_administrador(info)

        identificador = validar_id(gasto_id)

        gasto = (
            GastoOperativo.objects
            .select_related("categoria")
            .prefetch_related("distribuciones")
            .filter(pk=identificador)
            .first()
        )

        if gasto is None:
            return None

        return convertir_gasto(gasto)


# ==========================================
# MUTACIONES GRAPHQL
# ==========================================

@strawberry.type
class MutacionesGastos:

    # --------------------------------------
    # REGISTRAR CATEGORÍA
    # --------------------------------------

    @strawberry.mutation
    def registrar_categoria_gasto(
        self,
        info: Info,
        datos: NuevaCategoriaGastoInput,
    ) -> ResultadoCategoriaGasto:

        exigir_administrador(info)

        try:
            with transaction.atomic():
                categoria = CategoriaGasto(
                    nombre=datos.nombre.strip(),
                    descripcion=datos.descripcion.strip(),
                    activo=True,
                )

                categoria.full_clean()
                categoria.save()

            return ResultadoCategoriaGasto(
                exito=True,
                mensaje="Categoría registrada correctamente.",
                categoria=convertir_categoria(categoria),
            )

        except ValidationError as error:
            return ResultadoCategoriaGasto(
                exito=False,
                mensaje=mensaje_validacion(error),
                categoria=None,
            )

        except IntegrityError:
            return ResultadoCategoriaGasto(
                exito=False,
                mensaje=(
                    "No se pudo registrar la categoría. "
                    "Verifica que el nombre no esté repetido."
                ),
                categoria=None,
            )

    # --------------------------------------
    # REGISTRAR GASTO COMPLETO
    # --------------------------------------

    @strawberry.mutation
    def registrar_gasto_operativo(
        self,
        info: Info,
        datos: NuevoGastoOperativoInput,
    ) -> ResultadoGastoOperativo:

        exigir_administrador(info)

        try:
            distribuciones = (
                convertir_distribuciones_entrada(
                    datos.distribuciones
                )
            )

            categoria_id = validar_id(
                datos.categoria_id
            )

            if datos.adquisicion is None:
                gasto = crear_gasto_en_bd(
                    categoria_id=categoria_id,
                    fecha_gasto=datos.fecha_gasto,
                    concepto=datos.concepto,
                    monto=datos.monto,
                    descripcion=datos.descripcion,
                    distribuciones=distribuciones,
                )
            else:
                entrada = datos.adquisicion

                proveedor_id = (
                    validar_id(entrada.proveedor_id)
                    if entrada.proveedor_id is not None
                    else None
                )

                gasto, compra = (
                    registrar_gasto_y_compra_cabezas(
                        categoria_id=categoria_id,
                        fecha_gasto=datos.fecha_gasto,
                        concepto=datos.concepto,
                        monto=datos.monto,
                        descripcion=datos.descripcion,
                        distribuciones=distribuciones,
                        lote_id=validar_id(
                            entrada.lote_id
                        ),
                        tipo=entrada.tipo,
                        cantidad=entrada.cantidad,
                        precio_unitario=(
                            entrada.precio_unitario
                        ),
                        proveedor_id=proveedor_id,
                    )
                )

            gasto = recuperar_gasto(gasto.pk)

            return ResultadoGastoOperativo(
                exito=True,
                mensaje="Gasto registrado correctamente.",
                gasto=convertir_gasto(gasto),
            )

        except ValidationError as error:
            return ResultadoGastoOperativo(
                exito=False,
                mensaje=mensaje_validacion(error),
                gasto=None,
            )

        except IntegrityError:
            return ResultadoGastoOperativo(
                exito=False,
                mensaje="No se pudo guardar el gasto.",
                gasto=None,
            )

    # --------------------------------------
    # REEMPLAZAR DISTRIBUCIONES
    # --------------------------------------

    @strawberry.mutation
    def reemplazar_distribuciones_gasto(
        self,
        info: Info,
        gasto_id: strawberry.ID,
        distribuciones: list[DistribucionGastoInput],
    ) -> ResultadoGastoOperativo:

        exigir_administrador(info)

        try:
            identificador = validar_id(gasto_id)

            entradas = convertir_distribuciones_entrada(
                distribuciones
            )

            actualizar_distribuciones_en_bd(
                gasto_id=identificador,
                distribuciones=entradas,
            )

            gasto = recuperar_gasto(identificador)

            return ResultadoGastoOperativo(
                exito=True,
                mensaje=(
                    "Distribuciones actualizadas correctamente."
                ),
                gasto=convertir_gasto(gasto),
            )

        except ValidationError as error:
            return ResultadoGastoOperativo(
                exito=False,
                mensaje=mensaje_validacion(error),
                gasto=None,
            )

        except IntegrityError:
            return ResultadoGastoOperativo(
                exito=False,
                mensaje=(
                    "No se pudieron actualizar "
                    "las distribuciones."
                ),
                gasto=None,
            )
