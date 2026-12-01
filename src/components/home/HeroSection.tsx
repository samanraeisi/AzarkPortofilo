import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/icons";
import { localeAnchor, type Locale } from "@/lib/locale";
import { HeroVisual } from "./HeroVisual";

export function HeroSection({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute inset-x-0 -top-40 h-[34rem] opacity-40"
      />
      <Container className="relative grid gap-12 pt-14 pb-16 sm:pt-20 sm:pb-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:pt-24 lg:pb-28">
        <div className="hero-reveal flex flex-col gap-6">
          <p className="flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.24em] text-accent uppercase">
            <span aria-hidden="true" className="h-px w-7 bg-accent/60" />
            {t.hero.eyebrow}
          </p>

          <h1 className="text-balance text-[clamp(2.35rem,6.4vw,4.35rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-foreground">
            <span className="mb-3 block text-[0.72rem] font-medium tracking-[0.46em] text-foreground/50 uppercase">
              AZARK
            </span>
            {t.hero.tagline}
          </h1>

          <p className="text-pretty text-[0.95rem] leading-relaxed font-medium text-accent/90 sm:text-base">
            {t.hero.role}
          </p>

          <p className="max-w-xl text-pretty text-base leading-relaxed text-foreground/70 sm:text-[1.0625rem]">
            {t.hero.intro}
          </p>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink
              href={localeAnchor(locale, "projects")}
              size="lg"
              className="w-full sm:w-auto"
            >
              {t.hero.primaryCta}
              <ArrowIcon />
            </ButtonLink>
            <ButtonLink
              href={localeAnchor(locale, "contact")}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              {t.hero.secondaryCta}
            </ButtonLink>
          </div>

          <p className="mt-2 text-[0.7rem] tracking-[0.2em] text-foreground/35 uppercase">
            {t.hero.note}
          </p>
        </div>

        <div>
          <HeroVisual label={t.a11y.heroVisual} />
        </div>
      </Container>
    </section>
  );
}
