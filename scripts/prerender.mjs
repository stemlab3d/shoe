import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { allRoutes, render } from '../.ssr/entry-server.js';

const origin = (process.env.SITE_URL || 'https://huidong-shoes.example').replace(/\/$/, '');
const parsedOrigin = new URL(origin);
if (
  !['https:', 'http:'].includes(parsedOrigin.protocol) ||
  parsedOrigin.pathname !== '/' ||
  parsedOrigin.search ||
  parsedOrigin.hash ||
  parsedOrigin.username
)
  throw new Error('SITE_URL must be an absolute HTTP(S) origin.');
const indexing = process.env.PUBLIC_INDEXING === 'true';
if (
  indexing &&
  (parsedOrigin.hostname.endsWith('.example') || parsedOrigin.hostname === 'localhost')
)
  throw new Error('A real SITE_URL is required for public indexing.');
const template = await readFile('dist/index.html', 'utf8');
const routes = allRoutes();
const indexableRoutes = [];
async function page(route, destination) {
  const result = render(route, origin, indexing);
  const html = template
    .replace('<title>Huidong Shoes Global</title>', '')
    .replace('<html lang="en" dir="ltr">', `<html lang="${result.locale}" dir="${result.dir}">`)
    .replace('<!--app-head-->', result.head)
    .replace('<div id="root">', `<div id="root" data-path="${route}">`)
    .replace('<!--app-html-->', result.html);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, html);
  if (result.indexable) indexableRoutes.push(route);
}
for (const route of routes) await page(route, path.join('dist', route, 'index.html'));
await page('/en/', 'dist/index.html');
await page('/en/404/', 'dist/404.html');
for (const locale of ['en', 'es', 'pt', 'fr', 'ar', 'de', 'ru', 'it'])
  await page(`/${locale}/404/`, `dist/${locale}/404.html`);
const unique = [...new Set(indexableRoutes)];
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${unique.map((route) => `\n<url><loc>${origin}${route}</loc></url>`).join('')}\n</urlset>`,
);
await writeFile(
  'dist/robots.txt',
  `User-agent: *\n${unique.length ? 'Allow: /\nDisallow: /api/' : 'Disallow: /'}\nSitemap: ${origin}/sitemap.xml\n`,
);
await writeFile('dist/_redirects', '/ /en/ 302\n');
await writeFile(
  'dist/_routes.json',
  JSON.stringify({ version: 1, include: ['/api/*'], exclude: [] }),
);
console.log(
  `Generated ${routes.length} localized pages, root and 9 error documents. ${unique.length} indexable routes (preview content stays noindex).`,
);
