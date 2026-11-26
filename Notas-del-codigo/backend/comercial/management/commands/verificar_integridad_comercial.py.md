# backend/comercial/management/commands/verificar_integridad_comercial.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../../../backend/comercial/management/commands/verificar_integridad_comercial.py)

202 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from decimal import Decimal ` | Importa ` Decimal ` desde ` decimal `. |
| 4 | ` from django.core.management.base import BaseCommand ` | Importa ` BaseCommand ` desde ` django.core.management.base `. |
| 5 | ` from django.db.models import Count ` | Importa ` Count ` desde ` django.db.models `. |
| 6 | ` from django.utils import timezone ` | Importa ` timezone ` desde ` django.utils `. |
| 8 | ` from comercial.models import ( ` | Importa ` Venta, Reserva, DetalleVenta, DetalleReserva ` desde ` comercial.models `. |
| 9 | ` Venta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 10 | ` Reserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 11 | ` DetalleVenta, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 12 | ` DetalleReserva, ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 13 | ` ) ` | Delimita la estructura de la instrucción de la línea 8. |
| 16 | ` class Command(BaseCommand): ` | Define la clase ` Command ` que hereda de ` BaseCommand `. |
| 17 | ` help = "Verifica la integridad comercial de BoviMec" ` | Asigna ` 'Verifica la integridad comercial de BoviMec' ` a ` help `. |
| 19 | ` def handle(self, *args, **options): ` | Define la función ` handle ` con los parámetros ` self `. |
| 20 | ` errores = [] ` | Asigna ` [] ` a ` errores `. |
| 21 | ` advertencias = [] ` | Asigna ` [] ` a ` advertencias `. |
| 23 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 24 | ` "\nBOVIMEC - VERIFICACION DE INTEGRIDAD" ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 26 | ` self.stdout.write("=" * 45) ` | Escribe el contenido indicado en el documento o flujo. |
| 28 | ` # ====================================== ` | Comentario o separador visual del código. |
| 29 | ` # VERIFICAR VENTAS ` | Comentario que describe ` VERIFICAR VENTAS `. |
| 30 | ` # ====================================== ` | Comentario o separador visual del código. |
| 32 | ` ventas = ( ` | Asigna el resultado de ` Venta.objects.select_related('reserva', 'comprador').prefetch_related('detalles__ganado').all ` a ` ventas `. |
| 33 | ` Venta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 32. |
| 34 | ` .select_related("reserva", "comprador") ` | Incluye relaciones en la misma consulta. |
| 35 | ` .prefetch_related("detalles__ganado") ` | Precarga relaciones en consultas agrupadas. |
| 36 | ` .all() ` | Invoca ` .all ` con los argumentos indicados. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 32. |
| 39 | ` for venta in ventas: ` | Recorre ` ventas ` y asigna cada elemento a ` venta `. |
| 40 | ` detalles = list(venta.detalles.all()) ` | Asigna ` list(venta.detalles.all()) ` a ` detalles `. |
| 42 | ` if not detalles: ` | Ejecuta esta rama si se cumple ` not detalles `. |
| 43 | ` errores.append( ` | Añade el elemento indicado al final de la colección. |
| 44 | ` f"Venta {venta.numero_venta}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 45 | ` "no tiene animales." ` | Aporta un valor o parte de la instrucción iniciada en la línea 43. |
| 46 | ` ) ` | Delimita la estructura de la instrucción de la línea 43. |
| 47 | ` continue ` | Salta a la siguiente iteración. |
| 49 | ` total_calculado = sum( ` | Asigna el resultado de ` sum ` a ` total_calculado `. |
| 50 | ` ( ` | Delimita la estructura de la instrucción de la línea 49. |
| 51 | ` detalle.precio_venta ` | Aporta un valor o parte de la instrucción iniciada en la línea 49. |
| 52 | ` for detalle in detalles ` | Recorre los elementos según ` detalle in detalles `. |
| 53 | ` ), ` | Delimita la estructura de la instrucción de la línea 49. |
| 54 | ` Decimal("0.00"), ` | Invoca ` Decimal ` con los argumentos indicados. |
| 55 | ` ) ` | Delimita la estructura de la instrucción de la línea 49. |
| 57 | ` if venta.total != total_calculado: ` | Ejecuta esta rama si se cumple ` venta.total != total_calculado `. |
| 58 | ` errores.append( ` | Añade el elemento indicado al final de la colección. |
| 59 | ` f"Venta {venta.numero_venta}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 60 | ` "el total no coincide." ` | Aporta un valor o parte de la instrucción iniciada en la línea 58. |
| 61 | ` ) ` | Delimita la estructura de la instrucción de la línea 58. |
| 63 | ` # Comprobar ventas confirmadas ` | Comentario que describe ` Comprobar ventas confirmadas `. |
| 64 | ` if venta.estado == "CONFIRMADA": ` | Ejecuta esta rama si se cumple ` venta.estado == 'CONFIRMADA' `. |
| 65 | ` for detalle in detalles: ` | Recorre ` detalles ` y asigna cada elemento a ` detalle `. |
| 66 | ` animal = detalle.ganado ` | Asigna ` detalle.ganado ` a ` animal `. |
| 68 | ` if animal.estado != "VENDIDO": ` | Ejecuta esta rama si se cumple ` animal.estado != 'VENDIDO' `. |
| 69 | ` errores.append( ` | Añade el elemento indicado al final de la colección. |
| 70 | ` f"Animal {animal.codigo}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 71 | ` "tiene venta confirmada, " ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 72 | ` "pero no figura como VENDIDO." ` | Aporta un valor o parte de la instrucción iniciada en la línea 69. |
| 73 | ` ) ` | Delimita la estructura de la instrucción de la línea 69. |
| 75 | ` if animal.lote_actual_id is not None: ` | Ejecuta esta rama si se cumple ` animal.lote_actual_id is not None `. |
| 76 | ` errores.append( ` | Añade el elemento indicado al final de la colección. |
| 77 | ` f"Animal {animal.codigo}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 76. |
| 78 | ` "fue vendido, pero sigue " ` | Aporta un valor o parte de la instrucción iniciada en la línea 76. |
| 79 | ` "asignado a un lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 76. |
| 80 | ` ) ` | Delimita la estructura de la instrucción de la línea 76. |
| 82 | ` if animal.publicado: ` | Ejecuta esta rama si se cumple ` animal.publicado `. |
| 83 | ` errores.append( ` | Añade el elemento indicado al final de la colección. |
| 84 | ` f"Animal {animal.codigo}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 85 | ` "fue vendido, pero sigue " ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 86 | ` "publicado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 83. |
| 87 | ` ) ` | Delimita la estructura de la instrucción de la línea 83. |
| 89 | ` # Comprobar relación con reserva ` | Comentario que describe ` Comprobar relación con reserva `. |
| 90 | ` if venta.reserva_id is not None: ` | Ejecuta esta rama si se cumple ` venta.reserva_id is not None `. |
| 91 | ` reserva = venta.reserva ` | Asigna ` venta.reserva ` a ` reserva `. |
| 93 | ` if ( ` | Ejecuta esta rama si se cumple ` venta.comprador_id != reserva.comprador_id `. |
| 94 | ` venta.comprador_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 95 | ` != reserva.comprador_id ` | Aporta un valor o parte de la instrucción iniciada en la línea 93. |
| 96 | ` ): ` | Delimita la estructura de la instrucción de la línea 93. |
| 97 | ` errores.append( ` | Añade el elemento indicado al final de la colección. |
| 98 | ` f"Venta {venta.numero_venta}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 99 | ` "el comprador no coincide " ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 100 | ` "con el de la reserva." ` | Aporta un valor o parte de la instrucción iniciada en la línea 97. |
| 101 | ` ) ` | Delimita la estructura de la instrucción de la línea 97. |
| 103 | ` ids_reservados = set( ` | Asigna el resultado de ` set ` a ` ids_reservados `. |
| 104 | ` DetalleReserva.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 105 | ` reserva_id=reserva.pk ` | Asigna o pasa ` reserva.pk ` al nombre ` reserva_id `. |
| 106 | ` ).values_list( ` | Invoca ` .values_list ` con los argumentos indicados. |
| 107 | ` "ganado_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 103. |
| 108 | ` flat=True, ` | Asigna o pasa ` True ` al nombre ` flat `. |
| 109 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
| 110 | ` ) ` | Delimita la estructura de la instrucción de la línea 103. |
| 112 | ` for detalle in detalles: ` | Recorre ` detalles ` y asigna cada elemento a ` detalle `. |
| 113 | ` if detalle.ganado_id not in ids_reservados: ` | Ejecuta esta rama si se cumple ` detalle.ganado_id not in ids_reservados `. |
| 114 | ` errores.append( ` | Añade el elemento indicado al final de la colección. |
| 115 | ` f"Venta {venta.numero_venta}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 116 | ` "incluye un animal ajeno " ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 117 | ` "a su reserva." ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 118 | ` ) ` | Delimita la estructura de la instrucción de la línea 114. |
| 120 | ` # ====================================== ` | Comentario o separador visual del código. |
| 121 | ` # DETECTAR VENTAS DUPLICADAS ` | Comentario que describe ` DETECTAR VENTAS DUPLICADAS `. |
| 122 | ` # ====================================== ` | Comentario o separador visual del código. |
| 124 | ` duplicados = ( ` | Asigna el resultado de ` DetalleVenta.objects.filter(venta__estado='CONFIRMADA').values('ganado_id').annotate(cantidad=Count('venta_id', distinct=True)).filter ` a ` duplicados `. |
| 125 | ` DetalleVenta.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 126 | ` .filter(venta__estado="CONFIRMADA") ` | Filtra los resultados con los criterios indicados. |
| 127 | ` .values("ganado_id") ` | Invoca ` .values ` con los argumentos indicados. |
| 128 | ` .annotate( ` | Añade un cálculo a cada resultado. |
| 129 | ` cantidad=Count( ` | Asigna o pasa ` Count( ` al nombre ` cantidad `. |
| 130 | ` "venta_id", ` | Aporta un valor o parte de la instrucción iniciada en la línea 124. |
| 131 | ` distinct=True, ` | Asigna o pasa ` True ` al nombre ` distinct `. |
| 132 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 134 | ` .filter(cantidad__gt=1) ` | Filtra los resultados con los criterios indicados. |
| 135 | ` ) ` | Delimita la estructura de la instrucción de la línea 124. |
| 137 | ` for duplicado in duplicados: ` | Recorre ` duplicados ` y asigna cada elemento a ` duplicado `. |
| 138 | ` errores.append( ` | Añade el elemento indicado al final de la colección. |
| 139 | ` f"Animal ID {duplicado['ganado_id']}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 140 | ` "aparece en varias ventas confirmadas." ` | Aporta un valor o parte de la instrucción iniciada en la línea 138. |
| 141 | ` ) ` | Delimita la estructura de la instrucción de la línea 138. |
| 143 | ` # ====================================== ` | Comentario o separador visual del código. |
| 144 | ` # VERIFICAR RESERVAS ` | Comentario que describe ` VERIFICAR RESERVAS `. |
| 145 | ` # ====================================== ` | Comentario o separador visual del código. |
| 147 | ` reservas = ( ` | Asigna el resultado de ` Reserva.objects.prefetch_related('detalles__ganado').all ` a ` reservas `. |
| 148 | ` Reserva.objects ` | Aporta un valor o parte de la instrucción iniciada en la línea 147. |
| 149 | ` .prefetch_related("detalles__ganado") ` | Precarga relaciones en consultas agrupadas. |
| 150 | ` .all() ` | Invoca ` .all ` con los argumentos indicados. |
| 151 | ` ) ` | Delimita la estructura de la instrucción de la línea 147. |
| 153 | ` ahora = timezone.now() ` | Asigna ` timezone.now() ` a ` ahora `. |
| 155 | ` for reserva in reservas: ` | Recorre ` reservas ` y asigna cada elemento a ` reserva `. |
| 156 | ` detalles = list(reserva.detalles.all()) ` | Asigna ` list(reserva.detalles.all()) ` a ` detalles `. |
| 158 | ` if reserva.estado == "ACTIVA": ` | Ejecuta esta rama si se cumple ` reserva.estado == 'ACTIVA' `. |
| 159 | ` if reserva.fecha_vencimiento <= ahora: ` | Ejecuta esta rama si se cumple ` reserva.fecha_vencimiento <= ahora `. |
| 160 | ` advertencias.append( ` | Añade el elemento indicado al final de la colección. |
| 161 | ` f"Reserva #{reserva.pk}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 160. |
| 162 | ` "sigue ACTIVA, pero ya venció." ` | Aporta un valor o parte de la instrucción iniciada en la línea 160. |
| 163 | ` ) ` | Delimita la estructura de la instrucción de la línea 160. |
| 165 | ` for detalle in detalles: ` | Recorre ` detalles ` y asigna cada elemento a ` detalle `. |
| 166 | ` if detalle.ganado.estado not in ( ` | Ejecuta esta rama si se cumple ` detalle.ganado.estado not in ('RESERVADO', 'VENDIDO') `. |
| 167 | ` "RESERVADO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 168 | ` "VENDIDO", ` | Aporta un valor o parte de la instrucción iniciada en la línea 166. |
| 169 | ` ): ` | Delimita la estructura de la instrucción de la línea 166. |
| 170 | ` errores.append( ` | Añade el elemento indicado al final de la colección. |
| 171 | ` f"Reserva #{reserva.pk}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 172 | ` f"el animal " ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 173 | ` f"{detalle.ganado.codigo} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 174 | ` "tiene un estado incompatible." ` | Aporta un valor o parte de la instrucción iniciada en la línea 170. |
| 175 | ` ) ` | Delimita la estructura de la instrucción de la línea 170. |
| 177 | ` if reserva.estado == "CONCRETADA": ` | Ejecuta esta rama si se cumple ` reserva.estado == 'CONCRETADA' `. |
| 178 | ` for detalle in detalles: ` | Recorre ` detalles ` y asigna cada elemento a ` detalle `. |
| 179 | ` if detalle.ganado.estado != "VENDIDO": ` | Ejecuta esta rama si se cumple ` detalle.ganado.estado != 'VENDIDO' `. |
| 180 | ` errores.append( ` | Añade el elemento indicado al final de la colección. |
| 181 | ` f"Reserva #{reserva.pk}: " ` | Aporta un valor o parte de la instrucción iniciada en la línea 180. |
| 182 | ` "está CONCRETADA, pero " ` | Aporta un valor o parte de la instrucción iniciada en la línea 180. |
| 183 | ` f"el animal " ` | Aporta un valor o parte de la instrucción iniciada en la línea 180. |
| 184 | ` f"{detalle.ganado.codigo} " ` | Aporta un valor o parte de la instrucción iniciada en la línea 180. |
| 185 | ` "no está vendido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 180. |
| 186 | ` ) ` | Delimita la estructura de la instrucción de la línea 180. |
| 188 | ` # ====================================== ` | Comentario o separador visual del código. |
| 189 | ` # MOSTRAR RESULTADOS ` | Comentario que describe ` MOSTRAR RESULTADOS `. |
| 190 | ` # ====================================== ` | Comentario o separador visual del código. |
| 192 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 193 | ` f"\nVentas analizadas: {ventas.count()}" ` | Cuenta los elementos que coinciden. |
| 194 | ` ) ` | Delimita la estructura de la instrucción de la línea 192. |
| 196 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 197 | ` f"Reservas analizadas: {reservas.count()}" ` | Cuenta los elementos que coinciden. |
| 198 | ` ) ` | Delimita la estructura de la instrucción de la línea 196. |
| 200 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 201 | ` f"Errores encontrados: {len(errores)}" ` | Invoca ` len ` con los argumentos indicados. |
| 202 | ` ) ` | Delimita la estructura de la instrucción de la línea 200. |
| 204 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 205 | ` f"Advertencias: {len(advertencias)}" ` | Invoca ` len ` con los argumentos indicados. |
| 206 | ` ) ` | Delimita la estructura de la instrucción de la línea 204. |
| 208 | ` for error in errores: ` | Recorre ` errores ` y asigna cada elemento a ` error `. |
| 209 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 210 | ` self.style.ERROR( ` | Invoca ` self.style.ERROR ` con los argumentos indicados. |
| 211 | ` f"ERROR: {error}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 209. |
| 212 | ` ) ` | Delimita la estructura de la instrucción de la línea 209. |
| 213 | ` ) ` | Delimita la estructura de la instrucción de la línea 209. |
| 215 | ` for advertencia in advertencias: ` | Recorre ` advertencias ` y asigna cada elemento a ` advertencia `. |
| 216 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 217 | ` self.style.WARNING( ` | Invoca ` self.style.WARNING ` con los argumentos indicados. |
| 218 | ` f"AVISO: {advertencia}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 216. |
| 219 | ` ) ` | Delimita la estructura de la instrucción de la línea 216. |
| 220 | ` ) ` | Delimita la estructura de la instrucción de la línea 216. |
| 222 | ` if not errores and not advertencias: ` | Ejecuta esta rama si se cumple ` not errores and (not advertencias) `. |
| 223 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 224 | ` self.style.SUCCESS( ` | Invoca ` self.style.SUCCESS ` con los argumentos indicados. |
| 225 | ` "\nVERIFICACION COMPLETADA SIN " ` | Aporta un valor o parte de la instrucción iniciada en la línea 223. |
| 226 | ` "INCONSISTENCIAS DETECTADAS." ` | Aporta un valor o parte de la instrucción iniciada en la línea 223. |
| 227 | ` ) ` | Delimita la estructura de la instrucción de la línea 223. |
| 228 | ` ) ` | Delimita la estructura de la instrucción de la línea 223. |
| 229 | ` elif not errores: ` | Ejecuta esta rama si se cumple ` not errores `. |
| 230 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 231 | ` self.style.WARNING( ` | Invoca ` self.style.WARNING ` con los argumentos indicados. |
| 232 | ` "\nVERIFICACION COMPLETADA " ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 233 | ` "CON ADVERTENCIAS." ` | Aporta un valor o parte de la instrucción iniciada en la línea 230. |
| 234 | ` ) ` | Delimita la estructura de la instrucción de la línea 230. |
| 235 | ` ) ` | Delimita la estructura de la instrucción de la línea 230. |
| 236 | ` else: ` | Ejecuta la rama alternativa cuando la condición anterior no se cumple. |
| 237 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 238 | ` self.style.ERROR( ` | Invoca ` self.style.ERROR ` con los argumentos indicados. |
| 239 | ` "\nSE DETECTARON INCONSISTENCIAS." ` | Aporta un valor o parte de la instrucción iniciada en la línea 237. |
| 240 | ` ) ` | Delimita la estructura de la instrucción de la línea 237. |
| 241 | ` ) ` | Delimita la estructura de la instrucción de la línea 237. |
