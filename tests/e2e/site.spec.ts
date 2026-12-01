import { test, expect, type Page } from '@playwright/test';
import { geoArticles } from '../../src/data/geo-articles';

async function fillInquiry(page: Page) {
  await page.getByLabel('Full name').fill('Sample Buyer');
  await page.getByLabel('Business email').fill('buyer@example.com');
  await page.getByLabel('Country / region').fill('United Kingdom');
  await page
    .getByLabel('Your message')
    .fill('Please discuss a custom collection and sample requirements.');
  await page.locator('#consent').check();
}
test('homepage is pre-rendered and hydrates without errors', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  const response = await request.get('/en/');
  const html = await response.text();
  expect(html).toContain('Women’s footwear sourcing in Huidong.');
  expect(html).toContain('hreflang="ar"');
  expect(html).toContain('index, follow, max-image-preview:large');
  expect(html).not.toContain('DEMO-001');
  expect(html).not.toContain('Atelier 01');
  await page.goto('/en/');
  await expect(page.locator('h1')).toContainText('Women’s footwear sourcing in Huidong.');
  await expect(page.locator('.product-card')).toHaveCount(0);
  await expect(page.locator('.supplier-card')).toHaveCount(0);
  await expect(page.locator('.article-card')).toHaveCount(3);
  await page.screenshot({ path: 'test-results/home-desktop.png', fullPage: true });
  expect(errors).toEqual([]);
});
test('product search, category and brand filters work with empty recovery', async ({ page }) => {
  await page.goto('/en/products/');
  await page.getByRole('button', { name: 'High heels', exact: true }).click();
  await expect(page.locator('.product-card')).toHaveCount(2);
  await page.getByLabel('Brand', { exact: true }).selectOption('atelier-edit');
  await expect(page.locator('.product-card')).toHaveCount(1);
  await page.getByRole('searchbox').fill('no-such-style');
  await expect(page.getByRole('heading', { name: 'No matches yet' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).first().click();
  await expect(page.locator('.product-card')).toHaveCount(6);
  await page.getByRole('searchbox').fill('DEMO-003');
  await expect(page.locator('.product-card')).toHaveCount(1);
  await expect(page.locator('.product-card')).toContainText('Terre');
  await page.reload();
  await expect(page.locator('.product-card')).toHaveCount(1);
});
test('supplier filters, details and linked brands work', async ({ page }) => {
  await page.goto('/en/manufacturers/');
  await page.getByLabel('Cooperation', { exact: true }).selectOption('Wholesale');
  await expect(page.locator('.supplier-card')).toHaveCount(2);
  await page.getByRole('searchbox').fill('Coastal');
  await expect(page.locator('.supplier-card')).toHaveCount(1);
  await page.getByRole('link', { name: 'Meet the manufacturer' }).click();
  await expect(page.locator('h1')).toHaveText('Coastal Studio');
  await page.getByRole('link', { name: 'COASTAL FORM' }).click();
  await expect(page.locator('h1')).toHaveText('COASTAL FORM');
});
test('language switch retains product and Arabic direction', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/en/products/epure-01/');
  await page.getByLabel('Language', { exact: true }).selectOption('ar');
  await expect(page).toHaveURL(/\/ar\/products\/epure-01\//);
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('h1')).toHaveText('Épure');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  expect(errors).toEqual([]);
  await page.screenshot({ path: 'test-results/product-arabic.png', fullPage: true });
});
test('product inquiry pre-fills attribution and confirms only server acceptance', async ({
  page,
}) => {
  let payload: Record<string, unknown> = {};
  await page.route('**/api/inquiry', (route) => {
    payload = route.request().postDataJSON();
    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true, inquiryId: 'HD-test-reference' }),
    });
  });
  await page.goto('/en/products/epure-01/');
  await page.getByRole('link', { name: 'Inquire about this style' }).click();
  await expect(page.locator('.inquiry-context')).toContainText('DEMO-001');
  await fillInquiry(page);
  await page.getByRole('button', { name: 'Send inquiry', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Your inquiry has been received.' }),
  ).toBeVisible();
  await expect(page.locator('.form-success')).toContainText('HD-test-reference');
  expect(payload.productId).toBe('epure-01');
  expect(payload.manufacturerId).toBe('atelier-01');
  expect(payload.type).toBe('product');
  expect(payload.sourceUrl).toBe('http://127.0.0.1:4173/en/products/epure-01/');
});
test('validation and failed delivery preserve buyer input', async ({ page }) => {
  await page.goto('/en/contact/');
  await page.getByRole('button', { name: 'Send inquiry', exact: true }).click();
  await expect(page.locator('.form-alert')).toBeVisible();
  await expect(page.locator('#email')).toHaveAttribute('aria-invalid', 'true');
  await page.route('**/api/inquiry', (route) =>
    route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify({ ok: false, error: 'SERVICE_UNAVAILABLE' }),
    }),
  );
  await fillInquiry(page);
  await page.getByRole('button', { name: 'Send inquiry', exact: true }).click();
  await expect(page.locator('.form-alert')).toBeVisible();
  await expect(page.locator('#email')).toHaveValue('buyer@example.com');
  await expect(page.locator('.form-success')).toHaveCount(0);
});
test('mobile menu, global search and no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en/');
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page.locator('#mobile-nav').getByRole('link', { name: 'Products', exact: true }).click();
  await expect(page.locator('h1')).toHaveText('Products');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.goto('/en/');
  await page.screenshot({ path: 'test-results/home-mobile.png', fullPage: true });
  await page.goto('/ar/contact/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.screenshot({ path: 'test-results/contact-arabic-mobile.png', fullPage: true });
});
test('global search finds products, brands and manufacturers', async ({ page }) => {
  await page.goto('/en/search/');
  await page.getByRole('searchbox').fill('Atelier');
  await expect(page.locator('.product-card')).toHaveCount(2);
  await expect(page.locator('.supplier-card')).toHaveCount(1);
  await expect(page.locator('.search-brand')).toHaveCount(1);
});
test('every locale renders localized core pages and real static metadata', async ({ page }) => {
  for (const locale of ['en', 'es', 'pt', 'fr', 'ar', 'de', 'ru', 'it']) {
    await page.goto(`/${locale}/contact/`);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.locator('h1')).not.toBeEmpty();
    await expect(page.locator('form')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `https://www.huidongshoes.com/${locale}/contact/`,
    );
  }
});

test('ten GEO guides render factual references, citations and English-only indexing', async ({
  page,
}) => {
  await page.goto('/en/news/');
  await expect(page.locator('.article-card')).toHaveCount(13);
  for (const article of geoArticles) {
    await page.goto(`/en/news/${article.id}/`);
    await expect(page.locator('h1')).toHaveText(article.title);
    await expect(page.locator('.article-byline')).toContainText('2026-12-02');
    await expect(
      page.getByRole('heading', { name: 'Sources and verification notes' }),
    ).toBeVisible();
    expect(await page.locator('.reference-kind').count()).toBeGreaterThanOrEqual(3);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index, follow/);
    const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(
      schemas.map((text) => JSON.parse(text)).find((schema) => schema['@type'] === 'Article')
        .citation,
    ).toEqual(article.sources!.map((source) => source.url));
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`/en/news/${geoArticles[0].id}/`);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  await page.screenshot({ path: 'test-results/geo-guide-mobile.png', fullPage: true });
  await page.goto(`/ar/news/${geoArticles[0].id}/`);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await expect(page.locator('link[hreflang]')).toHaveCount(0);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `https://www.huidongshoes.com/en/news/${geoArticles[0].id}/`,
  );
});

test('category headings reflect the category and demo pages stay out of sitemap', async ({
  page,
  request,
}) => {
  await page.goto('/en/products/sandals/');
  await expect(page.locator('h1')).toHaveText('Sandals');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(sitemap).toContain('https://www.huidongshoes.com/en/');
  expect(sitemap).not.toContain('epure-01');
  expect(sitemap).not.toContain('/products/sandals/');
});
