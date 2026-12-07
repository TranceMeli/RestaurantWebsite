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
| **Startseite** mit großem Header | **Über das Restaurant**, Header geschrumpft, Möhren im Seitenrand |
| ![Schnellreservierung](docs/screenshots/schnellreservierung.png) | ![Küche](docs/screenshots/kueche.png) |
| **Schnellreservierung** im Hero: Personen, Datum und Uhrzeit | **Aus unserer Küche** mit Köchin, Lieferanten und Auszeichnungen |
| ![Reservierung](docs/screenshots/reservierung.png) | ![Kontakt](docs/screenshots/kontakt.png) |
| **Reservierungsformular**, Werte aus der Schnellreservierung übernommen | **Kontakt** mit Karte |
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
- **Schnellreservierung im Hero**: Personen, Datum und Uhrzeit direkt auf der
  Startseite wählen. Die Werte werden ins Reservierungsformular übernommen.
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
- **Reservierungsformular** mit Client-seitiger Validierung (Pflichtfelder,
  E-Mail-Format, kein Datum in der Vergangenheit) und Anbindung an ein
  Django-Backend. Das Backend prüft Datum, Uhrzeit und Personenzahl noch
  einmal und zeigt Fehler direkt am jeweiligen Feld an.
- **Impressum und Datenschutzerklärung** als eigene Seiten, verlinkt im Footer.
  Die Texte sind Platzhalter, die Seite ist ein fiktives Portfolio-Projekt.
- **Barrierefreiheit**: Kontraste nach WCAG AA, sichtbarer Tastaturfokus, Pflichtfelder
  mit Fehlermeldungen, die per `aria-describedby` mit den Feldern verknüpft sind,
  und Rücksicht auf `prefers-reduced-motion`
- **Datenschutzfreundlich umgesetzt**: Schriftart lokal eingebunden (keine
  Verbindung zu Google Fonts), keine Cookies, kein Tracking.
- **Eigenes Logo**: Möhren-"H" mit fettem Fredoka-Schriftzug (als Vektorpfad,
  damit keine Webfont nötig ist), zusätzlich als Favicon. Der Slogan
  „Freude am Mümmeln“ steht als Zitat in Playfair Display Kursiv rechts im
  Header.
- **Dekorative Elemente** im Möhren-Stil: zwei Möhren, die beim Scrollen im
  Seitenrand direkt unter dem Header mitlaufen (ohne den Text zu überdecken),
  sowie ein durchgehender Randstreifen links und rechts
- **Schrumpfender Header**: Das große Logo wird beim Scrollen kleiner, damit
  mehr Platz für den Inhalt bleibt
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
    bookingDraft.js               Gemeinsame Werte von Schnellreservierung und Formular
    App.vue                       Header, Trenner, router-view, Footer, Randstreifen
    router/
      index.js                    Routen: / , /speisekarte , /standorte ,
                                  /impressum , /datenschutz
    style/
      variables.css               Farbpalette und Design-Tokens (HSL)
      base.css                    Reset, fluide Schriftgröße, Typografie, Buttons
    assets/
      logo.svg                    Logo mit Slogan im Bild (Original)
      logo-ohne-slogan.svg        Logo im Header, Slogan ist dort HTML-Text
      carrot-divider.svg          Möhre für den Header-Trenner
      images/                     Fotos für Hero, Restaurant und Bildkarten
    components/
      TheHeader.vue               Logo (schrumpft beim Scrollen), Navigation, mobiles Menü
      HeaderDivider.vue           Zwei Möhren, die im Seitenrand mitlaufen
      TheFooter.vue               Links, Copyright, Impressum und Datenschutz
      HeroSection.vue             Willkommen mit Schnellreservierung
      AboutSection.vue            Über das Restaurant
      KitchenSection.vue          Aus unserer Küche
      StickyBookBar.vue           Feste Leiste "Reservieren / Anrufen" (mobil)
      BookingSection.vue          Buchen, Formular mit Validierung
      ContactSection.vue          Kontakt mit Karte
    __tests__/                    Komponenten- und Router-Tests (Vitest)
    views/
      HomeView.vue                Bündelt Hero, About, Küche, Booking und Contact
      MenuView.vue                Speisekarte mit Kategorie-Filter
      LocationsView.vue           Standorte-Karte und Filialliste
      LegalView.vue               Impressum und Datenschutzerklärung

hasenfutter-backend/              Separates Django-Projekt
  .env.example                    SECRET_KEY, DEBUG, ALLOWED_HOSTS, CORS_ALLOWED_ORIGINS
  requirements.txt
  config/
    settings.py
    urls.py
  reservations/
    models.py
    serializers.py                Validierung (Datum, Uhrzeit, Personenzahl)
    views.py
    urls.py
    admin.py
    migrations/
    tests.py                      API-Tests
```

## Tests

| Bereich | Werkzeug | Anzahl | Befehl |
|---|---|---|---|
| Frontend | Vitest, Vue Test Utils | 49 | `npm test` im Ordner `hasenfutter-vue` |
| Backend | Django-Testrunner | 3 | `python manage.py test` im Ordner `hasenfutter-backend` |

Die Frontend-Tests decken Formular und Validierung, Header, Footer, Rechtsseiten,
Speisekarte, Standorte, Kontakt und Router ab. Karten (Leaflet) sind dabei durch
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

### API

`POST /api/reservierungen/` legt eine Reservierung an.

```json
{
  "name": "Max Mustermann",
  "email": "max@beispiel.de",
  "date": "2026-12-24",
  "time": "19:00",
  "guests": "2 Personen",
  "message": ""
}
```

Antwort `201` mit dem gespeicherten Datensatz, bei ungültigen Angaben `400` mit
Fehlermeldungen pro Feld. Erlaubte Uhrzeiten sind 17:30 bis 20:30 im
30-Minuten-Takt, Daten in der Vergangenheit werden abgelehnt. Anfragen pro
Anonym-Nutzer sind auf 30 pro Stunde begrenzt.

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
