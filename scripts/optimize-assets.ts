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
  // Three r180 tree-shaken + GLTFLoader + DRACOLoader (perf-4).
  const src = join(root, 'src/expedicion/three-entry.ts');
  const out = join(pub, 'expedicion/three.min.js');
  if (!fresh(src, out)) jobs.push((async () => {
    const res = await Bun.build({ entrypoints: [src], target: 'browser', format: 'iife', minify: true });
    if (!res.success) throw new Error(res.logs.map(String).join('\n'));
    const code = await res.outputs[0]!.text();
    writeFileSync(out, code);
    console.log(`[opt] three-entry.ts -> three.min.js ${kb(code.length)}`);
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

/* ---------- 4. CSS partido por vista (perf-4) ----------
 * expedicion.css sigue siendo la fuente única; en prebuild se
 * parte en shared+mapa (bloqueante en home, ~66 KB min) y ficha
 * (async en home, bloqueante en /pokemon/<id>/). Clasificación
 * por clase del selector: solo-ficha -> ficha, solo-mapa -> mapa,
 * resto/mixto -> shared. Los @keyframes van a la partición que
 * los referencia (shared si varias). La unión de reglas es
 * idéntica a la fuente; el orden dentro de cada partición se
 * conserva. Gate en ExpedicionApp: openHabitat espera el CSS de
 * ficha (con timeout) para no abrir sin estilos. */
{
  const cssSrc = join(root, 'src/styles/expedicion.css');
  const outs = ['shared', 'mapa', 'ficha'].map((p) => join(pub, `expedicion/css-${p}.css`));
  if (!outs.every((o) => fresh(cssSrc, o))) {
    const postcss = (await import('postcss')).default;
    const { transformSync } = await import('esbuild');
    const { readFileSync } = await import('node:fs');
    const css = readFileSync(cssSrc, 'utf8');
    const FICHA = /^(hab-|habitat-view|hab-open|poke-|deck-|battle-|capture-|model-|ml-|cam-|sweep|sweeping|detail|evo-|combat-|statbar-|move-|moves-|mv-|eff-|def-|res-|panel-(resumen|combate|defensa|linaje|label)|scale-|size-|trainer|stage-|demo-stage|sprite-panel|dex-strip|scene-|meta-chips|delta-chip|role-badge|tab-ico|sheet-|fx-in|swap-|enter-|attacking|anim-mode|analysis|big-stat|hp-|avg-tick|seg-(weak|res|imm|neu)|a-(label|side)|footprints|shiny$|p-(leaf|petal|bubble|ember|snow|spark|wisp|crystal|pollen)$|in-team|cat-key|hab-3d|hab-attack-fx|poke-back-btn|poke-anim-btn)/;
    const MAPA = /^(map-|m-map-|m-tool-|atlas-|compass-|city-|pin-|zone-|grass-|radar-|pokeradar|sonar|stamp|journal-|config-|lens|filter-|team-(slot|slots|sprite|name|meta|art|main)|dock|console|mod-|log-|fieldlog|visited-|prog-|route-line|hide-(zones|clouds|route)|has-filter|flying|shiny-patch|city-layer|map-route|drawer-config|journal-line)/;
    const classify = (sel: string): string => {
      const toks = [...sel.matchAll(/[.#]([a-zA-Z0-9_-]+)/g)].map((m) => m[1]!);
      const f = toks.some((t) => FICHA.test(t)), m = toks.some((t) => MAPA.test(t));
      if (f && !m) return 'ficha'; if (m && !f) return 'mapa'; return 'shared';
    };
    const splitList = (sel: string): string[] => {
      const out: string[] = []; let d = 0, cur = '';
      for (const ch of sel) {
        if (ch === '(' || ch === '[') d++; if (ch === ')' || ch === ']') d--;
        if (ch === ',' && d === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
      }
      if (cur.trim()) out.push(cur.trim());
      return out;
    };
    const rootNode = postcss.parse(css);
    const animUse = new Map<string, Set<string>>();
    rootNode.walkRules((r) => {
      if (r.parent?.type === 'atrule' && /keyframes/.test((r.parent as { name: string }).name)) return;
      const parts = [...new Set(splitList(r.selector).map(classify))];
      r.walkDecls((d) => {
        if (/^(animation|animation-name)$/.test(d.prop)) {
          for (const w of d.value.split(/[\s,]+/)) {
            if (/^[a-zA-Z][\w-]*$/.test(w)) {
              if (!animUse.has(w)) animUse.set(w, new Set());
              parts.forEach((p) => animUse.get(w)!.add(p));
            }
          }
        }
      });
    });
    const kfPart = (name: string): string => {
      const s = animUse.get(name);
      return !s || s.size !== 1 ? 'shared' : [...s][0]!;
    };
    const buckets: Record<string, [string, string][]> = { shared: [], mapa: [], ficha: [] };
    const emit = (node: import('postcss').ChildNode, media: string): void => {
      if (node.type === 'comment') return;
      if (node.type === 'atrule' && /keyframes/.test(node.name)) {
        buckets[kfPart(node.params.trim())]!.push([media, node.toString()]);
        return;
      }
      if (node.type === 'atrule') {
        const m = `@${node.name} ${node.params}`;
        for (const child of node.nodes || []) emit(child, media ? `${media}|${m}` : m);
        return;
      }
      if (node.type === 'rule') {
        const byPart: Record<string, string[]> = {};
        for (const sel of splitList(node.selector)) (byPart[classify(sel)] ??= []).push(sel);
        const decls = (node.nodes || []).filter((n) => n.type === 'decl').map((n) => n.toString()).join(';');
        for (const [p, sels] of Object.entries(byPart)) buckets[p]!.push([media, `${sels.join(',')}{${decls}}`]);
        return;
      }
      buckets.shared!.push([media, node.toString()]);
    };
    for (const node of rootNode.nodes) emit(node, '');
    const render = (list: [string, string][]): string => {
      let out = '', i = 0;
      while (i < list.length) {
        const m = list[i]![0]; let chunk = '';
        while (i < list.length && list[i]![0] === m) { chunk += `${list[i]![1]}\n`; i++; }
        if (!m) out += chunk;
        else {
          const parts = m.split('|');
          out += parts.map((p) => `${p}{`).join('') + chunk + '}'.repeat(parts.length) + '\n';
        }
      }
      return out;
    };
    for (const p of ['shared', 'mapa', 'ficha']) {
      const min = transformSync(render(buckets[p]!), { loader: 'css', minify: true }).code;
      writeFileSync(join(pub, `expedicion/css-${p}.css`), min);
      console.log(`[opt] css-${p}.css ${kb(min.length)}`);
    }
  }
}

/* ---------- 5. GLB Draco + decoder (perf-4) ----------
 * Los 302 GLB (regular+shiny) se comprimen con Draco en prebuild
 * desde la fuente decodificada de assets-src (61,4 -> 27,2 MB
 * crudo; transferencia Brotli -47 %). Meshopt se descartó en la
 * evaluación: cuantiza posiciones y rompe el shader de llama.
 * Idempotente: si el GLB ya declara KHR_draco_mesh_compression
 * no se recomprime (para rehacer desde fuente:
 * FORCE_ASSETS_DECODE=1). El decoder WASM se copia a
 * public/expedicion/draco/ y se prefetch en idle. */
{
  const { copyFileSync, readFileSync: readSync } = await import('node:fs');
  const dracoDir = join(pub, 'expedicion/draco');
  mkdirSync(dracoDir, { recursive: true });
  for (const f of ['draco_wasm_wrapper.js', 'draco_decoder.wasm', 'draco_decoder.js']) {
    const src = join(root, 'node_modules/three/examples/jsm/libs/draco/gltf', f);
    const out = join(dracoDir, f);
    if (!fresh(src, out)) copyFileSync(src, out);
  }
  const isDraco = (path: string): boolean => {
    const buf = readSync(path);
    if (buf.length < 20 || buf.toString('ascii', 0, 4) !== 'glTF') return false;
    const jsonLen = buf.readUInt32LE(12);
    const json = buf.toString('utf8', 20, 20 + jsonLen);
    return json.includes('KHR_draco_mesh_compression');
  };
  const pending: string[] = [];
  let totalBefore = 0;
  for (const kind of ['regular', 'shiny']) {
    for (let id = 1; id <= 151; id++) {
      const path = join(pub, 'models', kind, `${id}.glb`);
      totalBefore += statSync(path).size;
      if (!isDraco(path)) pending.push(path);
    }
  }
  if (pending.length > 0) {
    const { NodeIO } = await import('@gltf-transform/core');
    const { KHRDracoMeshCompression } = await import('@gltf-transform/extensions');
    const { draco } = await import('@gltf-transform/functions');
    // draco3dgltf no publica tipos.
    // @ts-expect-error sin tipos
    const draco3d = (await import('draco3dgltf')).default;
    const encoder = await draco3d.createEncoderModule();
    const decoder = await draco3d.createDecoderModule();
    const makeIO = () => new NodeIO()
      .registerExtensions([KHRDracoMeshCompression])
      .registerDependencies({ 'draco3d.encoder': encoder, 'draco3d.decoder': decoder });
    let done = 0;
    const queue = [...pending];
    const worker = async (): Promise<void> => {
      const io = makeIO();
      for (let path = queue.shift(); path; path = queue.shift()) {
        const doc = await io.read(path);
        await doc.transform(draco({}));
        await io.write(path, doc);
        if (++done % 50 === 0) console.log(`[opt] draco ${done}/${pending.length}`);
      }
    };
    const t0 = Date.now();
    await Promise.all(Array.from({ length: 6 }, worker));
    let totalAfter = 0;
    for (const kind of ['regular', 'shiny']) {
      for (let id = 1; id <= 151; id++) totalAfter += statSync(join(pub, 'models', kind, `${id}.glb`)).size;
    }
    console.log(`[opt] draco ${pending.length} GLB: ${(totalBefore / 1048576).toFixed(1)} -> ${(totalAfter / 1048576).toFixed(1)} MB en ${((Date.now() - t0) / 1000).toFixed(1)}s`);
  } else {
    console.log(`[opt] draco: 302 GLB ya comprimidos (${(totalBefore / 1048576).toFixed(1)} MB)`);
  }
}

console.log('[opt] listo');
