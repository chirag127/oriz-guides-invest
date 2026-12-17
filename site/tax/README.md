# oriz-blog-tax

The Oriz Tax blog hub, served at <https://oriz.in/blog/tax/>.
It covers income tax, capital gains, TDS and TCS, ITR filing, NRI tax and GST for individuals. India first.

## Where it lives

- This repository is `chirag127/oriz-blog-tax`.
- It is the submodule `hubs/oriz-blog-tax` in the blog umbrella `chirag127/oriz-guides`.
- `oriz-guides` is the `guides/` submodule of the top umbrella `chirag127/oriz-root`.
- Shared blog pages, redirects and cross-hub checks live in `oriz-guides`.

## Stack

- Next.js 16 static export with Fumadocs MDX, plus Pagefind search.
- Served by an assets-only Cloudflare Worker.
- Shell, SEO, consent and ads come from the `@chirag127/*` tarballs in `vendor/`.

## Commands

```sh
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm check:budget
pnpm check:files
```

Posts live at `content/<category>/<subcategory>/<slug>.mdx`. See `AGENTS.md` and `okf/index.md` for the rules.

## License

AGPL-3.0-or-later
