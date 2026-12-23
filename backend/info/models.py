from django.db import models
from django.db.models import F, Q


class Test(models.Model):
    """A test suggested by doctors, kept in English, Telugu and Hindi."""

    name_en = models.CharField(max_length=100)
    name_te = models.CharField(max_length=100)
    name_hi = models.CharField(max_length=100)
    short_name = models.CharField(max_length=20)
    description_en = models.TextField()
    description_te = models.TextField()
    description_hi = models.TextField()
    cost_min = models.PositiveIntegerField(help_text="Approximate minimum cost in rupees")
    cost_max = models.PositiveIntegerField(help_text="Approximate maximum cost in rupees")
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        db_table = "tests"
        ordering = ["display_order", "id"]
        constraints = [
            models.CheckConstraint(condition=Q(cost_max__gte=F("cost_min")), name="cost_max_gte_cost_min"),
        ]

    def __str__(self):
        return self.name_en
