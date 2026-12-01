import { useEffect, useState } from 'react';
import { t, type Locale, type TranslationKey } from './i18n';
import {
  articles,
  brands,
  categories,
  manufacturers,
  products,
  categoryName,
  productName,
  supplierFor,
  site,
  type Category,
  type Product,
  type Manufacturer,
} from './data/catalog';
import { parseRoute, url } from './routing';
import {
  ArticleCard,
  Breadcrumbs,
  Footer,
  Header,
  Icon,
  InquiryBanner,
  PageIntro,
  ProductCard,
  SectionHeading,
  SupplierCard,
} from './components';
import { InquiryForm } from './InquiryForm';

function Home({ locale }: { locale: Locale }) {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            {t(locale, 'eyebrow')}
          </p>
          <h1>{t(locale, 'heroTitle')}</h1>
          <p className="hero-description">{t(locale, 'heroDescription')}</p>
          <div className="hero-buttons">
            <a className="button" href={url(locale, 'products')}>
              {t(locale, 'exploreProducts')}
              <Icon size={18} />
            </a>
            <a className="text-link" href={url(locale, 'manufacturers')}>
              {t(locale, 'findManufacturers')}
              <Icon size={18} />
            </a>
          </div>
          <div className="hero-footnote">
            <span className="fine-star">✳</span>
            <span>{t(locale, 'heroCaption')}</span>
          </div>
        </div>
        <div className="hero-visual">
          <img
            className="hero-photo"
            src="/images/heels.jpg"
            alt={productName(locale, products[0])}
            width="1200"
            height="800"
            fetchPriority="high"
          />
          <div className="hero-image-label">
            <span>THE FOOTWEAR EDIT</span>
            <span>01 / 06</span>
          </div>
          <a className="hero-caption-card" href={url(locale, 'products/epure-01')}>
            <div>
              <span>{t(locale, 'featured')}</span>
              <strong>Épure</strong>
            </div>
            <span className="round-arrow">
              <Icon />
            </span>
          </a>
          <span className="hero-vertical">DESIGN · DETAIL · POSSIBILITY</span>
        </div>
      </section>
      <div className="capability-strip">
        <div className="container">
          {(
            [
              'serviceDesign',
              'serviceSampling',
              'serviceProduction',
              'serviceQuality',
            ] as TranslationKey[]
          ).map((key, i) => (
            <div key={key}>
              <span className="capability-number">0{i + 1}</span>
              <span>{t(locale, key)}</span>
              <Icon name="diamond" size={18} />
            </div>
          ))}
        </div>
      </div>
      <section className="section container">
        <SectionHeading
          locale={locale}
          eyebrow="THE COLLECTION"
          title={t(locale, 'collectionTitle')}
          description={t(locale, 'collectionDescription')}
          href={url(locale, 'products')}
          link={t(locale, 'exploreProducts')}
        />
        <CategoryTabs
          locale={locale}
          active=""
          onSelect={(id) => window.location.assign(url(locale, id ? `products/${id}` : 'products'))}
        />
        <div className="product-grid home-products">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} locale={locale} />
          ))}
        </div>
      </section>
      <section className="craft-section">
        <div className="container craft-grid">
          <div className="craft-images">
            <img
              src="/images/detail.jpg"
              alt={categoryName(locale, 'boots')}
              width="1000"
              height="1250"
              loading="lazy"
            />
            <div className="craft-image-small">
              <img
                src="/images/flats.jpg"
                alt={categoryName(locale, 'flats')}
                width="600"
                height="750"
                loading="lazy"
              />
              <span>FORM & FINISH</span>
            </div>
            <span className="craft-index">02 — THE DETAILS</span>
          </div>
          <div className="craft-copy">
            <p className="eyebrow">ROOTED IN HUIDONG</p>
            <h2>{t(locale, 'craftTitle')}</h2>
            <p>{t(locale, 'craftDescription')}</p>
            <a className="text-link" href={url(locale, 'about')}>
              {t(locale, 'craftLink')}
              <Icon />
            </a>
            <div className="craft-signature">
              Huidong, China<span>惠东 · 中国</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionHeading
          locale={locale}
          eyebrow="THE PEOPLE BEHIND THE PRODUCT"
          title={t(locale, 'manufacturersTitle')}
          description={t(locale, 'manufacturersDescription')}
          href={url(locale, 'manufacturers')}
          link={t(locale, 'findManufacturers')}
        />
        <div className="supplier-grid">
          {manufacturers.map((m) => (
            <SupplierCard key={m.id} supplier={m} locale={locale} />
          ))}
        </div>
      </section>
      <InquiryBanner locale={locale} />
      <section className="section container">
        <SectionHeading
          locale={locale}
          eyebrow="JOURNAL & INSIGHTS"
          title={t(locale, 'newsTitle')}
          href={url(locale, 'news')}
        />
        <div className="article-grid">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} locale={locale} />
          ))}
        </div>
      </section>
    </>
  );
}

function CategoryTabs({
  locale,
  active,
  onSelect,
}: {
  locale: Locale;
  active: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="category-tabs" aria-label={t(locale, 'category')}>
      <button
        onClick={() => onSelect('')}
        className={!active ? 'active' : ''}
        aria-pressed={!active}
      >
        {t(locale, 'allCategories')}
      </button>
      {categories.map((c) => (
        <button
          key={c.id}
          onClick={() => onSelect(c.id)}
          className={active === c.id ? 'active' : ''}
          aria-pressed={active === c.id}
        >
          {categoryName(locale, c.id)}
        </button>
      ))}
    </div>
  );
}
function useFilters(defaultCategory = '') {
  const [filters, setFilters] = useState({
    q: '',
    category: defaultCategory,
    manufacturer: '',
    brand: '',
    service: '',
  });
  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(window.location.search);
      setFilters({
        q: q.get('q') || '',
        category: q.get('category') ?? defaultCategory,
        manufacturer: q.get('manufacturer') || '',
        brand: q.get('brand') || '',
        service: q.get('service') || '',
      });
    };
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, [defaultCategory]);
  const update = (changes: Partial<typeof filters>) => {
    const next = { ...filters, ...changes };
    setFilters(next);
    const query = new URLSearchParams();
    Object.entries(next).forEach(([key, value]) => {
      if (value || (key === 'category' && defaultCategory && !value)) query.set(key, value);
    });
    window.history.replaceState(
      {},
      '',
      `${window.location.pathname}${query.size ? `?${query}` : ''}`,
    );
  };
  return {
    filters,
    update,
    clear: () => update({ q: '', category: '', manufacturer: '', brand: '', service: '' }),
  };
}
function Empty({ locale, clear }: { locale: Locale; clear: () => void }) {
  return (
    <div className="empty-state">
      <Icon name="search" size={32} />
      <h2>{t(locale, 'noResults')}</h2>
      <p>{t(locale, 'noResultsHelp')}</p>
      <button className="button button-outline" onClick={clear}>
        {t(locale, 'clearFilters')}
      </button>
    </div>
  );
}

export function ProductListing({
  locale,
  initialCategory = '',
}: {
  locale: Locale;
  initialCategory?: string;
}) {
  const { filters: f, update, clear } = useFilters(initialCategory);
  const [limit, setLimit] = useState(6);
  useEffect(() => setLimit(6), [f.q, f.category, f.brand, f.manufacturer]);
  const matches = products.filter(
    (p) =>
      (!f.category || p.category === f.category) &&
      (!f.manufacturer || p.manufacturerId === f.manufacturer) &&
      (!f.brand || p.brandId === f.brand) &&
      `${productName(locale, p)} ${p.model} ${supplierFor(p).name} ${brands.find((b) => b.id === p.brandId)?.name || ''} ${p.category}`
        .toLocaleLowerCase()
        .includes(f.q.toLocaleLowerCase()),
  );
  return (
    <>
      <PageIntro
        locale={locale}
        eyebrow="THE COLLECTION"
        title={t(locale, 'products')}
        description={t(locale, 'productsIntro')}
      />
      <section className="container listing-section">
        <CategoryTabs
          locale={locale}
          active={f.category}
          onSelect={(category) => update({ category })}
        />
        <div className="filter-bar">
          <label className="search-field">
            <Icon name="search" />
            <span className="sr-only">{t(locale, 'search')}</span>
            <input
              type="search"
              aria-label={t(locale, 'search')}
              placeholder={t(locale, 'searchPlaceholder')}
              value={f.q}
              onChange={(e) => update({ q: e.target.value })}
            />
          </label>
          <select
            aria-label={t(locale, 'manufacturer')}
            value={f.manufacturer}
            onChange={(e) => update({ manufacturer: e.target.value })}
          >
            <option value="">{t(locale, 'allManufacturers')}</option>
            {manufacturers.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          <select
            aria-label={t(locale, 'brand')}
            value={f.brand}
            onChange={(e) => update({ brand: e.target.value })}
          >
            <option value="">{t(locale, 'allBrands')}</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
        <div className="results-bar">
          <span aria-live="polite">
            {matches.length} {t(locale, 'results')}
          </span>
          {Object.values(f).some(Boolean) && (
            <button className="plain-button" onClick={clear}>
              {t(locale, 'clearFilters')} <Icon name="close" size={14} />
            </button>
          )}
        </div>
        {matches.length ? (
          <>
            <div className="product-grid">
              {matches.slice(0, limit).map((p) => (
                <ProductCard key={p.id} locale={locale} product={p} />
              ))}
            </div>
            {matches.length > limit && (
              <div className="load-more">
                <button className="button button-outline" onClick={() => setLimit(limit + 6)}>
                  {t(locale, 'loadMore')}
                </button>
              </div>
            )}
          </>
        ) : (
          <Empty locale={locale} clear={clear} />
        )}
      </section>
      <InquiryBanner locale={locale} />
    </>
  );
}

function ProductDetail({ product: p, locale }: { product: Product; locale: Locale }) {
  const [image, setImage] = useState(p.image);
  const [copied, setCopied] = useState(false);
  const supplier = supplierFor(p),
    brand = brands.find((b) => b.id === p.brandId);
  return (
    <>
      <div className="container">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: t(locale, 'products'), href: url(locale, 'products') },
            { label: productName(locale, p) },
          ]}
        />
        <div className="product-detail">
          <div className="product-gallery">
            <img
              className="detail-main-image"
              src={image}
              alt={productName(locale, p)}
              width="1000"
              height="1100"
              fetchPriority="high"
            />
            {p.images.length > 1 && (
              <div className="thumbnail-row">
                {p.images.map((src, i) => (
                  <button
                    key={src}
                    onClick={() => setImage(src)}
                    aria-label={`${productName(locale, p)} ${i + 1}`}
                    aria-pressed={image === src}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
            {p.demo && <p className="image-note">{t(locale, 'illustrativeNotice')}</p>}
          </div>
          <div className="product-info">
            <span className="eyebrow">{categoryName(locale, p.category)}</span>
            <h1>{p.series}</h1>
            <p className="product-subtitle">
              {categoryName(locale, p.category)} <span>· {p.model}</span>
            </p>
            <p>{p.description?.[locale] || t(locale, 'productStoryBody')}</p>
            <dl className="spec-list">
              <div>
                <dt>{t(locale, 'model')}</dt>
                <dd>{p.model}</dd>
              </div>
              <div>
                <dt>{t(locale, 'category')}</dt>
                <dd>
                  <a href={url(locale, `products/${p.category}`)}>
                    {categoryName(locale, p.category)}
                  </a>
                </dd>
              </div>
              <div>
                <dt>{t(locale, 'manufacturer')}</dt>
                <dd>
                  <a href={url(locale, `manufacturers/${supplier.id}`)}>{supplier.name} ↗</a>
                </dd>
              </div>
              {brand && (
                <div>
                  <dt>{t(locale, 'brand')}</dt>
                  <dd>
                    <a href={url(locale, `brands/${brand.id}`)}>{brand.name} ↗</a>
                  </dd>
                </div>
              )}
              <div>
                <dt>{t(locale, 'cooperation')}</dt>
                <dd>
                  {supplier.services
                    .map((s) => (s === 'Wholesale' ? t(locale, 'wholesale') : s))
                    .join(' / ')}
                </dd>
              </div>
              {p.specifications?.materials?.[locale] && (
                <div>
                  <dt>{t(locale, 'material')}</dt>
                  <dd>{p.specifications.materials[locale]}</dd>
                </div>
              )}
              {p.specifications?.sizes && (
                <div>
                  <dt>{t(locale, 'sizes')}</dt>
                  <dd>{p.specifications.sizes}</dd>
                </div>
              )}
              {p.specifications?.colors?.[locale] && (
                <div>
                  <dt>{t(locale, 'colors')}</dt>
                  <dd>{p.specifications.colors[locale]}</dd>
                </div>
              )}
              {p.specifications?.moq && (
                <div>
                  <dt>MOQ</dt>
                  <dd>{p.specifications.moq}</dd>
                </div>
              )}
            </dl>
            <a
              className="button full-width"
              href={
                url(locale, 'contact') + `?product=${p.id}&manufacturer=${supplier.id}&type=product`
              }
            >
              {t(locale, 'productInquiry')}
              <Icon />
            </a>
            <div className="share-row">
              <button
                className="plain-button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(window.location.href);
                    setCopied(true);
                  } catch {
                    setCopied(false);
                  }
                }}
              >
                {t(locale, copied ? 'copied' : 'copyLink')}
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(productName(locale, p) + ' ' + url(locale, `products/${p.id}`))}`}
                onClick={(e) => {
                  e.preventDefault();
                  window.open(
                    `https://wa.me/?text=${encodeURIComponent(productName(locale, p) + ' ' + window.location.href)}`,
                    '_blank',
                    'noopener,noreferrer',
                  );
                }}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp ↗
              </a>
            </div>
          </div>
        </div>
      </div>
      <section className="section container">
        <SectionHeading
          locale={locale}
          title={t(locale, 'relatedProducts')}
          href={url(locale, 'products')}
        />
        <div className="product-grid">
          {products
            .filter((item) => item.id !== p.id)
            .slice(0, 3)
            .map((item) => (
              <ProductCard key={item.id} product={item} locale={locale} />
            ))}
        </div>
      </section>
    </>
  );
}

function ManufacturerListing({ locale }: { locale: Locale }) {
  const { filters: f, update, clear } = useFilters();
  const matches = manufacturers.filter(
    (m) =>
      m.name.toLowerCase().includes(f.q.toLowerCase()) &&
      (!f.category || m.categories.includes(f.category as Category)) &&
      (!f.service || m.services.includes(f.service)),
  );
  return (
    <>
      <PageIntro
        locale={locale}
        eyebrow="OUR SOURCING NETWORK"
        title={t(locale, 'manufacturers')}
        description={t(locale, 'manufacturersIntro')}
      />
      <section className="container listing-section">
        <div className="filter-bar">
          <label className="search-field">
            <Icon name="search" />
            <span className="sr-only">{t(locale, 'search')}</span>
            <input
              type="search"
              aria-label={t(locale, 'search')}
              placeholder={t(locale, 'searchPlaceholder')}
              value={f.q}
              onChange={(e) => update({ q: e.target.value })}
            />
          </label>
          <select
            aria-label={t(locale, 'category')}
            value={f.category}
            onChange={(e) => update({ category: e.target.value })}
          >
            <option value="">{t(locale, 'allCategories')}</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {categoryName(locale, c.id)}
              </option>
            ))}
          </select>
          <select
            aria-label={t(locale, 'cooperation')}
            value={f.service}
            onChange={(e) => update({ service: e.target.value })}
          >
            <option value="">{t(locale, 'allServices')}</option>
            {['OEM', 'ODM', 'Wholesale'].map((s) => (
              <option key={s} value={s}>
                {s === 'Wholesale' ? t(locale, 'wholesale') : s}
              </option>
            ))}
          </select>
        </div>
        <div className="results-bar">
          <span aria-live="polite">
            {matches.length} {t(locale, 'results')}
          </span>
          <button className="plain-button" onClick={clear}>
            {t(locale, 'clearFilters')}
          </button>
        </div>
        {matches.length ? (
          <div className="supplier-grid">
            {matches.map((m) => (
              <SupplierCard key={m.id} supplier={m} locale={locale} />
            ))}
          </div>
        ) : (
          <Empty locale={locale} clear={clear} />
        )}
      </section>
      <InquiryBanner locale={locale} />
    </>
  );
}
function ManufacturerDetail({ locale, supplier: m }: { locale: Locale; supplier: Manufacturer }) {
  return (
    <>
      <div className="container">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: t(locale, 'manufacturers'), href: url(locale, 'manufacturers') },
            { label: m.name },
          ]}
        />
        <div className="supplier-hero">
          <div>
            <span className="monogram large">{m.monogram}</span>
            <p className="eyebrow">{m.region} · Guangdong · China</p>
            <h1>{m.name}</h1>
            <p>{m.description?.[locale] || t(locale, 'supplierStoryBody')}</p>
            {m.address && <p>{m.address}</p>}
            {m.website && (
              <p>
                <a className="text-link" href={m.website} target="_blank" rel="noreferrer">
                  {new URL(m.website).hostname}
                  <Icon />
                </a>
              </p>
            )}
            {m.email && (
              <p>
                <a className="text-link" href={`mailto:${m.email}`}>
                  {m.email}
                </a>
              </p>
            )}
            {m.whatsapp && (
              <p>
                <a
                  className="text-link"
                  href={`https://wa.me/${m.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                  <Icon />
                </a>
              </p>
            )}
            <div className="tags">
              {m.services.map((s) => (
                <span key={s}>{s === 'Wholesale' ? t(locale, 'wholesale') : s}</span>
              ))}
            </div>
            <a
              className="button"
              href={url(locale, 'contact') + `?manufacturer=${m.id}&type=manufacturer`}
            >
              {t(locale, 'manufacturerInquiry')}
              <Icon />
            </a>
          </div>
          <figure>
            <img src={m.image} alt={m.name} width="900" height="700" />
            {m.demo && <figcaption>{t(locale, 'illustrativeNotice')}</figcaption>}
          </figure>
        </div>
      </div>
      <section className="section container">
        <SectionHeading
          locale={locale}
          title={t(locale, 'products')}
          description={m.categories.map((c) => categoryName(locale, c)).join(' · ')}
        />
        <div className="product-grid">
          {products
            .filter((p) => p.manufacturerId === m.id)
            .map((p) => (
              <ProductCard key={p.id} product={p} locale={locale} />
            ))}
        </div>
        {brands.some((b) => b.manufacturerId === m.id) && (
          <div className="brand-associations">
            <h3>{t(locale, 'brands')}</h3>
            {brands
              .filter((b) => b.manufacturerId === m.id)
              .map((b) => (
                <a className="text-link" href={url(locale, `brands/${b.id}`)} key={b.id}>
                  {b.name}
                  <Icon />
                </a>
              ))}
          </div>
        )}
      </section>
    </>
  );
}
function Brands({ locale, id }: { locale: Locale; id?: string }) {
  const brand = brands.find((b) => b.id === id);
  if (id && !brand) return <NotFound locale={locale} />;
  if (brand) {
    const supplier = manufacturers.find((m) => m.id === brand.manufacturerId)!;
    return (
      <>
        <PageIntro
          locale={locale}
          title={brand.name}
          description={brand.description?.[locale] || t(locale, 'brandStoryBody')}
          eyebrow={t(locale, 'brands')}
        />
        <div className="container brand-detail">
          <img src={brand.image} alt={brand.name} width="1000" height="650" />
          <div>
            <p className="eyebrow">{t(locale, 'manufacturer')}</p>
            <h2>{supplier.name}</h2>
            <p>{t(locale, 'illustrativeNotice')}</p>
            <a className="text-link" href={url(locale, `manufacturers/${supplier.id}`)}>
              {t(locale, 'viewCompany')}
              <Icon />
            </a>
          </div>
        </div>
        <section className="section container">
          <SectionHeading locale={locale} title={t(locale, 'products')} />
          <div className="product-grid">
            {products
              .filter((p) => p.brandId === brand.id)
              .map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} />
              ))}
          </div>
        </section>
      </>
    );
  }
  return (
    <>
      <PageIntro
        locale={locale}
        eyebrow="DISTINCTIVE PERSPECTIVES"
        title={t(locale, 'brands')}
        description={t(locale, 'brandsIntro')}
      />
      <div className="container brands-grid">
        {brands.map((b) => (
          <article className="brand-card" key={b.id}>
            <a href={url(locale, `brands/${b.id}`)}>
              <img src={b.image} alt={b.name} width="800" height="600" />
              <div>
                <span>{manufacturers.find((m) => m.id === b.manufacturerId)?.name}</span>
                <h2>{b.name}</h2>
                <span className="text-link">
                  {t(locale, 'viewDetails')}
                  <Icon />
                </span>
              </div>
            </a>
          </article>
        ))}
      </div>
      <InquiryBanner locale={locale} />
    </>
  );
}
function About({ locale }: { locale: Locale }) {
  return (
    <>
      <PageIntro
        locale={locale}
        eyebrow="HUIDONG, GUANGDONG, CHINA"
        title={t(locale, 'aboutTitle')}
        description={t(locale, 'aboutIntro')}
      />
      <section className="container editorial-split">
        <div className="editorial-image">
          <img
            src="/images/flats.jpg"
            alt={categoryName(locale, 'flats')}
            width="1000"
            height="1250"
          />
          <span>THE ART OF EVERYDAY FOOTWEAR</span>
        </div>
        <div className="editorial-copy">
          <p className="eyebrow">DESIGN · DEVELOPMENT · CONNECTION</p>
          <h2>{t(locale, 'craftTitle')}</h2>
          <p>{t(locale, 'aboutBody')}</p>
          <p>{t(locale, 'craftDescription')}</p>
          <a className="text-link" href={url(locale, 'manufacturers')}>
            {t(locale, 'findManufacturers')}
            <Icon />
          </a>
        </div>
      </section>
      <section className="container section">
        <div className="service-grid">
          {(
            [
              'serviceDesign',
              'serviceSampling',
              'serviceProduction',
              'serviceQuality',
            ] as TranslationKey[]
          ).map((key, i) => (
            <div key={key}>
              <span className="service-number">0{i + 1}</span>
              <h3>{t(locale, key)}</h3>
              <p>{t(locale, `oemStep${i + 1}Body` as TranslationKey)}</p>
            </div>
          ))}
        </div>
      </section>
      <InquiryBanner locale={locale} />
    </>
  );
}
function Oem({ locale }: { locale: Locale }) {
  return (
    <>
      <PageIntro
        locale={locale}
        eyebrow="FROM FIRST IDEA TO NEXT COLLECTION"
        title={t(locale, 'oemTitle')}
        description={t(locale, 'oemIntro')}
      />
      <section className="container oem-banner">
        <img
          src="/images/heels.jpg"
          alt={categoryName(locale, 'high-heels')}
          width="1200"
          height="800"
        />
        <div>
          <span className="eyebrow">OEM · ODM · WHOLESALE</span>
          <h2>{t(locale, 'craftTitle')}</h2>
          <a className="button button-light" href={url(locale, 'contact') + '?type=oem'}>
            {t(locale, 'sendInquiry')}
            <Icon />
          </a>
        </div>
      </section>
      <section className="section container">
        <div className="service-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i}>
              <span className="service-number">0{i}</span>
              <h3>{t(locale, `oemStep${i}` as TranslationKey)}</h3>
              <p>{t(locale, `oemStep${i}Body` as TranslationKey)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section container section-no-top">
        <SectionHeading
          locale={locale}
          title={t(locale, 'manufacturersTitle')}
          description={t(locale, 'manufacturersDescription')}
        />
        <div className="supplier-grid">
          {manufacturers.map((m) => (
            <SupplierCard key={m.id} supplier={m} locale={locale} />
          ))}
        </div>
      </section>
    </>
  );
}
function News({ locale, id }: { locale: Locale; id?: string }) {
  const article = articles.find((a) => a.id === id);
  if (id && !article) return <NotFound locale={locale} />;
  if (article)
    return (
      <article className="container journal-article">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: t(locale, 'news'), href: url(locale, 'news') },
            { label: article.title },
          ]}
        />
        {locale !== 'en' && <p className="translation-note">{t(locale, 'englishFallback')}</p>}
        <div lang="en" dir="ltr">
          <p className="eyebrow">
            {article.category} <time dateTime={article.date}>{article.date}</time>
          </p>
          <h1>{article.title}</h1>
          <p className="article-lede">{article.intro}</p>
          <img
            className="article-hero"
            src={article.image}
            alt={article.title}
            width="1200"
            height="700"
          />
          <div className="article-body">
            {article.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <a className="text-link" href={url(locale, 'contact')}>
          {t(locale, 'sendInquiry')}
          <Icon />
        </a>
      </article>
    );
  return (
    <>
      <PageIntro
        locale={locale}
        eyebrow="JOURNAL & INSIGHTS"
        title={t(locale, 'newsTitle')}
        description={t(locale, 'newsIntro')}
      />
      <section className="container listing-section">
        {locale !== 'en' && <p className="translation-note">{t(locale, 'englishFallback')}</p>}
        <div className="article-grid">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} locale={locale} />
          ))}
        </div>
      </section>
    </>
  );
}
function Contact({ locale }: { locale: Locale }) {
  return (
    <>
      <PageIntro
        locale={locale}
        eyebrow="LET’S START A CONVERSATION"
        title={t(locale, 'contactTitle')}
        description={t(locale, 'contactIntro')}
      />
      <div className="container contact-grid">
        <aside className="contact-info">
          <div className="contact-icon">
            <Icon name="mail" size={28} />
          </div>
          <h2>{t(locale, 'contact')}</h2>
          {site.operator && <h3>{site.operator}</h3>}
          {site.email ? (
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          ) : (
            <p>{t(locale, 'contactAvailability')}</p>
          )}
          <div className="contact-divider" />
          <div className="location">
            <Icon name="pin" size={18} />
            <span>
              Huidong, Guangdong
              <br />
              China
            </span>
          </div>
          <p>{t(locale, 'illustrativeNotice')}</p>
          <a className="text-link" href={url(locale, 'manufacturers')}>
            {t(locale, 'findManufacturers')}
            <Icon />
          </a>
        </aside>
        <InquiryForm locale={locale} />
      </div>
    </>
  );
}
function Policy({ locale, cookies = false }: { locale: Locale; cookies?: boolean }) {
  return (
    <>
      <PageIntro
        locale={locale}
        title={t(locale, cookies ? 'cookiesTitle' : 'privacyTitle')}
        description={t(locale, cookies ? 'cookiesBody' : 'privacyIntro')}
      />
      <div className="container policy-content">
        {!cookies &&
          (
            [
              'privacyData',
              'privacyUse',
              'privacySharing',
              'privacyRetention',
              'privacyRights',
              'privacyContact',
            ] as TranslationKey[]
          ).map((key, i) => (
            <section key={key}>
              <span className="eyebrow">0{i + 1}</span>
              <p>{t(locale, key)}</p>
            </section>
          ))}
        <a className="text-link" href={url(locale, 'contact')}>
          {t(locale, 'contact')}
          <Icon />
        </a>
      </div>
    </>
  );
}
function Search({ locale }: { locale: Locale }) {
  const { filters, update, clear } = useFilters();
  const q = filters.q.toLocaleLowerCase().trim();
  const foundProducts = q
    ? products.filter((p) =>
        `${productName(locale, p)} ${p.model} ${supplierFor(p).name} ${brands.find((b) => b.id === p.brandId)?.name || ''}`
          .toLocaleLowerCase()
          .includes(q),
      )
    : [];
  const foundManufacturers = q
    ? manufacturers.filter((m) =>
        `${m.name} ${m.categories.map((c) => categoryName(locale, c)).join(' ')}`
          .toLocaleLowerCase()
          .includes(q),
      )
    : [];
  const foundBrands = q ? brands.filter((b) => b.name.toLocaleLowerCase().includes(q)) : [];
  return (
    <>
      <PageIntro
        locale={locale}
        title={t(locale, 'search')}
        description={t(locale, 'searchPlaceholder')}
      />
      <section className="container search-page">
        <label className="search-field large-search">
          <Icon name="search" />
          <span className="sr-only">{t(locale, 'search')}</span>
          <input
            aria-label={t(locale, 'search')}
            type="search"
            value={filters.q}
            onChange={(e) => update({ q: e.target.value })}
            placeholder={t(locale, 'searchPlaceholder')}
          />
        </label>
        {q && (
          <p aria-live="polite" className="results-bar">
            {foundProducts.length + foundManufacturers.length + foundBrands.length}{' '}
            {t(locale, 'results')}
          </p>
        )}
        {foundProducts.length > 0 && (
          <>
            <h2>{t(locale, 'products')}</h2>
            <div className="product-grid">
              {foundProducts.map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} />
              ))}
            </div>
          </>
        )}
        {foundManufacturers.length > 0 && (
          <>
            <h2>{t(locale, 'manufacturers')}</h2>
            <div className="supplier-grid">
              {foundManufacturers.map((m) => (
                <SupplierCard key={m.id} supplier={m} locale={locale} />
              ))}
            </div>
          </>
        )}
        {foundBrands.length > 0 && (
          <>
            <h2>{t(locale, 'brands')}</h2>
            {foundBrands.map((b) => (
              <a key={b.id} className="search-brand text-link" href={url(locale, `brands/${b.id}`)}>
                {b.name}
                <Icon />
              </a>
            ))}
          </>
        )}
        {q && !foundProducts.length && !foundManufacturers.length && !foundBrands.length && (
          <Empty locale={locale} clear={clear} />
        )}
      </section>
    </>
  );
}
function NotFound({ locale }: { locale: Locale }) {
  return (
    <div className="container not-found">
      <p className="eyebrow">404</p>
      <h1>{t(locale, 'notFound')}</h1>
      <p>{t(locale, 'notFoundBody')}</p>
      <a href={url(locale)} className="button">
        {t(locale, 'backHome')}
        <Icon />
      </a>
    </div>
  );
}

export function App({ pathname }: { pathname: string }) {
  const { locale, segments } = parseRoute(pathname);
  const [section, id] = segments;
  let content;
  if (segments.length > 2) content = <NotFound locale={locale} />;
  else if (!section) content = <Home locale={locale} />;
  else if (section === 'products') {
    const product = products.find((p) => p.id === id);
    content = product ? (
      <ProductDetail locale={locale} product={product} />
    ) : !id || categories.some((c) => c.id === id) ? (
      <ProductListing locale={locale} initialCategory={id} />
    ) : (
      <NotFound locale={locale} />
    );
  } else if (section === 'manufacturers') {
    const supplier = manufacturers.find((m) => m.id === id);
    content = supplier ? (
      <ManufacturerDetail locale={locale} supplier={supplier} />
    ) : !id ? (
      <ManufacturerListing locale={locale} />
    ) : (
      <NotFound locale={locale} />
    );
  } else if (section === 'brands') content = <Brands locale={locale} id={id} />;
  else if (section === 'news') content = <News locale={locale} id={id} />;
  else if (id) content = <NotFound locale={locale} />;
  else if (section === 'about') content = <About locale={locale} />;
  else if (section === 'oem') content = <Oem locale={locale} />;
  else if (section === 'contact') content = <Contact locale={locale} />;
  else if (section === 'privacy' || section === 'cookies')
    content = <Policy locale={locale} cookies={section === 'cookies'} />;
  else if (section === 'search') content = <Search locale={locale} />;
  else content = <NotFound locale={locale} />;
  return (
    <>
      <Header locale={locale} path={segments.join('/')} />
      <main id="main">{content}</main>
      <Footer locale={locale} />
    </>
  );
}
