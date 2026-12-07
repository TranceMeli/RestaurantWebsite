// Erzeugt eine Kalenderdatei (.ics) für eine Reservierung. Läuft komplett im
// Browser, es wird nichts an einen Server geschickt.

function pad(value) {
  return String(value).padStart(2, "0");
}

function escapeText(text) {
  return String(text).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

// "2026-12-24" und "19:30" werden zu "20261224T193000" (lokale Zeit ohne Zeitzone).
function toIcsLocal(date, time, addMinutes = 0) {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const d = new Date(year, month - 1, day, hour, minute + addMinutes);
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
}

export function buildIcs({ date, time, guests, address, token }) {
  const now = new Date();
  const stamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}00Z`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Hasenfutter//Reservierung//DE",
    "BEGIN:VEVENT",
    `UID:${token || stamp}@hasenfutter.example`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${toIcsLocal(date, time)}`,
    `DTEND:${toIcsLocal(date, time, 120)}`,
    `SUMMARY:${escapeText("Tisch bei Hasenfutter")}`,
    `DESCRIPTION:${escapeText(`Reservierung für ${guests}`)}`,
    `LOCATION:${escapeText(address)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

export function downloadIcs(details) {
  const blob = new Blob([buildIcs(details)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "hasenfutter-reservierung.ics";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
