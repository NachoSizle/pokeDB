<div align="center">

# PokéDB · Expedición

**Los 151 Pokémon de Kanto en un mapa vivo, con modelo 3D de Pokémon GO en cada ficha.**

[![Astro](https://img.shields.io/badge/Astro-SSG-ff5d01?logo=astro&logoColor=white)](https://astro.build)
[![Vue 3](https://img.shields.io/badge/Vue-3-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Three.js](https://img.shields.io/badge/Three.js-lazy-000000?logo=threedotjs&logoColor=white)](https://threejs.org)
[![Lighthouse](https://img.shields.io/badge/Lighthouse-97%20home%20%C2%B7%2095%20ficha-0cce6b)](#rendimiento-medido)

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
versionada `?v=pipeline-20`, sin Git LFS ni CDN externo. Inventario sha256 en
`docs/assets-manifest.json`. Detalle y reglas en
[docs/MODELS.md](docs/MODELS.md).

## Arquitectura

```
Astro (SSG) ── páginas estáticas rápidas
 ├─ /                  mapa de Kanto (isla Vue, client:idle)
 └─ /pokemon/<id>/     151 fichas prerenderizadas en build
        ├─ ModelViewer.vue   Three.js + GLB, dynamic import, solo en ficha
        └─ FichaTabs.vue     Resumen / Combate / Defensa / Evolución

Vue 3 ── solo componentes interactivos reutilizables (islas)
 ├─ KantoMap · ModelViewer · FichaTabs
 ├─ TypeBadge · StatBars · EvolutionChain
 └─ lib/store.ts  diario/equipo + ciclo solar (reactive, localStorage)

Datos tipados en src/data/ (151 especies, zonas, ciudades, tipos,
registro de modelos) — la home solo carga el subconjunto ligero del mapa.
```

Decisiones clave:

| Decisión | Por qué |
|---|---|
| `output: 'static'`, 152 rutas prerenderizadas | Cero SSR, cero servidor: HTML desde CDN |
| Vue solo en islas (`client:idle` / `client:visible`) | Sin JS innecesario; lo estático no se hidrata |
| Three.js en chunk propio con `dynamic import` | 190 KB gzip que la home **nunca** descarga |
| GLB tras idle, con fallback a artwork oficial | La ficha es útil antes de que llegue el 3D |
| Datos del mapa separados de los datos completos | La home no parsea descripciones ni ataques |
| Sin fuentes externas | Cero FOUT, cero peticiones bloqueantes |
| Presupuesto de bundle en CI (`npm run budget`) | El rendimiento no depende de la buena voluntad |

## Rendimiento medido

Lighthouse (móvil, throttling por defecto) sobre el build de producción
servido en local, sin compresión gzip ni caché del servidor estático de
prueba — en Vercel, con Brotli y caché inmutable, debe mejorar:

| Ruta | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` (mapa) | **97** | 100 | 96 | 100 | 2,0 s | 0 | 160 ms |
| `/pokemon/25/` (ficha) | **95** | 100 | 96 | 100 | 2,0 s | 0,035 | 230 ms |

Presupuestos verificados en cada build (`npm run budget`):

- JS inicial sin Three: **47,7 KB gzip** (techo 88 KB)
- Three.js lazy, solo ficha: **189,5 KB gzip** (techo 254 KB)
- 151/151 fichas prerenderizadas; la home no referencia Three.js

> Honestidad: no es un 100 fabricado. El LCP local está limitado por el
> servidor de prueba sin compresión y por los sprites externos de
> PokeAPI; el siguiente paso para acercarse al 100 es auto-hospedar
> sprites/artwork optimizados y medir ya sobre el despliegue real.

## Arranque

```bash
npm install
npm run dev        # desarrollo
npm run build      # 152 páginas estáticas en dist/
npm run preview    # servir el build
npm run check      # astro check + vue-tsc (TypeScript strict)
npm test           # datos: 151 especies, evoluciones, registro de modelos
npm run budget     # presupuestos de bundle + fichas prerenderizadas
npm run lighthouse # Lighthouse local (requiere Chrome + lighthouse)
```

Modelos 3D y escena (se decodifican solos en `prebuild`):

```bash
npm run assets:decode            # assets-src/ -> public/, verificado
node scripts/verify-assets.mjs   # 370 archivos, 302 GLB, sha256
# o apunta los modelos a un CDN externo:
PUBLIC_MODEL_BASE_URL=https://tu-cdn.example npm run build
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
