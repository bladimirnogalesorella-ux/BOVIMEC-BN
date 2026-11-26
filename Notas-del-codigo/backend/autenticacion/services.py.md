# backend/autenticacion/services.py

Funciones de servicio para coordinar operaciones, requisitos de datos y llamadas a la API.

[Abrir el archivo del proyecto](../../../backend/autenticacion/services.py)

35 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.contrib.auth import authenticate, login, logout ` | Importa ` authenticate, login, logout ` desde ` django.contrib.auth `. |
| 3 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 6 | ` def iniciar_sesion_administrador(request, usuario, contrasena): ` | Define la función ` iniciar_sesion_administrador ` con los parámetros ` request, usuario, contrasena `. |
| 7 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 8 | ` Autentica a un administrador de BoviMec. ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 10 | ` Solo permite usuarios activos con acceso administrativo. ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 11 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 13 | ` if not isinstance(usuario, str) or not usuario.strip(): ` | Ejecuta esta rama si se cumple ` not isinstance(usuario, str) or not usuario.strip() `. |
| 14 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 15 | ` "Debe ingresar su nombre de usuario." ` | Aporta un valor o parte de la instrucción iniciada en la línea 14. |
| 16 | ` ) ` | Delimita la estructura de la instrucción de la línea 14. |
| 18 | ` if not isinstance(contrasena, str) or not contrasena: ` | Ejecuta esta rama si se cumple ` not isinstance(contrasena, str) or not contrasena `. |
| 19 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 20 | ` "Debe ingresar su contraseña." ` | Aporta un valor o parte de la instrucción iniciada en la línea 19. |
| 21 | ` ) ` | Delimita la estructura de la instrucción de la línea 19. |
| 23 | ` cuenta = authenticate( ` | Asigna el resultado de ` authenticate ` a ` cuenta `. |
| 24 | ` request, ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` username=usuario.strip(), ` | Asigna o pasa ` usuario.strip() ` al nombre ` username `. |
| 26 | ` password=contrasena, ` | Asigna o pasa ` contrasena ` al nombre ` password `. |
| 27 | ` ) ` | Delimita la estructura de la instrucción de la línea 23. |
| 29 | ` if ( ` | Ejecuta esta rama si se cumple ` cuenta is None or not cuenta.is_active or (not cuenta.is_staff) `. |
| 30 | ` cuenta is None ` | Aporta un valor o parte de la instrucción iniciada en la línea 29. |
| 31 | ` or not cuenta.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 29. |
| 32 | ` or not cuenta.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 29. |
| 33 | ` ): ` | Delimita la estructura de la instrucción de la línea 29. |
| 34 | ` raise ValidationError( ` | Lanza la excepción el resultado de ` ValidationError `. |
| 35 | ` "Credenciales incorrectas o acceso no autorizado." ` | Aporta un valor o parte de la instrucción iniciada en la línea 34. |
| 36 | ` ) ` | Delimita la estructura de la instrucción de la línea 34. |
| 38 | ` login(request, cuenta) ` | Invoca ` login ` con los argumentos indicados. |
| 40 | ` return cuenta ` | Devuelve ` cuenta ` al llamador. |
| 43 | ` def cerrar_sesion_administrador(request): ` | Define la función ` cerrar_sesion_administrador ` con los parámetros ` request `. |
| 44 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 45 | ` Finaliza la sesión del usuario autenticado. ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 46 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 44. |
| 48 | ` logout(request) ` | Invoca ` logout ` con los argumentos indicados. |
