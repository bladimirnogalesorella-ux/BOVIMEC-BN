
from django.core.exceptions import ValidationError
from django.db import transaction

from ganado.models import Lote
from ganado.services import registrar_ganado


@transaction.atomic
def registrar_ganado_masivo(
    *,
    lote_id,
    animales,
    usuario,
    publicado=False,
):
    """
    Registra varios animales en un lote existente.

    Utiliza el servicio individual para conservar
    las validaciones y el historial de movimientos.

    Si falla una fila, se revierte todo el lote.
    """

    if (
        usuario is None
        or not usuario.is_authenticated
        or not usuario.is_active
        or not usuario.is_staff
    ):
        raise ValidationError(
            "No tienes permisos para registrar ganado."
        )

    if (
        isinstance(lote_id, bool)
        or not isinstance(lote_id, int)
        or lote_id <= 0
    ):
        raise ValidationError(
            "El identificador del lote es inválido."
        )

    if not isinstance(publicado, bool):
        raise ValidationError(
            "El estado de publicación es inválido."
        )

    if not isinstance(animales, list):
        raise ValidationError(
            "Debes enviar una lista de animales."
        )

    if not 1 <= len(animales) <= 200:
        raise ValidationError(
            "Debes registrar entre 1 y 200 animales."
        )

    lote = (
        Lote.objects
        .select_for_update()
        .filter(pk=lote_id)
        .first()
    )

    if lote is None or lote.estado != "ACTIVO":
        raise ValidationError(
            "El lote no existe o está inactivo."
        )

    # Comprobar códigos repetidos dentro del envío.
    codigos = set()

    for indice, datos in enumerate(animales, start=1):
        if not isinstance(datos, dict):
            raise ValidationError(
                f"Fila {indice}: datos inválidos."
            )

        codigo = datos.get("codigo")

        if not isinstance(codigo, str) or not codigo.strip():
            raise ValidationError(
                f"Fila {indice}: el código es obligatorio."
            )

        codigo_normalizado = codigo.strip().casefold()

        if codigo_normalizado in codigos:
            raise ValidationError(
                f"Fila {indice}: código duplicado "
                "dentro del registro masivo."
            )

        codigos.add(codigo_normalizado)

    registrados = []

    # Si cualquier registro falla, @transaction.atomic
    # deshace todos los animales y movimientos creados.
    for indice, datos in enumerate(animales, start=1):
        try:
            animal = registrar_ganado(
                codigo=datos["codigo"].strip(),
                nombre_identificador=datos[
                    "nombre_identificador"
                ],
                raza_id=datos["raza_id"],
                sexo=datos["sexo"],
                precio=datos["precio"],
                usuario=usuario,
                fecha_nacimiento=datos.get(
                    "fecha_nacimiento"
                ),
                lote_id=lote.pk,
                publicado=publicado,
            )

            registrados.append(animal)

        except (ValidationError, KeyError) as error:
            if isinstance(error, ValidationError):
                mensaje = "; ".join(error.messages)
            else:
                mensaje = (
                    f"Falta el campo {error.args[0]}."
                )

            raise ValidationError(
                f"Fila {indice}: {mensaje}"
            ) from error

    return registrados
