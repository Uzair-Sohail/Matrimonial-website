export function inchesToFeetInches(total: number) {
  return { feet: Math.floor(total / 12), inches: total % 12 };
}
/** 68 -> 5' 8" */
export function formatHeight(total: number) {
  const { feet, inches } = inchesToFeetInches(total);
  return `${feet}' ${inches}"`;
}
export function formatDate(iso: string, locale: "en" | "ur" = "en") {
  return new Date(iso).toLocaleDateString(locale === "ur" ? "ur-PK-u-nu-latn" : "en-GB", { day: "2-digit", month: "short", year: "numeric" });
}
/** Short, stable, human-friendly reference from a UUID. */
export function shortId(id: string) {
  return id.slice(0, 8).toUpperCase();
}
export const isUuid = (v: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
