// Decodifica los assets binarios versionados en assets-src/ (base64 troceado)
// a public/models/ y public/scene/. Se ejecuta en `prebuild`, así Vercel
// sirve el 3D y los fondos originales sin Git LFS ni CDN externo.
// Verifica sha256 del paquete y de cada archivo contra el manifiesto.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { gunzipSync } from 'node:zlib';

const root = process.cwd();
const EXPECTED_TAR_SHA256 =
  '58a06aebe8e6baf56d444a5e0922b0a920eb2029eea3d8727afc450990d28a5a';
const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

const manifest = JSON.parse(
  readFileSync(join(root, 'docs/assets-manifest.json'), 'utf8'),
);
const expected = new Map(manifest.files.map((f) => [f.path, f]));

// Si ya están decodificados y verifican, no repetir trabajo (dev local).
const alreadyOk = [...expected.keys()].every((p) => existsSync(join(root, p)));
if (alreadyOk && !process.env.FORCE_ASSETS_DECODE) {
  console.log(`[assets] ${expected.size} archivos ya presentes, omito decodificación`);
  process.exit(0);
}

const parts = readdirSync(join(root, 'assets-src'))
  .filter((n) => n.endsWith('.b64') || n.includes('.b64.part'))
  .sort();
if (parts.length === 0) throw new Error('[assets] sin trozos en assets-src/');
const b64 = parts
  .map((n) => readFileSync(join(root, 'assets-src', n), 'utf8'))
  .join('')
  .replace(/\s+/g, '');
const tarGz = Buffer.from(b64, 'base64');
if (sha256(tarGz) !== EXPECTED_TAR_SHA256) {
  throw new Error('[assets] sha256 del paquete no coincide, abortando');
}
const tar = gunzipSync(tarGz);

// Parser tar (ustar + pax path + GNU longname), sin dependencias.
function parseTar(buf) {
  const files = new Map();
  let off = 0;
  let longName = null;
  let paxPath = null;
  const str = (a, b) => buf.toString('utf8', a, b).replace(/\0.*$/, '');
  while (off + 512 <= buf.length) {
    const name = str(off, off + 100);
    if (!name) break;
    const size = parseInt(str(off + 124, off + 136).trim() || '0', 8);
    const type = String.fromCharCode(buf[off + 156] || 48);
    const prefix = str(off + 345, off + 500);
    const data = buf.subarray(off + 512, off + 512 + size);
    off += 512 + Math.ceil(size / 512) * 512;
    if (type === 'L') { longName = data.toString('utf8').replace(/\0.*$/, ''); continue; }
    if (type === 'x' || type === 'g') {
      const m = data.toString('utf8').match(/\d+ path=([^\n]+)\n/);
      if (m) paxPath = m[1];
      continue;
    }
    const path = paxPath || longName || (prefix ? `${prefix}/${name}` : name);
    longName = null; paxPath = null;
    if (type === '0' || type === '\0' || type === '') files.set(path, Buffer.from(data));
  }
  return files;
}

const files = parseTar(tar);
let written = 0;
for (const [path, meta] of expected) {
  // Solo rutas del manifiesto bajo public/models|scene: nada fuera de ahí.
  if (!/^public\/(models|scene)\//.test(path) || path.includes('..')) {
    throw new Error(`[assets] ruta no permitida en manifiesto: ${path}`);
  }
  const data = files.get(path);
  if (!data) throw new Error(`[assets] falta en el paquete: ${path}`);
  if (data.length !== meta.bytes || sha256(data) !== meta.sha256) {
    throw new Error(`[assets] hash/tamaño no coincide: ${path}`);
  }
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), data);
  written++;
}
console.log(`[assets] ${written} archivos decodificados y verificados (pipeline-20)`);
