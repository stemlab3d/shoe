import test from 'node:test';
import assert from 'node:assert/strict';
import { products, manufacturers, brands, articles, site } from '../src/data/catalog';
import { getPageSeo, isPageIndexable, renderSeoHead, type SeoCatalog } from '../src/seo';

const origin = 'https://www.huidongshoes.com';
function fixture(): SeoCatalog {
  const supplier = {
    ...manufacturers[0],
    demo: false,
    description: { en: 'Approved supplier profile.', es: 'Perfil aprobado.' },
  };
  const brand = { ...brands[0], demo: false, description: { en: 'Approved brand profile.' } };
  const product = {
    ...products[0],
    demo: false,
    name: { en: 'Approved pumps', es: 'Zapatos aprobados' },
    description: {
      en: 'A unique supplier-confirmed product description.',
      es: 'Descripción confirmada del producto.',
    },
  };
  return {
    products: [product, ...products.slice(1)],
    manufacturers: [supplier, ...manufacturers.slice(1)],
    brands: [brand, ...brands.slice(1)],
    articles: [
      {
        ...articles[0],
        approved: true,
        updatedAt: '2026-12-02',
        author: 'Huidong Shoes Global editorial team',
      },
    ],
    site,
  };
}

test('public educational pages can be indexed while demo records stay excluded', () => {
  for (const route of ['/en/', '/es/about/', '/ar/oem/'])
    assert.equal(getPageSeo(route, origin, true).indexable, true);
  for (const route of [
    '/en/products/epure-01/',
    '/en/manufacturers/atelier-01/',
    '/en/brands/atelier-edit/',
    '/en/products/',
    '/en/manufacturers/',
    '/en/brands/',
    '/en/products/sandals/',
    '/en/search/',
    '/en/404/',
    '/en/contact/',
    '/en/privacy/',
    '/en/cookies/',
    '/en/unknown/',
    '/en/about/unknown/',
  ]) {
    assert.equal(getPageSeo(route, origin, true).indexable, false, route);
    assert.deepEqual(getPageSeo(route, origin, true).alternates, [], route);
  }
  assert.equal(getPageSeo('/en/', origin, false).indexable, false);
});

test('one ready record opens only its valid pages without unblocking unrelated demos', () => {
  const catalog = fixture();
  for (const route of [
    '/en/products/epure-01/',
    '/en/manufacturers/atelier-01/',
    '/en/brands/atelier-edit/',
    '/en/products/',
    '/en/manufacturers/',
    '/en/brands/',
    '/en/products/high-heels/',
  ])
    assert.equal(isPageIndexable(route, catalog), true, route);
  for (const route of [
    '/en/products/azur-02/',
    '/en/products/boots/',
    '/fr/products/epure-01/',
    '/es/brands/atelier-edit/',
  ])
    assert.equal(isPageIndexable(route, catalog), false, route);
});

test('a product requires an eligible supplier and consistent eligible brand relationship', () => {
  const demoSupplier = fixture();
  demoSupplier.manufacturers[0].demo = true;
  assert.equal(isPageIndexable('/en/products/epure-01/', demoSupplier), false);
  const demoBrand = fixture();
  demoBrand.brands[0].demo = true;
  assert.equal(isPageIndexable('/en/products/epure-01/', demoBrand), false);
  const wrongBrand = fixture();
  wrongBrand.brands[0].manufacturerId = 'another-company';
  assert.equal(isPageIndexable('/en/products/epure-01/', wrongBrand), false);
  const noBrand = fixture();
  delete noBrand.products[0].brandId;
  assert.equal(isPageIndexable('/es/products/epure-01/', noBrand), true);
});

test('alternates include only complete indexable translations and descriptions are specific', () => {
  const catalog = fixture();
  delete catalog.products[0].brandId;
  const seo = getPageSeo('/en/products/epure-01/', origin, true, catalog);
  assert.deepEqual(
    seo.alternates.map((a) => a.locale),
    ['en', 'es'],
  );
  assert.equal(seo.canonical, `${origin}/en/products/epure-01/`);
  assert.match(seo.description, /unique supplier-confirmed/);
  assert.match(seo.description, /DEMO-001/);
  assert.match(renderSeoHead(seo), /hreflang="x-default"/);
  delete catalog.products[0].description!.en;
  const spanish = getPageSeo('/es/products/epure-01/', origin, true, catalog);
  assert.deepEqual(
    spanish.alternates.map((a) => a.locale),
    ['es'],
  );
  assert.doesNotMatch(renderSeoHead(spanish), /hreflang="x-default"/);
});

test('approved English editorial has Article data; fallback and drafts are excluded', () => {
  const catalog = fixture();
  const seo = getPageSeo(`/en/news/${articles[0].id}/`, origin, true, catalog);
  assert.equal(seo.indexable, true);
  assert.equal(seo.lastModified, '2026-12-02');
  assert.ok(seo.structuredData.some((item) => item['@type'] === 'Article'));
  assert.deepEqual(
    seo.alternates.map((a) => a.locale),
    ['en'],
  );
  assert.equal(isPageIndexable('/en/news/', catalog), true);
  assert.equal(isPageIndexable('/es/news/', catalog), false);
  assert.equal(isPageIndexable(`/es/news/${articles[0].id}/`, catalog), false);
  catalog.articles[0].approved = false;
  assert.equal(isPageIndexable(`/en/news/${articles[0].id}/`, catalog), false);
});

test('structured data contains actual facts without invented offers, ratings or operators', () => {
  const catalog = fixture();
  const seo = getPageSeo('/en/products/epure-01/', origin, true, catalog);
  const product = seo.structuredData.find((item) => item['@type'] === 'Product');
  assert.ok(product);
  assert.equal(product.sku, 'DEMO-001');
  assert.equal(product.offers, undefined);
  assert.equal(product.aggregateRating, undefined);
  const home = getPageSeo('/en/', origin, true, catalog);
  assert.ok(home.structuredData.some((item) => item['@type'] === 'WebSite'));
  assert.equal(
    home.structuredData.some((item) => item['@type'] === 'Organization'),
    false,
  );
  const demo = getPageSeo('/en/products/azur-02/', origin, true, catalog);
  assert.equal(
    demo.structuredData.some((item) => item['@type'] === 'Product'),
    false,
  );
});

test('metadata escapes HTML and script-closing text while retaining parseable JSON', () => {
  const catalog = fixture();
  catalog.products[0].name!.en = '<script>alert("x")</script>';
  catalog.products[0].description!.en = 'Quoted "title" </script><script>alert(1)</script>';
  const head = renderSeoHead(getPageSeo('/en/products/epure-01/', origin, true, catalog));
  assert.doesNotMatch(head, /<script>alert/);
  assert.match(head, /&lt;script&gt;/);
  for (const match of head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const data = JSON.parse(match[1]);
    if (data['@type'] === 'Product') assert.equal(data.name, catalog.products[0].name!.en);
  }
});
