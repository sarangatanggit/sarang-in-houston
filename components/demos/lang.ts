export const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "vi", name: "Tiếng Việt" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];

const UNITS: Record<Lang, Record<string, [one: string, many: string]>> = {
  en: { case: ["case", "cases"], box: ["box", "boxes"], bag: ["bag", "bags"] },
  es: { case: ["caja", "cajas"], box: ["caja", "cajas"], bag: ["bolsa", "bolsas"] },
  vi: { case: ["thùng", "thùng"], box: ["hộp", "hộp"], bag: ["bao", "bao"] },
};

export function amount(n: number, unit: string, lang: Lang): string {
  const names = UNITS[lang][unit];
  return `${n} ${names ? names[n === 1 ? 0 : 1] : unit}`;
}
