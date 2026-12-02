import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";

export function MindsetSection({ t }: { t: Dictionary }) {
  return (
    <SectionShell id="mindset" labelledBy="mindset-heading" tone="band">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <SectionHeading
            id="mindset-heading"
            eyebrow={t.mindset.eyebrow}
            title={t.mindset.heading}
          />
          <div className="flex flex-col border-t border-foreground/15 lg:pt-0">
            <p className="max-w-xl border-b border-foreground/10 py-7 text-pretty text-base leading-[1.9] text-foreground/75 sm:text-[1.0625rem]">
              {t.mindset.body}
            </p>
            <ol className="divide-y divide-foreground/10">
              {t.mindset.principles.map((principle, index) => (
                <li
                  key={principle.title}
                  className="grid grid-cols-[2.25rem_1fr] gap-4 py-5"
                >
                  <span className="latin pt-0.5 text-[0.65rem] font-medium tracking-[0.16em] text-accent/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-foreground">
                      {principle.title}
                    </span>
                    <span className="max-w-lg text-[0.8rem] leading-relaxed text-foreground/60">
                      {principle.body}
                    </span>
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
