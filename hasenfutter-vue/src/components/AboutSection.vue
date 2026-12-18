<script setup>
import logo from "../assets/logo-ohne-slogan.svg";
import restaurantInterior from "../assets/images/restaurant-interior.webp";
import kuecheImage from "../assets/images/feature-kueche.webp";
import ambienteImage from "../assets/images/feature-ambiente.webp";
import momenteImage from "../assets/images/feature-momente.webp";

const features = [
  {
    image: kuecheImage,
    title: "Frische Küche",
    text: "Rustikal, vegan und ohne Schnickschnack, bei uns kommt auf den Tisch, was schmeckt, nicht was glänzt.",
  },
  {
    image: ambienteImage,
    title: "Gemütliches Ambiente",
    text: "Warmes Licht, dunkles Holz und der Duft frischer Kräuter, bei uns wird jeder Abend automatisch gemütlich.",
  },
  {
    image: momenteImage,
    title: "Besondere Momente",
    text: "Ob du einfach nur den Tag ausklingen lässt oder deinen Geburtstag feierst, bei uns ist für beides Platz.",
  },
];
</script>

<template>
  <section id="restaurant" class="section section-light">
    <div class="container">
      <div class="about-intro">
      <div class="section-heading">
        <p class="eyebrow">Unser Restaurant</p>
        <h2>Mit Liebe gemacht</h2>
        <p>
          Hinter Hasenfutter steckt die Liebe zu ehrlichem Essen: Rezepte, die
          nach Zuhause schmecken, Zutaten aus der Nachbarschaft und ein Tisch,
          an dem sich jeder willkommen fühlt.
        </p>
      </div>

      <figure class="sign">
        <img :src="logo" alt="Hasenfutter" />
        <figcaption>„Freude am Mümmeln“</figcaption>
      </figure>
      </div>

      <div class="about-grid">
        <div class="about-image">
          <img :src="restaurantInterior" loading="lazy" decoding="async" alt="Gastraum im Hasenfutter mit Backsteinwänden und gedeckten Tischen" />
        </div>

        <div class="about-content">
          <h3>Ein Ort zum Wohlfühlen</h3>
          <p>
            Bei uns gibt's das, worauf man nach einem langen Tag wirklich
            Lust hat: ehrliche Hausmannskost, wie man sie von früher kennt,
            nur komplett pflanzlich. Schnitzel, Sauerbraten, Käsespätzle,
            Currywurst: Wir nehmen die Klassiker, die man liebt, und zeigen,
            dass darauf niemand verzichten muss, um vegan zu essen.
          </p>
          <p>
            Was auf den Teller kommt, richtet sich nach der Saison und kommt
            möglichst aus der Region. Wir arbeiten mit Lieferanten aus der
            Umgebung zusammen und kochen mit dem, was gerade wächst: frisch,
            unaufgeregt und mit Liebe zum Detail.
          </p>
        </div>
      </div>

      <div class="feature-list">
        <div class="feature-card" v-for="feature in features" :key="feature.title">
          <div class="feature-image">
            <img :src="feature.image" :alt="feature.title" loading="lazy" decoding="async" />
          </div>
          <h4>{{ feature.title }}</h4>
          <p>{{ feature.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.8fr);
  align-items: center;
  gap: 2rem 3rem;
  margin-bottom: 3.5rem;
}

.about-intro .section-heading {
  margin-bottom: 0;
}

/* Hausschild mit Logo und Slogan, zwei Nägel oben. */
.sign {
  position: relative;
  margin: 0;
  padding: 1.5rem 1.5rem 1.2rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-white);
  text-align: center;
  box-shadow: var(--shadow-sm);
}

.sign::before,
.sign::after {
  content: "";
  position: absolute;
  top: 0.7rem;
  width: 0.7rem;
  height: 0.7rem;
  border: 2px solid var(--color-honey-text);
  border-radius: 50%;
  background: var(--color-honey);
}

.sign::before {
  left: 1.2rem;
}

.sign::after {
  right: 1.2rem;
}

.sign img {
  width: 100%;
  max-width: 320px;
  height: auto;
}

.sign figcaption {
  margin-top: 0.3rem;
  color: var(--color-honey-text);
  font-family: "Playfair Display", var(--font-heading);
  font-size: 1.3rem;
  font-style: italic;
  font-weight: 500;
}

@media (max-width: 900px) {
  .about-intro {
    grid-template-columns: 1fr;
  }

  .about-intro .section-heading {
    margin-bottom: 0;
  }
}

.about-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 5rem;
  align-items: center;
}

.about-image {
  min-height: 500px;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.about-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.about-content {
  max-width: 680px;
}

.about-content > p {
  color: var(--color-ink-soft);
}

.feature-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  margin-top: 4rem;
}

.feature-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-cream);
  overflow: hidden;
  padding-bottom: 1.25rem;
}

.feature-image {
  height: 180px;
  overflow: hidden;
}

.feature-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.feature-card h4 {
  margin: 1rem 1.25rem 0.35rem;
  font-size: 1.05rem;
}

.feature-card p {
  margin: 0 1.25rem;
  color: var(--color-ink-soft);
}

@media (max-width: 900px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }

  .about-image {
    min-height: 360px;
  }
}

@media (max-width: 720px) {
  .feature-list {
    grid-template-columns: 1fr;
  }
}
</style>