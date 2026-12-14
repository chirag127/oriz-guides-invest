// @ts-check

import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';
import { remarkChecklist } from './src/lib/checklist.ts';
import { remarkGlossaryTerms, remarkMermaidBlocks } from './src/lib/remark.ts';

export default defineConfig({
  site: 'https://oriz.in',
  base: '/blog/invest',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    processor: unified({ remarkPlugins: [remarkChecklist, remarkMermaidBlocks, remarkGlossaryTerms] }),
  },
  integrations: [
    react(),
    mdx({
      smartypants: false,
      syntaxHighlight: false,
    }),
    sitemap({ filter: (page) => !page.includes('/404') && !/\/page\/1\/$/.test(page) }),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) } },
  },
});
