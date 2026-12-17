---
okf_version: "0.3"
title: Oriz blog tax hub knowledge
description: Site architecture, commands, content layout, frontmatter contract, migration ledger and decisions for the tax hub of the oriz.in blog (oriz.in/blog/tax/).
license: "AGPL-3.0-or-later"
---

# Oriz blog tax hub knowledge

- [Architecture](architecture.md): Astro 7 static site, MDX collection, oriz-shell, routes, build-time features, hosting.
- [Commands](commands.md): npm install, check, build, budget, preview, deploy.
- [Decisions](decisions.md): taxonomy, layout, frontmatter fields, MDX components, YMYL rules, section-number policy and the migration rules.
- `../content/<category>/<subcategory>/<slug>.mdx`: the posts. Post URLs are flat, `/blog/tax/<slug>/`, from the `slug` field.
- `../migration.json`: every old item that belongs to this hub, with `migrated`, `merged` or `pending` status.
