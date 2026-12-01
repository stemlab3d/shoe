export const xmlEscape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c],
  );

export function resolvePublishing(config, env = process.env) {
  const candidate = env.SITE_URL?.trim() || config.canonicalOrigin;
  const origin = new URL(candidate);
  if (
    !['https:', 'http:'].includes(origin.protocol) ||
    origin.pathname !== '/' ||
    origin.search ||
    origin.hash ||
    origin.username ||
    origin.password
  )
    throw new Error('SITE_URL must be a plain HTTP(S) origin without credentials, path or query.');
  if (origin.hostname.endsWith('.example'))
    throw new Error('Replace the placeholder SITE_URL with https://www.huidongshoes.com.');
  if (env.PUBLIC_INDEXING !== undefined && !['true', 'false'].includes(env.PUBLIC_INDEXING))
    throw new Error('PUBLIC_INDEXING must be true or false.');
  const previewBranch = Boolean(
    env.CF_PAGES_BRANCH && env.CF_PAGES_BRANCH !== config.productionBranch,
  );
  const indexing =
    !previewBranch &&
    (env.PUBLIC_INDEXING === undefined ? config.publicIndexing : env.PUBLIC_INDEXING === 'true');
  if (
    indexing &&
    (origin.protocol !== 'https:' ||
      origin.hostname === 'localhost' ||
      /^[\d.]+$/.test(origin.hostname))
  )
    throw new Error('Public indexing requires an HTTPS public hostname.');
  const indexNowKey = env.INDEXNOW_KEY?.trim() || config.indexNowKey;
  if (indexNowKey && !/^[a-zA-Z0-9-]{8,128}$/.test(indexNowKey))
    throw new Error('Invalid IndexNow verification key.');
  return { origin: origin.origin, indexing, indexNowKey, previewBranch };
}

export function robotsText(origin, indexing) {
  // Demo pages remain crawlable so search engines can read their per-page noindex.
  const crawl = indexing ? 'Allow: /\nDisallow: /api/' : 'Disallow: /';
  return `User-agent: *\n${crawl}\n\nUser-agent: OAI-SearchBot\n${crawl}\n\nUser-agent: GPTBot\nDisallow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
}

export function sitemapXml(pages) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${pages.map((page) => `\n  <url>\n    <loc>${xmlEscape(page.canonical)}</loc>${page.lastModified ? `\n    <lastmod>${xmlEscape(page.lastModified)}</lastmod>` : ''}${(page.alternates || []).map((a) => `\n    <xhtml:link rel="alternate" hreflang="${xmlEscape(a.locale)}" href="${xmlEscape(a.href)}" />`).join('')}\n  </url>`).join('')}\n</urlset>\n`;
}
