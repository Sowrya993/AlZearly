from django.contrib import admin
from django.urls import include, path

admin.site.site_header = "AlzEarly administration"
admin.site.site_title = "AlzEarly admin"

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/", include("accounts.urls")),   # Module 1
    path("api/", include("info.urls")),            # Module 3
]
