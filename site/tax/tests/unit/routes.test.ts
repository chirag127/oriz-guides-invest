import { describe, expect, it } from 'vitest';
import type { PostMeta } from '@/lib/related';
import { categoryHref, RESERVED_SLUGS, resolvePath, staticPaths, subcategoryHref } from '@/lib/routes';
import { CATEGORIES } from '@/lib/taxonomy';

const post = (slug: string, category: string, subcategory: string): PostMeta => ({
  slug,
  title: slug,
  description: '',
  category,
  subcategory,
  tags: [],
  type: 'supporting',
  updated: '2026-12-11',
});

describe('resolvePath', () => {
  const slugs = new Set(['crypto-tax-india-vda-30-percent']);

  it('maps a single known slug to a post', () => {
    expect(resolvePath(['crypto-tax-india-vda-30-percent'], slugs)).toEqual({
      kind: 'post',
      slug: 'crypto-tax-india-vda-30-percent',
    });
  });

  it('maps categories, subcategories and their pages', () => {
    expect(resolvePath(['capital-gains'], slugs)).toEqual({
      kind: 'category',
      category: 'capital-gains',
      page: 1,
    });
    expect(resolvePath(['capital-gains', 'page', '2'], slugs)).toEqual({
      kind: 'category',
      category: 'capital-gains',
      page: 2,
    });
    expect(resolvePath(['capital-gains', 'crypto-vda-tax'], slugs)).toEqual({
      kind: 'subcategory',
      category: 'capital-gains',
      subcategory: 'crypto-vda-tax',
      page: 1,
    });
    expect(resolvePath(['capital-gains', 'crypto-vda-tax', 'page', '3'], slugs)).toMatchObject({ page: 3 });
  });

  it('rejects unknown and malformed paths', () => {
    expect(resolvePath(['nope'], slugs)).toBeNull();
    expect(resolvePath(['capital-gains', 'nope'], slugs)).toBeNull();
    expect(resolvePath(['capital-gains', 'page', '1'], slugs)).toBeNull();
    expect(resolvePath(['capital-gains', 'page', 'x'], slugs)).toBeNull();
    expect(resolvePath(['capital-gains', 'crypto-vda-tax', 'page', '2', 'extra'], slugs)).toBeNull();
  });
});

describe('staticPaths', () => {
  it('has every listing page 1, every post, and extra pages only when needed', () => {
    const posts = Array.from({ length: 13 }, (_, i) => post(`p-${i}`, 'tds-tcs', 'ais-tis-26as'));
    const paths = staticPaths(posts).map((p) => p.join('/'));
    expect(paths).toContain('p-0');
    expect(paths).toContain('tds-tcs/page/2');
    expect(paths).toContain('tds-tcs/ais-tis-26as/page/2');
    expect(paths).not.toContain('tds-tcs/page/3');
    const subCount = CATEGORIES.reduce((sum, c) => sum + c.subcategories.length, 0);
    expect(paths.length).toBe(13 + CATEGORIES.length + subCount + 2);
  });

  it('reserves category slugs so posts cannot shadow listings', () => {
    for (const category of CATEGORIES) expect(RESERVED_SLUGS.has(category.slug)).toBe(true);
  });
});

describe('hrefs', () => {
  it('builds trailing-slash URLs', () => {
    expect(categoryHref('itr-filing')).toBe('/itr-filing/');
    expect(categoryHref('itr-filing', 2)).toBe('/itr-filing/page/2/');
    expect(subcategoryHref('itr-filing', 'notices-and-scrutiny', 3)).toBe(
      '/itr-filing/notices-and-scrutiny/page/3/',
    );
  });
});
