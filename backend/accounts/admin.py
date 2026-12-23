from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


@admin.register(User)
class AlzUserAdmin(UserAdmin):
    list_display = ["username", "first_name", "language", "is_staff", "date_joined"]
    list_filter = ["language", "is_staff"]
    fieldsets = UserAdmin.fieldsets + (("Preferences", {"fields": ["language"]}),)
