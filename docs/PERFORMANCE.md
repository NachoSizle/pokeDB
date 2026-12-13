# Rendimiento — Expedición fiel optimizada (perf-1, 2026-12-12)

Optimización agresiva **sin cambiar el diseño ni la funcionalidad**
validados: mismo markup, mismo CSS, mismo JS de la experiencia
(`app-1/2/3`), solo cambia cómo y cuándo se descarga y se ejecuta.

## Qué se hizo

| Técnica | Antes | Después |
|---|---|---|
| Markup | Vue lo inyectaba tras hidratar (`v-html`) | Prerenderizado en el HTML (Astro SSR del markup exacto); Vue fuera de la ruta fiel |
| JS home | Vue + cliente + app-1 + app-2 + app-3 + Three + GLTF, en cascada secuencial (~1,34 MB) | Solo `app-1.min.js` (192 KB, 51 KB gzip) con `defer` |
| JS hábitat | Descargado y parseado en la home | Lazy: prefetch (solo descarga) al primer intent/idle; ejecución al volar a una especie. En `/pokemon/<id>/` va en paralelo con `defer` |
| Minificación | `app-3.js` 303 KB, `gltf-loader.js` 103 KB sin minificar | Terser en prebuild: 129 KB y 42 KB (globales intactos) |
| Mapa (LCP) | Se precargaba un mapa de 1,1 MB que el CSS ya no usa + mundo 666 KB | Preload retirado; mundo responsive 199 KB (móvil) / 365 KB (desktop) |
| Pines | 151 PNG externos de PokeAPI | 1 hoja de sprites WebP de 264 KB generada en prebuild |
| Fondos de ficha | `env-*.webp` de 340–916 KB | Variantes 1280/1920 según viewport/DPR (p. ej. tormenta 575 → 128/240 KB) |
| Artwork fiel | PNG 475px de 115–203 KB | WebP q92 de 22–36 KB |
| Fuentes | CSS bloqueante de Google Fonts + woff2 externos | Archivo + IBM Plex Mono auto-hospedadas (subset latin/latin-ext, `display: swap`, preload de las críticas) |
| FX de ataques | 46 PNG precargados al cargar app-3 (también en home) | Precarga en idle, solo dentro de la ficha |
| Caché | `/expedicion/*` inmutable sin versión | Inmutable + `?v=perf-1` (subir la versión al cambiar los scripts) |
| Presupuesto | Techos genéricos | `bun run budget`: JS home/hábitat, CSS, HTML, mapa LCP, hoja de sprites, home sin Three, 151 fichas |

Generación en `prebuild` (`scripts/optimize-assets.mjs`, sharp +
terser): variantes en `public/scene/opt/` y `*.min.js`, todo
regenerable y fuera de git. La hoja de sprites se compone en build
desde los sprites de PokeAPI (151 descargas en build, 1 petición
en runtime).

## Medido (antes → después)

Red real en Chrome headless (bytes decodificados, hasta modelo
visible en ficha; «antes» = producción anterior):

| Ruta | Peticiones | Bytes |
|---|---:|---:|
| Home desktop 1600×900 | 212 → **12** | 3.653 → **1.070 KB** |
| Home móvil 390×844 | 148 → **12** | 3.604 → **904 KB** |
| Ficha 25 desktop | 234 → **76** | 5.259 → **3.076 KB** |
| Ficha 25 móvil | 180 → **76** | 5.203 → **2.797 KB** |

Lighthouse sobre build de producción servido en local con
brotli/gzip y caché inmutable (throttling por defecto):

| Ruta | Perf | LCP | CLS | Peticiones | Transferido |
|---|---:|---:|---:|---:|---:|
| Home móvil | 33 → **63** | 14,4 → **0,9 s** | 0,116 → **0** | 144 → **12** | 2.336 → **618 KiB** |
| Home desktop | 43 → **60** | 3,3 → **0,3 s** | 0,006 → 0,054 | 217 → **20** | 2.336 → **980 KiB** |
| Ficha 25 móvil | 31 → 31 | 45,3 → **31,5 s** | 0,119 → 0,122 | 197 → **96** | 3.757 → **2.114 KiB** |
| Ficha 25 desktop | 29 → 21 | 29,5 → **28,2 s** | 0,149 → 0,276 | 261 → **101** | 3.757 → **2.285 KiB** |

Accessibility 95–100, Best Practices 96 → 100, SEO 100.

### Honestidad sobre el entorno de medida

No es un 100, y la ficha no mejora en score en este entorno: la
auditoría corre en una VM de 1,5 CPU compartidas con WebGL por
software (SwiftShader), así que el TBT de la ficha (45–69 s) mide
el render 3D por CPU, no un dispositivo real con GPU. El TBT de la
home también es ruidoso aquí (3,2–3,4 s → 9,4–10,0 s entre
ejecuciones) por el pintado del mapa gigante animado. Lo que sí es
sólido y comparable: peticiones, bytes transferidos y LCP caen en
picado en todas las rutas. Para scores representativos hay que
medir en dispositivo real o en PageSpeed Insights sobre producción.

## Qué queda

- El CSS fiel (162 KB, 33 KB gzip) sigue entero y bloqueante:
  partirlo por vista arriesga la cascada de overrides; es el
  siguiente candidato si se acepta ese riesgo.
- Three.js (594 KB, 136 KB brotli) es el suelo de la ficha; un
  build recortado o WebGPU quedan fuera de «sin tocar nada».
- Los GLB vecinos + shiny se siguen precargando en idle dentro de
  la ficha (navegación instantánea, comportamiento validado).
- Artwork oficial, sprites animados y gritos siguen en
  raw.githubusercontent (con `preconnect`); auto-hospedarlos es
  posible pero multiplica los assets versionados.
- AVIF para fondos/mapa daría otro ~30 % en imágenes a cambio de
  builds más lentos y decodificación más cara en móvil.

## TypeScript + Bun (ts-bun-sv-1)

- Todo el código propio en TypeScript: runtime fiel en `src/expedicion/app-*.ts`
  compilado y minificado con `Bun.build` en prebuild (paralelo), scripts y
  tests en `.ts`, config Astro en `astro.config.ts`. Sin npm: `bun.lock`,
  `packageManager: bun@1.4.4`, Vercel instala/compila con Bun.
- Tests unitarios con `bun test` (datos + secuencia de ataques
  Escarlata/Púrpura en `src/lib/attacks.ts`).
- Ataques: banner «¡X usó Y!», zoom/corte de cámara SV, carga, impacto
  con hitstop y retorno, sobre las coreografías por arquetipo existentes.
  Sin assets del juego: timing/cámara/texto fieles, efectos procedurales.

## Perf-2 (2026-12-13)
- AVIF (effort 1, fallback WebP) mapa LCP: 204→135 KB móvil, 374→242 KB desktop; fondos env 1280 ~140→~95 KB mediana.
- Ficha: preload GLB + fondo AVIF de la especie, sin preload alta del mapa compitiendo.
- Sprites espalda/shiny/vecinas diferidos a idle (antes ~452 KB externos al abrir); FX idle sin forzar a 3 s.
- CSS muerto de fondo 1,1 MB retirado; fallback GLTF minificado.
- GLB ya viajan Brotli en Vercel (Pikachu 190→126 KB); Draco/meshopt exigirían revalidar 151 modelos.
- Techo CWV: home LCP local 0,9 s/CLS 0; ficha limitada por Three r147 + WebGL, medir en dispositivo real/PageSpeed, no 100 fabricado.

## Perf-3 (2026-12-13, tras intentar PageSpeed)
- PageSpeed Insights API sin clave: 429 en home/ficha × móvil/desktop;
  medición con Lighthouse local contra el build (sin compresión del
  servidor local; producción sirve Brotli).
- Bug: `envFor` interno devolvía el fondo original (575 KB) además
  del preload AVIF; ahora devuelve la variante optimizada alineada
  con el preload (1280/1920, AVIF detectado con CSS.supports).
- En ficha directa, mundo + hoja de pines diferidos a 9 s o al
  volver al mapa (antes competían con el héroe 3D).
- Lighthouse local antes→después: home móvil 69→80, home desktop
  98→98, ficha móvil 61→64 (2.673→1.699 KiB, CLS 0,132→0,09),
  ficha desktop 80→70–79 entre ejecuciones (2.684→1.602 KiB).
  Scores ruidosos en VM 1,5 CPU + WebGL software; bytes sólidos.

## Perf-4 (2026-12-13): Draco + Three r180 + CSS partido

Las tres piezas evaluadas por separado y luego juntas, sin
regresión visual/funcional (capturas desktop/móvil home+ficha
comparadas contra la base perf-3 en cada paso):

- **GLB Draco**: los 302 modelos se comprimen en prebuild desde
  la fuente decodificada de `assets-src` (nunca recomprimir: si
  ya declara `KHR_draco_mesh_compression` se omite).
  61,38 -> 27,17 MB crudo; transferencia Brotli 35,93 -> 18,90 MB
  (-47 %). Animación bit-exacta y diff de render 0,002–0,044 en
  la evaluación; los 302 resultantes son byte-idénticos a los
  validados allí. Meshopt descartado: cuantiza posiciones y
  rompe el shader de llama (Moltres/`flameLift`) y el workaround
  Grimer/Muk. Decoder WASM local en `/expedicion/draco/`
  (prefetch en idle desde la home; ~66 KB Brotli la primera
  ficha, inmutable después). URLs de modelo `?v=perf-4` por la
  caché inmutable. Puerta estructural:
  `bun scripts/validate-models.ts` (302/302).
- **Three r147 -> r180 tree-shaken**: `src/expedicion/three-entry.ts`
  (símbolos usados + GLTFLoader + DRACOLoader, global `THREE`)
  compilado con Bun.build a un solo `three.min.js`:
  650 -> 596 KB crudo (three.js + gltf-loader.min.js),
  gzip 164,5 -> 151,0 KB. API adaptada con equivalencia medida:
  `output_fragment` -> `opaque_fragment` (8 sitios), `vUv` ->
  `vMapUv`, luces xπ y puntuales `decay=0` (ambient 0,8π,
  dir 0,28π, key 0,12π·0,74, fill 0,05π·0,69),
  `renderer.outputColorSpace` SRGB, `tex.colorSpace` en
  CanvasTexture de cara/costura, y colores hex con
  `setHex(hex, LinearSRGBColorSpace)` / `getHex(Linear)` en
  captura para píxel idéntico (color de cuerpo <0,6/255 en la
  evaluación). Los viejos `three.js`/`gltf-loader.js`
  vendorizados quedan sin referenciar (el snapshot no borra).
- **CSS partido**: `expedicion.css` sigue siendo la fuente
  única; el prebuild genera `css-shared` + `css-mapa`
  (bloqueante: 66 KB min, Brotli 27,3 -> 13,6 KB) y `css-ficha`
  (async `media=print` -> `all` en home, bloqueante en ficha
  directa), con gate en `openHabitat`/`renderDetail` (timeout
  2,5 s: nunca abre colgado). La unión de reglas es idéntica a
  la fuente; el CSS total crece ~2 KB gzip por la partición.
- **Arreglo necesario descubierto al validar**: el puente de
  globales de app-1 no exponía `ico`/`showToast`, así que app-3
  moría en `sweepLabel()` y el modelo 3D nunca cargaba desde la
  conversión a TypeScript/Bun (PR #5). Expuestos en el puente
  (y `window.shinyOn` como getter vivo: sin él el toggle shiny
  nunca cambiaba el modelo); la ficha vuelve a mostrar el
  modelo GO, regular y shiny, como en la versión validada.
- Presupuesto actualizado: JS hábitat gzip 209,8 -> 196,7 KB,
  CSS bloqueante gzip 33,0 -> 15,4 KB, modelos 61,4 -> 27,2 MB.
  Pikachu GLB: ~190 -> 65 KB crudo (Brotli ~126 -> 55 KB).
