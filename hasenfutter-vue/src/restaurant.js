// Zentrale Stammdaten (fiktive Platzhalter), genutzt von Info-Streifen und Kontakt.
export const restaurant = {
  name: "Hasenfutter",
  street: "Musterstraße 123",
  city: "12345 Musterstadt",
  phone: "+49 123 4567890",
  phoneHref: "tel:+491234567890",
  openFrom: "17:00",
  openTo: "23:00",
  closedWeekday: 1, // Montag (0 = Sonntag)
};

export function todayHours(date = new Date()) {
  if (date.getDay() === restaurant.closedWeekday) {
    return { open: false, text: "Heute Ruhetag" };
  }
  return { open: true, text: `Heute geöffnet · ${restaurant.openFrom} bis ${restaurant.openTo} Uhr` };
}
