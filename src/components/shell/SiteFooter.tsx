import Link from "next/link";
import Image from "next/image";
import { getDictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { cx } from "@/lib/cx";
import { withBasePath } from "@/lib/base-path";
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
              <Image
                src={withBasePath("/logo/Futuristic%20White%20Angular%20Monogram.png")}
                alt=""
                width={28}
                height={28}
                className="size-7 object-contain"
              />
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

        <div
          className={cx(
            "mt-12 flex flex-row items-center justify-between gap-2 border-t border-foreground/10 pt-6 text-xs text-foreground/45",
            locale === "fa" ? "flex-row-reverse" : "flex-row",
          )}
        >
          <a
            href="https://alito.ir/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-7 items-center gap-1.5 rounded border border-foreground/15 bg-[#f0fff8] px-2 text-[0.68rem] font-medium text-[#171717] shadow-sm transition-colors hover:bg-white"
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
            className="shrink-0 transition-colors hover:text-accent"
          >
            {t.footer.backToTop}
          </a>
        </div>
      </Container>
    </footer>
  );
}
