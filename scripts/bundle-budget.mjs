/**
 * Presupuesto de bundle: falla si el JS inicial crece sin control.
 * Three.js es un chunk lazy de ficha y tiene su propio techo;
 * nunca debe aparecer referenciado desde la home.
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const dist = new URL('../dist/', import.meta.url).pathname;
const BUDGETS = { initialJsGzip: 90_000, threeGzip: 260_000, homeHtml: 160_000 };

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p)); else out.push(p);
  }
  return out;
}
const files = await walk(dist);
const js = files.filter((f) => f.endsWith('.js'));
let initial = 0, three = 0;
for (const f of js) {
  const gz = gzipSync(await readFile(f)).length;
  console.log(`${f.replace(dist, '')}  gzip ${(gz / 1024).toFixed(1)} KB`);
  if (/three/.test(f)) three += gz; else initial += gz;
}
const home = await readFile(join(dist, 'index.html'), 'utf8');
const checks = [
  ['JS inicial (sin Three) gzip', initial, BUDGETS.initialJsGzip],
  ['Three.js lazy gzip', three, BUDGETS.threeGzip],
  ['HTML home', Buffer.byteLength(home), BUDGETS.homeHtml],
];
let failed = false;
for (const [name, value, budget] of checks) {
  const ok = value <= budget;
  if (!ok) failed = true;
  console.log(`${ok ? '✓' : '✗'} ${name}: ${(value / 1024).toFixed(1)} KB / ${(budget / 1024).toFixed(0)} KB`);
}
if (/three/i.test(home)) { console.error('✗ La home referencia Three.js: debe ser solo de ficha.'); failed = true; }
const fichas = files.filter((f) => /pokemon\/\d+\/index\.html$/.test(f)).length;
console.log(`Fichas prerenderizadas: ${fichas}/151`);
if (fichas !== 151) failed = true;
process.exit(failed ? 1 : 0);
