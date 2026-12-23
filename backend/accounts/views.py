"""
Module 1 - Login and Registration.

POST  /api/auth/register/   create an account and log in
POST  /api/auth/login/      check username + password, return a token
POST  /api/auth/logout/     delete the token
GET   /api/auth/me/         details of the logged-in user
PATCH /api/auth/language/   save the preferred language
"""
import logging
from urllib.parse import urlencode

from django.conf import settings
from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.hashers import make_password
from django.contrib.auth.tokens import default_token_generator
from django.core import mail
from django.db import transaction
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_decode, urlsafe_base64_encode
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, authentication_classes, permission_classes, throttle_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle, UserRateThrottle

from history.models import History

from .serializers import (LanguageSerializer, PasswordResetRequestSerializer, PasswordResetSerializer,
                          RecoveryEmailSerializer, RegisterSerializer, UserSerializer)

User = get_user_model()
logger = logging.getLogger(__name__)


class ResetRequestThrottle(AnonRateThrottle):
    scope = "reset_request"
    rate = "5/min"


class ResetConfirmThrottle(AnonRateThrottle):
    scope = "reset_confirm"
    rate = "15/min"


class RecoveryEmailThrottle(UserRateThrottle):
    scope = "recovery_email"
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


@api_view(["PATCH"])
@throttle_classes([RecoveryEmailThrottle])
def recovery_email(request):
    serializer = RecoveryEmailSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    password = request.data.get("password")
    if not isinstance(password, str) or not request.user.check_password(password):
        return Response({"detail": "current_password_invalid"}, status=400)
    request.user.email = serializer.validated_data["email"]
    request.user.save(update_fields=["email"])
    return Response(UserSerializer(request.user).data)


@api_view(["POST"])
@authentication_classes([])
@permission_classes([AllowAny])
@throttle_classes([ResetRequestThrottle])
def request_password_reset(request):
    serializer = PasswordResetRequestSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    values = serializer.validated_data
    user = User.objects.filter(username__iexact=values["username"], email__iexact=values["email"], is_active=True).first()
    if user and user.has_usable_password():
        parameters = urlencode({"uid": urlsafe_base64_encode(force_bytes(user.pk)), "token": default_token_generator.make_token(user)})
        link = f"{settings.FRONTEND_URL}/reset-password#{parameters}"
        messages = {
            "en": ("Reset your AlzEarly password", "Open this link within 30 minutes to reset your password."),
            "te": ("AlzEarly పాస్‌వర్డ్‌ను మార్చండి", "పాస్‌వర్డ్ మార్చడానికి 30 నిమిషాల్లో ఈ లింక్ తెరవండి."),
            "hi": ("AlzEarly पासवर्ड रीसेट करें", "पासवर्ड बदलने के लिए 30 मिनट के अंदर यह लिंक खोलें।"),
        }
        subject, instruction = messages.get(user.language, messages["en"])
        try:
            mail.send_mail(subject, f"{instruction}\n\n{link}", settings.DEFAULT_FROM_EMAIL, [user.email])
        except Exception:
            logger.error("AlzEarly password reset email could not be delivered.")
    return Response({"detail": "reset_requested"}, status=202)


@api_view(["POST"])
@authentication_classes([])
@permission_classes([AllowAny])
@throttle_classes([ResetConfirmThrottle])
def confirm_password_reset(request):
    serializer = PasswordResetSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    values = serializer.validated_data
    try:
        user_id = int(urlsafe_base64_decode(values["uid"]))
        user = User.objects.filter(pk=user_id, is_active=True).first()
    except (ValueError, OverflowError):
        user = None
    if not user or not user.email or not user.has_usable_password() or not default_token_generator.check_token(user, values["token"]):
        return Response({"detail": "reset_invalid"}, status=400)

    replacement = make_password(values["password"])
    with transaction.atomic():
        updated = User.objects.filter(pk=user.pk, password=user.password, email=user.email, is_active=True).update(password=replacement)
        if not updated:
            return Response({"detail": "reset_invalid"}, status=400)
        Token.objects.filter(user_id=user.pk).delete()
    return Response({"detail": "reset_saved"})
