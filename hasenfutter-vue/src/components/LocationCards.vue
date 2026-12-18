<script setup>
import { useRouter } from "vue-router";
import { bookingDraft } from "../bookingDraft.js";
import { featuredLocations, todayHours } from "../restaurant.js";

const router = useRouter();
const today = todayHours();

function reserveAt(loc) {
  bookingDraft.location = loc.slug;
  bookingDraft.applied += 1;
  router.push({ path: "/", hash: "#buchen" });
}
</script>

<template>
  <section id="standorte" class="section location-cards" aria-labelledby="standorte-heading">
    <div class="container">
      <div class="head">
        <h2 id="standorte-heading">Unsere Standorte</h2>
        <router-link to="/standorte">Alle 16 Standorte</router-link>
      </div>
      <ul class="cards">
        <li v-for="loc in featuredLocations" :key="loc.slug" class="card">
          <h3>{{ loc.city }}</h3>
          <p class="hours" :class="{ closed: !today.open }">{{ today.text }}</p>
          <p class="address">{{ loc.address }}</p>
          <a class="phone" :href="loc.phoneHref">{{ loc.phone }}</a>
          <button class="button button-primary" type="button" @click="reserveAt(loc)">
            Hier reservieren
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.location-cards {
  padding-block: 4.5rem 2rem;
}

.head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  margin-bottom: 1.5rem;
}

.head h2 {
  margin: 0;
}

.head a {
  color: var(--color-forest);
  font-weight: 700;
  text-decoration: underline;
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 1.4rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-white);
}

.card h3 {
  margin: 0;
  font-size: 1.35rem;
}

.hours {
  margin: 0;
  color: var(--color-forest);
  font-weight: 700;
}

.hours.closed {
  color: var(--color-honey-text);
}

.address {
  margin: 0;
  color: var(--color-ink-soft);
}

.phone {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--color-forest-dark);
  font-weight: 700;
}

.card .button {
  margin-top: auto;
  justify-content: center;
}

@media (max-width: 900px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
