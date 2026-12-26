import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
import tailwindcss from '@tailwindcss/vite';

// A relative base keeps the build portable across user/organisation GitHub Pages
// sites as well as a custom domain: every asset is resolved from index.html.
export default defineConfig({
  base: './',
  plugins: [solid(), tailwindcss()],
  server: {
    port: 5173,
    host: '127.0.0.1',
  },
  preview: {
    port: 4173,
    host: '127.0.0.1',
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    // model-viewer is intentionally lazy-loaded as its own chunk; keep the
    // build report quiet about that single vendor chunk.
    chunkSizeWarningLimit: 1200,
  },
});
