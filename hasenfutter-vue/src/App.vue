<script setup>
import TheHeader from "./components/TheHeader.vue";
import TheFooter from "./components/TheFooter.vue";
import StickyBookBar from "./components/StickyBookBar.vue";
</script>

<template>
  <TheHeader />
  <main>
    <router-view />
  </main>
  <TheFooter />
  <StickyBookBar />
</template>
