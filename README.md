# AZARK — Personal Portfolio

The personal site of AZARK: a bilingual (Persian / English) portfolio for systems engineering,
AI systems, software architecture and digital product work.

Built with Next.js (App Router), React, TypeScript and Tailwind CSS. Fully static, frontend-only,
with no backend, database, CMS, analytics or contact form.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint     # eslint
npx tsc --noEmit # type check
```

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Language landing page (links to `/fa` and `/en`, no IP-based redirect) |
| `/fa`, `/en` | Localized home page (`fa` → `dir="rtl"`, `en` → `dir="ltr"`) |
| `/[locale]/projects/[slug]` | Data-driven case study, 404 for unknown or unpublished slugs |
| `/[locale]/writing/[slug]` | Data-driven article, 404 when no published article exists |
| `/sitemap.xml`, `/robots.txt` | Generated from published, indexable content |
| `/opengraph-image` | Generated social preview (1200×630) |

Unmatched URLs render a bilingual 404 (`src/app/global-not-found.tsx`).

## Structure

```
src/
  proxy.ts              404 guard: unknown project/article slugs never reach a page
  app/                  routes, metadata routes, global styles
  components/
    shell/              header, mobile navigation, language switch, footer
    home/               home page sections
    projects/           card, hero, section, evidence gallery, visuals
    writing/            article card and layout
    ui/                 container, button, badge, card, heading, empty state, icons
  content/
    locales/            EN + FA dictionaries (EN defines the Dictionary type)
    projects/           project entries (typed, bilingual, editorial metadata)
    profile.ts          identity + contact fields
    capabilities.ts     areas of work with explicit publication state
    experiments.ts      lab entries (empty by design)
    writing/            articles (empty by design)
  lib/                  locale, content access, metadata, routes, fonts, site constants
  types/content.ts      content model
```

## Content model and publication safety

Every project, capability, experiment and article carries an `EditorialMeta` record:

```ts
{
  publicationStatus: "published" | "draft" | "hidden" | "needs-verification";
  evidenceLevel: "snapshot-backed" | "owner-provided" | "proposed-copy" | "needs-verification";
  ownerApprovedAt: string | null;   // ISO date
  lastReviewedAt: string;           // ISO date
  notes?: string;                   // internal only, never rendered
}
```

`src/lib/content.ts` → `isPublishable()` is the single gate: content renders only when it is
`published` **and** not `needs-verification`. Drafts never reach pages, navigation or the sitemap.

Copy is bilingual by construction (`Localized<T> = Record<"en" | "fa", T>`), so a project cannot
exist in only one locale. Articles are per-locale and linked by `translationKey`; the language
switch preserves the page only when a genuine translation exists and otherwise returns to the
locale home page.

## Editorial rules this codebase enforces

- No invented facts, metrics, clients, screenshots, contact details or social links.
- Project status, technology claims and role scope stay within the supplied evidence; unverified
  stacks are omitted rather than guessed.
- Conceptual illustrations are labelled as conceptual everywhere they appear.
- The lab and writing sections render deliberate empty states until real entries exist.
- Status is always conveyed as text, never by colour alone.

## What still needs the owner

See [`CONTENT_REVIEW.md`](./CONTENT_REVIEW.md) for the actionable checklist (contact details,
portrait, wordmark, project evidence, role/status confirmations, verified stacks) and
[`ASSET_MANIFEST.md`](./ASSET_MANIFEST.md) for every expected asset and its current state.
