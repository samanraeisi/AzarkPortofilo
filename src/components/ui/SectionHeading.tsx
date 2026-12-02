import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "start",
  className,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div
      className={cx(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <p className="flex items-center gap-2.5 text-[0.7rem] font-medium tracking-[0.24em] text-accent uppercase">
        <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="max-w-3xl text-balance text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-foreground sm:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </h2>
      {intro ? (
        <p className="max-w-2xl text-pretty text-base leading-relaxed text-foreground/70 sm:text-[1.0625rem]">
          {intro}
        </p>
      ) : null}
    </div>
  );
}

export function SectionShell({
  id,
  labelledBy,
  children,
  className,
  bordered = true,
  tone = "plain",
}: {
  id: string;
  labelledBy?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
  tone?: "plain" | "band";
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx(
        "py-16 sm:py-24 lg:py-28",
        bordered && "border-t border-foreground/10",
        tone === "band" && "bg-surface-deep/45",
        className,
      )}
    >
      {children}
    </section>
  );
}
