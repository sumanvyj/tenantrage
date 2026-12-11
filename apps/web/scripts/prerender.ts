// Writes the build-time pages, one HTML file for each page in each language
// (dist/california/mold/index.html, dist/es/california/mold/index.html, ...),
// a 404.html per language, and the sitemap.
// Runs after `vite build` (the app) and `vite build --ssr` (src/prerender.tsx).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const ssr = join(root, 'dist-ssr');

const { pages, sitemap } = (await import(
  pathToFileURL(join(ssr, 'prerender.js')).href
)) as typeof import('../src/prerender.tsx');

const template = readFileSync(join(dist, 'index.html'), 'utf8');
const HEAD = /<!-- page-head -->[\s\S]*?<!-- \/page-head -->/;
const LANG = '<html lang="en">';
const ROOT = '<div id="root"></div>';
if (
  !HEAD.test(template) ||
  !template.includes(ROOT) ||
  !template.includes(LANG)
)
  throw new Error('index.html is missing the page-head markers or #root');

let count = 0;
for (const page of pages()) {
  const html = template
    .replace(LANG, `<html lang="${page.locale}">`)
    .replace(HEAD, () => page.head)
    .replace(ROOT, () => `<div id="root">${page.body}</div>`);
  const out = join(dist, page.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  count++;
}
writeFileSync(join(dist, 'sitemap.xml'), sitemap());
rmSync(ssr, { recursive: true, force: true });
console.log(`Wrote ${count} pages and sitemap.xml.`);
