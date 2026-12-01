# Content Review — items awaiting owner input

Everything currently rendered is either owner-supplied copy from the implementation brief or a
deliberately designed fallback. Nothing on the public site is invented. The items below are the
only content that still needs an owner decision, with the exact file and field to edit.

## 1. Contact details (currently unpublished by design)

| Item | File | Field | Current value |
| --- | --- | --- | --- |
| Public email | `src/content/profile.ts` | `email` | `null` |
| Social profiles | `src/content/profile.ts` | `socialLinks` | `[]` |

Until both are set, the Contact section shows a neutral "details are being finalised" card and
renders **no** `mailto:` link, no social icons and no form. No address or handle was guessed.

- Set `email` to a real public address to make the collaboration CTA render as a `mailto:` button.
- Add only verified URLs to `socialLinks` (`{ label, href }`); the UI renders them automatically.
- Also set `profile.portrait` (see `ASSET_MANIFEST.md`) if an authentic photo is approved.

## 2. Identity and brand assets

| Item | Status | Where it would live |
| --- | --- | --- |
| AZARK wordmark / logo (SVG, monochrome variant) | **Pending** — the site uses a typographic wordmark plus a geometric mark as the designed fallback | `src/components/shell/SiteHeader.tsx`, `SiteFooter.tsx` |
| Authentic portrait with publication permission | **Pending** — an abstract non-photographic system motif is used instead | `profile.portrait` |
| Favicon | Delivered as `src/app/icon.svg` (brand mark); replace with the official mark if one exists | `src/app/icon.svg` |

No AI-generated or stock portrait is used anywhere, and no abstract artwork is presented as a
photograph of a person.

## 3. Project claims requiring confirmation

All three entries live in `src/content/projects/`. Each has an `editorial.notes` field containing
the internal review note (never rendered to visitors).

### AZARK OS — `azark-os.ts`

- [ ] Confirm the role wording (`role`) — currently the proposed founder/architect copy.
- [ ] Confirm `status` (`rnd`) and the wording in `statusNote`.
- [ ] Provide the verified project stack, then move entries into `technologies` and update `stackNote`.
  It is **currently empty on purpose**: the brief explicitly says the technology list must be verified.
- [ ] Confirm per-area maturity (Implemented / Partial / Experimental / Planned). The page lists the
  nine architecture areas without status labels and states that maturity is unverified. Adding a
  per-area status field is a modelled, contained change once the data exists.
- [ ] Confirm that `Kernel → Nexus → Hermes → Task Runtime` may be published as a **conceptual**
  naming sequence (it is labelled Conceptual System Architecture today).

### RoadMaps Trading — `roadmaps-trading.ts`

- [ ] Confirm role scope (`role`) against actual team responsibilities.
- [ ] Confirm `status` (`in-development`) and `statusNote`.
- [ ] Confirm the five-step `workflow` wording, and whether any step may be described as integrated.
- [ ] Add `technologies` only after the current Python / MetaTrader 5 integration is verified.
- [ ] No profitability, win rate, drawdown, or live-execution claim exists anywhere, and none should
  be added without a real, contextualised report.

### RoadMaps Ecosystem — `roadmaps-ecosystem.ts`

- [ ] Confirm `status` (`legacy`) and that no current ownership or parent-company relationship is implied.
- [ ] Confirm public-use permission for any RoadMaps logo, screenshot or external link before adding
  `evidence` or `links` entries.
- [ ] Confirm role wording (`role`).

## 4. Evidence and imagery

- [ ] Approved AZARK OS screenshots or diagrams → add an `evidence` item with
  `kind: "screenshot"` and an `asset` object (`src`, `alt`, `source`, `permission`).
- [ ] Approved RoadMaps Trading dashboard / backtest / strategy screenshots → same structure.
- [ ] Until then the site shows designed conceptual illustrations, each labelled "Conceptual" in the
  gallery and in the section note.

## 5. Writing

`src/content/writing/index.ts` is intentionally empty, so the Writing section shows a designed empty
state and `/fa|/en/writing/<slug>` returns a real 404 for every slug.

To publish the first article:

1. Add an `Article` to `src/content/writing/index.ts` with `editorial.publicationStatus: "published"`.
2. Add `generateStaticParams` back to `src/app/[locale]/writing/[slug]/page.tsx` (the exact snippet is
   in that file's comment). Cache Components requires at least one generated param, which the first
   article provides.
3. Use the same `translationKey` for genuine EN/FA translations. The language switch only preserves
   the page when a real translation exists; otherwise it returns the visitor to the locale home.

## 6. Lab

`src/content/experiments.ts` is empty, so the Lab section shows a designed empty state. Add real,
documented experiments with `exploration`, `relevance`, `status` and an approved `editorial`
record. Do not add placeholders.

## 7. Capabilities visibility

`src/content/capabilities.ts` publishes four areas. Three further candidates are present but
excluded from rendering:

| Capability | Status | Reason |
| --- | --- | --- |
| Technical Consulting | `draft` | Availability, scope and commercial terms unconfirmed |
| Business & Product Strategy | `draft` + `needs-verification` | No approved examples |
| Digital Marketing Strategy | `draft` + `needs-verification` | No approved examples or outcome claims |

Set `editorial.publicationStatus` to `"published"` only after the offering is confirmed. Content marked
`needs-verification` is filtered out even if its status is switched to published.

## 8. Technology section

`src/content/locales/*.ts` → `technologies.groups` lists current working areas, not project claims.
Review the three groups and confirm each entry; the caption already states that project-specific
stacks are listed per project only after verification.

## 9. Site-level decisions

- [ ] Confirm `https://azark.ir` remains the canonical domain (`src/lib/site.ts` → `SITE_URL`). It is
  used for canonical URLs, `hreflang`, Open Graph, JSON-LD, sitemap and robots.
- [ ] Confirm the professional title used in metadata and JSON-LD (`src/content/locales/en.ts` →
  `meta.homeTitle`, `profile.title`).
- [ ] The footer carries no year ("© AZARK. All rights reserved.") so it cannot go stale. If a year is
  wanted, add it as a static constant rather than `new Date()`, which blocks static prerendering
  under Cache Components.
- [ ] No analytics, cookies or third-party trackers are installed. Adding any requires a privacy
  notice and, for non-essential cookies, consent.

## 10. Publication safety model

Content is rendered only when `editorial.publicationStatus === "published"` **and**
`editorial.evidenceLevel !== "needs-verification"` (see `src/lib/content.ts` → `isPublishable`).
Drafts, hidden entries and needs-verification entries are excluded from pages, the sitemap and all
navigation. Internal `editorial.notes` are never rendered.
