import { beforeEach, describe, expect, it, vi } from "vitest";
import { flushPromises, mount, RouterLinkStub } from "@vue/test-utils";
import TheFooter from "../components/TheFooter.vue";
import LegalView from "../views/LegalView.vue";
import MenuView from "../views/MenuView.vue";
import LocationsView from "../views/LocationsView.vue";
import ContactSection from "../components/ContactSection.vue";
import AboutSection from "../components/AboutSection.vue";
import router from "../router";

const stubs = { RouterLink: RouterLinkStub };
const leafletMock = globalThis.__leafletMock;

describe("TheFooter", () => {
  it("verlinkt Impressum und Datenschutz", () => {
    const wrapper = mount(TheFooter, { global: { stubs } });
    const targets = wrapper.findAllComponents(RouterLinkStub).map((l) => l.props("to"));

    expect(targets).toContain("/impressum");
    expect(targets).toContain("/datenschutz");
  });

  it("verlinkt alle Seiten, auch von Unterseiten aus erreichbar", () => {
    const wrapper = mount(TheFooter, { global: { stubs } });
    const targets = wrapper.findAllComponents(RouterLinkStub).map((l) => l.props("to"));

    expect(targets).toEqual(
      expect.arrayContaining(["/standorte", "/impressum", "/datenschutz"]),
    );
    // Reine Anker wie "#buchen" würden auf Unterseiten ins Leere führen.
    expect(targets.some((t) => t.startsWith("#"))).toBe(false);
  });

  it("zeigt Copyright mit aktuellem Jahr und Hinweis auf das fiktive Projekt", () => {
    const wrapper = mount(TheFooter, { global: { stubs } });
    const text = wrapper.find(".footer-legal").text();

    expect(text).toContain(String(new Date().getFullYear()));
    expect(text).toContain("Fiktives Restaurant");
  });

  it("hat beschriftete Navigationen", () => {
    const wrapper = mount(TheFooter, { global: { stubs } });
    const labels = wrapper.findAll("nav").map((n) => n.attributes("aria-label"));
    expect(labels).toEqual(["Standorte", "Rechtliches und Social Media"]);
  });
});

describe("LegalView", () => {
  it("zeigt das Impressum", () => {
    const wrapper = mount(LegalView, { props: { page: "impressum" }, global: { stubs } });

    expect(wrapper.find("h1").text()).toBe("Impressum");
    expect(wrapper.text()).toContain("§ 5 DDG");
    expect(wrapper.text()).not.toContain("DSGVO");
  });

  it("zeigt die Datenschutzerklärung mit den relevanten Abschnitten", () => {
    const wrapper = mount(LegalView, { props: { page: "datenschutz" }, global: { stubs } });
    const text = wrapper.text();

    expect(wrapper.find("h1").text()).toBe("Datenschutzerklärung");
    expect(text).toContain("Tischreservierung");
    expect(text).toContain("OpenStreetMap");
    expect(text).toContain("Deine Rechte");
    expect(text).toContain("lokal eingebunden");
  });

  it("weist auf beiden Seiten darauf hin, dass die Angaben fiktiv sind", () => {
    for (const page of ["impressum", "datenschutz"]) {
      const wrapper = mount(LegalView, { props: { page }, global: { stubs } });
      expect(wrapper.find(".legal-note").text()).toContain("fiktives Restaurant");
    }
  });

  it("verlinkt zurück zur Startseite", () => {
    const wrapper = mount(LegalView, { props: { page: "impressum" }, global: { stubs } });
    expect(wrapper.findComponent(RouterLinkStub).props("to")).toBe("/");
  });
});

describe("MenuView", () => {
  it("zeigt zunächst alle Gerichte mit Preis", () => {
    const wrapper = mount(MenuView);
    const cards = wrapper.findAll(".dish-card");

    expect(cards.length).toBeGreaterThan(10);
    for (const card of cards) {
      expect(card.find(".amount").text()).toMatch(/\d+,\d{2}\s*€/);
      expect(card.find("h2").text()).not.toBe("");
    }
  });

  it("filtert nach Kategorie und zeigt „Alle“ wieder vollständig", async () => {
    const wrapper = mount(MenuView);
    const total = wrapper.findAll(".dish-card").length;
    const buttons = wrapper.findAll(".category-nav button");
    const pasta = buttons.find((b) => b.text() === "Pasta");

    await pasta.trigger("click");
    const filtered = wrapper.findAll(".dish-card").length;
    expect(filtered).toBeGreaterThan(0);
    expect(filtered).toBeLessThan(total);
    expect(pasta.classes()).toContain("active");

    await buttons.find((b) => b.text() === "Alle").trigger("click");
    expect(wrapper.findAll(".dish-card")).toHaveLength(total);
  });

  it("hat zu jeder Kategorie mindestens ein Gericht", async () => {
    const wrapper = mount(MenuView);
    const buttons = wrapper.findAll(".category-nav button");

    for (const button of buttons) {
      await button.trigger("click");
      expect(wrapper.findAll(".dish-card").length, button.text()).toBeGreaterThan(0);
    }
  });

  it("hat keine doppelten Gerichtsnamen", () => {
    const wrapper = mount(MenuView);
    const names = wrapper.findAll(".dish-card h2").map((h) => h.text());
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("LocationsView", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("listet alle 16 Landeshauptstädte", () => {
    const wrapper = mount(LocationsView);
    const items = wrapper.findAll(".location-list li");

    expect(items).toHaveLength(16);
    const text = wrapper.find(".location-list").text();
    for (const city of ["Berlin", "München", "Hamburg", "Stuttgart", "Erfurt"]) {
      expect(text).toContain(`Hasenfutter ${city}`);
    }
  });

  it("setzt für jede Filiale einen Marker auf die Karte", () => {
    mount(LocationsView);
    expect(leafletMock.marker.addTo).toHaveBeenCalledTimes(16);
    expect(leafletMock.marker.bindPopup).toHaveBeenCalledTimes(16);
  });

  it("zoomt beim Klick auf eine Filiale hin und markiert sie als aktiv", async () => {
    const wrapper = mount(LocationsView);
    const hamburg = wrapper.findAll(".location-list button").find((b) => b.text().includes("Hamburg"));

    await hamburg.trigger("click");

    expect(leafletMock.map.flyTo).toHaveBeenCalledWith([53.5511, 9.9937], 12, { duration: 0.8 });
    expect(leafletMock.marker.openPopup).toHaveBeenCalled();
    expect(hamburg.element.closest("li").classList.contains("active")).toBe(true);
  });

  it("räumt die Karte beim Entfernen auf", () => {
    const wrapper = mount(LocationsView);
    wrapper.unmount();
    expect(leafletMock.map.remove).toHaveBeenCalled();
  });
});

describe("ContactSection", () => {
  it("zeigt Adresse, Öffnungszeiten und funktionierende Kontaktlinks", () => {
    const wrapper = mount(ContactSection);
    const hrefs = wrapper.findAll(".contact-card a").map((a) => a.attributes("href"));

    expect(hrefs.some((h) => h.startsWith("tel:+"))).toBe(true);
    expect(hrefs.some((h) => h.startsWith("mailto:"))).toBe(true);
    expect(wrapper.text()).toContain("Öffnungszeiten");
    expect(wrapper.text()).toContain("Adresse");
  });

  it("legt die Karte an und entfernt sie wieder", () => {
    const wrapper = mount(ContactSection);
    expect(leafletMock.map.setView).toHaveBeenCalled();
    wrapper.unmount();
    expect(leafletMock.map.remove).toHaveBeenCalled();
  });
});

describe("AboutSection", () => {
  it("zeigt den Text zu „Mit Liebe gemacht“ ohne Platzhalter", () => {
    const wrapper = mount(AboutSection);

    expect(wrapper.find("h2").text()).toBe("Mit Liebe gemacht");
    expect(wrapper.text()).not.toContain("Platzhaltertext");
  });

  it("enthält keine Gedankenstriche im Text", () => {
    const wrapper = mount(AboutSection);
    expect(wrapper.text()).not.toMatch(/[—–]/);
  });

  it("gibt jedem Bild einen Alternativtext", () => {
    const wrapper = mount(AboutSection);
    for (const img of wrapper.findAll("img")) {
      expect(img.attributes("alt")).toBeTruthy();
    }
  });
});

describe("Router", () => {
  it("kennt alle Seiten", () => {
    const names = router.getRoutes().map((r) => r.name);
    expect(names).toEqual(
      expect.arrayContaining(["home", "speisekarte", "standorte", "impressum", "datenschutz"]),
    );
  });

  it("löst die Pfade korrekt auf", () => {
    expect(router.resolve("/").name).toBe("home");
    expect(router.resolve("/speisekarte").name).toBe("speisekarte");
    expect(router.resolve("/standorte").name).toBe("standorte");
  });

  it("gibt den Rechtsseiten die passende Seite als Prop mit", () => {
    expect(router.resolve("/impressum").matched[0].props.default).toEqual({ page: "impressum" });
    expect(router.resolve("/datenschutz").matched[0].props.default).toEqual({ page: "datenschutz" });
  });

  it("scrollt zu Ankern sanft und sonst nach oben", () => {
    const scroll = router.options.scrollBehavior;
    expect(scroll({ hash: "#buchen" })).toEqual({ el: "#buchen", behavior: "smooth" });
    expect(scroll({ hash: "" })).toEqual({ top: 0 });
  });

  it("scrollt ohne Animation, wenn der Browser weniger Bewegung verlangt", () => {
    window.matchMedia.mockReturnValueOnce({ matches: true });
    const result = router.options.scrollBehavior({ hash: "#buchen" });
    expect(result.behavior).toBe("auto");
  });
});

import { mount as mountFresh } from "@vue/test-utils";
import HeroSection from "../components/HeroSection.vue";
import StickyBookBar from "../components/StickyBookBar.vue";
import LocationCards from "../components/LocationCards.vue";
import TheFooter from "../components/TheFooter.vue";
import { bookingDraft } from "../bookingDraft.js";

const routerStub = { "router-link": { props: ["to"], template: "<a :href='to'><slot /></a>" } };

describe("Startseite nach der Layout-Anleitung", () => {
  it("Hero hat zwei klare Buttons", () => {
    const wrapper = mountFresh(HeroSection, { global: { stubs: routerStub } });
    const buttons = wrapper.findAll(".hero-actions a").map((a) => a.text());
    expect(buttons).toEqual(["Tisch reservieren", "Speisekarte ansehen"]);
    expect(wrapper.find("h1").exists()).toBe(true);
  });

  it("Sticky-Leiste bietet Reservieren, Anrufen und Anfahrt", () => {
    const wrapper = mountFresh(StickyBookBar, { global: { stubs: routerStub } });
    const text = wrapper.text();
    expect(text).toContain("Reservieren");
    expect(text).toContain("Anrufen");
    expect(text).toContain("Anfahrt");
    expect(wrapper.find('a[href^="tel:"]').exists()).toBe(true);
  });

  it("Standortkarten zeigen drei Orte und übergeben den Standort an die Buchung", async () => {
    const wrapper = mountFresh(LocationCards, { global: { plugins: [router] } });
    expect(wrapper.findAll(".card")).toHaveLength(3);
    expect(wrapper.find('a[href^="tel:"]').exists()).toBe(true);
    const buttons = wrapper.findAll(".card button");
    expect(buttons[0].text()).toBe("Hier reservieren");
    await buttons[1].trigger("click");
    expect(bookingDraft.location).toBe("muenchen");
  });

  it("Footer enthält Standorte, Zeiten, Impressum und Datenschutz", () => {
    const wrapper = mountFresh(TheFooter, { global: { stubs: routerStub } });
    const text = wrapper.text();
    for (const word of ["Standorte", "Öffnungszeiten", "Impressum", "Datenschutz", "Instagram"]) {
      expect(text).toContain(word);
    }
  });
});

import CancelView from "../views/CancelView.vue";
import { todayHours } from "../restaurant.js";

describe("Öffnungszeiten und Stornierung", () => {
  it("zeigt Montag als Ruhetag und sonst die Öffnungszeit", () => {
    expect(todayHours(new Date(2026, 11, 7)).open).toBe(false); // Montag
    expect(todayHours(new Date(2026, 11, 8)).text).toContain("bis 23:00");
  });

  it("Stornierungsseite lädt die Reservierung und storniert nach Bestätigung", async () => {
    const reservation = { name: "Max", guests: "2 Personen", date: "2999-12-24", time: "19:00", status: "bestaetigt" };
    const fetchMock = vi.fn(async (url, options) => {
      if (options?.method === "POST") {
        return { ok: true, status: 200, json: async () => ({ ...reservation, status: "storniert" }) };
      }
      return { ok: true, status: 200, json: async () => reservation };
    });
    vi.stubGlobal("fetch", fetchMock);
    await router.push("/stornieren/abc");
    await router.isReady();
    const wrapper = mountFresh(CancelView, { global: { plugins: [router] } });
    await flushPromises();
    expect(wrapper.text()).toContain("2 Personen am 24.12.2999 um 19:00 Uhr");

    await wrapper.find("button").trigger("click");
    await flushPromises();
    expect(wrapper.text()).toContain("Deine Reservierung ist storniert");
    vi.unstubAllGlobals();
  });
});
