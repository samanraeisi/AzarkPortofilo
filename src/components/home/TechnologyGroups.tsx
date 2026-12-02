import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";

export function TechnologyGroups({ t }: { t: Dictionary }) {
  return (
    <SectionShell id="technologies" labelledBy="technologies-heading" tone="band">
      <Container>
        <SectionHeading
          id="technologies-heading"
          eyebrow={t.technologies.eyebrow}
          title={t.technologies.heading}
          intro={t.technologies.intro}
        />

        <div className="mt-12 border-t border-foreground/15">
          {t.technologies.groups.map((group, index) => (
            <div
              key={group.title}
              className="grid gap-4 border-b border-foreground/10 py-7 md:grid-cols-[3.5rem_0.75fr_1fr] md:items-start md:gap-6"
            >
              <span className="latin text-[0.65rem] font-medium tracking-[0.18em] text-accent/65">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-sm font-semibold tracking-[0.02em] text-foreground">
                  {group.title}
                </h3>
                <p className="text-[0.8rem] leading-relaxed text-foreground/55">
                  {group.description}
                </p>
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-[0.78rem] font-medium text-foreground/75 after:mx-2.5 after:text-accent/25 after:content-['/'] last:after:content-none"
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
