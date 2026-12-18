<template>
  <section class="teaser container" aria-labelledby="teaser-heading">
    <div class="band">
      <div>
        <h2 id="teaser-heading">Feiern und Gruppen</h2>
        <p>Geburtstag, Familienessen oder Firmenfeier: Wir finden Platz für euch. Ab 6 Personen bestätigen wir persönlich.</p>
      </div>
      <router-link class="button button-primary" to="/#buchen">Tisch reservieren</router-link>
    </div>
  </section>
</template>

<style scoped>
.teaser {
  padding-block: 2.5rem;
}

.band {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem 2rem;
  padding: 1.75rem 2rem;
  border-radius: var(--radius-lg);
  background: var(--color-honey);
  color: var(--color-forest-dark);
}

.band h2 {
  margin: 0 0 0.3rem;
  color: var(--color-forest-dark);
  font-size: 1.5rem;
}

.band p {
  max-width: 38rem;
  margin: 0;
}
</style>
