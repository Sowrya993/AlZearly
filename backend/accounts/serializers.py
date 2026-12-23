"""
Checks for Module 1. Errors are sent back as short codes
(for example "username_taken"); React shows them in the chosen language.
"""
import re

from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()

USERNAME_PATTERN = re.compile(r"^[A-Za-z0-9_.]{4,20}$")


def check_password_rules(password):
    """At least 8 characters with at least one letter and one number."""
    return (
        len(password) >= 8
        and re.search(r"[A-Za-z]", password) is not None
        and re.search(r"[0-9]", password) is not None
    )


class UserSerializer(serializers.ModelSerializer):
    has_recovery_email = serializers.SerializerMethodField()

    def get_has_recovery_email(self, user):
        return bool(user.email)

    class Meta:
        model = User
        fields = ["id", "first_name", "username", "language", "is_staff", "has_recovery_email"]


class RegisterSerializer(serializers.Serializer):
    first_name = serializers.CharField(max_length=150, error_messages={"blank": "name_required", "required": "name_required"})
    username = serializers.CharField(max_length=150, error_messages={"blank": "required", "required": "required"})
    password = serializers.CharField(write_only=True, trim_whitespace=False, error_messages={"blank": "required", "required": "required"})
    confirm_password = serializers.CharField(write_only=True, trim_whitespace=False, error_messages={"blank": "required", "required": "required"})
    language = serializers.ChoiceField(choices=["en", "te", "hi"], default="en")
    email = serializers.EmailField(max_length=254, allow_blank=True, default="", error_messages={"invalid": "email_invalid"})

    def validate_first_name(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError("name_required")
        return value

    def validate_username(self, value):
        value = value.strip()
        if not USERNAME_PATTERN.match(value):
            raise serializers.ValidationError("username_format")
        if User.objects.filter(username__iexact=value).exists():
            raise serializers.ValidationError("username_taken")
        return value

    def validate_password(self, value):
        if not check_password_rules(value):
            raise serializers.ValidationError("password_weak")
        return value

    def validate(self, data):
        if data["password"] != data["confirm_password"]:
            raise serializers.ValidationError({"confirm_password": "password_mismatch"})
        return data

    def create(self, validated_data):
        validated_data.pop("confirm_password")
        # create_user() hashes the password with PBKDF2 - only the hash is saved.
        return User.objects.create_user(
            username=validated_data["username"],
            password=validated_data["password"],
            first_name=validated_data["first_name"],
            language=validated_data["language"],
            email=validated_data["email"],
        )


class LanguageSerializer(serializers.Serializer):
    language = serializers.ChoiceField(choices=["en", "te", "hi"])


class RecoveryEmailSerializer(serializers.Serializer):
    email = serializers.EmailField(max_length=254, error_messages={"invalid": "email_invalid"})


class PasswordResetRequestSerializer(RecoveryEmailSerializer):
    username = serializers.CharField(max_length=150)


class PasswordResetSerializer(serializers.Serializer):
    uid = serializers.CharField(max_length=100)
    token = serializers.CharField(max_length=128)
    password = serializers.CharField(max_length=128, trim_whitespace=False)
    confirm_password = serializers.CharField(max_length=128, trim_whitespace=False)

    def validate(self, data):
        if not check_password_rules(data["password"]):
            raise serializers.ValidationError({"detail": "password_weak"})
        if data["password"] != data["confirm_password"]:
            raise serializers.ValidationError({"detail": "password_mismatch"})
        return data
