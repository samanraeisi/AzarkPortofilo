import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";
import type { Locale } from "@/lib/locale";
import type { Capability } from "@/types/content";

export function CapabilitiesSection({
  locale,
  t,
  capabilities,
}: {
  locale: Locale;
  t: Dictionary;
  capabilities: Capability[];
}) {
  return (
    <SectionShell id="capabilities" labelledBy="capabilities-heading">
      <Container>
        <SectionHeading
          id="capabilities-heading"
          eyebrow={t.capabilities.eyebrow}
          title={t.capabilities.heading}
          intro={t.capabilities.intro}
        />

        <ul className="mt-12 border-y border-foreground/15">
          {capabilities.map((capability, index) => (
            <li
              key={capability.id}
              className="grid gap-3 border-b border-foreground/10 py-7 last:border-b-0 sm:grid-cols-[3.5rem_minmax(12rem,0.7fr)_1fr] sm:items-start sm:gap-6"
            >
              <span className="latin text-[0.65rem] font-medium tracking-[0.18em] text-accent/65">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold text-foreground">
                {capability.title[locale]}
              </h3>
              <div className="grid gap-2">
                <p className="text-sm leading-relaxed text-foreground/70">
                  {capability.description[locale]}
                </p>
                <p className="text-[0.78rem] leading-relaxed text-foreground/45">
                  {capability.problemSolved[locale]}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-2xl text-[0.8rem] leading-relaxed text-foreground/45">
          {t.capabilities.note}
        </p>
      </Container>
    </SectionShell>
  );
}
