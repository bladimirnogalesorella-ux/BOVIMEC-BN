
from django.contrib.auth import authenticate, login, logout
from django.core.exceptions import ValidationError


def iniciar_sesion_administrador(request, usuario, contrasena):
    """
    Autentica a un administrador de BoviMec.

    Solo permite usuarios activos con acceso administrativo.
    """

    if not isinstance(usuario, str) or not usuario.strip():
        raise ValidationError(
            "Debe ingresar su nombre de usuario."
        )

    if not isinstance(contrasena, str) or not contrasena:
        raise ValidationError(
            "Debe ingresar su contraseña."
        )

    cuenta = authenticate(
        request,
        username=usuario.strip(),
        password=contrasena,
    )

    if (
        cuenta is None
        or not cuenta.is_active
        or not cuenta.is_staff
    ):
        raise ValidationError(
            "Credenciales incorrectas o acceso no autorizado."
        )

    login(request, cuenta)

    return cuenta


def cerrar_sesion_administrador(request):
    """
    Finaliza la sesión del usuario autenticado.
    """

    logout(request)