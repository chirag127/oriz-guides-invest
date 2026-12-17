---
okf_version: "0.3"
title: Oriz invest blog knowledge
description: Content layout, frontmatter contract, migration status and editorial decisions for the invest blog hub (oriz.in/blog/invest/).
license: "AGPL-3.0-or-later"
---

# Oriz invest blog knowledge

- [Decisions](decisions.md): hub scope, content layout, frontmatter fields, MDX components, YMYL rules, migration rules and open questions.

## Where things live

- Posts: `content/<category>/<subcategory>/<slug>.mdx`. Post URLs are flat: `/blog/<slug>/` from the `slug` field.
- Migration ledger: `migration.json` (one row per old item, with `status` migrated, merged or pending).
- Site shell, routes, build, checks and deploy: [Site shell](site.md). The public post URL is `oriz.in/blog/invest/<slug>/`.
- Repo: `chirag127/oriz-blog-invest`, a submodule at `hubs/oriz-blog-invest/` in the blog umbrella `chirag127/oriz-guides` (itself at `guides/` in `chirag127/oriz-root`). Shared blog rules, taxonomy and cross-hub checks live in `oriz-guides`.
