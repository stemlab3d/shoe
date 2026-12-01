import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { loadEnv } from 'vite';
import { allRoutes, render } from '../.ssr/entry-server.js';
import { resolvePublishing, robotsText, sitemapXml } from './publishing.mjs';

const config = JSON.parse(await readFile('site.config.json', 'utf8'));
const env = {
  ...loadEnv('production', process.cwd(), [
    'SITE_URL',
    'PUBLIC_INDEXING',
    'INDEXNOW_KEY',
    'GOOGLE_SITE_VERIFICATION',
    'BING_SITE_VERIFICATION',
  ]),
  ...process.env,
};
const { origin, indexing, indexNowKey, previewBranch } = resolvePublishing(config, env);
const template = await readFile('dist/index.html', 'utf8');
const routes = allRoutes();
const published = new Map();
const excluded = [];
const escapeAttribute = (s) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const verification = [
  ['google-site-verification', env.GOOGLE_SITE_VERIFICATION],
  ['msvalidate.01', env.BING_SITE_VERIFICATION],
]
  .filter(([, value]) => value)
  .map(([name, value]) => `<meta name="${name}" content="${escapeAttribute(value)}" />`)
  .join('\n');

async function page(route, destination, record = false) {
  const result = render(route, origin, indexing);
  const html = template
    .replace('<title>Huidong Shoes Global</title>', '')
    .replace('<html lang="en" dir="ltr">', `<html lang="${result.locale}" dir="${result.dir}">`)
    .replace('<!--app-head-->', result.head + '\n' + verification)
    .replace('<div id="root">', `<div id="root" data-path="${route}">`)
    .replace('<!--app-html-->', result.html);
  if (html.includes('huidong-shoes.example'))
    throw new Error(`Placeholder domain remains on ${route}`);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, html);
  if (record && result.indexable)
    published.set(route, {
      canonical: `${origin}${route}`,
      lastModified: result.lastModified,
      alternates: result.alternates,
    });
  else if (record) excluded.push(route);
}
for (const route of routes) await page(route, path.join('dist', route, 'index.html'), true);
await page('/en/', 'dist/index.html');
await page('/en/404/', 'dist/404.html');
for (const locale of ['en', 'es', 'pt', 'fr', 'ar', 'de', 'ru', 'it'])
  await page(`/${locale}/404/`, `dist/${locale}/404.html`);
await writeFile('dist/sitemap.xml', sitemapXml([...published.values()]));
await writeFile('dist/robots.txt', robotsText(origin, indexing));
if (indexNowKey) await writeFile(`dist/${indexNowKey}.txt`, indexNowKey);
await writeFile('dist/_redirects', '/ /en/ 302\n');
await writeFile(
  'dist/_routes.json',
  JSON.stringify({ version: 1, include: ['/api/*'], exclude: [] }),
);
await mkdir('.seo', { recursive: true });
await writeFile(
  '.seo/build-report.json',
  JSON.stringify(
    {
      origin,
      indexing,
      previewBranch,
      generatedPages: routes.length,
      indexable: [...published.keys()],
      excluded,
    },
    null,
    2,
  ),
);
console.log(
  `Generated ${routes.length} localized pages. ${published.size} indexable; ${excluded.length} excluded by page-level policy. Origin: ${origin}${previewBranch ? ' (preview branch: noindex)' : ''}`,
);
