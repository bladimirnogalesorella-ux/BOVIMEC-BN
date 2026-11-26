# backend/comercial/management/commands/vencer_reservas.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../../../backend/comercial/management/commands/vencer_reservas.py)

15 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.core.management.base import BaseCommand ` | Importa ` BaseCommand ` desde ` django.core.management.base `. |
| 4 | ` from comercial.reservas_services import vencer_reservas ` | Importa ` vencer_reservas ` desde ` comercial.reservas_services `. |
| 7 | ` class Command(BaseCommand): ` | Define la clase ` Command ` que hereda de ` BaseCommand `. |
| 8 | ` help = ( ` | Asigna ` 'Procesa las reservas vencidas de BoviMec y libera los animales correspondientes.' ` a ` help `. |
| 9 | ` "Procesa las reservas vencidas de BoviMec " ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 10 | ` "y libera los animales correspondientes." ` | Aporta un valor o parte de la instrucción iniciada en la línea 8. |
| 11 | ` ) ` | Delimita la estructura de la instrucción de la línea 8. |
| 13 | ` def handle(self, *args, **options): ` | Define la función ` handle ` con los parámetros ` self `. |
| 14 | ` total = vencer_reservas() ` | Asigna ` vencer_reservas() ` a ` total `. |
| 16 | ` self.stdout.write( ` | Escribe el contenido indicado en el documento o flujo. |
| 17 | ` self.style.SUCCESS( ` | Invoca ` self.style.SUCCESS ` con los argumentos indicados. |
| 18 | ` f"Proceso completado. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 19 | ` f"Reservas vencidas procesadas: {total}" ` | Aporta un valor o parte de la instrucción iniciada en la línea 16. |
| 20 | ` ) ` | Delimita la estructura de la instrucción de la línea 16. |
| 21 | ` ) ` | Delimita la estructura de la instrucción de la línea 16. |
