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
| ![Startseite](docs/screenshots/startseite.png) | ![Standortkarten](docs/screenshots/standortkarten.png) |
| **Startseite** mit Statuszeile, Hero und zwei klaren Buttons | **Standortkarten** mit Öffnungsstatus, Telefon und "Hier reservieren" |
| ![Über uns](docs/screenshots/ueber-uns.png) | ![Footer](docs/screenshots/footer.png) |
| **Über uns** mit Logo-Schild und Slogan | **Footer** mit Logo, Standorten, Zeiten und Rechtlichem |
| ![Buchung Schritt 1](docs/screenshots/buchung-schritt1.png) | ![Buchung Schritt 2](docs/screenshots/buchung-schritt2.png) |
| **Buchung, Schritt 1**: Standort, Personen, Datum und Uhrzeit | **Buchung, Schritt 2**: Name, Telefon, E-Mail und Wünsche |
| ![Buchung Schritt 3](docs/screenshots/buchung-schritt3.png) | ![Stornierung](docs/screenshots/stornierung.png) |
| **Buchung, Schritt 3**: Bestätigung mit Kalender-Download | **Stornierung** per Link aus der E-Mail |
| ![Speisekarte](docs/screenshots/speisekarte.png) | ![Standorte](docs/screenshots/standorte.png) |
| **Speisekarte** mit Möhren-Preisschildern und Filtern | **Standorte** mit interaktiver Karte |
| ![Kontakt](docs/screenshots/kontakt.png) | ![Datenschutz](docs/screenshots/datenschutz.png) |
| **Kontakt** mit Karte | **Datenschutzerklärung** |
| ![Mobil](docs/screenshots/mobil.png) | ![Mobile Buchung](docs/screenshots/mobil-buchung.png) |
| **Mobile Ansicht** mit fester Leiste Reservieren, Anrufen, Anfahrt | **Buchung mobil** |

## Features

Das Layout folgt einer Layout-Anleitung für Restaurant-Websites mit mehreren
Standorten: eine Hauptaktion ("Tisch reservieren"), überall derselbe
Button-Text, kurze Wege zur Buchung.

- **Header** mit dem Schriftzug "Hasenfutter" als Text, vier Menüpunkten
  (Speisekarte, Standorte, Über uns, Kontakt) und dem festen Button
  "Reservieren". Auf dem Handy ersetzt ein Hamburger-Menü die Linkliste, der
  Button bleibt sichtbar.
- **Startseite**: Statuszeile ("Heute geöffnet bis 23:00 Uhr" oder Ruhetag),
  Hero mit Foto und den Buttons "Tisch reservieren" und "Speisekarte
  ansehen", drei Standortkarten, Honig-Band für Feiern und Gruppen, "Über uns",
  Buchung und Kontakt
- **Standortkarten**: Stadt, Öffnungsstatus, Adresse, antippbare
  Telefonnummer und "Hier reservieren". Der Button wählt den Standort im
  Buchungsformular vor.
- **Mobil immer erreichbar**: feste Leiste unten mit Reservieren, Anrufen und
  Anfahrt
- **Speisekarte** als eigene Seite mit Kategorie-Filter (Schnitzel & Steak,
  Deutsche Klassiker, Pasta, Vegetarische Klassiker, Fisch & Meer),
  zusätzlichem Filter nach "Beliebt" und "Klassiker" und einem
  Reservierungs-Aufruf am Ende. Jeder Preis steht auf einer kleinen liegenden
  Möhre.
- **Standorte-Seite** mit interaktiver Karte (Leaflet und OpenStreetMap) und
  Filialen in allen 16 deutschen Landeshauptstädten
- **Kontaktbereich** mit Adresse, Telefon, E-Mail, Öffnungszeiten und
  eingebetteter Karte
- **Buchungsflow in drei Schritten** ohne Seitenwechsel:
  1. Standort, Personen, Datum und Uhrzeit. Die freien Zeiten kommen in
     Echtzeit vom Backend, pro Standort. Volle Zeiten sind gesperrt, knappe
     zeigen "(2 frei)".
  2. Name, Telefon, E-Mail, Wünsche (Allergie, Geburtstag, Kinderstuhl, ruhiger
     Tisch) und Freitext, dazu Opt-in für die Erinnerung am Vortag.
  3. Bestätigung mit "Zum Kalender hinzufügen" (.ics-Datei, im Browser erzeugt)
     und Link zum Stornieren.
  Validierung im Frontend und noch einmal im Backend, Fehler erscheinen am
  jeweiligen Feld. Fällt die Verfügbarkeitsabfrage aus, bleiben alle Zeiten
  wählbar und das Backend entscheidet.
- **Mehrere Standorte im Backend**: Jede Reservierung gehört zu einem Standort,
  die Plätze (24 pro Zeitfenster) werden pro Standort gezählt. Standort und
  Adresse stehen in der E-Mail und in der Kalenderdatei.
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
- **Datenschutzfreundlich umgesetzt**: Schriften lokal eingebunden (keine
  Verbindung zu Google Fonts), keine Cookies, kein Tracking.
- **Logo und Möhren-Motiv**: Der Header zeigt nur den Schriftzug. Das Logo
  (Möhren-"H" mit Fredoka-Schriftzug als Vektorpfad) steht als Schild bei
  "Über uns", zusammen mit dem Zitat „Freude am Mümmeln“ in Playfair Display
  Kursiv, und als große Kachel im Footer. Der Mauszeiger ist eine kleine Möhre
  mit Zahnrad (nur bei Maus, Textfelder behalten den Textcursor).
- **Eigenes Farbsystem** auf HSL-Basis, zentral in CSS-Custom-Properties
  gepflegt
- **Fluide Schriftgröße**, die mit der Bildschirmbreite mitwächst
  (16px bis 19px), damit der Text auch auf großen Monitoren gut lesbar bleibt

## Tech-Stack

**Frontend**
- Vue 3 (Composition API, `<script setup>`)
- Vite als Build-Tool
- Vitest und Vue Test Utils für die Frontend-Tests
- Vue Router für Speisekarte und Standorte als eigene Routen
- Leaflet für die interaktiven Karten
- Lora für Überschriften, lokal eingebunden über `@fontsource/lora`
- Playfair Display Kursiv für den Slogan, lokal über `@fontsource/playfair-display`
- Source Sans 3 für Fließtext, lokal über `@fontsource/source-sans-3`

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
    bookingDraft.js               Gewählter Standort und Termin (von den Standortkarten in den Buchungsflow)
    ics.js                        Kalenderdatei (.ics) für die Bestätigung
    restaurant.js                 Stammdaten, Standorte und Öffnungszeiten (Platzhalter)
    App.vue                       Header, router-view, Footer, feste Leiste (mobil)
    router/
      index.js                    Routen: / , /speisekarte , /standorte ,
                                  /stornieren/:token , /impressum , /datenschutz
    style/
      variables.css               Farbpalette und Design-Tokens (HSL)
      base.css                    Reset, fluide Schriftgröße, Typografie, Buttons,
                                  Möhren-Mauszeiger
    assets/
      logo-ohne-slogan.svg        Logo (Schild bei "Über uns", Footer)
      carrot-tag.svg              Liegende Möhre für die Preisschilder
      cursor-carrot.svg           Mauszeiger
      images/                     Fotos für Hero, Restaurant und Bildkarten
    components/
      TheHeader.vue               Schriftzug, Navigation, Button "Reservieren"
      TheFooter.vue               Logo-Kachel, Standorte, Zeiten, Rechtliches
      HeroSection.vue             Statuszeile, Hero mit zwei Buttons
      LocationCards.vue           Drei Standortkarten mit "Hier reservieren"
      GroupTeaser.vue             Honig-Band für Feiern und Gruppen
      AboutSection.vue            Über uns mit Logo-Schild
      StickyBookBar.vue           Feste Leiste Reservieren / Anrufen / Anfahrt (mobil)
      BookingSection.vue          Buchungsflow in drei Schritten
      ContactSection.vue          Kontakt mit Karte
      CarrotPrice.vue             Preis auf liegender Möhre
    __tests__/                    Komponenten- und Router-Tests (Vitest)
    views/
      HomeView.vue                Bündelt Hero, Standorte, Teaser, About, Booking, Contact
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
    models.py                     Reservierung mit Standort, Status, Telefon, Wünschen, Token
    locations.py                  Die 16 Standorte (Slug, Stadt, Adresse)
    serializers.py                Validierung (Datum, Uhrzeit, Telefon, Kapazität)
    availability.py               Plätze pro Uhrzeit und Standort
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
| Backend | Django-Testrunner | 20 | `python manage.py test` im Ordner `hasenfutter-backend` |

Die Frontend-Tests decken den Buchungsflow (Standortwahl, alle drei Schritte,
Verfügbarkeit, Fehlerfälle, Kalenderdatei), Header, Standortkarten, Footer, Rechtsseiten, Speisekarte,
Standorte, Kontakt, Stornierung und Router ab. Die Backend-Tests prüfen
Validierung, Verfügbarkeit pro Standort, Statuslogik, Storno, E-Mails und Erinnerungen. Karten (Leaflet) sind dabei durch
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
| `GET /api/verfuegbarkeit/?date=2026-12-24&guests=2 Personen&location=stuttgart` | Zeitfenster mit `available` und `free` |
| `POST /api/reservierungen/` | Reservierung anlegen |
| `GET /api/reservierungen/<token>/` | Reservierung per geheimem Token lesen |
| `POST /api/reservierungen/<token>/stornieren/` | Reservierung stornieren |

Beispiel für `POST /api/reservierungen/`:

```json
{
  "location": "stuttgart",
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
Zeitfenster werden abgelehnt (pro Standort und Zeitfenster 24 Plätze). Ohne
`location` gilt Stuttgart, ein unbekannter Standort wird abgelehnt. Bis 5 Personen ist der
Status `bestaetigt`, ab 6 Personen `angefragt`. Anfragen pro Anonym-Nutzer sind
auf 30 pro Stunde begrenzt.

## Farbpalette

Alle Farben liegen als HSL-Custom-Properties in `src/style/variables.css`. Die
Farbfelder sind kleine SVG-Dateien in `docs/colors/`.

| Farbe | Rolle | Variable | HSL | Hex |
|:---:|---|---|---|---|
| ![Primär (Waldgrün)](docs/colors/forest.svg) | Primär (Waldgrün) | `--color-forest` | `hsl(152, 62%, 25%)` | `#186742` |
| ![Primär dunkel](docs/colors/forest-dark.svg) | Primär dunkel | `--color-forest-dark` | `hsl(152, 65%, 18%)` | `#104C30` |
| ![Primär hell](docs/colors/forest-light.svg) | Primär hell | `--color-forest-light` | `hsl(152, 42%, 42%)` | `#3E986E` |
| ![Akzent (Honiggold, Markengelb)](docs/colors/honey.svg) | Akzent (Honiggold, Markengelb) | `--color-honey` | `hsl(35, 92%, 58%)` | `#F6A431` |
| ![Akzent dunkel](docs/colors/honey-dark.svg) | Akzent dunkel | `--color-honey-dark` | `hsl(35, 80%, 47%)` | `#D88818` |
| ![Akzent hell](docs/colors/honey-light.svg) | Akzent hell | `--color-honey-light` | `hsl(37, 100%, 91%)` | `#FFEDD1` |
| ![Honig für Text](docs/colors/honey-text.svg) | Honig für Text | `--color-honey-text` | `hsl(35, 85%, 30%)` | `#8E570B` |
| ![Honig auf dunklem Grund](docs/colors/honey-on-dark.svg) | Honig auf dunklem Grund | `--color-honey-on-dark` | `hsl(37, 100%, 78%)` | `#FFD48F` |
| ![Hintergrund (Creme)](docs/colors/cream.svg) | Hintergrund (Creme) | `--color-cream` | `hsl(40, 33%, 96%)` | `#F8F6F1` |
| ![Fläche (Weiß)](docs/colors/white.svg) | Fläche (Weiß) | `--color-white` | `hsl(0, 0%, 100%)` | `#FFFFFF` |
| ![Fläche warm (Leinen)](docs/colors/linen.svg) | Fläche warm (Leinen) | `--color-linen` | `hsl(39, 38%, 92%)` | `#F2EDE3` |
| ![Text (Tinte)](docs/colors/ink.svg) | Text (Tinte) | `--color-ink` | `hsl(152, 18%, 18%)` | `#26362E` |
| ![Text sanft](docs/colors/ink-soft.svg) | Text sanft | `--color-ink-soft` | `hsl(152, 10%, 36%)` | `#53655C` |
| ![Linien und Rahmen](docs/colors/border.svg) | Linien und Rahmen | `--color-border` | `hsl(38, 20%, 84%)` | `#DED8CE` |
| ![Fehler](docs/colors/error.svg) | Fehler | `--color-error` | `hsl(0, 70%, 40%)` | `#AD1F1F` |

## Typografie

- Überschriften: Lora (lokal eingebunden), Fallback Georgia
- Fließtext: Source Sans 3 (lokal eingebunden), Fallback Systemschrift
- Die Root-Schriftgröße skaliert fluide zwischen 16px und 19px, die kleinste Schrift ist 14px
