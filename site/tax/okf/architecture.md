---
type: Reference
description: How the tax hub site is built - Astro 7 static site with MDX content collection, the oriz-kit shell, one catch-all route, build-time glossary and related posts, and an assets-only Cloudflare Worker.
tags: [architecture, astro, cloudflare]
generated:
  by: claude
  at: 2026-12-12
---

# Architecture

## Stack

- Astro 7, `output: 'static'`, `trailingSlash: 'always'`, `base: '/blog/tax'`. Same look as oriz-finance: full width, left topic sidebar, rounded auto-fit card grid, 18px text, shared `oriz-shell` Header and Footer (round O mark, "Oriz Tax").
- MDX through `@astrojs/mdx`. `src/content.config.ts` loads `content/**/*.mdx` with the frontmatter slug as entry id; `src/lib/schema.ts` is the contract.
- Remark plugins: `remark-mermaid` (mermaid code blocks become `<Mermaid>`), `remark-glossary` (first use of a term becomes `<Term>`), `remark-base` (root-relative post links get the `/blog/tax` prefix).
- Components for posts: `Callout`, `NotAdvice`, `ToolLink`, `Term` (native popover), `Mermaid` and `Chart` (React islands, `client:visible`, mermaid and recharts load on demand).
- Tokens and CSS: `@chirag127/oriz-design/globals.css` through `src/styles/global.css`. Shell from `@chirag127/oriz-shell`. Both are `file:../../../../../../../oriz-misc/subs/oriz-kit/packages/...`, so oriz-kit must sit next to this repo.

## Routes

| URL under `/blog/tax/` | Source |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/glossary/` | `src/pages/glossary.astro` |
| `/<slug>/`, `/<category>/`, `/<category>/<sub>/`, `.../page/<n>/` | `src/pages/[...path].astro` through `src/lib/routes.ts` |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` |

- `src/lib/taxonomy.ts` is the single source for 7 categories and 51 subcategories.
- Reserved first segments (categories, `glossary`, `page`, `pagefind`, `_astro`) cannot be post slugs; a unit test checks it.
- robots.txt is served by the oriz.in root site.

## Build-time features (no runtime AI)

- TL;DR from `tldr` frontmatter, related posts and pillar link from `src/lib/related.ts`, glossary, FAQPage JSON-LD only from the visible `faq` list.

## Output and hosting

- `dist/` is served by the Worker `oriz-blog-tax` (assets only, `assets.base_path: '/blog/tax'`, workers.dev only).
- `scripts/check-files.ts` fails above 19,000 files. `scripts/check-budget.ts` fails a page above 300 KB gzip first-load JS.
- Not ported in this pass: Pagefind search (the shell header has its own page palette), consent banner, ads, analytics.
