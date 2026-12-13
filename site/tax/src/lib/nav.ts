// Breadcrumb and footer data, built from src/lib/taxonomy.ts.
import type { NavItem } from '@chirag127/oriz-shell';
import { categoryHref, subcategoryHref } from './routes';
import { CATEGORIES, getCategory, getSubcategory, HUB } from './taxonomy';
import { withBase } from './url';

export function topicLinks(): NavItem[] {
  return CATEGORIES.map((category) => ({
    label: category.short,
    href: withBase(categoryHref(category.slug)),
  }));
}

const ROOT_CRUMBS: readonly NavItem[] = [
  { label: 'Oriz', href: 'https://oriz.in/' },
  { label: 'Blog', href: 'https://oriz.in/blog/' },
];

/** Crumbs from the hub down. `current` is the site path of the page; the last crumb is the page itself. */
export function crumbsFor(options: {
  current: string;
  category?: string;
  subcategory?: string;
  post?: { title: string };
}): NavItem[] {
  const crumbs: NavItem[] = [...ROOT_CRUMBS];
  const { category, subcategory, post } = options;
  const here = withBase(options.current);
  crumbs.push({ label: HUB.title, href: category === undefined ? here : withBase('/') });
  const cat = category ? getCategory(category) : undefined;
  if (cat) {
    const last = subcategory === undefined && post === undefined;
    crumbs.push({ label: cat.short, href: last ? here : withBase(categoryHref(cat.slug)) });
  }
  const sub = category && subcategory ? getSubcategory(category, subcategory) : undefined;
  if (cat && sub) {
    crumbs.push({
      label: sub.title,
      href: post === undefined ? here : withBase(subcategoryHref(cat.slug, sub.slug)),
    });
  }
  if (post) crumbs.push({ label: post.title, href: here });
  return crumbs;
}

/** The same trail as absolute URLs for BreadcrumbList JSON-LD. */
export function crumbsJsonLd(crumbs: readonly NavItem[]): { name: string; url: string }[] {
  return crumbs.map((crumb) => ({ name: crumb.label, url: new URL(crumb.href, 'https://oriz.in/').href }));
}
