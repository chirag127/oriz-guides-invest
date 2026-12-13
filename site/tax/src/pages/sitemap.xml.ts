import type { APIRoute } from 'astro';
import { allMeta } from '@/lib/posts';
import { staticPaths } from '@/lib/routes';
import { HUB } from '@/lib/taxonomy';

export const GET: APIRoute = async () => {
  const posts = await allMeta();
  const updated = new Map(posts.map((p) => [p.slug, p.updated]));
  const entries = [
    { path: '', priority: 1 },
    { path: 'glossary/', priority: 0.4 },
    ...staticPaths(posts).map((segments) => {
      const slug = segments.length === 1 ? updated.get(segments[0] ?? '') : undefined;
      return { path: `${segments.join('/')}/`, lastmod: slug, priority: slug ? 0.8 : 0.5 };
    }),
  ] as { path: string; lastmod?: string; priority: number }[];
  const body = entries
    .map(
      (e) =>
        `<url><loc>${new URL(e.path, HUB.url).href}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}<priority>${e.priority}</priority></url>`,
    )
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
