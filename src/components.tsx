import { useEffect, useRef, useState, type ReactNode } from 'react';
import { languages, locales, t, type Locale, type TranslationKey } from './i18n';
import {
  categoryName,
  productName,
  supplierFor,
  products,
  site,
  type Product,
  type Manufacturer,
  type Article,
} from './data/catalog';
import { url } from './routing';

export function Icon({
  name = 'arrow',
  size = 20,
}: {
  name?:
    | 'arrow'
    | 'search'
    | 'globe'
    | 'menu'
    | 'close'
    | 'chevron'
    | 'check'
    | 'mail'
    | 'pin'
    | 'diamond';
  size?: number;
}) {
  const paths: Record<string, ReactNode> = {
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 4 4" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    chevron: <path d="m7 9 5 5 5-5" />,
    check: <path d="m5 12 4 4L19 6" />,
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    pin: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    diamond: <path d="m12 3 9 9-9 9-9-9Z M3 12h18M12 3v18" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
export function Logo({ locale, light = false }: { locale: Locale; light?: boolean }) {
  return (
    <a
      href={url(locale)}
      className={`logo ${light ? 'logo-light' : ''}`}
      aria-label="Huidong Shoes Global — Home"
    >
      <span className="logo-symbol">
        H<span />
      </span>
      <span className="logo-type">
        HUIDONG<span>SHOES GLOBAL</span>
      </span>
    </a>
  );
}
export const nav: { path: string; key: TranslationKey }[] = [
  { path: '', key: 'home' },
  { path: 'about', key: 'about' },
  { path: 'manufacturers', key: 'manufacturers' },
  { path: 'products', key: 'products' },
  { path: 'brands', key: 'brands' },
  { path: 'oem', key: 'oem' },
  { path: 'news', key: 'news' },
];
export function Header({ locale, path }: { locale: Locale; path: string }) {
  const cataloguePage = ['products', 'manufacturers', 'brands', 'search'].includes(
    path.split('/')[0],
  );
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        {t(locale, 'skipContent')}
      </a>
      {site.preview && (
        <div className="preview-bar">
          <span className="status-dot" />
          {t(locale, cataloguePage ? 'previewNotice' : 'catalogueStatus')}
        </div>
      )}
      <header className="header">
        <div className="header-inner">
          <Logo locale={locale} />
          <nav className="desktop-nav" aria-label={t(locale, 'menu')}>
            {nav.map((n) => (
              <a
                key={n.key}
                href={url(locale, n.path)}
                aria-current={path.split('/')[0] === n.path ? 'page' : undefined}
              >
                {t(locale, n.key)}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a
              className="icon-button search-link"
              href={url(locale, 'search')}
              aria-label={t(locale, 'search')}
            >
              <Icon name="search" />
            </a>
            <label className="language-select">
              <Icon name="globe" size={17} />
              <span className="sr-only">{t(locale, 'language')}</span>
              <select
                aria-label={t(locale, 'language')}
                value={locale}
                onChange={(e) => {
                  const next = e.target.value as Locale;
                  window.location.assign(url(next, path) + window.location.search);
                }}
              >
                {locales.map((l) => (
                  <option key={l} value={l} lang={l}>
                    {languages[l].name}
                  </option>
                ))}
              </select>
            </label>
            <a className="button button-small header-inquiry" href={url(locale, 'contact')}>
              {t(locale, 'sendInquiry')}
              <Icon size={16} />
            </a>
            <button
              ref={menuRef}
              className="icon-button menu-toggle"
              aria-label={open ? t(locale, 'close') : t(locale, 'menu')}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(!open)}
            >
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-nav" className="mobile-nav" aria-label={t(locale, 'menu')}>
            {[
              ...nav,
              { path: 'search', key: 'search' as const },
              { path: 'contact', key: 'contact' as const },
            ].map((n) => (
              <a key={n.key} href={url(locale, n.path)}>
                {t(locale, n.key)}
                <Icon size={17} />
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Logo locale={locale} light />
          <p>{t(locale, 'footerDescription')}</p>
          <span className="location">
            <Icon name="pin" size={15} />
            Huidong · Guangdong · China
          </span>
        </div>
        <div>
          <h3>{t(locale, 'exploreProducts')}</h3>
          {['products', 'manufacturers', 'brands'].map((p) => (
            <a key={p} href={url(locale, p)}>
              {t(locale, p as TranslationKey)}
            </a>
          ))}
        </div>
        <div>
          <h3>{t(locale, 'about')}</h3>
          {['about', 'oem', 'news'].map((p) => (
            <a key={p} href={url(locale, p)}>
              {t(locale, p as TranslationKey)}
            </a>
          ))}
        </div>
        <div className="footer-contact">
          <h3>{t(locale, 'contact')}</h3>
          <p>{t(locale, 'footerNote')}</p>
          <a className="footer-contact-link" href={url(locale, 'contact')}>
            {t(locale, 'sendInquiry')} <Icon size={17} />
          </a>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {2026} Huidong Shoes Global</span>
        <div>
          <a href={url(locale, 'privacy')}>{t(locale, 'privacy')}</a>
          <a href={url(locale, 'cookies')}>{t(locale, 'cookies')}</a>
        </div>
        <span>FROM HUIDONG, WITH CRAFT.</span>
      </div>
    </footer>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  link,
  locale,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  link?: string;
  locale: Locale;
}) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {href && (
        <a className="text-link" href={href}>
          {link || t(locale, 'viewAll')}
          <Icon size={18} />
        </a>
      )}
    </div>
  );
}
export function ProductCard({ product: p, locale }: { product: Product; locale: Locale }) {
  return (
    <article className="product-card">
      <a className="product-image" href={url(locale, `products/${p.id}`)}>
        <img src={p.image} alt={productName(locale, p)} loading="lazy" width="600" height="700" />
        <span className="product-badge">{t(locale, p.tag)}</span>
        <span className="product-arrow">
          <Icon />
        </span>
      </a>
      <div className="product-meta">
        <span>{supplierFor(p).name}</span>
        <span>{p.model}</span>
      </div>
      <h3>
        <a href={url(locale, `products/${p.id}`)}>{productName(locale, p)}</a>
      </h3>
      <div className="product-bottom">
        <span>
          {t(locale, 'viewDetails')} <span aria-hidden="true">↗</span>
        </span>
        <span className="color-dot" style={{ background: p.tone }} aria-hidden="true" />
      </div>
    </article>
  );
}
export function SupplierCard({ supplier: m, locale }: { supplier: Manufacturer; locale: Locale }) {
  return (
    <article className="supplier-card">
      <div className="supplier-top">
        <span className="monogram">{m.monogram}</span>
        <span className="location">
          <Icon name="pin" size={14} />
          {m.region}
        </span>
      </div>
      <h3>
        <a href={url(locale, `manufacturers/${m.id}`)}>{m.name}</a>
      </h3>
      <p>{m.categories.map((c) => categoryName(locale, c)).join(' · ')}</p>
      <div className="tags">
        {m.services.map((s) => (
          <span key={s}>{s === 'Wholesale' ? t(locale, 'wholesale') : s}</span>
        ))}
      </div>
      <div className="supplier-products">
        {products
          .filter((p) => p.manufacturerId === m.id)
          .map((p) => (
            <a key={p.id} href={url(locale, `products/${p.id}`)}>
              <img
                src={p.image}
                alt={productName(locale, p)}
                width="160"
                height="130"
                loading="lazy"
              />
            </a>
          ))}
      </div>
      <a className="text-link" href={url(locale, `manufacturers/${m.id}`)}>
        {t(locale, 'viewCompany')}
        <Icon size={18} />
      </a>
    </article>
  );
}
export function ArticleCard({ article: a, locale }: { article: Article; locale: Locale }) {
  return (
    <article className="article-card">
      <a className="article-image" href={url(locale, `news/${a.id}`)}>
        <img src={a.image} alt={a.title} width="600" height="400" loading="lazy" />
      </a>
      <div className="article-meta">
        <span>{a.category}</span>
        <span>EN</span>
      </div>
      <h3 lang="en" dir="ltr">
        <a href={url(locale, `news/${a.id}`)}>{a.title}</a>
      </h3>
      <a className="text-link" href={url(locale, `news/${a.id}`)}>
        {t(locale, 'readArticle')}
        <Icon size={16} />
      </a>
    </article>
  );
}
export function Breadcrumbs({
  locale,
  items,
}: {
  locale: Locale;
  items: { label: string; href?: string }[];
}) {
  return (
    <nav className="breadcrumbs" aria-label={t(locale, 'menu')}>
      <a href={url(locale)}>{t(locale, 'home')}</a>
      {items.map((i, n) => (
        <span key={n}>
          <span aria-hidden="true">/</span>
          {i.href ? <a href={i.href}>{i.label}</a> : <span aria-current="page">{i.label}</span>}
        </span>
      ))}
    </nav>
  );
}
export function PageIntro({
  locale,
  title,
  description,
  eyebrow,
}: {
  locale: Locale;
  title: string;
  description?: string;
  eyebrow?: string;
}) {
  return (
    <div className="page-intro container">
      <Breadcrumbs locale={locale} items={[{ label: title }]} />
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}
export function InquiryBanner({ locale }: { locale: Locale }) {
  return (
    <section className="inquiry-banner container">
      <div>
        <p className="eyebrow">OEM / ODM / WHOLESALE</p>
        <h2>{t(locale, 'oemTitle')}</h2>
        <p>{t(locale, 'oemDescription')}</p>
      </div>
      <a className="button button-light" href={url(locale, 'contact') + '?type=oem'}>
        {t(locale, 'sendInquiry')}
        <Icon size={18} />
      </a>
    </section>
  );
}
