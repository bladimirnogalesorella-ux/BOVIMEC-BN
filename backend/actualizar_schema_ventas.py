
from pathlib import Path
import ast

RUTA = Path("config/schema.py")
RESPALDO = Path("config/schema_respaldo_ventas.txt")


def insertar_antes(texto, marcador, contenido):
    cantidad = texto.count(marcador)

    if cantidad != 1:
        raise RuntimeError(
            f"Se encontró el marcador {cantidad} veces:\n"
            f"{marcador}"
        )

    return texto.replace(
        marcador,
        contenido + marcador,
        1,
    )


def actualizar():
    if not RUTA.exists():
        raise RuntimeError(
            "No existe config/schema.py. "
            "Ejecuta desde la carpeta backend."
        )

    original = RUTA.read_text(encoding="utf-8")

    if "class VentaAdministrativaType:" in original:
        raise RuntimeError(
            "El módulo de Ventas ya está agregado."
        )

    if RESPALDO.exists():
        raise RuntimeError(
            "Ya existe el respaldo de Ventas. "
            "No se sobrescribirá."
        )

    codigo = original

    # ======================================
    # 1. IMPORTACIONES
    # ======================================

    codigo = insertar_antes(
        codigo,
        "from compradores.models import Comprador",
        """from comercial.models import DetalleVenta

from comercial.ventas_services import (
    registrar_venta_pendiente as servicio_registrar_venta,
    confirmar_venta as servicio_confirmar_venta,
    cancelar_venta_pendiente as servicio_cancelar_venta,
)

""",
    )

    # ======================================
    # 2. TIPOS GRAPHQL
    # ======================================

    codigo = insertar_antes(
        codigo,
        "@strawberry.type\nclass MovimientoLoteType:",
        """# ==========================================
# BOVIMEC - VENTAS ADMINISTRATIVAS
# ==========================================

@strawberry.type
class VentaAdministrativaType:
    id: strawberry.ID
    numero_venta: str
    comprador: CompradorAdministrativoType
    fecha: datetime
    total: str
    estado: str
    observacion: str
    total_animales: int


@strawberry.type
class AnimalVendidoType:
    id: strawberry.ID
    codigo: str
    nombre_identificador: str
    raza: str
    precio_venta: str
    estado: str


@strawberry.type
class DetalleVentaAdministrativaType:
    venta: VentaAdministrativaType
    animales: List[AnimalVendidoType]


""",
    )

    # ======================================
    # 3. CONVERTIDORES
    # ======================================

    codigo = insertar_antes(
        codigo,
        "def convertir_movimiento(",
        """def convertir_venta_administrativa(
    venta: Venta,
) -> VentaAdministrativaType:

    return VentaAdministrativaType(
        id=str(venta.pk),
        numero_venta=venta.numero_venta,
        comprador=convertir_comprador_administrativo(
            venta.comprador
        ),
        fecha=venta.fecha,
        total=str(venta.total),
        estado=venta.estado,
        observacion=venta.observacion or "",
        total_animales=venta.detalles.count(),
    )


def convertir_animal_vendido(
    detalle: DetalleVenta,
) -> AnimalVendidoType:

    animal = detalle.ganado

    return AnimalVendidoType(
        id=str(animal.pk),
        codigo=animal.codigo,
        nombre_identificador=animal.nombre_identificador,
        raza=animal.raza.nombre,
        precio_venta=str(detalle.precio_venta),
        estado=animal.estado,
    )


""",
    )

    # ======================================
    # 4. CONSULTAS GRAPHQL
    # ======================================

    codigo = insertar_antes(
        codigo,
        "    @strawberry.field\n    def razas_administrativas(",
        """    # ======================================
    # LISTAR VENTAS
    # ======================================

    @strawberry.field
    def ventas_administrativas(
        self,
        info: Info,
    ) -> List[VentaAdministrativaType]:

        verificar_administrador(info)

        ventas = (
            Venta.objects
            .select_related("comprador")
            .prefetch_related("detalles")
            .order_by("-fecha", "-id")
        )

        return [
            convertir_venta_administrativa(venta)
            for venta in ventas
        ]

    # ======================================
    # DETALLE DE VENTA
    # ======================================

    @strawberry.field
    def detalle_venta_administrativa(
        self,
        info: Info,
        venta_id: int,
    ) -> DetalleVentaAdministrativaType | None:

        verificar_administrador(info)

        venta = (
            Venta.objects
            .select_related("comprador")
            .filter(pk=venta_id)
            .first()
        )

        if venta is None:
            return None

        detalles = (
            DetalleVenta.objects
            .filter(venta_id=venta.pk)
            .select_related(
                "ganado",
                "ganado__raza",
            )
            .order_by("ganado__codigo")
        )

        return DetalleVentaAdministrativaType(
            venta=convertir_venta_administrativa(
                venta
            ),
            animales=[
                convertir_animal_vendido(detalle)
                for detalle in detalles
            ],
        )

""",
    )

    # ======================================
    # 5. INPUTS GRAPHQL
    # ======================================

    codigo = insertar_antes(
        codigo,
        "@strawberry.input\nclass RegistroGanadoInput:",
        """# ==========================================
# ENTRADAS PARA VENTAS
# ==========================================

@strawberry.input
class DetalleVentaInput:
    ganado_id: int
    precio_venta: str


@strawberry.input
class RegistrarVentaInput:
    comprador_id: int
    detalles: List[DetalleVentaInput]
    observacion: str = ""


@strawberry.input
class CancelarVentaInput:
    venta_id: int
    motivo: str = ""


""",
    )

    # ======================================
    # 6. RESULTADOS
    # ======================================

    codigo = insertar_antes(
        codigo,
        "@strawberry.type\nclass RegistroGanadoResultado:",
        """# ==========================================
# RESULTADO DE GESTION DE VENTAS
# ==========================================

@strawberry.type
class GestionVentaResultado:
    exito: bool
    mensaje: str
    venta_id: int | None = None


""",
    )

    # ======================================
    # 7. MUTACIONES GRAPHQL
    # ======================================

    codigo = insertar_antes(
        codigo,
        "    @strawberry.mutation\n    def crear_comprador(",
        """    # ======================================
    # REGISTRAR VENTA PENDIENTE
    # ======================================

    @strawberry.mutation
    def registrar_venta_pendiente(
        self,
        info: Info,
        datos: RegistrarVentaInput,
    ) -> GestionVentaResultado:

        usuario = verificar_administrador(info)

        try:
            venta = servicio_registrar_venta(
                comprador_id=datos.comprador_id,
                detalles=[
                    {
                        "ganado_id": detalle.ganado_id,
                        "precio_venta": detalle.precio_venta,
                    }
                    for detalle in datos.detalles
                ],
                usuario=usuario,
                observacion=datos.observacion,
            )

        except ValidationError as error:
            return GestionVentaResultado(
                exito=False,
                mensaje=" ".join(error.messages),
                venta_id=None,
            )

        return GestionVentaResultado(
            exito=True,
            mensaje="Venta pendiente registrada correctamente.",
            venta_id=venta.pk,
        )

    # ======================================
    # CONFIRMAR VENTA
    # ======================================

    @strawberry.mutation
    def confirmar_venta_administrativa(
        self,
        info: Info,
        venta_id: int,
    ) -> GestionVentaResultado:

        usuario = verificar_administrador(info)

        try:
            venta = servicio_confirmar_venta(
                venta_id=venta_id,
                usuario=usuario,
            )

        except ValidationError as error:
            return GestionVentaResultado(
                exito=False,
                mensaje=" ".join(error.messages),
                venta_id=None,
            )

        return GestionVentaResultado(
            exito=True,
            mensaje="Venta confirmada correctamente.",
            venta_id=venta.pk,
        )

    # ======================================
    # CANCELAR VENTA PENDIENTE
    # ======================================

    @strawberry.mutation
    def cancelar_venta_administrativa(
        self,
        info: Info,
        datos: CancelarVentaInput,
    ) -> GestionVentaResultado:

        usuario = verificar_administrador(info)

        try:
            venta = servicio_cancelar_venta(
                venta_id=datos.venta_id,
                usuario=usuario,
                motivo=datos.motivo,
            )

        except ValidationError as error:
            return GestionVentaResultado(
                exito=False,
                mensaje=" ".join(error.messages),
                venta_id=None,
            )

        return GestionVentaResultado(
            exito=True,
            mensaje="Venta cancelada correctamente.",
            venta_id=venta.pk,
        )

""",
    )

    # ======================================
    # 8. VALIDAR Y GUARDAR
    # ======================================

    ast.parse(codigo, filename=str(RUTA))
    compile(codigo, str(RUTA), "exec")

    RESPALDO.write_text(
        original,
        encoding="utf-8",
    )

    RUTA.write_text(
        codigo,
        encoding="utf-8",
    )

    print("VENTAS GRAPHQL INCORPORADAS")
    print("Respaldo creado correctamente.")
    print("Modulos anteriores conservados.")


if __name__ == "__main__":
    actualizar()
