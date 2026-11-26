
from pathlib import Path

RUTA = Path("config/schema.py")


def insertar_antes(texto, marcador, contenido):
    cantidad = texto.count(marcador)

    if cantidad != 1:
        raise RuntimeError(
            f"Se esperaba una aparición del marcador, "
            f"pero se encontraron {cantidad}:\n{marcador}"
        )

    return texto.replace(
        marcador,
        contenido + marcador,
        1,
    )


def actualizar():
    if not RUTA.exists():
        raise RuntimeError(
            "No se encontró config/schema.py. "
            "Ejecuta este programa desde la carpeta backend."
        )

    original = RUTA.read_text(encoding="utf-8")

    if "class CompradorAdministrativoType:" in original:
        raise RuntimeError(
            "El esquema ya contiene tipos de compradores. "
            "No se aplicará el cambio dos veces."
        )

    codigo = original

    # ==========================================
    # 1. IMPORTACIONES
    # ==========================================

    codigo = insertar_antes(
        codigo,
        "from ganado.models import (",
        """from compradores.models import Comprador
from compradores.services import (
    registrar_comprador_administrativo,
    editar_comprador,
)


""",
    )

    # ==========================================
    # 2. TIPO GRAPHQL DE COMPRADOR
    # ==========================================

    codigo = insertar_antes(
        codigo,
        "# GESTION ADMINISTRATIVA DE LOTES",
        """# COMPRADORES ADMINISTRATIVOS

@strawberry.type
class CompradorAdministrativoType:
    id: strawberry.ID
    nombres: str
    apellidos: str
    ci_nit: str | None
    telefono: str
    email: str
    direccion: str
    estado: str
    fecha_registro: datetime


# ==========================================
""",
    )

    # ==========================================
    # 3. FUNCIÓN AUXILIAR
    # ==========================================

    codigo = insertar_antes(
        codigo,
        "def convertir_movimiento(",
        """def convertir_comprador_administrativo(
    comprador: Comprador,
) -> CompradorAdministrativoType:

    return CompradorAdministrativoType(
        id=str(comprador.pk),
        nombres=comprador.nombres,
        apellidos=comprador.apellidos,
        ci_nit=comprador.ci_nit,
        telefono=comprador.telefono,
        email=comprador.email or "",
        direccion=comprador.direccion or "",
        estado=comprador.estado,
        fecha_registro=comprador.fecha_registro,
    )


""",
    )

    # ==========================================
    # 4. CONSULTAS DE COMPRADORES
    # ==========================================

    codigo = insertar_antes(
        codigo,
        "    @strawberry.field\n    def razas_administrativas(",
        """    # ======================================
    # COMPRADORES ADMINISTRATIVOS
    # ======================================

    @strawberry.field
    def compradores_administrativos(
        self,
        info: Info,
    ) -> List[CompradorAdministrativoType]:

        verificar_administrador(info)

        compradores = Comprador.objects.order_by(
            "nombres",
            "apellidos",
            "id",
        )

        return [
            convertir_comprador_administrativo(comprador)
            for comprador in compradores
        ]

    @strawberry.field
    def detalle_comprador_administrativo(
        self,
        info: Info,
        comprador_id: int,
    ) -> CompradorAdministrativoType | None:

        verificar_administrador(info)

        comprador = Comprador.objects.filter(
            pk=comprador_id
        ).first()

        if comprador is None:
            return None

        return convertir_comprador_administrativo(
            comprador
        )

    # ======================================
    # RAZAS ACTIVAS
    # ======================================

""",
    )

    # ==========================================
    # 5. DATOS DE ENTRADA
    # ==========================================

    codigo = insertar_antes(
        codigo,
        "@strawberry.input\nclass RegistroLoteInput:",
        """@strawberry.input
class RegistroCompradorInput:
    nombres: str
    apellidos: str
    telefono: str
    ci_nit: str | None = None
    email: str = ""
    direccion: str = ""
    estado: str = "ACTIVO"


@strawberry.input
class EditarCompradorInput:
    comprador_id: int
    nombres: str
    apellidos: str
    telefono: str
    ci_nit: str | None = None
    email: str = ""
    direccion: str = ""
    estado: str = "ACTIVO"


""",
    )

    # ==========================================
    # 6. RESULTADO GRAPHQL
    # ==========================================

    codigo = insertar_antes(
        codigo,
        "@strawberry.type\nclass MovimientoGanadoResultado:",
        """@strawberry.type
class CompradorResultado:
    exito: bool
    mensaje: str
    comprador_id: int | None = None


""",
    )

    # ==========================================
    # 7. MUTACIONES DE COMPRADORES
    # ==========================================

    codigo = insertar_antes(
        codigo,
        "    @strawberry.mutation\n    def crear_lote(",
        """    # ======================================
    # CREAR COMPRADOR
    # ======================================

    @strawberry.mutation
    def crear_comprador(
        self,
        info: Info,
        datos: RegistroCompradorInput,
    ) -> CompradorResultado:

        usuario = verificar_administrador(info)

        try:
            comprador = registrar_comprador_administrativo(
                nombres=datos.nombres,
                apellidos=datos.apellidos,
                telefono=datos.telefono,
                usuario=usuario,
                ci_nit=datos.ci_nit,
                email=datos.email,
                direccion=datos.direccion,
                estado=datos.estado,
            )

        except ValidationError as error:
            return CompradorResultado(
                exito=False,
                mensaje=" ".join(error.messages),
                comprador_id=None,
            )

        return CompradorResultado(
            exito=True,
            mensaje="Comprador registrado correctamente.",
            comprador_id=comprador.pk,
        )

    # ======================================
    # ACTUALIZAR COMPRADOR
    # ======================================

    @strawberry.mutation
    def actualizar_comprador(
        self,
        info: Info,
        datos: EditarCompradorInput,
    ) -> CompradorResultado:

        usuario = verificar_administrador(info)

        try:
            comprador = editar_comprador(
                comprador_id=datos.comprador_id,
                nombres=datos.nombres,
                apellidos=datos.apellidos,
                telefono=datos.telefono,
                usuario=usuario,
                ci_nit=datos.ci_nit,
                email=datos.email,
                direccion=datos.direccion,
                estado=datos.estado,
            )

        except ValidationError as error:
            return CompradorResultado(
                exito=False,
                mensaje=" ".join(error.messages),
                comprador_id=None,
            )

        return CompradorResultado(
            exito=True,
            mensaje="Comprador actualizado correctamente.",
            comprador_id=comprador.pk,
        )

    # ======================================
    # CREAR LOTE
    # ======================================

""",
    )

    # ==========================================
    # 8. VALIDAR SINTAXIS
    # ==========================================

    compile(
        codigo,
        str(RUTA),
        "exec",
    )

    respaldo = Path(
        "config/schema_respaldo_automatico.txt"
    )

    if not respaldo.exists():
        respaldo.write_text(
            original,
            encoding="utf-8",
        )

    RUTA.write_text(
        codigo,
        encoding="utf-8",
    )

    print(
        "Esquema GraphQL de compradores actualizado."
    )

    print(
        "Se conservaron las funciones existentes."
    )


if __name__ == "__main__":
    actualizar()
