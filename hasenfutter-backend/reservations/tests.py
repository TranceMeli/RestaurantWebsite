from datetime import timedelta

from django.core import mail
from django.core.management import call_command
from django.test import override_settings
from django.urls import reverse
from django.utils import timezone
from rest_framework.test import APITestCase

from .availability import SLOT_CAPACITY
from .models import Reservation


def tomorrow():
    return timezone.localdate() + timedelta(days=1)


class ReservationApiTests(APITestCase):
    def setUp(self):
        self.url = reverse("reservation-create")
        self.payload = {
            "name": "Max Mustermann",
            "email": "max@beispiel.de",
            "phone": "+49 721 123456",
            "date": tomorrow().isoformat(),
            "time": "19:00",
            "guests": "2 Personen",
            "wishes": [],
            "message": "",
        }

    def test_creates_confirmed_reservation_and_sends_mail(self):
        response = self.client.post(self.url, self.payload, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data["status"], "bestaetigt")
        self.assertEqual(Reservation.objects.count(), 1)
        self.assertEqual(len(mail.outbox), 1)
        self.assertIn("bestätigt", mail.outbox[0].subject)
        self.assertIn("/stornieren/", mail.outbox[0].body)

    def test_large_group_needs_manual_review(self):
        self.payload["guests"] = "6+ Personen"
        response = self.client.post(self.url, self.payload, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data["status"], "angefragt")
        self.assertIn("anfrage", mail.outbox[0].subject)

    def test_stores_wishes(self):
        self.payload["wishes"] = ["Allergie", "Kinderstuhl"]
        response = self.client.post(self.url, self.payload, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(Reservation.objects.get().wishes, ["Allergie", "Kinderstuhl"])

    def test_rejects_unknown_wish(self):
        self.payload["wishes"] = ["Hubschrauber"]
        response = self.client.post(self.url, self.payload, format="json")
        self.assertEqual(response.status_code, 400)
        self.assertIn("wishes", response.data)

    def test_rejects_past_date(self):
        self.payload["date"] = (timezone.localdate() - timedelta(days=1)).isoformat()
        response = self.client.post(self.url, self.payload, format="json")
        self.assertEqual(response.status_code, 400)
        self.assertIn("date", response.data)

    def test_rejects_invalid_time_and_guests(self):
        self.payload["time"] = "03:00"
        self.payload["guests"] = "100"
        response = self.client.post(self.url, self.payload, format="json")
        self.assertEqual(response.status_code, 400)
        self.assertIn("time", response.data)
        self.assertIn("guests", response.data)

    def test_requires_valid_phone(self):
        self.payload["phone"] = "abc"
        response = self.client.post(self.url, self.payload, format="json")
        self.assertEqual(response.status_code, 400)
        self.assertIn("phone", response.data)

    def test_rejects_fully_booked_slot(self):
        Reservation.objects.create(
            name="Voll", email="a@b.de", phone="0721 111111", date=tomorrow(),
            time="19:00", guests="4 Personen",
        )
        # SLOT_CAPACITY mit weiteren Gästen auffüllen
        remaining = SLOT_CAPACITY - 4
        while remaining > 0:
            size = min(remaining, 5)
            Reservation.objects.create(
                name="Gast", email="a@b.de", phone="0721 111111", date=tomorrow(),
                time="19:00", guests=f"{size} Personen",
            )
            remaining -= size
        response = self.client.post(self.url, self.payload, format="json")
        self.assertEqual(response.status_code, 400)
        self.assertIn("time", response.data)

    def test_capacity_is_per_location(self):
        for _ in range(SLOT_CAPACITY // 4):
            Reservation.objects.create(
                name="Gast", email="a@b.de", phone="0721 111111", date=tomorrow(),
                time="19:00", guests="4 Personen", location="stuttgart",
            )
        self.payload["location"] = "stuttgart"
        self.assertEqual(self.client.post(self.url, self.payload, format="json").status_code, 400)
        self.payload["location"] = "berlin"
        response = self.client.post(self.url, self.payload, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data["location"], "berlin")
        self.assertIn("Berlin", mail.outbox[0].body)

    def test_rejects_unknown_location(self):
        self.payload["location"] = "atlantis"
        response = self.client.post(self.url, self.payload, format="json")
        self.assertEqual(response.status_code, 400)
        self.assertIn("location", response.data)

    @override_settings(EMAIL_BACKEND="django.core.mail.backends.smtp.EmailBackend", EMAIL_HOST="127.0.0.1", EMAIL_PORT=1)
    def test_mail_failure_does_not_block_reservation(self):
        with self.assertLogs("reservations.views", level="ERROR"):
            response = self.client.post(self.url, self.payload, format="json")
        self.assertEqual(response.status_code, 201)


class AvailabilityTests(APITestCase):
    def test_lists_all_slots(self):
        response = self.client.get(
            reverse("availability"), {"date": tomorrow().isoformat(), "guests": "2 Personen"}
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data["slots"]), 7)
        self.assertTrue(all(slot["available"] for slot in response.data["slots"]))

    def test_marks_full_slot_unavailable(self):
        Reservation.objects.create(
            name="Gruppe", email="a@b.de", phone="0721 111111", date=tomorrow(),
            time="18:30", guests="5 Personen",
        )
        for _ in range(4):
            Reservation.objects.create(
                name="Gast", email="a@b.de", phone="0721 111111", date=tomorrow(),
                time="18:30", guests="5 Personen",
            )
        response = self.client.get(
            reverse("availability"), {"date": tomorrow().isoformat(), "guests": "5 Personen"}
        )
        slot = next(s for s in response.data["slots"] if s["time"] == "18:30")
        self.assertFalse(slot["available"])
        self.assertEqual(slot["free"], 0)

    def test_cancelled_reservation_frees_seats(self):
        Reservation.objects.create(
            name="Weg", email="a@b.de", phone="0721 111111", date=tomorrow(),
            time="19:00", guests="5 Personen", status=Reservation.Status.CANCELLED,
        )
        response = self.client.get(reverse("availability"), {"date": tomorrow().isoformat()})
        slot = next(s for s in response.data["slots"] if s["time"] == "19:00")
        self.assertEqual(slot["free"], SLOT_CAPACITY)

    def test_validates_params(self):
        self.assertEqual(self.client.get(reverse("availability")).status_code, 400)
        response = self.client.get(
            reverse("availability"), {"date": tomorrow().isoformat(), "guests": "99"}
        )
        self.assertEqual(response.status_code, 400)


class CancelAndReminderTests(APITestCase):
    def setUp(self):
        self.reservation = Reservation.objects.create(
            name="Max", email="max@beispiel.de", phone="0721 111111",
            date=tomorrow(), time="19:00", guests="2 Personen",
        )

    def test_cancel_with_token(self):
        url = reverse("reservation-cancel", args=[self.reservation.token])
        response = self.client.post(url)
        self.assertEqual(response.status_code, 200)
        self.reservation.refresh_from_db()
        self.assertEqual(self.reservation.status, "storniert")

    def test_detail_with_token(self):
        url = reverse("reservation-detail", args=[self.reservation.token])
        self.assertEqual(self.client.get(url).data["name"], "Max")

    def test_unknown_token_is_404(self):
        url = reverse("reservation-cancel", args=["00000000-0000-0000-0000-000000000000"])
        self.assertEqual(self.client.post(url).status_code, 404)

    def test_reminder_command_sends_once(self):
        call_command("send_reminders")
        call_command("send_reminders")
        self.assertEqual(len(mail.outbox), 1)
        self.assertIn("Erinnerung", mail.outbox[0].subject)

    def test_reminder_skips_cancelled_and_opted_out(self):
        self.reservation.reminder_opt_in = False
        self.reservation.save()
        Reservation.objects.create(
            name="Storno", email="s@b.de", phone="0721 111111", date=tomorrow(),
            time="19:00", guests="2 Personen", status=Reservation.Status.CANCELLED,
        )
        call_command("send_reminders")
        self.assertEqual(len(mail.outbox), 0)
