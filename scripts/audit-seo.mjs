import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const config = JSON.parse(await readFile('site.config.json', 'utf8'));
const live = process.argv.includes('--live');
const report = JSON.parse(await readFile('.seo/build-report.json', 'utf8'));
const origin = live ? config.canonicalOrigin : report.origin;
async function get(route, expectIndexable = false) {
  if (!live) return readFile(join('dist', route, route.endsWith('/') ? 'index.html' : ''), 'utf8');
  const response = await fetch(origin + route, { signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, 200, `${route}: HTTP ${response.status}`);
  if (expectIndexable)
    assert.doesNotMatch(
      response.headers.get('x-robots-tag') || '',
      /noindex/i,
      `${route}: HTTP noindex overrides page policy`,
    );
  return response.text();
}
const robots = await get('/robots.txt');
assert.match(robots, /User-agent: \*\s+Allow: \//, 'Global crawling is blocked');
assert.match(robots, /User-agent: OAI-SearchBot\s+Allow: \//, 'AI search crawler is blocked');
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`), 'Sitemap origin is incorrect');
const sitemap = await get('/sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert.ok(urls.length, 'Sitemap is empty');
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URL');
for (const target of urls) {
  const parsed = new URL(target);
  assert.equal(parsed.origin, origin, 'Sitemap includes foreign origin');
  const html = await get(parsed.pathname, true);
  assert.match(
    html,
    /name="robots" content="index, follow/,
    `${target}: sitemap page is not indexable`,
  );
  assert.ok(html.includes(`rel="canonical" href="${target}"`), `${target}: wrong canonical`);
  assert.doesNotMatch(html, /huidong-shoes\.example/, `${target}: placeholder domain`);
  assert.doesNotMatch(
    html,
    /DEMO-\d|Atelier 01|Coastal Studio|Forme Footwear/,
    `${target}: demo supplier/product leaks into public content`,
  );
  for (const match of html.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  ))
    JSON.parse(match[1]);
  for (const match of html.matchAll(/<link rel="alternate" hreflang="[^"]+" href="([^"]+)"/g)) {
    assert.ok(
      urls.includes(match[1]),
      `${target}: alternate points to non-indexable page ${match[1]}`,
    );
  }
}
for (const route of [
  '/en/products/epure-01/',
  '/en/products/sandals/',
  '/en/search/',
  '/ar/news/a-better-sourcing-brief/',
]) {
  const html = await get(route);
  assert.match(
    html,
    /name="robots" content="noindex, follow"/,
    `${route}: demo/empty/fallback must stay noindex`,
  );
  assert.ok(!urls.includes(origin + route), `${route}: excluded page appears in sitemap`);
  assert.doesNotMatch(
    html,
    /rel="alternate" hreflang=/,
    `${route}: excluded translation advertised as alternate`,
  );
}
console.log(
  `SEO audit passed (${live ? 'live HTTPS' : 'local build'}): ${urls.length} indexable URLs, canonical origins, crawl policy, JSON-LD and demo/translation exclusions.`,
);
