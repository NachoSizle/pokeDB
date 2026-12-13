/**
 * Validación estructural de los 302 GLB servidos (perf-4):
 * cada regular/shiny declara KHR_draco_mesh_compression, tiene
 * mallas y materiales, y su JSON es parseable. La equivalencia
 * geométrica/animación/render se validó en la evaluación Draco
 * (animación bit-exacta, diff de píxel 0,002–0,044); este script
 * es la puerta rápida tras cada prebuild: `bun scripts/validate-models.ts`.
 */
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
let bad = 0;
let total = 0;
for (const kind of ['regular', 'shiny']) {
  for (let id = 1; id <= 151; id++) {
    const path = join(root, 'public/models', kind, `${id}.glb`);
    const buf = readFileSync(path);
    total += buf.length;
    const fail = (why: string): void => {
      console.error(`✗ ${kind}/${id}.glb: ${why}`);
      bad++;
    };
    if (buf.toString('ascii', 0, 4) !== 'glTF') { fail('sin cabecera glTF'); continue; }
    const jsonLen = buf.readUInt32LE(12);
    let json: {
      extensionsUsed?: string[];
      extensionsRequired?: string[];
      meshes?: unknown[];
      materials?: unknown[];
      animations?: unknown[];
    };
    try {
      json = JSON.parse(buf.toString('utf8', 20, 20 + jsonLen));
    } catch {
      fail('JSON no parseable');
      continue;
    }
    if (!json.extensionsRequired?.includes('KHR_draco_mesh_compression')) fail('sin Draco requerido');
    if (!json.meshes?.length) fail('sin mallas');
    if (!json.materials?.length) fail('sin materiales');
    if (statSync(path).size < 1024) fail('sospechosamente pequeño');
  }
}
console.log(`GLB: 302 comprobados, ${(total / 1048576).toFixed(1)} MB, errores: ${bad}`);
process.exit(bad ? 1 : 0);
