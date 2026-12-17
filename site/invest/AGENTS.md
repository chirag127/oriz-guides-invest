# Oriz Invest: agent instructions

India-first investing and personal finance blog hub served under `oriz.in/blog/invest/`.
Read `okf/index.md` first for content rules, frontmatter contract, migration status and site commands.

## Where this repo lives

- Repo `chirag127/oriz-blog-invest`, a Git submodule at `hubs/oriz-blog-invest/` in the blog umbrella
  `chirag127/oriz-guides`. The umbrella is itself mounted at `guides/` in the top umbrella `chirag127/oriz-root`.
- Shared blog work (the `/blog/` index, `/blog/rss.xml`, redirects, cross-hub checks, taxonomy and blog rules)
  lives in `oriz-guides`, not here. Commit and push here first, then bump the pointer in `oriz-guides`.
- The build is self-contained: no paths outside this folder. Kit packages come from `vendor/` tarballs.

## Stack

- Astro 7 static site (`output: 'static'`, `base: '/blog/invest'`, `trailingSlash: 'always'`), React islands for charts and Mermaid.
- Look copied from oriz-finance: shared `@chirag127/oriz-shell` header, footer and breadcrumbs plus `@chirag127/oriz-design` tokens (`file:../../../../../../../oriz-misc/subs/oriz-kit/packages/...` links), left sidebar, 18px text, auto-fit card grid.
- MDX compiled by `@astrojs/mdx` (custom Mermaid and glossary remark plugins in `src/lib/remark.ts`); components in `src/components/mdx/`.
- Charts (Recharts) and Mermaid hydrate with `client:visible`; Pagefind search built in `scripts/postbuild.ts`.
- Static-only Cloudflare Worker (`wrangler.jsonc`, `assets.directory: ./dist`, `base_path: /blog/invest`, file count limit < 19,000).

## Commands

| Job | Command |
| --- | --- |
| Type-check | `npm run typecheck` |
| Lint and format | `npm run lint` (`npm run format` to fix) |
| Unit tests | `npm run test` |
| Build + Pagefind + file-count check | `npm run build` |
| JS budget (300 KB gzip/page) | `npm run check:budget` |
| Local preview | `npm run preview` |
| Deploy | `npm run deploy` |

## Rules

- No runtime AI calls. TL;DR, related posts and glossary popovers are deterministic build-time output.
- Ads stay off on posts with frontmatter `sensitive: true` and on any AI output.
- Never name or recommend specific funds, stocks, brokers or platforms (YMYL rule in `okf/decisions.md`).
- Keep output under 19,000 files and first-load JS at or under 300 KB gzip per page.
- Deploy only to `workers.dev` here; `oriz.in` routes are managed centrally.
