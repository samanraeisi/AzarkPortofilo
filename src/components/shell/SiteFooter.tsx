import Link from "next/link";
import Image from "next/image";
import { getDictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { cx } from "@/lib/cx";
import { withBasePath } from "@/lib/base-path";
import { localePath, type Locale } from "@/lib/locale";
import { NavigationIcon } from "./NavigationIcon";
import { buildNavItems } from "./nav";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const items = buildNavItems(locale, t).filter((item) => item.id !== "home");

  return (
    <footer className="site-footer border-t border-foreground/10 bg-surface-deep/65">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-[1fr_1.2fr] sm:gap-14 lg:grid-cols-[1.1fr_1.5fr] lg:gap-20">
          <div className="flex flex-col gap-5">
            <Link
              href={localePath(locale)}
              className="footer-brand flex items-center gap-3 self-start"
            >
              <span className="grid size-11 place-items-center rounded-xl border border-accent/20 bg-accent/5">
                <Image
                  src={withBasePath("/logo/Futuristic%20White%20Angular%20Monogram.png")}
                  alt=""
                  width={28}
                  height={28}
                  className="size-7 object-contain"
                />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold tracking-[0.28em] text-foreground">
                  AZARK
                </span>
                <span className="text-[0.65rem] tracking-[0.12em] text-foreground/40 uppercase">
                  Systems · AI · Products
                </span>
              </span>
            </Link>
            <p className="max-w-md text-sm leading-7 text-foreground/60">
              {t.footer.tagline}
            </p>
          </div>

          <nav aria-label={t.a11y.footerNav} className="flex flex-col gap-4">
            <h2 className="text-[0.68rem] font-semibold tracking-[0.2em] text-foreground/40 uppercase">
              {t.footer.navHeading}
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 sm:gap-x-8">
              {items.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="footer-nav-link flex min-h-11 items-center gap-2.5 border-b border-foreground/8 text-sm text-foreground/65 hover:text-accent"
                  >
                    <NavigationIcon
                      id={item.id}
                      className="size-4 shrink-0 text-accent/60"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div
          className={cx(
            "mt-10 flex flex-row items-center justify-between gap-3 border-t border-foreground/10 pt-5 text-xs text-foreground/45 sm:mt-14 sm:pt-6",
            locale === "fa" ? "flex-row-reverse" : "flex-row",
          )}
        >
          <a
            href="https://alito.ir/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-foreground/15 bg-[#f0fff8] px-2.5 text-[0.68rem] font-medium text-[#171717] shadow-sm transition-colors hover:bg-white"
          >
            <Image
              src={withBasePath("/Des/Monochrome%20Stencil%20Portrait.png")}
              alt=""
              width={20}
              height={20}
              className="size-5 object-contain"
            />
            <span>design</span>
          </a>
          <a
            href="#main-content"
            className="shrink-0 rounded px-2 py-2 transition-colors hover:text-accent"
          >
            {t.footer.backToTop}
          </a>
        </div>
      </Container>
    </footer>
  );
}
