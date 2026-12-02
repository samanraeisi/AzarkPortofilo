import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getDictionary } from "@/content/locales";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteBackground } from "@/components/shell/SiteBackground";
import { fontVariables } from "@/lib/fonts";
import {
  LOCALES,
  getDirection,
  isLocale,
  type Locale,
} from "@/lib/locale";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: requested } = await params;
  // Unknown locales still render a valid document so the 404 page can be shown.
  const locale: Locale = isLocale(requested) ? requested : "en";
  const t = getDictionary(locale);

  return (
    <html
      lang={locale}
      dir={getDirection(locale)}
      className={`${fontVariables} h-full antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <SiteBackground />
        <div className="relative z-10 flex min-h-dvh flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-background"
          >
            {t.a11y.skipToContent}
          </a>
          <SiteHeader locale={locale} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter locale={locale} />
        </div>
      </body>
    </html>
  );
}
