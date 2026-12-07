from django.urls import path

from .views import (
    AvailabilityView,
    ReservationCancelView,
    ReservationCreateView,
    ReservationDetailView,
)

urlpatterns = [
    path("reservierungen/", ReservationCreateView.as_view(), name="reservation-create"),
    path("reservierungen/<uuid:token>/", ReservationDetailView.as_view(), name="reservation-detail"),
    path("reservierungen/<uuid:token>/stornieren/", ReservationCancelView.as_view(), name="reservation-cancel"),
    path("verfuegbarkeit/", AvailabilityView.as_view(), name="availability"),
]
