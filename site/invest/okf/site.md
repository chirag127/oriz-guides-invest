---
type: Reference
description: How the invest hub site shell is built, routed, checked and deployed (Astro static build on a static-only Cloudflare Worker).
tags: [site, nextjs, cloudflare, pagefind, commands]
generated:
  by: claude
  at: 2026-12-11
---

# Site shell

## Stack

- Astro 7, `output: 'static'`, `base: '/blog/invest'`, `trailingSlash: 'always'`. Build with npm (not pnpm) on Windows: `npm install --legacy-peer-deps`.
- Shell from `@chirag127/oriz-shell` (BaseLayout, Header, Footer, Breadcrumbs) and tokens from `@chirag127/oriz-design`, linked with `file:../../../../../../../oriz-misc/subs/oriz-kit/packages/...`. Page layouts: `src/layouts/`. Left sidebar: `src/components/InvestSidebar.astro` (categories, counts, on-page list).
- MDX is compiled by `@astrojs/mdx`. Local remark plugins in `src/lib/remark.ts`: Mermaid fences to `<Mermaid>`, first use of each glossary term to `<GlossaryTerm>`. Frontmatter is validated with valibot in `src/lib/content.ts`; the build fails on a duplicate slug, unknown category or subcategory, or a reserved slug.
- Repo location: `chirag127/oriz-blog-invest` is a submodule at `hubs/oriz-blog-invest/` in the blog umbrella `chirag127/oriz-guides`, which is mounted at `guides/` in `chirag127/oriz-root`. Nothing in the build reads paths outside this repo.

## Routes (inside `/blog/invest`)

| Path | Page |
| --- | --- |
| `/` | Hub home: pillars, categories, latest posts |
| `/<slug>/` | A post, or a category listing (same segment; slugs never collide) |
| `/<category>/<sub>/` | Subcategory listing |
| `/<category>/page/<n>/`, `/<category>/<sub>/page/<n>/`, `/posts/page/<n>/` | Pagination, 12 posts a page |
| `/posts/` | All posts |
| `/glossary/` | Glossary |

- Full post URL: `https://oriz.in/blog/invest/<slug>/`. Links written as `/blog/<slug>/` in MDX are rewritten to this hub when the slug exists here (`lib/routes.ts`). Other `/...` links become absolute `https://oriz.in/...` links.
- When a listing has no extra pages, the static export still needs one param, so a noindex `page/1/` placeholder is generated.

## Build-time features (no runtime AI)

- TL;DR box from frontmatter `tldr`. Related posts: same subcategory +4, same category +3, shared tag +2 each, pillar +1.
- Glossary popovers use the native `popover` attribute (no JS). Terms live in `lib/glossary.ts`.
- JSON-LD per post: Article, BreadcrumbList, and FAQPage when a `## Frequently asked questions` section has bold questions.
- Charts (recharts) and Mermaid load with dynamic `import()` only when they scroll near the viewport. Each chart also has a data table.
- Pagefind indexes `[data-pagefind-body]` (post bodies) in `scripts/postbuild.ts`. The kit search palette loads `/blog/invest/pagefind/pagefind.js` on first open.

## Ads and consent

- `components/shell/AdsGate.tsx` turns ads fully off (no AdSense script) on posts with `sensitive: true`. The blog has no AI output.
- Ads need `NEXT_PUBLIC_ADS_ENABLED`, `NEXT_PUBLIC_ADSENSE_CLIENT` and `NEXT_PUBLIC_ADSENSE_SLOT_INPAGE` at build time. None are set yet, so no ads render.
- Cloudflare Web Analytics loads when `NEXT_PUBLIC_CF_BEACON_TOKEN` is set at build time (not set yet).

## Commands

| Job | Command | Healthy output |
| --- | --- | --- |
| Type-check | `npm run typecheck` | exit 0 |
| Lint | `npm run lint` | `No fixes applied.` |
| Unit tests | `npm test` | `Tests  10 passed` |
| Build | `npm run build` | `postbuild: file count OK (limit 19000).` |
| JS budget | `npm run check:budget` | `Budget OK (limit 300 KB gzip per page, N pages)` |
| Preview | `npx astro preview --port <free port>` | serves `http://127.0.0.1:<port>/blog/invest/` |
| Deploy | `npm run deploy` | workers.dev URL |

## Hosting

- `wrangler.jsonc`: Worker `oriz-blog-invest`, assets only (no `main`), `assets.base_path: "/blog/invest"`, `not_found_handling: "404-page"`, `workers_dev: true`, no routes. The oriz.in routes are added centrally later.
- GitHub Actions: `ci.yml` (typecheck, lint, test, build, budget) and `deploy.yml` (same checks, then `wrangler deploy`) with repo secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
- File budget: the build fails above 19,000 output files (Workers allow 20,000 per version).
