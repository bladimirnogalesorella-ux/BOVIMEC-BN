
import json

from django.core.exceptions import ValidationError
from django.http import JsonResponse
from django.views.decorators.csrf import (
    csrf_protect,
    ensure_csrf_cookie,
)
from django.views.decorators.http import (
    require_GET,
    require_POST,
)

from .services import (
    iniciar_sesion_administrador,
    cerrar_sesion_administrador,
)


@require_GET
@ensure_csrf_cookie
def obtener_csrf(request):
    """
    Prepara la cookie CSRF para las peticiones
    del frontend React.
    """
    return JsonResponse({
        "exito": True,
        "mensaje": "Protección CSRF preparada.",
    })


@require_POST
@csrf_protect
def iniciar_sesion(request):
    """
    Verifica las credenciales del administrador
    y crea una sesión de Django.
    """
    try:
        datos = json.loads(request.body)

        if not isinstance(datos, dict):
            return JsonResponse(
                {"exito": False, "mensaje": "Datos inválidos."},
                status=400,
            )

        usuario = datos.get("usuario", "")
        contrasena = datos.get("contrasena", "")

        cuenta = iniciar_sesion_administrador(
            request=request,
            usuario=usuario,
            contrasena=contrasena,
        )

        return JsonResponse({
            "exito": True,
            "mensaje": "Inicio de sesión correcto.",
            "usuario": cuenta.get_username(),
        })

    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse(
            {"exito": False, "mensaje": "Formato JSON inválido."},
            status=400,
        )

    except (ValidationError, TypeError, ValueError):
        return JsonResponse(
            {
                "exito": False,
                "mensaje": "Credenciales incorrectas o acceso no autorizado.",
            },
            status=401,
        )


@require_POST
@csrf_protect
def cerrar_sesion(request):
    """
    Cierra la sesión del administrador.
    """
    if not request.user.is_authenticated:
        return JsonResponse(
            {"exito": False, "mensaje": "No existe una sesión activa."},
            status=401,
        )

    cerrar_sesion_administrador(request)

    return JsonResponse({
        "exito": True,
        "mensaje": "Sesión cerrada correctamente.",
    })
@require_GET
def verificar_sesion(request):
    """
    Comprueba si existe una sesión administrativa válida.
    No modifica la sesión ni revela información privada.
    """

    usuario = request.user

    if (
        not usuario.is_authenticated
        or not usuario.is_active
        or not usuario.is_staff
    ):
        return JsonResponse(
            {
                "autenticado": False,
                "usuario": None,
            },
            status=401,
        )

    return JsonResponse(
        {
            "autenticado": True,
            "usuario": usuario.get_username(),
        }
    )