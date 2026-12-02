import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getDictionary } from "@/content/locales";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteBackground } from "@/components/shell/SiteBackground";
import { fontVariables } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "AZARK — Build What You Envision.",
  description:
    "The personal portfolio of AZARK — a systems engineer and technology builder working across software, AI systems, architecture, and digital product development.",
  alternates: {
    canonical: SITE_URL,
    languages: {
      en: `${SITE_URL}/en`,
      fa: `${SITE_URL}/fa`,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "AZARK",
    title: "AZARK — Build What You Envision.",
    description:
      "Systems engineering, AI systems, software architecture and digital product development.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: "AZARK — Build What You Envision.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [{ url: `${SITE_URL}/opengraph-image.png`, alt: "AZARK — Build What You Envision." }],
  },
};

export default function LandingLayout({ children }: { children: ReactNode }) {
  const t = getDictionary("en");

  return (
    <html lang="en" dir="ltr" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <SiteBackground />
        <div className="relative z-10 flex min-h-dvh flex-col">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-background"
          >
            {t.a11y.skipToContent}
          </a>
          <SiteHeader locale="en" />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter locale="en" />
        </div>
      </body>
    </html>
  );
}
