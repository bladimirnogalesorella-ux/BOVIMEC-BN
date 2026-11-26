
from pathlib import Path
import ast

RUTA = Path("config/schema.py")
RESPALDO = Path("config/schema_respaldo_aprobacion.txt")


def insertar_antes(texto, marcador, contenido):
    if texto.count(marcador) != 1:
        raise RuntimeError(
            f"No se encontro un marcador unico:\n{marcador}"
        )

    return texto.replace(
        marcador,
        contenido + marcador,
        1,
    )


def actualizar():
    if not RUTA.exists():
        raise RuntimeError(
            "No existe config/schema.py."
        )

    original = RUTA.read_text(encoding="utf-8")

    if "def aprobar_solicitud_compra(" in original:
        raise RuntimeError(
            "La aprobacion ya esta incorporada en GraphQL."
        )

    if RESPALDO.exists():
        raise RuntimeError(
            "El archivo de respaldo ya existe. "
            "No se sobrescribira."
        )

    codigo = original

    # ======================================
    # 1. IMPORTAR SERVICIO
    # ======================================

    codigo = insertar_antes(
        codigo,
        "from compradores.models import Comprador",
        """from comercial.aprobacion_services import (
    aprobar_solicitud_compra as servicio_aprobar_solicitud,
)

""",
    )

    # ======================================
    # 2. AGREGAR INPUT
    # ======================================

    codigo = insertar_antes(
        codigo,
        "@strawberry.input\nclass RegistroGanadoInput:",
        """# ==========================================
# APROBACION DE SOLICITUDES
# ==========================================

@strawberry.input
class AprobarSolicitudCompraInput:
    solicitud_id: int
    fecha_vencimiento: datetime
    observacion: str = ""


""",
    )

    # ======================================
    # 3. AGREGAR MUTACION
    # ======================================

    codigo = insertar_antes(
        codigo,
        "    @strawberry.mutation\n    def crear_comprador(",
        """    # ======================================
    # APROBAR SOLICITUD Y GENERAR RESERVA
    # ======================================

    @strawberry.mutation
    def aprobar_solicitud_compra(
        self,
        info: Info,
        datos: AprobarSolicitudCompraInput,
    ) -> GestionReservaResultado:

        usuario = verificar_administrador(info)

        try:
            reserva = servicio_aprobar_solicitud(
                solicitud_id=datos.solicitud_id,
                fecha_vencimiento=datos.fecha_vencimiento,
                usuario=usuario,
                observacion=datos.observacion,
            )

        except ValidationError as error:
            return GestionReservaResultado(
                exito=False,
                mensaje=" ".join(error.messages),
                reserva_id=None,
            )

        return GestionReservaResultado(
            exito=True,
            mensaje=(
                "Solicitud aprobada y reserva "
                "generada correctamente."
            ),
            reserva_id=reserva.pk,
        )

""",
    )

    # ======================================
    # 4. VALIDAR ANTES DE GUARDAR
    # ======================================

    ast.parse(codigo, filename=str(RUTA))

    compile(
        codigo,
        str(RUTA),
        "exec",
    )

    # Crear respaldo solo despues de validar
    RESPALDO.write_text(
        original,
        encoding="utf-8",
    )

    RUTA.write_text(
        codigo,
        encoding="utf-8",
    )

    print("APROBACION GRAPHQL INCORPORADA")
    print("Respaldo creado correctamente.")
    print("Modulos anteriores conservados.")


if __name__ == "__main__":
    actualizar()
