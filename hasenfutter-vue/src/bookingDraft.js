import { reactive } from "vue";

// Gemeinsamer Zwischenspeicher: Die Buchungsleiste im Hero füllt ihn, das
// Formular weiter unten übernimmt die Werte.
export const timeOptions = ["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"];
export const guestOptions = ["1 Person", "2 Personen", "3 Personen", "4 Personen", "5 Personen", "6+ Personen"];

export const bookingDraft = reactive({
  location: "",
  guests: "2 Personen",
  date: "",
  time: "19:00",
  // Zählt hoch, wenn die Leiste abgeschickt wurde, damit das Formular reagiert.
  applied: 0,
});

// Heutiges Datum in lokaler Zeit als YYYY-MM-DD (toISOString wäre UTC und
// abends schon der nächste Tag).
export function localToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}
