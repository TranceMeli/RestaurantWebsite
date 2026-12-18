from django.conf import settings
from django.core.mail import send_mail

from .locations import address_of
from .models import Reservation


def _details(reservation: Reservation) -> str:
    date = reservation.date.strftime("%d.%m.%Y")
    return (
        f"Datum: {date}\n"
        f"Uhrzeit: {reservation.time} Uhr\n"
        f"Personen: {reservation.guests}\n"
        f"Standort: {address_of(reservation.location)}"
    )


def _cancel_link(reservation: Reservation) -> str:
    return f"{settings.FRONTEND_URL}/stornieren/{reservation.token}"


def send_confirmation(reservation: Reservation) -> None:
    if reservation.status == Reservation.Status.REQUESTED:
        subject = "Deine Reservierungsanfrage bei Hasenfutter"
        intro = (
            "danke für deine Anfrage. Für größere Gruppen prüfen wir "
            "persönlich und melden uns innerhalb eines Tages."
        )
    else:
        subject = "Deine Reservierung bei Hasenfutter ist bestätigt"
        intro = "dein Tisch ist reserviert. Wir freuen uns auf dich!"

    body = (
        f"Hallo {reservation.name},\n\n{intro}\n\n{_details(reservation)}\n\n"
        f"Kostenlos stornierbar bis 24 Stunden vorher:\n{_cancel_link(reservation)}\n\n"
        "Dein Hasenfutter-Team"
    )
    send_mail(subject, body, settings.DEFAULT_FROM_EMAIL, [reservation.email])


def send_reminder(reservation: Reservation) -> None:
    body = (
        f"Hallo {reservation.name},\n\nmorgen ist es so weit, wir erwarten dich:\n\n"
        f"{_details(reservation)}\n\n"
        f"Falls du nicht kommen kannst, sag bitte kurz ab:\n{_cancel_link(reservation)}\n\n"
        "Dein Hasenfutter-Team"
    )
    send_mail(
        "Erinnerung: morgen bei Hasenfutter",
        body,
        settings.DEFAULT_FROM_EMAIL,
        [reservation.email],
    )
