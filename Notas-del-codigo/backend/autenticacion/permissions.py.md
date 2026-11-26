# backend/autenticacion/permissions.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../backend/autenticacion/permissions.py)

23 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from graphql import GraphQLError ` | Importa ` GraphQLError ` desde ` graphql `. |
| 3 | ` from strawberry.types import Info ` | Importa ` Info ` desde ` strawberry.types `. |
| 6 | ` def verificar_administrador(info: Info): ` | Define la función ` verificar_administrador ` con los parámetros ` info `. |
| 7 | ` """ ` | Introduce una cadena de texto como documentación o contenido del bloque. |
| 8 | ` Verifica que la solicitud GraphQL provenga ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 9 | ` de un administrador autenticado y activo. ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 11 | ` Devuelve el usuario cuando tiene autorización. ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 12 | ` """ ` | Aporta un valor o parte de la instrucción iniciada en la línea 7. |
| 14 | ` request = getattr(info.context, "request", None) ` | Asigna ` getattr(info.context, 'request', None) ` a ` request `. |
| 16 | ` if request is None: ` | Ejecuta esta rama si se cumple ` request is None `. |
| 17 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 18 | ` "No se pudo verificar la autenticación." ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 19 | ` ) ` | Delimita la estructura de la instrucción de la línea 17. |
| 21 | ` usuario = request.user ` | Asigna ` request.user ` a ` usuario `. |
| 23 | ` if ( ` | Ejecuta esta rama si se cumple ` not usuario.is_authenticated or not usuario.is_active or (not usuario.is_staff) `. |
| 24 | ` not usuario.is_authenticated ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 25 | ` or not usuario.is_active ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 26 | ` or not usuario.is_staff ` | Aporta un valor o parte de la instrucción iniciada en la línea 23. |
| 27 | ` ): ` | Delimita la estructura de la instrucción de la línea 23. |
| 28 | ` raise GraphQLError( ` | Lanza la excepción el resultado de ` GraphQLError `. |
| 29 | ` "No tienes autorización para realizar esta operación." ` | Aporta un valor o parte de la instrucción iniciada en la línea 28. |
| 30 | ` ) ` | Delimita la estructura de la instrucción de la línea 28. |
| 32 | ` return usuario ` | Devuelve ` usuario ` al llamador. |
