import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/content/locales";
import { HomePageContent } from "@/components/home/HomePageContent";
import { isLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";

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

  return <HomePageContent locale={locale} />;
}
