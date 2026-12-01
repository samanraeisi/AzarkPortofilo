import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import type { Locale } from "@/lib/locale";
import type { Project } from "@/types/content";

export function SelectedProjects({
  locale,
  t,
  projects,
}: {
  locale: Locale;
  t: Dictionary;
  projects: Project[];
}) {
  return (
    <SectionShell id="projects" labelledBy="projects-heading">
      <Container>
        <SectionHeading
          id="projects-heading"
          eyebrow={t.projects.eyebrow}
          title={t.projects.heading}
          intro={t.projects.intro}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              t={t}
              featured={project.featured}
            />
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
