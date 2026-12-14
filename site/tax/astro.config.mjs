// @ts-check

import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';
import { remarkChecklist } from './src/lib/checklist.ts';
import { remarkBase } from './src/lib/remark-base.ts';
import { remarkGlossary } from './src/lib/remark-glossary.ts';
import { remarkMermaid } from './src/lib/remark-mermaid.ts';

export default defineConfig({
  site: 'https://oriz.in',
  base: '/blog/tax',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
    processor: unified({
      smartypants: false,
      remarkPlugins: [remarkChecklist, remarkMermaid, remarkGlossary, remarkBase],
    }),
  },
  integrations: [react(), mdx()],
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  },
});
