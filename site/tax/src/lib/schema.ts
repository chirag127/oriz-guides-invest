// Frontmatter contract for tax hub posts (okf/decisions.md). The build fails on any post that breaks it.
import { z } from 'astro/zod';
import { CATEGORIES, isValidPlacement } from './taxonomy';

const isoDate = z
  .union([z.string(), z.date()])
  .transform((value) => (typeof value === 'string' ? value : value.toISOString().slice(0, 10)))
  .pipe(z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD'));

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const categorySlugs = CATEGORIES.map((category) => category.slug) as [string, ...string[]];

export const postSchema = z
  .object({
    title: z.string().min(10),
    description: z.string().min(50),
    slug: z.string().regex(SLUG_PATTERN),
    hub: z.literal('tax'),
    category: z.enum(categorySlugs),
    subcategory: z.string().regex(SLUG_PATTERN),
    tags: z.array(z.string().regex(SLUG_PATTERN)).min(1),
    type: z.enum(['pillar', 'supporting']),
    tldr: z.string().min(40),
    author: z.string().min(1),
    published: isoDate,
    updated: isoDate,
    lastChecked: isoDate,
    ymyl: z.boolean(),
    sensitive: z.boolean(),
    sources: z.array(z.url()).min(1),
    taxYear: z.string().optional(),
    migratedFrom: z.array(z.string()).optional(),
    /** Optional visible FAQ. FAQPage JSON-LD is emitted only from this list, which is rendered on the page. */
    faq: z.array(z.object({ question: z.string().min(5), answer: z.string().min(5) })).optional(),
  })
  .superRefine((post, ctx) => {
    if (!isValidPlacement(post.category, post.subcategory)) {
      ctx.addIssue({
        code: 'custom',
        path: ['subcategory'],
        message: `"${post.subcategory}" is not a subcategory of "${post.category}" (see src/lib/taxonomy.ts)`,
      });
    }
  });

export type PostFrontmatter = z.output<typeof postSchema>;
