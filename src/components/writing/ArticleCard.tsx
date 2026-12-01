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

export function ArticleCard({
  article,
  locale,
  t,
}: {
  article: Article;
  locale: Locale;
  t: Dictionary;
}) {
  const href = localePath(locale, `writing/${article.slug}`);

  return (
    <li className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-foreground/10 bg-surface-deep/40 p-6 transition-colors hover:border-foreground/20">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] text-foreground/45">
        <span className="text-accent/80">{article.topic}</span>
        <time dateTime={article.publishedAt}>
          {formatDate(article.publishedAt, locale)}
        </time>
        {article.readingTimeMinutes ? (
          <span>
            {article.readingTimeMinutes} {t.writing.readingTime}
          </span>
        ) : null}
      </div>

      <h3 className="text-lg font-semibold text-foreground">
        <Link href={href} className="transition-colors hover:text-accent">
          {article.title}
        </Link>
      </h3>

      <p className="text-sm leading-relaxed text-foreground/65">
        {article.excerpt}
      </p>

      <Link
        href={href}
        className="mt-auto inline-flex items-center gap-2 self-start pt-1 text-sm font-medium text-accent transition-colors hover:text-foreground"
      >
        {t.writing.readArticle}
        <ArrowIcon />
      </Link>
    </li>
  );
}
