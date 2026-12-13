// @ts-check

import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { remarkGlossaryTerms, remarkMermaidBlocks } from './src/lib/remark.ts';

export default defineConfig({
  site: 'https://oriz.in',
  base: '/blog/invest',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    react(),
    mdx({
      smartypants: false,
      syntaxHighlight: false,
      remarkPlugins: [remarkMermaidBlocks, remarkGlossaryTerms],
    }),
    sitemap({ filter: (page) => !page.includes('/404') && !/\/page\/1\/$/.test(page) }),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) } },
  },
});
