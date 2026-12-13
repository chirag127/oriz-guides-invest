---
type: Reference
description: Decisions behind the invest blog hub content (scope, layout, frontmatter, MDX components, YMYL rules, migration rules, open questions).
tags: [decisions, blog, invest, ymyl, migration, content]
generated:
  by: claude
  at: 2026-12-11
---

# Decisions

## Hub scope (2026-12-11)

- Hub `invest`: investing and personal finance, India first with global comparisons (grill round 20, hub set A).
- 8 categories from the round 20 taxonomy: planning, mutual-funds, stocks, gold-and-alternatives, retirement-and-savings, global-investing, crypto, investor-toolkit.
- Boundary rules (round 20): the Tax hub owns all tax computation, including VDA tax. Invest posts give a short tax summary table and link to Tax. Banking owns bank FD and RD. Invest owns PPF, SCSS, NSC and post office schemes. Crypto here is education only.

## Content layout (2026-12-11)

- `content/<category>/<subcategory>/<slug>.mdx`. The folder is for organisation only.
- URLs stay flat at `/blog/<slug>/` from the frontmatter `slug`, so moving a post between subcategories never breaks its URL.

## Frontmatter contract (2026-12-11)

Every post has: `title`, `description`, `slug`, `hub`, `category`, `subcategory`, `tags`, `type` (`pillar` or `supporting`), `tldr` (written by Claude, no AI in CI), `author` (`Chirag Singhal`), `published`, `updated`, `lastChecked`, `sources` (URLs), `ymyl` (bool), `sensitive` (bool; `true` turns ads off on that page).

## MDX components the shell must provide (2026-12-11)

Posts use these without imports. The shell stage must register them in the MDX components map:

- `<Callout type="warning|info|tip" title="...">...</Callout>`
- `<Chart type="line" title xKey xLabel yLabel data={[...]} series={[{key,label}]} note />` (recharts, lazy loaded)
- `<ToolLink app="money|markets|documents" tool="sip|xirr|rebalance|pdf-text" />`
- Mermaid fenced code blocks (`mermaid`) rendered as diagrams.
- GFM tables.

All five current posts compile with `@mdx-js/mdx` 3 plus `remark-gfm` 4 (checked 2026-12-11).

## YMYL rules applied (2026-12-11)

- Named author, a "Not investment advice" callout at the top, a last-checked date and a sources section in every post.
- No fund, stock, broker, platform or app is named or recommended. Products are described by category only (taxonomy recommended answer).
- Numbers are either from a primary or official source (SEBI, RBI, AMFI, ICI, IRS) or marked as the author's calculation on stated assumptions.
- Tax facts are for tax year 2026-27 under the Income-tax Act 2025. Equity funds: 20% short-term, 12.5% long-term above Rs 1.25 lakh after 12 months. Specified funds: slab rate. Gold ETF long-term after 12 months, gold FoF and physical gold after 24 months, 12.5%. SGB redemption exemption only for original subscribers held to maturity from 1 April 2026.

## Migration rules (2026-12-11)

- Owner rule: rewrite and merge everything, delete nothing before it is migrated. Old repos are read-only from here.
- Sources: `oriz-site/src/content/library` (41 invest items), `personal-finance-encyclopedia/legacy/rupee-realism/articles` (40 duplicates of those), `oriz-site/content/blog` (37 invest items: p2p-lending-india, p2p-lending-india-directory, wealth-and-options-automation).
- Statuses: `migrated` (rewritten as its own post), `merged` (folded into a pillar or another post), `pending` (not done yet). Legacy duplicates share the status of the library item they duplicate.
- Old tax content (VDA, dividend TDS, VRS and gratuity) is left pending for the Tax hub, per the boundary rule.
- `old_url_guess` for library items follows the old route `/<domain>/<category>/<slug>/`. Whether those URLs were indexed was not checked.

## Open questions for the owner

- Product naming: the old P2P platform reviews and the platform directory name companies. They stay pending until the naming policy is set (never name, or neutral data tables only).
- The `wealth-and-options-automation` series mixes options strategies, trading bots and developer income. Proposed split: rules and SEBI loss data into `stocks/derivatives-fno`, API posts into `stocks/algo-trading-and-apis`, the rest to the Tech, Business or Careers hubs. No strategy posts.
