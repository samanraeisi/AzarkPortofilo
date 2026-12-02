export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { getArticles, getProjects } from "@/lib/content";
import { LOCALES, localePath } from "@/lib/locale";
import { SITE_URL } from "@/lib/site";

/** Only public, approved and indexable routes are listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "yearly",
      priority: 1,
    },
  ];

  const projects = getProjects();

  for (const locale of LOCALES) {
    entries.push({
      url: `${SITE_URL}${localePath(locale)}`,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${SITE_URL}/en`,
          fa: `${SITE_URL}/fa`,
        },
      },
    });

    for (const project of projects) {
      entries.push({
        url: `${SITE_URL}${localePath(locale, `projects/${project.slug}`)}`,
        lastModified: project.editorial.lastReviewedAt,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            en: `${SITE_URL}/en/projects/${project.slug}`,
            fa: `${SITE_URL}/fa/projects/${project.slug}`,
          },
        },
      });
    }

    for (const article of getArticles(locale)) {
      entries.push({
        url: `${SITE_URL}${localePath(locale, `writing/${article.slug}`)}`,
        lastModified: article.updatedAt ?? article.publishedAt,
        changeFrequency: "yearly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
