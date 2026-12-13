// Shared data for category, subcategory and all-posts listing routes.
import { getAllPosts, getPostsByCategory, getPostsBySubcategory, type PostSummary } from './content';
import { withBase } from './routes';
import { CATEGORIES, getCategory, getSubcategory, POSTS_PER_PAGE } from './taxonomy';

export interface Crumb {
  readonly label: string;
  readonly href: string;
}

export const ROOT_CRUMBS: readonly Crumb[] = [
  { label: 'Oriz', href: 'https://oriz.in/' },
  { label: 'Blog', href: 'https://oriz.in/blog/' },
  { label: 'Invest', href: withBase('/') },
];

export interface ListingData {
  readonly title: string;
  readonly description: string;
  readonly crumbs: readonly Crumb[];
  readonly posts: readonly PostSummary[];
  readonly basePath: string;
  readonly category?: string;
  readonly sub?: string;
}

export function categoryListing(categorySlug: string): ListingData | undefined {
  const category = getCategory(categorySlug);
  if (!category) return undefined;
  return {
    title: category.title,
    description: category.description,
    crumbs: [...ROOT_CRUMBS, { label: category.shortTitle, href: withBase(`/${category.slug}/`) }],
    posts: getPostsByCategory(category.slug),
    basePath: `/${category.slug}/`,
    category: category.slug,
  };
}

export function subcategoryListing(categorySlug: string, subSlug: string): ListingData | undefined {
  const category = getCategory(categorySlug);
  const sub = getSubcategory(categorySlug, subSlug);
  if (!category || !sub) return undefined;
  return {
    title: sub.title,
    description: sub.description,
    crumbs: [
      ...ROOT_CRUMBS,
      { label: category.shortTitle, href: withBase(`/${category.slug}/`) },
      { label: sub.title, href: withBase(`/${category.slug}/${sub.slug}/`) },
    ],
    posts: getPostsBySubcategory(category.slug, sub.slug),
    basePath: `/${category.slug}/${sub.slug}/`,
    category: category.slug,
    sub: sub.slug,
  };
}

export function allPostsListing(): ListingData {
  return {
    title: 'All invest posts',
    description: 'Every guide in the Oriz Invest hub, newest first.',
    crumbs: [...ROOT_CRUMBS, { label: 'All posts', href: withBase('/posts/') }],
    posts: getAllPosts(),
    basePath: '/posts/',
  };
}

export function totalPages(count: number): number {
  return Math.max(1, Math.ceil(count / POSTS_PER_PAGE));
}

/** Page numbers 2..N for one listing (page 1 is the listing root). */
export function extraPages(count: number): number[] {
  const total = totalPages(count);
  return Array.from({ length: Math.max(0, total - 1) }, (_, index) => index + 2);
}

/**
 * Title, description and noindex flag for a listing page. An empty listing and every page above the last
 * real page are noindex.
 */
export function listingMeta(data: ListingData, page: number) {
  const pages = totalPages(data.posts.length);
  return {
    title: page > 1 ? `${data.title} (page ${page})` : data.title,
    description: data.description,
    noindex: data.posts.length === 0 || page > pages || page < 1,
  };
}

/** Category pagination params, or one placeholder (noindex page 1) so the static build has a page. */
export function categoryPageParams(): { slug: string; n: string }[] {
  const params = CATEGORIES.flatMap((category) =>
    extraPages(getPostsByCategory(category.slug).length).map((n) => ({ slug: category.slug, n: String(n) })),
  );
  const first = CATEGORIES[0];
  return params.length > 0 || !first ? params : [{ slug: first.slug, n: '1' }];
}

export function subcategoryPageParams(): { slug: string; sub: string; n: string }[] {
  const params = CATEGORIES.flatMap((category) =>
    category.subcategories.flatMap((sub) =>
      extraPages(getPostsBySubcategory(category.slug, sub.slug).length).map((n) => ({
        slug: category.slug,
        sub: sub.slug,
        n: String(n),
      })),
    ),
  );
  const first = CATEGORIES[0];
  const firstSub = first?.subcategories[0];
  return params.length > 0 || !first || !firstSub
    ? params
    : [{ slug: first.slug, sub: firstSub.slug, n: '1' }];
}

export function allPostsPageParams(): { n: string }[] {
  const params = extraPages(getAllPosts().length).map((n) => ({ n: String(n) }));
  return params.length > 0 ? params : [{ n: '1' }];
}
