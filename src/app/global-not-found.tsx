import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/content/locales";
import { fontVariables } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Page not found — AZARK",
  description: "The requested page does not exist.",
};

/**
 * Handles URLs that match no route at all. Rendered outside the localized
 * layouts, so it presents both languages and a neutral document direction.
 */
export default function GlobalNotFound() {
  const en = getDictionary("en");
  const fa = getDictionary("fa");

  return (
    <html lang="en" dir="ltr" className={`${fontVariables} h-full antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <main className="container-page flex flex-1 flex-col justify-center py-20">
          <div className="mx-auto flex w-full max-w-xl flex-col gap-10">
            <div className="flex flex-col gap-4">
              <p className="latin text-[0.7rem] font-medium tracking-[0.3em] text-accent uppercase">
                {en.notFound.code}
              </p>
              <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
                  {en.notFound.title}
                </h1>
                <p className="text-sm leading-relaxed text-foreground/60">
                  {en.notFound.body}
                </p>
              </div>
              <div
                lang="fa"
                dir="rtl"
                className="mt-2 flex flex-col gap-2 border-t border-foreground/10 pt-5"
              >
                <h2 className="text-xl font-semibold text-foreground">
                  {fa.notFound.title}
                </h2>
                <p className="text-sm leading-relaxed text-foreground/60">
                  {fa.notFound.body}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/en"
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-background transition-colors hover:bg-foreground sm:w-auto"
              >
                {en.notFound.home}
              </Link>
              <Link
                href="/fa"
                className="inline-flex h-11 w-full items-center justify-center rounded-full border border-foreground/25 px-5 text-sm font-medium text-foreground transition-colors hover:border-accent/70 hover:text-accent sm:w-auto"
              >
                {fa.notFound.home}
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
