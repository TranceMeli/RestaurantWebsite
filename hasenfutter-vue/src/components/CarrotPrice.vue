<script setup>
import tag from "../assets/carrot-tag.svg";

defineProps({ price: { type: String, required: true } });
</script>

<template>
  <span class="carrot-price">
    <img :src="tag" alt="" width="200" height="68" />
    <span class="amount">{{ price }}</span>
  </span>
</template>

<style scoped>
.carrot-price {
  position: relative;
  display: inline-block;
  flex-shrink: 0;
  width: 200px;
  height: 68px;
}

.carrot-price img {
  display: block;
  width: 100%;
  height: 100%;
}

/* Der Preis liegt auf dem Möhrenkörper, das Zahnrad bleibt frei. */
.amount {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-forest-dark);
  font-size: 1.15rem;
  font-variant-numeric: tabular-nums;
  font-weight: 800;
  white-space: nowrap;
}
</style>
