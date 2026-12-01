import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";

export function TechnologyGroups({ t }: { t: Dictionary }) {
  return (
    <SectionShell id="technologies" labelledBy="technologies-heading">
      <Container>
        <SectionHeading
          id="technologies-heading"
          eyebrow={t.technologies.eyebrow}
          title={t.technologies.heading}
          intro={t.technologies.intro}
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {t.technologies.groups.map((group) => (
            <div
              key={group.title}
              className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-foreground/10 bg-background p-6"
            >
              <h3 className="text-sm font-semibold tracking-[0.02em] text-foreground">
                {group.title}
              </h3>
              <p className="text-[0.8rem] leading-relaxed text-foreground/55">
                {group.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-foreground/12 bg-foreground/[0.04] px-2 py-1 text-[0.72rem] text-foreground/70"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-2xl text-[0.8rem] leading-relaxed text-foreground/45">
          {t.technologies.note}
        </p>
      </Container>
    </SectionShell>
  );
}
