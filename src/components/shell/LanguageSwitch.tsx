"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GlobeIcon } from "@/components/ui/icons";
import { LOCALE_LABEL, otherLocale, type Locale } from "@/lib/locale";
import { getAlternatePath } from "@/lib/routes";

/**
 * Preserves the current page when an equivalent translation exists and falls
 * back to the target locale home page when it does not.
 */
export function LanguageSwitch({
  locale,
  label,
  ariaLabel,
}: {
  locale: Locale;
  label: string;
  ariaLabel: string;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const target = otherLocale(locale);
  const href = getAlternatePath(pathname, target);

  return (
    <Link
      href={href}
      lang={target}
      hrefLang={target}
      dir={target === "fa" ? "rtl" : "ltr"}
      aria-label={`${ariaLabel}: ${LOCALE_LABEL[target]}`}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-foreground/15 px-3.5 text-sm text-foreground/75 transition-colors hover:border-accent/50 hover:text-accent"
    >
      <GlobeIcon />
      <span>{label}</span>
    </Link>
  );
}
