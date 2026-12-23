from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """Django's built-in user plus the language the user prefers."""

    LANGUAGES = [("en", "English"), ("te", "Telugu"), ("hi", "Hindi")]

    language = models.CharField(max_length=2, choices=LANGUAGES, default="en")

    class Meta:
        db_table = "users"

    def __str__(self):
        return self.username
