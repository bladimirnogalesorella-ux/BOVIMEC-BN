# backend/autenticacion/views.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../backend/autenticacion/views.py)

106 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` import json ` | Importa ` json `. |
| 4 | ` from django.core.exceptions import ValidationError ` | Importa ` ValidationError ` desde ` django.core.exceptions `. |
| 5 | ` from django.http import JsonResponse ` | Importa ` JsonResponse ` desde ` django.http `. |
| 6 | ` from django.views.decorators.csrf import ( ` | Importa ` csrf_protect, ensure_csrf_cookie ` desde ` django.views.decorators.csrf `. |
| 7 | ` csrf_protect, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6. |
| 8 | ` ensure_csrf_cookie, ` | Aporta un valor o parte de la instrucción iniciada en la línea 6. |
| 9 | ` ) ` | Delimita la estructura de la instrucción de la línea 6. |
| 10 | ` from django.views.decorators.http import ( ` | Importa ` require_GET, require_POST ` desde ` django.views.decorators.http `. |
| 11 | ` require_GET, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 12 | ` require_POST, ` | Aporta un valor o parte de la instrucción iniciada en la línea 10. |
| 13 | ` ) ` | Delimita la estructura de la instrucción de la línea 10. |
| 15 | ` from .services import ( ` | Importa ` iniciar_sesion_administrador, cerrar_sesion_administrador ` desde ` .services `. |
| 16 | ` iniciar_sesion_administrador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 17 | ` cerrar_sesion_administrador, ` | Aporta un valor o parte de la instrucción iniciada en la línea 15. |
| 18 | ` ) ` | Delimita la estructura de la instrucción de la línea 15. |
| 21 | ` @require_GET ` | Aplica ` require_GET ` como decorador a ` obtener_csrf `. |
| 22 | ` @ensure_csrf_cookie ` | Aplica ` ensure_csrf_cookie ` como decorador a ` obtener_csrf `. |
| 23 | ` def obtener_csrf(request): ` | Define la función ` obtener_csrf ` con los parámetros ` request `. |
| 24 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 25 | ` Prepara la cookie CSRF para las peticiones ` | Aporta un valor o parte de la instrucción iniciada en la línea 24. |
| 26 | ` del frontend React. ` | Aporta un valor o parte de la instrucción iniciada en la línea 24. |
| 27 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 24. |
| 28 | ` return JsonResponse({ ` | Devuelve el resultado de ` JsonResponse ` al llamador. |
| 29 | ` "exito": True, ` | Especifica el valor o tipo de ` exito ` mediante ` True `. |
| 30 | ` "mensaje": "Protección CSRF preparada.", ` | Especifica el valor o tipo de ` mensaje ` mediante ` "Protección CSRF preparada." `. |
| 31 | ` }) ` | Delimita la estructura de la instrucción de la línea 28. |
| 34 | ` @require_POST ` | Aplica ` require_POST ` como decorador a ` iniciar_sesion `. |
| 35 | ` @csrf_protect ` | Aplica ` csrf_protect ` como decorador a ` iniciar_sesion `. |
| 36 | ` def iniciar_sesion(request): ` | Define la función ` iniciar_sesion ` con los parámetros ` request `. |
| 37 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 38 | ` Verifica las credenciales del administrador ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 39 | ` y crea una sesión de Django. ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 40 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 37. |
| 41 | ` try: ` | Inicia el bloque protegido por el manejo de excepciones. |
| 42 | ` datos = json.loads(request.body) ` | Asigna ` json.loads(request.body) ` a ` datos `. |
| 44 | ` if not isinstance(datos, dict): ` | Ejecuta esta rama si se cumple ` not isinstance(datos, dict) `. |
| 45 | ` return JsonResponse( ` | Devuelve el resultado de ` JsonResponse ` al llamador. |
| 46 | ` {"exito": False, "mensaje": "Datos inválidos."}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 45. |
| 47 | ` status=400, ` | Asigna o pasa ` 400 ` al nombre ` status `. |
| 48 | ` ) ` | Delimita la estructura de la instrucción de la línea 45. |
| 50 | ` usuario = datos.get("usuario", "") ` | Asigna ` datos.get('usuario', '') ` a ` usuario `. |
| 51 | ` contrasena = datos.get("contrasena", "") ` | Asigna ` datos.get('contrasena', '') ` a ` contrasena `. |
| 53 | ` cuenta = iniciar_sesion_administrador( ` | Asigna el resultado de ` iniciar_sesion_administrador ` a ` cuenta `. |
| 54 | ` request=request, ` | Asigna o pasa ` request ` al nombre ` request `. |
| 55 | ` usuario=usuario, ` | Asigna o pasa ` usuario ` al nombre ` usuario `. |
| 56 | ` contrasena=contrasena, ` | Asigna o pasa ` contrasena ` al nombre ` contrasena `. |
| 57 | ` ) ` | Delimita la estructura de la instrucción de la línea 53. |
| 59 | ` return JsonResponse({ ` | Devuelve el resultado de ` JsonResponse ` al llamador. |
| 60 | ` "exito": True, ` | Especifica el valor o tipo de ` exito ` mediante ` True `. |
| 61 | ` "mensaje": "Inicio de sesión correcto.", ` | Especifica el valor o tipo de ` mensaje ` mediante ` "Inicio de sesión correcto." `. |
| 62 | ` "usuario": cuenta.get_username(), ` | Especifica el valor o tipo de ` usuario ` mediante ` cuenta.get_username() `. |
| 63 | ` }) ` | Delimita la estructura de la instrucción de la línea 59. |
| 65 | ` except (json.JSONDecodeError, UnicodeDecodeError): ` | Atiende ` (json.JSONDecodeError, UnicodeDecodeError) `. |
| 66 | ` return JsonResponse( ` | Devuelve el resultado de ` JsonResponse ` al llamador. |
| 67 | ` {"exito": False, "mensaje": "Formato JSON inválido."}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 66. |
| 68 | ` status=400, ` | Asigna o pasa ` 400 ` al nombre ` status `. |
| 69 | ` ) ` | Delimita la estructura de la instrucción de la línea 66. |
| 71 | ` except (ValidationError, TypeError, ValueError): ` | Atiende ` (ValidationError, TypeError, ValueError) `. |
| 72 | ` return JsonResponse( ` | Devuelve el resultado de ` JsonResponse ` al llamador. |
| 73 | ` { ` | Delimita la estructura de la instrucción de la línea 72. |
| 74 | ` "exito": False, ` | Especifica el valor o tipo de ` exito ` mediante ` False `. |
| 75 | ` "mensaje": "Credenciales incorrectas o acceso no autorizado.", ` | Especifica el valor o tipo de ` mensaje ` mediante ` "Credenciales incorrectas o acceso no autorizado." `. |
| 76 | ` }, ` | Delimita la estructura de la instrucción de la línea 72. |
| 77 | ` status=401, ` | Asigna o pasa ` 401 ` al nombre ` status `. |
| 78 | ` ) ` | Delimita la estructura de la instrucción de la línea 72. |
| 81 | ` @require_POST ` | Aplica ` require_POST ` como decorador a ` cerrar_sesion `. |
| 82 | ` @csrf_protect ` | Aplica ` csrf_protect ` como decorador a ` cerrar_sesion `. |
| 83 | ` def cerrar_sesion(request): ` | Define la función ` cerrar_sesion ` con los parámetros ` request `. |
| 84 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 85 | ` Cierra la sesión del administrador. ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 86 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 84. |
| 87 | ` if not request.user.is_authenticated: ` | Ejecuta esta rama si se cumple ` not request.user.is_authenticated `. |
| 88 | ` return JsonResponse( ` | Devuelve el resultado de ` JsonResponse ` al llamador. |
| 89 | ` {"exito": False, "mensaje": "No existe una sesión activa."}, ` | Aporta un valor o parte de la instrucción iniciada en la línea 88. |
| 90 | ` status=401, ` | Asigna o pasa ` 401 ` al nombre ` status `. |
| 91 | ` ) ` | Delimita la estructura de la instrucción de la línea 88. |
| 93 | ` cerrar_sesion_administrador(request) ` | Invoca ` cerrar_sesion_administrador ` con los argumentos indicados. |
| 95 | ` return JsonResponse({ ` | Devuelve el resultado de ` JsonResponse ` al llamador. |
| 96 | ` "exito": True, ` | Especifica el valor o tipo de ` exito ` mediante ` True `. |
| 97 | ` "mensaje": "Sesión cerrada correctamente.", ` | Especifica el valor o tipo de ` mensaje ` mediante ` "Sesión cerrada correctamente." `. |
| 98 | ` }) ` | Delimita la estructura de la instrucción de la línea 95. |
| 99 | ` @require_GET ` | Aplica ` require_GET ` como decorador a ` verificar_sesion `. |
| 100 | ` def verificar_sesion(request): ` | Define la función ` verificar_sesion ` con los parámetros ` request `. |
| 101 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 102 | ` Comprueba si existe una sesión administrativa válida. ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 103 | ` No modifica la sesión ni revela información privada. ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 104 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 101. |
| 106 | ` usuario = request.user ` | Asigna ` request.user ` a ` usuario `. |
| 108 | ` if ( ` | Ejecuta esta rama si se cumple ` not usuario.is_authenticated or not usuario.is_active or (not usuario.is_staff) `. |
| 109 | ` not usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 110 | ` or not usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 111 | ` or not usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 108. |
| 112 | ` ): ` | Delimita la estructura de la instrucción de la línea 108. |
| 113 | ` return JsonResponse( ` | Devuelve el resultado de ` JsonResponse ` al llamador. |
| 114 | ` { ` | Delimita la estructura de la instrucción de la línea 113. |
| 115 | ` "autenticado": False, ` | Especifica el valor o tipo de ` autenticado ` mediante ` False `. |
| 116 | ` "usuario": None, ` | Especifica el valor o tipo de ` usuario ` mediante ` None `. |
| 117 | ` }, ` | Delimita la estructura de la instrucción de la línea 113. |
| 118 | ` status=401, ` | Asigna o pasa ` 401 ` al nombre ` status `. |
| 119 | ` ) ` | Delimita la estructura de la instrucción de la línea 113. |
| 121 | ` return JsonResponse( ` | Devuelve el resultado de ` JsonResponse ` al llamador. |
| 122 | ` { ` | Delimita la estructura de la instrucción de la línea 121. |
| 123 | ` "autenticado": True, ` | Especifica el valor o tipo de ` autenticado ` mediante ` True `. |
| 124 | ` "usuario": usuario.get_username(), ` | Especifica el valor o tipo de ` usuario ` mediante ` usuario.get_username() `. |
| 125 | ` } ` | Delimita la estructura de la instrucción de la línea 121. |
| 126 | ` ) ` | Delimita la estructura de la instrucción de la línea 121. |
