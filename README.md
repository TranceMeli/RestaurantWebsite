# Hasenfutter: Freude am Mümmeln

![Vue.js](https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Vue Router](https://img.shields.io/badge/Vue_Router-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?style=for-the-badge&logo=leaflet&logoColor=white)
![Django](https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white)
![Django REST Framework](https://img.shields.io/badge/DRF-A30000?style=for-the-badge&logo=django&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

Fiktive vegane Restaurant-Website mit Tischreservierung. Portfolio-Projekt.
Klassische Hausmannskost, komplett pflanzlich, mit saisonalen Zutaten und
regionalen Lieferanten.

---

## Screenshots

| | |
|---|---|
| ![Startseite](docs/screenshots/startseite.png) | ![Über das Restaurant](docs/screenshots/ueber-das-restaurant.png) |
| **Startseite** | **Über das Restaurant**, Möhren im Seitenrand |
| ![Schnellreservierung](docs/screenshots/schnellreservierung.png) | ![Küche](docs/screenshots/kueche.png) |
| **Schnellreservierung** im Hero: Personen, Datum und Uhrzeit | **Aus unserer Küche** mit Köchin, Lieferanten und Auszeichnungen |
| ![Buchung Schritt 1](docs/screenshots/buchung-schritt1.png) | ![Buchung Schritt 2](docs/screenshots/buchung-schritt2.png) |
| **Buchung, Schritt 1**: Uhrzeit wählen, volle Zeiten gesperrt | **Buchung, Schritt 2**: Name, Telefon, E-Mail und Wünsche |
| ![Buchung Schritt 3](docs/screenshots/buchung-schritt3.png) | ![Stornierung](docs/screenshots/stornierung.png) |
| **Buchung, Schritt 3**: Bestätigung mit Kalender-Download | **Stornierung** per Link aus der E-Mail |
| ![Kontakt](docs/screenshots/kontakt.png) | ![Mobile Buchung](docs/screenshots/mobil-buchung.png) |
| **Kontakt** mit Karte | **Buchung mobil** mit fester Leiste unten |
| ![Speisekarte](docs/screenshots/speisekarte.png) | ![Standorte](docs/screenshots/standorte.png) |
| **Speisekarte** mit Kategorie- und Tag-Filter | **Standorte** mit interaktiver Karte |
| ![Footer](docs/screenshots/footer.png) | ![Mobil](docs/screenshots/mobil.png) |
| **Footer** mit Impressum und Datenschutz | **Mobile Ansicht** mit Reservieren-Button und fester Leiste unten |
| ![Datenschutz](docs/screenshots/datenschutz.png) | |
| **Datenschutzerklärung** | |

## Features

- **Startseite** mit Hero-Bereich, Abschnitt "Über das Restaurant" (inklusive
  drei Bildkarten zu Küche, Ambiente und besonderen Momenten), Abschnitt
  "Aus unserer Küche", Reservierungsformular und Kontaktbereich
- **Info-Streifen** direkt unter dem Hero: Öffnungszeiten von heute (Montag
  Ruhetag), Adresse, Telefon
- **Schnellreservierung im Hero**: Personen, Datum und Uhrzeit direkt auf der
  Startseite wählen. Die Werte werden in den Buchungsflow übernommen.
  Dazu der Hinweis auf Bestätigung per E-Mail und kostenlose Stornierung.
- **Mobil immer erreichbar**: sichtbarer "Reservieren"-Button im Header und
  eine feste Leiste unten mit "Tisch reservieren" und "Anrufen"
- **Aus unserer Küche**: Zitat der Küchenchefin, regionale Lieferanten und
  Auszeichnungen (alles fiktive Platzhalter)
- **Speisekarte** als eigene Seite mit Kategorie-Filter (Schnitzel & Steak,
  Deutsche Klassiker, Pasta, Vegetarische Klassiker, Fisch & Meer), zusätzlichem
  Filter nach "Beliebt" und "Klassiker", rechtsbündigen Preisen und einem
  Reservierungs-Aufruf am Ende
- **Standorte-Seite** mit interaktiver Karte (Leaflet und OpenStreetMap) und
  Filialen in allen 16 deutschen Landeshauptstädten
- **Kontaktbereich** mit Adresse, Telefon, E-Mail, Öffnungszeiten und
  eingebetteter Karte
- **Buchungsflow in drei Schritten** ohne Seitenwechsel:
  1. Personen, Datum und Uhrzeit. Die freien Zeiten kommen in Echtzeit vom
     Backend, volle Zeiten sind gesperrt, knappe zeigen "(2 frei)".
  2. Name, Telefon, E-Mail, Wünsche (Allergie, Geburtstag, Kinderstuhl, ruhiger
     Tisch) und Freitext, dazu Opt-in für die Erinnerung am Vortag.
  3. Bestätigung mit "Zum Kalender hinzufügen" (.ics-Datei, im Browser erzeugt)
     und Link zum Stornieren.
  Validierung im Frontend und noch einmal im Backend, Fehler erscheinen am
  jeweiligen Feld. Fällt die Verfügbarkeitsabfrage aus, bleiben alle Zeiten
  wählbar und das Backend entscheidet.
- **Bestätigung, Erinnerung, Storno**: Bis 5 Personen wird sofort bestätigt,
  ab 6 Personen ist es eine Anfrage, die das Restaurant im Admin-Bereich
  bestätigt. Das Backend schickt eine E-Mail mit Details und Storno-Link, am
  Vortag eine Erinnerung (Befehl `send_reminders`). Per Storno-Link lassen sich
  Reservierungen ohne Login absagen, die Plätze werden wieder frei.
- **Impressum und Datenschutzerklärung** als eigene Seiten, verlinkt im Footer.
  Die Texte sind Platzhalter, die Seite ist ein fiktives Portfolio-Projekt.
- **Barrierefreiheit**: Kontraste nach WCAG AA, sichtbarer Tastaturfokus, Pflichtfelder
  mit Fehlermeldungen, die per `aria-describedby` mit den Feldern verknüpft sind,
  Uhrzeiten und Wünsche als echte Radio- und Checkboxen im Chip-Look, Fokus
  springt beim Schrittwechsel zur Überschrift, Rücksicht auf `prefers-reduced-motion`
- **SEO und Performance**: strukturierte Daten (Schema.org `Restaurant` mit
  Öffnungszeiten), Bilder als WebP und mit Lazy Loading
- **Datenschutzfreundlich umgesetzt**: Schriftart lokal eingebunden (keine
  Verbindung zu Google Fonts), keine Cookies, kein Tracking.
- **Eigenes Logo**: Möhren-"H" mit fettem Fredoka-Schriftzug (als Vektorpfad,
  damit keine Webfont nötig ist), zusätzlich als Favicon. Der Slogan
  „Freude am Mümmeln“ steht als Zitat in Playfair Display Kursiv rechts im
  Header.
- **Dekorative Elemente** im Möhren-Stil: zwei Möhren, die beim Scrollen im
  Seitenrand direkt unter dem Header mitlaufen (ohne den Text zu überdecken),
  sowie ein durchgehender Randstreifen links und rechts
- **Eigenes Farbsystem** auf HSL-Basis, zentral in CSS-Custom-Properties
  gepflegt
- **Fluide Schriftgröße**, die mit der Bildschirmbreite mitwächst
  (16px bis 19px), damit der Text auch auf großen Monitoren gut lesbar bleibt
- **Responsive Navigation**: Linknamen brechen nie über zwei Zeilen um, bei
  wenig Platz rutschen ganze Links in die nächste Zeile, auf dem Handy gibt
  es ein Hamburger-Menü

## Tech-Stack

**Frontend**
- Vue 3 (Composition API, `<script setup>`)
- Vite als Build-Tool
- Vitest und Vue Test Utils für die Frontend-Tests
- Vue Router für Speisekarte und Standorte als eigene Routen
- Leaflet für die interaktiven Karten
- Lora für Überschriften, lokal eingebunden über `@fontsource/lora`
- Playfair Display Kursiv für den Slogan, lokal über `@fontsource/playfair-display`

**Backend**
- Django und Django REST Framework für die Reservierungs-API
- SQLite als Datenbank
- django-cors-headers für die Verbindung zum Vite-Dev-Server
- python-decouple für Konfiguration über `.env`

## Projektstruktur

```
docs/
  screenshots/                    Bilder für dieses README

hasenfutter-vue/
  index.html
  .env.example                    VITE_API_URL
  public/
    favicon.ico
    logo.svg                      Logo als Favicon
  src/
    main.js                       Einstiegspunkt, Router und Schriften
    bookingDraft.js               Gemeinsame Werte von Schnellreservierung und Buchungsflow
    ics.js                        Kalenderdatei (.ics) für die Bestätigung
    restaurant.js                 Stammdaten und Öffnungszeiten (Platzhalter)
    App.vue                       Header, Trenner, router-view, Footer, Randstreifen
    router/
      index.js                    Routen: / , /speisekarte , /standorte ,
                                  /stornieren/:token , /impressum , /datenschutz
    style/
      variables.css               Farbpalette und Design-Tokens (HSL)
      base.css                    Reset, fluide Schriftgröße, Typografie, Buttons
    assets/
      logo.svg                    Logo mit Slogan im Bild (Original)
      logo-ohne-slogan.svg        Logo im Header, Slogan ist dort HTML-Text
      carrot-divider.svg          Möhre für den Header-Trenner
      images/                     Fotos für Hero, Restaurant und Bildkarten
    components/
      TheHeader.vue               Logo, Slogan, Navigation, mobiles Menü
      HeaderDivider.vue           Zwei Möhren, die im Seitenrand mitlaufen
      TheFooter.vue               Links, Copyright, Impressum und Datenschutz
      HeroSection.vue             Willkommen mit Schnellreservierung
      InfoStrip.vue               Öffnungszeiten, Adresse, Telefon
      AboutSection.vue            Über das Restaurant
      KitchenSection.vue          Aus unserer Küche
      StickyBookBar.vue           Feste Leiste "Reservieren / Anrufen" (mobil)
      BookingSection.vue          Buchungsflow in drei Schritten
      ContactSection.vue          Kontakt mit Karte
    __tests__/                    Komponenten- und Router-Tests (Vitest)
    views/
      HomeView.vue                Bündelt Hero, About, Küche, Booking und Contact
      MenuView.vue                Speisekarte mit Kategorie-Filter
      LocationsView.vue           Standorte-Karte und Filialliste
      LegalView.vue               Impressum und Datenschutzerklärung
      CancelView.vue              Stornierung per Link aus der E-Mail

hasenfutter-backend/              Separates Django-Projekt
  .env.example                    SECRET_KEY, DEBUG, ALLOWED_HOSTS, CORS_ALLOWED_ORIGINS
  requirements.txt
  config/
    settings.py
    urls.py
  reservations/
    models.py                     Reservierung mit Status, Telefon, Wünschen, Token
    serializers.py                Validierung (Datum, Uhrzeit, Telefon, Kapazität)
    availability.py               Plätze pro Uhrzeit
    emails.py                     Bestätigung und Erinnerung
    views.py
    urls.py
    admin.py                      Anfragen bestätigen per Admin-Aktion
    management/commands/
      send_reminders.py           Erinnerungen für morgen versenden
    migrations/
    tests.py                      API-Tests
```

## Tests

| Bereich | Werkzeug | Anzahl | Befehl |
|---|---|---|---|
| Frontend | Vitest, Vue Test Utils | 61 | `npm test` im Ordner `hasenfutter-vue` |
| Backend | Django-Testrunner | 18 | `python manage.py test` im Ordner `hasenfutter-backend` |

Die Frontend-Tests decken den Buchungsflow (alle drei Schritte, Verfügbarkeit,
Fehlerfälle, Kalenderdatei), Header, Footer, Rechtsseiten, Speisekarte,
Standorte, Kontakt, Stornierung und Router ab. Die Backend-Tests prüfen
Validierung, Verfügbarkeit, Statuslogik, Storno, E-Mails und Erinnerungen. Karten (Leaflet) sind dabei durch
Attrappen ersetzt. Details mit `npx vitest run --reporter=verbose` und
`python manage.py test -v 2`.

## Setup

### Frontend

```bash
cd hasenfutter-vue
npm install
npm run dev
```

Läuft standardmäßig unter `http://localhost:5173`.

Tests (Vitest, Vue Test Utils):

```bash
npm test
```

### Backend

```bash
cd hasenfutter-backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate

pip install -r requirements.txt
cp .env.example .env         # SECRET_KEY anpassen

python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Läuft standardmäßig unter `http://localhost:8000`. Das Admin-Interface ist
unter `http://localhost:8000/admin/` erreichbar.

Tests: `python manage.py test`. Die API-URL im Frontend lässt sich über
`VITE_API_URL` setzen (siehe `hasenfutter-vue/.env.example`).

Für die Reservierungsfunktion müssen Frontend und Backend gleichzeitig laufen.

E-Mails landen in der Entwicklung in der Konsole des Backends
(`EMAIL_BACKEND` in `.env` anpassen für echten Versand). Die Erinnerungen
verschickt `python manage.py send_reminders`, täglich per Cron oder
Aufgabenplanung ausführen.

### API

| Methode und Pfad | Zweck |
|---|---|
| `GET /api/verfuegbarkeit/?date=2026-12-24&guests=2 Personen` | Zeitfenster mit `available` und `free` |
| `POST /api/reservierungen/` | Reservierung anlegen |
| `GET /api/reservierungen/<token>/` | Reservierung per geheimem Token lesen |
| `POST /api/reservierungen/<token>/stornieren/` | Reservierung stornieren |

Beispiel für `POST /api/reservierungen/`:

```json
{
  "name": "Max Mustermann",
  "email": "max@beispiel.de",
  "phone": "+49 721 123456",
  "date": "2026-12-24",
  "time": "19:00",
  "guests": "2 Personen",
  "wishes": ["Geburtstag"],
  "message": "",
  "reminder_opt_in": true
}
```

Antwort `201` mit dem gespeicherten Datensatz (inklusive `status` und `token`), bei
ungültigen Angaben `400` mit Fehlermeldungen pro Feld. Erlaubte Uhrzeiten sind
17:30 bis 20:30 im 30-Minuten-Takt, Daten in der Vergangenheit und volle
Zeitfenster werden abgelehnt (pro Zeitfenster 24 Plätze). Bis 5 Personen ist der
Status `bestaetigt`, ab 6 Personen `angefragt`. Anfragen pro Anonym-Nutzer sind
auf 30 pro Stunde begrenzt.

## Farbpalette

Alle Farben liegen als HSL-Custom-Properties in `src/style/variables.css`:

| Rolle | Variable | Wert |
|---|---|---|
| Primär (Waldgrün) | `--color-forest` | `hsl(152, 62%, 25%)` |
| Primär dunkel | `--color-forest-dark` | `hsl(152, 65%, 18%)` |
| Primär hell | `--color-forest-light` | `hsl(152, 42%, 42%)` |
| Akzent (Honiggold) | `--color-honey` | `hsl(35, 92%, 58%)` |
| Akzent dunkel | `--color-honey-dark` | `hsl(35, 80%, 47%)` |
| Akzent hell | `--color-honey-light` | `hsl(37, 100%, 91%)` |
| Hintergrund (Creme) | `--color-cream` | `hsl(40, 33%, 96%)` |
| Fläche (Weiß) | `--color-white` | `hsl(0, 0%, 100%)` |
| Fläche warm (Leinen) | `--color-linen` | `hsl(39, 38%, 92%)` |
| Text (Tinte) | `--color-ink` | `hsl(152, 18%, 18%)` |
| Text sanft | `--color-ink-soft` | `hsl(152, 10%, 42%)` |
| Linien und Rahmen | `--color-border` | `hsl(38, 20%, 84%)` |

## Typografie

- Überschriften: Lora (lokal eingebunden), Fallback Georgia
- Fließtext: Source Sans 3 (lokal eingebunden), Fallback Systemschrift
- Die Root-Schriftgröße skaliert fluide zwischen 16px und 19px, die kleinste Schrift ist 14px
