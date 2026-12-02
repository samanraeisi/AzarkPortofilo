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
      <Container className="relative py-8 sm:py-12 lg:py-16">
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

        <div className="mt-8 grid gap-8 border-t border-foreground/10 pt-8 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,0.48fr)] lg:gap-14 lg:pt-10">
          <div className="flex flex-col gap-5">
            <ProjectStatus
              status={project.status}
              label={t.projects.status[project.status]}
            />

            <h1 className="max-w-4xl text-balance text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-foreground">
              {project.name}
            </h1>

            <p className="max-w-3xl text-pretty text-base leading-relaxed text-foreground/70 sm:text-lg">
              {project.summary[locale]}
            </p>
          </div>

          <aside className="flex flex-col justify-center gap-5 border-s border-accent/35 ps-5 sm:ps-7 lg:min-h-44">
            <p className="text-sm font-medium leading-relaxed text-foreground/85 sm:text-base">
              {project.projectType[locale]}
            </p>
            <p className="border-t border-foreground/10 pt-4 text-xs leading-relaxed text-foreground/50 sm:text-sm">
              {project.category[locale]}
            </p>
          </aside>
        </div>
      </Container>
    </header>
  );
}
