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

        <ol className="relative mt-14 grid gap-0 md:grid-cols-3">
          <span aria-hidden="true" className="absolute top-5 start-0 hidden h-px w-full bg-gradient-to-r from-accent/50 via-foreground/15 to-foreground/15 md:block" />
          {t.process.steps.map((step, index) => (
            <li
              key={step.index}
              className="group relative border-t border-foreground/15 py-7 md:border-t-0 md:px-6 md:py-0 md:pe-8"
            >
              <span className="relative mb-6 grid size-10 place-items-center rounded-full border border-accent/35 bg-background text-[0.65rem] font-medium text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-background">
                {step.index}
              </span>
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-foreground/65">
                {step.body}
              </p>
              {index < t.process.steps.length - 1 ? (
                <span aria-hidden="true" className="absolute top-5 end-0 hidden size-1.5 rounded-full bg-accent/70 md:block" />
              ) : null}
            </li>
          ))}
        </ol>
      </Container>
    </SectionShell>
  );
}
