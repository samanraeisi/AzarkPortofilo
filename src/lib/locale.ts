export const LOCALES = ["fa", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_DIRECTION: Record<Locale, "ltr" | "rtl"> = {
  fa: "rtl",
  en: "ltr",
};

export const LOCALE_LABEL: Record<Locale, string> = {
  en: "English",
  fa: "فارسی",
};

/** BCP 47 tags used for `lang`, `hreflang` and structured data. */
export const LOCALE_HTML_LANG: Record<Locale, string> = {
  en: "en",
  fa: "fa",
};

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (LOCALES as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return LOCALE_DIRECTION[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "fa" : "en";
}

/** Builds a locale-prefixed path: `localePath('fa')` → `/fa`. */
export function localePath(locale: Locale, segment = ""): string {
  const normalized = segment.replace(/^\/+/, "");
  return normalized ? `/${locale}/${normalized}` : `/${locale}`;
}

/** Builds a locale-prefixed in-page anchor: `localeAnchor('en', 'projects')` → `/en#projects`. */
export function localeAnchor(locale: Locale, id: string): string {
  return `/${locale}#${id}`;
}

/** Splits a pathname into its locale (when present) and the remaining path. */
export function splitLocalePath(pathname: string): {
  locale: Locale | null;
  rest: string;
} {
  const [first, ...rest] = pathname.split("/").filter(Boolean);
  if (isLocale(first)) {
    return { locale: first, rest: rest.join("/") };
  }
  return { locale: null, rest: [first, ...rest].filter(Boolean).join("/") };
}
