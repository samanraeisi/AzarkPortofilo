import Link from "next/link";
import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { localeAnchor, localePath, type Locale } from "@/lib/locale";
import type { Project } from "@/types/content";
import { ProjectStatus } from "./ProjectStatus";

export function ProjectHero({
  project,
  locale,
  t,
}: {
  project: Project;
  locale: Locale;
  t: Dictionary;
}) {
  const d = t.projects.detail;

  return (
    <header className="relative overflow-hidden border-b border-foreground/10">
      <div
        aria-hidden="true"
        className="ambient-glow pointer-events-none absolute inset-x-0 -top-32 h-80 opacity-35"
      />
      <Container className="relative py-10 sm:py-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-foreground/50">
            <li>
              <Link
                href={localePath(locale)}
                className="transition-colors hover:text-accent"
              >
                {d.breadcrumbHome}
              </Link>
            </li>
            <li aria-hidden="true" className="text-foreground/25">
              /
            </li>
            <li>
              <Link
                href={localeAnchor(locale, "projects")}
                className="transition-colors hover:text-accent"
              >
                {d.breadcrumbProjects}
              </Link>
            </li>
            <li aria-hidden="true" className="text-foreground/25">
              /
            </li>
            <li aria-current="page" className="text-foreground/75">
              {project.name}
            </li>
          </ol>
        </nav>

        <div className="mt-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <ProjectStatus
              status={project.status}
              label={t.projects.status[project.status]}
            />
            <span className="text-xs text-foreground/50">
              {project.projectType[locale]}
            </span>
          </div>

          <h1 className="text-balance text-[clamp(2rem,4.6vw,3.25rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-foreground">
            {project.name}
          </h1>

          <p className="max-w-2xl text-pretty text-base leading-relaxed text-foreground/70 sm:text-[1.0625rem]">
            {project.summary[locale]}
          </p>

          <p className="text-[0.8rem] tracking-[0.02em] text-foreground/45">
            {project.category[locale]}
          </p>
        </div>
      </Container>
    </header>
  );
}
