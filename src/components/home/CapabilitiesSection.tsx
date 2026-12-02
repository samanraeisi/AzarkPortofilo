import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import Stepper, { Step } from "@/components/Stepper";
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

        <Stepper
          aria-label={t.capabilities.heading}
          className="mt-12"
          dir={locale === "fa" ? "rtl" : "ltr"}
          orientation="vertical"
          linear
          accentColor="#5be9b7"
          width="100%"
          radius={8}
          backButtonText={t.capabilities.previousStep}
          nextButtonText={t.capabilities.nextStep}
          completeButtonText={t.capabilities.finish}
          stepLabel={t.capabilities.stepLabel}
          completedContent={
            <p className="py-4 text-sm leading-relaxed text-foreground/70">
              {t.capabilities.completed}
            </p>
          }
          footerClassName={
            locale === "fa"
              ? "[&>button:last-child]:ml-0 [&>button>svg]:rotate-180"
              : ""
          }
        >
          {capabilities.map((capability, index) => (
            <Step
              key={capability.id}
              title={capability.title[locale]}
            >
              <div className="grid gap-5 py-3" dir={locale === "fa" ? "rtl" : "ltr"}>
                <h3 className="text-lg font-semibold text-foreground min-[521px]:sr-only">
                  <span aria-hidden="true" className="latin me-3 text-[0.65rem] font-medium tracking-[0.18em] text-accent/65">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {capability.title[locale]}
                </h3>
                <p className="text-sm leading-relaxed text-foreground/70">
                  {capability.description[locale]}
                </p>
                <p className="border-s border-complement/50 ps-4 text-[0.78rem] leading-relaxed text-foreground/50">
                  {capability.problemSolved[locale]}
                </p>
              </div>
            </Step>
          ))}
        </Stepper>

        <p className="mt-6 max-w-2xl text-[0.8rem] leading-relaxed text-foreground/45">
          {t.capabilities.note}
        </p>
      </Container>
    </SectionShell>
  );
}
