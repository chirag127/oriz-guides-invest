// Loads the compiled MDX module of a post (Astro compiles content/**/*.mdx at build time).
import type { MDXInstance } from 'astro';

type PostModule = MDXInstance<Record<string, unknown>>;

const modules = import.meta.glob<PostModule>('/content/**/*.mdx');

export async function loadPostModule(filePath: string): Promise<PostModule> {
  const loader = modules[`/content/${filePath}`];
  if (!loader) throw new Error(`No MDX module for ${filePath}`);
  return loader();
}
