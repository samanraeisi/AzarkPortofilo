"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GlobeIcon } from "@/components/ui/icons";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { LOCALE_LABEL, otherLocale, type Locale } from "@/lib/locale";
import { getAlternatePath } from "@/lib/routes";

/**
 * Preserves the current page when an equivalent translation exists and falls
 * back to the target locale home page when it does not.
 */
export function LanguageSwitch({
  locale,
  ariaLabel,
}: {
  locale: Locale;
  ariaLabel: string;
}) {
  const pathname = usePathname() ?? `/${locale}`;
  const target = otherLocale(locale);
  const href = getAlternatePath(pathname, target);

  const label = `${ariaLabel}: ${LOCALE_LABEL[target]}`;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Link
            href={href}
            lang={target}
            hrefLang={target}
            dir={target === "fa" ? "rtl" : "ltr"}
            aria-label={label}
            className="header-locale inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-foreground/75 transition-colors hover:bg-accent/5 hover:text-accent"
          />
        }
      >
        <GlobeIcon />
      </TooltipTrigger>
      <TooltipContent side="bottom">{label}</TooltipContent>
    </Tooltip>
  );
}
