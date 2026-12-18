<script setup>
import { computed, nextTick, reactive, ref, watch } from "vue";
import { bookingDraft, guestOptions, localToday, timeOptions } from "../bookingDraft.js";
import { downloadIcs } from "../ics.js";
import { locationBySlug, locations } from "../restaurant.js";

const wishOptions = ["Allergie", "Geburtstag", "Kinderstuhl", "Ruhiger Tisch"];

const steps = ["Termin", "Deine Daten", "Fertig"];
const locationLabel = computed(() => (form.location ? locationBySlug(form.location).city : ""));
const step = ref(1);

const form = reactive({
  location: bookingDraft.location,
  guests: "",
  date: "",
  time: "",
  name: "",
  email: "",
  phone: "",
  wishes: [],
  message: "",
  reminder_opt_in: true,
});

const errors = reactive({
  location: "",
  guests: "",
  date: "",
  time: "",
  name: "",
  email: "",
  phone: "",
});

const isSubmitting = ref(false);
const errorMessage = ref("");
const result = ref(null);
const headingEl = ref(null);

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
const today = ref(localToday());

// Verfügbarkeit pro Uhrzeit. Fällt der Abruf aus, bleiben alle Zeiten wählbar
// und das Backend prüft beim Absenden.
const slots = ref([]);
const slotsLoading = ref(false);
const slotsFailed = ref(false);
let slotRequest = 0;

const timeChoices = computed(() => {
  if (slots.value.length) {
    return slots.value;
  }
  return timeOptions.map((time) => ({ time, available: true, free: null }));
});

async function loadSlots() {
  if (!form.location || !form.date || !form.guests || form.date < today.value) {
    slots.value = [];
    return;
  }
  const request = ++slotRequest;
  slotsLoading.value = true;
  slotsFailed.value = false;
  try {
    const query = new URLSearchParams({ date: form.date, guests: form.guests, location: form.location });
    const response = await fetch(`${API_URL}/api/verfuegbarkeit/?${query}`);
    if (!response.ok) {
      throw new Error("Verfügbarkeit nicht abrufbar");
    }
    const data = await response.json();
    if (request !== slotRequest) {
      return;
    }
    slots.value = data.slots;
    const chosen = data.slots.find((slot) => slot.time === form.time);
    if (chosen && !chosen.available) {
      form.time = "";
    }
  } catch {
    if (request === slotRequest) {
      slots.value = [];
      slotsFailed.value = true;
    }
  } finally {
    if (request === slotRequest) {
      slotsLoading.value = false;
    }
  }
}

watch(() => [form.location, form.date, form.guests], loadSlots);

// Werte aus der Schnellreservierung im Hero übernehmen.
watch(
  () => bookingDraft.applied,
  () => {
    if (step.value === 3) {
      return;
    }
    step.value = 1;
    form.location = bookingDraft.location;
    form.guests = bookingDraft.guests;
    form.date = bookingDraft.date;
    form.time = bookingDraft.time;
  },
);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9][0-9 ()/-]{5,24}$/;

const needsReview = computed(() => form.guests === "6+ Personen");

function validateStep1() {
  errors.location = form.location ? "" : "Bitte wähle einen Standort.";
  errors.guests = form.guests ? "" : "Bitte wähle die Personenanzahl.";
  if (!form.date) {
    errors.date = "Bitte wähle ein Datum.";
  } else if (form.date < localToday()) {
    errors.date = "Das Datum darf nicht in der Vergangenheit liegen.";
  } else {
    errors.date = "";
  }
  errors.time = form.time ? "" : "Bitte wähle eine Uhrzeit.";
  return !errors.location && !errors.guests && !errors.date && !errors.time;
}

function validateStep2() {
  errors.name = form.name.trim() ? "" : "Bitte gib deinen Namen an.";

  if (!form.email.trim()) {
    errors.email = "Bitte gib deine E-Mail-Adresse an.";
  } else if (!emailPattern.test(form.email.trim())) {
    errors.email = "Das sieht nicht nach einer gültigen E-Mail-Adresse aus.";
  } else {
    errors.email = "";
  }

  if (!form.phone.trim()) {
    errors.phone = "Bitte gib deine Telefonnummer an.";
  } else if (!phonePattern.test(form.phone.trim())) {
    errors.phone = "Bitte gib eine gültige Telefonnummer an.";
  } else {
    errors.phone = "";
  }

  return !errors.name && !errors.email && !errors.phone;
}

async function goTo(next) {
  step.value = next;
  await nextTick();
  headingEl.value?.focus();
}

async function nextStep() {
  if (validateStep1()) {
    await goTo(2);
  }
}

async function handleSubmit() {
  errorMessage.value = "";

  if (!validateStep1()) {
    await goTo(1);
    return;
  }
  if (!validateStep2()) {
    return;
  }

  isSubmitting.value = true;

  try {
    const response = await fetch(`${API_URL}/api/reservierungen/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      }),
    });

    if (response.status === 400) {
      const data = await response.json();
      let hasFieldError = false;
      for (const key of Object.keys(errors)) {
        if (data[key]) {
          errors[key] = [].concat(data[key]).join(" ");
          hasFieldError = true;
        }
      }
      if (hasFieldError) {
        // Ist der Termin das Problem, geht es zurück zu Schritt 1.
        if (errors.location || errors.date || errors.time || errors.guests) {
          await loadSlots();
          await goTo(1);
        }
        return;
      }
    }

    if (!response.ok) {
      throw new Error("Die Reservierung konnte nicht gespeichert werden.");
    }

    result.value = await response.json();
    await goTo(3);
  } catch {
    errorMessage.value = "Da ist etwas schiefgelaufen. Bitte versuch es noch einmal.";
  } finally {
    isSubmitting.value = false;
  }
}

function addToCalendar() {
  downloadIcs({
    date: form.date,
    time: form.time,
    guests: form.guests,
    address: `Hasenfutter ${locationBySlug(form.location).city}, ${locationBySlug(form.location).address}`,
    token: result.value?.token,
  });
}

function resetForm() {
  result.value = null;
  slots.value = [];
  for (const key of ["location", "guests", "date", "time", "name", "email", "phone", "message"]) {
    form[key] = "";
  }
  form.wishes = [];
  form.reminder_opt_in = true;
  for (const key of Object.keys(errors)) {
    errors[key] = "";
  }
  goTo(1);
}

function formatDate(value) {
  const [year, month, day] = value.split("-");
  return `${day}.${month}.${year}`;
}

const confirmedByRestaurant = computed(() => result.value?.status === "bestaetigt");
</script>

<template>
  <section id="buchen" class="section booking-section">
    <div class="container booking-wrapper">
      <div class="section-heading section-heading-light">
        <p class="eyebrow">Reservierung</p>
        <h2>Deinen Tisch buchen</h2>
        <p>Standort wählen, Termin aussuchen, Kontaktdaten angeben. Du bekommst sofort eine Bestätigung per E-Mail.</p>
      </div>

      <ol class="booking-steps" aria-label="Fortschritt">
        <li
          v-for="(label, index) in steps"
          :key="label"
          :class="{ 'is-active': step === index + 1, 'is-done': step > index + 1 }"
          :aria-current="step === index + 1 ? 'step' : undefined"
        >
          <span class="step-bar" aria-hidden="true"></span>
          <span class="step-label">{{ index + 1 }} {{ label }}</span>
        </li>
      </ol>

      <form class="booking-panel" novalidate @submit.prevent="step === 1 ? nextStep() : handleSubmit()" v-if="step < 3">
        <p v-if="errorMessage" class="form-error form-error-general" role="alert">{{ errorMessage }}</p>

        <!-- Schritt 1: Termin -->
        <div v-if="step === 1">
          <h3 ref="headingEl" tabindex="-1">Wo und wann möchtest du essen?</h3>

          <div class="form-grid">
            <div class="form-group form-group-full">
              <label for="location">Standort <span class="required" aria-hidden="true">*</span></label>
              <select id="location" v-model="form.location" :aria-invalid="!!errors.location"
                :aria-describedby="errors.location ? 'location-error' : undefined" aria-required="true">
                <option value="" disabled>Bitte wählen</option>
                <option v-for="loc in locations" :key="loc.slug" :value="loc.slug">{{ loc.city }}, {{ loc.address }}</option>
              </select>
              <span v-if="errors.location" id="location-error" class="form-error" role="alert">{{ errors.location }}</span>
            </div>

            <div class="form-group">
              <label for="guests">Personen <span class="required" aria-hidden="true">*</span></label>
              <select id="guests" v-model="form.guests" :aria-invalid="!!errors.guests"
                :aria-describedby="errors.guests ? 'guests-error' : undefined" aria-required="true">
                <option value="" disabled>Bitte wählen</option>
                <option v-for="g in guestOptions" :key="g" :value="g">{{ g }}</option>
              </select>
              <span v-if="errors.guests" id="guests-error" class="form-error" role="alert">{{ errors.guests }}</span>
            </div>

            <div class="form-group">
              <label for="date">Datum <span class="required" aria-hidden="true">*</span></label>
              <input type="date" id="date" v-model="form.date" :min="today" :aria-invalid="!!errors.date"
                :aria-describedby="errors.date ? 'date-error' : undefined" aria-required="true" />
              <span v-if="errors.date" id="date-error" class="form-error" role="alert">{{ errors.date }}</span>
            </div>
          </div>

          <fieldset class="time-picker" :aria-describedby="errors.time ? 'time-error' : undefined">
            <legend>Uhrzeit <span class="required" aria-hidden="true">*</span></legend>
            <p v-if="slotsLoading" class="form-hint" role="status">Freie Zeiten werden geladen …</p>
            <p v-else-if="slotsFailed" class="form-hint" role="status">
              Die freien Zeiten lassen sich gerade nicht anzeigen. Du kannst trotzdem anfragen.
            </p>
            <div class="time-chips">
              <label
                v-for="slot in timeChoices"
                :key="slot.time"
                class="time-chip"
                :class="{ 'is-full': !slot.available, 'is-selected': form.time === slot.time }"
              >
                <input type="radio" name="time" :value="slot.time" v-model="form.time" :disabled="!slot.available" />
                <span>
                  {{ slot.time }}
                  <template v-if="!slot.available">&nbsp;nicht frei</template>
                  <template v-else-if="slot.free !== null && slot.free <= 6">&nbsp;({{ slot.free }} frei)</template>
                </span>
              </label>
            </div>
            <span v-if="errors.time" id="time-error" class="form-error" role="alert">{{ errors.time }}</span>
          </fieldset>

          <p v-if="needsReview" class="form-hint form-hint-info">
            Ab 6 Personen bestätigen wir persönlich innerhalb eines Tages.
          </p>

          <button class="button button-accent" type="submit">Weiter</button>
        </div>

        <!-- Schritt 2: Daten -->
        <div v-else>
          <h3 ref="headingEl" tabindex="-1">Wie erreichen wir dich?</h3>
          <p class="booking-summary">
            {{ locationLabel }}, {{ form.guests }} am {{ formatDate(form.date) }} um {{ form.time }} Uhr
          </p>

          <div class="form-grid">
            <div class="form-group">
              <label for="name">Name <span class="required" aria-hidden="true">*</span></label>
              <input type="text" id="name" v-model="form.name" placeholder="Max Mustermann" autocomplete="name"
                :aria-invalid="!!errors.name" :aria-describedby="errors.name ? 'name-error' : undefined"
                aria-required="true" />
              <span v-if="errors.name" id="name-error" class="form-error" role="alert">{{ errors.name }}</span>
            </div>

            <div class="form-group">
              <label for="phone">Telefon <span class="required" aria-hidden="true">*</span></label>
              <input type="tel" id="phone" v-model="form.phone" placeholder="+49 123 4567890" autocomplete="tel"
                :aria-invalid="!!errors.phone" :aria-describedby="errors.phone ? 'phone-error' : undefined"
                aria-required="true" />
              <span v-if="errors.phone" id="phone-error" class="form-error" role="alert">{{ errors.phone }}</span>
            </div>

            <div class="form-group form-group-full">
              <label for="email">E-Mail <span class="required" aria-hidden="true">*</span></label>
              <input type="email" id="email" v-model="form.email" placeholder="max@beispiel.de" autocomplete="email"
                :aria-invalid="!!errors.email" :aria-describedby="errors.email ? 'email-error' : undefined"
                aria-required="true" />
              <span v-if="errors.email" id="email-error" class="form-error" role="alert">{{ errors.email }}</span>
            </div>

            <fieldset class="form-group form-group-full wishes">
              <legend>Wünsche</legend>
              <div class="time-chips">
                <label v-for="wish in wishOptions" :key="wish" class="time-chip" :class="{ 'is-selected': form.wishes.includes(wish) }">
                  <input type="checkbox" :value="wish" v-model="form.wishes" />
                  <span>{{ wish }}</span>
                </label>
              </div>
            </fieldset>

            <div class="form-group form-group-full">
              <label for="message">Noch etwas, das wir wissen sollten?</label>
              <textarea id="message" v-model="form.message" rows="3"
                placeholder="Zum Beispiel welche Allergie, oder ein besonderer Anlass ..."></textarea>
            </div>
          </div>

          <label class="check">
            <input type="checkbox" v-model="form.reminder_opt_in" />
            <span>Am Vortag per E-Mail erinnern</span>
          </label>

          <p class="form-hint"><span aria-hidden="true">*</span> Pflichtfeld. Kostenlos stornierbar bis 24 Stunden vorher.
            Deine Daten nutzen wir nur für diese Reservierung, mehr dazu in der
            <router-link to="/datenschutz">Datenschutzerklärung</router-link>.</p>

          <div class="step-actions">
            <button class="button button-secondary" type="button" @click="goTo(1)">Zurück</button>
            <button class="button button-accent" type="submit" :disabled="isSubmitting">
              {{ isSubmitting ? "Wird gesendet …" : "Verbindlich reservieren" }}
            </button>
          </div>
        </div>
      </form>

      <!-- Schritt 3: Bestätigung -->
      <div class="booking-panel booking-confirmation" v-else>
        <h3 ref="headingEl" tabindex="-1">
          {{ confirmedByRestaurant ? "Dein Tisch ist reserviert" : "Danke für deine Anfrage" }}
        </h3>
        <p class="booking-summary">
          {{ locationLabel }}, {{ form.guests }} am {{ formatDate(form.date) }} um {{ form.time }} Uhr
        </p>
        <p v-if="confirmedByRestaurant">
          Wir haben dir eine Bestätigung an <strong>{{ form.email }}</strong> geschickt.
        </p>
        <p v-else>
          Für größere Gruppen prüfen wir persönlich. Wir melden uns innerhalb eines Tages bei dir,
          eine Eingangsbestätigung ging an <strong>{{ form.email }}</strong>.
        </p>

        <div class="step-actions">
          <button class="button button-accent" type="button" @click="addToCalendar">Zum Kalender hinzufügen</button>
          <router-link v-if="result?.token" class="button button-secondary" :to="`/stornieren/${result.token}`">
            Reservierung stornieren
          </router-link>
          <button class="button button-secondary" type="button" @click="resetForm">Neue Reservierung</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.booking-section {
  background: linear-gradient(135deg, var(--color-forest-dark), var(--color-forest));
}

.booking-wrapper {
  max-width: 960px;
}

.booking-steps {
  display: flex;
  gap: 0.5rem;
  margin: 0 0 1.25rem;
  padding: 0;
  list-style: none;
}

.booking-steps li {
  flex: 1;
}

.step-bar {
  display: block;
  height: 4px;
  margin-bottom: 0.4rem;
  border-radius: 2px;
  background: hsl(0 0% 100% / 0.25);
}

.is-active .step-bar,
.is-done .step-bar {
  background: var(--color-honey);
}

.step-label {
  color: hsl(0 0% 100% / 0.8);
  font-size: 0.85rem;
  font-weight: 700;
}

.is-active .step-label {
  color: white;
}

.booking-panel {
  padding: clamp(1.5rem, 4vw, 3rem);
  border: 1px solid hsl(0 0% 100% / 0.12);
  border-radius: var(--radius-lg);
  background: hsl(0 0% 100% / 0.08);
  box-shadow: var(--shadow-md);
  backdrop-filter: blur(8px);
  color: white;
}

.booking-panel h3 {
  margin: 0 0 0.4rem;
  color: white;
}

.booking-panel h3:focus {
  outline: none;
}

.booking-summary {
  margin: 0 0 1.25rem;
  color: var(--color-honey-on-dark);
  font-weight: 700;
}

.booking-confirmation p {
  color: hsl(0 0% 100% / 0.9);
  margin-bottom: 1rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
  margin: 1.25rem 0 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  min-width: 0;
  border: 0;
  padding: 0;
}

.form-group-full {
  grid-column: 1 / -1;
}

.form-group label,
.form-group legend,
.time-picker legend {
  color: hsl(0 0% 100% / 0.92);
  font-size: 0.9rem;
  font-weight: 700;
}

.form-group input:not([type="checkbox"]),
.form-group select,
.form-group textarea {
  width: 100%;
  border: 1px solid hsl(0 0% 100% / 0.18);
  border-radius: var(--radius-sm);
  padding: 0.9rem 1rem;
  background: hsl(0 0% 100% / 0.96);
  color: var(--color-ink);
  transition: border-color var(--transition), box-shadow var(--transition);
}

.form-group textarea {
  resize: vertical;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--color-honey);
}

.form-group input[aria-invalid="true"],
.form-group select[aria-invalid="true"] {
  border: 2px solid var(--color-error);
}

.time-picker {
  margin: 0 0 1.25rem;
  padding: 0;
  border: 0;
}

.time-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.5rem 0;
}

/* Die Auswahlfelder bleiben echte Radio-/Checkboxen (Tastatur, Screenreader),
   werden aber als Chips dargestellt. */
.time-chip {
  position: relative;
  display: inline-flex;
}

.time-chip input {
  position: absolute;
  opacity: 0;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
}

.time-chip span {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  border: 1px solid hsl(0 0% 100% / 0.5);
  border-radius: 999px;
  background: hsl(0 0% 100% / 0.08);
  color: white;
  font-weight: 700;
}

.time-chip.is-selected span {
  background: var(--color-honey);
  border-color: var(--color-honey);
  color: var(--color-forest-dark);
}

.time-chip input:focus-visible + span {
  outline: 3px solid white;
  outline-offset: 2px;
}

.time-chip.is-full span {
  color: hsl(0 0% 100% / 0.6);
  border-style: dashed;
  text-decoration: line-through;
}

.time-chip.is-full input {
  cursor: not-allowed;
}

.check {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin: 0 0 1rem;
  color: white;
  font-weight: 600;
}

.check input {
  width: 1.2rem;
  height: 1.2rem;
  accent-color: var(--color-honey);
}

.required {
  color: var(--color-honey-on-dark);
}

.form-hint {
  margin: 0 0 1.25rem;
  color: hsl(0 0% 100% / 0.88);
  font-size: 0.875rem;
}

.form-hint a {
  color: white;
  text-decoration: underline;
}

.form-hint-info {
  padding: 0.6rem 0.9rem;
  border-left: 4px solid var(--color-honey);
  background: hsl(0 0% 100% / 0.08);
}

.step-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.step-actions .button-secondary {
  color: var(--color-forest-dark);
}

.form-error {
  color: var(--color-error-on-dark);
  font-size: 0.875rem;
  font-weight: 600;
}

.form-error::before {
  content: "\26A0\FE0E  ";
}

.form-error-general {
  margin: 0 0 1.25rem;
  padding: 0.75rem 1rem;
  border: 1px solid hsl(0, 75%, 65% / 0.5);
  border-radius: var(--radius-sm);
  background: hsl(0, 75%, 65% / 0.12);
}

@media (max-width: 720px) {
  .form-grid {
    grid-template-columns: 1fr;
  }

  .form-group-full {
    grid-column: auto;
  }

  .step-actions .button {
    flex: 1 1 100%;
  }
}
</style>
