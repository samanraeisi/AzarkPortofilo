# Asset Manifest

Every image, mark and font the site expects, with its purpose and current state.

## Exists in the repository

| Asset | Path | Purpose | Notes |
| --- | --- | --- | --- |
| Favicon / app icon | `src/app/icon.svg` | Browser tab mark | Designed geometric fallback (ring + accent dot) matching the header mark. Replace if an official mark exists. |
| Hero artwork | `src/components/home/HeroVisual.tsx` | Hero visual | Inline SVG: orbital system motif with nodes and a core. Decorative (`aria-hidden` / labelled as decorative). Not a portrait. |
| Project illustrations | `src/components/projects/ProjectVisual.tsx` | Card and evidence visuals | Three variants: `architecture`, `workflow`, `layers`. Always labelled **Conceptual** wherever they appear as evidence. |
| Social preview image | `src/app/opengraph-image.png/route.tsx` | `og:image` / `twitter:image` | Generated at build time (1200×630) with `next/og`. Referenced absolutely as `https://azark.ir/opengraph-image.png`. |

## Fonts

| Family | Loaded via | Purpose |
| --- | --- | --- |
| Geist | `next/font/google` (`src/lib/fonts.ts`) | Latin UI and body text |
| Vazirmatn | `next/font/google` (`src/lib/fonts.ts`) | Persian text with correct shaping, numerals and punctuation |

Both are downloaded at build time and self-hosted by `next/font`, so no font request leaves the
visitor's origin at runtime. Only these two families are used.

## Pending — owner must supply

| Asset | Expected path | Where it is referenced | Current fallback |
| --- | --- | --- | --- |
| AZARK wordmark (SVG + monochrome) | `public/brand/azark-wordmark.svg` (suggested) | Header, footer | Typographic "AZARK" wordmark with a geometric mark |
| Authentic portrait + publication permission | `public/media/azark-portrait.(avif\|webp)` (suggested) | `profile.portrait` → hero | Abstract system motif; no portrait is implied |
| AZARK OS screenshots / approved diagrams | `public/media/azark-os/*` (suggested) | `azark-os.ts` → `evidence[]` | Conceptual architecture illustration, clearly labelled |
| RoadMaps Trading screenshots (dashboard, backtest, strategy) | `public/media/roadmaps-trading/*` (suggested) | `roadmaps-trading.ts` → `evidence[]` | Conceptual workflow illustration, clearly labelled |
| RoadMaps historic brand assets | `public/media/roadmaps/*` (suggested) | `roadmaps-ecosystem.ts` → `evidence[]` | None; the section is hidden until real assets exist |
| Article cover images | `public/media/writing/*` (suggested) | `Article.cover` | None; writing section is empty |

### Adding a real image

1. Place an optimised AVIF/WebP file under `public/media/…`.
2. Add an `Asset` record: `{ src, alt: { en, fa }, source, permission: "granted" }`.
3. Set the evidence item's `kind` to `"screenshot"` and attach the asset.
4. `next/image` is used for raster evidence; below-the-fold images stay lazy by default.

Images are never generated to imitate a screenshot of a product, and no photograph of a person is
substituted for AZARK.

## Starter assets removed

The `create-next-app` placeholders (`public/next.svg`, `vercel.svg`, `file.svg`, `globe.svg`,
`window.svg`) were unused and removed, along with the default framework favicon.
