<script setup>
import heroDish from "../assets/images/hero-restaurant.webp";
import { todayHours } from "../restaurant.js";

const today = todayHours();
</script>

<template>
  <section id="willkommen" class="hero">
    <div class="container">
      <p class="hero-status" :class="{ closed: !today.open }">
        <span class="dot" aria-hidden="true"></span>{{ today.text }}
        <router-link to="/speisekarte">Speisekarte</router-link>
      </p>
    </div>
    <div class="hero-content container">
      <div class="hero-text">
        <p class="eyebrow">Vegane Hausmannskost</p>
        <h1>Gutes Essen. <span>Gute Gesellschaft.</span></h1>
        <p class="hero-description">
          Klassiker wie bei Oma, frisch gekocht und rein pflanzlich.<br />In 16 Städten.
        </p>
        <div class="hero-actions">
          <router-link class="button button-primary" to="/#buchen">Tisch reservieren</router-link>
          <router-link class="button button-secondary" to="/speisekarte">Speisekarte ansehen</router-link>
        </div>
      </div>

      <div class="hero-image">
        <img :src="heroDish" alt="Gedeckter Tisch im Hasenfutter mit warmem Licht" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding-bottom: 4.5rem;
  background: var(--color-linen);
}

.hero-status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem 1rem;
  margin: 0;
  padding: 0.9rem 0;
  color: var(--color-forest-dark);
  font-size: 0.95rem;
  font-weight: 700;
}

.hero-status.closed {
  color: var(--color-honey-text);
}

.hero-status a {
  margin-left: auto;
  color: var(--color-forest);
  text-decoration: underline;
}

.dot {
  display: inline-block;
  width: 0.6rem;
  height: 0.6rem;
  margin-right: 0.45rem;
  border-radius: 50%;
  background: currentColor;
}

.hero-content {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: 3rem;
  padding-top: 1.5rem;
}

.hero h1 {
  font-size: clamp(2.2rem, 4vw, 3.6rem);
}

.hero-description {
  max-width: 34rem;
  margin-bottom: 1.8rem;
  color: var(--color-ink-soft);
  font-size: 1.15rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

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

@media (max-width: 900px) {
  .hero {
    padding-bottom: 3rem;
  }

  .hero-content {
    grid-template-columns: 1fr;
    gap: 1.75rem;
  }

  .hero-image {
    order: -1;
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
