import { locales, t, type Locale, type TranslationKey } from './i18n';
import {
  articles,
  brands,
  categories,
  manufacturers,
  products,
  site,
  productName,
  categoryName,
  type Article,
  type Brand,
  type Manufacturer,
  type Product,
} from './data/catalog';
import { parseRoute, url } from './routing';

type EditorialArticle = Article & { approved?: boolean; updatedAt?: string; author?: string };
export interface SeoCatalog {
  products: Product[];
  manufacturers: Manufacturer[];
  brands: Brand[];
  articles: EditorialArticle[];
  site: { name: string; operator: string; email: string };
}
const currentCatalog: SeoCatalog = { products, manufacturers, brands, articles, site };
export interface PageSeo {
  title: string;
  description: string;
  canonical: string;
  indexable: boolean;
  alternates: { locale: Locale; href: string }[];
  image: string;
  structuredData: Record<string, unknown>[];
  lastModified?: string;
  article: boolean;
}
const hasText = (value: string | undefined) => Boolean(value?.trim());
function readyManufacturer(m: Manufacturer | undefined, locale: Locale): m is Manufacturer {
  return Boolean(m && !m.demo && hasText(m.name) && hasText(m.description?.[locale]));
}
function readyBrand(b: Brand | undefined, locale: Locale, catalog: SeoCatalog): b is Brand {
  return Boolean(
    b &&
    !b.demo &&
    hasText(b.name) &&
    hasText(b.description?.[locale]) &&
    readyManufacturer(
      catalog.manufacturers.find((m) => m.id === b.manufacturerId),
      locale,
    ),
  );
}
function readyProduct(p: Product | undefined, locale: Locale, catalog: SeoCatalog): p is Product {
  if (
    !p ||
    p.demo ||
    !hasText(p.name?.[locale]) ||
    !hasText(p.description?.[locale]) ||
    !readyManufacturer(
      catalog.manufacturers.find((m) => m.id === p.manufacturerId),
      locale,
    )
  )
    return false;
  if (!p.brandId) return true;
  const brand = catalog.brands.find((b) => b.id === p.brandId);
  return readyBrand(brand, locale, catalog) && brand.manufacturerId === p.manufacturerId;
}
function readyArticle(article: EditorialArticle | undefined) {
  return Boolean(
    article?.approved &&
    hasText(article.title) &&
    hasText(article.intro) &&
    article.paragraphs.length,
  );
}

/** Pure publication policy: a demo record cannot block unrelated approved pages. */
export function isPageIndexable(pathname: string, catalog: SeoCatalog = currentCatalog): boolean {
  const { locale, segments } = parseRoute(pathname);
  const [section, id] = segments;
  if (segments.length > 2) return false;
  if (!section) return true;
  if (!id && (section === 'about' || section === 'oem')) return true;
  if (section === 'products') {
    if (!id) return catalog.products.some((p) => readyProduct(p, locale, catalog));
    if (categories.some((c) => c.id === id))
      return catalog.products.some((p) => p.category === id && readyProduct(p, locale, catalog));
    return readyProduct(
      catalog.products.find((p) => p.id === id),
      locale,
      catalog,
    );
  }
  if (section === 'manufacturers')
    return id
      ? readyManufacturer(
          catalog.manufacturers.find((m) => m.id === id),
          locale,
        )
      : catalog.manufacturers.some((m) => readyManufacturer(m, locale));
  if (section === 'brands')
    return id
      ? readyBrand(
          catalog.brands.find((b) => b.id === id),
          locale,
          catalog,
        )
      : catalog.brands.some((b) => readyBrand(b, locale, catalog));
  if (section === 'news' && locale === 'en')
    return id
      ? readyArticle(catalog.articles.find((a) => a.id === id))
      : catalog.articles.some((a) => readyArticle(a));
  // Contact/legal pages remain excluded until their operator and legal text are reviewed.
  return false;
}

const homeTitles: Record<Locale, string> = {
  en: 'Women’s Footwear Sourcing in Huidong, China',
  es: 'Abastecimiento de calzado femenino en Huidong, China',
  pt: 'Fornecimento de calçados femininos em Huidong, China',
  fr: 'Approvisionnement en chaussures pour femmes à Huidong, Chine',
  ar: 'توريد الأحذية النسائية من هويدونغ، الصين',
  de: 'Beschaffung von Damenschuhen in Huidong, China',
  ru: 'Закупка женской обуви в Хуэйдуне, Китай',
  it: 'Approvvigionamento di calzature da donna a Huidong, Cina',
};
const titleKeys: Record<string, TranslationKey> = {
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
};
const descriptionKeys: Record<string, TranslationKey> = {
  about: 'aboutIntro',
  contact: 'contactIntro',
  oem: 'oemIntro',
  manufacturers: 'manufacturersIntro',
  products: 'productsIntro',
  brands: 'brandsIntro',
  news: 'newsIntro',
  privacy: 'privacyIntro',
  cookies: 'cookiesBody',
};
function plainSummary(text: string) {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  return Array.from(cleaned).length > 200
    ? `${Array.from(cleaned).slice(0, 197).join('')}…`
    : cleaned;
}
function dateOnly(value: string | undefined) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().startsWith(value)
    ? value
    : undefined;
}

export function getPageSeo(
  pathname: string,
  origin: string,
  indexing: boolean,
  catalog: SeoCatalog = currentCatalog,
): PageSeo {
  const { locale, segments } = parseRoute(pathname);
  const [section, id] = segments;
  const originUrl = new URL(origin);
  if (
    !['https:', 'http:'].includes(originUrl.protocol) ||
    originUrl.username ||
    originUrl.password ||
    originUrl.pathname !== '/' ||
    originUrl.search ||
    originUrl.hash
  )
    throw new Error('SEO origin must be an absolute HTTP(S) origin.');
  const base = originUrl.origin;
  const product = section === 'products' ? catalog.products.find((p) => p.id === id) : undefined;
  const manufacturer =
    section === 'manufacturers' ? catalog.manufacturers.find((m) => m.id === id) : undefined;
  const brand = section === 'brands' ? catalog.brands.find((b) => b.id === id) : undefined;
  const article = section === 'news' ? catalog.articles.find((a) => a.id === id) : undefined;
  const category = section === 'products' ? categories.find((c) => c.id === id) : undefined;
  const heading = !section
    ? homeTitles[locale]
    : product
      ? productName(locale, product)
      : manufacturer?.name ||
        brand?.name ||
        article?.title ||
        (category
          ? categoryName(locale, category.id)
          : t(locale, titleKeys[section] || 'notFound'));
  const description = plainSummary(
    product
      ? `${productName(locale, product)} · ${product.model}. ${product.description?.[locale] || t(locale, 'productStoryBody')}`
      : manufacturer?.description?.[locale] ||
          brand?.description?.[locale] ||
          article?.intro ||
          t(locale, descriptionKeys[section] || 'heroDescription'),
  );
  const canonical = `${base}${url(article && locale !== 'en' ? 'en' : locale, segments.join('/'))}`;
  const indexable = indexing && isPageIndexable(pathname, catalog);
  const alternates = indexable
    ? locales
        .filter((l) => isPageIndexable(url(l, segments.join('/')), catalog))
        .map((l) => ({ locale: l, href: `${base}${url(l, segments.join('/'))}` }))
    : [];
  const image = new URL(
    product?.image || manufacturer?.image || brand?.image || article?.image || '/images/heels.jpg',
    base,
  ).href;
  const trail: { '@type': string; position: number; name: string; item: string }[] = [
    { '@type': 'ListItem', position: 1, name: t(locale, 'home'), item: `${base}/${locale}/` },
  ];
  if (section && id)
    trail.push({
      '@type': 'ListItem',
      position: 2,
      name: t(locale, titleKeys[section] || 'notFound'),
      item: `${base}${url(locale, section)}`,
    });
  if (section)
    trail.push({ '@type': 'ListItem', position: trail.length + 1, name: heading, item: canonical });
  const structuredData: Record<string, unknown>[] = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: trail },
  ];
  if (!section) {
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${base}/#website`,
      name: catalog.site.name,
      url: `${base}/`,
      inLanguage: locale,
    });
    if (hasText(catalog.site.operator))
      structuredData.push({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${base}/#operator`,
        name: catalog.site.operator,
        url: `${base}/`,
        ...(catalog.site.email ? { email: catalog.site.email } : {}),
      });
  }
  if (indexable && product) {
    const supplier = catalog.manufacturers.find((m) => m.id === product.manufacturerId)!;
    const productBrand = catalog.brands.find((b) => b.id === product.brandId);
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'Product',
      '@id': `${canonical}#product`,
      name: productName(locale, product),
      description: product.description![locale],
      sku: product.model,
      category: categoryName(locale, product.category),
      image: product.images.map((src) => new URL(src, base).href),
      url: canonical,
      manufacturer: {
        '@type': 'Organization',
        name: supplier.name,
        url: `${base}${url(locale, `manufacturers/${supplier.id}`)}`,
      },
      ...(productBrand ? { brand: { '@type': 'Brand', name: productBrand.name } } : {}),
      ...(product.specifications?.materials?.[locale]
        ? { material: product.specifications.materials[locale] }
        : {}),
      ...(product.specifications?.colors?.[locale]
        ? { color: product.specifications.colors[locale] }
        : {}),
      ...(product.specifications?.sizes ? { size: product.specifications.sizes } : {}),
    });
  }
  if (indexable && manufacturer)
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      '@id': `${canonical}#manufacturer`,
      name: manufacturer.name,
      description: manufacturer.description![locale],
      url: canonical,
      image,
      ...(manufacturer.website?.startsWith('https://') ? { sameAs: [manufacturer.website] } : {}),
      ...(manufacturer.address ? { address: manufacturer.address } : {}),
      ...(manufacturer.email ? { email: manufacturer.email } : {}),
    });
  if (indexable && brand)
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'Brand',
      '@id': `${canonical}#brand`,
      name: brand.name,
      description: brand.description![locale],
      url: canonical,
      image,
    });
  const lastModified =
    article && indexable ? dateOnly(article.updatedAt) || dateOnly(article.date) : undefined;
  if (indexable && article)
    structuredData.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${canonical}#article`,
      headline: article.title,
      description: article.intro,
      image,
      mainEntityOfPage: canonical,
      inLanguage: 'en',
      ...(article.sources?.length ? { citation: article.sources.map((source) => source.url) } : {}),
      ...(dateOnly(article.date) ? { datePublished: article.date } : {}),
      ...(lastModified ? { dateModified: lastModified } : {}),
      ...(article.author ? { author: { '@type': 'Organization', name: article.author } } : {}),
    });
  return {
    title: `${heading}${product ? ` · ${product.model}` : ''} | ${catalog.site.name}`,
    description,
    canonical,
    indexable,
    alternates,
    image,
    structuredData,
    lastModified,
    article: Boolean(article),
  };
}

const escape = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );
export function renderSeoHead(seo: PageSeo): string {
  const english = seo.alternates.find((a) => a.locale === 'en');
  return `<title>${escape(seo.title)}</title>
<meta name="description" content="${escape(seo.description)}" />
<meta name="robots" content="${seo.indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow'}" />
<link rel="canonical" href="${escape(seo.canonical)}" />
${seo.alternates.map((a) => `<link rel="alternate" hreflang="${a.locale}" href="${escape(a.href)}" />`).join('\n')}
${english ? `<link rel="alternate" hreflang="x-default" href="${escape(english.href)}" />` : ''}
<meta property="og:type" content="${seo.article ? 'article' : 'website'}" />
<meta property="og:title" content="${escape(seo.title)}" />
<meta property="og:description" content="${escape(seo.description)}" />
<meta property="og:url" content="${escape(seo.canonical)}" />
<meta property="og:image" content="${escape(seo.image)}" />
<meta property="og:site_name" content="Huidong Shoes Global" />
<meta name="twitter:card" content="summary_large_image" />
${seo.structuredData.map((item) => `<script type="application/ld+json">${JSON.stringify(item).replace(/</g, '\\u003c')}</script>`).join('\n')}`;
}
