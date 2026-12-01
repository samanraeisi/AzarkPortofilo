import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";

export function MindsetSection({ t }: { t: Dictionary }) {
  return (
    <SectionShell id="mindset" labelledBy="mindset-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <SectionHeading
            id="mindset-heading"
            eyebrow={t.mindset.eyebrow}
            title={t.mindset.heading}
          />
          <div className="flex flex-col gap-8 lg:pt-14">
            <p className="text-pretty text-base leading-relaxed text-foreground/75 sm:text-[1.0625rem]">
              {t.mindset.body}
            </p>
            <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-foreground/10 bg-foreground/10 sm:grid-cols-3">
              {t.mindset.principles.map((principle) => (
                <li
                  key={principle.title}
                  className="flex flex-col gap-2 bg-background p-5"
                >
                  <span className="text-sm font-semibold text-foreground">
                    {principle.title}
                  </span>
                  <span className="text-[0.8rem] leading-relaxed text-foreground/60">
                    {principle.body}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
