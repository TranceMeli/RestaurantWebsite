from django.contrib import admin

from .emails import send_confirmation
from .models import Reservation


@admin.register(Reservation)
class ReservationAdmin(admin.ModelAdmin):
    list_display = ["name", "location", "date", "time", "guests", "status", "phone", "email", "created_at"]
    list_filter = ["status", "location", "date"]
    search_fields = ["name", "email", "phone"]
    readonly_fields = ["token", "created_at"]
    actions = ["confirm_requests"]

    @admin.action(description="Ausgewählte Anfragen bestätigen und Gäste benachrichtigen")
    def confirm_requests(self, request, queryset):
        for reservation in queryset.filter(status=Reservation.Status.REQUESTED):
            reservation.status = Reservation.Status.CONFIRMED
            reservation.save(update_fields=["status"])
            send_confirmation(reservation)
