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
    <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/85 backdrop-blur-md">
      <Container className="flex h-[var(--az-header-height)] items-center justify-between gap-4">
        <Link
          href={localePath(locale)}
          aria-label={`AZARK — ${t.nav.home}`}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span
            aria-hidden="true"
            className="grid size-7 place-items-center rounded-[0.55rem] border border-accent/40 transition-colors group-hover:border-accent/80"
          >
            <span className="size-1.5 rounded-full bg-accent" />
          </span>
          <span className="text-[0.95rem] font-semibold tracking-[0.32em] text-foreground">
            AZARK
          </span>
        </Link>

        <nav
          aria-label={t.a11y.primaryNav}
          className="hidden items-center gap-0.5 lg:flex"
        >
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm text-foreground/70 transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitch
            locale={locale}
            label={t.switchLabel}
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
