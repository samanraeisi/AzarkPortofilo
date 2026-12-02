import Image from "next/image";
import type { Dictionary } from "@/content/locales";
import { Badge } from "@/components/ui/Badge";
import type { Locale } from "@/lib/locale";
import type { EvidenceItem } from "@/types/content";
import { withBasePath } from "@/lib/base-path";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectEvidenceGallery({
  items,
  locale,
  t,
}: {
  items: EvidenceItem[];
  locale: Locale;
  t: Dictionary;
}) {
  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="overflow-hidden rounded-[var(--radius-card)] border border-foreground/10 bg-surface-deep/40"
          >
            <div className="relative aspect-[16/10] border-b border-foreground/10">
              {item.asset ? (
                <Image
                  src={withBasePath(item.asset.src)}
                  alt={item.asset.alt[locale]}
                  fill
                  sizes="(min-width: 768px) 45vw, 90vw"
                  className="object-cover"
                />
              ) : (
                <ProjectVisual variant={item.visual} />
              )}
            </div>
            <div className="flex flex-col gap-2 p-5">
              {item.kind === "conceptual" ? (
                <Badge tone="muted">{t.projects.detail.conceptual}</Badge>
              ) : null}
              <h3 className="text-sm font-semibold text-foreground">
                {item.title[locale]}
              </h3>
              <p className="text-[0.8rem] leading-relaxed text-foreground/55">
                {item.caption[locale]}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="max-w-xl text-[0.78rem] leading-relaxed text-foreground/45">
        {t.projects.detail.conceptualNote}
      </p>
    </div>
  );
}
