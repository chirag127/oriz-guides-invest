# Oriz Tax blog hub: agent instructions

Tax guides at `oriz.in/blog/tax/`. Read `okf/index.md` first.

## Location

- Repository `chirag127/oriz-blog-tax`, checked out as the submodule `hubs/oriz-blog-tax` inside the blog umbrella `chirag127/oriz-guides`.
- `oriz-guides` is itself the `guides/` submodule of the top umbrella `chirag127/oriz-root` (home site, with `apps/` = `oriz-apps` and `kit/` = `oriz-kit`).
- Shared blog work (the `/blog/` index, `/blog/rss.xml`, redirects, cross-hub checks, taxonomy and blog rules, new-hub template) lives in `oriz-guides`, not here.
- This repo builds on its own. It reads no sibling folders; the `@chirag127/*` packages come from `vendor/` tarballs.
- Commit and push here first, then bump the pointer in `oriz-guides`.

## Stack

- Astro 7 static site, `base: "/blog/tax"`, MDX content collection (`src/content.config.ts`).
- Shell and design tokens from `@chirag127/oriz-shell` and `@chirag127/oriz-design` (file: links to ../../../../../../../oriz-misc/subs/oriz-kit/packages).
- Cloudflare Worker `oriz-blog-tax`, assets only, `assets.base_path: '/blog/tax'`. workers.dev only; Finalize adds oriz.in routes.

## Commands

`npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run check:budget` (use `npm install --legacy-peer-deps`, not pnpm). Details in `okf/commands.md`.

## Rules

- Posts live at `content/<category>/<subcategory>/<slug>.mdx`; the category tree is `src/lib/taxonomy.ts`. The frontmatter contract is `src/lib/schema.ts` and `okf/decisions.md`.
- No runtime AI on blog pages. TL;DR, related posts and glossary are build time.
- Posts with `sensitive: true` render no ad slot.
- Heavy libraries (recharts, mermaid) load only with dynamic `import()`. JS budget 300 KB gzip per page.
- Output must stay under 19,000 files (`scripts/check-files.ts`).
- Never create `log.md`. Never mark notes deprecated: rewrite or delete them.
