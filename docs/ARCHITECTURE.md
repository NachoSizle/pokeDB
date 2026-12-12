# Arquitectura — PokéDB Expedición

Astro SSG + JS fiel optimizado. Sin runtime de framework UI:
Vue se retiró de la ruta fiel porque solo montaba un `v-html`
y no hidrataba nada real (92 KB y un paso de hidratación
ahorrados); decisión de Nacho (2026-12-12): rendimiento primero.

## Rutas

- `/` — mapa vivo de Kanto prerenderizado; solo carga
  `app-1.min.js` con `defer`. Three.js no se descarga.
- `/pokemon/<id>/` — 151 fichas prerenderizadas; Three +
  GLTFLoader + hábitat 3D cargan lazy (intent/idle en home,
  en paralelo con `defer` en ficha).

152 rutas estáticas, cero SSR, cero servidor.

## Piezas

- `src/components/ExpedicionApp.astro` — monta el markup
  exacto de la propuesta validada y orquesta la carga diferida.
- `src/expedicion/markup.html` — markup fiel, prerenderizado.
- `public/expedicion/*` — JS fiel minificado en prebuild
  (terser), versionado `?v=perf-1`, caché inmutable.
- `assets-src/` — 302 GLB de Pokémon GO + escena como base64
  troceado; `prebuild` decodifica y verifica sha256 a
  `public/models/` + `public/scene/`.
- `scripts/optimize-assets.mjs` — variantes WebP responsive,
  hoja de sprites de pines y minificación (sharp + terser).
- `npm run budget` — presupuestos de bundle y rutas.

## Rendimiento

Detalle y metodología en [PERFORMANCE.md](PERFORMANCE.md).
Modelos y assets en [MODELS.md](MODELS.md).
