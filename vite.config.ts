import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages serves this project under /dreamverse-website/; local dev stays at /
  base: process.env.GITHUB_ACTIONS ? '/dreamverse-website/' : '/',
  plugins: [react()],
  server: {
    allowedHosts: ['.loca.lt', '.trycloudflare.com'],
  },
  preview: {
    allowedHosts: ['.loca.lt', '.trycloudflare.com'],
  },
});
