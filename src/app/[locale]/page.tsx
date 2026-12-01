import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content/locales";
import { profile } from "@/content/profile";
import { AboutSection } from "@/components/home/AboutSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { CollaborationSection } from "@/components/home/CollaborationSection";
import { HeroSection } from "@/components/home/HeroSection";
import { LabSection } from "@/components/home/LabSection";
import { MindsetSection } from "@/components/home/MindsetSection";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { TechnologyGroups } from "@/components/home/TechnologyGroups";
import { ThinkDesignBuild } from "@/components/home/ThinkDesignBuild";
import { WritingPreview } from "@/components/home/WritingPreview";
import {
  getArticles,
  getCapabilities,
  getExperiments,
  getProjects,
} from "@/lib/content";
import { isLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

type PageParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const t = getDictionary(locale);

  return buildPageMetadata({
    locale,
    title: t.meta.homeTitle,
    description: t.meta.homeDescription,
  });
}

export default async function HomePage({ params }: PageParams) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = getDictionary(locale);
  const projects = getProjects();
  const capabilities = getCapabilities();
  const experiments = getExperiments();
  const articles = getArticles(locale);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.displayName,
    url: SITE_URL,
    jobTitle: profile.title[locale],
    knowsAbout: [
      "Systems engineering",
      "AI systems",
      "Software architecture",
      "Digital product development",
    ],
  };

  const siteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AZARK",
    url: SITE_URL,
    inLanguage: locale,
    description: t.meta.homeDescription,
  };

  return (
    <>
      <HeroSection locale={locale} t={t} />
      <MindsetSection t={t} />
      <ThinkDesignBuild t={t} />
      <SelectedProjects locale={locale} t={t} projects={projects} />
      <CapabilitiesSection locale={locale} t={t} capabilities={capabilities} />
      <TechnologyGroups t={t} />
      <LabSection locale={locale} t={t} experiments={experiments} />
      <WritingPreview locale={locale} t={t} articles={articles} />
      <AboutSection t={t} />
      <CollaborationSection t={t} profile={profile} />

      <script
        type="application/ld+json"
        // Only accurate, owner-supplied identity data is published here.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([personSchema, siteSchema]),
        }}
      />
    </>
  );
}
