---
type: Reference
description: Commands for the tax hub site and their healthy output.
tags: [commands, ci, deploy]
generated:
  by: claude
  at: 2026-12-12
---

# Commands

Use npm, not pnpm. Install with `npm install --legacy-peer-deps`.

| Job | Command | Healthy output (tail) |
| --- | --- | --- |
| Type-check | `npm run typecheck` | 0 errors |
| Lint | `npm run lint` | `No fixes applied.` |
| Unit tests | `npm test` | `Test Files  5 passed (5)` |
| Build | `npm run build` | `99 page(s) built`, `File count OK` |
| JS budget | `npm run check:budget` | `Budget OK (limit 300 KB gzip per page)` |
| Preview | `npx astro preview --port 4391` | `http://127.0.0.1:4391/blog/tax/` |
| Deploy | `npm run deploy` | workers.dev URL |

- A raw `<` followed by `=` or a digit in MDX prose breaks the MDX compiler. Write `≤` or `&lt;=`.
