// Glue between the Astro content collection and the pure helpers. Build time only.
import { type CollectionEntry, getCollection } from 'astro:content';
import { compareNewest, type PostMeta } from './related';

export type Post = CollectionEntry<'posts'>;

export function toMeta(post: Post): PostMeta {
  const d = post.data;
  return {
    slug: d.slug,
    title: d.title,
    description: d.description,
    category: d.category,
    subcategory: d.subcategory,
    tags: d.tags,
    type: d.type,
    updated: d.updated,
  };
}

let cache: Promise<Post[]> | undefined;

export function allPosts(): Promise<Post[]> {
  cache ??= getCollection('posts').then((posts) => posts.sort((a, b) => compareNewest(toMeta(a), toMeta(b))));
  return cache;
}

export async function allMeta(): Promise<PostMeta[]> {
  return (await allPosts()).map(toMeta);
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await allPosts()).find((post) => post.data.slug === slug);
}
