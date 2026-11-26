
from django.core.exceptions import ValidationError
from django.db import transaction
from django.utils import timezone

from .models import Ganado, Lote, MovimientoLote


@transaction.atomic
def ingresar_ganado_lote(ganado_id, lote_id, usuario):
    """
    Asigna un animal a un lote activo y registra
    automáticamente el movimiento de ingreso.
    """

    # Verificar que exista un usuario autorizado
    if (
        usuario is None
        or not usuario.is_authenticated
        or not usuario.is_active
        or not usuario.is_staff
    ):
        raise ValidationError(
            "Se requiere un administrador autorizado."
        )

    # Bloquear el animal durante la operación
    try:
        animal = Ganado.objects.select_for_update().get(
            pk=ganado_id
        )
    except Ganado.DoesNotExist:
        raise ValidationError(
            "El animal seleccionado no existe."
        )

    # Comprobar que el lote exista y esté activo
    try:
        lote = Lote.objects.get(pk=lote_id)
    except Lote.DoesNotExist:
        raise ValidationError(
            "El lote seleccionado no existe."
        )

    if lote.estado != "ACTIVO":
        raise ValidationError(
            "No se puede ingresar ganado a un lote inactivo."
        )

    # Evitar asignar animales vendidos
    if animal.estado == "VENDIDO":
        raise ValidationError(
            "No se puede asignar un animal vendido."
        )

    # El ingreso solo corresponde a animales sin lote
    if animal.lote_actual_id is not None:
        raise ValidationError(
            "El animal ya pertenece a un lote. "
            "Debe utilizar la operación de traslado."
        )

    # Actualizar el lote actual
    animal.lote_actual = lote
    animal.save(update_fields=["lote_actual"])

    # Registrar el historial del ingreso
    movimiento = MovimientoLote.objects.create(
        ganado=animal,
        lote_origen=None,
        lote_destino=lote,
        tipo_movimiento="INGRESO",
        motivo="Ingreso de ganado al lote",
        usuario=usuario
    )

    return movimiento

# SERVICIO: TRASLADAR GANADO ENTRE LOTES
@transaction.atomic
def trasladar_ganado_lote(ganado_id, lote_destino_id, usuario):
    """
    Traslada un animal de su lote actual a otro lote activo.

    Registra el movimiento y actualiza el lote del animal
    dentro de una misma transacción.
    """

    # 1. Verificar permisos administrativos
    if (
        usuario is None
        or not usuario.is_authenticated
        or not usuario.is_active
        or not usuario.is_staff
    ):
        raise ValidationError(
            "Se requiere un administrador autorizado."
        )

    # 2. Buscar y bloquear el animal
    try:
        animal = Ganado.objects.select_for_update().get(
            pk=ganado_id
        )
    except Ganado.DoesNotExist:
        raise ValidationError(
            "El animal seleccionado no existe."
        )

    # 3. Verificar que el animal pertenezca a un lote
    if animal.lote_actual_id is None:
        raise ValidationError(
            "El animal no pertenece a ningún lote. "
            "Debe utilizar la operación de ingreso."
        )

    # 4. Verificar su estado comercial
    if animal.estado == "VENDIDO":
        raise ValidationError(
            "No se puede trasladar un animal vendido."
        )

    # 5. Buscar el lote de destino
    try:
        lote_destino = Lote.objects.get(
            pk=lote_destino_id
        )
    except Lote.DoesNotExist:
        raise ValidationError(
            "El lote de destino no existe."
        )

    # 6. Comprobar que el lote esté activo
    if lote_destino.estado != "ACTIVO":
        raise ValidationError(
            "No se puede trasladar ganado a un lote inactivo."
        )

    # 7. Evitar traslados al mismo lote
    if animal.lote_actual_id == lote_destino.pk:
        raise ValidationError(
            "El animal ya pertenece al lote seleccionado."
        )

    # 8. Conservar el lote de origen
    lote_origen = animal.lote_actual

    # 9. Actualizar el lote actual
    animal.lote_actual = lote_destino
    animal.save(update_fields=["lote_actual"])

    # 10. Registrar el movimiento histórico
    movimiento = MovimientoLote.objects.create(
        ganado=animal,
        lote_origen=lote_origen,
        lote_destino=lote_destino,
        tipo_movimiento="TRASLADO",
        motivo="Traslado de ganado entre lotes",
        usuario=usuario
    )

    return movimiento

# SERVICIO: RETIRAR GANADO DE UN LOTE
@transaction.atomic
def retirar_ganado_lote(ganado_id, usuario, motivo):
    """
    Retira un animal de su lote actual y registra
    el movimiento de salida.

    No modifica el estado comercial del animal.
    """

    # Verificar permisos
    if (
        usuario is None
        or not usuario.is_authenticated
        or not usuario.is_active
        or not usuario.is_staff
    ):
        raise ValidationError(
            "Se requiere un administrador autorizado."
        )

    # Verificar motivo
    if not isinstance(motivo, str) or not motivo.strip():
        raise ValidationError(
            "Debe indicar el motivo de la salida."
        )

    # Bloquear el animal
    try:
        animal = Ganado.objects.select_for_update().get(
            pk=ganado_id
        )
    except Ganado.DoesNotExist:
        raise ValidationError(
            "El animal seleccionado no existe."
        )

    # Comprobar su lote actual
    if animal.lote_actual_id is None:
        raise ValidationError(
            "El animal no pertenece a ningún lote."
        )

    # Conservar el origen
    lote_origen = animal.lote_actual

    # Retirar el animal
    animal.lote_actual = None
    animal.save(update_fields=["lote_actual"])

    # Registrar el historial
    movimiento = MovimientoLote.objects.create(
        ganado=animal,
        lote_origen=lote_origen,
        lote_destino=None,
        tipo_movimiento="SALIDA",
        motivo=motivo.strip(),
        usuario=usuario
    )

    return movimiento

# SERVICIO: REGISTRAR NUEVO GANADO

from decimal import Decimal, InvalidOperation
from datetime import date

from django.db import IntegrityError

from .models import Raza


@transaction.atomic
def registrar_ganado(
    codigo,
    nombre_identificador,
    raza_id,
    sexo,
    precio,
    usuario,
    fecha_nacimiento=None,
    lote_id=None,
    publicado=False,
):
    """
    Registra un nuevo animal en BoviMec.

    Valida los datos y registra el ingreso al lote
    mediante el servicio existente, si corresponde.
    """

    # 1. Validar permisos administrativos
    if (
        usuario is None
        or not usuario.is_authenticated
        or not usuario.is_active
        or not usuario.is_staff
    ):
        raise ValidationError(
            "Se requiere un administrador autorizado."
        )

    # 2. Validar codigo
    if not isinstance(codigo, str) or not codigo.strip():
        raise ValidationError(
            "El codigo del animal es obligatorio."
        )

    codigo = codigo.strip()

    if Ganado.objects.filter(codigo=codigo).exists():
        raise ValidationError(
            "Ya existe un animal con ese codigo."
        )

    # 3. Validar nombre
    if (
        not isinstance(nombre_identificador, str)
        or not nombre_identificador.strip()
    ):
        raise ValidationError(
            "El nombre identificador es obligatorio."
        )

    nombre_identificador = nombre_identificador.strip()

    # 4. Validar raza
    try:
        raza = Raza.objects.get(pk=raza_id)
    except (Raza.DoesNotExist, ValueError, TypeError):
        raise ValidationError(
            "La raza seleccionada no existe."
        )

    # 5. Validar sexo
    if sexo not in ("MACHO", "HEMBRA"):
        raise ValidationError(
            "El sexo debe ser MACHO o HEMBRA."
        )

    # 6. Validar precio
    try:
        precio_decimal = Decimal(str(precio))
    except (InvalidOperation, ValueError, TypeError):
        raise ValidationError(
            "El precio debe ser un numero valido."
        )

    if not precio_decimal.is_finite():
        raise ValidationError(
            "El precio debe ser un numero finito."
        )

    if precio_decimal < 0:
        raise ValidationError(
            "El precio no puede ser negativo."
        )

    # 7. Validar fecha de nacimiento
    if fecha_nacimiento is not None:
        if (
            not isinstance(fecha_nacimiento, date)
            or fecha_nacimiento > date.today()
        ):
            raise ValidationError(
                "La fecha de nacimiento no es valida."
            )

    # 8. Validar publicacion
    if not isinstance(publicado, bool):
        raise ValidationError(
            "El campo publicado debe ser verdadero o falso."
        )

    # 9. Validar lote antes del registro
    if lote_id is not None:
        try:
            lote = Lote.objects.get(pk=lote_id)
        except (Lote.DoesNotExist, ValueError, TypeError):
            raise ValidationError(
                "El lote seleccionado no existe."
            )

        if lote.estado != "ACTIVO":
            raise ValidationError(
                "No se puede registrar ganado en un lote inactivo."
            )

    # 10. Crear animal sin lote inicialmente
    # El estado inicial siempre sera DISPONIBLE.
    animal = Ganado(
        codigo=codigo,
        nombre_identificador=nombre_identificador,
        raza=raza,
        sexo=sexo,
        precio=precio_decimal,
        fecha_nacimiento=fecha_nacimiento,
        estado="DISPONIBLE",
        publicado=publicado,
        lote_actual=None,
    )

    # Ejecutar validaciones del modelo Django
    animal.full_clean()

    # Guardar el registro en PostgreSQL
    try:
        # Un savepoint permite convertir errores de
        # integridad sin dejar la transaccion inutilizable.
        with transaction.atomic():
            animal.save()
    except IntegrityError:
        raise ValidationError(
            "No se pudo registrar el animal. "
            "Verifique que el codigo sea unico."
        )

    # 11. Registrar ingreso al lote si se selecciono uno
    if lote_id is not None:
        ingresar_ganado_lote(
            ganado_id=animal.pk,
            lote_id=lote_id,
            usuario=usuario,
        )

        animal.refresh_from_db()

    return animal

# ============================================
# BOVIMEC - REGISTRO ADMINISTRATIVO DE LOTES
# ============================================


# ============================================
# REGISTRAR LOTE - BOVIMEC V2
# CANTIDAD INICIAL DE BOVINOS
# ============================================

def registrar_lote(
    codigo,
    nombre,
    usuario,
    descripcion="",
    estado="ACTIVO",
    cantidad_inicial=0,
    fecha_inicio=None,
    machos_iniciales=0,
    hembras_iniciales=0,
):
    from datetime import date

    from django.core.exceptions import ValidationError
    from django.db import IntegrityError, transaction
    from django.utils.dateparse import parse_date

    from ganado.models import Lote

    # ========================================
    # VALIDAR ADMINISTRADOR
    # ========================================
    if (
        usuario is None
        or not usuario.is_authenticated
        or not usuario.is_active
        or not usuario.is_staff
    ):
        raise ValidationError(
            "No tienes autorización para registrar lotes."
        )

    # ========================================
    # LIMPIAR DATOS
    # ========================================
    codigo = (codigo or "").strip().upper()
    nombre = (nombre or "").strip()
    descripcion = (descripcion or "").strip()
    estado = (estado or "ACTIVO").strip().upper()

    # ========================================
    # VALIDAR CAMPOS
    # ========================================
    if not codigo:
        raise ValidationError(
            "El código del lote es obligatorio."
        )

    if not nombre:
        raise ValidationError(
            "El nombre del lote es obligatorio."
        )

    if estado not in ("ACTIVO", "INACTIVO"):
        raise ValidationError(
            "El estado debe ser ACTIVO o INACTIVO."
        )

    # ========================================
    # VALIDAR CANTIDAD INICIAL
    # ========================================
    if (
        isinstance(cantidad_inicial, bool)
        or not isinstance(cantidad_inicial, int)
        or cantidad_inicial < 0
    ):
        raise ValidationError(
            "La cantidad inicial debe ser un número "
            "entero igual o mayor que cero."
        )

    # ========================================
    # VALIDAR FECHA DE INICIO
    # ========================================
    if fecha_inicio == "":
        fecha_inicio = None

    if isinstance(fecha_inicio, str):
        fecha_inicio = parse_date(fecha_inicio)

        if fecha_inicio is None:
            raise ValidationError(
                "La fecha de inicio no es válida."
            )

    if (
        fecha_inicio is not None
        and not isinstance(fecha_inicio, date)
    ):
        raise ValidationError(
            "La fecha de inicio no es válida."
        )

    # ========================================
    # PREPARAR LOTE
    # ========================================
    lote = Lote(
        codigo=codigo,
        nombre=nombre,
        descripcion=descripcion,
        estado=estado,
        cantidad_inicial=cantidad_inicial,
        fecha_inicio=fecha_inicio,
        machos_iniciales=machos_iniciales,
        hembras_iniciales=hembras_iniciales,
    )

    # Validaciones del modelo Django.
    lote.full_clean()

    # ========================================
    # GUARDAR EN POSTGRESQL
    # ========================================
    try:
        with transaction.atomic():
            lote.save()

    except IntegrityError:
        raise ValidationError(
            "No se pudo registrar el lote. "
            "Verifica que el código sea único."
        )

    return lote


    from django.core.exceptions import ValidationError
    from django.db import transaction
    from ganado.models import Lote

    # Verificar permisos administrativos
    if (
        usuario is None
        or not usuario.is_authenticated
        or not usuario.is_active
        or not usuario.is_staff
    ):
        raise ValidationError(
            "No tienes autorización para registrar lotes."
        )

    # Limpiar los datos
    codigo = (codigo or "").strip().upper()
    nombre = (nombre or "").strip()
    descripcion = (descripcion or "").strip()
    estado = (estado or "").strip().upper()

    # Validar campos obligatorios
    if not codigo:
        raise ValidationError(
            "El código del lote es obligatorio."
        )

    if not nombre:
        raise ValidationError(
            "El nombre del lote es obligatorio."
        )

    # Validar estado
    if estado not in ["ACTIVO", "INACTIVO"]:
        raise ValidationError(
            "El estado debe ser ACTIVO o INACTIVO."
        )

    # Guardar en PostgreSQL
    with transaction.atomic():

        if Lote.objects.filter(codigo=codigo).exists():
            raise ValidationError(
                "Ya existe un lote con ese código."
            )

        lote = Lote(
            codigo=codigo,
            nombre=nombre,
            descripcion=descripcion,
            estado=estado,
        )

        lote.full_clean()
        lote.save()

    return lote

# =============================================
# BOVIMEC - EDICIÓN ADMINISTRATIVA DE LOTES
# =============================================

@transaction.atomic
def archivar_lote(lote_id):
    lote = Lote.objects.select_for_update().filter(pk=lote_id).first()
    if lote is None:
        raise ValidationError("El lote seleccionado no existe.")
    if lote.archivado_en is None:
        lote.archivado_en = timezone.now()
        lote.estado = "INACTIVO"
        lote.save(update_fields=["archivado_en", "estado"])
    return lote


def editar_lote(
    lote_id,
    nombre,
    descripcion,
    estado,
    usuario,
    machos_iniciales=None,
    hembras_iniciales=None,
):
    from django.core.exceptions import ValidationError
    from django.db import transaction
    from django.db.models import Count

    from ganado.models import Lote

    # Verificar autorización administrativa
    if (
        usuario is None
        or not usuario.is_authenticated
        or not usuario.is_active
        or not usuario.is_staff
    ):
        raise ValidationError(
            "No tienes autorización para editar lotes."
        )

    # Limpiar los datos recibidos
    nombre = (nombre or "").strip()
    descripcion = (descripcion or "").strip()
    estado = (estado or "").strip().upper()

    # Validar nombre obligatorio
    if not nombre:
        raise ValidationError(
            "El nombre del lote es obligatorio."
        )

    # Validar estado
    if estado not in ("ACTIVO", "INACTIVO"):
        raise ValidationError(
            "El estado del lote no es válido."
        )

    # Operación protegida por transacción
    with transaction.atomic():

        lote = (
            Lote.objects
            .select_for_update()
            .filter(pk=lote_id)
            .first()
        )

        if lote is None:
            raise ValidationError(
                "El lote seleccionado no existe."
            )

        lote.validar_disponible()

        # Verificar animales asignados actualmente
        total_animales = lote.animales.count()

        if estado == "INACTIVO" and total_animales > 0:
            raise ValidationError(
                "No se puede desactivar un lote que "
                "todavía tiene animales asignados. "
                "Primero traslade o retire los animales."
            )

        # Actualizar solamente campos editables
        lote.nombre = nombre
        lote.descripcion = descripcion
        lote.estado = estado
        if machos_iniciales is not None:
            lote.machos_iniciales = machos_iniciales
        if hembras_iniciales is not None:
            lote.hembras_iniciales = hembras_iniciales

        # Validar antes de guardar
        lote.full_clean()

        lote.save(
            update_fields=[
                "nombre",
                "descripcion",
                "estado",
                "machos_iniciales",
                "hembras_iniciales",
            ]
        )

        return lote

