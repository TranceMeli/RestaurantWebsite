import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import MenuView from "../views/MenuView.vue";
import LocationsView from "../views/LocationsView.vue";
import LegalView from "../views/LegalView.vue";
import CancelView from "../views/CancelView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "home", component: HomeView },
    { path: "/speisekarte", name: "speisekarte", component: MenuView },
    { path: "/standorte", name: "standorte", component: LocationsView },
    { path: "/stornieren/:token", name: "stornieren", component: CancelView },
    { path: "/impressum", name: "impressum", component: LegalView, props: { page: "impressum" } },
    { path: "/datenschutz", name: "datenschutz", component: LegalView, props: { page: "datenschutz" } },
  ],
  scrollBehavior(to) {
    if (to.hash) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      return { el: to.hash, behavior: reduceMotion ? "auto" : "smooth" };
    }
    return { top: 0 };
  },
});

export default router;