<script setup>
import { restaurant } from "../restaurant.js";
</script>

<template>
  <nav class="sticky-bar" aria-label="Schnellaktionen">
    <router-link class="action action-main" to="/#buchen">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M16 3v4M8 3v4M4 11h16" /></svg>Reservieren
    </router-link>
    <a class="action" :href="restaurant.phoneHref"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>Anrufen</a>
    <router-link class="action" to="/standorte"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="11" r="3" /><path d="M17.7 16.7 12 22.4l-5.7-5.7a8 8 0 1 1 11.4 0z" /></svg>Anfahrt</router-link>
  </nav>
</template>

<style scoped>
/* Nur auf kleinen Bildschirmen: drei feste Aktionen in Daumennähe. */
.sticky-bar {
  display: none;
}

@media (max-width: 900px) {
  .sticky-bar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 900;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    background: var(--color-forest);
    padding-bottom: env(safe-area-inset-bottom);
  }

  .action {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.1rem;
    min-height: 56px;
    color: white;
    font-size: 0.85rem;
    font-weight: 700;
  }

  /* Icons im Markengelb der Palette. */
  .icon {
    width: 1.5rem;
    height: 1.5rem;
    fill: none;
    stroke: var(--color-honey);
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .action-main {
    background: var(--color-forest-dark);
  }
}
</style>
