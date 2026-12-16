import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import { publicContent } from './scripts/public-content.mjs';
import { absolute404, sitemap, withShareTags } from './scripts/page-meta.mjs';

const projectPages = JSON.parse(readFileSync(new URL('./src/content/project-pages.json', import.meta.url), 'utf8'));

const productionPolicy = "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'";

export default defineConfig({
  // Keep built assets working when the site is hosted in a subdirectory.
  base: './',
  plugins: [
    {
      // Authoring notes stay in the JSON source. Published pages get plain wording.
      name: 'public-content',
      enforce: 'pre',
      transform(code, id) {
        if (!/\/src\/content\/[^/]+\.json$/.test(id.split('?')[0].replaceAll('\\', '/'))) return null;
        return { code: JSON.stringify(publicContent(JSON.parse(code))), map: null };
      },
    },
    {
      name: 'portfolio-security',
      configureServer(server) {
        // Vite's watch exclusions do not stop files being served. Keep local
        // reference projects and private notes out of the development server.
        server.middlewares.use((request, response, next) => {
          let pathname = (request.url || '').split('?')[0];
          try {
            // Decode nested escapes before checking paths so encoded separators
            // and traversal segments cannot reach Vite's static middleware.
            for (let depth = 0; depth < 8; depth += 1) {
              const decoded = decodeURIComponent(pathname);
              if (decoded === pathname) break;
              pathname = decoded;
              if (depth === 7) {
                response.writeHead(400).end();
                return;
              }
            }
            pathname = pathname.replaceAll('\\', '/');
          } catch {
            response.writeHead(400).end();
            return;
          }
          const segments = pathname.split('/');
          if (segments.includes('..') || /(?:^|\/)(?:docs|private|\.git)(?:\/|$)|(?:^|\/)\.env(?:[^/]*)(?:\/|$)/i.test(pathname)) {
            response.writeHead(404).end();
            return;
          }
          next();
        });
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() });
      },
      transformIndexHtml: {
        order: 'post',
        handler(html, context) {
          // Vite injects development scripts and styles, so enforce this policy
          // on the production build rather than breaking hot reload.
          if (context.server) return html;
          // Entry scripts block the first paint so visitors and view transitions
          // never see the empty shell before React renders the page.
          html = withShareTags(html);
          if (context.filename.endsWith('404.html')) html = absolute404(html);
          return html
            .replace('<head>', `<head>\n    <meta http-equiv="Content-Security-Policy" content="${productionPolicy}" />`)
            .replaceAll('<script type="module" crossorigin', '<script type="module" blocking="render" crossorigin');
        },
      },
    },
  ],
  server: {
    host: '127.0.0.1',
    // Project copies are reference material, not part of the portfolio app.
    watch: { ignored: ['**/docs/Tempo/**', '**/docs/Tempo-AI-Assistant/**', '**/docs/RPS_218Game/**', '**/docs/echo-mountain/**', '**/docs/alpfa-njit-app/**'] },
  },
  preview: { host: '127.0.0.1' },
  build: {
    rolldownOptions: {
      input: {
        notfound: resolve(import.meta.dirname, '404.html'),
        ...Object.fromEntries(['', 'work', 'case-studies', 'background', 'experience', 'contact', 'layout-options'].map(page => [page || 'home', resolve(import.meta.dirname, page, 'index.html')])),
        ...Object.fromEntries(projectPages.map(page => [`project-${page.slug}`, resolve(import.meta.dirname, 'work', page.slug, 'index.html')])),
      },
    },
  },
});
