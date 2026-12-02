import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content/locales";
import { ArticleLayout } from "@/components/writing/ArticleLayout";
import { getArticle, getArticles, getTranslatedArticle } from "@/lib/content";
import { LOCALES, isLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";

type PageParams = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    getArticles(locale).map((article) => ({ locale, slug: article.slug })),
  );
}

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
