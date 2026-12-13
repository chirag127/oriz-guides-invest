// Route helpers. Paths are relative to the Astro base (/blog/invest); withBase adds it.
import { BASE_PATH } from './taxonomy';

export function postHref(slug: string): string {
  return `/${slug}/`;
}

export function categoryHref(category: string): string {
  return `/${category}/`;
}

export function subcategoryHref(category: string, subcategory: string): string {
  return `/${category}/${subcategory}/`;
}

/** Listing URL for page N. Page 1 is the listing root; later pages live under `page/N/`. */
export function listingPageHref(base: string, page: number): string {
  const root = base.endsWith('/') ? base : `${base}/`;
  return page <= 1 ? root : `${root}page/${page}/`;
}

/** Absolute in-site path including the basePath, for plain <a> tags and JSON-LD. */
export function withBase(path: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('//')) return path;
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * Posts written for the old single-blog plan link to `/blog/<slug>/`. This hub is its own Worker on
 * `/blog/invest/*`, so a link to a post of this hub is rewritten to `/<slug>/` (next/link adds the
 * basePath). Other `/blog/...` links become absolute oriz.in links.
 */
export function resolveContentHref(
  href: string,
  hubSlugs: ReadonlySet<string>,
): { kind: 'internal' | 'external' | 'site'; href: string } {
  const legacy = /^\/blog\/([a-z0-9-]+)\/?(#[^\s]*)?$/.exec(href);
  if (legacy?.[1] && hubSlugs.has(legacy[1])) {
    return { kind: 'internal', href: `${postHref(legacy[1])}${legacy[2] ?? ''}` };
  }
  if (href.startsWith(`${BASE_PATH}/`)) {
    return { kind: 'internal', href: href.slice(BASE_PATH.length) };
  }
  if (href.startsWith('/')) {
    return { kind: 'site', href: `https://oriz.in${href}` };
  }
  if (href.startsWith('#')) return { kind: 'site', href };
  return { kind: 'external', href };
}
