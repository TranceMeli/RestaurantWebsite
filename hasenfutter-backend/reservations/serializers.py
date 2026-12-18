import re
from datetime import date

from django.db import transaction
from django.utils import timezone
from rest_framework import serializers

from .availability import (
    GUEST_CHOICES,
    MANUAL_REVIEW_FROM,
    TIME_CHOICES,
    is_in_past,
    party_size,
    seats_free,
)
from .locations import DEFAULT_LOCATION, LOCATION_CHOICES
from .models import Reservation

WISH_CHOICES = ["Allergie", "Geburtstag", "Kinderstuhl", "Ruhiger Tisch"]
PHONE_PATTERN = re.compile(r"^\+?[0-9][0-9 ()/-]{5,24}$")


class ReservationSerializer(serializers.ModelSerializer):
    location = serializers.ChoiceField(choices=LOCATION_CHOICES, default=DEFAULT_LOCATION)
    time = serializers.ChoiceField(choices=TIME_CHOICES)
    guests = serializers.ChoiceField(choices=GUEST_CHOICES)
    phone = serializers.CharField(max_length=30)
    wishes = serializers.ListField(
        child=serializers.ChoiceField(choices=WISH_CHOICES), required=False
    )
    message = serializers.CharField(
        max_length=1000, required=False, allow_blank=True
    )

    class Meta:
        model = Reservation
        fields = [
            "id",
            "token",
            "status",
            "location",
            "name",
            "email",
            "phone",
            "date",
            "time",
            "guests",
            "wishes",
            "message",
            "reminder_opt_in",
            "created_at",
        ]
        read_only_fields = ["id", "token", "status", "created_at"]

    def validate_date(self, value: date):
        if value < timezone.localdate():
            raise serializers.ValidationError(
                "Das Datum darf nicht in der Vergangenheit liegen."
            )
        return value

    def validate_phone(self, value: str):
        value = value.strip()
        if not PHONE_PATTERN.match(value):
            raise serializers.ValidationError("Bitte gib eine gültige Telefonnummer an.")
        return value

    def validate(self, attrs):
        day, time, guests = attrs["date"], attrs["time"], attrs["guests"]
        location = attrs["location"]
        if is_in_past(day, time):
            raise serializers.ValidationError(
                {"time": "Diese Uhrzeit ist schon vorbei."}
            )
        if seats_free(day, time, location) < party_size(guests):
            raise serializers.ValidationError(
                {"time": "Zu dieser Uhrzeit sind leider nicht mehr genug Plätze frei."}
            )
        return attrs

    def create(self, validated_data):
        needs_review = party_size(validated_data["guests"]) >= MANUAL_REVIEW_FROM
        validated_data["status"] = (
            Reservation.Status.REQUESTED if needs_review else Reservation.Status.CONFIRMED
        )
        # Prüfung und Speichern in einer Transaktion, damit zwei Gäste nicht
        # gleichzeitig den letzten Platz bekommen.
        with transaction.atomic():
            if seats_free(
                validated_data["date"], validated_data["time"], validated_data["location"]
            ) < party_size(validated_data["guests"]):
                raise serializers.ValidationError(
                    {"time": "Zu dieser Uhrzeit sind leider nicht mehr genug Plätze frei."}
                )
            return super().create(validated_data)
