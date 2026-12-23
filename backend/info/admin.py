from django.contrib import admin

from .models import Test


@admin.register(Test)
class TestAdmin(admin.ModelAdmin):
    list_display = ["display_order", "name_en", "short_name", "cost_min", "cost_max"]
    list_display_links = ["name_en"]
    list_editable = ["cost_min", "cost_max"]
    ordering = ["display_order"]
