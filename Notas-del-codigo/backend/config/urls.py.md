# backend/config/urls.py

Código auxiliar o de infraestructura de BoviMec.

[Abrir el archivo del proyecto](../../../backend/config/urls.py)

47 líneas con contenido en el archivo de referencia.

| Línea | Código de referencia | Qué hace |
| ---: | --- | --- |
| 2 | ` from django.contrib import admin ` | Importa ` admin ` desde ` django.contrib `. |
| 3 | ` from django.urls import path ` | Importa ` path ` desde ` django.urls `. |
| 5 | ` from strawberry.django.views import GraphQLView ` | Importa ` GraphQLView ` desde ` strawberry.django.views `. |
| 7 | ` from config.schema import schema ` | Importa ` schema ` desde ` config.schema `. |
| 9 | ` from autenticacion.views import ( ` | Importa ` obtener_csrf, iniciar_sesion, cerrar_sesion, verificar_sesion ` desde ` autenticacion.views `. |
| 10 | ` obtener_csrf, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 11 | ` iniciar_sesion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 12 | ` cerrar_sesion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 13 | ` verificar_sesion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 9. |
| 14 | ` ) ` | Delimita la estructura de la instrucción de la línea 9. |
| 17 | ` urlpatterns = [ ` | Asigna ` [path('admin/', admin.site.urls), path('graphql/', GraphQLView.as_view(schema=schema), name='graphql'), path('api/auth/csrf/', obtener… ` a ` urlpatterns `. |
| 18 | ` # Administracion de BoviMec ` | Comentario que describe ` Administracion de BoviMec `. |
| 19 | ` path( ` | Invoca ` path ` con los argumentos indicados. |
| 20 | ` "admin/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 21 | ` admin.site.urls, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 22 | ` ), ` | Delimita la estructura de la instrucción de la línea 17. |
| 24 | ` # API GraphQL ` | Comentario que describe ` API GraphQL `. |
| 25 | ` path( ` | Invoca ` path ` con los argumentos indicados. |
| 26 | ` "graphql/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 27 | ` GraphQLView.as_view(schema=schema), ` | Invoca ` GraphQLView.as_view ` con los argumentos indicados. |
| 28 | ` name="graphql", ` | Asigna o pasa ` "graphql" ` al nombre ` name `. |
| 29 | ` ), ` | Delimita la estructura de la instrucción de la línea 17. |
| 31 | ` # Obtener token CSRF ` | Comentario que describe ` Obtener token CSRF `. |
| 32 | ` path( ` | Invoca ` path ` con los argumentos indicados. |
| 33 | ` "api/auth/csrf/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 34 | ` obtener_csrf, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 35 | ` name="auth-csrf", ` | Asigna o pasa ` "auth-csrf" ` al nombre ` name `. |
| 36 | ` ), ` | Delimita la estructura de la instrucción de la línea 17. |
| 38 | ` # Iniciar sesion ` | Comentario que describe ` Iniciar sesion `. |
| 39 | ` path( ` | Invoca ` path ` con los argumentos indicados. |
| 40 | ` "api/auth/login/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 41 | ` iniciar_sesion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 42 | ` name="auth-login", ` | Asigna o pasa ` "auth-login" ` al nombre ` name `. |
| 43 | ` ), ` | Delimita la estructura de la instrucción de la línea 17. |
| 45 | ` # Cerrar sesion ` | Comentario que describe ` Cerrar sesion `. |
| 46 | ` path( ` | Invoca ` path ` con los argumentos indicados. |
| 47 | ` "api/auth/logout/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 48 | ` cerrar_sesion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 49 | ` name="auth-logout", ` | Asigna o pasa ` "auth-logout" ` al nombre ` name `. |
| 50 | ` ), ` | Delimita la estructura de la instrucción de la línea 17. |
| 52 | ` # Verificar sesion administrativa ` | Comentario que describe ` Verificar sesion administrativa `. |
| 53 | ` path( ` | Invoca ` path ` con los argumentos indicados. |
| 54 | ` "api/auth/session/", ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 55 | ` verificar_sesion, ` | Aporta un valor o parte de la instrucción iniciada en la línea 17. |
| 56 | ` name="auth-session", ` | Asigna o pasa ` "auth-session" ` al nombre ` name `. |
| 57 | ` ), ` | Delimita la estructura de la instrucción de la línea 17. |
| 58 | ` ] ` | Delimita la estructura de la instrucción de la línea 17. |
