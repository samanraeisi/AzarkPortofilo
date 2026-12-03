"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";

export function ThinkDesignBuild({ t }: { t: Dictionary }) {
  const reduceMotion = useReducedMotion();
  const sequenceVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.48 },
    },
  };
  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: reduceMotion ? 0 : 1.15, ease: "easeOut" as const },
    },
  };
  const stepVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.42, ease: "easeOut" as const },
    },
  };

  return (
    <SectionShell id="approach" labelledBy="approach-heading">
      <Container>
        <SectionHeading
          id="approach-heading"
          eyebrow={t.process.eyebrow}
          title={t.process.heading}
          intro={t.process.intro}
        />

        <motion.ol
          className="relative mt-14 grid gap-0 md:grid-cols-3"
          variants={sequenceVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            aria-hidden="true"
            className="absolute top-5 start-0 hidden h-px w-full origin-left bg-gradient-to-r from-accent/60 via-accent/35 to-foreground/15 rtl:origin-right md:block"
            variants={lineVariants}
          />
          {t.process.steps.map((step, index) => (
            <motion.li
              key={step.index}
              className="group relative border-t border-foreground/15 py-7 md:border-t-0 md:px-6 md:py-0 md:pe-8"
              variants={stepVariants}
            >
              <span className="relative mb-6 grid size-10 place-items-center rounded-full border border-accent/35 bg-background text-[0.65rem] font-medium text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-background">
                {step.index}
              </span>
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-foreground/65">
                {step.body}
              </p>
              {index < t.process.steps.length - 1 ? (
                <span aria-hidden="true" className="absolute top-5 end-0 hidden size-1.5 rounded-full bg-accent/70 md:block" />
              ) : null}
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </SectionShell>
  );
}
