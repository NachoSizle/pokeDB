/**
 * Optimización de assets en prebuild (sin cambiar el diseño):
 *  1. Minifica el JS fiel (app-1/2/3 + GLTFLoader) con terser.
 *     Los nombres globales NO se manglan (mangle.toplevel=false por
 *     defecto): DATA, selectPokemon, HabStage… siguen siendo los
 *     mismos; solo se quitan comentarios/espacios y se acortan
 *     locales dentro de cada IIFE.
 *  2. Genera variantes WebP responsive de los fondos (mundo de
 *     Kanto y entornos de hábitat) y del artwork fiel en
 *     public/scene/opt/. Los originales quedan intactos.
 *  3. Compone la hoja de sprites de los pines del mapa (151
 *     sprites de PokeAPI en 1 sola imagen) para no pedir 151
 *     PNG externos en la home.
 * Todo es regenerable: si la salida existe y es más nueva que la
 * fuente se omite (FORCE_OPTIMIZE=1 para rehacer).
 */
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const pub = join(root, 'public');
const optDir = join(pub, 'scene/opt');
mkdirSync(optDir, { recursive: true });
const force = !!process.env.FORCE_OPTIMIZE;
const fresh = (src: string, out: string): boolean =>
  !force && existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs;
const kb = (n: number): string => `${(n / 1024).toFixed(0)} KB`;

/* ---------- 1. TS fiel compilado+minificado con Bun ---------- */
const jobs: Promise<void>[] = [];
for (const name of ['app-1', 'app-2', 'app-3']) {
  const src = join(root, `src/expedicion/${name}.ts`);
  const out = join(pub, `expedicion/${name}.min.js`);
  if (fresh(src, out)) continue;
  jobs.push((async () => {
    const res = await Bun.build({ entrypoints: [src], target: 'browser', format: 'iife', minify: { whitespace: true, identifiers: true, syntax: true } });
    if (!res.success) throw new Error(res.logs.map(String).join('\n'));
    const code = await res.outputs[0]!.text();
    writeFileSync(out, code);
    console.log(`[opt] ${name}.ts -> ${name}.min.js ${kb(code.length)}`);
  })());
}
{
  const src = join(pub, 'expedicion/gltf-loader.js');
  const out = join(pub, 'expedicion/gltf-loader.min.js');
  if (!fresh(src, out)) jobs.push((async () => {
    const res = await Bun.build({ entrypoints: [src], target: 'browser', format: 'iife', minify: true });
    if (!res.success) throw new Error(res.logs.map(String).join('\n'));
    writeFileSync(out, await res.outputs[0]!.text());
  })());
}
await Promise.all(jobs);

/* ---------- 2. Fondos responsive ---------- */
async function variant(src: string, outName: string, width: number, quality: number): Promise<void> {
  const out = join(optDir, outName);
  if (fresh(src, out)) return;
  const meta = await sharp(src).metadata();
  const w = Math.min(width, meta.width ?? width);
  await sharp(src)
    .resize({ width: w })
    .webp({ quality, effort: 4 })
    .toFile(out);
  console.log(`[opt] ${basename(src)} -> opt/${outName} ${kb(statSync(out).size)}`);
}

async function variantAvif(src: string, outName: string, width: number, quality: number): Promise<void> {
  const out = join(optDir, outName);
  if (fresh(src, out)) return;
  const meta = await sharp(src).metadata();
  const w = Math.min(width, meta.width ?? width);
  await sharp(src).resize({ width: w }).avif({ quality, effort: 1 }).toFile(out);
  console.log(`[opt] ${basename(src)} -> opt/${outName} ${kb(statSync(out).size)}`);
}

// Mundo extendido de Kanto: es el LCP de la home.
const world = join(pub, 'scene/kanto-world.webp');
await variant(world, 'kanto-world-2048.webp', 2048, 80);
await variant(world, 'kanto-world-2992.webp', 2992, 82);
await variantAvif(world, 'kanto-world-2048.avif', 2048, 55);
await variantAvif(world, 'kanto-world-2992.avif', 2992, 57);

// Entornos de hábitat (fondo de ficha) + fondo fiel de pradera.
const envs = readdirSync(join(pub, 'scene')).filter((f) => /^env-.*\.webp$/.test(f));
await Promise.all(envs.flatMap((f) => {
  const stem = f.replace(/\.webp$/, '');
  return [variant(join(pub, 'scene', f), `${stem}-1280.webp`, 1280, 80),
          variant(join(pub, 'scene', f), `${stem}-1920.webp`, 1920, 82),
          variantAvif(join(pub, 'scene', f), `${stem}-1280.avif`, 1280, 55),
          variantAvif(join(pub, 'scene', f), `${stem}-1920.avif`, 1920, 57)];
}));
await variant(
  join(pub, 'scene/faithful/bd47570cb0282927.webp'),
  'bd47570cb0282927-1280.webp', 1280, 80,
);
await variant(
  join(pub, 'scene/faithful/bd47570cb0282927.webp'),
  'bd47570cb0282927-1920.webp', 1920, 82,
);

// Artwork fiel PNG (475px) -> WebP: misma imagen, ~1/4 de peso.
for (const f of readdirSync(join(pub, 'scene/faithful')).filter((f) => f.endsWith('.png'))) {
  const out = join(optDir, f.replace(/\.png$/, '.webp'));
  const src = join(pub, 'scene/faithful', f);
  if (fresh(src, out)) continue;
  await sharp(src).webp({ quality: 92, alphaQuality: 100, effort: 4 }).toFile(out);
  console.log(`[opt] ${f} ${kb(statSync(src).size)} -> opt/${basename(out)} ${kb(statSync(out).size)}`);
}

/* ---------- 3. Hoja de sprites de pines (151 en 1 petición) ---------- */
const sheetOut = join(optDir, 'pin-sprites-v2.webp');
if (force || !existsSync(sheetOut)) {
  const COLS = 13, CELL = 96, ROWS = Math.ceil(151 / COLS);
  const tiles: {input: Buffer; left: number; top: number}[] = [];
  for (let id = 1; id <= 151; id++) {
    const url = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
    let buf: Buffer | null = null;
    for (let attempt = 0; attempt < 3 && !buf; attempt++) {
      try {
        const r = await fetch(url);
        if (r.ok) buf = Buffer.from(await r.arrayBuffer());
      } catch { /* reintento */ }
      if (!buf) await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
    if (!buf) throw new Error(`[opt] no se pudo descargar el sprite ${id}`);
    tiles.push({
      input: await sharp(buf).resize(CELL, CELL, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer(),
      left: ((id - 1) % COLS) * CELL,
      top: Math.floor((id - 1) / COLS) * CELL,
    });
  }
  await sharp({
    create: { width: COLS * CELL, height: ROWS * CELL, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite(tiles)
    .webp({ quality: 92, alphaQuality: 100, effort: 4 })
    .toFile(sheetOut);
  console.log(`[opt] pin-sprites-v2.webp (151 sprites) ${kb(statSync(sheetOut).size)}`);
}
console.log('[opt] listo');
