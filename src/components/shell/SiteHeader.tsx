import Link from "next/link";
import Image from "next/image";
import { getDictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { withBasePath } from "@/lib/base-path";
import { localePath, type Locale } from "@/lib/locale";
import { LanguageSwitch } from "./LanguageSwitch";
import { HeaderBrandLabel } from "./HeaderBrandLabel";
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
            className="grid size-9 place-items-center"
          >
            <Image
              src={withBasePath("/logo/Futuristic%20White%20Angular%20Monogram.png")}
              alt=""
              width={36}
              height={36}
              className="size-full object-contain"
            />
          </span>
          <HeaderBrandLabel />
        </Link>

        <nav className="header-desktop-nav min-w-0 flex-1 items-center justify-center" aria-label={t.a11y.primaryNav}>
          <ul className="flex items-center gap-1">
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="header-nav-link inline-flex whitespace-nowrap px-2 py-2 text-[0.8125rem] font-medium text-foreground/75 hover:text-accent focus-visible:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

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
