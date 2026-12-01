import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content/locales";
import { ArticleLayout } from "@/components/writing/ArticleLayout";
import { getArticle, getTranslatedArticle } from "@/lib/content";
import { isLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ locale: string; slug: string }> };

/**
 * No article is published yet, so no path is generated and every writing URL
 * resolves as a real 404 instead of an empty shell.
 *
 * When the first approved article is added to `src/content/writing`, add:
 *
 *   export function generateStaticParams() {
 *     return LOCALES.flatMap((locale) =>
 *       getArticles(locale).map((article) => ({ locale, slug: article.slug })),
 *     );
 *   }
 *
 * Cache Components requires at least one generated param, which the first real
 * article provides. Until then the route renders on demand and any slug
 * resolves to `notFound()`.
 *
 * `instant = false` lets this route block on its runtime params so a missing
 * article returns a real 404 status instead of a streamed placeholder.
 */
export const instant = false;

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const article = getArticle(locale, slug);
  if (!article) notFound();

  const translated = getTranslatedArticle(
    article,
    locale === "en" ? "fa" : "en",
  );

  return buildPageMetadata({
    locale,
    path: `/writing/${article.slug}`,
    title: `${article.title} — AZARK`,
    description: article.excerpt,
    type: "article",
    availableLocales: translated ? [locale, translated.locale] : [locale],
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function ArticlePage({ params }: PageParams) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const article = getArticle(locale, slug);
  if (!article) notFound();

  return (
    <ArticleLayout article={article} locale={locale} t={getDictionary(locale)} />
  );
}
