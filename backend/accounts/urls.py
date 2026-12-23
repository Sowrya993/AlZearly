from django.urls import path

from . import views

urlpatterns = [
    path("register/", views.register, name="register"),
    path("login/", views.login, name="login"),
    path("logout/", views.logout, name="logout"),
    path("me/", views.me, name="me"),
    path("language/", views.language, name="language"),
    path("change-password/", views.change_password, name="change-password"),
    path("password-reset/", views.password_reset, name="password-reset"),
]
