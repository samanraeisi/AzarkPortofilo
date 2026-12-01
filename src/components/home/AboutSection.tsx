import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";

export function AboutSection({ t }: { t: Dictionary }) {
  return (
    <SectionShell id="about" labelledBy="about-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <SectionHeading
            id="about-heading"
            eyebrow={t.about.eyebrow}
            title={t.about.heading}
          />

          <div className="flex flex-col gap-8 lg:pt-14">
            <p className="text-pretty text-base leading-relaxed text-foreground/75 sm:text-[1.0625rem]">
              {t.about.body}
            </p>

            <ol className="flex flex-col divide-y divide-foreground/10 border-y border-foreground/10">
              {t.about.principles.map((principle, index) => (
                <li
                  key={principle.title}
                  className="flex gap-4 py-4 first:pt-5 last:pb-5"
                >
                  <span
                    aria-hidden="true"
                    className="latin pt-0.5 text-[0.7rem] tracking-[0.16em] text-accent/60"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-sm font-semibold text-foreground">
                      {principle.title}
                    </h3>
                    <p className="text-[0.85rem] leading-relaxed text-foreground/60">
                      {principle.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
