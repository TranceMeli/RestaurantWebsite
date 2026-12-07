<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import logo from "../assets/logo-ohne-slogan.svg";

const isOpen = ref(false);

// Der Header ist fixiert. Ein Platzhalter in seiner Höhe hält den Platz frei,
// damit der Inhalt nicht darunter verschwindet.
const headerEl = ref(null);
const headerHeight = ref(0);
let observer;

function measure() {
  if (headerEl.value) {
    headerHeight.value = headerEl.value.offsetHeight;
  }
}

onMounted(() => {
  measure();
  observer = new ResizeObserver(measure);
  observer.observe(headerEl.value);
  window.addEventListener("resize", measure);
});

onBeforeUnmount(() => {
  observer?.disconnect();
  window.removeEventListener("resize", measure);
});

function toggleMenu() {
  isOpen.value = !isOpen.value;
}

function closeMenu() {
  isOpen.value = false;
}
</script>

<template>
  <div class="header-slot" :style="{ height: headerHeight ? headerHeight + 'px' : undefined }">
  <header ref="headerEl" class="site-header">
    <nav class="navbar container" aria-label="Hauptnavigation">
      <router-link class="brand" to="/" aria-label="Hasenfutter Startseite" @click="closeMenu">
        <img :src="logo" alt="Hasenfutter" class="brand-logo" />
      </router-link>

      <p class="brand-slogan">„Freude am Mümmeln“</p>

      <router-link class="header-cta" to="/#buchen" @click="closeMenu">Reservieren</router-link>

      <button
        class="nav-toggle"
        type="button"
        :aria-expanded="isOpen"
        :aria-label="isOpen ? 'Menü schließen' : 'Menü öffnen'"
        aria-controls="hauptmenue"
        @click="toggleMenu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul id="hauptmenue" class="nav-links" :class="{ 'is-open': isOpen }">
        <li><router-link to="/#willkommen" @click="closeMenu">Willkommen</router-link></li>
        <li><router-link to="/#restaurant" @click="closeMenu">Über uns</router-link></li>
        <li><router-link to="/speisekarte" @click="closeMenu">Speisekarte</router-link></li>
        <li><router-link to="/standorte" @click="closeMenu">Standorte</router-link></li>
        <li><router-link class="nav-button" to="/#buchen" @click="closeMenu">Buchen</router-link></li>
        <li><router-link to="/#kontakt" @click="closeMenu">Kontakt</router-link></li>
      </ul>
    </nav>
  </header>
  </div>
</template>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: hsl(0 0% 100% / 0.94);
  border-bottom: 1px solid var(--color-border);
  backdrop-filter: blur(10px);
}

.navbar {
  min-height: 92px;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: flex-start;
  gap: 1rem 2rem;
  padding-block: 0.5rem;
}

.header-cta {
  display: none;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  background: var(--color-honey);
  color: var(--color-forest-dark);
  font-size: 0.9rem;
  font-weight: 700;
  white-space: nowrap;
}

.brand {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.brand-slogan {
  margin: 0;
  padding-left: 1rem;
  border-left: 2px solid var(--color-honey);
  font-family: "Playfair Display", var(--font-heading);
  font-size: 1.1rem;
  font-style: italic;
  font-weight: 500;
  letter-spacing: 0.01em;
  line-height: 1.2;
  color: var(--color-honey-text);
  white-space: nowrap;
}

.brand-logo {
  height: 76px;
  width: auto;
}

.nav-links {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 0.75rem clamp(0.6rem, 1.4vw, 1.4rem);
  list-style: none;
  margin: 0 0 0 auto;
  padding: 0;
}

.nav-links a {
  display: inline-block;
  white-space: nowrap;
  color: var(--color-ink);
  font-size: 0.95rem;
  font-weight: 600;
  transition: color var(--transition);
}

.nav-links a:hover {
  color: var(--color-forest);
}

.nav-links .nav-button {
  padding: 0.7rem 1.15rem;
  border-radius: 999px;
  background: var(--color-forest);
  color: white;
}

.nav-links .nav-button:hover {
  background: var(--color-forest-dark);
  color: white;
}

.nav-toggle {
  display: none;
  width: 44px;
  height: 44px;
  padding: 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-white);
}

.nav-toggle span {
  display: block;
  width: 100%;
  height: 2px;
  margin: 5px 0;
  background: var(--color-ink);
}

/* Etwas schmaler: Der Slogan rutscht unter das Logo, die Navigation bleibt
   in einer Zeile. */
@media (min-width: 961px) and (max-width: 1199px) {
  .navbar {
    flex-wrap: wrap;
  }

  .brand-slogan {
    order: 5;
    flex-basis: 100%;
    margin-top: -0.5rem;
    padding-left: 0;
    border-left: 0;
  }
}

/* Tablet und Handy: Hamburger-Menü, Reservieren-Button immer sichtbar. */
@media (max-width: 960px) {
  .navbar {
    min-height: 76px;
    flex-wrap: wrap;
  }

  .brand-logo {
    height: 52px;
  }

  .brand-slogan {
    order: 5;
    flex-basis: 100%;
    margin-top: -0.5rem;
    padding-left: 0;
    border-left: 0;
    font-size: 0.95rem;
  }

  .header-cta {
    display: inline-block;
    margin-left: auto;
  }

  .nav-toggle {
    display: block;
  }

  .nav-links {
    position: absolute;
    inset: 100% 1rem auto 1rem;
    margin: 0.5rem 0 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0.5rem;
    padding: 1rem;
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    background: var(--color-white);
    box-shadow: var(--shadow-md);
  }

  .nav-links.is-open {
    display: flex;
  }

  .nav-links a {
    display: block;
    padding: 0.7rem;
  }

  .nav-links .nav-button {
    text-align: center;
  }
}

@media (max-width: 720px) {
  .brand-logo {
    height: 38px;
  }

  .brand-slogan {
    margin-top: -0.4rem;
    font-size: 0.85rem;
  }
}
</style>
