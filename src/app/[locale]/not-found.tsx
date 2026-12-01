import Link from "next/link";
import { getDictionary } from "@/content/locales";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { localePath } from "@/lib/locale";

/**
 * `not-found` receives no params, so this page presents both languages instead
 * of guessing which one the visitor wanted.
 */
export default function LocaleNotFound() {
  const en = getDictionary("en");
  const fa = getDictionary("fa");

  return (
    <Container className="flex min-h-[60vh] flex-col justify-center py-20">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-10">
        <div className="flex flex-col gap-4">
          <p className="latin text-[0.7rem] font-medium tracking-[0.3em] text-accent uppercase">
            {en.notFound.code}
          </p>
          <div lang="en" dir="ltr" className="flex flex-col gap-2">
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
          <ButtonLink href={localePath("en")} className="w-full sm:w-auto">
            {en.notFound.home}
          </ButtonLink>
          <ButtonLink
            href={localePath("fa")}
            variant="secondary"
            className="w-full sm:w-auto"
          >
            {fa.notFound.home}
          </ButtonLink>
        </div>

        <p className="text-xs text-foreground/40">
          <Link href="/" className="underline underline-offset-4 hover:text-accent">
            azark.ir
          </Link>
        </p>
      </div>
    </Container>
  );
}
