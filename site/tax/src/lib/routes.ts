// Every URL under /blog/tax/ except the home and glossary pages goes through one catch-all route
// (app/[...path]/page.tsx), because posts and categories share the first segment:
//   /<post-slug>/                               a post (flat URL)
//   /<category>/ and /<category>/page/<n>/       category listing
//   /<category>/<sub>/ and .../page/<n>/         subcategory listing
import { type PostMeta, pageCount } from './related';
import { CATEGORIES, getCategory, getSubcategory } from './taxonomy';

/** First segments that a post slug may never use. */
export const RESERVED_SLUGS: ReadonlySet<string> = new Set([
  ...CATEGORIES.map((category) => category.slug),
  'glossary',
  'page',
  'pagefind',
  '_astro',
  'sitemap.xml',
  'llms.txt',
  '404',
]);

export type View =
  | { readonly kind: 'post'; readonly slug: string }
  | { readonly kind: 'category'; readonly category: string; readonly page: number }
  | {
      readonly kind: 'subcategory';
      readonly category: string;
      readonly subcategory: string;
      readonly page: number;
    };

export function postHref(slug: string): string {
  return `/${slug}/`;
}

export function categoryHref(category: string, page = 1): string {
  return page > 1 ? `/${category}/page/${page}/` : `/${category}/`;
}

export function subcategoryHref(category: string, subcategory: string, page = 1): string {
  return page > 1 ? `/${category}/${subcategory}/page/${page}/` : `/${category}/${subcategory}/`;
}

function countIn(posts: readonly PostMeta[], category: string, subcategory?: string): number {
  return posts.filter(
    (p) => p.category === category && (subcategory === undefined || p.subcategory === subcategory),
  ).length;
}

/** All catch-all paths to export. Page 1 of every listing exists even when empty (the sidebar links to it). */
export function staticPaths(posts: readonly PostMeta[]): string[][] {
  const paths: string[][] = posts.map((post) => [post.slug]);
  for (const category of CATEGORIES) {
    const pages = pageCount(countIn(posts, category.slug));
    for (let page = 1; page <= pages; page++) {
      paths.push(page === 1 ? [category.slug] : [category.slug, 'page', String(page)]);
    }
    for (const sub of category.subcategories) {
      const subPages = pageCount(countIn(posts, category.slug, sub.slug));
      for (let page = 1; page <= subPages; page++) {
        paths.push(page === 1 ? [category.slug, sub.slug] : [category.slug, sub.slug, 'page', String(page)]);
      }
    }
  }
  return paths;
}

function parsePage(value: string | undefined): number | null {
  if (value === undefined || !/^[1-9]\d*$/.test(value)) return null;
  const page = Number(value);
  return page >= 2 ? page : null;
}

/** Maps catch-all segments to a view, or null for an unknown URL. */
export function resolvePath(segments: readonly string[], postSlugs: ReadonlySet<string>): View | null {
  const [first, second, third, fourth, ...extra] = segments;
  if (first === undefined || extra.length > 0) return null;
  if (segments.length === 1 && postSlugs.has(first)) return { kind: 'post', slug: first };
  if (!getCategory(first)) return null;
  if (second === undefined) return { kind: 'category', category: first, page: 1 };
  if (second === 'page') {
    const page = parsePage(third);
    return page !== null && fourth === undefined ? { kind: 'category', category: first, page } : null;
  }
  if (!getSubcategory(first, second)) return null;
  if (third === undefined) return { kind: 'subcategory', category: first, subcategory: second, page: 1 };
  const page = third === 'page' ? parsePage(fourth) : null;
  return page !== null ? { kind: 'subcategory', category: first, subcategory: second, page } : null;
}
