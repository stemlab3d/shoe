import { renderToString } from 'react-dom/server';
import { App } from './App';
import { allRoutes, parseRoute, url } from './routing';
import { locales, languages, t, type TranslationKey } from './i18n';
import {
  products,
  manufacturers,
  brands,
  articles,
  categories,
  productName,
  categoryName,
  site,
} from './data/catalog';

export { allRoutes };
const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );
export function render(pathname: string, origin: string, indexing: boolean) {
  const { locale, segments } = parseRoute(pathname);
  const [section, id] = segments;
  const product = section === 'products' ? products.find((p) => p.id === id) : undefined;
  const manufacturer =
    section === 'manufacturers' ? manufacturers.find((m) => m.id === id) : undefined;
  const brand = section === 'brands' ? brands.find((b) => b.id === id) : undefined;
  const article = section === 'news' ? articles.find((a) => a.id === id) : undefined;
  const category = section === 'products' ? categories.find((c) => c.id === id) : undefined;
  const heading = product
    ? productName(locale, product)
    : manufacturer?.name ||
      brand?.name ||
      article?.title ||
      (category
        ? categoryName(locale, category.id)
        : t(
            locale,
            (
              {
                about: 'aboutTitle',
                contact: 'contactTitle',
                privacy: 'privacyTitle',
                cookies: 'cookiesTitle',
                oem: 'oemTitle',
                news: 'newsTitle',
                products: 'products',
                manufacturers: 'manufacturers',
                brands: 'brands',
                search: 'search',
                '404': 'notFound',
              } as Record<string, TranslationKey>
            )[section] || 'heroTitle',
          ));
  const description =
    article?.intro ||
    t(
      locale,
      (
        {
          about: 'aboutIntro',
          contact: 'contactIntro',
          oem: 'oemIntro',
          manufacturers: 'manufacturersIntro',
          products: 'productsIntro',
          brands: 'brandsIntro',
          news: 'newsIntro',
          privacy: 'privacyIntro',
          cookies: 'cookiesBody',
        } as Record<string, TranslationKey>
      )[section] || 'heroDescription',
    );
  const canonical = `${origin}${url(locale, segments.join('/'))}`;
  const image =
    product?.image || manufacturer?.image || brand?.image || article?.image || '/images/heels.jpg';
  const indexable =
    indexing &&
    !site.preview &&
    section !== 'search' &&
    section !== '404' &&
    !(article && locale !== 'en');
  const alternate = locales
    .map(
      (l) =>
        `<link rel="alternate" hreflang="${l}" href="${origin}${url(l, segments.join('/'))}" />`,
    )
    .join('\n');
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t(locale, 'home'), item: `${origin}/${locale}/` },
      ...(section ? [{ '@type': 'ListItem', position: 2, name: heading, item: canonical }] : []),
    ],
  };
  const head = `<title>${escape(heading)} | Huidong Shoes Global</title>
<meta name="description" content="${escape(description)}" />
<meta name="robots" content="${indexable ? 'index, follow' : 'noindex, follow'}" />
<link rel="canonical" href="${canonical}" />
${alternate}
<link rel="alternate" hreflang="x-default" href="${origin}${url('en', segments.join('/'))}" />
<meta property="og:type" content="${article ? 'article' : 'website'}" />
<meta property="og:title" content="${escape(heading)}" />
<meta property="og:description" content="${escape(description)}" />
<meta property="og:url" content="${canonical}" />
<meta property="og:image" content="${origin}${image}" />
<meta property="og:site_name" content="Huidong Shoes Global" />
<meta name="twitter:card" content="summary_large_image" />
<script type="application/ld+json">${JSON.stringify(breadcrumbs).replace(/</g, '\\u003c')}</script>`;
  return {
    html: renderToString(<App pathname={pathname} />),
    head,
    locale,
    dir: languages[locale].dir,
    indexable,
  };
}
