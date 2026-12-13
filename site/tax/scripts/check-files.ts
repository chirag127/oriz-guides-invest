// Cloudflare Workers static assets allow 20,000 files per version (Free plan). Fail well before that.
// Usage: node scripts/check-files.ts [outDir] [--max=19000]
import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const args = process.argv.slice(2);
const maxArg = args.find((arg) => arg.startsWith('--max='));
const MAX = maxArg ? Number(maxArg.split('=')[1]) : 19000;
const out = resolve(process.cwd(), args.find((arg) => !arg.startsWith('--')) ?? 'dist');

if (!existsSync(out)) {
  console.error(`Missing ${out}. Run npm run build first.`);
  process.exit(1);
}

function count(dir: string): number {
  return readdirSync(dir, { withFileTypes: true }).reduce(
    (sum, entry) => sum + (entry.isDirectory() ? count(join(dir, entry.name)) : 1),
    0,
  );
}

const files = count(out);
if (files > MAX) {
  console.error(`File count FAILED: ${files} files in dist/ (limit ${MAX}; Workers allow 20,000).`);
  process.exit(1);
}
console.log(`File count OK: ${files} files in dist/ (limit ${MAX}).`);
