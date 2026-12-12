// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * PokéDB Expedición — Astro SSG.
 * Every route is prerendered at build time (output: 'static'):
 * the home map and one static page per species (/pokemon/<id>/).
 * The faithful experience markup is prerendered; its JS loads
 * deferred/lazy (see src/components/ExpedicionApp.astro and
 * docs/PERFORMANCE.md). No UI framework runtime is shipped:
 * Vue was removed from the faithful route because it only
 * mounted a v-html and hydrated nothing real (92 KB saved).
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
          // Three.js stays in its own lazy chunk: it must never
          // enter the initial bundle of any route.
          manualChunks(id) {
            if (id.includes('node_modules/three')) return 'three';
          },
        },
      },
    },
  },
});
