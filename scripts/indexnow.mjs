import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolvePublishing } from './publishing.mjs';
import path from 'node:path';
import { loadEnv } from 'vite';

const config = JSON.parse(await readFile('site.config.json', 'utf8'));
const { origin, indexNowKey, indexing, previewBranch } = resolvePublishing(config, {
  ...loadEnv('production', process.cwd(), ['SITE_URL', 'PUBLIC_INDEXING', 'INDEXNOW_KEY']),
  ...process.env,
});
const report = JSON.parse(await readFile('.seo/build-report.json', 'utf8'));
if (
  !indexing ||
  previewBranch ||
  !report.indexing ||
  report.previewBranch ||
  report.origin !== origin
)
  throw new Error('IndexNow requires a matching production build with public indexing enabled.');
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length || !indexNowKey)
  throw new Error('Build indexable content and an IndexNow key first.');
let previous = {};
try {
  previous = JSON.parse(await readFile('.seo/indexnow-submitted.json', 'utf8'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
const current = {};
for (const target of urls) {
  const parsed = new URL(target);
  if (parsed.origin !== origin) throw new Error('Unexpected sitemap origin');
  current[target] = createHash('sha256')
    .update(await readFile(path.join('dist', parsed.pathname, 'index.html')))
    .digest('hex');
}
const changed = [
  ...new Set([
    ...urls.filter((u) => previous[u] !== current[u]),
    ...Object.keys(previous).filter((u) => !current[u]),
  ]),
];
if (changed.length > 10000)
  throw new Error('Split submissions into batches of at most 10,000 URLs.');
if (!changed.length) {
  console.log('No changes since the last accepted submission.');
  process.exit(0);
}
if (!process.argv.includes('--submit')) {
  console.log(
    `Dry run: ${changed.length} changed/new/removed URLs. No search service contacted.\n${changed.join('\n')}\nAfter production deployment, run npm run seo:indexnow -- --submit.`,
  );
  process.exit(0);
}
const keyLocation = `${origin}/${indexNowKey}.txt`;
const keyResponse = await fetch(keyLocation, { signal: AbortSignal.timeout(20000) });
if (!keyResponse.ok || (await keyResponse.text()).trim() !== indexNowKey)
  throw new Error('Production verification key is not deployed. Nothing submitted.');
// Verify the intended release is live before notifying search engines.
for (const target of changed) {
  if (new URL(target).origin !== origin) throw new Error('Unexpected previous submission origin');
  const response = await fetch(target, { signal: AbortSignal.timeout(20000), redirect: 'manual' });
  if (!current[target]) {
    if (![404, 410].includes(response.status)) {
      const html = await response.text();
      if (response.status !== 200 || !/name="robots" content="noindex/.test(html))
        throw new Error(`Removed URL still appears published: ${target}`);
    }
    continue;
  }
  if (response.status !== 200) throw new Error(`Page not deployed: ${target}`);
  const html = await response.text();
  if (
    !/name="robots" content="index, follow/.test(html) ||
    !html.includes(`rel="canonical" href="${target}"`)
  )
    throw new Error(`Production SEO configuration is not ready: ${target}`);
  if (createHash('sha256').update(html).digest('hex') !== current[target])
    throw new Error(
      `Live HTML does not match this build: ${target}. Deploy first; inspect CDN HTML transformations if the release is current.`,
    );
}
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(origin).hostname,
    key: indexNowKey,
    keyLocation,
    urlList: changed,
  }),
  signal: AbortSignal.timeout(20000),
});
if (![200, 202].includes(response.status))
  throw new Error(`IndexNow rejected submission (HTTP ${response.status}).`);
await mkdir('.seo', { recursive: true });
await writeFile('.seo/indexnow-submitted.json', JSON.stringify(current, null, 2));
console.log(
  `IndexNow accepted notification for ${changed.length} URLs (HTTP ${response.status}); this is not confirmation of indexing or ranking.`,
);
