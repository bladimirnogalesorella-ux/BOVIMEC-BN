
from pathlib import Path
import ast

# ==========================================
# BOVIMEC - INTEGRACION GRAPHQL VENTAS LOTES
# ==========================================

RUTA = Path("config/schema.py")

RESPALDO = Path(
    "config/schema_respaldo_ventas_lotes.txt"
)


# ==========================================
# NUEVA IMPORTACION
# ==========================================

IMPORTACION = """from comercial.ventas_lotes_services import (
    registrar_venta_lote_pendiente as servicio_registrar_venta_lote,
)

"""


# ==========================================
# NUEVO INPUT GRAPHQL
# ==========================================

NUEVO_INPUT = """@strawberry.input
class RegistrarVentaLoteInput:
    lote_id: int
    comprador_id: int
    ganado_ids: List[int] | None = None
    precio_total_negociado: str | None = None
    observacion: str = ""


"""


# ==========================================
# NUEVA MUTACION
# ==========================================

NUEVA_MUTACION = """    # ======================================
    # REGISTRAR VENTA POR LOTE
    # ======================================

    @strawberry.mutation
    def registrar_venta_lote_pendiente(
        self,
        info: Info,
        datos: RegistrarVentaLoteInput,
    ) -> GestionVentaResultado:

        usuario = verificar_administrador(info)

        try:
            venta = servicio_registrar_venta_lote(
                lote_id=datos.lote_id,
                comprador_id=datos.comprador_id,
                usuario=usuario,
                ganado_ids=datos.ganado_ids,
                precio_total_negociado=(
                    datos.precio_total_negociado
                ),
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
            mensaje="Venta por lote registrada correctamente.",
            venta_id=venta.pk,
        )

"""


# ==========================================
# INSERTAR EN POSICION SEGURA
# ==========================================

def insertar_unico(codigo, marcador, contenido):
    cantidad = codigo.count(marcador)

    if cantidad != 1:
        raise RuntimeError(
            "No se encontró una posición única "
            f"para insertar código. Coincidencias: {cantidad}\n"
            f"Marcador: {marcador}"
        )

    return codigo.replace(
        marcador,
        contenido + marcador,
        1,
    )


# ==========================================
# ACTUALIZAR ESQUEMA
# ==========================================

def actualizar():

    if not RUTA.exists():
        raise RuntimeError(
            "No existe config/schema.py."
        )

    original = RUTA.read_text(
        encoding="utf-8"
    )

    codigo = original.replace(
        "\r\n",
        "\n",
    )

    # Evitar duplicar la operación.

    if (
        "def registrar_venta_lote_pendiente("
        in codigo
    ):
        print(
            "La operación de ventas por lotes "
            "ya existe. No se modificó el archivo."
        )
        return

    if RESPALDO.exists():
        raise RuntimeError(
            "Ya existe un respaldo con ese nombre. "
            "No se sobrescribirá."
        )

    # 1. Agregar importación.

    codigo = insertar_unico(
        codigo,
        "from comercial.ventas_services import (",
        IMPORTACION,
    )

    # 2. Agregar entrada GraphQL.

    codigo = insertar_unico(
        codigo,
        "@strawberry.input\nclass CancelarVentaInput:",
        NUEVO_INPUT,
    )

    # 3. Agregar mutación.

    codigo = insertar_unico(
        codigo,
        (
            "    @strawberry.mutation\n"
            "    def confirmar_venta_administrativa("
        ),
        NUEVA_MUTACION,
    )

    # 4. Comprobar sintaxis antes de guardar.

    ast.parse(
        codigo,
        filename=str(RUTA),
    )

    compile(
        codigo,
        str(RUTA),
        "exec",
    )

    # 5. Crear respaldo.

    RESPALDO.write_text(
        original,
        encoding="utf-8",
    )

    # 6. Guardar esquema actualizado.

    RUTA.write_text(
        codigo,
        encoding="utf-8",
    )

    print(
        "VENTAS POR LOTES INCORPORADAS A GRAPHQL"
    )
    print(
        "Respaldo creado correctamente."
    )
    print(
        "Operaciones anteriores conservadas."
    )


if __name__ == "__main__":
    actualizar()

