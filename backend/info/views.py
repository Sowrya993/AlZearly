"""
Module 3 - Tests.

GET  /api/tests/             all tests (name, description, cost) in three languages
POST /api/tests/<id>/click/  save a TEST row in history when a card is opened
"""
from django.shortcuts import get_object_or_404
from rest_framework import serializers, status
from rest_framework.decorators import api_view
from rest_framework.response import Response

from history.models import History

from .models import Test


class TestSerializer(serializers.ModelSerializer):
    class Meta:
        model = Test
        fields = [
            "id", "short_name",
            "name_en", "name_te", "name_hi",
            "description_en", "description_te", "description_hi",
            "cost_min", "cost_max", "display_order",
        ]


@api_view(["GET"])
def test_list(request):
    return Response(TestSerializer(Test.objects.all(), many=True).data)


@api_view(["GET"])
def test_detail(request, pk):
    return Response(TestSerializer(get_object_or_404(Test, pk=pk)).data)


@api_view(["POST"])
def test_click(request, pk):
    test = get_object_or_404(Test, pk=pk)
    History.objects.create(user=request.user, activity=History.TEST, test=test)
    return Response({"saved": True}, status=status.HTTP_201_CREATED)
