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
      className="grid gap-5 border-t border-foreground/10 py-10 first:border-t-0 first:pt-0 md:grid-cols-[minmax(12rem,0.42fr)_minmax(0,1fr)] md:gap-12"
    >
      <h2
        id={headingId}
        className="flex items-start gap-3 text-sm font-semibold leading-relaxed text-accent md:pt-1"
      >
        <span aria-hidden="true" className="mt-[0.65em] h-px w-5 shrink-0 bg-accent/65" />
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
