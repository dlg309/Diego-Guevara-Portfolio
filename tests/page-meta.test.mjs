import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SITE_URL, absolute404, routes, sitemap, withShareTags } from '../scripts/page-meta.mjs';

const pages = JSON.parse(readFileSync('src/content/project-pages.json', 'utf8'));

test('every project page gets its own share preview and description', () => {
  for (const { slug } of pages) {
    const html = withShareTags(readFileSync(`work/${slug}/index.html`, 'utf8'));
    for (const tag of ['og:title', 'og:description', 'og:image', 'og:url']) assert.match(html, new RegExp(`property="${tag}" content="[^"]+"`), `${slug} ${tag}`);
    assert.match(html, /name="twitter:card" content="summary_large_image"/);
    assert.ok(html.includes(`property="og:url" content="${SITE_URL}work/${slug}/"`), slug);
    assert.doesNotMatch(html, /project by Diego Guevara\./, `${slug} keeps the generic description`);
    assert.doesNotMatch(html, /TODO \[/, slug);
  }
});

test('pages that already define share tags are left alone', () => {
  const html = readFileSync('index.html', 'utf8');
  assert.equal(withShareTags(html), html);
});

test('the sitemap lists every public route once', () => {
  const xml = sitemap();
  for (const route of routes) assert.equal(xml.split(`<loc>${SITE_URL}${route}</loc>`).length, 2, route);
  assert.ok(pages.every(({ slug }) => routes.includes(`work/${slug}/`)));
});

test('the 404 page uses absolute links so it works at any missing path', () => {
  const html = absolute404(readFileSync('404.html', 'utf8').replace('src="/src/main.jsx"', 'src="./assets/main.js"'));
  assert.match(html, /data-root="\/Diego-Guevara-Portfolio"/);
  assert.match(html, /src="\/Diego-Guevara-Portfolio\/assets\/main\.js"/);
  assert.doesNotMatch(html, /(src|href)="\.\//);
});
