import type { Metadata } from "next";
import { LOCALES, type Locale, localePath } from "./locale";
import { SITE_NAME, SITE_URL } from "./site";

interface PageMetadataInput {
  locale: Locale;
  /** Path without the locale prefix, e.g. `/projects/azark-os`. */
  path?: string;
  title: string;
  description: string;
  type?: "website" | "article";
  /** Locales in which this exact page exists. Defaults to both. */
  availableLocales?: Locale[];
  publishedTime?: string;
  modifiedTime?: string;
  imageAlt?: string;
}

const OG_IMAGE = {
  url: `${SITE_URL}/opengraph-image.png`,
  width: 1200,
  height: 630,
};

export function absoluteUrl(locale: Locale, path = ""): string {
  return `${SITE_URL}${localePath(locale, path)}`;
}

export function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
  type = "website",
  availableLocales = [...LOCALES],
  publishedTime,
  modifiedTime,
  imageAlt = "AZARK — Build What You Envision.",
}: PageMetadataInput): Metadata {
  const canonical = absoluteUrl(locale, path);

  const languages: Record<string, string> = {};
  for (const available of availableLocales) {
    languages[available] = absoluteUrl(available, path);
  }
  languages["x-default"] = absoluteUrl("en", path);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type,
      url: canonical,
      siteName: SITE_NAME,
      title,
      description,
      locale: locale === "fa" ? "fa_IR" : "en_US",
      publishedTime,
      modifiedTime,
      images: [{ ...OG_IMAGE, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ ...OG_IMAGE, alt: imageAlt }],
    },
  };
}
