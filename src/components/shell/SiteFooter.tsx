import Link from "next/link";
import { getDictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { localePath, type Locale } from "@/lib/locale";
import { buildNavItems } from "./nav";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const items = buildNavItems(locale, t).filter((item) => item.id !== "home");

  return (
    <footer className="border-t border-foreground/10 bg-surface-deep/40">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-4">
            <Link
              href={localePath(locale)}
              className="flex items-center gap-2.5 self-start"
            >
              <span
                aria-hidden="true"
                className="grid size-7 place-items-center rounded-[0.55rem] border border-accent/40"
              >
                <span className="size-1.5 rounded-full bg-accent" />
              </span>
              <span className="text-[0.95rem] font-semibold tracking-[0.32em] text-foreground">
                AZARK
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-foreground/65">
              {t.footer.tagline}
            </p>
          </div>

          <nav aria-label={t.a11y.footerNav} className="flex flex-col gap-3">
            <h2 className="text-[0.7rem] font-medium tracking-[0.24em] text-foreground/45 uppercase">
              {t.footer.navHeading}
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {items.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-sm text-foreground/70 transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-foreground/10 pt-6 text-xs text-foreground/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {t.footer.rights}</p>
          <a
            href="#main-content"
            className="self-start transition-colors hover:text-accent sm:self-auto"
          >
            {t.footer.backToTop}
          </a>
        </div>
      </Container>
    </footer>
  );
}
