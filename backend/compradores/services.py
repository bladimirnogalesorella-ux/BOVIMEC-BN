
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.db import transaction

from .models import Comprador


# ==========================================
# VALIDACIONES DE COMPRADORES
# ==========================================

def limpiar_texto(valor):
    return (valor or "").strip()


def validar_datos_comprador(
    nombres,
    apellidos,
    telefono,
    email="",
    direccion="",
    ci_nit=None,
    estado="ACTIVO",
    comprador_id=None,
):
    nombres = limpiar_texto(nombres)
    apellidos = limpiar_texto(apellidos)
    telefono = limpiar_texto(telefono)
    email = limpiar_texto(email)
    direccion = limpiar_texto(direccion)
    ci_nit = limpiar_texto(ci_nit) or None
    estado = limpiar_texto(estado).upper()

    if not nombres:
        raise ValidationError(
            "Debe ingresar los nombres del comprador."
        )

    if not apellidos:
        raise ValidationError(
            "Debe ingresar los apellidos del comprador."
        )

    if not telefono:
        raise ValidationError(
            "Debe ingresar un número de teléfono."
        )

    if not (
        len(telefono) == 8
        and telefono.isascii()
        and telefono.isdigit()
    ):
        raise ValidationError(
            "El teléfono debe contener exactamente 8 dígitos numéricos."
        )

    if email:
        try:
            validate_email(email)
        except ValidationError:
            raise ValidationError(
                "El correo electrónico no es válido."
            )

    if estado not in ("ACTIVO", "INACTIVO"):
        raise ValidationError(
            "El estado debe ser ACTIVO o INACTIVO."
        )

    if ci_nit:
        consulta = Comprador.objects.filter(ci_nit=ci_nit)

        if comprador_id is not None:
            consulta = consulta.exclude(pk=comprador_id)

        if consulta.exists():
            raise ValidationError(
                "Ya existe un comprador registrado con ese CI/NIT."
            )

    return {
        "nombres": nombres,
        "apellidos": apellidos,
        "telefono": telefono,
        "email": email,
        "direccion": direccion,
        "ci_nit": ci_nit,
        "estado": estado,
    }


# ==========================================
# REGISTRO PÚBLICO
# ==========================================

@transaction.atomic
def registrar_comprador_publico(
    nombres,
    apellidos,
    telefono,
    email="",
    direccion="",
):
    """
    Registra los datos de un comprador sin crear
    una cuenta de usuario ni solicitar contraseña.
    """

    datos = validar_datos_comprador(
        nombres=nombres,
        apellidos=apellidos,
        telefono=telefono,
        email=email,
        direccion=direccion,
        estado="ACTIVO",
    )

    comprador = Comprador.objects.create(
        nombres=datos["nombres"],
        apellidos=datos["apellidos"],
        telefono=datos["telefono"],
        email=datos["email"],
        direccion=datos["direccion"],
        estado="ACTIVO",
    )

    return comprador


# ==========================================
# REGISTRO ADMINISTRATIVO
# ==========================================

@transaction.atomic
def registrar_comprador_administrativo(
    nombres,
    apellidos,
    telefono,
    usuario,
    ci_nit=None,
    email="",
    direccion="",
    estado="ACTIVO",
):
    if not (
        usuario
        and usuario.is_authenticated
        and usuario.is_active
        and usuario.is_staff
    ):
        raise ValidationError(
            "No tienes autorización para registrar compradores."
        )

    datos = validar_datos_comprador(
        nombres=nombres,
        apellidos=apellidos,
        telefono=telefono,
        ci_nit=ci_nit,
        email=email,
        direccion=direccion,
        estado=estado,
    )

    comprador = Comprador(
        **datos
    )

    comprador.full_clean()
    comprador.save()

    return comprador


# ==========================================
# EDICIÓN ADMINISTRATIVA
# ==========================================

@transaction.atomic
def editar_comprador(
    comprador_id,
    nombres,
    apellidos,
    telefono,
    usuario,
    ci_nit=None,
    email="",
    direccion="",
    estado="ACTIVO",
):
    if not (
        usuario
        and usuario.is_authenticated
        and usuario.is_active
        and usuario.is_staff
    ):
        raise ValidationError(
            "No tienes autorización para editar compradores."
        )

    comprador = (
        Comprador.objects
        .select_for_update()
        .filter(pk=comprador_id)
        .first()
    )

    if comprador is None:
        raise ValidationError(
            "El comprador solicitado no existe."
        )

    datos = validar_datos_comprador(
        nombres=nombres,
        apellidos=apellidos,
        telefono=telefono,
        ci_nit=ci_nit,
        email=email,
        direccion=direccion,
        estado=estado,
        comprador_id=comprador.pk,
    )

    comprador.nombres = datos["nombres"]
    comprador.apellidos = datos["apellidos"]
    comprador.telefono = datos["telefono"]
    comprador.ci_nit = datos["ci_nit"]
    comprador.email = datos["email"]
    comprador.direccion = datos["direccion"]
    comprador.estado = datos["estado"]

    comprador.full_clean()

    comprador.save(
        update_fields=[
            "nombres",
            "apellidos",
            "telefono",
            "ci_nit",
            "email",
            "direccion",
            "estado",
        ]
    )

    return comprador
