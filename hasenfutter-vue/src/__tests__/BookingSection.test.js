import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import BookingSection from "../components/BookingSection.vue";
import { buildIcs } from "../ics.js";

const FUTURE = "2999-12-24";
const routerStub = { "router-link": { props: ["to"], template: "<a :href='to'><slot /></a>" } };

function jsonResponse(status, body = {}) {
  return { ok: status >= 200 && status < 300, status, json: async () => body };
}

const allSlots = ["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"].map((time) => ({
  time,
  free: 24,
  available: true,
}));

describe("BookingSection (Buchungsflow)", () => {
  let fetchMock;
  let postResponse;

  beforeEach(() => {
    postResponse = jsonResponse(201, { status: "bestaetigt", token: "abc-123" });
    fetchMock = vi.fn(async (url, options) => {
      if (String(url).includes("/api/verfuegbarkeit/")) {
        return jsonResponse(200, { slots: allSlots });
      }
      if (options?.method === "POST") {
        return typeof postResponse === "function" ? postResponse() : postResponse;
      }
      return jsonResponse(404);
    });
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  const mountFlow = () => mount(BookingSection, { global: { stubs: routerStub } });
  const posts = () => fetchMock.mock.calls.filter(([, options]) => options?.method === "POST");

  async function fillStep1(wrapper, { location = "stuttgart", guests = "2 Personen", date = FUTURE, time = "19:00" } = {}) {
    await wrapper.find("#location").setValue(location);
    await wrapper.find("#guests").setValue(guests);
    await wrapper.find("#date").setValue(date);
    await flushPromises();
    if (time) {
      await wrapper.find(`input[type=radio][value="${time}"]`).setValue(true);
    }
  }

  async function goToStep2(wrapper, values) {
    await fillStep1(wrapper, values);
    await wrapper.find("form").trigger("submit");
    await flushPromises();
  }

  async function fillStep2(wrapper, values = {}) {
    const data = { name: "Max Mustermann", email: "max@beispiel.de", phone: "+49 721 123456", ...values };
    await wrapper.find("#name").setValue(data.name);
    await wrapper.find("#email").setValue(data.email);
    await wrapper.find("#phone").setValue(data.phone);
  }

  it("beginnt mit Schritt 1 und zeigt den Fortschritt", () => {
    const wrapper = mountFlow();
    const items = wrapper.findAll(".booking-steps li");
    expect(items).toHaveLength(3);
    expect(items[0].attributes("aria-current")).toBe("step");
    expect(wrapper.find("#guests").exists()).toBe(true);
    expect(wrapper.find("#name").exists()).toBe(false);
  });

  it("verlangt in Schritt 1 Standort, Personen, Datum und Uhrzeit", async () => {
    const wrapper = mountFlow();
    await wrapper.find("form").trigger("submit");

    expect(wrapper.findAll(".form-error").map((e) => e.text())).toEqual([
      "Bitte wähle einen Standort.",
      "Bitte wähle die Personenanzahl.",
      "Bitte wähle ein Datum.",
      "Bitte wähle eine Uhrzeit.",
    ]);
    expect(wrapper.find("#name").exists()).toBe(false);
  });

  it("verknüpft Fehlermeldungen per aria-describedby mit dem Feld", async () => {
    const wrapper = mountFlow();
    await wrapper.find("form").trigger("submit");

    const guests = wrapper.find("#guests");
    expect(guests.attributes("aria-invalid")).toBe("true");
    expect(guests.attributes("aria-describedby")).toBe("guests-error");
    expect(wrapper.find("#guests-error").attributes("role")).toBe("alert");
  });

  it("markiert Pflichtfelder mit aria-required", async () => {
    const wrapper = mountFlow();
    expect(wrapper.find("#location").attributes("aria-required")).toBe("true");
    expect(wrapper.find("#guests").attributes("aria-required")).toBe("true");
    expect(wrapper.find("#date").attributes("aria-required")).toBe("true");

    await goToStep2(wrapper);
    for (const id of ["name", "email", "phone"]) {
      expect(wrapper.find(`#${id}`).attributes("aria-required")).toBe("true");
    }
    expect(wrapper.find("#message").attributes("aria-required")).toBeUndefined();
  });

  it("lehnt Daten in der Vergangenheit ab", async () => {
    const wrapper = mountFlow();
    await fillStep1(wrapper, { date: "2000-01-01", time: "19:00" });
    await wrapper.find("form").trigger("submit");

    expect(wrapper.find("#date-error").text()).toContain("Vergangenheit");
  });

  it("rechnet das heutige Datum in lokaler Zeit, nicht in UTC", async () => {
    // 00:30 Uhr lokal: In UTC wäre es je nach Zeitzone noch der Vortag.
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2026, 10, 4, 0, 30));

    const wrapper = mountFlow();
    expect(wrapper.find("#date").attributes("min")).toBe("2026-11-04");

    await fillStep1(wrapper, { date: "2026-11-03", time: null });
    await wrapper.find("form").trigger("submit");
    expect(wrapper.find("#date-error").exists()).toBe(true);
  });

  it("lädt die Verfügbarkeit und sperrt volle Zeiten", async () => {
    const slots = allSlots.map((s) => (s.time === "18:30" ? { ...s, available: false, free: 0 } : s));
    slots[4] = { time: "19:30", available: true, free: 2 };
    fetchMock.mockImplementation(async () => jsonResponse(200, { slots }));

    const wrapper = mountFlow();
    await fillStep1(wrapper, { time: null });

    const full = wrapper.find('input[type=radio][value="18:30"]');
    expect(full.attributes("disabled")).toBeDefined();
    expect(wrapper.text()).toMatch(/18:30\s+nicht frei/);
    expect(wrapper.text()).toMatch(/19:30\s+\(2 frei\)/);
    const url = String(fetchMock.mock.calls[0][0]);
    expect(url).toContain("/api/verfuegbarkeit/");
    expect(url).toContain("guests=2+Personen");
  });

  it("lässt alle Zeiten wählbar, wenn die Verfügbarkeit nicht abrufbar ist", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    const wrapper = mountFlow();
    await fillStep1(wrapper, { time: null });

    expect(wrapper.findAll("input[type=radio]")).toHaveLength(7);
    expect(wrapper.findAll("input[type=radio]").every((r) => r.attributes("disabled") === undefined)).toBe(true);
    expect(wrapper.text()).toContain("lassen sich gerade nicht anzeigen");
  });

  it("weist ab 6 Personen auf die persönliche Bestätigung hin", async () => {
    const wrapper = mountFlow();
    await fillStep1(wrapper, { guests: "6+ Personen", time: null });
    expect(wrapper.text()).toContain("Ab 6 Personen bestätigen wir persönlich");
  });

  it("zeigt Schritt 2 mit Zusammenfassung und prüft Name, E-Mail und Telefon", async () => {
    const wrapper = mountFlow();
    await goToStep2(wrapper);

    expect(wrapper.find(".booking-summary").text()).toContain("2 Personen am 24.12.2999 um 19:00 Uhr");

    await wrapper.find("form").trigger("submit");
    expect(wrapper.findAll(".form-error").map((e) => e.text())).toEqual([
      "Bitte gib deinen Namen an.",
      "Bitte gib deine Telefonnummer an.",
      "Bitte gib deine E-Mail-Adresse an.",
    ]);
    expect(posts()).toHaveLength(0);
  });

  it("lehnt ungültige E-Mail und Telefonnummern ab", async () => {
    const wrapper = mountFlow();
    await goToStep2(wrapper);
    await fillStep2(wrapper, { email: "kein-email", phone: "abc" });
    await wrapper.find("form").trigger("submit");

    expect(wrapper.find("#email-error").text()).toContain("gültigen E-Mail-Adresse");
    expect(wrapper.find("#phone-error").text()).toContain("gültige Telefonnummer");
    expect(posts()).toHaveLength(0);
  });

  it("führt über „Zurück“ zu Schritt 1 und behält die Eingaben", async () => {
    const wrapper = mountFlow();
    await goToStep2(wrapper);
    await wrapper.find(".step-actions button[type=button]").trigger("click");
    await flushPromises();

    expect(wrapper.find("#guests").element.value).toBe("2 Personen");
    expect(wrapper.find("#date").element.value).toBe(FUTURE);
  });

  it("sendet die Reservierung als JSON mit Wünschen und zeigt die Bestätigung", async () => {
    const wrapper = mountFlow();
    await goToStep2(wrapper);
    await fillStep2(wrapper);
    await wrapper.find('input[type=checkbox][value="Allergie"]').setValue(true);
    await wrapper.find("#message").setValue("Vegane Torte bitte");
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    expect(posts()).toHaveLength(1);
    const [url, options] = posts()[0];
    expect(url).toMatch(/\/api\/reservierungen\/$/);
    expect(options.headers["Content-Type"]).toBe("application/json");
    expect(JSON.parse(options.body)).toEqual({
      location: "stuttgart",
      guests: "2 Personen",
      date: FUTURE,
      time: "19:00",
      name: "Max Mustermann",
      email: "max@beispiel.de",
      phone: "+49 721 123456",
      wishes: ["Allergie"],
      message: "Vegane Torte bitte",
      reminder_opt_in: true,
    });

    expect(wrapper.find(".booking-confirmation h3").text()).toBe("Dein Tisch ist reserviert");
    expect(wrapper.find(".booking-confirmation").text()).toContain("max@beispiel.de");
    expect(wrapper.find('a[href="/stornieren/abc-123"]').exists()).toBe(true);
  });

  it("zeigt bei Gruppen die Anfrage-Bestätigung", async () => {
    postResponse = jsonResponse(201, { status: "angefragt", token: "t" });
    const wrapper = mountFlow();
    await goToStep2(wrapper, { guests: "6+ Personen" });
    await fillStep2(wrapper);
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    expect(wrapper.find(".booking-confirmation h3").text()).toBe("Danke für deine Anfrage");
    expect(wrapper.text()).toContain("innerhalb eines Tages");
  });

  it("deaktiviert den Button, solange gesendet wird", async () => {
    let resolveFetch;
    postResponse = () => new Promise((resolve) => (resolveFetch = resolve));
    const wrapper = mountFlow();
    await goToStep2(wrapper);
    await fillStep2(wrapper);
    await wrapper.find("form").trigger("submit");

    const button = wrapper.find("button[type=submit]");
    expect(button.attributes("disabled")).toBeDefined();
    expect(button.text()).toContain("Wird gesendet");

    resolveFetch(jsonResponse(201, { status: "bestaetigt", token: "x" }));
    await flushPromises();
    expect(wrapper.find(".booking-confirmation").exists()).toBe(true);
  });

  it("springt bei einem Terminfehler des Servers zurück zu Schritt 1", async () => {
    postResponse = jsonResponse(400, { time: ["Zu dieser Uhrzeit sind leider nicht mehr genug Plätze frei."] });
    const wrapper = mountFlow();
    await goToStep2(wrapper);
    await fillStep2(wrapper);
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    expect(wrapper.find("#guests").exists()).toBe(true);
    expect(wrapper.find("#time-error").text()).toContain("nicht mehr genug Plätze");
  });

  it("zeigt Feldfehler des Servers (Telefon) in Schritt 2", async () => {
    postResponse = jsonResponse(400, { phone: ["Bitte gib eine gültige Telefonnummer an."] });
    const wrapper = mountFlow();
    await goToStep2(wrapper);
    await fillStep2(wrapper);
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    expect(wrapper.find("#phone-error").text()).toContain("gültige Telefonnummer");
    expect(wrapper.find("#name").exists()).toBe(true);
  });

  it("zeigt eine allgemeine Fehlermeldung, wenn der Server nicht erreichbar ist", async () => {
    postResponse = () => Promise.reject(new TypeError("Failed to fetch"));
    const wrapper = mountFlow();
    await goToStep2(wrapper);
    await fillStep2(wrapper);
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    const general = wrapper.find(".form-error-general");
    expect(general.exists()).toBe(true);
    expect(general.attributes("role")).toBe("alert");
    expect(wrapper.find("button[type=submit]").attributes("disabled")).toBeUndefined();
  });

  it("zeigt bei einem 500er-Fehler die allgemeine Meldung", async () => {
    postResponse = jsonResponse(500);
    const wrapper = mountFlow();
    await goToStep2(wrapper);
    await fillStep2(wrapper);
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    expect(wrapper.find(".form-error-general").exists()).toBe(true);
  });

  it("setzt über „Neue Reservierung“ zurück zu Schritt 1", async () => {
    const wrapper = mountFlow();
    await goToStep2(wrapper);
    await fillStep2(wrapper);
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    const buttons = wrapper.findAll(".booking-confirmation button");
    await buttons[buttons.length - 1].trigger("click");
    await flushPromises();

    expect(wrapper.find("#guests").element.value).toBe("");
    expect(wrapper.findAll(".form-error")).toHaveLength(0);
  });

  it("bietet nach der Buchung den Kalender-Download an", async () => {
    const createUrl = vi.fn(() => "blob:test");
    vi.stubGlobal("URL", { createObjectURL: createUrl, revokeObjectURL: vi.fn() });
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    const wrapper = mountFlow();
    await goToStep2(wrapper);
    await fillStep2(wrapper);
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    const button = wrapper.findAll(".booking-confirmation button").find((b) => b.text().includes("Kalender"));
    await button.trigger("click");
    expect(createUrl).toHaveBeenCalledTimes(1);
    expect(click).toHaveBeenCalledTimes(1);
    click.mockRestore();
  });
});

describe("Kalenderdatei", () => {
  it("enthält Start, Ende nach zwei Stunden, Ort und Zeilenumbrüche nach RFC 5545", () => {
    const ics = buildIcs({
      date: "2026-12-24",
      time: "19:30",
      guests: "4 Personen",
      address: "Musterstraße 123, 12345 Musterstadt",
      token: "abc",
    });
    expect(ics).toContain("BEGIN:VCALENDAR");
    expect(ics).toContain("DTSTART:20261224T193000");
    expect(ics).toContain("DTEND:20261224T213000");
    expect(ics).toContain("SUMMARY:Tisch bei Hasenfutter");
    expect(ics).toContain("LOCATION:Musterstraße 123\\, 12345 Musterstadt");
    expect(ics).toContain("UID:abc@hasenfutter.example");
    expect(ics.split("\r\n").length).toBeGreaterThan(8);
  });

  it("rollt über Mitternacht korrekt in den nächsten Tag", () => {
    const ics = buildIcs({ date: "2026-12-31", time: "23:30", guests: "2 Personen", address: "x" });
    expect(ics).toContain("DTEND:20270101T013000");
  });
});
