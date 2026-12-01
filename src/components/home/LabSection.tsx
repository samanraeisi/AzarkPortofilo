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
            <ul className="border-y border-foreground/15">
              {experiments.map((experiment, index) => (
                <li
                  key={experiment.id}
                  className="grid gap-3 border-b border-foreground/10 py-7 last:border-b-0 sm:grid-cols-[3.5rem_0.8fr_1fr] sm:items-start sm:gap-6"
                >
                  <span className="latin text-[0.65rem] font-medium tracking-[0.18em] text-accent/65">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-3">
                    <span className="text-[0.65rem] font-medium tracking-[0.16em] text-accent/80 uppercase">
                      {t.lab.status[experiment.status]}
                    </span>
                    <h3 className="text-lg font-semibold text-foreground">
                      {experiment.name}
                    </h3>
                  </div>
                  <div className="grid gap-3">
                    <p className="text-sm leading-relaxed text-foreground/70">
                      {experiment.exploration[locale]}
                    </p>
                    <p className="text-[0.78rem] leading-relaxed text-foreground/45">
                      {t.lab.relevanceLabel}: {experiment.relevance[locale]}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </SectionShell>
  );
}
