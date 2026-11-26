
from graphql import GraphQLError
from strawberry.types import Info


def verificar_administrador(info: Info):
    """
    Verifica que la solicitud GraphQL provenga
    de un administrador autenticado y activo.

    Devuelve el usuario cuando tiene autorización.
    """

    request = getattr(info.context, "request", None)

    if request is None:
        raise GraphQLError(
            "No se pudo verificar la autenticación."
        )

    usuario = request.user

    if (
        not usuario.is_authenticated
        or not usuario.is_active
        or not usuario.is_staff
    ):
        raise GraphQLError(
            "No tienes autorización para realizar esta operación."
        )

    return usuario
