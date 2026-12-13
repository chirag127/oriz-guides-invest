// @ts-check

import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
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
    smartypants: false,
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
  integrations: [react(), mdx({ remarkPlugins: [remarkMermaid, remarkGlossary, remarkBase] })],
  vite: {
    plugins: [tailwindcss()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  },
});
