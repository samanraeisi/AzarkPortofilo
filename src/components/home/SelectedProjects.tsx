import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";
import { ProjectMorphSlider } from "@/components/home/ProjectMorphSlider";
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
    <SectionShell id="projects" labelledBy="projects-heading" tone="band">
      <Container>
        <SectionHeading
          id="projects-heading"
          eyebrow={t.projects.eyebrow}
          title={t.projects.heading}
          intro={t.projects.intro}
        />

        <div className="mt-12">
          <ProjectMorphSlider locale={locale} projects={projects} t={t} />
        </div>
      </Container>
    </SectionShell>
  );
}
