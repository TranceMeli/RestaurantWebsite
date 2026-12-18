<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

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
      <router-link class="brand" to="/" @click="closeMenu">Hasenfutter</router-link>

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
        <li><router-link to="/speisekarte" @click="closeMenu">Speisekarte</router-link></li>
        <li><router-link to="/standorte" @click="closeMenu">Standorte</router-link></li>
        <li><router-link to="/#restaurant" @click="closeMenu">Über uns</router-link></li>
        <li><router-link to="/#kontakt" @click="closeMenu">Kontakt</router-link></li>
      </ul>

      <router-link class="header-cta" to="/#buchen" @click="closeMenu">Reservieren</router-link>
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
  z-index: 1100;
  background: var(--color-cream);
  border-bottom: 1px solid var(--color-border);
}

.navbar {
  min-height: 72px;
  display: flex;
  align-items: center;
  gap: 1rem 2rem;
  padding-block: 0.5rem;
}

.brand {
  flex-shrink: 0;
  color: var(--color-forest);
  font-family: var(--font-heading);
  font-size: 1.7rem;
  font-weight: 700;
  line-height: 1;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.75rem clamp(1rem, 2.2vw, 2.2rem);
  list-style: none;
  margin: 0 0 0 auto;
  padding: 0;
}

.nav-links a {
  display: inline-block;
  padding-block: 0.5rem;
  white-space: nowrap;
  color: var(--color-ink);
  font-size: 1rem;
  font-weight: 600;
  transition: color var(--transition);
}

.nav-links a:hover,
.nav-links a.router-link-exact-active {
  color: var(--color-forest);
}

/* Immer sichtbar, überall derselbe Zweck. */
.header-cta {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 1.2em 0 1em;
  border: 2px solid var(--color-forest);
  border-radius: 0.9em;
  background: var(--color-forest);
  color: white;
  font-weight: 600;
  white-space: nowrap;
  transition: all ease-in-out 0.2s;
}

.header-cta:hover {
  border-color: var(--color-forest-dark);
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

@media (max-width: 860px) {
  .navbar {
    min-height: 64px;
    gap: 0.6rem;
  }

  .brand {
    font-size: 1.45rem;
    margin-right: auto;
  }

  .header-cta {
    order: 2;
  }

  .nav-toggle {
    display: block;
    order: 3;
  }

  .nav-links {
    position: absolute;
    inset: 100% 1rem auto 1rem;
    margin: 0.5rem 0 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0.25rem;
    padding: 0.75rem;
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
    padding: 0.8rem;
  }
}
</style>
