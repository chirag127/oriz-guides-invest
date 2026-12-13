import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import GithubSlugger from 'github-slugger';
import matter from 'gray-matter';
import * as v from 'valibot';
import { CATEGORIES, getCategory, getSubcategory, HUB_SLUG, isCategorySlug } from './taxonomy';

const CONTENT_DIR = resolve(process.cwd(), 'content');

const DateField = v.pipe(
  v.union([v.string(), v.date()]),
  v.transform((val) => (val instanceof Date ? val.toISOString().slice(0, 10) : val.trim())),
  v.regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD date'),
);

const FrontmatterSchema = v.object({
  title: v.pipe(v.string(), v.minLength(1)),
  description: v.pipe(v.string(), v.minLength(1)),
  slug: v.pipe(v.string(), v.regex(/^[a-z0-9-]+$/)),
  hub: v.literal(HUB_SLUG),
  category: v.pipe(v.string(), v.minLength(1)),
  subcategory: v.pipe(v.string(), v.minLength(1)),
  tags: v.array(v.string()),
  type: v.picklist(['pillar', 'supporting']),
  tldr: v.pipe(v.string(), v.minLength(1)),
  author: v.pipe(v.string(), v.minLength(1)),
  published: DateField,
  updated: DateField,
  lastChecked: DateField,
  ymyl: v.boolean(),
  sensitive: v.boolean(),
  sources: v.array(v.pipe(v.string(), v.url())),
});

export type PostFrontmatter = v.InferOutput<typeof FrontmatterSchema>;

export interface TocHeading {
  readonly id: string;
  readonly text: string;
  readonly depth: 2 | 3 | 4;
}

export interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

export interface PostSummary extends PostFrontmatter {
  readonly filePath: string;
  readonly readingMinutes: number;
  readonly wordCount: number;
  readonly headings: readonly TocHeading[];
  readonly faqs: readonly FaqEntry[];
}

export interface PostRecord extends PostSummary {
  readonly body: string;
}

const RESERVED_SLUGS = new Set(['posts', 'glossary', 'page', 'privacy', '404', 'sitemap.xml', 'pagefind']);

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/<[^>]+>/g, '')
    .trim();
}

export function extractHeadings(markdown: string): TocHeading[] {
  const slugger = new GithubSlugger();
  const headings: TocHeading[] = [];
  let inFence = false;

  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (/^(`{3,}|~{3,})/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^(#{2,4})\s+(.+?)\s*#*$/.exec(line);
    if (!match) continue;
    const hashes = match[1];
    const rawText = match[2];
    if (!hashes || !rawText) continue;
    const text = stripInlineMarkdown(rawText);
    if (!text) continue;
    const depth = hashes.length as 2 | 3 | 4;
    headings.push({
      id: slugger.slug(text),
      text,
      depth,
    });
  }

  return headings;
}

/**
 * Extracts FAQ pairs from a `## Frequently asked questions` section where questions are
 * bold lines (`**Question?**`) or `### Question?` headings followed by an answer paragraph.
 */
export function extractFaqs(markdown: string): FaqEntry[] {
  const lines = markdown.split(/\r?\n/);
  let inFaq = false;
  let inFence = false;
  const faqs: FaqEntry[] = [];
  let currentQuestion: string | null = null;
  let answerLines: string[] = [];

  const flush = (): void => {
    if (currentQuestion) {
      const answer = stripInlineMarkdown(answerLines.join(' ').replace(/\s+/g, ' ').trim());
      if (answer.length > 0) {
        faqs.push({ question: currentQuestion, answer });
      }
    }
    currentQuestion = null;
    answerLines = [];
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (/^(`{3,}|~{3,})/.test(trimmed)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    if (/^##\s+/.test(trimmed)) {
      if (inFaq) {
        flush();
        break;
      }
      if (/^##\s+(?:frequently asked questions|faq)\b/i.test(trimmed)) {
        inFaq = true;
      }
      continue;
    }

    if (!inFaq) continue;

    const boldQ = /^\*\*(.+?\?)\*\*$/.exec(trimmed);
    const h3Q = /^###\s+(.+?\?)$/.exec(trimmed);
    if (boldQ?.[1] || h3Q?.[1]) {
      flush();
      currentQuestion = stripInlineMarkdown(boldQ?.[1] ?? h3Q?.[1] ?? '');
      continue;
    }

    if (currentQuestion) {
      if (trimmed.length === 0) {
        if (answerLines.length > 0) flush();
      } else {
        answerLines.push(trimmed);
      }
    }
  }

  if (inFaq) flush();
  return faqs;
}

export function countProseWords(markdown: string): number {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[A-Z][A-Za-z0-9]*\b[^<>]*\/>/g, ' ')
    .replace(/<\/?[A-Z][A-Za-z0-9]*\b[^>]*>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#*|>`_-]/g, ' ');
  const tokens = cleaned.trim().split(/\s+/).filter(Boolean);
  return tokens.length;
}

function walkMdx(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkMdx(full));
    } else if (entry.name.endsWith('.mdx')) {
      results.push(full);
    }
  }
  return results.sort();
}

let cachedPosts: readonly PostRecord[] | null = null;

export function getAllPosts(): readonly PostRecord[] {
  if (cachedPosts) return cachedPosts;

  const files = walkMdx(CONTENT_DIR);
  const seenSlugs = new Set<string>();
  const posts: PostRecord[] = [];

  for (const file of files) {
    const raw = readFileSync(file, 'utf8');
    const parsed = matter(raw);
    const rel = relative(CONTENT_DIR, file).replaceAll('\\', '/');
    const fm = v.parse(FrontmatterSchema, parsed.data);

    if (seenSlugs.has(fm.slug)) {
      throw new Error(`Duplicate post slug "${fm.slug}" in ${rel}`);
    }
    if (isCategorySlug(fm.slug) || RESERVED_SLUGS.has(fm.slug)) {
      throw new Error(`Post slug "${fm.slug}" in ${rel} collides with a category or reserved route`);
    }
    if (!getCategory(fm.category)) {
      throw new Error(`Unknown category "${fm.category}" in ${rel}`);
    }
    if (!getSubcategory(fm.category, fm.subcategory)) {
      throw new Error(`Unknown subcategory "${fm.category}/${fm.subcategory}" in ${rel}`);
    }

    seenSlugs.add(fm.slug);
    const wordCount = countProseWords(parsed.content);
    const readingMinutes = Math.max(1, Math.round(wordCount / 220));

    posts.push({
      ...fm,
      filePath: rel,
      wordCount,
      readingMinutes,
      headings: extractHeadings(parsed.content),
      faqs: extractFaqs(parsed.content),
      body: parsed.content,
    });
  }

  // Pillars first among same-date posts, then newest updated date, then alphabetical title.
  posts.sort((a, b) => {
    const dateDiff = b.updated.localeCompare(a.updated);
    if (dateDiff !== 0) return dateDiff;
    if (a.type !== b.type) return a.type === 'pillar' ? -1 : 1;
    return a.title.localeCompare(b.title);
  });

  cachedPosts = posts;
  return posts;
}

export function getPostBySlug(slug: string): PostRecord | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getPostsByCategory(categorySlug: string): readonly PostRecord[] {
  return getAllPosts().filter((post) => post.category === categorySlug);
}

export function getPostsBySubcategory(categorySlug: string, subcategorySlug: string): readonly PostRecord[] {
  return getAllPosts().filter(
    (post) => post.category === categorySlug && post.subcategory === subcategorySlug,
  );
}

export function getAllPostSlugs(): ReadonlySet<string> {
  return new Set(getAllPosts().map((post) => post.slug));
}

/**
 * Deterministic build-time related posts scoring (no runtime AI):
 * - Same subcategory: +4
 * - Same category: +3
 * - Each shared tag: +2
 * - Pillar guide bonus: +1
 */
export function getRelatedPosts(target: PostSummary, limit = 3): readonly PostSummary[] {
  const tagSet = new Set(target.tags.map((t) => t.toLowerCase()));
  const scored = getAllPosts()
    .filter((candidate) => candidate.slug !== target.slug)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === target.category) score += 3;
      if (candidate.category === target.category && candidate.subcategory === target.subcategory) {
        score += 4;
      }
      for (const tag of candidate.tags) {
        if (tagSet.has(tag.toLowerCase())) score += 2;
      }
      if (candidate.type === 'pillar') score += 1;
      return { candidate, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.candidate.title.localeCompare(b.candidate.title);
    });

  return scored.slice(0, limit).map((row) => row.candidate);
}

export function getCategoryCounts(): ReadonlyMap<string, number> {
  const counts = new Map<string, number>();
  for (const category of CATEGORIES) counts.set(category.slug, 0);
  for (const post of getAllPosts()) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  }
  return counts;
}

export function getSubcategoryCounts(): ReadonlyMap<string, number> {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    const key = `${post.category}/${post.subcategory}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}
