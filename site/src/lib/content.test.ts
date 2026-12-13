import { compile } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import { describe, expect, it } from 'vitest';
import {
  countProseWords,
  extractFaqs,
  extractHeadings,
  getAllPostSlugs,
  getAllPosts,
  getPostBySlug,
  getPostsByCategory,
  getRelatedPosts,
} from '~/lib/content';
import { buildGlossaryMatchers, GLOSSARY } from '~/lib/glossary';
import { paginate } from '~/lib/pagination';
import { remarkGlossaryTerms, remarkMermaidBlocks } from '~/lib/remark';
import { resolveContentHref, withBase } from '~/lib/routes';
import { CATEGORIES, getCategory, getSubcategory } from '~/lib/taxonomy';

describe('taxonomy and content', () => {
  // The round 20 research text says "47 subcategories", but its own slug lists add up to 52
  // (7 + 8 + 6 + 6 + 7 + 7 + 6 + 5). The site follows the slug lists.
  it('defines 8 categories and 52 subcategories', () => {
    expect(CATEGORIES).toHaveLength(8);
    const totalSubs = CATEGORIES.reduce((sum, c) => sum + c.subcategories.length, 0);
    expect(totalSubs).toBe(52);
    expect(getCategory('mutual-funds')?.title).toContain('Mutual funds');
    expect(getSubcategory('gold-and-alternatives', 'p2p-lending')?.title).toBe('P2P lending');
  });

  it('loads and validates every MDX post with build-time TL;DR and headings', () => {
    const posts = getAllPosts();
    expect(posts.length).toBeGreaterThanOrEqual(5);

    const pillar = getPostBySlug('mutual-funds-india-guide');
    expect(pillar).toBeDefined();
    expect(pillar?.type).toBe('pillar');
    expect(pillar?.tldr.length).toBeGreaterThan(50);
    expect(pillar?.headings.length).toBeGreaterThan(5);
    expect(pillar?.faqs.length).toBeGreaterThanOrEqual(4);
    expect(pillar?.ymyl).toBe(true);
    expect(pillar?.sensitive).toBe(false);
  });

  it('computes deterministic related posts excluding the target post', () => {
    const post = getPostBySlug('direct-vs-regular-mutual-fund-plans');
    expect(post).toBeDefined();
    if (!post) return;
    const related = getRelatedPosts(post, 3);
    expect(related).toHaveLength(3);
    expect(related.every((r) => r.slug !== post.slug)).toBe(true);
    // Same-category posts should rank ahead of other categories.
    expect(related[0]?.category).toBe('mutual-funds');
  });

  it('compiles all MDX posts with GFM, mermaid and glossary plugins', async () => {
    for (const post of getAllPosts()) {
      const compiled = await compile(post.body, {
        remarkPlugins: [remarkGfm, remarkMermaidBlocks, remarkGlossaryTerms],
      });
      expect(String(compiled).length).toBeGreaterThan(0);
    }
  });
});

describe('headings, FAQs, pagination, glossary and route helpers', () => {
  it('extracts headings while ignoring fenced code blocks', () => {
    const md = '## Intro\n```md\n## Not a heading\n```\n### Details\n';
    const headings = extractHeadings(md);
    expect(headings).toEqual([
      { id: 'intro', text: 'Intro', depth: 2 },
      { id: 'details', text: 'Details', depth: 3 },
    ]);
  });

  it('counts prose words between a block component and a later self-closing tag', () => {
    const md =
      '<Callout type="tip" title="T">\none two three\n</Callout>\n\nfour five six seven\n\n<ToolLink app="money" tool="sip" />\n\neight';
    expect(countProseWords(md)).toBe(8);
  });

  it('extracts bold-line FAQ pairs', () => {
    const md = '## Frequently asked questions\n\n**What is NAV?**\nNet asset value per unit.\n\n## Sources\n';
    expect(extractFaqs(md)).toEqual([{ question: 'What is NAV?', answer: 'Net asset value per unit.' }]);
  });

  it('paginates cleanly and clamps out-of-range pages', () => {
    const items = Array.from({ length: 25 }, (_, i) => i + 1);
    const p1 = paginate(items, 1, 12);
    expect(p1.totalPages).toBe(3);
    expect(p1.items).toHaveLength(12);
    expect(p1.hasPrev).toBe(false);
    expect(p1.hasNext).toBe(true);

    const p3 = paginate(items, 3, 12);
    expect(p3.items).toEqual([25]);
    expect(p3.hasNext).toBe(false);
  });

  it('rewrites legacy /blog/<slug>/ links for posts in this hub', () => {
    const slugs = getAllPostSlugs();
    expect(resolveContentHref('/blog/mutual-funds-india-guide/', slugs)).toEqual({
      kind: 'internal',
      href: '/mutual-funds-india-guide/',
    });
    expect(resolveContentHref('/blog/tax/', slugs)).toEqual({
      kind: 'site',
      href: 'https://oriz.in/blog/tax/',
    });
    expect(withBase('/posts/')).toBe('/blog/invest/posts/');
    expect(withBase('/blog/invest/posts/')).toBe('/blog/invest/posts/');
  });

  it('builds glossary matchers and finds posts by category', () => {
    expect(GLOSSARY.length).toBeGreaterThanOrEqual(20);
    expect(buildGlossaryMatchers().length).toBeGreaterThanOrEqual(GLOSSARY.length);
    expect(getPostsByCategory('mutual-funds').length).toBeGreaterThanOrEqual(3);
  });
});
