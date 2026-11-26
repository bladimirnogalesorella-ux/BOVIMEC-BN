
from django.contrib import admin
from django.urls import path

from strawberry.django.views import GraphQLView

from config.schema import schema

from autenticacion.views import (
    obtener_csrf,
    iniciar_sesion,
    cerrar_sesion,
    verificar_sesion,
)


urlpatterns = [
    # Administracion de BoviMec
    path(
        "admin/",
        admin.site.urls,
    ),

    # API GraphQL
    path(
        "graphql/",
        GraphQLView.as_view(schema=schema),
        name="graphql",
    ),

    # Obtener token CSRF
    path(
        "api/auth/csrf/",
        obtener_csrf,
        name="auth-csrf",
    ),

    # Iniciar sesion
    path(
        "api/auth/login/",
        iniciar_sesion,
        name="auth-login",
    ),

    # Cerrar sesion
    path(
        "api/auth/logout/",
        cerrar_sesion,
        name="auth-logout",
    ),

    # Verificar sesion administrativa
    path(
        "api/auth/session/",
        verificar_sesion,
        name="auth-session",
    ),
]
