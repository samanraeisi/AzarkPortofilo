import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";

export function ThinkDesignBuild({ t }: { t: Dictionary }) {
  return (
    <SectionShell id="approach" labelledBy="approach-heading">
      <Container>
        <SectionHeading
          id="approach-heading"
          eyebrow={t.process.eyebrow}
          title={t.process.heading}
          intro={t.process.intro}
        />

        <ol className="mt-12 grid gap-5 md:grid-cols-3 md:gap-4">
          {t.process.steps.map((step) => (
            <li
              key={step.index}
              className="group relative flex flex-col gap-4 overflow-hidden rounded-[var(--radius-card)] border border-foreground/10 bg-surface-deep/50 p-6 transition-colors hover:border-accent/30"
            >
              <span
                aria-hidden="true"
                className="absolute -top-6 end-4 text-[5rem] leading-none font-semibold text-foreground/[0.045]"
              >
                {step.index}
              </span>
              <span className="text-[0.7rem] font-medium tracking-[0.24em] text-accent/80 uppercase">
                {step.index}
              </span>
              <h3 className="text-xl font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="text-pretty text-sm leading-relaxed text-foreground/70">
                {step.body}
              </p>
              <span
                aria-hidden="true"
                className="mt-auto h-px w-full bg-gradient-to-r from-accent/40 via-accent/10 to-transparent"
              />
            </li>
          ))}
        </ol>
      </Container>
    </SectionShell>
  );
}
