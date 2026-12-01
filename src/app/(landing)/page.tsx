import Link from "next/link";
import { getDictionary } from "@/content/locales";
import { ArrowIcon } from "@/components/ui/icons";

export default function LandingPage() {
  const en = getDictionary("en");
  const fa = getDictionary("fa");

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute inset-x-0 -top-40 h-[30rem] opacity-40"
      />

      <div className="container-page relative flex flex-1 flex-col justify-center py-16">
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-10">
          <div className="flex flex-col gap-5">
            <p className="flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.28em] text-accent uppercase">
              <span aria-hidden="true" className="h-px w-7 bg-accent/60" />
              AZARK
            </p>
            <h1 className="text-balance text-[clamp(2rem,6vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-foreground">
              {en.landing.heading}
            </h1>
            <p className="text-sm leading-relaxed text-foreground/60">
              {en.landing.intro}
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            <li>
              <Link
                href="/fa"
                lang="fa"
                dir="rtl"
                hrefLang="fa"
                className="group flex h-full flex-col gap-2 rounded-[var(--radius-card)] border border-foreground/12 bg-surface-deep/40 p-6 transition-colors hover:border-accent/50"
              >
                <span className="text-2xl font-semibold text-foreground">
                  {fa.landing.faLabel}
                </span>
                <span className="text-xs text-foreground/50">
                  {fa.landing.faHint}
                </span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
                  {fa.hero.primaryCta}
                  <ArrowIcon />
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/en"
                lang="en"
                dir="ltr"
                hrefLang="en"
                className="group flex h-full flex-col gap-2 rounded-[var(--radius-card)] border border-foreground/12 bg-surface-deep/40 p-6 transition-colors hover:border-accent/50"
              >
                <span className="text-2xl font-semibold text-foreground">
                  {en.landing.enLabel}
                </span>
                <span className="text-xs text-foreground/50">
                  {en.landing.enHint}
                </span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent">
                  {en.hero.primaryCta}
                  <ArrowIcon />
                </span>
              </Link>
            </li>
          </ul>

          <p className="text-[0.7rem] tracking-[0.22em] text-foreground/30 uppercase">
            {en.landing.note}
          </p>
        </div>
      </div>
    </div>
  );
}
