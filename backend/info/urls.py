from django.urls import path

from . import views

urlpatterns = [
    path("tests/", views.test_list, name="test-list"),
    path("tests/<int:pk>/", views.test_detail, name="test-detail"),
    path("tests/<int:pk>/click/", views.test_click, name="test-click"),
]
