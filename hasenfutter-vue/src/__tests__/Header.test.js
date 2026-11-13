import { afterEach, describe, expect, it, vi } from "vitest";
import { mount, RouterLinkStub } from "@vue/test-utils";
import { nextTick } from "vue";
import TheHeader from "../components/TheHeader.vue";
import HeaderDivider from "../components/HeaderDivider.vue";

function setScroll(y) {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  window.dispatchEvent(new Event("scroll"));
  return nextTick();
}

function mountHeader() {
  return mount(TheHeader, { global: { stubs: { RouterLink: RouterLinkStub } } });
}

afterEach(() => {
  Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
});

describe("TheHeader", () => {
  it("enthält alle Hauptlinks", () => {
    const wrapper = mountHeader();
    const targets = wrapper
      .findAllComponents(RouterLinkStub)
      .map((link) => link.props("to"));

    expect(targets).toEqual(
      expect.arrayContaining([
        "/",
        "/#willkommen",
        "/#restaurant",
        "/speisekarte",
        "/standorte",
        "/#buchen",
        "/#kontakt",
      ]),
    );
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

  it("schrumpft beim Scrollen und wird oben wieder groß", async () => {
    const wrapper = mountHeader();
    const header = wrapper.find(".site-header");
    expect(header.classes()).not.toContain("is-scrolled");

    await setScroll(100);
    expect(header.classes()).toContain("is-scrolled");

    await setScroll(300);
    expect(header.classes()).toContain("is-scrolled");

    await setScroll(0);
    expect(header.classes()).not.toContain("is-scrolled");
  });

  it("flackert an der Schwelle nicht (zwei Schwellenwerte)", async () => {
    const wrapper = mountHeader();
    const header = wrapper.find(".site-header");

    await setScroll(30);
    expect(header.classes()).not.toContain("is-scrolled");

    await setScroll(50);
    expect(header.classes()).toContain("is-scrolled");

    await setScroll(20);
    expect(header.classes()).toContain("is-scrolled");

    await setScroll(5);
    expect(header.classes()).not.toContain("is-scrolled");
  });

  it("entfernt seine Listener beim Entfernen der Komponente", async () => {
    const remove = vi.spyOn(window, "removeEventListener");
    const wrapper = mountHeader();
    wrapper.unmount();

    const events = remove.mock.calls.map(([name]) => name);
    expect(events).toContain("scroll");
    expect(events).toContain("resize");
    remove.mockRestore();
  });
});

describe("HeaderDivider", () => {
  it("zeigt zwei Möhren", () => {
    const wrapper = mount(HeaderDivider);
    expect(wrapper.findAll("img.carrot-horizontal")).toHaveLength(2);
    expect(wrapper.find(".carrot-left").exists()).toBe(true);
    expect(wrapper.find(".carrot-right").exists()).toBe(true);
    wrapper.unmount();
  });

  it("übernimmt die Höhe des Headers für die Position der Möhren", async () => {
    const header = document.createElement("header");
    header.className = "site-header";
    Object.defineProperty(header, "offsetHeight", { value: 120 });
    document.body.appendChild(header);

    let callback;
    const OriginalObserver = globalThis.ResizeObserver;
    globalThis.ResizeObserver = class {
      constructor(cb) {
        callback = cb;
      }
      observe() {}
      disconnect() {}
    };

    const wrapper = mount(HeaderDivider);
    callback();
    await nextTick();

    expect(wrapper.find(".header-divider").attributes("style")).toContain("--header-height: 120px");

    wrapper.unmount();
    header.remove();
    globalThis.ResizeObserver = OriginalObserver;
  });
});
