import { capabilities as allCapabilities } from "@/content/capabilities";
import { experiments as allExperiments } from "@/content/experiments";
import { projects as allProjects } from "@/content/projects";
import { articles as allArticles } from "@/content/writing";
import type {
  Article,
  Capability,
  EditorialMeta,
  Experiment,
  Project,
} from "@/types/content";
import type { Locale } from "./locale";

/**
 * Single gate for publication. Content marked `needs-verification` can never
 * reach a visitor even if its status was switched to `published` by mistake.
 */
export function isPublishable(editorial: EditorialMeta): boolean {
  return (
    editorial.publicationStatus === "published" &&
    editorial.evidenceLevel !== "needs-verification"
  );
}

export function getProjects(): Project[] {
  return allProjects
    .filter((project) => isPublishable(project.editorial))
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function getFeaturedProject(): Project | undefined {
  return getProjects().find((project) => project.featured);
}

export function getRelatedProjects(slug: string, limit = 2): Project[] {
  return getProjects()
    .filter((project) => project.slug !== slug)
    .slice(0, limit);
}

export function getCapabilities(): Capability[] {
  return allCapabilities
    .filter((capability) => isPublishable(capability.editorial))
    .sort((a, b) => a.order - b.order);
}

export function getExperiments(): Experiment[] {
  return allExperiments.filter((experiment) =>
    isPublishable(experiment.editorial),
  );
}

export function getArticles(locale: Locale): Article[] {
  return allArticles
    .filter((article) => article.locale === locale && isPublishable(article.editorial))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getArticle(locale: Locale, slug: string): Article | undefined {
  return getArticles(locale).find((article) => article.slug === slug);
}

/** Resolves the equivalent article in another locale, when one really exists. */
export function getTranslatedArticle(
  article: Article,
  locale: Locale,
): Article | undefined {
  return allArticles.find(
    (candidate) =>
      candidate.locale === locale &&
      candidate.translationKey === article.translationKey &&
      isPublishable(candidate.editorial),
  );
}
