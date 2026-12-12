# Modelos 3D — Pokémon GO, pipeline-20

Los 151 modelos (regular + shiny = 302 GLB) son los de **Pokémon GO**
(PokeMiners/pogo_assets, `pmXXXX_00_Rig`), convertidos offline a GLB con
texturas embebidas y validados **especie a especie** en la ficha real
(ojos, boca, opacidad en píxel, escala, reposo en placa, shiny real de
los bundles oficiales de Niantic, nunca filtro de color).

## Dónde viven: Git LFS en este repo

Vía elegida: **Git LFS** (`public/models/**/*.glb`,
`public/scene/**/*.{webp,png}`, ver `.gitattributes`). Vercel clona con
LFS y sirve los binarios desde el mismo dominio con
`Cache-Control: immutable` (`vercel.json`) y URL versionada
`?v=pipeline-20`: sin CDN extra, sin CORS, sin coste nuevo y con los
binarios versionados junto al código que los consume.

Son 370 archivos / 74,9 MB: 302 GLB (151 regular + 151 shiny) y la
escena original (19 fondos de hábitat `env-*.webp`, mundo de Kanto,
hierba, FX de ataque y entrenadores). Inventario con sha256 en
`docs/assets-manifest.json`; `node scripts/verify-assets.mjs` lo
comprueba entero.

El conector de Muse solo sube snapshots de texto UTF-8 (sin binarios,
sin LFS, sin releases), así que el push LFS lo hace Nacho en un paso:

```bash
bash scripts/push-assets-lfs.sh pokedb-assets-pipeline-20.tar.gz
```

Alternativas descartadas: release assets (sin herramienta de subida en
el conector y URL con redirección, peor caché), CDN/R2/Vercel Blob
(cuentas sin conectar y coste/operación extra para 75 MB), base64 en
git (infla el repo ~100 MB y ensucia cada clon).

## Reglas que no se rompen

- No regenerar ni reconvertir los GLB: varios llevan reparaciones
  horneadas (p. ej. `shiny/44.glb`, Kabuto opaco, Moltres con llamas).
- El registro por especie vive en `src/data/model-pipeline.json`
  (yaw de retrato 3/4, escala de presentación, reposo en placa).
- Carga diferida solo en ficha, con fallback a artwork oficial.
- Opacidad forzada en materiales del cuerpo; solo llama/gas conservan
  translucidez deliberada.
