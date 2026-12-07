<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import heroRestaurant from "../assets/images/hero-restaurant.webp";
import { bookingDraft, guestOptions, localToday, timeOptions } from "../bookingDraft.js";

const router = useRouter();
const today = ref(localToday());
bookingDraft.date ||= today.value;

function showTables() {
  bookingDraft.applied += 1;
  router.push({ path: "/", hash: "#buchen" });
}
</script>

<template>
  <section id="willkommen" class="hero section">
    <div class="hero-content container">
      <div class="hero-text">
        <p class="eyebrow">Willkommen bei Hasenfutter</p>
        <h1>Gutes Essen.<br /><span>Gute Gesellschaft.</span></h1>
        <p class="hero-description">
          Ein gemütlicher Ort für besondere Abende, entspanntes Essen und
          kleine Genussmomente.
        </p>

        <form class="quick-booking" aria-label="Schnellreservierung" @submit.prevent="showTables">
          <div class="quick-field">
            <label for="quick-guests">Personen</label>
            <select id="quick-guests" v-model="bookingDraft.guests">
              <option v-for="option in guestOptions" :key="option" :value="option">{{ option }}</option>
            </select>
          </div>
          <div class="quick-field">
            <label for="quick-date">Datum</label>
            <input id="quick-date" v-model="bookingDraft.date" type="date" :min="today" required />
          </div>
          <div class="quick-field">
            <label for="quick-time">Uhrzeit</label>
            <select id="quick-time" v-model="bookingDraft.time">
              <option v-for="option in timeOptions" :key="option" :value="option">{{ option }} Uhr</option>
            </select>
          </div>
          <button class="button button-primary quick-submit" type="submit">Tisch anfragen</button>
        </form>
        <p class="quick-note">
          Bestätigung per E-Mail. Kostenlos stornierbar bis 24&nbsp;Stunden vorher.
        </p>

        <div class="hero-actions">
          <a class="button button-secondary" href="#restaurant">Restaurant entdecken</a>
        </div>
      </div>

      <div class="hero-image">
        <img :src="heroRestaurant" alt="Gastraum im Hasenfutter mit warmem Licht und gedeckten Tischen" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: calc(100vh - 76px);
  display: flex;
  align-items: center;
  background:
    radial-gradient(circle at 80% 20%, hsl(35 92% 58% / 0.14), transparent 32%),
    linear-gradient(135deg, var(--color-cream), var(--color-linen));
}

.hero-content {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 3rem;
}

.hero h1 {
  font-size: clamp(2.4rem, 4vw, 3.8rem);
}

.hero-text {
  max-width: 650px;
}

.hero-description {
  max-width: 560px;
  margin-bottom: 1.6rem;
  color: var(--color-ink-soft);
  font-size: 1.15rem;
}

.quick-booking {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 0.75rem;
  padding: 0.9rem;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

.quick-field {
  display: flex;
  flex: 1 1 8.5rem;
  flex-direction: column;
  gap: 0.25rem;
}

.quick-field label {
  color: var(--color-ink-soft);
  font-size: 0.8rem;
  font-weight: 700;
}

.quick-field select,
.quick-field input {
  width: 100%;
  min-height: 44px;
  padding: 0.5rem 0.7rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-white);
  color: var(--color-ink);
  font: inherit;
}

.quick-submit {
  min-height: 44px;
  flex: 1 1 100%;
}

.quick-note {
  margin: 0.6rem 0 1.4rem;
  color: var(--color-ink-soft);
  font-size: 0.9rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

/* Querformat (3:2), das Foto selbst ist ein Landschaftsbild. */
.hero-image {
  width: 100%;
  aspect-ratio: 3 / 2;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.hero-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

@media (min-width: 1280px) {
  .quick-submit {
    flex: 0 0 auto;
  }
}

@media (max-width: 900px) {
  .hero-content {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .hero {
    min-height: auto;
    padding-top: 5rem;
    padding-bottom: 5rem;
  }
}

@media (max-width: 480px) {
  .hero-actions {
    flex-direction: column;
  }

  .hero-actions .button {
    width: 100%;
  }
}
</style>
