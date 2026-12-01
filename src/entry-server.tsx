import { renderToString } from 'react-dom/server';
import { App } from './App';
import { allRoutes, parseRoute } from './routing';
import { languages } from './i18n';
import { getPageSeo, renderSeoHead } from './seo';

export { allRoutes };
export function render(pathname: string, origin: string, indexing: boolean) {
  const { locale } = parseRoute(pathname);
  const seo = getPageSeo(pathname, origin, indexing);
  return {
    html: renderToString(<App pathname={pathname} />),
    head: renderSeoHead(seo),
    locale,
    dir: languages[locale].dir,
    indexable: seo.indexable,
    alternates: seo.alternates,
    lastModified: seo.lastModified,
  };
}
