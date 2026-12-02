import Link from "next/link";
import Image from "next/image";
import { getDictionary } from "@/content/locales";
import GlassSurface from "@/components/GlassSurface";
import { Container } from "@/components/ui/Container";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { withBasePath } from "@/lib/base-path";
import { localePath, type Locale } from "@/lib/locale";
import { LanguageSwitch } from "./LanguageSwitch";
import { HeaderBrandLabel } from "./HeaderBrandLabel";
import { HeaderScrollShell } from "./HeaderScrollShell";
import { MobileNavigation } from "./MobileNavigation";
import { NavigationIcon } from "./NavigationIcon";
import { buildNavItems } from "./nav";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const items = buildNavItems(locale, t);

  return (
    <TooltipProvider>
      <HeaderScrollShell>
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

          <nav
            className="header-desktop-nav min-w-0 flex-1 items-center justify-center"
            aria-label={t.a11y.primaryNav}
          >
            <div
              className="inline-flex shrink-0 rounded-[2rem]"
              style={{ backgroundColor: "var(--color-surface-deep)" }}
            >
              <GlassSurface
                width={440}
                height={56}
                borderRadius={32}
                borderWidth={0.07}
                blur={12}
                backgroundOpacity={0.1}
                mixBlendMode="normal"
                refraction={false}
                className="shrink-0"
                style={{ colorScheme: "dark" }}
              >
                <ul className="flex items-center gap-3 p-1">
                  {items.map((item) => (
                    <li key={item.id}>
                      <Tooltip>
                        <TooltipTrigger
                          render={
                            <Link
                              href={item.href}
                              aria-label={item.label}
                              className="header-nav-link relative grid size-10 place-items-center rounded-xl text-foreground/65 hover:bg-accent/10 hover:text-accent focus-visible:text-accent"
                            />
                          }
                        >
                          <NavigationIcon id={item.id} className="size-[1.125rem]" />
                        </TooltipTrigger>
                        <TooltipContent side="bottom">{item.label}</TooltipContent>
                      </Tooltip>
                    </li>
                  ))}
                </ul>
              </GlassSurface>
            </div>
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
              direction={locale === "fa" ? "rtl" : "ltr"}
            />
          </div>
        </Container>
      </HeaderScrollShell>
    </TooltipProvider>
  );
}
