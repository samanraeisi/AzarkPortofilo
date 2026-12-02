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
import type { Locale } from "@/lib/locale";
import { SITE_URL } from "@/lib/site";

export function HomePageContent({ locale }: { locale: Locale }) {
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([personSchema, siteSchema]),
        }}
      />
    </>
  );
}