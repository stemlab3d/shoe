import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { locales, languages, isLocale, t } from '../src/i18n';
import { products, manufacturers, brands, categories } from '../src/data/catalog';
import { allRoutes, parseRoute, url } from '../src/routing';

test('supported languages and routes are bounded, unique and consistent', () => {
  assert.equal(locales.length, 8);
  assert.equal(languages.ar.dir, 'rtl');
  assert.equal(isLocale('zz'), false);
  const routes = allRoutes();
  assert.equal(new Set(routes).size, routes.length);
  for (const route of routes) {
    const { locale, segments } = parseRoute(route);
    assert.equal(url(locale, segments.join('/')), route);
  }
  assert.deepEqual(parseRoute('/invalid/path/'), { locale: 'en', segments: ['404'] });
});
test('every product has a valid supplier, category, image and consistent optional brand', () => {
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  for (const p of products) {
    assert.ok(manufacturers.some((m) => m.id === p.manufacturerId));
    assert.ok(categories.some((c) => c.id === p.category));
    assert.ok(existsSync(`public${p.image}`));
    if (p.brandId)
      assert.equal(brands.find((b) => b.id === p.brandId)?.manufacturerId, p.manufacturerId);
    assert.ok(p.demo, 'Current unverified sample records must remain marked as demo.');
    assert.notEqual(p.tag, 'bestSeller', 'No sales evidence has been supplied.');
  }
});
test('required form, preview and navigation copy exists across all languages', () => {
  for (const locale of locales)
    for (const key of [
      'previewNotice',
      'contactTitle',
      'privacyIntro',
      'requiredError',
      'successMessage',
      'heroTitle',
      'products',
    ] as const)
      assert.ok(t(locale, key).trim());
});
