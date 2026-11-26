
from datetime import date
from decimal import Decimal

import strawberry
from strawberry.types import Info

from django.core.exceptions import (
    PermissionDenied,
    ValidationError,
)
from django.db import IntegrityError, transaction

from finanzas.models import (
    ProveedorGanado,
    CompraGanado,
)

from finanzas.services.compras_services import (
    DetalleCompraEntrada,
    registrar_compra_ganado,
)


# ==========================================
# SEGURIDAD ADMINISTRATIVA
# ==========================================

def exigir_administrador(info: Info) -> None:
    contexto = info.context

    if isinstance(contexto, dict):
        request = contexto.get("request")
    else:
        request = getattr(contexto, "request", None)

    usuario = getattr(request, "user", None)

    if (
        usuario is None
        or not usuario.is_authenticated
        or not usuario.is_active
        or not usuario.is_staff
    ):
        raise PermissionDenied(
            "Debes iniciar sesión como administrador."
        )


# ==========================================
# VALIDACIÓN DE IDENTIFICADORES
# ==========================================

def validar_id(valor: strawberry.ID) -> int:
    try:
        numero = int(str(valor))
    except (TypeError, ValueError):
        raise ValidationError(
            "El identificador no es válido."
        ) from None

    if numero <= 0:
        raise ValidationError(
            "El identificador debe ser positivo."
        )

    return numero


# ==========================================
# TIPOS GRAPHQL
# ==========================================

@strawberry.type
class ProveedorGanadoTipo:
    id: strawberry.ID
    nombre: str
    numero_documento: str | None
    telefono: str
    direccion: str
    activo: bool


@strawberry.type
class DetalleCompraGanadoTipo:
    id: strawberry.ID
    ganado_id: strawberry.ID
    precio_compra: str


@strawberry.type
class CompraGanadoTipo:
    id: strawberry.ID
    proveedor_id: strawberry.ID
    proveedor_nombre: str
    fecha_compra: date
    observaciones: str
    total: str
    detalles: list[DetalleCompraGanadoTipo]


# ==========================================
# TIPOS DE ENTRADA
# ==========================================

@strawberry.input
class NuevoProveedorGanadoInput:
    nombre: str
    numero_documento: str | None = None
    telefono: str = ""
    direccion: str = ""


@strawberry.input
class DetalleCompraGanadoInput:
    ganado_id: strawberry.ID
    precio_compra: str


@strawberry.input
class NuevaCompraGanadoInput:
    proveedor_id: strawberry.ID
    fecha_compra: date
    detalles: list[DetalleCompraGanadoInput]
    observaciones: str = ""


# ==========================================
# RESULTADOS
# ==========================================

@strawberry.type
class ResultadoProveedorGanado:
    exito: bool
    mensaje: str
    proveedor: ProveedorGanadoTipo | None


@strawberry.type
class ResultadoCompraGanado:
    exito: bool
    mensaje: str
    compra: CompraGanadoTipo | None


# ==========================================
# CONVERSIÓN DE MODELOS A GRAPHQL
# ==========================================

def convertir_proveedor(
    proveedor: ProveedorGanado,
) -> ProveedorGanadoTipo:
    return ProveedorGanadoTipo(
        id=strawberry.ID(str(proveedor.pk)),
        nombre=proveedor.nombre,
        numero_documento=proveedor.numero_documento,
        telefono=proveedor.telefono,
        direccion=proveedor.direccion,
        activo=proveedor.activo,
    )


def convertir_compra(
    compra: CompraGanado,
) -> CompraGanadoTipo:
    detalles_modelo = list(compra.detalles.all())

    detalles = [
        DetalleCompraGanadoTipo(
            id=strawberry.ID(str(detalle.pk)),
            ganado_id=strawberry.ID(
                str(detalle.ganado_id)
            ),
            precio_compra=str(detalle.precio_compra),
        )
        for detalle in detalles_modelo
    ]

    total = sum(
        (
            detalle.precio_compra
            for detalle in detalles_modelo
        ),
        Decimal("0.00"),
    )

    return CompraGanadoTipo(
        id=strawberry.ID(str(compra.pk)),
        proveedor_id=strawberry.ID(
            str(compra.proveedor_id)
        ),
        proveedor_nombre=compra.proveedor.nombre,
        fecha_compra=compra.fecha_compra,
        observaciones=compra.observaciones,
        total=f"{total:.2f}",
        detalles=detalles,
    )


# ==========================================
# CONSULTAS GRAPHQL DE FINANZAS
# ==========================================

@strawberry.type
class ConsultasFinanzas:

    @strawberry.field
    def proveedores_ganado(
        self,
        info: Info,
    ) -> list[ProveedorGanadoTipo]:

        exigir_administrador(info)

        proveedores = (
            ProveedorGanado.objects
            .all()
            .order_by("nombre", "id")
        )

        return [
            convertir_proveedor(proveedor)
            for proveedor in proveedores
        ]

    @strawberry.field
    def compras_ganado(
        self,
        info: Info,
    ) -> list[CompraGanadoTipo]:

        exigir_administrador(info)

        compras = (
            CompraGanado.objects
            .select_related("proveedor")
            .prefetch_related("detalles")
            .order_by("-fecha_compra", "-id")
        )

        return [
            convertir_compra(compra)
            for compra in compras
        ]


# ==========================================
# MUTACIONES GRAPHQL DE FINANZAS
# ==========================================

@strawberry.type
class MutacionesFinanzas:

    # --------------------------------------
    # REGISTRAR PROVEEDOR
    # --------------------------------------

    @strawberry.mutation
    def registrar_proveedor_ganado(
        self,
        info: Info,
        datos: NuevoProveedorGanadoInput,
    ) -> ResultadoProveedorGanado:

        exigir_administrador(info)

        try:
            with transaction.atomic():
                proveedor = ProveedorGanado(
                    nombre=datos.nombre.strip(),
                    numero_documento=(
                        datos.numero_documento.strip()
                        if datos.numero_documento
                        else None
                    ),
                    telefono=datos.telefono.strip(),
                    direccion=datos.direccion.strip(),
                    activo=True,
                )

                proveedor.full_clean()
                proveedor.save()

            return ResultadoProveedorGanado(
                exito=True,
                mensaje="Proveedor registrado correctamente.",
                proveedor=convertir_proveedor(proveedor),
            )

        except ValidationError as error:
            return ResultadoProveedorGanado(
                exito=False,
                mensaje="; ".join(error.messages),
                proveedor=None,
            )

        except IntegrityError:
            return ResultadoProveedorGanado(
                exito=False,
                mensaje=(
                    "No se pudo guardar el proveedor. "
                    "Verifica que el documento no esté repetido."
                ),
                proveedor=None,
            )

    # --------------------------------------
    # REGISTRAR COMPRA COMPLETA
    # --------------------------------------

    @strawberry.mutation
    def registrar_compra_ganado(
        self,
        info: Info,
        datos: NuevaCompraGanadoInput,
    ) -> ResultadoCompraGanado:

        exigir_administrador(info)

        try:
            proveedor_id = validar_id(
                datos.proveedor_id
            )

            detalles = [
                DetalleCompraEntrada(
                    ganado_id=validar_id(
                        detalle.ganado_id
                    ),
                    precio_compra=detalle.precio_compra,
                )
                for detalle in datos.detalles
            ]

            compra = registrar_compra_ganado(
                proveedor_id=proveedor_id,
                fecha_compra=datos.fecha_compra,
                detalles=detalles,
                observaciones=datos.observaciones,
            )

            compra = (
                CompraGanado.objects
                .select_related("proveedor")
                .prefetch_related("detalles")
                .get(pk=compra.pk)
            )

            return ResultadoCompraGanado(
                exito=True,
                mensaje="Compra registrada correctamente.",
                compra=convertir_compra(compra),
            )

        except ValidationError as error:
            return ResultadoCompraGanado(
                exito=False,
                mensaje="; ".join(error.messages),
                compra=None,
            )

        except IntegrityError:
            return ResultadoCompraGanado(
                exito=False,
                mensaje=(
                    "No se pudo registrar la compra. "
                    "Es posible que un animal ya tenga "
                    "una adquisición registrada."
                ),
                compra=None,
            )
