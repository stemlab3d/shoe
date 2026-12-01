import test from 'node:test';
import assert from 'node:assert/strict';
import { geoArticles } from '../src/data/geo-articles';
import { articles } from '../src/data/catalog';
import { getPageSeo } from '../src/seo';

test('ten GEO articles answer distinct briefs with substantial original editorial content', () => {
  assert.equal(geoArticles.length, 10);
  assert.equal(new Set(geoArticles.map((a) => a.id)).size, 10);
  assert.equal(new Set(articles.map((a) => a.id)).size, articles.length);
  for (const article of geoArticles) {
    const content = [
      article.title,
      article.intro,
      ...article.paragraphs,
      ...(article.sections || []).flatMap((s) => [s.heading, s.body, ...(s.items || [])]),
      ...(article.faq || []).flatMap((f) => [f.question, f.answer]),
    ].join(' ');
    const words = content.trim().split(/\s+/).length;
    assert.ok(words >= 500, `${article.id}: ${words} words is below the editorial brief`);
    assert.ok(article.approved && article.author && article.updatedAt);
    assert.ok((article.faq || []).length >= 2);
    assert.doesNotMatch(content, /DEMO-\d|Atelier 01|Coastal Studio|Forme Footwear/);
    for (const kind of ['manufacturer', 'product', 'industry'])
      assert.ok(
        article.relatedLinks?.some((l) => l.kind === kind),
        `${article.id}: missing ${kind} reference`,
      );
    for (const link of [
      ...(article.relatedLinks || []).map((l) => l.url),
      ...(article.sources || []).map((s) => s.url),
    ]) {
      assert.equal(new URL(link).protocol, 'https:');
      assert.ok(!link.includes('.example'), `${article.id}: placeholder source`);
    }
    assert.ok(article.sources?.some((s) => new URL(s.url).hostname.endsWith('huidong.gov.cn')));
  }
});

test('GEO articles are indexable only in their authored language and expose source citations', () => {
  for (const article of geoArticles) {
    const en = getPageSeo(`/en/news/${article.id}/`, 'https://www.huidongshoes.com', true);
    assert.equal(en.indexable, true);
    assert.deepEqual(
      en.alternates.map((a) => a.locale),
      ['en'],
    );
    const schema = en.structuredData.find((s) => s['@type'] === 'Article');
    assert.deepEqual(
      schema?.citation,
      article.sources?.map((s) => s.url),
    );
    const ar = getPageSeo(`/ar/news/${article.id}/`, 'https://www.huidongshoes.com', true);
    assert.equal(ar.indexable, false);
    assert.equal(ar.canonical, en.canonical);
  }
});
