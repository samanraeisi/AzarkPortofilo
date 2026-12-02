import Link from "next/link";
import type { Dictionary } from "@/content/locales";
import { ArrowIcon } from "@/components/ui/icons";
import { Badge, Card } from "@/components/ui/Badge";
import { localePath, type Locale } from "@/lib/locale";
import { cx } from "@/lib/cx";
import type { Project } from "@/types/content";
import { ProjectStatus } from "./ProjectStatus";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({
  project,
  locale,
  t,
  featured = false,
}: {
  project: Project;
  locale: Locale;
  t: Dictionary;
  featured?: boolean;
}) {
  const href = localePath(locale, `projects/${project.slug}`);
  const visual = project.evidence[0]?.visual ?? "architecture";

  return (
    <Card
      as="article"
      className={cx(
        "flex h-full flex-col overflow-hidden rounded-[0.5rem] border-foreground/15 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/35",
        featured &&
          "border-accent/25 bg-surface-deep/85 md:grid md:min-h-[29rem] md:grid-cols-[0.92fr_1.08fr]",
      )}
    >
      <div
        className={cx(
          "relative overflow-hidden border-b border-foreground/10",
          featured
            ? "aspect-[16/10] md:aspect-auto md:border-b-0 md:border-e"
            : "aspect-[16/9]",
        )}
      >
        <ProjectVisual variant={visual} />
        {featured ? (
          <Badge
            tone="accent"
            className="absolute top-4 start-4 bg-background/80 backdrop-blur-sm"
          >
            {t.projects.featuredLabel}
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <ProjectStatus
            status={project.status}
            label={t.projects.status[project.status]}
          />
          <span className="text-xs text-foreground/50">
            {project.projectType[locale]}
          </span>
        </div>

        <div className="flex flex-col gap-2">
            <h3
              className={cx(
                "font-semibold tracking-[-0.01em]",
                featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl",
              )}
            >
            <Link
              href={href}
              className="text-foreground transition-colors hover:text-accent"
            >
              {project.name}
            </Link>
          </h3>
          <p className="text-sm text-foreground/55">{project.category[locale]}</p>
        </div>

        <p
          className={cx(
            "text-pretty leading-relaxed text-foreground/70",
            featured ? "text-base sm:text-lg" : "text-sm",
          )}
        >
          {project.summary[locale]}
        </p>

        {project.technologies.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <li key={tech}>
                <Badge tone="muted">{tech}</Badge>
              </li>
            ))}
          </ul>
        ) : null}

        <Link
          href={href}
          className="mt-auto inline-flex items-center gap-2 self-start pt-2 text-sm font-medium text-accent transition-colors hover:text-foreground"
        >
          {t.projects.viewProject}
          <ArrowIcon />
        </Link>
      </div>
    </Card>
  );
}
