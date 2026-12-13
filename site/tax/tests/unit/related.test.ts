import { describe, expect, it } from 'vitest';
import { compareNewest, type PostMeta, pageCount, paginate, pillarFor, relatedPosts } from '@/lib/related';

const make = (over: Partial<PostMeta> & { slug: string }): PostMeta => ({
  title: over.slug,
  description: '',
  category: 'capital-gains',
  subcategory: 'equity-and-equity-funds',
  tags: [],
  type: 'supporting',
  updated: '2026-12-11',
  ...over,
});

describe('relatedPosts', () => {
  const base = make({ slug: 'a', tags: ['ltcg', 'stcg'] });
  const all = [
    base,
    make({ slug: 'same-sub', tags: [] }),
    make({
      slug: 'shared-tags',
      category: 'income-tax',
      subcategory: 'new-act-2025',
      tags: ['ltcg', 'stcg'],
    }),
    make({ slug: 'unrelated', category: 'global-tax', subcategory: 'vat-and-gst-worldwide' }),
  ];

  it('ranks by subcategory and tags, drops unrelated posts and itself', () => {
    const result = relatedPosts(base, all).map((p) => p.slug);
    expect(result).toEqual(['same-sub', 'shared-tags']);
  });

  it('respects the limit', () => {
    expect(relatedPosts(base, all, 1)).toHaveLength(1);
  });
});

describe('pillarFor', () => {
  it('prefers a pillar in the same subcategory, then the same category', () => {
    const post = make({ slug: 'x', subcategory: 'crypto-vda-tax' });
    const catPillar = make({ slug: 'cat', type: 'pillar' });
    const subPillar = make({ slug: 'sub', type: 'pillar', subcategory: 'crypto-vda-tax' });
    expect(pillarFor(post, [post, catPillar, subPillar])?.slug).toBe('sub');
    expect(pillarFor(post, [post, catPillar])?.slug).toBe('cat');
    expect(pillarFor(post, [post])).toBeUndefined();
  });
});

describe('ordering and pages', () => {
  it('sorts newest first, pillars first on a tie', () => {
    const old = make({ slug: 'old', updated: '2026-01-01' });
    const pillar = make({ slug: 'p', type: 'pillar' });
    const sup = make({ slug: 's' });
    expect([old, sup, pillar].sort(compareNewest).map((p) => p.slug)).toEqual(['p', 's', 'old']);
  });

  it('counts and slices pages of 12', () => {
    expect(pageCount(0)).toBe(1);
    expect(pageCount(12)).toBe(1);
    expect(pageCount(13)).toBe(2);
    expect(paginate([...Array(13).keys()], 2)).toEqual([12]);
  });
});
