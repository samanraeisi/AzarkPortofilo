import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/icons";
import type { Profile } from "@/types/content";

export function CollaborationSection({
  t,
  profile,
}: {
  t: Dictionary;
  profile: Profile;
}) {
  const hasEmail = typeof profile.email === "string" && profile.email.length > 0;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-foreground/10 py-16 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute inset-x-0 bottom-0 h-72 opacity-40"
      />
      <Container className="relative">
        <div className="grid gap-10 rounded-[var(--radius-card)] border border-foreground/10 bg-surface-deep/50 p-7 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:p-12">
          <div className="flex flex-col gap-5">
            <p className="flex items-center gap-3 text-[0.7rem] font-medium tracking-[0.24em] text-accent uppercase">
              <span aria-hidden="true" className="h-px w-7 bg-accent/60" />
              {t.contact.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="text-balance text-2xl leading-[1.2] font-semibold tracking-[-0.02em] text-foreground sm:text-3xl lg:text-[2.4rem]"
            >
              {t.contact.heading}
            </h2>
            <p className="max-w-xl text-pretty text-sm leading-relaxed text-foreground/70 sm:text-base">
              {t.contact.body}
            </p>
          </div>

          <div className="flex flex-col gap-4 rounded-[calc(var(--radius-card)-0.35rem)] border border-foreground/10 bg-background/60 p-6">
            {hasEmail ? (
              <>
                <p className="text-[0.7rem] font-medium tracking-[0.2em] text-foreground/45 uppercase">
                  {t.contact.emailLabel}
                </p>
                <ButtonLink href={`mailto:${profile.email}`} size="lg">
                  {t.contact.cta}
                  <ArrowIcon />
                </ButtonLink>
                <p className="text-[0.75rem] leading-relaxed text-foreground/45">
                  {t.contact.responseNote}
                </p>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold text-foreground">
                  {t.contact.pendingTitle}
                </p>
                <p className="text-[0.8rem] leading-relaxed text-foreground/55">
                  {t.contact.pendingBody}
                </p>
                <p className="mt-1 border-t border-foreground/10 pt-3 text-[0.72rem] leading-relaxed text-foreground/35">
                  {t.contact.responseNote}
                </p>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
