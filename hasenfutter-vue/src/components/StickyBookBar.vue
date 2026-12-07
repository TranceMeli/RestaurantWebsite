<template>
  <div class="sticky-bar">
    <router-link class="button button-primary" to="/#buchen">Tisch reservieren</router-link>
    <a class="button button-secondary" href="tel:+491234567890">Anrufen</a>
  </div>
</template>

<style scoped>
/* Nur auf kleinen Bildschirmen: die wichtigste Aktion bleibt in Daumennähe. */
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
    display: flex;
    gap: 0.6rem;
    padding: 0.6rem 0.75rem calc(0.6rem + env(safe-area-inset-bottom));
    background: var(--color-white);
    border-top: 1px solid var(--color-border);
    box-shadow: 0 -4px 14px hsl(0 0% 0% / 0.12);
  }

  .sticky-bar .button {
    flex: 1;
    justify-content: center;
    text-align: center;
    padding-inline: 0.6rem;
  }

  .sticky-bar .button:first-child {
    flex: 1.4;
  }
}
</style>
