import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { SITE_URL, notFound, pages, type PageMeta } from './src/seo';

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const pageUrl = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}/`);

function headTags(page: PageMeta) {
  const url = pageUrl(page.redirect ?? page.path);
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const image = `${SITE_URL}/og/${page.image}.jpg`;
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    page.hidden ? '<meta name="robots" content="noindex" />' : '',
    page === notFound ? '' : `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Dreamverse Group" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${escapeHtml(page.imageAlt)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ];
  if (page.path === '/') {
    const organisation = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Dreamverse Group',
      url,
      logo: `${SITE_URL}/apple-touch-icon.png`,
      email: 'info@dreamverse.africa',
      telephone: '+263772145215',
      address: { '@type': 'PostalAddress', addressLocality: 'Harare', addressCountry: 'ZW' },
    };
    tags.push(`<script type="application/ld+json">${JSON.stringify(organisation)}</script>`);
  }
  return tags.filter(Boolean).join('\n    ');
}

// GitHub Pages has no single-page-app fallback, so every route gets its own HTML
// file with its own title and link preview, plus a 404.html for unknown addresses.
function staticPages(): Plugin {
  let outDir = 'dist';
  return {
    name: 'static-pages',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html, context) {
      if (!context.server) return html;
      const path = (context.originalUrl ?? '/').split('?')[0].replace(/\/+$/, '') || '/';
      return html.replace('<!--page-meta-->', headTags(pages.find((page) => page.path === path) ?? notFound));
    },
    closeBundle() {
      const template = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      const write = (file: string, page: PageMeta) =>
        writeFileSync(resolve(outDir, file), template.replace('<!--page-meta-->', headTags(page)));

      for (const page of pages) {
        const dir = resolve(outDir, page.path.slice(1));
        mkdirSync(dir, { recursive: true });
        write(`${page.path.slice(1)}/index.html`.replace(/^\//, ''), page);
      }
      write('404.html', notFound);

      const urls = pages.filter((page) => !page.hidden).map((page) => `  <url><loc>${pageUrl(page.path)}</loc></url>`);
      writeFileSync(
        resolve(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
      );
    },
  };
}

export default defineConfig({
  // GitHub Pages serves this project under /dreamverse-website/; local dev stays at /
  base: process.env.GITHUB_ACTIONS ? '/dreamverse-website/' : '/',
  plugins: [react(), staticPages()],
  server: {
    allowedHosts: ['.loca.lt', '.trycloudflare.com'],
  },
  preview: {
    allowedHosts: ['.loca.lt', '.trycloudflare.com'],
  },
});
