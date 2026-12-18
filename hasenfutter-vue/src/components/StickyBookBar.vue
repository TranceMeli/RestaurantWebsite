<script setup>
import { restaurant } from "../restaurant.js";
</script>

<template>
  <nav class="sticky-bar" aria-label="Schnellaktionen">
    <router-link class="action action-main" to="/#buchen">
      <i aria-hidden="true">&#128197;</i>Reservieren
    </router-link>
    <a class="action" :href="restaurant.phoneHref"><i aria-hidden="true">&#9742;</i>Anrufen</a>
    <router-link class="action" to="/standorte"><i aria-hidden="true">&#128205;</i>Anfahrt</router-link>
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

  .action i {
    font-style: normal;
    font-size: 1.15rem;
    line-height: 1;
  }

  .action-main {
    background: var(--color-forest-dark);
  }
}
</style>
