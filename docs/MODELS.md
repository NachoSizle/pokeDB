# Modelos 3D — Pokémon GO, pipeline-20

Los 151 modelos (regular + shiny = 302 GLB) son los de **Pokémon GO**
(PokeMiners/pogo_assets, `pmXXXX_00_Rig`), convertidos offline a GLB con
texturas embebidas y validados **especie a especie** en la ficha real
(ojos, boca, opacidad en píxel, escala, reposo en placa, shiny real de
los bundles oficiales de Niantic, nunca filtro de color).

## Por qué no están en git

Son ~60 MB de binarios. En git serían lentos de clonar y el conector de
subida solo admite snapshots UTF-8. Estrategia:

1. **Producción:** servirlos desde CDN o desde `public/models/` del
   despliegue, con `Cache-Control: immutable` (ya en `vercel.json`) y
   URL versionada `?v=pipeline-20`.
2. **Alternativa:** Git LFS (`git lfs track "public/models/**/*.glb"`).
3. **Local:** `node scripts/sync-models.mjs <carpeta>` copia y verifica
   que hay 151 + 151 GLB antes de desplegar.
4. Configura `PUBLIC_MODEL_BASE_URL` si viven en otro dominio.

## Reglas que no se rompen

- No regenerar ni reconvertir los GLB: varios llevan reparaciones
  horneadas (p. ej. `shiny/44.glb`, Kabuto opaco, Moltres con llamas).
- El registro por especie vive en `src/data/model-pipeline.json`
  (yaw de retrato 3/4, escala de presentación, reposo en placa).
- Carga diferida solo en ficha, con fallback a artwork oficial.
- Opacidad forzada en materiales del cuerpo; solo llama/gas conservan
  translucidez deliberada.
