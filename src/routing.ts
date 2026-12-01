import { isLocale, locales, type Locale } from './i18n';
import { articles, brands, categories, manufacturers, products } from './data/catalog';

export function parseRoute(pathname: string): { locale: Locale; segments: string[] } {
  const parts = pathname.split('/').filter(Boolean);
  if (!parts.length) return { locale: 'en', segments: [] };
  if (isLocale(parts[0])) return { locale: parts[0], segments: parts.slice(1) };
  return { locale: 'en', segments: ['404'] };
}
export const url = (locale: Locale, path = '') =>
  `/${locale}/${path.replace(/^\/+|\/+$/g, '')}${path ? '/' : ''}`;
export function allRoutes() {
  const paths = [
    '',
    'about',
    'manufacturers',
    'products',
    'brands',
    'oem',
    'news',
    'contact',
    'privacy',
    'cookies',
    'search',
  ];
  paths.push(
    ...products.map((p) => `products/${p.id}`),
    ...categories.map((c) => `products/${c.id}`),
    ...manufacturers.map((m) => `manufacturers/${m.id}`),
    ...brands.map((b) => `brands/${b.id}`),
    ...articles.map((a) => `news/${a.id}`),
  );
  return locales.flatMap((locale) => paths.map((path) => url(locale, path)));
}
