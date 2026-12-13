/**
 * Copia los 302 GLB validados (regular + shiny, pipeline-20) a
 * public/models/ para el despliegue. Los GLB NO viven en git
 * (~60 MB binarios); en producción se sirven desde CDN o se
 * suben con Git LFS. Nunca regenerar: varios llevan reparaciones
 * horneadas validadas especie a especie.
 *
 * Uso: node scripts/sync-models.mjs <carpeta-con-regular-y-shiny>
 */
import { cp, mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const src = process.argv[2];
if (!src) { console.error('Uso: node scripts/sync-models.mjs <carpeta-con-regular-y-shiny>'); process.exit(1); }
for (const variant of ['regular', 'shiny']) {
  const files = (await readdir(join(src, variant))).filter((f) => f.endsWith('.glb'));
  if (files.length !== 151) throw new Error(`${variant}: esperaba 151 GLB, hay ${files.length}`);
  await mkdir(join('public/models', variant), { recursive: true });
  await cp(join(src, variant), join('public/models', variant), { recursive: true });
  console.log(`${variant}: 151 GLB copiados`);
}
