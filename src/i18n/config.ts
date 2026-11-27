export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "ys-locale";

export const hasLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

/** A string in both languages. Every piece of visible copy on the site uses this. */
export type L = { en: string; ar: string };
export type LList = { en: string[]; ar: string[] };

export const t = (value: L, locale: Locale) => value[locale];

/** Swap the locale segment of a pathname: /en/work/feather -> /ar/work/feather */
export function switchLocalePath(pathname: string, next: Locale) {
  const parts = pathname.split("/");
  if (parts.length > 1 && hasLocale(parts[1])) parts[1] = next;
  else parts.splice(1, 0, next);
  return parts.join("/") || `/${next}`;
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://yousef-sayed-hafeez.vercel.app").replace(/\/$/, "");
