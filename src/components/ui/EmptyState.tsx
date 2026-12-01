import { cx } from "@/lib/cx";

/** Deliberate, designed empty state — never a placeholder card. */
export function EmptyState({
  title,
  body,
  className,
}: {
  title: string;
  body: string;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "relative overflow-hidden rounded-[var(--radius-card)] border border-dashed border-foreground/15 bg-surface-deep/30 p-7 sm:p-10",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-20 -top-20 size-52 rounded-full border border-accent/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-10 -top-10 size-28 rounded-full border border-accent/10"
      />
      <div className="relative flex flex-col gap-3">
        <span
          aria-hidden="true"
          className="mb-1 h-px w-10 bg-accent/50"
        />
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="max-w-xl text-pretty text-sm leading-relaxed text-foreground/60">
          {body}
        </p>
      </div>
    </div>
  );
}
