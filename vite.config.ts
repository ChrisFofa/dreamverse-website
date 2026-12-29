import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages has no single-page-app fallback, so give every route its own copy
// of index.html, plus a 404.html so unknown URLs show the site's own 404 page.
function staticRoutes(): Plugin {
  let outDir = 'dist';
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const index = resolve(outDir, 'index.html');
      const { routes } = JSON.parse(
        readFileSync(resolve(outDir, 'manus-routes.json'), 'utf8'),
      ) as { routes: { path: string }[] };
      for (const { path } of routes) {
        if (path === '/') continue;
        const dir = resolve(outDir, path.slice(1));
        mkdirSync(dir, { recursive: true });
        copyFileSync(index, resolve(dir, 'index.html'));
      }
      copyFileSync(index, resolve(outDir, '404.html'));
    },
  };
}

export default defineConfig({
  // GitHub Pages serves this project under /dreamverse-website/; local dev stays at /
  base: process.env.GITHUB_ACTIONS ? '/dreamverse-website/' : '/',
  plugins: [react(), staticRoutes()],
  server: {
    allowedHosts: ['.loca.lt', '.trycloudflare.com'],
  },
  preview: {
    allowedHosts: ['.loca.lt', '.trycloudflare.com'],
  },
});
