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

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {capabilities.map((capability, index) => (
            <li
              key={capability.id}
              className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-foreground/10 bg-surface-deep/40 p-6 transition-colors hover:border-foreground/20"
            >
              <span className="latin text-[0.7rem] font-medium tracking-[0.2em] text-foreground/35">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold text-foreground">
                {capability.title[locale]}
              </h3>
              <p className="text-sm leading-relaxed text-foreground/70">
                {capability.description[locale]}
              </p>
              <p className="mt-auto border-t border-foreground/10 pt-3 text-[0.8rem] leading-relaxed text-foreground/50">
                {capability.problemSolved[locale]}
              </p>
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
