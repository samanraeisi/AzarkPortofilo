import Link from "next/link";
import { getDictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { localePath, type Locale } from "@/lib/locale";
import { LanguageSwitch } from "./LanguageSwitch";
import { MobileNavigation } from "./MobileNavigation";
import { buildNavItems } from "./nav";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const items = buildNavItems(locale, t);

  return (
    <header className="site-header sticky top-0 z-40 border-b border-foreground/10 backdrop-blur-xl">
      <Container className="site-header__inner flex h-[var(--az-header-height)] min-w-0 items-center justify-between gap-2 sm:gap-4">
        <Link
          href={localePath(locale)}
          aria-label={`AZARK — ${t.nav.home}`}
          className="header-brand group flex shrink-0 items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="header-brand__mark relative grid size-9 place-items-center rounded-xl border border-accent/40 bg-accent/5 transition-colors group-hover:border-accent/80 group-hover:bg-accent/10"
          >
            <span className="size-2 rounded-full bg-accent shadow-[0_0_14px_color-mix(in_srgb,var(--color-accent)_60%,transparent)]" />
          </span>
          <span className="text-[0.95rem] font-semibold text-foreground">
            AZARK
          </span>
        </Link>

        <div className="header-controls flex min-w-0 shrink-0 items-center gap-2">
          <LanguageSwitch
            locale={locale}
            ariaLabel={t.a11y.languageSwitch}
          />
          <MobileNavigation
            items={items}
            labels={{
              open: t.a11y.openMenu,
              close: t.a11y.closeMenu,
              nav: t.a11y.mobileNav,
            }}
          />
        </div>
      </Container>
    </header>
  );
}
