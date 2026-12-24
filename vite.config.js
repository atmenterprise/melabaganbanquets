import { copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Client-side routes that need their own HTML file. Keep in sync with src/App.jsx.
const ROUTES = ['photogallery', 'videogallery', 'faqs', 'privacy', 'disclaimer'];

/**
 * GitHub Pages only serves files that exist, so client-side routes would return
 * a 404 when opened directly or refreshed. Emit a copy of index.html for every
 * route, plus 404.html so unknown URLs still load the app.
 */
function githubPagesFallback() {
  let outDir;

  return {
    name: 'github-pages-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      await Promise.all(
        [...ROUTES, '404'].map((name) => copyFile(resolve(outDir, 'index.html'), resolve(outDir, `${name}.html`))),
      );
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), githubPagesFallback()],
});
