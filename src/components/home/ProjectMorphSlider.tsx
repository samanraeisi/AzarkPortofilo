"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import MorphSlider from "@/components/MorphSlider";
import { ProjectStatus } from "@/components/projects/ProjectStatus";
import { Badge } from "@/components/ui/Badge";
import { ArrowIcon } from "@/components/ui/icons";
import type { Dictionary } from "@/content/locales";
import { localePath, type Locale } from "@/lib/locale";
import type { Project } from "@/types/content";

const PROJECT_IMAGES: Record<string, string> = {
  "azark-os": encodeURI(
    "/project img/Instagram 用户 Bringing Breath of Fresh Air to Desig.jpg",
  ),
  "roadmaps-trading": encodeURI("/project img/Trading.jpg"),
  "roadmaps-ecosystem": encodeURI(
    "/project img/Isometric Tech & Fintech Illustration System.jpg",
  ),
};

export function ProjectMorphSlider({
  locale,
  projects,
  t,
}: {
  locale: Locale;
  projects: Project[];
  t: Dictionary;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const items = useMemo(
    () =>
      projects.map((project) => ({
        image: PROJECT_IMAGES[project.slug] ?? PROJECT_IMAGES["azark-os"],
        caption: project.name,
      })),
    [projects],
  );
  const project = projects[currentIndex] ?? projects[0];

  if (!project) return null;

  return (
    <div>
      <div className="relative h-[22rem] overflow-hidden sm:h-[30rem] lg:h-[31.25rem]">
        <MorphSlider
          items={items}
          onSlideChange={setCurrentIndex}
          transition="melt"
          intensity={0.55}
          aberration={0.35}
          drift={0.4}
          autoplay={false}
          overlayColor="#05060a"
          duration={1.1}
          ease="power2.inOut"
          scale={2.4}
          autoplayDelay={4}
          loop
          radius={16}
          showCaptions
          showControls
          showIndicators
        />
      </div>

      <div className="mt-6 grid gap-5 border-t border-foreground/10 pt-6 lg:grid-cols-[minmax(12rem,0.8fr)_minmax(0,1.6fr)_auto] lg:items-start lg:gap-8">
        <div className="flex flex-col items-start gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <ProjectStatus
              status={project.status}
              label={t.projects.status[project.status]}
            />
            {project.featured ? (
              <Badge tone="accent">{t.projects.featuredLabel}</Badge>
            ) : null}
          </div>
          <p className="text-xs leading-relaxed text-foreground/50">
            {project.projectType[locale]}
          </p>
        </div>

        <p
          aria-live="polite"
          className="max-w-3xl text-sm leading-relaxed text-foreground/70"
        >
          {project.summary[locale]}
        </p>

        <Link
          href={localePath(locale, `projects/${project.slug}`)}
          className="inline-flex items-center gap-2 self-start text-sm font-medium text-accent transition-colors hover:text-foreground"
        >
          {t.projects.viewProject}
          <ArrowIcon />
        </Link>
      </div>
    </div>
  );
}