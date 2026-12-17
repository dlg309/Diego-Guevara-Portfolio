import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import projectPages from '../src/content/project-pages.json' with { type: 'json' };

const html = readFileSync('index.html', 'utf8');
const pageUrl = 'https://dlg309.github.io/Diego-Guevara-Portfolio/';

function metaContent(attribute, name) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = html.match(new RegExp(`<meta\\s+${attribute}="${escapedName}"\\s+content="([^"]*)"\\s*\\/?>`));
  return match?.[1];
}

test('homepage metadata uses the verified Pages URL and existing preview assets', () => {
  assert.match(html, /<title>Diego Guevara \| Portfolio<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/dlg309\.github\.io\/Diego-Guevara-Portfolio\/"\s*\/>/);
  assert.ok(metaContent('property', 'og:title'));
  assert.ok(metaContent('property', 'og:description'));
  assert.equal(metaContent('property', 'og:url'), pageUrl);
  assert.equal(metaContent('name', 'twitter:card'), 'summary_large_image');
  assert.ok(metaContent('name', 'twitter:title'));
  assert.ok(metaContent('name', 'twitter:description'));
  assert.equal(metaContent('name', 'twitter:image'), metaContent('property', 'og:image'));
  assert.ok(metaContent('name', 'twitter:image:alt')?.trim());
  assert.equal(metaContent('property', 'og:image:alt')?.trim().length > 0, true);
  assert.equal(metaContent('property', 'og:image'), `${pageUrl}visuals/portfolio-social.png`);
  assert.equal(metaContent('property', 'og:image:type'), 'image/png');
  assert.equal(metaContent('property', 'og:image:width'), '1200');
  assert.equal(metaContent('property', 'og:image:height'), '630');
  assert.ok(existsSync('public/visuals/portfolio-social.png'));
  assert.match(html, /<link rel="icon" type="image\/svg\+xml" href="\.\/visuals\/favicon\.svg\?v=blue"\s*\/>/);
  assert.ok(existsSync('public/visuals/favicon.svg'));
  const favicon = readFileSync('public/visuals/favicon.svg', 'utf8');
  assert.match(favicon, /fill="#232831" stroke="#93C5FD"/);
  assert.equal(favicon.match(/fill="#E2E8F0"/g)?.length, 2);
  assert.doesNotMatch(favicon, /<text/);
});

test('each portfolio page has its own metadata and a build entry', () => {
  for (const page of ['work', 'case-studies', 'background', 'experience', 'contact']) {
    const pageHtml = readFileSync(`${page}/index.html`, 'utf8');
    assert.match(pageHtml, new RegExp(`<html lang="en" data-page="${page}" data-root="\\.\\.">`));
    assert.match(pageHtml, new RegExp(`<title>[^<]+ \\| Diego Guevara<\\/title>`));
    const canonicalPage = page === 'case-studies' ? 'work' : page;
    const canonical = pageHtml.match(/<link rel="canonical" href="([^"]+)"\s*\/>/);
    assert.equal(canonical?.[1], `${pageUrl}${canonicalPage}/`);
    assert.match(pageHtml, /<meta name="description" content="[^"]+"\s*\/>/);
    assert.match(pageHtml, /src="\.\.\/src\/main\.jsx"/);
  }
});

test('project routes have static entries and canonical URLs', () => {
  for (const project of projectPages) {
    const pageHtml = readFileSync(`work/${project.slug}/index.html`, 'utf8');
    assert.match(pageHtml, new RegExp(`data-page="project" data-project="${project.slug}" data-root="\\.\\./\\.\\."`));
    assert.ok(pageHtml.includes(`<link rel="canonical" href="${pageUrl}work/${project.slug}/" />`));
    assert.ok(pageHtml.includes('src="../../src/main.jsx"'));
  }
});
