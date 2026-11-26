# backend/comercial/migrations/0005_normalizar_compradores_vinculados.py

Migración de Django que registra cambios de estructura o datos.

[Abrir el archivo del proyecto](../../../../backend/comercial/migrations/0005_normalizar_compradores_vinculados.py)

101 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 1 | ` from django.db import migrations ` | Importa ` migrations ` desde ` django.db `. |
| 4 | ` def normalizar_compradores(apps, schema_editor): ` | Define la función ` normalizar_compradores ` con los parámetros ` apps, schema_editor `. |
| 5 | ` Reserva = apps.get_model("comercial", "Reserva") ` | Asigna ` apps.get_model('comercial', 'Reserva') ` a ` Reserva `. |
| 6 | ` Venta = apps.get_model("comercial", "Venta") ` | Asigna ` apps.get_model('comercial', 'Venta') ` a ` Venta `. |
| 8 | ` db = schema_editor.connection.alias ` | Asigna ` schema_editor.connection.alias ` a ` db `. |
| 10 | ` reservas = Reserva.objects.using(db) ` | Asigna ` Reserva.objects.using(db) ` a ` reservas `. |
| 11 | ` ventas = Venta.objects.using(db) ` | Asigna ` Venta.objects.using(db) ` a ` ventas `. |
| 13 | ` # Verificar reservas vinculadas a solicitudes. ` | Comentario que describe ` Verificar reservas vinculadas a solicitudes. `. |
| 14 | ` for reserva in reservas.filter( ` | Recorre el resultado de ` reservas.filter(solicitud__isnull=False).select_related ` y asigna cada elemento a ` reserva `. |
| 15 | ` solicitud__isnull=False ` | Asigna o pasa ` False ` al nombre ` solicitud__isnull `. |
| 16 | ` ).select_related("solicitud"): ` | Incluye relaciones en la misma consulta. |
| 18 | ` comprador_correcto = reserva.solicitud.comprador_id ` | Asigna ` reserva.solicitud.comprador_id ` a ` comprador_correcto `. |
| 20 | ` if ( ` | Ejecuta esta rama si se cumple ` reserva.comprador_id is not None and reserva.comprador_id != comprador_correcto `. |
| 21 | ` reserva.comprador_id is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 22 | ` and reserva.comprador_id != comprador_correcto ` | Aporta un valor o parte de la instrucción iniciada en la línea 20. |
| 23 | ` ): ` | Delimita la estructura de la instrucción de la línea 20. |
| 24 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 25 | ` f"Reserva {reserva.pk}: comprador inconsistente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 24. |
| 26 | ` ) ` | Delimita la estructura de la instrucción de la línea 24. |
| 28 | ` # Verificar ventas vinculadas a reservas. ` | Comentario que describe ` Verificar ventas vinculadas a reservas. `. |
| 29 | ` for venta in ventas.filter( ` | Recorre el resultado de ` ventas.filter(reserva__isnull=False).select_related ` y asigna cada elemento a ` venta `. |
| 30 | ` reserva__isnull=False ` | Asigna o pasa ` False ` al nombre ` reserva__isnull `. |
| 31 | ` ).select_related("reserva__solicitud"): ` | Incluye relaciones en la misma consulta. |
| 33 | ` reserva = venta.reserva ` | Asigna ` venta.reserva ` a ` reserva `. |
| 35 | ` if reserva.solicitud_id is not None: ` | Ejecuta esta rama si se cumple ` reserva.solicitud_id is not None `. |
| 36 | ` comprador_correcto = reserva.solicitud.comprador_id ` | Asigna ` reserva.solicitud.comprador_id ` a ` comprador_correcto `. |
| 37 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 38 | ` comprador_correcto = reserva.comprador_id ` | Asigna ` reserva.comprador_id ` a ` comprador_correcto `. |
| 40 | ` if comprador_correcto is None: ` | Ejecuta esta rama si se cumple ` comprador_correcto is None `. |
| 41 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 42 | ` f"Venta {venta.pk}: reserva sin comprador." ` | Aporta un valor o parte de la instrucción iniciada en la línea 41. |
| 43 | ` ) ` | Delimita la estructura de la instrucción de la línea 41. |
| 45 | ` if ( ` | Ejecuta esta rama si se cumple ` venta.comprador_id is not None and venta.comprador_id != comprador_correcto `. |
| 46 | ` venta.comprador_id is not None ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 47 | ` and venta.comprador_id != comprador_correcto ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 48 | ` ): ` | Delimita la estructura de la instrucción de la línea 45. |
| 49 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 50 | ` f"Venta {venta.pk}: comprador inconsistente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 49. |
| 51 | ` ) ` | Delimita la estructura de la instrucción de la línea 49. |
| 53 | ` # Las operaciones directas necesitan comprador. ` | Comentario que describe ` Las operaciones directas necesitan comprador. `. |
| 54 | ` if reservas.filter( ` | Ejecuta esta rama si se cumple el resultado de ` reservas.filter(solicitud__isnull=True, comprador__isnull=True).exists `. |
| 55 | ` solicitud__isnull=True, ` | Asigna o pasa ` True ` al nombre ` solicitud__isnull `. |
| 56 | ` comprador__isnull=True ` | Asigna o pasa ` True ` al nombre ` comprador__isnull `. |
| 57 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 58 | ` raise ValueError("Existen reservas directas sin comprador.") ` | Lanza la excepción ` ValueError('Existen reservas directas sin comprador.') `. |
| 60 | ` if ventas.filter( ` | Ejecuta esta rama si se cumple el resultado de ` ventas.filter(reserva__isnull=True, comprador__isnull=True).exists `. |
| 61 | ` reserva__isnull=True, ` | Asigna o pasa ` True ` al nombre ` reserva__isnull `. |
| 62 | ` comprador__isnull=True ` | Asigna o pasa ` True ` al nombre ` comprador__isnull `. |
| 63 | ` ).exists(): ` | Comprueba si existe alguna coincidencia. |
| 64 | ` raise ValueError("Existen ventas directas sin comprador.") ` | Lanza la excepción ` ValueError('Existen ventas directas sin comprador.') `. |
| 66 | ` # Eliminar referencias redundantes. ` | Comentario que describe ` Eliminar referencias redundantes. `. |
| 67 | ` reservas.filter( ` | Actualiza los campos indicados. |
| 68 | ` solicitud__isnull=False ` | Asigna o pasa ` False ` al nombre ` solicitud__isnull `. |
| 69 | ` ).update(comprador_id=None) ` | Actualiza los campos indicados. |
| 71 | ` ventas.filter( ` | Actualiza los campos indicados. |
| 72 | ` reserva__isnull=False ` | Asigna o pasa ` False ` al nombre ` reserva__isnull `. |
| 73 | ` ).update(comprador_id=None) ` | Actualiza los campos indicados. |
| 76 | ` def revertir_normalizacion(apps, schema_editor): ` | Define la función ` revertir_normalizacion ` con los parámetros ` apps, schema_editor `. |
| 77 | ` Reserva = apps.get_model("comercial", "Reserva") ` | Asigna ` apps.get_model('comercial', 'Reserva') ` a ` Reserva `. |
| 78 | ` Venta = apps.get_model("comercial", "Venta") ` | Asigna ` apps.get_model('comercial', 'Venta') ` a ` Venta `. |
| 80 | ` db = schema_editor.connection.alias ` | Asigna ` schema_editor.connection.alias ` a ` db `. |
| 82 | ` # Recuperar primero los compradores de las ventas. ` | Comentario que describe ` Recuperar primero los compradores de las ventas. `. |
| 83 | ` for venta in Venta.objects.using(db).filter( ` | Recorre el resultado de ` Venta.objects.using(db).filter(reserva__isnull=False, comprador__isnull=True).select_related ` y asigna cada elemento a ` venta `. |
| 84 | ` reserva__isnull=False, ` | Asigna o pasa ` False ` al nombre ` reserva__isnull `. |
| 85 | ` comprador__isnull=True ` | Asigna o pasa ` True ` al nombre ` comprador__isnull `. |
| 86 | ` ).select_related("reserva__solicitud"): ` | Incluye relaciones en la misma consulta. |
| 88 | ` reserva = venta.reserva ` | Asigna ` venta.reserva ` a ` reserva `. |
| 90 | ` if reserva.solicitud_id is not None: ` | Ejecuta esta rama si se cumple ` reserva.solicitud_id is not None `. |
| 91 | ` comprador_id = reserva.solicitud.comprador_id ` | Asigna ` reserva.solicitud.comprador_id ` a ` comprador_id `. |
| 92 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 93 | ` comprador_id = reserva.comprador_id ` | Asigna ` reserva.comprador_id ` a ` comprador_id `. |
| 95 | ` if comprador_id is None: ` | Ejecuta esta rama si se cumple ` comprador_id is None `. |
| 96 | ` raise ValueError( ` | Lanza la excepción el resultado de ` ValueError `. |
| 97 | ` f"No se puede recuperar el comprador de venta {venta.pk}." ` | Aporta un valor o parte de la instrucción iniciada en la línea 96. |
| 98 | ` ) ` | Delimita la estructura de la instrucción de la línea 96. |
| 100 | ` Venta.objects.using(db).filter( ` | Actualiza los campos indicados. |
| 101 | ` pk=venta.pk ` | Asigna o pasa ` venta.pk ` al nombre ` pk `. |
| 102 | ` ).update(comprador_id=comprador_id) ` | Actualiza los campos indicados. |
| 104 | ` # Recuperar los compradores de las reservas. ` | Comentario que describe ` Recuperar los compradores de las reservas. `. |
| 105 | ` for reserva in Reserva.objects.using(db).filter( ` | Recorre el resultado de ` Reserva.objects.using(db).filter(solicitud__isnull=False, comprador__isnull=True).select_related ` y asigna cada elemento a ` reserva `. |
| 106 | ` solicitud__isnull=False, ` | Asigna o pasa ` False ` al nombre ` solicitud__isnull `. |
| 107 | ` comprador__isnull=True ` | Asigna o pasa ` True ` al nombre ` comprador__isnull `. |
| 108 | ` ).select_related("solicitud"): ` | Incluye relaciones en la misma consulta. |
| 110 | ` Reserva.objects.using(db).filter( ` | Actualiza los campos indicados. |
| 111 | ` pk=reserva.pk ` | Asigna o pasa ` reserva.pk ` al nombre ` pk `. |
| 112 | ` ).update( ` | Actualiza los campos indicados. |
| 113 | ` comprador_id=reserva.solicitud.comprador_id ` | Asigna o pasa ` reserva.solicitud.comprador_id ` al nombre ` comprador_id `. |
| 114 | ` ) ` | Delimita la estructura de la instrucción de la línea 110. |
| 117 | ` class Migration(migrations.Migration): ` | Define la clase ` Migration ` que hereda de ` migrations.Migration `. |
| 119 | ` dependencies = [ ` | Asigna ` [('comercial', '0004_alter_reserva_comprador_alter_venta_comprador')] ` a ` dependencies `. |
| 120 | ` ( ` | Delimita la estructura de la instrucción de la línea 119. |
| 121 | ` "comercial", ` | Aporta un valor o parte de la instrucción iniciada en la línea 119. |
| 122 | ` "0004_alter_reserva_comprador_alter_venta_comprador", ` | Aporta un valor o parte de la instrucción iniciada en la línea 119. |
| 123 | ` ), ` | Delimita la estructura de la instrucción de la línea 119. |
| 124 | ` ] ` | Delimita la estructura de la instrucción de la línea 119. |
| 126 | ` operations = [ ` | Asigna ` [migrations.RunPython(normalizar_compradores, revertir_normalizacion)] ` a ` operations `. |
| 127 | ` migrations.RunPython( ` | Invoca ` migrations.RunPython ` con los argumentos indicados. |
| 128 | ` normalizar_compradores, ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 129 | ` revertir_normalizacion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 126. |
| 130 | ` ), ` | Delimita la estructura de la instrucción de la línea 126. |
| 131 | ` ] ` | Delimita la estructura de la instrucción de la línea 126. |
