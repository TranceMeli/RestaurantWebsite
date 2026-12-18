import uuid

from django.db import models


class Reservation(models.Model):
    class Status(models.TextChoices):
        CONFIRMED = "bestaetigt", "Bestätigt"
        REQUESTED = "angefragt", "Angefragt (manuelle Prüfung)"
        CANCELLED = "storniert", "Storniert"

    location = models.CharField(max_length=30, default="stuttgart")
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    date = models.DateField()
    time = models.CharField(max_length=10)
    guests = models.CharField(max_length=20)
    wishes = models.JSONField(default=list, blank=True)
    message = models.TextField(blank=True)
    status = models.CharField(
        max_length=12, choices=Status.choices, default=Status.CONFIRMED
    )
    reminder_opt_in = models.BooleanField(default=True)
    reminder_sent = models.BooleanField(default=False)
    token = models.UUIDField(default=uuid.uuid4, db_index=True, editable=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name}, {self.date} {self.time} ({self.guests})"

    @property
    def party_size(self) -> int:
        """Personenzahl als Zahl, aus "3 Personen" wird 3, "6+ Personen" wird 6."""
        return int("".join(ch for ch in self.guests.split()[0] if ch.isdigit()) or 1)
