// After `astro build`: check every HTML page uses the base path for assets, build the Pagefind index,
// and fail when the output would exceed the Worker file budget.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const BASE_PATH = '/blog/invest';
const MAX_FILES = 19_000;
const out = resolve(process.cwd(), 'dist');

if (!existsSync(out)) {
  console.error('Missing dist/. Run astro build first.');
  process.exit(1);
}

function allFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? allFiles(full) : [full];
  });
}

const html = allFiles(out).filter((file) => file.endsWith('.html'));
const bad = html.filter((file) => /(?:src|href)="\/_astro\//.test(readFileSync(file, 'utf8')));
if (bad.length > 0) {
  console.error(`HTML without the ${BASE_PATH} base path on /_astro/ URLs: ${bad.join(', ')}`);
  process.exit(1);
}

// Pagefind indexes the built HTML. Its bundle lands in dist/pagefind/ (served at /blog/invest/pagefind/).
const pagefindBin = resolve(
  process.cwd(),
  'node_modules',
  '.bin',
  process.platform === 'win32' ? 'pagefind.cmd' : 'pagefind',
);
execFileSync(pagefindBin, ['--site', 'dist', '--output-subdir', 'pagefind'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

const count = allFiles(out).length;
console.log(`postbuild: ${html.length} HTML pages; ${count} files in dist/.`);
if (count > MAX_FILES) {
  console.error(
    `postbuild: ${count} files is above the ${MAX_FILES} limit (Workers allow 20,000 per version).`,
  );
  process.exit(1);
}
console.log(`postbuild: file count OK (limit ${MAX_FILES}).`);
