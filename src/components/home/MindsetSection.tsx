import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
          <div className="flex flex-col lg:pt-0">
            <p className="max-w-xl border-b border-foreground/10 py-7 text-pretty text-base leading-[1.9] text-foreground/75 sm:text-[1.0625rem]">
              {t.mindset.body}
            </p>
            <Accordion className="border-t border-foreground/15">
              {t.mindset.principles.map((principle, index) => (
                <AccordionItem
                  key={principle.title}
                  value={String(index + 1)}
                  className="border-foreground/10"
                >
                  <AccordionTrigger className="rounded-none px-0 py-5 text-left hover:no-underline">
                    <span className="grid grid-cols-[2.25rem_1fr] items-center gap-4">
                      <span className="latin text-[0.65rem] font-medium tracking-[0.16em] text-accent/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-semibold text-foreground">
                        {principle.title}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pl-10 pb-5 text-[0.8rem] leading-relaxed text-foreground/60">
                    <span className="block max-w-lg">
                      {principle.body}
                    </span>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
