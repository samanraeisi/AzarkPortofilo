import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { ArrowIcon } from "@/components/ui/icons";
import { ProjectEvidenceGallery } from "@/components/projects/ProjectEvidenceGallery";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectSection } from "@/components/projects/ProjectSection";
import { getProject, getProjects, getRelatedProjects } from "@/lib/content";
import { LOCALES, isLocale, localePath, type Locale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    getProjects().map((project) => ({ locale, slug: project.slug })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const project = getProject(slug);
  if (!project) notFound();

  return buildPageMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title: `${project.name} — AZARK`,
    description: project.summary[locale],
  });
}

export default async function ProjectPage({ params }: PageParams) {
  const { locale: requested, slug } = await params;
  if (!isLocale(requested)) notFound();

  const locale: Locale = requested;
  const project = getProject(slug);
  if (!project) notFound();

  const t = getDictionary(locale);
  const d = t.projects.detail;
  const related = getRelatedProjects(project.slug);

  return (
    <article>
      <ProjectHero project={project} locale={locale} t={t} />

      <Container className="py-12 sm:py-16">
        <div className="max-w-4xl">
          <ProjectSection id="overview" title={d.overview}>
            <p>{project.summary[locale]}</p>
            <p className="text-sm text-foreground/55">
              {project.projectType[locale]}
            </p>
          </ProjectSection>

          {project.problem ? (
            <ProjectSection id="problem" title={d.problem}>
              <p>{project.problem[locale]}</p>
            </ProjectSection>
          ) : null}

          {project.vision ? (
            <ProjectSection id="vision" title={d.vision}>
              <p>{project.vision[locale]}</p>
            </ProjectSection>
          ) : null}

          {project.approach ? (
            <ProjectSection id="approach" title={d.approach}>
              <p>{project.approach[locale]}</p>
            </ProjectSection>
          ) : null}

          {project.workflow ? (
            <ProjectSection
              id="workflow"
              title={project.workflow.title[locale]}
              note={d.workflowNote}
            >
              <ol className="flex flex-col gap-2.5">
                {project.workflow.steps[locale].map((step, index) => (
                  <li key={step} className="flex items-baseline gap-3">
                    <span
                      aria-hidden="true"
                      className="latin text-[0.7rem] tracking-[0.12em] text-accent/60"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.95rem] text-foreground/75">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </ProjectSection>
          ) : null}

          {project.architecture ? (
            <ProjectSection
              id="architecture"
              title={project.architecture.title[locale]}
              note={d.architectureNote}
            >
              <p className="latin inline-flex w-fit rounded-md border border-accent/25 bg-accent/5 px-3 py-1.5 text-[0.72rem] tracking-[0.06em] text-accent/90">
                {project.architecture.sequence}
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.architecture.areas[locale].map((area, index) => (
                  <li
                    key={area}
                    className="flex items-center gap-3 rounded-lg border border-foreground/10 bg-surface-deep/40 px-3.5 py-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="latin text-[0.68rem] tracking-[0.1em] text-foreground/35"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.85rem] text-foreground/75">
                      {area}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-[0.8rem] leading-relaxed text-foreground/45">
                {project.architecture.caption[locale]}
              </p>
            </ProjectSection>
          ) : null}

          {project.role ? (
            <ProjectSection id="role" title={d.role}>
              <p>{project.role[locale]}</p>
            </ProjectSection>
          ) : null}

          <ProjectSection id="stack" title={d.stack} note={project.stackNote[locale]}>
            {project.technologies.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-foreground/12 bg-foreground/[0.04] px-2.5 py-1 text-[0.78rem] text-foreground/70"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[0.85rem] text-foreground/45">
                {project.stackNote[locale]}
              </p>
            )}
          </ProjectSection>

          {project.evidence.length > 0 ? (
            <ProjectSection id="evidence" title={d.evidence}>
              <ProjectEvidenceGallery
                items={project.evidence}
                locale={locale}
                t={t}
              />
            </ProjectSection>
          ) : null}

          <ProjectSection id="status" title={d.status}>
            <p>{project.statusNote[locale]}</p>
          </ProjectSection>

          {project.challenges ? (
            <ProjectSection id="challenges" title={d.challenges}>
              <p>{project.challenges[locale]}</p>
            </ProjectSection>
          ) : null}

          {project.links.length > 0 ? (
            <ProjectSection id="links" title={d.links}>
              <ul className="flex flex-col gap-2">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-accent hover:text-foreground"
                    >
                      {link.label[locale]}
                      <ArrowIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </ProjectSection>
          ) : null}

          <div className="flex flex-col gap-5 border-t border-foreground/10 pt-8">
            <Link
              href={`${localePath(locale)}#projects`}
              className="inline-flex items-center gap-2 self-start text-sm text-foreground/60 transition-colors hover:text-accent"
            >
              <ArrowIcon className="rotate-180 rtl:rotate-0" />
              {d.back}
            </Link>

            {related.length > 0 ? (
              <div className="flex flex-col gap-3">
                <h2 className="text-[0.72rem] font-medium tracking-[0.2em] text-foreground/45 uppercase">
                  {d.relatedProjects}
                </h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {related.map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={localePath(locale, `projects/${other.slug}`)}
                        className="flex flex-col gap-1 rounded-lg border border-foreground/10 bg-surface-deep/40 p-4 transition-colors hover:border-accent/40"
                      >
                        <span className="text-sm font-medium text-foreground">
                          {other.name}
                        </span>
                        <span className="text-xs text-foreground/50">
                          {other.projectType[locale]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </article>
  );
}
