import type { Article } from "@/types/content";

/**
 * Only real, approved articles belong here. The site renders a deliberate
 * empty state while the collection is empty — no placeholder posts, and no
 * translated shells invented to make the language switch look complete.
 */
export const articles: Article[] = [];
