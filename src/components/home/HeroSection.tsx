import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/icons";
import {
  TypingText,
  TypingTextCursor,
} from "@animate-ui/react/primitives/texts/typing";
import { localeAnchor, type Locale } from "@/lib/locale";
import { HeroVisual } from "./HeroVisual";

export function HeroSection({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute inset-x-0 -top-40 h-[34rem] opacity-25"
      />
      <Container className="relative grid min-w-0 gap-10 pt-10 pb-14 sm:pt-20 sm:pb-20 lg:grid-cols-[1.12fr_0.88fr] lg:items-end lg:gap-12 lg:pt-20 lg:pb-24">
        <div className="flex min-w-0 w-full max-w-[42rem] flex-col gap-6 sm:border-s sm:border-accent/25 sm:ps-7 lg:ps-8">
          <p className="flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.24em] text-complement uppercase">
            <span aria-hidden="true" className="h-px w-7 bg-complement/70" />
            {t.hero.eyebrow}
          </p>

          <h1 className="w-full max-w-full text-balance break-words text-[clamp(2.15rem,8.5vw,5rem)] leading-[1.12] font-semibold tracking-[-0.025em] text-foreground rtl:text-right ltr:text-left sm:text-[clamp(3rem,6vw,5rem)] sm:leading-[1.02]">
            <span className="mb-4 block text-[0.68rem] font-medium tracking-[0.44em] text-foreground/45 uppercase">
              AZARK
            </span>
            <TypingText
              text={t.hero.tagline}
              duration={65}
              delay={250}
              inView
              className="block min-h-[2.24em] whitespace-pre-line sm:min-h-[2.04em]"
            >
              <TypingTextCursor
                style={{
                  height: "0.85em",
                  width: "2px",
                  transform: "translateY(0.08em)",
                  backgroundColor: "var(--color-accent)",
                }}
              />
            </TypingText>
          </h1>

          <p className="w-full max-w-xl text-pretty text-[0.82rem] leading-relaxed font-medium text-accent/90 rtl:text-right ltr:text-left sm:text-base">
            {t.hero.role}
          </p>

          <p className="w-full max-w-xl text-pretty text-sm leading-[1.85] text-foreground/70 rtl:text-right ltr:text-left sm:text-[1.0625rem]">
            {t.hero.intro}
          </p>

          <div className="mt-1 flex w-full flex-col gap-3 sm:mt-2 sm:flex-row sm:items-center">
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
