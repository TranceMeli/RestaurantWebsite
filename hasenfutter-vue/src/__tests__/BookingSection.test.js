import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import BookingSection from "../components/BookingSection.vue";

const FUTURE = "2999-12-24";

function fill(wrapper, values = {}) {
  const data = {
    name: "Max Mustermann",
    email: "max@beispiel.de",
    date: FUTURE,
    time: "19:00",
    guests: "2 Personen",
    ...values,
  };
  return Promise.all([
    wrapper.find("#name").setValue(data.name),
    wrapper.find("#email").setValue(data.email),
    wrapper.find("#date").setValue(data.date),
    wrapper.find("#time").setValue(data.time),
    wrapper.find("#guests").setValue(data.guests),
  ]);
}

function jsonResponse(status, body = {}) {
  return { ok: status >= 200 && status < 300, status, json: async () => body };
}

describe("BookingSection", () => {
  let fetchMock;

  beforeEach(() => {
    fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("zeigt bei leerem Formular alle Pflichtfeld-Fehler und sendet nichts", async () => {
    const wrapper = mount(BookingSection);
    await wrapper.find("form").trigger("submit");

    const errors = wrapper.findAll(".form-error").map((e) => e.text());
    expect(errors).toEqual([
      "Bitte gib deinen Namen an.",
      "Bitte gib deine E-Mail-Adresse an.",
      "Bitte wähle ein Datum.",
      "Bitte wähle eine Uhrzeit.",
      "Bitte wähle die Personenanzahl.",
    ]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("verknüpft Fehlermeldungen per aria-describedby mit dem Feld", async () => {
    const wrapper = mount(BookingSection);
    await wrapper.find("form").trigger("submit");

    const name = wrapper.find("#name");
    expect(name.attributes("aria-invalid")).toBe("true");
    expect(name.attributes("aria-describedby")).toBe("name-error");
    const error = wrapper.find("#name-error");
    expect(error.exists()).toBe(true);
    expect(error.attributes("role")).toBe("alert");
  });

  it("markiert Pflichtfelder mit aria-required", () => {
    const wrapper = mount(BookingSection);
    for (const id of ["name", "email", "date", "time", "guests"]) {
      expect(wrapper.find(`#${id}`).attributes("aria-required")).toBe("true");
    }
    expect(wrapper.find("#message").attributes("aria-required")).toBeUndefined();
  });

  it("lehnt ungültige E-Mail-Adressen ab", async () => {
    const wrapper = mount(BookingSection);
    await fill(wrapper, { email: "kein-email" });
    await wrapper.find("form").trigger("submit");

    expect(wrapper.find("#email-error").text()).toContain("gültigen E-Mail-Adresse");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("lehnt Daten in der Vergangenheit ab", async () => {
    const wrapper = mount(BookingSection);
    await fill(wrapper, { date: "2000-01-01" });
    await wrapper.find("form").trigger("submit");

    expect(wrapper.find("#date-error").text()).toContain("Vergangenheit");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rechnet das heutige Datum in lokaler Zeit, nicht in UTC", async () => {
    // 00:30 Uhr lokal: In UTC wäre es je nach Zeitzone noch der Vortag.
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2026, 10, 4, 0, 30));
    fetchMock.mockResolvedValue(jsonResponse(201));

    const wrapper = mount(BookingSection);
    expect(wrapper.find("#date").attributes("min")).toBe("2026-11-04");

    await fill(wrapper, { date: "2026-11-03" });
    await wrapper.find("form").trigger("submit");
    expect(wrapper.find("#date-error").exists()).toBe(true);

    await wrapper.find("#date").setValue("2026-11-04");
    await wrapper.find("form").trigger("submit");
    await flushPromises();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("sendet ein gültiges Formular als JSON und zeigt die Bestätigung", async () => {
    fetchMock.mockResolvedValue(jsonResponse(201));
    const wrapper = mount(BookingSection);
    await fill(wrapper);
    await wrapper.find("#message").setValue("Vegane Torte bitte");
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toMatch(/\/api\/reservierungen\/$/);
    expect(options.method).toBe("POST");
    expect(options.headers["Content-Type"]).toBe("application/json");
    expect(JSON.parse(options.body)).toEqual({
      name: "Max Mustermann",
      email: "max@beispiel.de",
      date: FUTURE,
      time: "19:00",
      guests: "2 Personen",
      message: "Vegane Torte bitte",
    });

    expect(wrapper.find("form").exists()).toBe(false);
    expect(wrapper.find(".booking-confirmation").text()).toContain("Danke, Max Mustermann!");
  });

  it("deaktiviert den Button, solange gesendet wird", async () => {
    let resolveFetch;
    fetchMock.mockReturnValue(new Promise((resolve) => (resolveFetch = resolve)));
    const wrapper = mount(BookingSection);
    await fill(wrapper);
    await wrapper.find("form").trigger("submit");

    const button = wrapper.find("button[type=submit]");
    expect(button.attributes("disabled")).toBeDefined();
    expect(button.text()).toContain("Wird gesendet");

    resolveFetch(jsonResponse(201));
    await flushPromises();
    expect(wrapper.find(".booking-confirmation").exists()).toBe(true);
  });

  it("zeigt Feldfehler des Servers am jeweiligen Feld", async () => {
    fetchMock.mockResolvedValue(
      jsonResponse(400, { time: ['"03:00" ist keine gültige Option.'], date: ["Zu früh."] }),
    );
    const wrapper = mount(BookingSection);
    await fill(wrapper);
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    expect(wrapper.find("#time-error").text()).toContain("keine gültige Option");
    expect(wrapper.find("#date-error").text()).toBe("Zu früh.");
    expect(wrapper.find(".booking-confirmation").exists()).toBe(false);
    expect(wrapper.find("form").exists()).toBe(true);
  });

  it("zeigt eine allgemeine Fehlermeldung, wenn der Server nicht erreichbar ist", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    const wrapper = mount(BookingSection);
    await fill(wrapper);
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    const general = wrapper.find(".form-error-general");
    expect(general.exists()).toBe(true);
    expect(general.attributes("role")).toBe("alert");
    expect(wrapper.find("form").exists()).toBe(true);
    expect(wrapper.find("button[type=submit]").attributes("disabled")).toBeUndefined();
  });

  it("zeigt bei einem 500er-Fehler die allgemeine Meldung", async () => {
    fetchMock.mockResolvedValue(jsonResponse(500));
    const wrapper = mount(BookingSection);
    await fill(wrapper);
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    expect(wrapper.find(".form-error-general").exists()).toBe(true);
  });

  it("setzt das Formular über „Neue Reservierung“ zurück", async () => {
    fetchMock.mockResolvedValue(jsonResponse(201));
    const wrapper = mount(BookingSection);
    await fill(wrapper);
    await wrapper.find("form").trigger("submit");
    await flushPromises();

    await wrapper.find(".booking-confirmation button").trigger("click");

    expect(wrapper.find("form").exists()).toBe(true);
    expect(wrapper.find("#name").element.value).toBe("");
    expect(wrapper.find("#guests").element.value).toBe("");
    expect(wrapper.findAll(".form-error")).toHaveLength(0);
  });
});
