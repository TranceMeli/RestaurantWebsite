"""Standorte (fiktive Platzhalter). Der Schlüssel ist der Slug, den das Frontend sendet."""

LOCATIONS = {
    "stuttgart": {"city": "Stuttgart", "address": "Musterstraße 1, 70173 Stuttgart"},
    "muenchen": {"city": "München", "address": "Musterstraße 2, 80331 München"},
    "berlin": {"city": "Berlin", "address": "Musterstraße 3, 10117 Berlin"},
    "potsdam": {"city": "Potsdam", "address": "Musterstraße 4, 14467 Potsdam"},
    "bremen": {"city": "Bremen", "address": "Musterstraße 5, 28195 Bremen"},
    "hamburg": {"city": "Hamburg", "address": "Musterstraße 6, 20095 Hamburg"},
    "wiesbaden": {"city": "Wiesbaden", "address": "Musterstraße 7, 65183 Wiesbaden"},
    "schwerin": {"city": "Schwerin", "address": "Musterstraße 8, 19053 Schwerin"},
    "hannover": {"city": "Hannover", "address": "Musterstraße 9, 30159 Hannover"},
    "duesseldorf": {"city": "Düsseldorf", "address": "Musterstraße 10, 40213 Düsseldorf"},
    "mainz": {"city": "Mainz", "address": "Musterstraße 11, 55116 Mainz"},
    "saarbruecken": {"city": "Saarbrücken", "address": "Musterstraße 12, 66111 Saarbrücken"},
    "dresden": {"city": "Dresden", "address": "Musterstraße 13, 01067 Dresden"},
    "magdeburg": {"city": "Magdeburg", "address": "Musterstraße 14, 39104 Magdeburg"},
    "kiel": {"city": "Kiel", "address": "Musterstraße 15, 24103 Kiel"},
    "erfurt": {"city": "Erfurt", "address": "Musterstraße 16, 99084 Erfurt"},
}

DEFAULT_LOCATION = "stuttgart"
LOCATION_CHOICES = list(LOCATIONS)


def address_of(slug: str) -> str:
    loc = LOCATIONS.get(slug, LOCATIONS[DEFAULT_LOCATION])
    return f"Hasenfutter {loc['city']}, {loc['address']}"
