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
    <li className="group border-b border-foreground/10">
      <Link
        href={href}
        className="grid gap-4 py-7 transition-colors sm:grid-cols-[10rem_1fr_auto] sm:items-start sm:gap-6"
      >
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[0.72rem] text-foreground/45">
          <span className="text-accent/80">{article.topic}</span>
          <time dateTime={article.publishedAt}>
            {formatDate(article.publishedAt, locale)}
          </time>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-semibold tracking-[-0.015em] text-foreground transition-colors group-hover:text-accent">
            {article.title}
          </h3>
          <p className="max-w-2xl text-sm leading-relaxed text-foreground/65">
            {article.excerpt}
          </p>
          {article.readingTimeMinutes ? (
            <span className="text-[0.72rem] text-foreground/40">
              {article.readingTimeMinutes} {t.writing.readingTime}
            </span>
          ) : null}
        </div>

        <span className="mt-1 inline-flex size-10 shrink-0 items-center justify-center border border-foreground/15 text-accent transition-[border-color,transform] group-hover:translate-x-1 group-hover:border-accent/50">
          <ArrowIcon />
        </span>
      </Link>
    </li>
  );
}
