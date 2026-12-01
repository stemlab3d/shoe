import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { languages } from './i18n';
import { parseRoute } from './routing';
import './styles.css';

const root = document.getElementById('root')!;
const pathname = root.dataset.path || window.location.pathname;
const { locale } = parseRoute(pathname);
document.documentElement.lang = locale;
document.documentElement.dir = languages[locale].dir;
const app = <App pathname={pathname} />;
if (root.hasChildNodes() && root.querySelector('main')) hydrateRoot(root, app);
else createRoot(root).render(app);
