// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * PokéDB Expedición — Astro SSG.
 * Every route is prerendered at build time (output: 'static'):
 * the home map and one static page per species (/pokemon/<id>/).
 * The faithful experience markup is prerendered; its JS loads
 * deferred/lazy (see src/components/ExpedicionApp.astro and
 * docs/PERFORMANCE.md). Vue components remain available for
 * TypeScript + Bun only; no Vue, no npm.
 */
export default defineConfig({
  site: 'https://pokedb-astro.vercel.app',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
    assets: '_assets',
  },
  compressHTML: true,
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'raw.githubusercontent.com', pathname: '/PokeAPI/sprites/**' },
    ],
  },
  vite: {
    build: {
      cssCodeSplit: true,
      chunkSizeWarningLimit: 650,
      rollupOptions: {
        output: {
          // Three.js stays in its own lazy chunk.
          manualChunks(id: string) {
            if (id.includes('node_modules/three')) return 'three';
          },
        },
      },
    },
  },
});
