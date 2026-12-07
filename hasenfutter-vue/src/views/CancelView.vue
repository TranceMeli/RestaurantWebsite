<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

// state: loading | ready | cancelled | notfound | error
const state = ref("loading");
const reservation = ref(null);
const busy = ref(false);

function formatDate(value) {
  const [year, month, day] = value.split("-");
  return `${day}.${month}.${year}`;
}

onMounted(async () => {
  try {
    const response = await fetch(`${API_URL}/api/reservierungen/${route.params.token}/`);
    if (response.status === 404) {
      state.value = "notfound";
      return;
    }
    if (!response.ok) {
      throw new Error();
    }
    reservation.value = await response.json();
    state.value = reservation.value.status === "storniert" ? "cancelled" : "ready";
  } catch {
    state.value = "error";
  }
});

async function cancel() {
  busy.value = true;
  try {
    const response = await fetch(`${API_URL}/api/reservierungen/${route.params.token}/stornieren/`, {
      method: "POST",
    });
    if (!response.ok) {
      throw new Error();
    }
    state.value = "cancelled";
  } catch {
    state.value = "error";
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <section class="section cancel-page">
    <div class="container cancel-box">
      <p class="eyebrow">Reservierung</p>
      <h1>Reservierung stornieren</h1>

      <p v-if="state === 'loading'" role="status">Wird geladen …</p>

      <div v-else-if="state === 'ready'">
        <p class="cancel-summary">
          {{ reservation.guests }} am {{ formatDate(reservation.date) }} um {{ reservation.time }} Uhr,
          auf den Namen {{ reservation.name }}.
        </p>
        <p>Möchtest du diese Reservierung wirklich stornieren? Das lässt sich nicht rückgängig machen.</p>
        <div class="cancel-actions">
          <button class="button button-primary" type="button" :disabled="busy" @click="cancel">
            {{ busy ? "Wird storniert …" : "Ja, stornieren" }}
          </button>
          <router-link class="button button-secondary" to="/">Behalten</router-link>
        </div>
      </div>

      <div v-else-if="state === 'cancelled'" role="status">
        <p>Deine Reservierung ist storniert. Schade, dass es diesmal nicht klappt.</p>
        <router-link class="button button-primary" to="/#buchen">Neuen Tisch buchen</router-link>
      </div>

      <p v-else-if="state === 'notfound'" role="alert">
        Diese Reservierung haben wir nicht gefunden. Prüfe bitte den Link aus deiner E-Mail.
      </p>

      <p v-else role="alert">Da ist etwas schiefgelaufen. Bitte versuch es später noch einmal oder ruf uns an.</p>
    </div>
  </section>
</template>

<style scoped>
.cancel-page {
  min-height: 60vh;
}

.cancel-box {
  max-width: 640px;
}

.cancel-summary {
  font-weight: 700;
  color: var(--color-forest-dark);
}

.cancel-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.25rem;
}
</style>
