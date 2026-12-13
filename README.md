<div align="center">

# PokéDB · Expedición

**Los 151 Pokémon de Kanto en un mapa vivo, con modelo 3D de Pokémon GO en cada ficha.**

[![Astro](https://img.shields.io/badge/Astro-SSG-ff5d01?logo=astro&logoColor=white)](https://astro.build)
[![Vue 3](https://img.shields.io/badge/Vue-3-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Three.js](https://img.shields.io/badge/Three.js-lazy-000000?logo=threedotjs&logoColor=white)](https://threejs.org)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-home%2063%20m%C3%B3vil%20%C2%B7%20LCP%200%2C9s-blue)](#rendimiento-medido)

[Demo](https://pokedb-astro.vercel.app) · [Modelos 3D](docs/MODELS.md) · [Arquitectura](#arquitectura)

</div>

> **Restauración fiel (2026-12-12):** la primera conversión a Astro+Vue
> reconstruyó una versión simplificada que no se parecía a la propuesta
> validada. Esta versión sirve la experiencia exacta de `propuesta-visual`
> (markup, CSS y JS originales, externalizados sin rediseñar: data-URIs a
> `/scene/*`, modelos a `/models/*`, FX a `/scene/fx/*`) dentro de Astro
> SSG + un componente Vue 3 (`ExpedicionApp`) que monta la isla y carga
> los scripts exactos en orden. Home y 151 fichas prerenderizadas;
> `/pokemon/<id>/` abre la ficha fiel de esa especie.

---

## Qué es Expedición

No es una rejilla de tarjetas. Es una expedición por Kanto:

- 🗺️ **Mapa vivo de Kanto** (mundo 2560×1707) con los 151 Pokémon en su
  hábitat canónico, pan + zoom + pinch, retícula de selección y vuelo a
  cada especie. Kanto entero visible de un vistazo.
- 🔎 **Búsqueda y filtro por tipo** sin bloquear el mapa: lo que no
  coincide se atenúa, nunca desaparece el mundo.
- 📡 **Poké Radar** de hierba alta: señales que convergen, cadena de
  encuentros y salto directo a la especie.
- 📓 **Diario de a bordo y equipo** (máx. 6) persistentes en el navegador,
  con la misma clave `pokedb-diario-v1` de la propuesta original.
- 🌅 **Ciclo solar** automático según la hora del navegador
  (amanecer / día / atardecer / noche), con override en Configuración.
- 🧬 **Ficha por especie** — Resumen, Combate, Defensa y Evolución
  (esta última solo si la especie evoluciona) — con descripción en
  español, stats, escala real junto a un entrenador de 1,7 m, ataques
  característicos jugables con PP, debilidades/resistencias y cadena
  evolutiva navegable.
- 🎮 **Modelo 3D de Pokémon GO como protagonista**, regular y shiny real,
  orbitable, con captura al equipo. Los sprites 2D quedan para
  miniaturas (evoluciones, equipo, pines).

## Los modelos: validados uno a uno

Los 302 GLB (151 regular + 151 shiny) son los modelos de **Pokémon GO**,
revisados y corregidos **especie a especie en la ficha real** hasta el
«ready» de las 151: ojos y boca desde el atlas de expresiones de la
fuente, opacidad real en píxel, escala y reposo sobre la placa, shiny
de los bundles oficiales (nunca un filtro de color), llamas que se
comportan como fuego y cuerpo entero centrado también al orbitar.

Viven versionados en este repo como base64 troceado en `assets-src/`
(18 trozos) y se decodifican a `public/models/` + `public/scene/` en
`prebuild`, con verificación sha256 del paquete y de cada archivo:
Vercel los sirve del mismo dominio con caché inmutable y URL
versionada `?v=perf-4` (GLB comprimidos con Draco en prebuild desde la fuente pipeline-20), sin Git LFS ni CDN externo. Inventario sha256 en
`docs/assets-manifest.json`. Detalle y reglas en
[docs/MODELS.md](docs/MODELS.md).

## Arquitectura

```
Astro (SSG) ── 152 rutas prerenderizadas, cero servidor
 ├─ /                  markup SSR + app-1.min.js (mapa, búsqueda,
 │                     radar, diario) — Three.js NO se descarga
 └─ /pokemon/<id>/     ficha fiel; Three + GLTF + app-2/3 en
                       paralelo con defer, GLB de Pokémon GO

ExpedicionApp.astro ── monta el markup exacto y orquesta la carga:
                       hábitat 3D lazy al primer intent/vuelo,
                       prefetch en idle, fondos responsive.
Vue 3 ── componentes reutilizables en src/components/*.vue
         (la ruta fiel no los necesita: no se descargan)
```

Decisiones clave:

| Decisión | Por qué |
|---|---|
| `output: 'static'`, 152 rutas prerenderizadas | HTML desde CDN, cero SSR |
| Markup prerenderizado, sin hidratación en la ruta fiel | Vue solo montaba un `v-html`: 92 KB y un paso de hidratación ahorrados |
| Three/GLTF/app-2/app-3 lazy (intent + vuelo) | ~1 MB de JS que la home no descarga ni parsea |
| JS fiel minificado en prebuild (terser) | app-3 303→129 KB, GLTFLoader 103→42 KB, globales intactos |
| Imágenes responsive generadas (sharp) | Mapa LCP 666→199/365 KB, fondos y artwork en WebP a su tamaño |
| Hoja de sprites de pines | 151 peticiones externas → 1 imagen de 264 KB |
| Fuentes auto-hospedadas (Fontsource) | Cero CSS bloqueante de Google Fonts |
| Presupuesto en `bun run budget` | El rendimiento no depende de la buena voluntad |

## Rendimiento medido

Detalle completo y metodología en [docs/PERFORMANCE.md](docs/PERFORMANCE.md).
Resumen (antes → después, red real en Chrome; Lighthouse local con
brotli, throttling por defecto, WebGL por software — ver la nota de
honestidad en el doc):

| Ruta | Peticiones | Bytes | Lighthouse Perf | LCP |
|---|---:|---:|---:|---:|
| Home móvil | 148 → **12** | 3.604 → **904 KB** | 33 → **63** | 14,4 → **0,9 s** |
| Home desktop | 212 → **12** | 3.653 → **1.070 KB** | 43 → **60** | 3,3 → **0,3 s** |
| Ficha 25 móvil | 180 → **76** | 5.203 → **2.797 KB** | 31 → 31* | 45,3 → **31,5 s** |
| Ficha 25 desktop | 234 → **76** | 5.259 → **3.076 KB** | 29 → 21* | 29,5 → **28,2 s** |

* En el entorno de auditoría el 3D se renderiza por CPU
(SwiftShader) y el TBT de la ficha mide eso, no un móvil real.
No es un 100 fabricado: queda el CSS fiel entero (33 KB gzip),
Three.js como suelo de la ficha y assets externos de PokeAPI.

## Arranque

```bash
bun install
bun run dev        # desarrollo
bun run build      # 152 páginas estáticas en dist/
bun run preview    # servir el build
bun run check      # astro check + tsc (TypeScript strict)
bun test           # datos: 151 especies, evoluciones, registro de modelos
bun run budget     # presupuestos de bundle + fichas prerenderizadas
bun run lighthouse # Lighthouse local (requiere Chrome + lighthouse)
```

Modelos 3D y escena (se decodifican solos en `prebuild`):

```bash
bun run assets:decode            # assets-src/ -> public/, verificado
node scripts/verify-assets.mjs   # 370 archivos, 302 GLB, sha256
# o apunta los modelos a un CDN externo:
PUBLIC_MODEL_BASE_URL=https://tu-cdn.example bun run build
```

## Despliegue

Pensado para **Vercel** (sitio estático): `vercel.json` ya fija caché
inmutable para `/_assets/`, `/models/` y `/scene/`, y cabeceras de seguridad
básicas. Cualquier hosting estático sirve igual: sube `dist/` y los
modelos según [docs/MODELS.md](docs/MODELS.md).

## Estructura

```
src/
  pages/        index.astro · pokemon/[id].astro (×151 en build)
  layouts/      BaseLayout.astro (SEO, OG, preconnect)
  components/   KantoMap · ModelViewer · FichaTabs · TypeBadge ·
                StatBars · EvolutionChain   (Vue 3, reutilizables)
  lib/          types.ts · data.ts · light.ts · store.ts
  data/         pokedb.json · map-pokemon.json · cities.json ·
                type-chart.json · model-pipeline.json
  styles/       global.css (sistema visual Expedición)
scripts/        bundle-budget · lighthouse · sync-models
tests/          integridad de datos
docs/           MODELS.md — pipeline y estrategia de assets
```

## Créditos y aviso

Proyecto personal sin ánimo de lucro. Pokémon y los modelos de Pokémon GO
pertenecen a Nintendo / Creatures Inc. / GAME FREAK inc. / Niantic.
Datos y sprites 2D vía [PokeAPI](https://pokeapi.co). Este proyecto no
está afiliado ni respaldado por ninguna de esas compañías.
