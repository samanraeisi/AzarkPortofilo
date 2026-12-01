import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

type Tone = "neutral" | "accent" | "muted";

const tones: Record<Tone, string> = {
  neutral: "border-foreground/20 bg-foreground/5 text-foreground/85",
  accent: "border-accent/40 bg-accent/10 text-accent",
  muted: "border-foreground/15 bg-transparent text-foreground/65",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.7rem] font-medium tracking-[0.04em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={cx(
        "rounded-[var(--radius-card)] border border-foreground/10 bg-surface-deep/60",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
