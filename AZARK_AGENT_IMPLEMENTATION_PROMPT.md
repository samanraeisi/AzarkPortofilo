# AZARK Personal Portfolio — Full Implementation Prompt

You are a senior product designer, UX engineer, and senior frontend engineer. Your task is to inspect the current repository and implement a complete, polished, production-ready bilingual personal portfolio website for **AZARK** using **Next.js, React, TypeScript, and Tailwind CSS**.

This is an execution task, not a request for a plan or a code review. Inspect the repository, make the necessary changes, implement the website end to end, run the available checks, fix issues, and report exactly what was completed and what still requires owner input.

Do not stop after scaffolding, a homepage mockup, or a design proposal. Build the complete site described below, including the responsive experience, reusable components, content model, bilingual routing, project detail templates, SEO foundations, and quality checks.

---

## 1. Repository and implementation rules

1. Begin by inspecting the repository structure, `package.json`, lockfiles, existing Next.js configuration, Tailwind setup, TypeScript settings, available assets, and existing components.
2. Preserve the current architecture and conventions when they are sound. Do not overwrite working code or replace the package manager. Use the package manager indicated by the existing lockfile.
3. If the repository is empty, initialize a current stable Next.js App Router project with TypeScript and Tailwind CSS. Use the current supported versions available in the environment; do not pin obsolete versions without a reason.
4. Do not assume the repository is empty. Do not delete existing user work simply to match a preferred folder structure.
5. Keep the project frontend-only. There is no required backend, authentication, dashboard, database, CMS, or contact form in this release.
6. Use Server Components by default. Add Client Components only where interaction genuinely requires them, such as the mobile navigation, language switcher, or motion behavior.
7. Keep dependencies lean. Prefer CSS transitions and native browser capabilities. Use Framer Motion only if it is already installed or if a specific interaction clearly justifies adding it.
8. Use semantic HTML, strict TypeScript, reusable components, typed content, and readable maintainable code. Avoid `any`, duplicated content, giant components, and unnecessary abstractions.
9. Never fabricate personal details, contact information, social links, project screenshots, usage metrics, revenue, client names, production readiness, or technical claims.
10. If an asset or fact is missing, build a deliberate, visually polished fallback and record the missing item in a `CONTENT_REVIEW.md` file. Do not put obvious placeholder text, broken images, or fake links on the public site.
11. If an existing specification document named `AZARK_Personal_Portfolio_Product_Design_Spec_2026-11-30_FA.docx` or a similarly named AZARK portfolio specification exists in the repository, read it and use it as additional source material. This prompt is self-contained; the implementation must still proceed if that document is not present.
12. Do not ask the owner questions before doing the implementation. Make safe, reversible decisions and clearly list owner decisions still required at the end.

## 2. Product identity and positioning

**Brand:** AZARK  
**Website / canonical domain:** `https://azark.ir`  
**Primary tagline:** `Build What You Envision.`  
**Secondary philosophy:** `From Awareness to Creation.`

AZARK is the personal professional identity of a systems-minded technology builder working across systems engineering, software, AI systems, and digital product development. The website must feel like the digital home of a founder, systems engineer, AI systems and product builder, and systems thinker.

This must NOT look like:
- A generic freelance developer template.
- A generic AI startup landing page.
- A SaaS dashboard, admin panel, gaming UI, or cyberpunk control room.
- A wall of technology logos with no context.
- A portfolio that relies on decorative effects instead of clear work, evidence, and writing.

The site must communicate three things quickly:
1. **Identity:** AZARK understands systems, connects ideas across disciplines, and turns ideas into real products and systems.
2. **Evidence:** This way of thinking is connected to projects, architecture, working examples, and documented engineering experience.
3. **Invitation:** Collaboration is easy to understand, respectful, and low-friction.

Brand voice: confident but not arrogant; precise but not academic; forward-looking but grounded; human and clear. Explain the problem and outcome before naming tools or frameworks.

## 3. Visual direction and color system

Use this visual direction:
- Dark Minimalism.
- Cinematic Futurism.
- Intelligent system interfaces, used only as a subtle visual influence.
- Premium technology branding.
- Quiet, intentional motion and interaction.

The overall impression should be calm, precise, human, premium, and technically thoughtful. Make the content the visual priority. Use negative space, strong typography, carefully composed sections, restrained surfaces, and clear hierarchy.

### Required brand palette

The owner supplied this six-color palette as the preferred brand palette. **It overrides the older preliminary palette in the source specification.** Use these exact values as the core design tokens:

```css
:root {
  --color-background: #071D16;
  --color-surface-deep: #0E3B2E;
  --color-surface: #174D38;
  --color-primary: #2E7D5B;
  --color-accent: #5BE9B7;
  --color-foreground: #D6F7E8;
}
```

Suggested semantic usage:
- `#071D16`: main page background, deepest surfaces.
- `#0E3B2E`: secondary background, navigation surfaces, deep cards.
- `#174D38`: elevated card surfaces and section contrast.
- `#2E7D5B`: restrained emphasis, selected states, supporting controls.
- `#5BE9B7`: highlights, fine accents, focus/highlight details, and limited CTA emphasis.
- `#D6F7E8`: primary text and high-contrast light surfaces.

You may derive transparent versions and subtle intermediate shades for borders, overlays, and shadows, but do not introduce a competing dominant palette. Do not use bright green glow everywhere. Do not use the accent color for small text on a light surface without verifying contrast. Test all text, buttons, hover, and focus combinations.

### Layout and component styling
- Use a centered container with a readable maximum width. Prevent content from stretching excessively on wide screens.
- Use a simple, stable grid. Avoid arbitrary layout complexity.
- Give sections generous vertical spacing; do not create excessive gaps between every small element.
- Cards should use subtle borders, controlled radii, and very restrained shadows.
- Glass effects are optional and rare. Avoid heavy blur and translucent panels everywhere.
- Gradients should be atmospheric and limited, not a substitute for hierarchy or contrast.
- Use a subtle static grain/noise layer only if it is lightweight and does not reduce text clarity.
- Avoid stock photography. Never use an AI-generated face or a substitute portrait as if it were AZARK.
- If no authentic portrait is available, create a custom abstract visual using CSS/SVG geometry, layered light, or a conceptual system motif. It must be clearly non-photographic and must not imply that it is a real portrait.

### Typography
- Use no more than two font families: one modern, highly readable sans-serif for English and one polished Persian family with correct Persian glyphs, numerals, punctuation, and shaping.
- Prefer fonts already included in the repository. Otherwise use a suitable, well-supported font through `next/font` (or a local font if available). Avoid unnecessary remote runtime font requests.
- Use weights 400, 500, 600, and 700 only unless a design need requires otherwise.
- Body text should be comfortably readable, approximately 16–18px on desktop, with appropriate line-height.
- Establish a clear heading scale. The hero should be the only extremely large text treatment.
- Ensure mixed Persian/English inline text has correct direction and does not reorder punctuation, numbers, or technical terms. Use `dir`, `unicode-bidi`, and isolated LTR spans where appropriate.

## 4. Technical architecture and routes

Use Next.js App Router, React, TypeScript, and Tailwind CSS. Keep the portfolio fully independent from any AZARK OS operational backend. Do not make runtime requests to AZARK OS or any private/internal service.

### Localization
Implement two independently indexable locales:
- Persian: `/fa`
- English: `/en`

Use locale-aware routing and navigation. `next-intl` is a good option if compatible with the existing app; otherwise use a small typed locale/content layer. Do not create a large custom internationalization framework.

Requirements:
- Every localized page must set the correct document `lang` and `dir` (`fa` + `rtl`, `en` + `ltr`).
- Navigation, CTAs, dates, section headings, project content, metadata, and not-found content must be localized.
- The language switch must preserve the equivalent page when a translation exists. If it does not, send the visitor to the corresponding locale homepage rather than a broken route.
- Do not force language based on IP or geolocation.
- Implement `/` as a minimal, elegant language landing/selector that links to `/fa` and `/en`. Do not infer an owner preference. You may remember an explicitly selected locale using a simple preference mechanism, but do not make a hidden IP-based redirect.

### Required route structure
At minimum, implement:

```text
/
/fa
/en
/fa/projects/[slug]
/en/projects/[slug]
/fa/writing/[slug]
/en/writing/[slug]
```

Project and writing detail routes must be data-driven. Unknown, draft, hidden, or unpublished slugs must return a proper not-found response. Do not make empty article pages just to fill routes.

Create a maintainable structure similar to the following, adapting it to the repository rather than copying blindly:

```text
src/
  app/
    [locale]/
      layout.tsx
      page.tsx
      projects/[slug]/page.tsx
      writing/[slug]/page.tsx
    sitemap.ts
    robots.ts
    globals.css
  components/
    shell/
      SiteHeader.tsx
      MobileNavigation.tsx
      SiteFooter.tsx
      LanguageSwitch.tsx
    home/
      HeroSection.tsx
      MindsetSection.tsx
      ThinkDesignBuild.tsx
      SelectedProjects.tsx
      CapabilitiesSection.tsx
      TechnologyGroups.tsx
      LabSection.tsx
      WritingPreview.tsx
      AboutSection.tsx
      CollaborationSection.tsx
    projects/
      ProjectCard.tsx
      ProjectStatus.tsx
      ProjectHero.tsx
      ProjectSection.tsx
      ProjectEvidenceGallery.tsx
    writing/
      ArticleCard.tsx
      ArticleLayout.tsx
    ui/
      Button.tsx
      Container.tsx
      SectionHeading.tsx
      Badge.tsx
  content/
    locales/
    projects/
    writing/
    experiments/
    capabilities/
  lib/
    content.ts
    locale.ts
    metadata.ts
  types/
    content.ts
  styles/
    tokens.css
```

## 5. Information architecture and homepage narrative

Build a complete homepage with this narrative order:

1. Header / Navigation.
2. Hero.
3. Short Introduction / Mindset.
4. Think · Design · Build.
5. Selected Projects.
6. Capabilities / Areas of Work.
7. Technologies & Tools (grouped and contextual, never a logo wall).
8. Lab / Experiments preview.
9. Writing / Ideas preview.
10. About / Working Principles.
11. Collaboration / Contact.
12. Footer.

The main navigation should include:
- Home
- Projects
- Capabilities
- Lab
- Writing
- About
- Contact

On a one-page homepage, navigation items should scroll to their actual section anchors. Where a full detail route exists, project/article links should navigate to that route. Do not leave dead navigation links.

### Header and mobile navigation
- Create a compact, refined header with an AZARK wordmark/typographic logo.
- Keep the header visually light and consistent with the palette.
- Desktop navigation must have clear hover, active, and focus states.
- Mobile navigation must be simple and accessible; no complicated persistent sidebar or dashboard-style drawer.
- Mobile menu must close on Escape, support keyboard navigation, use predictable focus behavior, and restore focus to its trigger when closed.

### Hero content — English
Use this proposed copy as the baseline:

**AZARK**  
**Systems Engineer · AI Systems & Product Builder**  
**Build What You Envision.**

“I explore how ideas, technologies, and systems connect — then turn that understanding into practical products and working solutions.”

Primary CTA: `Explore Projects`  
Secondary CTA: `Let’s Collaborate`

### Hero content — Persian
Use this proposed copy as the baseline and ensure natural RTL presentation:

**AZARK**  
**مهندس سیستم · سازنده سیستم‌های هوش مصنوعی و محصولات فناوری**  
**چیزی را که تصور می‌کنی، بساز.**

“من به ارتباط میان ایده‌ها، فناوری‌ها و سیستم‌ها فکر می‌کنم؛ مسئله را می‌فهمم، مسیر را طراحی می‌کنم و برای تبدیل آن به محصول و راه‌حل واقعی قدم برمی‌دارم.”

Primary CTA: `مشاهده پروژه‌ها`  
Secondary CTA: `شروع همکاری`

Hero requirements:
- The visitor must understand who AZARK is, what AZARK works on, and where to go next without scrolling.
- Use a balanced copy/visual composition on desktop and a calm single-column stack on mobile.
- A real portrait may be added later; do not invent one.
- Keep one intentional visual detail, not multiple competing effects.

### Mindset section — English
Heading: `See the System. Find the Possibility. Build the Solution.`

“I look beyond isolated components. I pay attention to patterns, relationships, and the way decisions shape an entire system. By connecting ideas across software, AI, and product development, I work toward solutions that are useful, understandable, and built to evolve.”

### Mindset section — Persian
Heading: `فراتر از اجزا، خودِ سیستم را ببین.`

“برای من، فهم یک مسئله فقط شناخت اجزای آن نیست؛ مهم است بدانم این اجزا چگونه به هم وابسته‌اند و تغییر هرکدام چه اثری بر کل سیستم می‌گذارد. با پیوند دادن ایده‌ها در مهندسی نرم‌افزار، هوش مصنوعی و توسعه محصول، تلاش می‌کنم راه‌حل‌هایی بسازم که کاربردی، قابل فهم و آماده تکامل باشند.”

### Think · Design · Build
Use a visually strong three-part section, with each part clearly differentiated but belonging to one system:

- **THINK:** Understand the problem, recognize patterns, and discover where the real opportunity lies.
- **DESIGN:** Shape the insight into an architecture, a product direction, and a practical plan.
- **BUILD:** Turn the plan into software, intelligent systems, prototypes, and products that can be tested and improved.

Persian equivalents:
- **فکر کن:** مسئله را بفهم، الگوها را پیدا کن و فرصت واقعی را تشخیص بده.
- **طراحی کن:** بینش را به معماری، مسیر محصول و برنامه‌ای قابل اجرا تبدیل کن.
- **بساز:** طرح را به نرم‌افزار، سیستم هوشمند، نمونه اولیه یا محصولی قابل آزمایش و بهبود تبدیل کن.

### About — English
“I work across systems engineering, software, AI, and digital product development. My focus is not limited to using a particular tool or framework. I enjoy understanding complex problems, designing the structure behind a solution, and building the pieces that make it work.”

### About — Persian
“تمرکز حرفه‌ای من در نقطه اتصال مهندسی سیستم، نرم‌افزار، هوش مصنوعی و توسعه محصول قرار دارد. برای من موضوع فقط استفاده از یک ابزار یا فریم‌ورک نیست؛ از فهم مسئله‌های پیچیده، طراحی ساختار یک راه‌حل و ساخت اجزایی که آن را عملی می‌کنند لذت می‌برم.”

### Collaboration CTA — English
Heading: `Have a problem worth understanding — or an idea worth building?`

“I’m open to thoughtful collaborations, product conversations, and technically challenging projects. Tell me what you are exploring, what is not working, or what you want to create.”

CTA: `Let’s Talk`

### Collaboration CTA — Persian
Heading: `مسئله‌ای برای فهمیدن داری یا ایده‌ای برای ساختن؟`

“برای همکاری‌های هدفمند، گفت‌وگو درباره محصول و پروژه‌های فنی چالش‌برانگیز آماده‌ام. از مسئله‌ای که درگیرش هستی، چیزی که می‌خواهی بهتر شود یا ایده‌ای که قصد ساختنش را داری بگو.”

CTA: `شروع گفت‌وگو`

## 6. Projects and evidence

Create a consistent project card pattern. Each card should show:
1. Project name.
2. Category.
3. One-line description.
4. Main visual (real screenshot, a clearly labeled conceptual diagram, or a designed neutral abstract visual).
5. Text status badge.
6. A small set of verified technologies, only when supported.
7. A working CTA.

The whole card should not be an ambiguous click target. Provide explicit title and CTA links with clear destinations. Status must be written as text; never rely on color alone.

Recommended display order:
1. AZARK OS — primary/current initiative.
2. RoadMaps Trading — product/fintech initiative.
3. RoadMaps Ecosystem — historical initiative, visually secondary and lower in hierarchy.

### Project 1: AZARK OS
Category: `AI Systems · Agent Architecture · Systems Engineering`  
Project type: `Local-first AI Operating Environment`  
Suggested status: `Research & Development`

Approved-safe summary baseline:

“An evolving local-first AI environment exploring how agents, memory, planning, tools, and governed task execution can work together within a modular architecture.”

The project may include architecture/product areas such as:
- Core Runtime
- Memory System
- Planner / Decision Components
- Agent Management
- Tools & Integrations
- Task Execution
- Model Gateway
- Policy & Approval
- User Interaction Interfaces

These are product/architecture areas, not proof that every capability is complete or production-ready. Where the evidence is known, label each part as one of: `Implemented`, `Partial`, `Experimental`, or `Planned`. Do not infer these statuses from filenames or class names.

A conceptual architecture naming sequence exists:
`Kernel → Nexus → Hermes → Task Runtime`

If shown, label it explicitly as **Conceptual System Architecture** until it has been checked against the current implementation. Do not portray it as a verified runtime diagram without evidence.

Potential technologies in the project-specific list include Python, Next.js, React, TypeScript, and local LLM tooling. Verify before presenting them as active in the project. The source specification explicitly warns that the exact current technology list must be confirmed.

Suggested role copy:
“AZARK is the founder and primary architect of the AZARK OS initiative, shaping its system architecture, agent runtime, memory model, execution workflows, and product direction.”
Use this as proposed copy only; keep it editable and mark it for owner review if role scope is not confirmed.

### Project 2: RoadMaps Trading
Category: `FinTech · Algorithmic Trading · Trading Technology`  
Project type: `Digital Product & Trading Platform`  
Status: `In Development` (do not claim that every component is ready or fully integrated).

Safe summary:
“A trading technology project focused on structuring the journey from strategy ideas to historical evaluation and preparation for live execution.”

Problem framing:
“Turning a trading idea into an algorithmic strategy, repeatable historical testing, and controlled execution can require substantial programming and technical infrastructure. Manual evaluation can also be time-consuming and error-prone.”

Intended workflow (do not claim all steps are currently integrated):
1. Define strategy logic.
2. Build or configure the strategy.
3. Test against historical data.
4. Evaluate performance and risk.
5. Prepare for live execution.

Potential technologies: Python and MetaTrader 5 (MT5), but verify the exact current integration before publishing. Other frameworks, databases, libraries, broker connections, and live execution claims require repository/owner verification.

Suggested role copy, pending owner confirmation:
“AZARK contributed to the technical direction and development of the platform’s software infrastructure. The exact ownership of backend, architecture, trading engines, and integrations should be described according to the confirmed team responsibilities.”

Do not claim:
- Profitability or reliable trading returns.
- That live trading is fully integrated or safely operating in production.
- That every strategy is validated or optimized.
- That AZARK independently built every component of a team project.
- Any performance metric (Win Rate, Maximum Drawdown, Expectancy, Profit/Loss) without a real, contextualized report.

### Project 3: RoadMaps Ecosystem
Category: `Technology · Digital Products · Product Development`  
Status: `Legacy Initiative` / `Historical Initiative`.

Safe summary:
“A previous product initiative exploring how software engineering and product thinking can come together to create practical digital products.”

Do not describe RoadMaps as the current parent company, active holding, or current company umbrella. Do not imply current ownership. Any RoadMaps logo, screenshot, external link, or relationship to RoadMaps Trading must be checked for public-use permission and historical accuracy. Keep this project visually secondary.

Suggested role copy, pending ownership/team confirmation:
“AZARK contributed to the product and technical direction of the RoadMaps initiative, including system architecture, backend engineering, and the development of its digital product foundations. The final description should reflect the confirmed ownership and team responsibilities.”

### Project detail page template
Create a reusable case-study page template. Use only sections with real, publishable information; hide optional sections when there is no content. The available section types are:
1. Project Overview.
2. The Problem.
3. The Vision.
4. The Approach / Solution.
5. System Architecture.
6. My Role.
7. Technology Stack.
8. Implementation & Evidence.
9. Current Status.
10. Challenges & Learnings.
11. Screenshots / Demo.
12. Related Links.

Use a clear visual hierarchy and evidence gallery. Every visual must be either a real approved screenshot, a diagram labeled as conceptual, or a concept visual explicitly labeled as such. Do not use generic stock images as project evidence.

## 7. Capabilities, technologies, Lab, and Writing

### Capabilities / Areas of Work
Prefer the terms `Capabilities` or `Areas of Work`. Use `Services` or `Available Services` only for offerings the owner has confirmed are currently available.

Possible capability groups in the source material:
- Software & Backend Engineering.
- System Architecture & DevOps.
- AI Systems & Agent Development.
- Digital Product Design & Development.
- Technical Consulting & Idea-to-Product Development.
- Business & Product Strategy.
- Digital Marketing Strategy.

Do not present every candidate as an available paid service. The source marks several categories as requiring proof, examples, commercial readiness, or owner confirmation. Build a typed visibility/review field so unconfirmed capability cards can be excluded from public rendering. Do not promise business growth, returns, or guaranteed outcomes.

### Technologies & Tools
Do not create a large wall of logos. Group only verified technologies by purpose and attach them to relevant project/work context. Do not treat a technology name found in a codebase or old snapshot as proof of production deployment or broad expertise. If the current verified list is insufficient, show a concise explanatory section about engineering domains rather than inventing a stack.

### Lab / Experiments
This section should show exploration, not a pile of unfinished projects. Supported item types:
- Experimental Project.
- AI Prototype.
- Technical Exploration.
- Product Concept.
- Proof of Concept.

Supported statuses:
- Experiment.
- Prototype.
- Research Note.
- Paused.
- Archived.

Each card should include: `Name → What is being explored → Why it matters → Current status → Optional related project`.
Do not invent experiments. If there are no approved entries, show a restrained editorial empty state or hide the section until real content is added.

### Writing / Ideas
Topics may include:
- Artificial Intelligence.
- Systems Engineering.
- Software Architecture.
- Technology and the Future.
- Product Development.
- Systems Thinking.

The first release needs only an article index and article pages. Do not build membership, comments, voting, or an internal search engine.

Article fields:
- Title.
- Short excerpt.
- Topic / tags.
- Optional cover image.
- Published date / updated date.
- Reading time only when genuinely calculated.
- Article body.
- Related project.
- Author = AZARK.
- Locale and optional `translationKey`.

Persian and English article versions may be translations or independent content. Use `translationKey` to connect actual equivalents. Do not create empty translated pages to make the language switch appear complete. If there are no approved articles yet, use a tasteful empty state or hide the preview section.

## 8. Content model and editorial safeguards

Separate content from presentation. Do not hardcode project descriptions, statuses, technology lists, or article data inside multiple components.

Create typed entities at minimum:
- `Profile`: display name, title, summary, portrait asset, email, social links.
- `Project`: name, slug, category, summary, problem, approach, role, technologies, status, evidence, links, locale, visibility, approval state.
- `Capability`: category, description, problem solved, publication status.
- `Article`: title, slug, locale, excerpt, body, topic, tags, dates, cover, related project, translation key.
- `Experiment`: name, problem/hypothesis, findings, status, related project.
- `Asset`: path, type, alt text, caption, source, permission.

For content with publication risk, keep editorial metadata such as:
- `publicationStatus`.
- `ownerApprovedAt`.
- `evidenceLevel`.
- `lastReviewedAt`.

Suggested evidence levels: `snapshot-backed`, `owner-provided`, `needs-verification`, `proposed-copy`.

Make it impossible for content explicitly marked `draft`, `hidden`, or `needs-verification` to be accidentally exposed in production. Keep content review metadata separate from the public-facing copy. Include a clear way for the owner to approve content in the data files. Do not expose internal review comments or sensitive metadata to visitors.

Where a safe, non-controversial description is available in this prompt, use it as the baseline. Mark owner-sensitive role, status, screenshots, links, and exact technology claims for review.

## 9. Contact, privacy, and security

There is no backend contact form in this release.

- Use an email `mailto:` CTA only when the owner has configured a real public email address.
- Use social links only when their exact public URLs are configured and verified.
- Do not guess `hello@azark.ir`, social handles, phone numbers, physical location, legal name, company name, or any other personal detail.
- If contact details are not configured, keep the contact section visually complete but use a non-broken message such as “Direct contact details will be added here” in the owner-facing preview, or conditionally hide the unconfigured action in production. Record this in `CONTENT_REVIEW.md`.
- Do not render a fake form that cannot send a message.
- A future contact form would require server-side validation, rate limiting, low-friction spam protection, message/file size limits, a privacy notice, minimal data retention, and a success state only after confirmed delivery. Do not implement it now.

Never publish:
- API keys, tokens, passwords, DSNs, cookies, or private keys.
- Internal IPs, ports, host paths, sensitive infrastructure details.
- Real customer/user/trading data.
- Screenshots containing account, server, email, or personal information without permission.
- Exploitable AZARK OS security details.
- Internal prompts or artifacts without publication permission.

Do not add analytics by default. If analytics are added later, use a privacy-conscious option and a clear policy. Do not enable non-essential cookies without consent. Do not add a cookie banner when no non-essential tracking is present.

## 10. Responsive behavior and interactions

Use a mobile-first approach. Test these viewports:
- 360px and 390px: one dominant column, no horizontal overflow, touch-friendly CTAs, uncluttered hero.
- 430px: readable headings and cards without compression.
- 768px: balanced tablet layout; use two columns only when space supports them.
- 1280px: desktop navigation, two-column hero, and three-column project grid if appropriate.
- 1440px and wider: keep line length and content width readable; do not stretch content excessively.

Interaction rules:
- Smooth scrolling only when it respects `prefers-reduced-motion`.
- Hover is supplementary; no information may be available only on hover.
- Visible focus rings for all interactive elements.
- All CTAs must have real destinations and work with keyboard and touch.
- Use short, subtle fade/translate section entrances only where useful.
- No permanent decorative animation loops.
- Parallax only if it has a clear reason and no performance cost; prefer omitting it.
- Use static or very slowly changing ambient glow, not constant animated backgrounds.
- Avoid heavy WebGL, Canvas, and unnecessary 3D in the first release.
- When `prefers-reduced-motion: reduce` is active, remove or immediately complete all non-essential motion.

## 11. SEO, metadata, and structured data

Implement:
- Unique localized title and meta description for every public page.
- Canonical URL per page.
- Open Graph title, description, image, and URL.
- Twitter/X card metadata.
- Correct `hreflang` alternates for genuinely equivalent localized pages.
- `sitemap.xml` containing public, approved, indexable pages only.
- `robots.txt` appropriate for production.
- No indexing of drafts, previews, hidden content, or unpublished pages.
- Semantic headings, one primary H1 per page, and breadcrumbs on project/article detail pages.
- Descriptive alt text for meaningful images; empty alt for decorative images.

Use Schema.org only when the data is accurate:
- `Person` for AZARK.
- `WebSite` for `azark.ir`.
- `Article` for published articles.
- `CreativeWork` or `SoftwareApplication` for a project only if it truly fits the project's public nature. Do not falsely imply that a private or unfinished project is a publicly available software product.

Do not invent location, legal name, logo file, social URLs, or contact details for structured data.

Suggested English metadata:
- Title: `AZARK — Systems Engineer, AI Systems & Product Builder`
- Description: `Explore the work and ideas of AZARK — a systems engineer and technology builder working across software, AI systems, architecture, and digital product development.`

Suggested Persian metadata:
- Title: `AZARK | مهندسی سیستم، هوش مصنوعی و توسعه محصول`
- Description: `وب‌سایت شخصی AZARK؛ معرفی رویکرد فکری، پروژه‌ها و حوزه‌های کاری در مهندسی سیستم، هوش مصنوعی، معماری نرم‌افزار و توسعه محصولات فناوری.`

## 12. Performance, accessibility, and quality

Performance requirements:
- Use static generation for stable content; use SSR only when truly needed.
- Use optimized AVIF/WebP images and appropriate responsive sizes.
- Optimize the hero visual; do not lazy-load the primary LCP image if one exists.
- Lazy-load below-the-fold images.
- Keep JavaScript minimal and avoid unnecessary libraries.
- Limit font families and preload only the fonts needed for the initial view.
- Prefer CSS transforms and opacity for animation.
- Avoid heavy Canvas/WebGL/3D.

Core Web Vitals targets (targets, not claims of measured performance):
- LCP ≤ 2.5s.
- INP ≤ 200ms.
- CLS ≤ 0.1.

Accessibility requirements:
- Adequate color contrast for text and controls.
- Full keyboard navigation.
- Clear focus states.
- Appropriate image alt text.
- Programmatic labels for any inputs.
- Never use color as the only way to communicate status.
- Semantic landmarks and heading order.
- Zoom must not break layout.
- Full `prefers-reduced-motion` support.
- Persian and English direction must be correct throughout.
- Include a skip-to-content link.

## 13. Missing assets and owner review

The original specification identifies these as not yet supplied or needing confirmation:
- Authentic AZARK portrait and permission to use it.
- Confirmed AZARK wordmark/logo (SVG/PNG and monochrome version).
- Approved AZARK OS screenshots or diagrams.
- Approved RoadMaps Trading dashboard/backtest/strategy/live-engine screenshots.
- Public email address and exact social URLs.
- Final confirmation of professional title and project statuses.
- Final confirmation of AZARK's role in team projects and ownership/permission for historical RoadMaps assets.
- Exact project technology lists and which integrations are actually active.
- Confirmation of which AZARK OS architecture components are implemented, partial, experimental, or planned.

Create `CONTENT_REVIEW.md` with a concise checklist of these missing items and exact file/data fields the owner can update. Also create an `ASSET_MANIFEST.md` describing every image/font/logo expected by the site, its purpose, and whether it exists or is still pending.

Use a designed abstract hero visual until a real portrait is supplied. Do not use stock images or AI portraits. For project imagery, use screenshots only if they exist in the repository and look safe to publish. Otherwise create restrained conceptual visuals and label them clearly as conceptual.

## 14. Implementation phases — complete all phases

### Phase 0 — Content and asset safety
- Establish the central content source of truth.
- Separate approved public content from drafts and review-needed content.
- Create the content and asset review files.

### Phase 1 — Design foundation
- Add design tokens and semantic color variables.
- Set English/Persian typography and direction.
- Define container, grid, spacing, radius, borders, and responsive rules.
- Build reusable Button, Link, Badge, Card, Container, and SectionHeading components.
- Build header, mobile navigation, language switch, and footer.

### Phase 2 — Complete homepage
- Implement Hero, Mindset, Think/Design/Build, Selected Projects, Capabilities, Technology Groups, Lab preview, Writing preview, About/Principles, and Collaboration/Contact.
- Ensure the visual story is coherent and every section is responsive.

### Phase 3 — Bilingual routing and SEO
- Implement `/fa` and `/en` with correct RTL/LTR.
- Implement language-aware navigation and translation-aware language switching.
- Add metadata, canonical, Open Graph/Twitter, sitemap, robots, and appropriate hreflang.

### Phase 4 — Project and article routes
- Implement reusable project detail pages.
- Implement article index/detail architecture and render only real approved articles.
- Add related projects/articles where real relationships exist.
- Add evidence gallery with labels and captions.

### Phase 5 — Quality and release candidate
- Test responsive layouts.
- Review accessibility and keyboard behavior.
- Check performance and image/font loading.
- Verify metadata, canonical, hreflang, sitemap, and robots.
- Verify every link and image.
- Run lint, type checking, and production build.
- Fix all errors introduced by the implementation.

## 15. Acceptance checklist

The implementation is not complete until all applicable items below are satisfied:

### Layout
- [ ] No horizontal overflow at 360px.
- [ ] Hero image/visual and both CTAs fit correctly at 390px.
- [ ] Cards and headings are not cramped at 430px.
- [ ] Tablet layout is balanced at 768px.
- [ ] Navigation, hero, project grid, and contact are correct at 1280px.
- [ ] Content does not stretch excessively at 1440px and above.

### Navigation and interaction
- [ ] All navigation links reach the correct section or route.
- [ ] Language switch opens the equivalent page when a translation exists.
- [ ] Primary CTA leads to Projects.
- [ ] Collaboration CTA leads to the real Contact destination or configured email action.
- [ ] Mobile navigation works with keyboard and Escape.
- [ ] Focus states are clearly visible.
- [ ] Reduced-motion preference is respected.

### Content and truthfulness
- [ ] No fake portrait, fake screenshot, fake statistic, fake client, or fabricated contact/social link.
- [ ] No project status or technology claim exceeds the available evidence.
- [ ] RoadMaps is not described as a current parent company or active holding.
- [ ] RoadMaps Trading profitability or production-ready live execution is not claimed.
- [ ] Conceptual diagrams are clearly labeled as conceptual.
- [ ] Unapproved and hidden content is not exposed to production visitors or search engines.
- [ ] Project CTA destinations are real and do not lead to empty/broken pages.

### Accessibility and quality
- [ ] Semantic HTML and one H1 per page.
- [ ] Appropriate alt text and decorative-image handling.
- [ ] No color-only status indicators.
- [ ] Keyboard navigation works throughout.
- [ ] Persian and English text directions are correct.
- [ ] Zoom does not break the layout.

### SEO and production
- [ ] Production build succeeds.
- [ ] No critical console errors.
- [ ] Images and fonts load correctly.
- [ ] Metadata is complete for both locales.
- [ ] Canonical and hreflang are correct.
- [ ] Sitemap and robots are accessible and correct.
- [ ] Draft/unlisted content is not indexed.
- [ ] Core Web Vitals are treated as targets and are not falsely reported as measured.

## 16. Final execution and reporting

After implementation:
1. Run the project's lint command, TypeScript check (if configured), and production build. Use the scripts actually present in `package.json`; add sensible scripts only if missing.
2. Fix errors caused by your changes. Do not claim a command passed unless you ran it and saw it pass.
3. Summarize the implemented features, routes, main design decisions, and major files created/modified.
4. Report test/build results exactly.
5. List the remaining owner inputs from `CONTENT_REVIEW.md` (portrait, logo, email/social URLs, project evidence, role/status approvals, technology verification).
6. Mention any technical limitation or unfinished item honestly.

**Priority order:** content truthfulness → usability/accessibility → responsive layout → visual quality → motion/decoration. A beautiful interface with fake claims or broken navigation is a failed implementation.

Now inspect the repository and implement the complete AZARK portfolio.
