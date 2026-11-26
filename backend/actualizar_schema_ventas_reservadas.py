
from pathlib import Path
import ast

RUTA = Path("config/schema.py")
RESPALDO = Path("config/schema_respaldo_ventas_reservadas.txt")

MARCADOR = (
    "    @strawberry.mutation\n"
    "    def confirmar_venta_administrativa("
)

IMPORTACION_EXISTENTE = (
    "    registrar_venta_pendiente as servicio_registrar_venta,"
)

INPUT_EXISTENTE = (
    "@strawberry.input\n"
    "class RegistrarVentaInput:"
)

NUEVO_INPUT = """@strawberry.input
class RegistrarVentaReservadaInput:
    reserva_id: int
    detalles: List[DetalleVentaInput]
    observacion: str = ""


"""

NUEVA_MUTACION = """    # ======================================
    # REGISTRAR VENTA DESDE RESERVA
    # ======================================

    @strawberry.mutation
    def registrar_venta_reservada(
        self,
        info: Info,
        datos: RegistrarVentaReservadaInput,
    ) -> GestionVentaResultado:

        usuario = verificar_administrador(info)

        try:
            venta = servicio_registrar_venta_reservada(
                reserva_id=datos.reserva_id,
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
            mensaje="Venta reservada registrada correctamente.",
            venta_id=venta.pk,
        )

"""


def insertar_unico(codigo, marcador, contenido):
    cantidad = codigo.count(marcador)

    if cantidad != 1:
        raise RuntimeError(
            f"Marcador encontrado {cantidad} veces: {marcador}"
        )

    return codigo.replace(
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

    if "def registrar_venta_reservada(" in original:
        print("La mutación ya existe. No se modificó el archivo.")
        return

    if RESPALDO.exists():
        raise RuntimeError(
            "Ya existe un respaldo con ese nombre. "
            "No se sobrescribirá."
        )

    codigo = original.replace(
        "\r\n", "\n"
    )

    # 1. Importar el nuevo servicio.
    codigo = insertar_unico(
        codigo,
        IMPORTACION_EXISTENTE,
        (
            "    registrar_venta_reservada "
            "as servicio_registrar_venta_reservada,\n"
        ),
    )

    # 2. Insertar el tipo de entrada.
    # DetalleVentaInput debe estar definido antes.
    marcador_input = (
        "@strawberry.input\n"
        "class CancelarVentaInput:"
    )

    codigo = insertar_unico(
        codigo,
        marcador_input,
        NUEVO_INPUT,
    )

    # 3. Agregar la mutación.
    codigo = insertar_unico(
        codigo,
        MARCADOR,
        NUEVA_MUTACION,
    )

    # 4. Validar sintaxis.
    ast.parse(codigo, filename=str(RUTA))
    compile(codigo, str(RUTA), "exec")

    # 5. Respaldar y guardar.
    RESPALDO.write_text(
        original,
        encoding="utf-8",
    )

    RUTA.write_text(
        codigo,
        encoding="utf-8",
    )

    print("MUTACIÓN DE VENTAS RESERVADAS AGREGADA")
    print("Respaldo creado correctamente.")
    print("Operaciones anteriores conservadas.")


if __name__ == "__main__":
    actualizar()
