from django.urls import path

from . import views

urlpatterns = [
    path("register/", views.register, name="register"),
    path("login/", views.login, name="login"),
    path("logout/", views.logout, name="logout"),
    path("me/", views.me, name="me"),
    path("language/", views.language, name="language"),
    path("recovery-email/", views.recovery_email, name="recovery-email"),
    path("password-reset/", views.request_password_reset, name="password-reset"),
    path("password-reset/confirm/", views.confirm_password_reset, name="password-reset-confirm"),
]
