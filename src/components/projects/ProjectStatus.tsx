import type { ProjectStatusKind } from "@/types/content";
import { cx } from "@/lib/cx";

const tones: Record<ProjectStatusKind, string> = {
  rnd: "border-accent/40 bg-accent/10 text-accent",
  "in-development": "border-foreground/25 bg-foreground/5 text-foreground/85",
  legacy: "border-foreground/15 bg-transparent text-foreground/60",
  live: "border-accent/40 bg-accent/10 text-accent",
  concept: "border-foreground/15 bg-transparent text-foreground/60",
};

const dots: Record<ProjectStatusKind, string> = {
  rnd: "bg-accent",
  "in-development": "bg-foreground/70",
  legacy: "bg-foreground/40",
  live: "bg-accent",
  concept: "bg-foreground/40",
};

/** Status is always conveyed as text; colour is only a secondary cue. */
export function ProjectStatus({
  status,
  label,
  className,
}: {
  status: ProjectStatusKind;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[0.7rem] font-medium",
        tones[status],
        className,
      )}
    >
      <span aria-hidden="true" className={cx("size-1.5 rounded-full", dots[status])} />
      {label}
    </span>
  );
}
