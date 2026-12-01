import test from 'node:test';
import assert from 'node:assert/strict';
import { resolvePublishing, robotsText, sitemapXml } from '../scripts/publishing.mjs';

const config = {
  canonicalOrigin: 'https://www.huidongshoes.com',
  publicIndexing: true,
  productionBranch: 'main',
  indexNowKey: 'c48dc46e5d6c49e0b1dd28b37e66a5f2',
};
test('production defaults to the real origin while respecting an explicit indexing stop', () => {
  assert.equal(resolvePublishing(config, {}).origin, config.canonicalOrigin);
  assert.equal(resolvePublishing(config, {}).indexing, true);
  assert.equal(resolvePublishing(config, { PUBLIC_INDEXING: 'false' }).indexing, false);
  assert.throws(() => resolvePublishing(config, { PUBLIC_INDEXING: 'yes' }));
});
test('Cloudflare preview branches cannot opt into production indexing', () => {
  assert.equal(
    resolvePublishing(config, { CF_PAGES_BRANCH: 'feature/seo', PUBLIC_INDEXING: 'true' }).indexing,
    false,
  );
  assert.equal(resolvePublishing(config, { CF_PAGES_BRANCH: 'main' }).indexing, true);
});
test('placeholder, credential, path and insecure public origins fail before publication', () => {
  for (const origin of [
    'https://huidong-shoes.example',
    'https://user:pass@www.huidongshoes.com',
    'https://www.huidongshoes.com/en/',
    'https://www.huidongshoes.com?x=1',
    'http://www.huidongshoes.com',
    'https://127.0.0.1',
  ])
    assert.throws(() => resolvePublishing(config, { SITE_URL: origin }));
});
test('search crawlers can read noindex pages while APIs and GPTBot remain disallowed', () => {
  const robots = robotsText(config.canonicalOrigin, true);
  assert.match(robots, /User-agent: \*\nAllow: \/\nDisallow: \/api\//);
  assert.match(robots, /User-agent: OAI-SearchBot\nAllow: \//);
  assert.match(robots, /User-agent: GPTBot\nDisallow: \//);
  assert.doesNotMatch(robots, /Disallow: \/en\/products/);
  assert.match(robotsText(config.canonicalOrigin, false), /^User-agent: \*\nDisallow: \/\n/);
});
test('sitemap uses supplied eligible URLs, reciprocal alternates and actual content dates', () => {
  const xml = sitemapXml([
    {
      canonical: 'https://www.huidongshoes.com/en/',
      alternates: [{ locale: 'en', href: 'https://www.huidongshoes.com/en/' }],
    },
    {
      canonical: 'https://www.huidongshoes.com/en/news/a/',
      lastModified: '2026-12-02',
      alternates: [],
    },
  ]);
  assert.match(xml, /xmlns:xhtml/);
  assert.equal((xml.match(/<lastmod>/g) || []).length, 1);
  assert.match(xml, /<lastmod>2026-12-02<\/lastmod>/);
  assert.doesNotMatch(xml, /DEMO|\.example/);
});
