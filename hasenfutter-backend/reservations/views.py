import logging
from datetime import date

from rest_framework import generics, serializers
from rest_framework.response import Response
from rest_framework.views import APIView

from .availability import GUEST_CHOICES, slots_for
from .emails import send_confirmation
from .locations import DEFAULT_LOCATION, LOCATION_CHOICES
from .models import Reservation
from .serializers import ReservationSerializer

logger = logging.getLogger(__name__)


class ReservationCreateView(generics.CreateAPIView):
    queryset = Reservation.objects.all()
    serializer_class = ReservationSerializer

    def perform_create(self, serializer):
        reservation = serializer.save()
        try:
            send_confirmation(reservation)
        except Exception:  # Mail-Fehler dürfen die Reservierung nicht verhindern.
            logger.exception("Bestätigungs-Mail konnte nicht gesendet werden")


class AvailabilityView(APIView):
    """GET /api/verfuegbarkeit/?date=YYYY-MM-DD&guests=2 Personen"""

    def get(self, request):
        try:
            day = date.fromisoformat(request.query_params.get("date", ""))
        except ValueError:
            raise serializers.ValidationError({"date": "Bitte ein Datum im Format JJJJ-MM-TT angeben."})
        guests = request.query_params.get("guests", "2 Personen")
        if guests not in GUEST_CHOICES:
            raise serializers.ValidationError({"guests": "Ungültige Personenzahl."})
        location = request.query_params.get("location", DEFAULT_LOCATION)
        if location not in LOCATION_CHOICES:
            raise serializers.ValidationError({"location": "Unbekannter Standort."})
        return Response(
            {
                "date": day.isoformat(),
                "guests": guests,
                "location": location,
                "slots": slots_for(day, guests, location),
            }
        )


class ReservationDetailView(generics.RetrieveAPIView):
    """Reservierung per geheimem Token abrufen (für die Stornierungsseite)."""

    queryset = Reservation.objects.all()
    serializer_class = ReservationSerializer
    lookup_field = "token"


class ReservationCancelView(APIView):
    def post(self, request, token):
        reservation = generics.get_object_or_404(Reservation, token=token)
        if reservation.date < date.today():
            raise serializers.ValidationError("Vergangene Reservierungen lassen sich nicht stornieren.")
        reservation.status = Reservation.Status.CANCELLED
        reservation.save(update_fields=["status"])
        return Response(ReservationSerializer(reservation).data)
