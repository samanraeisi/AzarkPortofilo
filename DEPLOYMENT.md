# GitHub Pages Deployment

## Architecture

This portfolio uses the Next.js 16 App Router. Server Components render at build time; interactive navigation and the animated WebGL background hydrate in the browser. Project and article content is local TypeScript data. There is no runtime server, API, database, Server Action, or middleware dependency.

`npm run build` runs `next build` and then prepares the static App Router payloads in `out/`. Locale and project routes are enumerated with `generateStaticParams()`. The payload preparation adds flat copies of Next.js' nested `__next.*` route data files because client-side navigation requests the flat `.txt` paths; the originals are retained.

The writing collection is currently empty. Next.js static export rejects a dynamic route whose `generateStaticParams()` returns no paths, so the article page implementation remains in the private `_slug` folder and no article URL is currently published. When the first real article is added, move the page into `[slug]` and let its generated locale/slug pairs populate the export; do not add a placeholder article.

The Open Graph image, `robots.txt`, and `sitemap.xml` are generated during the build. `next/image` uses `unoptimized: true`, and Google fonts are downloaded and self-hosted at build time. GitHub Pages serves the result as static files only.

## Build Locally

Install the exact dependencies from the npm lockfile and build:

```bash
npm ci
npm run build
```

The export is written to `out/`, including `index.html`, `404.html`, localized pages, static assets, and generated project pages. For the current custom-domain configuration, preview it with:

```bash
python -m http.server 8000 --directory out
```

Open `http://localhost:8000/`. Stop the server with Ctrl+C. `next start` is not used because GitHub Pages does not run a Next.js server.

## Repository And URL

The configured repository is `samanraeisi/AzarkPortofilo`; `public/CNAME` currently declares `azark.ir`, so the deployment target is `https://azark.ir/` with no base path.

The workflow also supports GitHub's default URLs. If `public/CNAME` is absent, it derives the site URL from `GITHUB_REPOSITORY`. A user/organization repository named `<owner>.github.io` is deployed at the domain root; another repository is deployed under `/<repository>/`. The computed `NEXT_PUBLIC_BASE_PATH` is applied at build time to Next.js assets, public images, and language-switch path handling. `assetPrefix` is intentionally not set; Next.js `basePath` is the correct setting for a repository subpath.

For a manual build under a project subpath, set both build-time variables before building. PowerShell example:

```powershell
$env:NEXT_PUBLIC_BASE_PATH = "/AzarkPortofilo"
$env:NEXT_PUBLIC_SITE_URL = "https://samanraeisi.github.io/AzarkPortofilo"
npm run build
Remove-Item Env:NEXT_PUBLIC_BASE_PATH
Remove-Item Env:NEXT_PUBLIC_SITE_URL
```

The configured site URL is public metadata, not a secret. Do not put credentials in either variable.

## Enable GitHub Pages

1. Push the workflow and site source to the repository's `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, select **GitHub Actions** as the source.
4. For the current custom domain, keep `public/CNAME` and configure `azark.ir` in the Custom domain field. Ensure the domain's DNS records point to GitHub Pages and complete GitHub's DNS verification if offered.
5. Open **Actions** and confirm the “Deploy Portfolio to GitHub Pages” workflow completes.

The workflow runs on pushes to `main` and on manual `workflow_dispatch`. It grants `contents: read`, `pages: write`, and `id-token: write`; installs with `npm ci`; builds and checks `out/`; uploads it with `actions/upload-pages-artifact`; and deploys with `actions/deploy-pages` in the `github-pages` environment. A concurrency group prevents overlapping Pages deployments.

## Custom Domain Later

To change domains, update `public/CNAME` and the GitHub Pages Custom domain setting, then point DNS to GitHub Pages. The workflow reads the hostname from `public/CNAME` and builds absolute metadata URLs from it. Remove `public/CNAME` only when intentionally switching to the repository's default `github.io` URL; the workflow will then calculate the appropriate root or project subpath.

## Troubleshooting

- **404 on a deep link:** keep `trailingSlash: true` and confirm the route was generated under `out/`. Unknown paths use the exported `404.html`; GitHub Pages cannot run Next.js runtime fallbacks.
- **Assets missing on a project URL:** ensure the workflow sets `NEXT_PUBLIC_BASE_PATH` from the repository name and rebuild. Do not hardcode a base path into `assetPrefix`.
- **Project route missing:** confirm its data is published and included by `getProjects()`; only published routes are exported.
- **Article route missing:** this repo currently has no published articles. Add real approved content in `src/content/writing/`, then activate the page under `[slug]` so `generateStaticParams()` exports its published locale/article pairs. An empty dynamic list cannot be exported by Next.js.
- **Custom domain not resolving:** verify the GitHub Pages Custom domain, `public/CNAME`, DNS records, and HTTPS status agree.
- **Build fails after adding server behavior:** static hosting cannot run request-dependent Route Handlers, Proxy/middleware, Server Actions, SSR, or default Next image optimization. Replace such behavior with build-time data or an external client-facing service before deploying.