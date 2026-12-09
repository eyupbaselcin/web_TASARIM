// API tarihi "GG-AA-YYYY" ("15-10-2026") verir ve öyle bekler.
// input type="date" ise "YYYY-AA-GG" ("2026-10-15") ister.

// API → tarih kutusu: "15-10-2026" → "2026-10-15"
export function apiDateToInput(apiDate: string): string {
  const parts = apiDate.split("-");
  if (parts.length !== 3) return "";
  const [gun, ay, yil] = parts;
  return [yil, ay, gun].join("-");
}

// Tarih kutusu → API: "2026-10-15" → "15-10-2026"
export function inputDateToApi(inputDate: string): string {
  const parts = inputDate.split("-");
  if (parts.length !== 3) return "";
  const [yil, ay, gun] = parts;
  return [gun, ay, yil].join("-");
}

// Ekranda gösterim: "15-10-2026" → "15 Ekim 2026"
export function formatDate(apiDate: string, options: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }): string {
  const iso = apiDateToInput(apiDate);
  if (!iso) return apiDate;
  return new Date(`${iso}T12:00:00`).toLocaleDateString("tr-TR", options);
}
