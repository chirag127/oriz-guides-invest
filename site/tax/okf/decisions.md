---
type: Reference
description: Decisions behind the tax hub content (taxonomy, layout, frontmatter, MDX components, YMYL rules, section numbers, migration).
tags: [decisions, blog, tax, content, ymyl, migration]
generated:
  by: claude
  at: 2026-12-11
---

# Decisions

## Scope and taxonomy (2026-12-11)

- Hub `tax`, at `oriz.in/blog/tax/`. India first income tax under the Income-tax Act 2025, plus GST that individuals pay and global comparisons.
- Seven categories from the 16-hub taxonomy research: `income-tax`, `capital-gains`, `tds-tcs`, `itr-filing`, `nri-and-cross-border`, `gst-for-individuals`, `global-tax`.
- Tax owns all tax computation. Other hubs link here. Property reinvestment exemptions stay in the Home hub. Seller GST registration and returns stay in the Business hub. VDA tax lives here (`capital-gains/crypto-vda-tax`).

## Layout (2026-12-11)

- Files: `content/<category>/<subcategory>/<slug>.mdx`. Post URL is flat `/blog/<slug>/`.
- One evergreen URL per topic. Yearly changes update the post and its `taxYear` and `lastChecked`; no new URL per year.
- Slugs use plain words, not section numbers. Old and new section numbers go in the text.
- The site shell (Next.js) is built by another agent in a later stage on this repo. This stage writes only `content/`, `migration.json` and `okf/`.

## Frontmatter contract

Required: `title`, `description`, `slug`, `hub`, `category`, `subcategory`, `tags`, `type` (`pillar` or `supporting`), `tldr`, `author` (`Chirag Singhal`), `published`, `updated`, `lastChecked`, `ymyl`, `sensitive`, `sources` (URLs).

Extra fields used here: `taxYear` (string, for example `"2026-27"`) and `migratedFrom` (old repo paths folded into the post). The shell may ignore them.

All tax posts are `ymyl: true`. None so far is `sensitive: true`, so ads stay on.

## MDX components the shell must provide

- `<NotAdvice lastChecked="YYYY-MM-DD" />`: the "general information, not tax advice, not a CA" box with the last-checked date. Every post starts with it.
- `<Callout type="warning" title="...">...</Callout>`.
- `<Chart spec={{ type, title, xLabel, yLabel, data: [{ x, y }] }} />`.
- `<ToolLink app="money" tool="..." />`. Tools linked so far: `regime-compare`, `income-tax`, `hra`, `capital-gains`, `crypto-tax`.
- Mermaid code blocks (` ```mermaid `).

## Section numbers (2026-12-11)

- Only numbers stated by an official source (Act text, transition FAQ, Budget FAQ, department navigator, department section pages) are written as fact.
- Numbers from a practitioner map are labelled third-party in the text. Numbers that two sources disagree on (for example the 2025 Act sections for late-filing and advance-tax interest) are left out.
- Form numbers confirmed: Form 16 is Form 130 (s.395(4)); AIS is Form 168; Form 10F is Form 41. The Form 67 equivalent is not yet confirmed.
- FY 2025-26 income stays under the 1961 Act. Posts must not say the 1961 Act no longer applies.

## Migration (2026-12-11)

- Owner rule: rewrite and merge everything, delete nothing before it is migrated. Old repos are read only.
- `migration.json` lists 54 items: 21 oriz-site library articles, 12 oriz-site blog posts and 21 duplicates in `personal-finance-encyclopedia/legacy/rupee-realism`.
- Status at the end of this stage: 4 migrated, 22 merged, 28 pending. Duplicates follow the status of their oriz-site twin.
- `old_url_guess` for library articles uses the oriz-site rule `/<domain>/<category>/<id>/` with the numeric prefix stripped. Blog posts used `/blog/<series>/<part>/`. These are guesses and were not checked against a live site or search index.
- `gst-input-credit-fraud-patterns` belongs to the gov hub (financial crime) and `nri-demise-nomination-poa` to the family hub, so they are not in this ledger.
