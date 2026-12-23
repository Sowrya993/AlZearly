from django.contrib import admin

from .models import History


@admin.register(History)
class HistoryAdmin(admin.ModelAdmin):
    """Admin can view the history of all users but never change it."""

    list_display = ["created_at", "user", "activity", "test", "input_type", "probability", "risk_level"]
    list_filter = ["activity", "created_at"]
    search_fields = ["user__username"]

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False
