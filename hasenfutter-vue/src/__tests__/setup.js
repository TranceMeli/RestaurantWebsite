import { vi } from "vitest";

// jsdom kennt ResizeObserver nicht, Header und Trenner brauchen ihn.
globalThis.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// jsdom kennt matchMedia nicht. Standard: keine Bewegungsreduzierung.
window.matchMedia = vi.fn((query) => ({
  matches: false,
  media: query,
  addEventListener() {},
  removeEventListener() {},
}));

// Leaflet braucht echtes Layout. Die Tests prüfen nur, was die Komponenten
// damit tun, deshalb wird die Bibliothek durch einen Spion ersetzt.
const leafletMock = vi.hoisted(() => {
  const map = {
    setView: vi.fn(() => map),
    flyTo: vi.fn(),
    remove: vi.fn(),
  };
  const marker = {
    addTo: vi.fn(() => marker),
    bindPopup: vi.fn(() => marker),
    openPopup: vi.fn(() => marker),
    on: vi.fn(),
  };
  return { map, marker };
});

// Die Tests greifen über globalThis auf die Spione zu.
globalThis.__leafletMock = leafletMock;

vi.mock("leaflet", () => ({
  default: {
    map: vi.fn(() => leafletMock.map),
    tileLayer: vi.fn(() => ({ addTo: vi.fn() })),
    marker: vi.fn(() => leafletMock.marker),
    Icon: { Default: { prototype: {}, mergeOptions: vi.fn() } },
  },
}));
window.scrollTo = vi.fn();
