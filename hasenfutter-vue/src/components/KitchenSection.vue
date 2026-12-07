<script setup>
import kuecheImage from "../assets/images/feature-kueche.webp";

// Fiktive Platzhalter für das Portfolio-Projekt.
const partners = [
  { name: "Hofgut Muster", what: "Kartoffeln und Möhren", distance: "12 km" },
  { name: "Bäckerei Korn", what: "Brot und Semmelknödel", distance: "3 km" },
  { name: "Kräuterhof Wiese", what: "Frische Kräuter", distance: "8 km" },
];
const awards = ["Vegan-Guide 2026", "Regional-Siegel"];
</script>

<template>
  <section id="kueche" class="section kitchen-section">
    <div class="container kitchen-grid">
      <div class="kitchen-image">
        <img :src="kuecheImage" alt="Frisch zubereitete vegane Gerichte in der Küche des Hasenfutter" loading="lazy" />
      </div>

      <div class="kitchen-text">
        <p class="eyebrow">Aus unserer Küche</p>
        <h2>Wer kocht, was auf den Tisch kommt</h2>
        <blockquote>
          „Ich koche, was meine Großmutter gekocht hat. Nur ohne Tier und mit
          Zutaten von nebenan.“
          <footer>Erika Mustermann, Küchenchefin</footer>
        </blockquote>

        <ul class="partners" aria-label="Unsere Lieferanten">
          <li v-for="partner in partners" :key="partner.name">
            <strong>{{ partner.name }}</strong>
            <span>{{ partner.what }}, {{ partner.distance }}</span>
          </li>
        </ul>

        <ul class="awards" aria-label="Auszeichnungen">
          <li v-for="award in awards" :key="award">{{ award }}</li>
        </ul>

        <p class="kitchen-cta">
          <router-link class="button button-primary" to="/speisekarte">Speisekarte ansehen</router-link>
          <router-link class="button button-secondary" to="/#buchen">Tisch reservieren</router-link>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kitchen-section {
  background: var(--color-linen);
}

.kitchen-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 3.5rem;
  align-items: center;
}

.kitchen-image {
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.kitchen-image img {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 320px;
  object-fit: cover;
}

blockquote {
  margin: 1.2rem 0;
  padding-left: 1.1rem;
  border-left: 4px solid var(--color-honey);
  font-family: var(--font-heading);
  font-size: 1.2rem;
  line-height: 1.5;
  color: var(--color-forest-dark);
}

blockquote footer {
  margin-top: 0.5rem;
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-ink-soft);
}

.partners,
.awards {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin: 0 0 1rem;
  padding: 0;
  list-style: none;
}

.partners li {
  flex: 1 1 9rem;
  padding: 0.6rem 0.8rem;
  background: var(--color-cream);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 0.9rem;
}

.partners strong {
  display: block;
  color: var(--color-forest-dark);
}

.awards li {
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--color-honey-text);
  border-radius: 999px;
  color: var(--color-honey-text);
  font-size: 0.85rem;
  font-weight: 700;
}

.kitchen-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin: 1.4rem 0 0;
}

@media (max-width: 900px) {
  .kitchen-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
