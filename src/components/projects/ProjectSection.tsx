import type { ReactNode } from "react";

/**
 * One reusable case-study block. Sections are only rendered by the page when
 * real, publishable content exists for them.
 */
export function ProjectSection({
  id,
  title,
  note,
  children,
}: {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className="grid gap-4 border-t border-foreground/10 py-10 first:border-t-0 first:pt-0 md:grid-cols-[0.36fr_1fr] md:gap-10"
    >
      <h2
        id={headingId}
        className="text-[0.72rem] font-medium tracking-[0.2em] text-accent/80 uppercase md:pt-1"
      >
        {title}
      </h2>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 text-pretty text-[0.95rem] leading-relaxed text-foreground/75">
          {children}
        </div>
        {note ? (
          <p className="max-w-xl text-[0.78rem] leading-relaxed text-foreground/45">
            {note}
          </p>
        ) : null}
      </div>
    </section>
  );
}
