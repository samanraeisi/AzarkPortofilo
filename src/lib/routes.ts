import { articles } from "@/content/writing";
import { stripBasePath } from "./base-path";
import { isLocale, type Locale, splitLocalePath } from "./locale";

/**
 * Resolves the equivalent path in another locale for the language switch.
 *
 * - Project pages exist in every locale by construction, so the prefix is kept.
 * - Article pages are single-locale until a real `translationKey` twin exists,
 *   so an untranslated article falls back to the target locale home page
 *   instead of a broken route.
 */
export function getAlternatePath(pathname: string, target: Locale): string {
  const { locale, rest } = splitLocalePath(stripBasePath(pathname));

  if (!locale) {
    return `/${target}`;
  }

  const [section, slug] = rest.split("/");

  if (section === "writing" && slug) {
    const current = articles.find(
      (article) => article.locale === locale && article.slug === slug,
    );
    const translated = current
      ? articles.find(
          (article) =>
            article.locale === target &&
            article.translationKey === current.translationKey,
        )
      : undefined;

    return translated ? `/${target}/writing/${translated.slug}` : `/${target}`;
  }

  if (section === "projects" && slug) {
    return `/${target}/projects/${slug}`;
  }

  return rest ? `/${target}/${rest}` : `/${target}`;
}

/** True when the pathname already carries a supported locale prefix. */
export function hasLocalePrefix(pathname: string): boolean {
  const [first] = pathname.split("/").filter(Boolean);
  return isLocale(first);
}
