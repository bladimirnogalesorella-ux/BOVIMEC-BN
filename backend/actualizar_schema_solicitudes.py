
from pathlib import Path
import ast

RUTA = Path("config/schema.py")


def insertar_antes(texto, marcador, contenido):
    if texto.count(marcador) != 1:
        raise RuntimeError(
            f"No se encontró un marcador único:\n{marcador}"
        )
    return texto.replace(
        marcador, contenido + marcador, 1
    )


def actualizar():
    if not RUTA.exists():
        raise RuntimeError(
            "No existe config/schema.py. "
            "Ejecuta desde la carpeta backend."
        )

    original = RUTA.read_text(encoding="utf-8")

    if "class SolicitudAdministrativaType:" in original:
        raise RuntimeError(
            "Las operaciones de solicitudes ya parecen "
            "estar incorporadas. No se duplicará el código."
        )

    # Guardar copia antes de modificar
    respaldo = Path(
        "config/schema_respaldo_solicitudes.txt"
    )
    if respaldo.exists():
        raise RuntimeError(
            "Ya existe el respaldo de esta actualización. "
            "No se sobrescribirá."
        )

    # Separar pruebas que se pegaron accidentalmente
    marcador_pruebas = (
        "# BOVIMEC - PRUEBAS ADMINISTRATIVAS DE COMPRADORES"
    )

    codigo = original

    if marcador_pruebas in codigo:
        inicio = codigo.find(
            "# ==========================================",
            codigo.find("schema = strawberry.Schema(")
        )

        if inicio == -1:
            raise RuntimeError(
                "No se pudo separar el código de pruebas."
            )

        pruebas = codigo[inicio:]

        Path(
            "config/pruebas_compradores_separadas.txt"
        ).write_text(pruebas, encoding="utf-8")

        codigo = codigo[:inicio].rstrip() + "\n"

    # 1. Importaciones
    codigo = insertar_antes(
        codigo,
        "from compradores.models import Comprador",
        """from comercial.models import DetalleSolicitud
from comercial.services import (
    registrar_solicitud_administrativa,
    actualizar_estado_solicitud,
)

""",
    )

    # 2. Tipos GraphQL
    codigo = insertar_antes(
        codigo,
        "@strawberry.type\nclass MovimientoLoteType:",
        """@strawberry.type
class AnimalSolicitadoType:
    id: strawberry.ID
    codigo: str
    nombre_identificador: str
    raza: str
    sexo: str
    precio: str
    estado: str


@strawberry.type
class SolicitudAdministrativaType:
    id: strawberry.ID
    comprador: CompradorAdministrativoType
    fecha: datetime
    estado: str
    observacion: str
    total_animales: int


@strawberry.type
class DetalleSolicitudAdministrativaType:
    solicitud: SolicitudAdministrativaType
    animales: List[AnimalSolicitadoType]


""",
    )

    # 3. Conversiones
    codigo = insertar_antes(
        codigo,
        "def convertir_movimiento(",
        """def convertir_solicitud_administrativa(
    solicitud: SolicitudCompra,
) -> SolicitudAdministrativaType:

    return SolicitudAdministrativaType(
        id=str(solicitud.pk),
        comprador=convertir_comprador_administrativo(
            solicitud.comprador
        ),
        fecha=solicitud.fecha,
        estado=solicitud.estado,
        observacion=solicitud.observacion or "",
        total_animales=solicitud.detalles.count(),
    )


def convertir_animal_solicitado(
    detalle: DetalleSolicitud,
) -> AnimalSolicitadoType:

    animal = detalle.ganado

    return AnimalSolicitadoType(
        id=str(animal.pk),
        codigo=animal.codigo,
        nombre_identificador=animal.nombre_identificador,
        raza=animal.raza.nombre,
        sexo=animal.sexo,
        precio=str(animal.precio),
        estado=animal.estado,
    )


""",
    )

    # 4. Consultas GraphQL
    codigo = insertar_antes(
        codigo,
        "    @strawberry.field\n    def razas_administrativas(",
        """    # ======================================
    # SOLICITUDES ADMINISTRATIVAS
    # ======================================

    @strawberry.field
    def solicitudes_administrativas(
        self,
        info: Info,
    ) -> List[SolicitudAdministrativaType]:

        verificar_administrador(info)

        solicitudes = (
            SolicitudCompra.objects
            .select_related("comprador")
            .prefetch_related("detalles")
            .order_by("-fecha", "-id")
        )

        return [
            convertir_solicitud_administrativa(s)
            for s in solicitudes
        ]

    @strawberry.field
    def detalle_solicitud_administrativa(
        self,
        info: Info,
        solicitud_id: int,
    ) -> DetalleSolicitudAdministrativaType | None:

        verificar_administrador(info)

        solicitud = (
            SolicitudCompra.objects
            .select_related("comprador")
            .filter(pk=solicitud_id)
            .first()
        )

        if solicitud is None:
            return None

        detalles = (
            DetalleSolicitud.objects
            .filter(solicitud_id=solicitud.pk)
            .select_related("ganado", "ganado__raza")
            .order_by("ganado__codigo")
        )

        return DetalleSolicitudAdministrativaType(
            solicitud=convertir_solicitud_administrativa(
                solicitud
            ),
            animales=[
                convertir_animal_solicitado(d)
                for d in detalles
            ],
        )

""",
    )

    # 5. Entradas de datos
    codigo = insertar_antes(
        codigo,
        "@strawberry.input\nclass RegistroGanadoInput:",
        """@strawberry.input
class RegistroSolicitudAdministrativaInput:
    comprador_id: int
    ganado_ids: List[int]
    observacion: str = ""


@strawberry.input
class ActualizarEstadoSolicitudInput:
    solicitud_id: int
    estado: str
    observacion: str | None = None


""",
    )

    # 6. Resultados GraphQL
    codigo = insertar_antes(
        codigo,
        "@strawberry.type\nclass RegistroGanadoResultado:",
        """@strawberry.type
class GestionSolicitudResultado:
    exito: bool
    mensaje: str
    solicitud_id: int | None = None


""",
    )

    # 7. Mutaciones
    codigo = insertar_antes(
        codigo,
        "    @strawberry.mutation\n    def crear_comprador(",
        """    # ======================================
    # REGISTRAR SOLICITUD ADMINISTRATIVA
    # ======================================

    @strawberry.mutation
    def crear_solicitud_administrativa(
        self,
        info: Info,
        datos: RegistroSolicitudAdministrativaInput,
    ) -> GestionSolicitudResultado:

        usuario = verificar_administrador(info)

        try:
            solicitud = registrar_solicitud_administrativa(
                comprador_id=datos.comprador_id,
                ganado_ids=datos.ganado_ids,
                observacion=datos.observacion,
                usuario=usuario,
            )

        except ValidationError as error:
            return GestionSolicitudResultado(
                exito=False,
                mensaje=" ".join(error.messages),
                solicitud_id=None,
            )

        return GestionSolicitudResultado(
            exito=True,
            mensaje="Solicitud registrada correctamente.",
            solicitud_id=solicitud.pk,
        )

    # ======================================
    # ACTUALIZAR ESTADO DE SOLICITUD
    # ======================================

    @strawberry.mutation
    def actualizar_estado_solicitud(
        self,
        info: Info,
        datos: ActualizarEstadoSolicitudInput,
    ) -> GestionSolicitudResultado:

        usuario = verificar_administrador(info)

        try:
            solicitud = actualizar_estado_solicitud(
                solicitud_id=datos.solicitud_id,
                estado=datos.estado,
                observacion=datos.observacion,
                usuario=usuario,
            )

        except ValidationError as error:
            return GestionSolicitudResultado(
                exito=False,
                mensaje=" ".join(error.messages),
                solicitud_id=None,
            )

        return GestionSolicitudResultado(
            exito=True,
            mensaje="Solicitud actualizada correctamente.",
            solicitud_id=solicitud.pk,
        )

""",
    )

    # Validar que el archivo sea Python válido
    ast.parse(codigo, filename=str(RUTA))
    compile(codigo, str(RUTA), "exec")

    respaldo.write_text(
        original,
        encoding="utf-8",
    )

    RUTA.write_text(
        codigo,
        encoding="utf-8",
    )

    print("Esquema de solicitudes actualizado.")
    print("Respaldo creado correctamente.")
    print("Funciones existentes conservadas.")


if __name__ == "__main__":
    actualizar()
