<script setup>
import { restaurant, todayHours } from "../restaurant.js";

const today = todayHours();
</script>

<template>
  <section class="info-strip" aria-label="Öffnungszeiten und Kontakt">
    <div class="container info-grid">
      <div>
        <span class="info-label">Heute</span>
        <strong :class="{ closed: !today.open }">{{ today.text }}</strong>
      </div>
      <div>
        <span class="info-label">Adresse</span>
        <strong>{{ restaurant.street }}, {{ restaurant.city }}</strong>
      </div>
      <div>
        <span class="info-label">Telefon</span>
        <a :href="restaurant.phoneHref">{{ restaurant.phone }}</a>
      </div>
      <div>
        <span class="info-label">Ruhetag</span>
        <strong>Montag</strong>
      </div>
    </div>
  </section>
</template>

<style scoped>
.info-strip {
  background: var(--color-linen);
  border-block: 1px solid var(--color-border);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem 2rem;
  padding-block: 1.1rem;
}

.info-label {
  display: block;
  color: var(--color-honey-text);
  font-size: 0.8rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.info-grid strong,
.info-grid a {
  color: var(--color-forest-dark);
  font-weight: 700;
}

.closed {
  color: var(--color-ink-soft);
}

@media (max-width: 900px) {
  .info-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
