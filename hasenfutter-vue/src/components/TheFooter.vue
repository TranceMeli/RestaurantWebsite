<script setup>
import { featuredLocations, restaurant } from "../restaurant.js";

import logo from "../assets/logo-ohne-slogan.svg";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <router-link class="logo-tile" to="/" aria-label="Hasenfutter Startseite">
          <img :src="logo" alt="Hasenfutter" />
        </router-link>
        <p>Vegane Hausmannskost.<br />Freude am Mümmeln.</p>
      </div>

      <nav aria-label="Standorte">
        <h2>Standorte</h2>
        <router-link v-for="loc in featuredLocations" :key="loc.slug" to="/standorte">{{ loc.city }}</router-link>
        <router-link to="/standorte">Alle 16 Standorte</router-link>
      </nav>

      <div>
        <h2>Öffnungszeiten</h2>
        <p>Di bis So, {{ restaurant.openFrom }} bis {{ restaurant.openTo }} Uhr</p>
        <p>Montag Ruhetag</p>
      </div>

      <nav aria-label="Rechtliches und Social Media">
        <h2>Mehr</h2>
        <router-link to="/impressum">Impressum</router-link>
        <router-link to="/datenschutz">Datenschutz</router-link>
        <a href="https://www.instagram.com/" rel="noopener noreferrer" target="_blank">Instagram</a>
        <a href="https://www.facebook.com/" rel="noopener noreferrer" target="_blank">Facebook</a>
      </nav>
    </div>

    <div class="container footer-legal">
      <p>&copy; {{ year }} Hasenfutter. Fiktives Restaurant, Portfolio-Projekt.</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  padding: 2.5rem 0 1.5rem;
  background: var(--color-forest-dark);
  color: hsl(0 0% 100% / 0.88);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.3fr repeat(3, 1fr);
  gap: 2rem;
}

/* Cremefarbene Kachel, damit Grün und Möhrengelb des Logos leuchten. */
.logo-tile {
  display: inline-block;
  padding: 0.7rem 1.2rem;
  border-radius: var(--radius-md);
  background: var(--color-cream);
}

.logo-tile img {
  display: block;
  width: 190px;
  height: auto;
}

.footer-grid h2 {
  margin: 0 0 0.6rem;
  color: white;
  font-family: var(--font-body);
  font-size: 1rem;
}

.footer-grid p {
  margin: 0.2rem 0 0;
  color: hsl(0 0% 100% / 0.75);
}

.footer-grid nav {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.footer-grid nav a {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  color: hsl(0 0% 100% / 0.82);
}

.footer-grid nav a:hover {
  color: var(--color-honey);
}

.footer-legal {
  margin-top: 1.75rem;
  padding-top: 1.25rem;
  border-top: 1px solid hsl(0 0% 100% / 0.15);
  font-size: 0.88rem;
}

.footer-legal p {
  margin: 0;
  color: hsl(0 0% 100% / 0.65);
}

@media (max-width: 900px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
}
</style>
