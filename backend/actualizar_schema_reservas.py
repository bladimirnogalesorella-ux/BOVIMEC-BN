
from pathlib import Path
import ast

RUTA = Path("config/schema.py")
RESPALDO = Path("config/schema_respaldo_reservas.txt")


def insertar(texto, marcador, nuevo):
    cantidad = texto.count(marcador)

    if cantidad != 1:
        raise RuntimeError(
            f"Marcador encontrado {cantidad} veces:\n{marcador}"
        )

    return texto.replace(marcador, nuevo + marcador, 1)


def actualizar():
    if not RUTA.exists():
        raise RuntimeError(
            "No existe config/schema.py. "
            "Ejecuta el script desde backend."
        )

    original = RUTA.read_text(encoding="utf-8")

    if "class ReservaAdministrativaType:" in original:
        raise RuntimeError(
            "Las reservas ya están agregadas al esquema."
        )

    if RESPALDO.exists():
        raise RuntimeError(
            "Ya existe el respaldo de reservas. "
            "No se sobrescribirá."
        )

    codigo = original

    # ======================================
    # IMPORTACIONES
    # ======================================

    codigo = insertar(
        codigo,
        "from compradores.models import Comprador",
        """from comercial.models import Reserva, DetalleReserva
from comercial.reservas_services import (
    registrar_reserva,
    cancelar_reserva,
)

""",
    )

    # ======================================
    # TIPOS GRAPHQL
    # ======================================

    codigo = insertar(
        codigo,
        "@strawberry.type\nclass MovimientoLoteType:",
        """# ==========================================
# RESERVAS ADMINISTRATIVAS
# ==========================================

@strawberry.type
class ReservaAdministrativaType:
    id: strawberry.ID
    comprador: CompradorAdministrativoType
    fecha_reserva: datetime
    fecha_vencimiento: datetime
    estado: str
    observacion: str
    total_animales: int


@strawberry.type
class DetalleReservaAdministrativaType:
    reserva: ReservaAdministrativaType
    animales: List[GanadoAdministrativoType]


""",
    )

    # ======================================
    # FUNCIONES CONVERTIDORAS
    # ======================================

    codigo = insertar(
        codigo,
        "def convertir_movimiento(",
        """def convertir_reserva_administrativa(
    reserva: Reserva,
) -> ReservaAdministrativaType:

    return ReservaAdministrativaType(
        id=str(reserva.pk),
        comprador=convertir_comprador_administrativo(
            reserva.comprador
        ),
        fecha_reserva=reserva.fecha_reserva,
        fecha_vencimiento=reserva.fecha_vencimiento,
        estado=reserva.estado,
        observacion=reserva.observacion or "",
        total_animales=reserva.detalles.count(),
    )


""",
    )

    # ======================================
    # CONSULTAS ADMINISTRATIVAS
    # ======================================

    codigo = insertar(
        codigo,
        "    @strawberry.field\n    def razas_administrativas(",
        """    # ======================================
    # LISTAR RESERVAS
    # ======================================

    @strawberry.field
    def reservas_administrativas(
        self,
        info: Info,
    ) -> List[ReservaAdministrativaType]:

        verificar_administrador(info)

        reservas = (
            Reserva.objects
            .select_related("comprador")
            .prefetch_related("detalles")
            .order_by("-fecha_reserva", "-id")
        )

        return [
            convertir_reserva_administrativa(reserva)
            for reserva in reservas
        ]

    # ======================================
    # DETALLE DE RESERVA
    # ======================================

    @strawberry.field
    def detalle_reserva_administrativa(
        self,
        info: Info,
        reserva_id: int,
    ) -> DetalleReservaAdministrativaType | None:

        verificar_administrador(info)

        reserva = (
            Reserva.objects
            .select_related("comprador")
            .filter(pk=reserva_id)
            .first()
        )

        if reserva is None:
            return None

        detalles = (
            DetalleReserva.objects
            .filter(reserva_id=reserva.pk)
            .select_related(
                "ganado",
                "ganado__raza",
                "ganado__lote_actual",
            )
            .order_by("ganado__codigo")
        )

        return DetalleReservaAdministrativaType(
            reserva=convertir_reserva_administrativa(
                reserva
            ),
            animales=[
                convertir_ganado_administrativo(
                    detalle.ganado
                )
                for detalle in detalles
            ],
        )

""",
    )

    # ======================================
    # DATOS DE ENTRADA
    # ======================================

    codigo = insertar(
        codigo,
        "@strawberry.input\nclass RegistroGanadoInput:",
        """@strawberry.input
class RegistroReservaAdministrativaInput:
    comprador_id: int
    ganado_ids: List[int]
    fecha_vencimiento: datetime
    observacion: str = ""


@strawberry.input
class CancelarReservaAdministrativaInput:
    reserva_id: int
    motivo: str = ""


""",
    )

    # ======================================
    # RESULTADOS DE MUTACIONES
    # ======================================

    codigo = insertar(
        codigo,
        "@strawberry.type\nclass RegistroGanadoResultado:",
        """@strawberry.type
class GestionReservaResultado:
    exito: bool
    mensaje: str
    reserva_id: int | None = None


""",
    )

    # ======================================
    # MUTACIONES
    # ======================================

    codigo = insertar(
        codigo,
        "    @strawberry.mutation\n    def crear_comprador(",
        """    # ======================================
    # CREAR RESERVA ADMINISTRATIVA
    # ======================================

    @strawberry.mutation
    def crear_reserva_administrativa(
        self,
        info: Info,
        datos: RegistroReservaAdministrativaInput,
    ) -> GestionReservaResultado:

        usuario = verificar_administrador(info)

        try:
            reserva = registrar_reserva(
                comprador_id=datos.comprador_id,
                ganado_ids=datos.ganado_ids,
                fecha_vencimiento=datos.fecha_vencimiento,
                observacion=datos.observacion,
                usuario=usuario,
            )

        except ValidationError as error:
            return GestionReservaResultado(
                exito=False,
                mensaje=" ".join(error.messages),
                reserva_id=None,
            )

        return GestionReservaResultado(
            exito=True,
            mensaje="Reserva registrada correctamente.",
            reserva_id=reserva.pk,
        )

    # ======================================
    # CANCELAR RESERVA ADMINISTRATIVA
    # ======================================

    @strawberry.mutation
    def cancelar_reserva_administrativa(
        self,
        info: Info,
        datos: CancelarReservaAdministrativaInput,
    ) -> GestionReservaResultado:

        usuario = verificar_administrador(info)

        try:
            reserva = cancelar_reserva(
                reserva_id=datos.reserva_id,
                usuario=usuario,
                motivo=datos.motivo,
            )

        except ValidationError as error:
            return GestionReservaResultado(
                exito=False,
                mensaje=" ".join(error.messages),
                reserva_id=None,
            )

        return GestionReservaResultado(
            exito=True,
            mensaje="Reserva cancelada correctamente.",
            reserva_id=reserva.pk,
        )

""",
    )

    # ======================================
    # VALIDACIÓN Y GUARDADO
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

    print("RESERVAS GRAPHQL ACTUALIZADAS")
    print("Respaldo creado correctamente.")
    print("Funciones anteriores conservadas.")


if __name__ == "__main__":
    actualizar()
