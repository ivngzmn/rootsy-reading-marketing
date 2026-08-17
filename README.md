# Rootsy Reading — marketing site

Static marketing site for Rootsy Reading, built with Astro. Imported from the
Claude Design project `019e1fec-348f-73f1-a98c-559d54c85c51` (`website/*.html`).

This lives **outside** the `Rootsy-Reading` app repository on purpose — it ships
on its own and is not part of the app's git history.

## Commands

```bash
pnpm install
pnpm dev      # local dev server on :4321
pnpm build    # static output to dist/
pnpm preview  # serve the built output
pnpm check    # type-check .astro files
```

Requires Node >= 22.12 (Astro 7). If your shell defaults to an older Node,
select one first: `fnm use 22`.

## Structure

| Path | Purpose |
| --- | --- |
| `src/layouts/Layout.astro` | Page shell — head/meta, header, footer |
| `src/layouts/LegalLayout.astro` | Wrapper for the policy pages (heading, updated date, draft banner) |
| `src/styles/global.css` | Shared shell styles and the colour tokens |
| `src/pages/*.astro` | One file per route; page-specific CSS is scoped in each file |

Routes: `/`, `/support`, `/privacy`, `/terms`.

## Performance

The build ships **no JavaScript** and makes **three requests** on first load
(HTML + two font files), with no third-party origins.

- Fonts are downloaded at build time and self-hosted as subsetted variable
  woff2 — no Google Fonts request at runtime. Astro generates `size-adjust`
  fallback metrics so nothing shifts when the real face swaps in.
- Lexend is preloaded (it renders the first paint); JetBrains Mono is not, since
  it only sets small labels.
- CSS is inlined into each page (`build.inlineStylesheets: 'always'`), so there
  is no render-blocking stylesheet request. Total CSS is a couple of kB.
- Only the weights actually used are built: Lexend 400/600/700 and mono 400.

Measured on the built output: 13.3 kB HTML (3.6 kB over the wire), 60 kB of
fonts, 132 kB for the whole `dist/`.

## Before launch

- `site` in `astro.config.mjs` is set to `https://rootsyreading.com`. It drives
  canonical URLs and `sitemap-index.xml` — change it if the domain differs, and
  update the `Sitemap:` line in `public/robots.txt` to match.
- The App Store and Google Play buttons on `/` are `href="#"` placeholders.
- `/privacy` and `/terms` are drafts and still show a review banner. Remove the
  `draftNote` prop on each page once they have been reviewed; `/terms` still has
  a `[Your State/Country]` placeholder.
- The screenshot and character-art areas are CSS placeholders, not images.
