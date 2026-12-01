import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";
import type { Locale } from "@/lib/locale";
import type { Experiment } from "@/types/content";

export function LabSection({
  locale,
  t,
  experiments,
}: {
  locale: Locale;
  t: Dictionary;
  experiments: Experiment[];
}) {
  return (
    <SectionShell id="lab" labelledBy="lab-heading">
      <Container>
        <SectionHeading
          id="lab-heading"
          eyebrow={t.lab.eyebrow}
          title={t.lab.heading}
          intro={t.lab.intro}
        />

        <div className="mt-10">
          {experiments.length === 0 ? (
            <EmptyState title={t.lab.emptyTitle} body={t.lab.emptyBody} />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {experiments.map((experiment) => (
                <li
                  key={experiment.id}
                  className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-foreground/10 bg-surface-deep/40 p-6"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[0.7rem] font-medium tracking-[0.16em] text-accent/80 uppercase">
                      {t.lab.status[experiment.status]}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {experiment.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground/70">
                    {experiment.exploration[locale]}
                  </p>
                  <p className="mt-auto border-t border-foreground/10 pt-3 text-[0.8rem] leading-relaxed text-foreground/50">
                    {t.lab.relevanceLabel}: {experiment.relevance[locale]}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </SectionShell>
  );
}
