/**
 * Presupuesto de rendimiento: falla si el peso inicial crece.
 * La home solo carga app-1 (mapa) + CSS shared/mapa; Three
 * r180 (three.min.js con GLTF+DRACO), app-2/app-3 y el CSS de
 * ficha son lazy/async y nunca bloquean la home. Techos tras
 * perf-4 (ver docs/PERFORMANCE.md) con un pequeño margen.
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const dist = new URL('../dist/', import.meta.url).pathname;
const BUDGETS = {
  homeJsGzip: 60_000, // app-1.min.js
  habitatJsGzip: 210_000, // three.min (r180+GLTF+DRACO) + app-2.min + app-3.min (lazy)
  cssBlockingGzip: 20_000, // css-shared + css-mapa (ficha async en home)
  cssTotalGzip: 40_000, // shared+mapa+ficha
  modelsTotal: 30_000_000, // 302 GLB Draco
  homeHtml: 60_000, // incluye markup SSR + loader inline
  mapMobile: 260_000, // kanto-world-2048.webp (LCP móvil)
  mapDesktop: 460_000, // kanto-world-2992.webp (LCP desktop)
  pinSheet: 700_000, // 151 sprites en 1 imagen
};

async function size(rel: string): Promise<number> {
  return stat(join(dist, rel)).then((s) => s.size).catch(() => 0);
}
async function gzipSize(rel: string): Promise<number> {
  return readFile(join(dist, rel)).then((b) => gzipSync(b).length).catch(() => 0);
}
async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p));
    else out.push(p);
  }
  return out;
}

const cssBlockingGzip =
  (await gzipSize('expedicion/css-shared.css')) + (await gzipSize('expedicion/css-mapa.css'));
const cssTotalGzip = cssBlockingGzip + (await gzipSize('expedicion/css-ficha.css'));
let modelsTotal = 0;
for (const kind of ['regular', 'shiny']) {
  for (let id = 1; id <= 151; id++) modelsTotal += await size(`models/${kind}/${id}.glb`);
}

const home = await readFile(join(dist, 'index.html'), 'utf8');
const ficha = await readFile(join(dist, 'pokemon/25/index.html'), 'utf8');
const habitatJs =
  (await gzipSize('expedicion/three.min.js')) +
  (await gzipSize('expedicion/app-2.min.js')) +
  (await gzipSize('expedicion/app-3.min.js'));

const checks: [string, number, number][] = [
  ['JS home (app-1.min) gzip', await gzipSize('expedicion/app-1.min.js'), BUDGETS.homeJsGzip],
  ['JS hábitat lazy gzip', habitatJs, BUDGETS.habitatJsGzip],
  ['CSS bloqueante gzip (shared+mapa)', cssBlockingGzip, BUDGETS.cssBlockingGzip],
  ['CSS total gzip', cssTotalGzip, BUDGETS.cssTotalGzip],
  ['Modelos 302 GLB Draco', modelsTotal, BUDGETS.modelsTotal],
  ['HTML home', Buffer.byteLength(home), BUDGETS.homeHtml],
  ['Mapa LCP móvil', await size('scene/opt/kanto-world-2048.webp'), BUDGETS.mapMobile],
  ['Mapa LCP desktop', await size('scene/opt/kanto-world-2992.webp'), BUDGETS.mapDesktop],
  ['Hoja de sprites pines', await size('scene/opt/pin-sprites.webp'), BUDGETS.pinSheet],
];
let failed = false;
for (const [name, value, budget] of checks) {
  const ok = value > 0 && value <= budget;
  if (!ok) failed = true;
  console.log(`${ok ? '✓' : '✗'} ${name}: ${(value / 1024).toFixed(1)} KB / ${(budget / 1024).toFixed(0)} KB`);
}
// La home no debe cargar el hábitat 3D; la ficha sí, en paralelo.
if (/expedicion\/(three|gltf-loader|app-2|app-3)/.test(home.replace(/prefetchHabitat|HABITAT[\s\S]*?\];/, '')) &&
    /<script[^>]+src="\/expedicion\/(three|gltf-loader|app-2|app-3)/.test(home)) {
  console.error('✗ La home carga scripts de hábitat: deben ser lazy.');
  failed = true;
} else {
  console.log('✓ Home sin Three/app-2/app-3 (lazy al volar)');
}
if (!/<script[^>]+src="\/expedicion\/three\.min\.js/.test(ficha)) {
  console.error('✗ La ficha no carga Three.js en paralelo.');
  failed = true;
}
if (/fonts\.googleapis|fonts\.gstatic/.test(home)) {
  console.error('✗ Fuentes externas: deben ser auto-hospedadas.');
  failed = true;
}
const files = await walk(dist);
const fichas = files.filter((f) => /pokemon\/\d+\/index\.html$/.test(f)).length;
console.log(`Fichas prerenderizadas: ${fichas}/151`);
if (fichas !== 151) failed = true;
process.exit(failed ? 1 : 0);
