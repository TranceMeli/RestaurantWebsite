"""Verfügbarkeit pro Uhrzeit. Pro Zeitfenster stehen SLOT_CAPACITY Plätze bereit."""

from datetime import datetime

from django.utils import timezone

from .models import Reservation

TIME_CHOICES = ["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"]
GUEST_CHOICES = [
    "1 Person",
    "2 Personen",
    "3 Personen",
    "4 Personen",
    "5 Personen",
    "6+ Personen",
]
SLOT_CAPACITY = 24
# Ab dieser Personenzahl bestätigt das Restaurant persönlich.
MANUAL_REVIEW_FROM = 6


def party_size(guests: str) -> int:
    digits = "".join(ch for ch in guests.split()[0] if ch.isdigit())
    return int(digits or 1)


def seats_taken(day, time: str, location: str = "stuttgart") -> int:
    reservations = Reservation.objects.filter(date=day, time=time, location=location).exclude(
        status=Reservation.Status.CANCELLED
    )
    return sum(r.party_size for r in reservations)


def seats_free(day, time: str, location: str = "stuttgart") -> int:
    return max(SLOT_CAPACITY - seats_taken(day, time, location), 0)


def is_in_past(day, time: str) -> bool:
    now = timezone.localtime()
    hour, minute = (int(part) for part in time.split(":"))
    slot = datetime(day.year, day.month, day.day, hour, minute, tzinfo=now.tzinfo)
    return slot <= now


def slots_for(day, guests: str, location: str = "stuttgart"):
    needed = party_size(guests)
    result = []
    for time in TIME_CHOICES:
        free = seats_free(day, time, location)
        result.append(
            {
                "time": time,
                "free": free,
                "available": free >= needed and not is_in_past(day, time),
            }
        )
    return result
