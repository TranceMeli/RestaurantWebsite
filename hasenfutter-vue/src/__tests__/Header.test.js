import { describe, expect, it, vi } from "vitest";
import { mount, RouterLinkStub } from "@vue/test-utils";
import TheHeader from "../components/TheHeader.vue";

function mountHeader() {
  return mount(TheHeader, { global: { stubs: { RouterLink: RouterLinkStub } } });
}

describe("TheHeader", () => {
  it("enthält alle Hauptlinks", () => {
    const wrapper = mountHeader();
    const targets = wrapper
      .findAllComponents(RouterLinkStub)
      .map((link) => link.props("to"));

    expect(targets).toEqual(
      expect.arrayContaining([
        "/",
        "/#restaurant",
        "/speisekarte",
        "/standorte",
        "/#buchen",
        "/#kontakt",
      ]),
    );
  });

  it("zeigt den Namen als Text, ohne Logo-Bild und ohne Möhren", () => {
    const wrapper = mountHeader();
    expect(wrapper.find(".brand").text()).toBe("Hasenfutter");
    expect(wrapper.find("img").exists()).toBe(false);
  });

  it("hat den festen Button Reservieren", () => {
    const wrapper = mountHeader();
    const cta = wrapper.find(".header-cta");
    expect(cta.text()).toBe("Reservieren");
    expect(wrapper.findAllComponents(RouterLinkStub).find((l) => l.classes("header-cta")).props("to")).toBe("/#buchen");
  });

  it("öffnet und schließt das mobile Menü mit passendem Label", async () => {
    const wrapper = mountHeader();
    const toggle = wrapper.find(".nav-toggle");
    const menu = wrapper.find("#hauptmenue");

    expect(toggle.attributes("aria-expanded")).toBe("false");
    expect(toggle.attributes("aria-label")).toBe("Menü öffnen");
    expect(toggle.attributes("aria-controls")).toBe("hauptmenue");
    expect(menu.classes()).not.toContain("is-open");

    await toggle.trigger("click");
    expect(toggle.attributes("aria-expanded")).toBe("true");
    expect(toggle.attributes("aria-label")).toBe("Menü schließen");
    expect(menu.classes()).toContain("is-open");

    await toggle.trigger("click");
    expect(menu.classes()).not.toContain("is-open");
  });

  it("schließt das Menü nach einem Klick auf einen Link", async () => {
    const wrapper = mountHeader();
    await wrapper.find(".nav-toggle").trigger("click");
    expect(wrapper.find("#hauptmenue").classes()).toContain("is-open");

    await wrapper.findAll("#hauptmenue a")[2].trigger("click");
    expect(wrapper.find("#hauptmenue").classes()).not.toContain("is-open");
  });

  it("entfernt seine Listener beim Entfernen der Komponente", async () => {
    const remove = vi.spyOn(window, "removeEventListener");
    const wrapper = mountHeader();
    wrapper.unmount();

    const events = remove.mock.calls.map(([name]) => name);
    expect(events).toContain("resize");
    remove.mockRestore();
  });
});
