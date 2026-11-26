# backend/ganado/forms.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../backend/ganado/forms.py)

169 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django import forms ` | Importa ` forms ` desde ` django `. |
| 3 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 5 | ` from .models import Ganado, Lote ` | Importa ` Ganado, Lote ` desde ` .models `. |
| 8 | ` class IngresoGanadoLoteForm(forms.Form): ` | Define la clase ` IngresoGanadoLoteForm ` que hereda de ` forms.Form `. |
| 9 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 10 | ` Formulario para seleccionar un animal y el lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 11 | ` donde será ingresado. ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 12 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 14 | ` ganado = forms.ModelChoiceField( ` | Asigna el resultado de ` forms.ModelChoiceField ` a ` ganado `. |
| 15 | ` queryset=Ganado.objects.none(), ` | Asigna o pasa ` Ganado.objects.none() ` al nombre ` queryset `. |
| 16 | ` label="Animal", ` | Asigna o pasa ` "Animal" ` al nombre ` label `. |
| 17 | ` empty_label="Seleccione un animal" ` | Asigna o pasa ` "Seleccione un animal" ` al nombre ` empty_label `. |
| 18 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 20 | ` lote_destino = forms.ModelChoiceField( ` | Asigna el resultado de ` forms.ModelChoiceField ` a ` lote_destino `. |
| 21 | ` queryset=Lote.objects.none(), ` | Asigna o pasa ` Lote.objects.none() ` al nombre ` queryset `. |
| 22 | ` label="Lote de destino", ` | Asigna o pasa ` "Lote de destino" ` al nombre ` label `. |
| 23 | ` empty_label="Seleccione un lote" ` | Asigna o pasa ` "Seleccione un lote" ` al nombre ` empty_label `. |
| 24 | ` ) ` | Delimita la estructura de la instrucción de la línea 20. |
| 26 | ` def __init__(self, *args, **kwargs): ` | Define la función ` __init__ ` con los parámetros ` self `. |
| 27 | ` super().__init__(*args, **kwargs) ` | Invoca ` super().__init__ ` con los argumentos indicados. |
| 29 | ` # Mostrar únicamente animales sin lote y no vendidos ` | Comentario que describe ` Mostrar únicamente animales sin lote y no vendidos `. |
| 30 | ` self.fields["ganado"].queryset = ( ` | Asigna el resultado de ` Ganado.objects.filter(lote_actual__isnull=True).exclude(estado='VENDIDO').select_related('raza').order_by ` a ` self.fields['ganado'].queryset `. |
| 31 | ` Ganado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 32 | ` lote_actual__isnull=True ` | Asigna o pasa ` True ` al nombre ` lote_actual__isnull `. |
| 33 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 34 | ` .exclude(estado="VENDIDO") ` | Excluye los resultados que coinciden con los criterios indicados. |
| 35 | ` .select_related("raza") ` | Incluye relaciones en la misma consulta. |
| 36 | ` .order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 37 | ` ) ` | Delimita la estructura de la instrucción de la línea 30. |
| 39 | ` # Mostrar únicamente lotes activos ` | Comentario que describe ` Mostrar únicamente lotes activos `. |
| 40 | ` self.fields["lote_destino"].queryset = ( ` | Asigna el resultado de ` Lote.objects.filter(estado='ACTIVO').order_by ` a ` self.fields['lote_destino'].queryset `. |
| 41 | ` Lote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 42 | ` estado="ACTIVO" ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 43 | ` ).order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 44 | ` ) ` | Delimita la estructura de la instrucción de la línea 40. |
| 46 | ` def clean(self): ` | Define la función ` clean ` con los parámetros ` self `. |
| 47 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 48 | ` Validar que el animal todavía esté disponible ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 49 | ` para ingresar a un lote. ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 50 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 47. |
| 51 | ` cleaned_data = super().clean() ` | Asigna ` super().clean() ` a ` cleaned_data `. |
| 53 | ` ganado = cleaned_data.get("ganado") ` | Asigna ` cleaned_data.get('ganado') ` a ` ganado `. |
| 54 | ` lote_destino = cleaned_data.get("lote_destino") ` | Asigna ` cleaned_data.get('lote_destino') ` a ` lote_destino `. |
| 56 | ` if ganado and ganado.lote_actual_id is not None: ` | Ejecuta esta rama si se cumple ` ganado and ganado.lote_actual_id is not None `. |
| 57 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 58 | ` "El animal ya pertenece a un lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 57. |
| 59 | ` ) ` | Delimita la estructura de la instrucción de la línea 57. |
| 61 | ` if ganado and ganado.estado == "VENDIDO": ` | Ejecuta esta rama si se cumple ` ganado and ganado.estado == 'VENDIDO' `. |
| 62 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 63 | ` "No se puede ingresar un animal vendido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 62. |
| 64 | ` ) ` | Delimita la estructura de la instrucción de la línea 62. |
| 66 | ` if lote_destino and lote_destino.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` lote_destino and lote_destino.estado != 'ACTIVO' `. |
| 67 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 68 | ` "El lote de destino debe estar activo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 67. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 67. |
| 71 | ` return cleaned_data ` | Devuelve ` cleaned_data ` al llamador. |
| 73 | ` # FORMULARIO PARA TRASLADAR GANADO ENTRE LOTES ` | Comentario que describe ` FORMULARIO PARA TRASLADAR GANADO ENTRE LOTES `. |
| 74 | ` class TrasladoGanadoLoteForm(forms.Form): ` | Define la clase ` TrasladoGanadoLoteForm ` que hereda de ` forms.Form `. |
| 75 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 76 | ` Permite seleccionar un animal que pertenece a un lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 77 | ` y elegir un lote activo como destino. ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 78 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 75. |
| 80 | ` ganado = forms.ModelChoiceField( ` | Asigna el resultado de ` forms.ModelChoiceField ` a ` ganado `. |
| 81 | ` queryset=Ganado.objects.none(), ` | Asigna o pasa ` Ganado.objects.none() ` al nombre ` queryset `. |
| 82 | ` label="Animal a trasladar", ` | Asigna o pasa ` "Animal a trasladar" ` al nombre ` label `. |
| 83 | ` empty_label="Seleccione un animal" ` | Asigna o pasa ` "Seleccione un animal" ` al nombre ` empty_label `. |
| 84 | ` ) ` | Delimita la estructura de la instrucción de la línea 80. |
| 86 | ` lote_destino = forms.ModelChoiceField( ` | Asigna el resultado de ` forms.ModelChoiceField ` a ` lote_destino `. |
| 87 | ` queryset=Lote.objects.none(), ` | Asigna o pasa ` Lote.objects.none() ` al nombre ` queryset `. |
| 88 | ` label="Nuevo lote de destino", ` | Asigna o pasa ` "Nuevo lote de destino" ` al nombre ` label `. |
| 89 | ` empty_label="Seleccione un lote" ` | Asigna o pasa ` "Seleccione un lote" ` al nombre ` empty_label `. |
| 90 | ` ) ` | Delimita la estructura de la instrucción de la línea 86. |
| 92 | ` def __init__(self, *args, **kwargs): ` | Define la función ` __init__ ` con los parámetros ` self `. |
| 93 | ` super().__init__(*args, **kwargs) ` | Invoca ` super().__init__ ` con los argumentos indicados. |
| 95 | ` # Mostrar animales que pertenecen a un lote ` | Comentario que describe ` Mostrar animales que pertenecen a un lote `. |
| 96 | ` # y que no están vendidos. ` | Comentario que describe ` y que no están vendidos. `. |
| 97 | ` self.fields["ganado"].queryset = ( ` | Asigna el resultado de ` Ganado.objects.filter(lote_actual__isnull=False).exclude(estado='VENDIDO').select_related('raza', 'lote_actual').order_by ` a ` self.fields['ganado'].queryset `. |
| 98 | ` Ganado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 99 | ` lote_actual__isnull=False ` | Asigna o pasa ` False ` al nombre ` lote_actual__isnull `. |
| 100 | ` ) ` | Delimita la estructura de la instrucción de la línea 97. |
| 101 | ` .exclude(estado="VENDIDO") ` | Excluye los resultados que coinciden con los criterios indicados. |
| 102 | ` .select_related("raza", "lote_actual") ` | Incluye relaciones en la misma consulta. |
| 103 | ` .order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 104 | ` ) ` | Delimita la estructura de la instrucción de la línea 97. |
| 106 | ` # Mostrar solamente lotes activos. ` | Comentario que describe ` Mostrar solamente lotes activos. `. |
| 107 | ` self.fields["lote_destino"].queryset = ( ` | Asigna el resultado de ` Lote.objects.filter(estado='ACTIVO').order_by ` a ` self.fields['lote_destino'].queryset `. |
| 108 | ` Lote.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 109 | ` estado="ACTIVO" ` | Asigna o pasa ` "ACTIVO" ` al nombre ` estado `. |
| 110 | ` ).order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 111 | ` ) ` | Delimita la estructura de la instrucción de la línea 107. |
| 113 | ` def clean(self): ` | Define la función ` clean ` con los parámetros ` self `. |
| 114 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 115 | ` Comprueba que el traslado tenga un animal válido ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 116 | ` y que el lote de destino sea diferente del actual. ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 117 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 114. |
| 119 | ` cleaned_data = super().clean() ` | Asigna ` super().clean() ` a ` cleaned_data `. |
| 121 | ` ganado = cleaned_data.get("ganado") ` | Asigna ` cleaned_data.get('ganado') ` a ` ganado `. |
| 122 | ` lote_destino = cleaned_data.get("lote_destino") ` | Asigna ` cleaned_data.get('lote_destino') ` a ` lote_destino `. |
| 124 | ` if ganado and ganado.lote_actual_id is None: ` | Ejecuta esta rama si se cumple ` ganado and ganado.lote_actual_id is None `. |
| 125 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 126 | ` "El animal no pertenece a ningún lote. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 127 | ` "Primero debe registrarse su ingreso." ` | Aporta un valor o parte de la instrucción iniciada en la línea 125. |
| 128 | ` ) ` | Delimita la estructura de la instrucción de la línea 125. |
| 130 | ` if ganado and ganado.estado == "VENDIDO": ` | Ejecuta esta rama si se cumple ` ganado and ganado.estado == 'VENDIDO' `. |
| 131 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 132 | ` "No se puede trasladar un animal vendido." ` | Aporta un valor o parte de la instrucción iniciada en la línea 131. |
| 133 | ` ) ` | Delimita la estructura de la instrucción de la línea 131. |
| 135 | ` if lote_destino and lote_destino.estado != "ACTIVO": ` | Ejecuta esta rama si se cumple ` lote_destino and lote_destino.estado != 'ACTIVO' `. |
| 136 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 137 | ` "El lote de destino debe estar activo." ` | Aporta un valor o parte de la instrucción iniciada en la línea 136. |
| 138 | ` ) ` | Delimita la estructura de la instrucción de la línea 136. |
| 140 | ` if ganado and lote_destino: ` | Ejecuta esta rama si se cumple ` ganado and lote_destino `. |
| 141 | ` if ganado.lote_actual_id == lote_destino.pk: ` | Ejecuta esta rama si se cumple ` ganado.lote_actual_id == lote_destino.pk `. |
| 142 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 143 | ` "El animal ya pertenece al lote seleccionado. " ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 144 | ` "Debe elegir un lote diferente." ` | Aporta un valor o parte de la instrucción iniciada en la línea 142. |
| 145 | ` ) ` | Delimita la estructura de la instrucción de la línea 142. |
| 147 | ` return cleaned_data ` | Devuelve ` cleaned_data ` al llamador. |
| 149 | ` # FORMULARIO PARA RETIRAR GANADO DE UN LOTE ` | Comentario que describe ` FORMULARIO PARA RETIRAR GANADO DE UN LOTE `. |
| 150 | ` class SalidaGanadoLoteForm(forms.Form): ` | Define la clase ` SalidaGanadoLoteForm ` que hereda de ` forms.Form `. |
| 151 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 152 | ` Permite seleccionar un animal que pertenece ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 153 | ` a un lote y registrar el motivo de su salida. ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 154 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 151. |
| 156 | ` ganado = forms.ModelChoiceField( ` | Asigna el resultado de ` forms.ModelChoiceField ` a ` ganado `. |
| 157 | ` queryset=Ganado.objects.none(), ` | Asigna o pasa ` Ganado.objects.none() ` al nombre ` queryset `. |
| 158 | ` label="Animal a retirar", ` | Asigna o pasa ` "Animal a retirar" ` al nombre ` label `. |
| 159 | ` empty_label="Seleccione un animal" ` | Asigna o pasa ` "Seleccione un animal" ` al nombre ` empty_label `. |
| 160 | ` ) ` | Delimita la estructura de la instrucción de la línea 156. |
| 162 | ` motivo = forms.CharField( ` | Asigna el resultado de ` forms.CharField ` a ` motivo `. |
| 163 | ` label="Motivo de salida", ` | Asigna o pasa ` "Motivo de salida" ` al nombre ` label `. |
| 164 | ` max_length=255, ` | Asigna o pasa ` 255 ` al nombre ` max_length `. |
| 165 | ` widget=forms.Textarea( ` | Asigna o pasa ` forms.Textarea( ` al nombre ` widget `. |
| 166 | ` attrs={ ` | Asigna o pasa ` { ` al nombre ` attrs `. |
| 167 | ` "rows": 3, ` | Especifica el valor o tipo de ` rows ` mediante ` 3 `. |
| 168 | ` "placeholder": "Indique el motivo de salida" ` | Especifica el valor o tipo de ` placeholder ` mediante ` "Indique el motivo de salida" `. |
| 169 | ` } ` | Delimita la estructura de la instrucción de la línea 162. |
| 170 | ` ) ` | Delimita la estructura de la instrucción de la línea 162. |
| 171 | ` ) ` | Delimita la estructura de la instrucción de la línea 162. |
| 173 | ` def __init__(self, *args, **kwargs): ` | Define la función ` __init__ ` con los parámetros ` self `. |
| 174 | ` super().__init__(*args, **kwargs) ` | Invoca ` super().__init__ ` con los argumentos indicados. |
| 176 | ` # Mostrar animales que pertenecen a un lote ` | Comentario que describe ` Mostrar animales que pertenecen a un lote `. |
| 177 | ` self.fields["ganado"].queryset = ( ` | Asigna el resultado de ` Ganado.objects.filter(lote_actual__isnull=False).select_related('raza', 'lote_actual').order_by ` a ` self.fields['ganado'].queryset `. |
| 178 | ` Ganado.objects.filter( ` | Filtra los resultados con los criterios indicados. |
| 179 | ` lote_actual__isnull=False ` | Asigna o pasa ` False ` al nombre ` lote_actual__isnull `. |
| 180 | ` ) ` | Delimita la estructura de la instrucción de la línea 177. |
| 181 | ` .select_related("raza", "lote_actual") ` | Incluye relaciones en la misma consulta. |
| 182 | ` .order_by("codigo") ` | Ordena la consulta por los campos indicados. |
| 183 | ` ) ` | Delimita la estructura de la instrucción de la línea 177. |
| 185 | ` def clean(self): ` | Define la función ` clean ` con los parámetros ` self `. |
| 186 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 187 | ` Validar que el animal pertenezca a un lote ` | Aporta un valor o parte de la instrucción iniciada en la línea 186. |
| 188 | ` y que el motivo de salida sea válido. ` | Aporta un valor o parte de la instrucción iniciada en la línea 186. |
| 189 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 186. |
| 191 | ` cleaned_data = super().clean() ` | Asigna ` super().clean() ` a ` cleaned_data `. |
| 193 | ` ganado = cleaned_data.get("ganado") ` | Asigna ` cleaned_data.get('ganado') ` a ` ganado `. |
| 194 | ` motivo = cleaned_data.get("motivo") ` | Asigna ` cleaned_data.get('motivo') ` a ` motivo `. |
| 196 | ` if ganado and ganado.lote_actual_id is None: ` | Ejecuta esta rama si se cumple ` ganado and ganado.lote_actual_id is None `. |
| 197 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 198 | ` "El animal no pertenece a ningún lote." ` | Aporta un valor o parte de la instrucción iniciada en la línea 197. |
| 199 | ` ) ` | Delimita la estructura de la instrucción de la línea 197. |
| 201 | ` if motivo is not None: ` | Ejecuta esta rama si se cumple ` motivo is not None `. |
| 202 | ` motivo = motivo.strip() ` | Asigna ` motivo.strip() ` a ` motivo `. |
| 204 | ` if not motivo: ` | Ejecuta esta rama si se cumple ` not motivo `. |
| 205 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 206 | ` "Debe indicar el motivo de salida." ` | Aporta un valor o parte de la instrucción iniciada en la línea 205. |
| 207 | ` ) ` | Delimita la estructura de la instrucción de la línea 205. |
| 209 | ` cleaned_data["motivo"] = motivo ` | Asigna ` motivo ` a ` cleaned_data['motivo'] `. |
| 211 | ` return cleaned_data ` | Devuelve ` cleaned_data ` al llamador. |
