import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { postSchema } from './lib/schema';

// Posts live at content/<category>/<subcategory>/<slug>.mdx. The entry id is the frontmatter slug.
const posts = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './content',
    generateId: ({ data }) => String(data.slug),
  }),
  schema: postSchema,
});

export const collections = { posts };
