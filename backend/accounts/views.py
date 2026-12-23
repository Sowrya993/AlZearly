"""
Module 1 - Login and Registration.

POST  /api/auth/register/   create an account and log in
POST  /api/auth/login/      check username + password, return a token
POST  /api/auth/logout/     delete the token
GET   /api/auth/me/         details of the logged-in user
PATCH /api/auth/language/   save the preferred language
"""
from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.hashers import make_password
from django.db import transaction
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, authentication_classes, permission_classes, throttle_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle, UserRateThrottle

from history.models import History

from .serializers import LanguageSerializer, PasswordChangeSerializer, PasswordResetSerializer, RegisterSerializer, UserSerializer

User = get_user_model()


class PasswordChangeThrottle(UserRateThrottle):
    scope = "password_change"
    rate = "5/min"


class PasswordResetThrottle(AnonRateThrottle):
    scope = "password_reset"
    rate = "5/min"


def _login_response(user, http_status=status.HTTP_200_OK):
    token, _ = Token.objects.get_or_create(user=user)
    History.objects.create(user=user, activity=History.LOGIN)
    return Response({"token": token.key, "user": UserSerializer(user).data}, status=http_status)


@api_view(["POST"])
@authentication_classes([])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    user = serializer.save()
    return _login_response(user, status.HTTP_201_CREATED)


@api_view(["POST"])
@authentication_classes([])
@permission_classes([AllowAny])
def login(request):
    username = (request.data.get("username") or "").strip()
    password = request.data.get("password") or ""
    if not username or not password:
        return Response({"detail": "fields_required"}, status=status.HTTP_400_BAD_REQUEST)

    # authenticate() hashes the typed password and compares it with the saved hash.
    user = authenticate(request, username=username, password=password)
    if user is None:
        return Response({"detail": "invalid_credentials"}, status=status.HTTP_400_BAD_REQUEST)
    return _login_response(user)


@api_view(["POST"])
def logout(request):
    if request.auth is not None:
        request.auth.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)


@api_view(["GET"])
def me(request):
    return Response(UserSerializer(request.user).data)


@api_view(["PATCH"])
def language(request):
    serializer = LanguageSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    request.user.language = serializer.validated_data["language"]
    request.user.save(update_fields=["language"])
    return Response(UserSerializer(request.user).data)


@api_view(["POST"])
@throttle_classes([PasswordChangeThrottle])
def change_password(request):
    serializer = PasswordChangeSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    return _replace_password(request.user, serializer.validated_data["password"])


@api_view(["POST"])
@authentication_classes([])
@permission_classes([AllowAny])
@throttle_classes([PasswordResetThrottle])
def password_reset(request):
    serializer = PasswordResetSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    data = serializer.validated_data
    user = authenticate(request, username=data["username"], password=data["current_password"])
    if user is None:
        return Response({"detail": "reset_credentials_invalid"}, status=status.HTTP_400_BAD_REQUEST)
    return _replace_password(user, data["password"])


def _replace_password(user, password):
    replacement = make_password(password)
    with transaction.atomic():
        updated = User.objects.filter(pk=user.pk, password=user.password, is_active=True).update(password=replacement)
        if not updated:
            return Response({"detail": "password_change_retry"}, status=status.HTTP_409_CONFLICT)
        Token.objects.filter(user_id=user.pk).delete()
    return Response(status=status.HTTP_204_NO_CONTENT)
