import Link from "next/link";
import type { Dictionary } from "@/content/locales";
import { ArrowIcon } from "@/components/ui/icons";
import { localePath, type Locale } from "@/lib/locale";
import type { Article } from "@/types/content";

function formatDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function ArticleLayout({
  article,
  locale,
  t,
}: {
  article: Article;
  locale: Locale;
  t: Dictionary;
}) {
  return (
    <article className="pb-20">
      <header className="border-y border-foreground/10 bg-surface-deep/45 py-14 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <Link
            href={localePath(locale, "#writing")}
            className="inline-flex items-center gap-2 text-xs text-foreground/50 transition-colors hover:text-accent"
          >
            <ArrowIcon className="rotate-180 rtl:rotate-0" />
            {t.writing.backToWriting}
          </Link>

          <p className="mt-8 text-[0.7rem] font-medium tracking-[0.22em] text-accent uppercase">
            {article.topic}
          </p>

          <h1 className="mt-4 text-balance text-4xl leading-[1.08] font-semibold tracking-[-0.025em] text-foreground sm:text-5xl lg:text-6xl">
            {article.title}
          </h1>

          <p className="mt-5 text-pretty text-base leading-relaxed text-foreground/70 sm:text-lg">
            {article.excerpt}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-foreground/10 pt-5 text-xs text-foreground/45">
            <span>{t.writing.byAuthor}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>
              {t.writing.publishedLabel}: {formatDate(article.publishedAt, locale)}
            </time>
            {article.readingTimeMinutes ? (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {article.readingTimeMinutes} {t.writing.readingTime}
                </span>
              </>
            ) : null}
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-3xl px-5 pt-10 sm:px-8">
        <div className="flex flex-col gap-5 text-pretty text-[1.0125rem] leading-[1.85] text-foreground/80">
          {article.body.map((block, index) => {
            if (block.type === "heading") {
              return (
                <h2
                  key={index}
                  className="mt-4 text-xl font-semibold tracking-[-0.01em] text-foreground"
                >
                  {block.text}
                </h2>
              );
            }

            if (block.type === "quote") {
              return (
                <blockquote
                  key={index}
                  className="border-s-2 border-accent/50 ps-4 text-foreground/70 italic"
                >
                  {block.text}
                </blockquote>
              );
            }

            return <p key={index}>{block.text}</p>;
          })}
        </div>

        {article.tags.length > 0 ? (
          <ul className="mt-10 flex flex-wrap gap-2 border-t border-foreground/10 pt-6">
            {article.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-foreground/12 px-2 py-1 text-[0.72rem] text-foreground/55"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
