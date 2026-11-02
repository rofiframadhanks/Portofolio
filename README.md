# Rofif Ramadhan — Portfolio

A bilingual, server-rendered portfolio built with React Router Framework Mode, React, TypeScript, Vite, and Tailwind CSS. The purple pixel-art hero transitions into dark, readable content. Indonesian is the default language.

## Requirements and local preview

Use **Node.js 24** (tested with 24.22.1) and npm. `.node-version` records the tested version. Node 18 bundled with some Laragon installations cannot run this project's tooling.

```powershell
npm ci
npm run dev
```

Open the printed local address (normally `http://localhost:5173/id`). The English version is `/en`. The root redirects to `/id` with HTTP 302.

On Windows, if your default Node is older, the helper selects an available Node 24 executable for this process, including the bundled Codex runtime when present:

```powershell
.\scripts\run.ps1 -Task dev
.\scripts\run.ps1 -Task typecheck
.\scripts\run.ps1 -Task build
.\scripts\run.ps1 -Task start
.\scripts\run.ps1 -Task smoke
```

You can explicitly select a runtime using `-NodePath 'C:\path\to\node.exe'`. The helper restores the process PATH on exit; it does not edit system settings. Dependencies must already be installed.

## Content and translation

`app/data/portfolio.ts` contains **public** profile facts, skill lists, and dictionaries for `id` and `en`. Both dictionaries conform to the same TypeScript interface. Update both translations when editing content; preserve official names, factual dates, scores, and contributions.

The source knowledge base remains an editorial reference and is never imported into the application. Do not copy private contact information into public data. The SIDORA card links to the repository supplied by the owner, `https://github.com/Aldoptma0704/SIDORA`, through an accessible link covering the card. Demo/CV buttons remain absent until real, publicly shareable assets exist. The SIDORA cover is an original workflow illustration, not a product screenshot. Workspace and favicon SVGs are original local assets.

`app/components` contains the reusable presentation components. `app/app.css` defines semantic tokens, responsive layouts, reduced-motion behavior, and interaction states. Section anchors are identical in both languages. The language switch preserves the current anchor after hydration; plain links work without JavaScript.

The About section shows the original pixel-art workspace with a transparent portrait layered in front of the monitor, creating an out-of-screen effect, plus a localized pixel greeting. `public/portraits/rofif-popout-hd.webp` retains a subtle pixel finish on clothing while preserving clearer face detail. Normal image resampling keeps the face legible; the lower edge is clipped at the display while the head and shoulders extend above its bezel. The SVG and photo remain separate assets, and alternative text is localized. Portrait masters and image-edit prompts are preserved under `assets/portraits`.

## Production and metadata

```powershell
npm run typecheck
npm run build
npm run start
```

Production uses the Node SSR server on port 3000 by default. Deploy `build`, `package.json`, the lockfile, and production dependencies, or build the supplied Dockerfile (Node 24). Hosting publication is not part of this implementation.

Set `SITE_URL` to your actual public origin to enable canonical, hreflang, and absolute Open Graph image URLs. Leave it unset while the domain is unknown. Invalid values (credentials, paths, queries, non-HTTP protocols) disable these absolute tags. Metadata remains localized without this setting.

```powershell
$env:SITE_URL = 'https://your-actual-domain.tld'
npm run start
```

The production process reads environment variables directly; it does not automatically load `.env`. Vite loads `.env` during local development. `SITE_URL` is the public site origin and contains no secret. `public/og-image.png` is the share image.

The share image is generated from the pixel identity using `node scripts/generate-og.mjs` (standard Node libraries only). To run HTTP/SSR/asset/privacy regression checks against an active production server, use `npm run smoke`. Override `TEST_BASE_URL` for another local port; set `EXPECT_SITE_URL` when testing configured absolute metadata.

## Review checklist

- Typecheck and production build; HTTP 302 at `/`, 200 at `/id` and `/en`, 404 for unknown paths.
- Refresh/deep links, localized HTML language and metadata, language switching, and browser history.
- Mobile menu: keyboard, Escape/focus return, outside click, and close after navigation.
- Widths 320/375/768/1024/1440px, 200% zoom, fallback fonts, and reduced motion.
- Readable content with JavaScript disabled, working email/GitHub links, no private data in client bundles, and no console/hydration errors.
- Visual review and accessibility/performance audit of the production build.
