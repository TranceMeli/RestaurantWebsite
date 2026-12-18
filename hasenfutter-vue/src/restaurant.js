// Zentrale Stammdaten (fiktive Platzhalter): Kontakt und Standorte.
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

// Der Slug wird an das Backend geschickt (Feld "location").
export const locations = [
  { slug: "stuttgart", city: "Stuttgart", state: "Baden-Württemberg", lat: 48.7758, lng: 9.1829, address: "Musterstraße 1, 70173 Stuttgart", phone: "0711 123456", phoneHref: "tel:+49711123456" },
  { slug: "muenchen", city: "München", state: "Bayern", lat: 48.1351, lng: 11.582, address: "Musterstraße 2, 80331 München", phone: "089 123456", phoneHref: "tel:+4989123456" },
  { slug: "berlin", city: "Berlin", state: "Berlin", lat: 52.52, lng: 13.405, address: "Musterstraße 3, 10117 Berlin", phone: "030 123456", phoneHref: "tel:+4930123456" },
  { slug: "potsdam", city: "Potsdam", state: "Brandenburg", lat: 52.3906, lng: 13.0645, address: "Musterstraße 4, 14467 Potsdam", phone: "0331 123456", phoneHref: "tel:+49331123456" },
  { slug: "bremen", city: "Bremen", state: "Bremen", lat: 53.0793, lng: 8.8017, address: "Musterstraße 5, 28195 Bremen", phone: "0421 123456", phoneHref: "tel:+49421123456" },
  { slug: "hamburg", city: "Hamburg", state: "Hamburg", lat: 53.5511, lng: 9.9937, address: "Musterstraße 6, 20095 Hamburg", phone: "040 123456", phoneHref: "tel:+4940123456" },
  { slug: "wiesbaden", city: "Wiesbaden", state: "Hessen", lat: 50.0782, lng: 8.2398, address: "Musterstraße 7, 65183 Wiesbaden", phone: "0611 123456", phoneHref: "tel:+49611123456" },
  { slug: "schwerin", city: "Schwerin", state: "Mecklenburg-Vorpommern", lat: 53.6355, lng: 11.4012, address: "Musterstraße 8, 19053 Schwerin", phone: "0385 123456", phoneHref: "tel:+49385123456" },
  { slug: "hannover", city: "Hannover", state: "Niedersachsen", lat: 52.3759, lng: 9.732, address: "Musterstraße 9, 30159 Hannover", phone: "0511 123456", phoneHref: "tel:+49511123456" },
  { slug: "duesseldorf", city: "Düsseldorf", state: "Nordrhein-Westfalen", lat: 51.2277, lng: 6.7735, address: "Musterstraße 10, 40213 Düsseldorf", phone: "0211 123456", phoneHref: "tel:+49211123456" },
  { slug: "mainz", city: "Mainz", state: "Rheinland-Pfalz", lat: 49.9929, lng: 8.2473, address: "Musterstraße 11, 55116 Mainz", phone: "06131 123456", phoneHref: "tel:+496131123456" },
  { slug: "saarbruecken", city: "Saarbrücken", state: "Saarland", lat: 49.2401, lng: 6.9969, address: "Musterstraße 12, 66111 Saarbrücken", phone: "0681 123456", phoneHref: "tel:+49681123456" },
  { slug: "dresden", city: "Dresden", state: "Sachsen", lat: 51.0504, lng: 13.7373, address: "Musterstraße 13, 01067 Dresden", phone: "0351 123456", phoneHref: "tel:+49351123456" },
  { slug: "magdeburg", city: "Magdeburg", state: "Sachsen-Anhalt", lat: 52.1205, lng: 11.6276, address: "Musterstraße 14, 39104 Magdeburg", phone: "0391 123456", phoneHref: "tel:+49391123456" },
  { slug: "kiel", city: "Kiel", state: "Schleswig-Holstein", lat: 54.3233, lng: 10.1228, address: "Musterstraße 15, 24103 Kiel", phone: "0431 123456", phoneHref: "tel:+49431123456" },
  { slug: "erfurt", city: "Erfurt", state: "Thüringen", lat: 50.9848, lng: 11.0299, address: "Musterstraße 16, 99084 Erfurt", phone: "0361 123456", phoneHref: "tel:+49361123456" },
];

export const featuredLocations = locations.slice(0, 3);

export function locationBySlug(slug) {
  return locations.find((loc) => loc.slug === slug) ?? locations[0];
}

export function todayHours(date = new Date()) {
  if (date.getDay() === restaurant.closedWeekday) {
    return { open: false, text: "Heute Ruhetag, ab Dienstag wieder da" };
  }
  return { open: true, text: `Heute geöffnet bis ${restaurant.openTo} Uhr` };
}
