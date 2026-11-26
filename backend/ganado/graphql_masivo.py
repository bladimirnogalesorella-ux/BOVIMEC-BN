
from datetime import date

import strawberry
from strawberry.types import Info

from django.core.exceptions import ValidationError

from ganado.services_masivo import (
    registrar_ganado_masivo,
)


@strawberry.input
class AnimalRegistroMasivoInput:
    codigo: str
    nombre_identificador: str
    raza_id: strawberry.ID
    sexo: str
    precio: str
    fecha_nacimiento: date | None = None


@strawberry.type
class ResultadoRegistroMasivo:
    exito: bool
    mensaje: str
    total_animales: int
    codigos: list[str]


@strawberry.type
class MutacionesGanadoMasivo:

    @strawberry.mutation
    def registrar_ganado_masivo(
        self,
        info: Info,
        lote_id: strawberry.ID,
        animales: list[AnimalRegistroMasivoInput],
        publicado: bool = False,
    ) -> ResultadoRegistroMasivo:

        contexto = info.context
        request = getattr(
            contexto,
            "request",
            contexto,
        )

        usuario = getattr(
            request,
            "user",
            None,
        )

        try:
            identificador = int(lote_id)

            datos_animales = [
                {
                    "codigo": animal.codigo,
                    "nombre_identificador": (
                        animal.nombre_identificador
                    ),
                    "raza_id": int(animal.raza_id),
                    "sexo": animal.sexo,
                    "precio": animal.precio,
                    "fecha_nacimiento": (
                        animal.fecha_nacimiento
                    ),
                }
                for animal in animales
            ]

            registrados = registrar_ganado_masivo(
                lote_id=identificador,
                animales=datos_animales,
                usuario=usuario,
                publicado=publicado,
            )

            return ResultadoRegistroMasivo(
                exito=True,
                mensaje=(
                    f"Se registraron {len(registrados)} "
                    "animales correctamente."
                ),
                total_animales=len(registrados),
                codigos=[
                    animal.codigo
                    for animal in registrados
                ],
            )

        except (ValidationError, ValueError, TypeError) as error:
            mensaje = (
                "; ".join(error.messages)
                if isinstance(error, ValidationError)
                else "Los datos enviados no son válidos."
            )

            return ResultadoRegistroMasivo(
                exito=False,
                mensaje=mensaje,
                total_animales=0,
                codigos=[],
            )
