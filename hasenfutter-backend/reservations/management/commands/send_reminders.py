from datetime import timedelta

from django.core.management.base import BaseCommand
from django.utils import timezone

from reservations.emails import send_reminder
from reservations.models import Reservation


class Command(BaseCommand):
    help = "Sendet am Vortag eine Erinnerung an alle bestätigten Reservierungen (täglich per Cron ausführen)."

    def handle(self, *args, **options):
        tomorrow = timezone.localdate() + timedelta(days=1)
        due = Reservation.objects.filter(
            date=tomorrow,
            status=Reservation.Status.CONFIRMED,
            reminder_opt_in=True,
            reminder_sent=False,
        )
        sent = 0
        for reservation in due:
            send_reminder(reservation)
            reservation.reminder_sent = True
            reservation.save(update_fields=["reminder_sent"])
            sent += 1
        self.stdout.write(f"{sent} Erinnerung(en) gesendet.")
