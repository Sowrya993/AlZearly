from django.conf import settings
from django.db import models


class History(models.Model):
    """One row for every login, test click and (later) prediction."""

    LOGIN, TEST, PREDICTION = "LOGIN", "TEST", "PREDICTION"
    ACTIVITIES = [(LOGIN, "Login"), (TEST, "Test"), (PREDICTION, "Prediction")]
    INPUT_TYPES = [("VALUES", "Test values"), ("MRI", "MRI scan")]
    RISK_LEVELS = [("Low", "Low"), ("Medium", "Medium"), ("High", "High")]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="history")
    activity = models.CharField(max_length=12, choices=ACTIVITIES)
    input_type = models.CharField(max_length=6, choices=INPUT_TYPES, blank=True, null=True)
    test = models.ForeignKey("info.Test", on_delete=models.SET_NULL, blank=True, null=True)
    probability = models.DecimalField(max_digits=5, decimal_places=2, blank=True, null=True)
    risk_level = models.CharField(max_length=6, choices=RISK_LEVELS, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "history"
        ordering = ["-created_at"]
        verbose_name_plural = "history"

    def __str__(self):
        return f"{self.user} - {self.activity} - {self.created_at:%d %b %Y %H:%M}"
