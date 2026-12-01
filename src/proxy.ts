import { NextResponse, type NextRequest } from "next/server";
import { getArticle, getProject } from "@/lib/content";
import { isLocale } from "@/lib/locale";

/**
 * Content routes are prerendered per published slug. Unknown, draft or hidden
 * slugs are rewritten to a path that matches no route, so the global not-found
 * document is served with a real 404 status instead of a streamed shell.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [locale, section, slug] = pathname.split("/").filter(Boolean);

  if (!isLocale(locale) || !slug) {
    return NextResponse.next();
  }

  const exists =
    section === "projects"
      ? getProject(slug) !== undefined
      : section === "writing"
        ? getArticle(locale, slug) !== undefined
        : true;

  if (exists) {
    return NextResponse.next();
  }

  return NextResponse.rewrite(
    new URL(`/_unmatched${pathname}`, request.url),
  );
}

export const config = {
  matcher: [
    "/:locale(en|fa)/projects/:path*",
    "/:locale(en|fa)/writing/:path*",
  ],
};
