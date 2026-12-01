import type { Dictionary } from "@/content/locales";
import { localeAnchor, localePath, type Locale } from "@/lib/locale";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

/**
 * Every navigation item resolves to a real destination: the home route or an
 * existing section anchor on the home page.
 */
export function buildNavItems(locale: Locale, t: Dictionary): NavItem[] {
  return [
    { id: "home", label: t.nav.home, href: localePath(locale) },
    { id: "projects", label: t.nav.projects, href: localeAnchor(locale, "projects") },
    {
      id: "capabilities",
      label: t.nav.capabilities,
      href: localeAnchor(locale, "capabilities"),
    },
    { id: "lab", label: t.nav.lab, href: localeAnchor(locale, "lab") },
    { id: "writing", label: t.nav.writing, href: localeAnchor(locale, "writing") },
    { id: "about", label: t.nav.about, href: localeAnchor(locale, "about") },
    { id: "contact", label: t.nav.contact, href: localeAnchor(locale, "contact") },
  ];
}
