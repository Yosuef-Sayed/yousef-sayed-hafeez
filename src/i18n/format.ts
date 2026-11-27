import type { Locale } from "./config";

/**
 * Dates are stored as "YYYY-MM" (or "YYYY-MM-DD") strings in the content files.
 * Arabic uses Arabic month names with Western digits, the same convention as the CV.
 */
const intlLocale = (locale: Locale) => (locale === "ar" ? "ar-EG-u-nu-latn" : "en-GB");

function parse(value: string) {
  const [y, m = "1", d = "1"] = value.split("-");
  return new Date(Date.UTC(Number(y), Number(m) - 1, Number(d)));
}

export function formatMonth(value: string, locale: Locale, style: "short" | "long" = "short") {
  return new Intl.DateTimeFormat(intlLocale(locale), { month: style, year: "numeric", timeZone: "UTC" }).format(parse(value));
}

export function formatDay(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(intlLocale(locale), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(parse(value));
}

export function formatYear(value: string) {
  return value.slice(0, 4);
}

const PRESENT = { en: "Present", ar: "حتى الآن" } as const;

export function formatRange(start: string, end: string | null | undefined, locale: Locale, style: "short" | "long" = "short") {
  const a = formatMonth(start, locale, style);
  if (end === undefined) return a;
  const b = end === null ? PRESENT[locale] : formatMonth(end, locale, style);
  return a === b ? a : `${a} – ${b}`;
}

export function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(intlLocale(locale)).format(value);
}
