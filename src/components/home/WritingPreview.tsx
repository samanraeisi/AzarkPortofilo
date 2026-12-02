import type { Dictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading, SectionShell } from "@/components/ui/SectionHeading";
import { ArticleCard } from "@/components/writing/ArticleCard";
import type { Locale } from "@/lib/locale";
import type { Article } from "@/types/content";

export function WritingPreview({
  locale,
  t,
  articles,
}: {
  locale: Locale;
  t: Dictionary;
  articles: Article[];
}) {
  return (
    <SectionShell id="writing" labelledBy="writing-heading" tone="band">
      <Container>
        <SectionHeading
          id="writing-heading"
          eyebrow={t.writing.eyebrow}
          title={t.writing.heading}
          intro={t.writing.intro}
        />

        <div className="mt-10">
          {articles.length === 0 ? (
            <EmptyState title={t.writing.emptyTitle} body={t.writing.emptyBody} />
          ) : (
            <ul className="border-t border-foreground/15">
              {articles.map((article) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  locale={locale}
                  t={t}
                />
              ))}
            </ul>
          )}
        </div>
      </Container>
    </SectionShell>
  );
}
