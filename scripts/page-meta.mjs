// Build-time page metadata: share previews for every page, a sitemap, and an
// absolute-path 404 page. Pure functions so tests can check them directly.
import { readFileSync } from 'node:fs';
import { publicContent } from './public-content.mjs';

export const SITE_URL = 'https://dlg309.github.io/Diego-Guevara-Portfolio/';
const readJson = path => publicContent(JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8')));
const projectPages = readJson('../src/content/project-pages.json');
const projects = readJson('../src/content/projects.json');

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const attribute = (html, pattern) => html.match(pattern)?.[1];

export const routes = ['', 'work/', 'experience/', 'background/', 'contact/', ...projectPages.map(page => `work/${page.slug}/`)];

export function sitemap() {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route => `  <url><loc>${SITE_URL}${route}</loc></url>`).join('\n')}\n</urlset>\n`;
}

// Adds Open Graph and Twitter tags to pages that don't define their own, and
// gives project pages their summary and lead screenshot.
export function withShareTags(html) {
  if (html.includes('property="og:title"')) return html;
  const slug = attribute(html, /data-project="([^"]+)"/);
  const entry = slug && projectPages.find(page => page.slug === slug);
  const project = entry && (entry.projectId ? projects.find(item => item.id === entry.projectId) : entry);
  const title = attribute(html, /<title>([^<]+)<\/title>/);
  let description = attribute(html, /<meta name="description" content="([^"]*)"/);
  if (project?.summary) {
    html = html.replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${escape(project.summary)}"`);
    description = escape(project.summary);
  }
  const url = attribute(html, /<link rel="canonical" href="([^"]+)"/) || SITE_URL;
  const image = project?.image?.src ? project.image : { src: './assets/visuals/portfolio-social.png', width: 1200, height: 630, alt: 'Diego Guevara portfolio' };
  const imageUrl = SITE_URL + image.src.replace('./assets/', '');
  const tags = [
    ['property', 'og:type', 'website'],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', url],
    ['property', 'og:image', imageUrl],
    ['property', 'og:image:width', image.width],
    ['property', 'og:image:height', image.height],
    ['property', 'og:image:alt', escape(image.alt)],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ['name', 'twitter:image', imageUrl],
  ].filter(([, , value]) => value).map(([kind, name, value]) => `    <meta ${kind}="${name}" content="${value}" />`).join('\n');
  return html.replace('</title>', `</title>\n${tags}`);
}

// GitHub Pages serves 404.html at any missing path, so its links and assets
// must be absolute.
export function absolute404(html) {
  const base = new URL(SITE_URL).pathname;
  return html.replaceAll(/(src|href)="\.\/(?!\/)/g, `$1="${base}`).replace('data-root="."', `data-root="${base.replace(/\/$/, '')}"`);
}
