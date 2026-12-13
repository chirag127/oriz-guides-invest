// Checks every post's frontmatter against the contract, without the bundler.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { RESERVED_SLUGS } from '@/lib/routes';
import { postSchema } from '@/lib/schema';

const ROOT = join(process.cwd(), 'content');

function mdxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return mdxFiles(full);
    return entry.name.endsWith('.mdx') ? [full] : [];
  });
}

function frontmatter(file: string): unknown {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(file, 'utf8'));
  if (!match?.[1]) throw new Error(`${file} has no frontmatter`);
  return parse(match[1]);
}

const files = mdxFiles(ROOT);

describe('content/', () => {
  it('has posts', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files.map((file) => [relative(ROOT, file).replaceAll('\\', '/'), file]))('%s', (rel, file) => {
    const result = postSchema.safeParse(frontmatter(file));
    expect(result.success, result.success ? '' : JSON.stringify(result.error.issues)).toBe(true);
    if (!result.success) return;
    const post = result.data;
    const [category, subcategory] = rel.split('/');
    expect(post.category).toBe(category);
    expect(post.subcategory).toBe(subcategory);
    expect(RESERVED_SLUGS.has(post.slug)).toBe(false);
    expect(post.updated >= post.published).toBe(true);
  });

  it('has unique slugs', () => {
    const slugs = files.map((file) => (frontmatter(file) as { slug: string }).slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
