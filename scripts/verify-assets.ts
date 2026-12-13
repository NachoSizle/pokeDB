/** Verifica 151+151 GLB y escena contra docs/assets-manifest.json (sha256). */
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const manifest = JSON.parse(await readFile('docs/assets-manifest.json', 'utf8'));
let bad = 0;
for (const f of manifest.files) {
  try {
    const b = await readFile(f.path);
    const h = createHash('sha256').update(b).digest('hex');
    if (b.length !== f.bytes || h !== f.sha256) { console.error('DIFIERE', f.path); bad++; }
  } catch { console.error('FALTA', f.path); bad++; }
}
const glb = manifest.files.filter((f: {path:string}) => f.path.endsWith('.glb'));
console.log(`${manifest.files.length} archivos, ${glb.length} GLB, ${(manifest.totalBytes / 1048576).toFixed(1)} MiB, errores: ${bad}`);
process.exit(bad ? 1 : 0);
