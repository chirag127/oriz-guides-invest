// Pure helpers for ordering, related posts and pagination. Computed at build time; nothing runs in the browser.

export interface PostMeta {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly subcategory: string;
  readonly tags: readonly string[];
  readonly type: 'pillar' | 'supporting';
  readonly updated: string;
}

export const PAGE_SIZE = 12;

/** Newest `updated` first, then pillars, then title. */
export function compareNewest(a: PostMeta, b: PostMeta): number {
  if (a.updated !== b.updated) return a.updated < b.updated ? 1 : -1;
  if (a.type !== b.type) return a.type === 'pillar' ? -1 : 1;
  return a.title.localeCompare(b.title);
}

/** Scores other posts by shared subcategory (3), category (1) and tags (2 each). Posts with score 0 are dropped. */
export function relatedPosts<T extends PostMeta>(post: PostMeta, all: readonly T[], limit = 4): T[] {
  const tags = new Set(post.tags);
  return all
    .filter((other) => other.slug !== post.slug)
    .map((other) => {
      let score = 0;
      if (other.category === post.category) score += 1;
      if (other.category === post.category && other.subcategory === post.subcategory) score += 3;
      for (const tag of other.tags) if (tags.has(tag)) score += 2;
      return { other, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || compareNewest(a.other, b.other))
    .slice(0, limit)
    .map(({ other }) => other);
}

/** The pillar guide a post belongs to: a pillar in the same subcategory, else in the same category. */
export function pillarFor<T extends PostMeta>(post: PostMeta, all: readonly T[]): T | undefined {
  const pillars = all.filter((other) => other.type === 'pillar' && other.slug !== post.slug);
  return (
    pillars.find((p) => p.category === post.category && p.subcategory === post.subcategory) ??
    pillars.find((p) => p.category === post.category)
  );
}

export function pageCount(total: number, size = PAGE_SIZE): number {
  return Math.max(1, Math.ceil(total / size));
}

export function paginate<T>(items: readonly T[], page: number, size = PAGE_SIZE): T[] {
  return items.slice((page - 1) * size, page * size);
}
