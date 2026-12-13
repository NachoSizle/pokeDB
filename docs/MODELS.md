# Modelos 3D — Pokémon GO, pipeline-20

Los 151 modelos (regular + shiny = 302 GLB) son los de **Pokémon GO**
(PokeMiners/pogo_assets, `pmXXXX_00_Rig`), convertidos offline a GLB con
texturas embebidas y validados **especie a especie** en la ficha real
(ojos, boca, opacidad en píxel, escala, reposo en placa, shiny real de
los bundles oficiales de Niantic, nunca filtro de color).

## Dónde viven: base64 troceado en el repo, decodificado en prebuild

Vía real usada: el paquete `pokedb-assets-pipeline-20.tar.gz`
(46.972.277 bytes, sha256
`58a06aebe8e6baf56d444a5e0922b0a920eb2029eea3d8727afc450990d28a5a`)
viaja como base64 en 18 trozos UTF-8 en `assets-src/`
(`pipeline-20.tar.gz.b64.part01`…`part18`, ~3,6 MB cada uno (el MCP rechaza cuerpos >~10 MB con 413)).
`scripts/decode-assets.mjs` corre en `prebuild`: concatena, verifica
el sha256 del paquete, extrae solo las rutas del manifiesto bajo
`public/models/` y `public/scene/` y verifica tamaño y sha256 de
cada archivo antes de escribirlo. La salida está en `.gitignore`.

Son 370 archivos / 74,9 MB: 302 GLB (151 regular + 151 shiny) y la
escena original (19 fondos de hábitat `env-*.webp`, mundo de Kanto,
hierba, FX de ataque y entrenadores). Inventario con sha256 en
`docs/assets-manifest.json`; `node scripts/verify-assets.mjs` lo
comprueba entero. Vercel sirve los binarios del mismo dominio con
`Cache-Control: immutable` (`vercel.json`) y URL versionada
`?v=perf-4`: sin CDN extra, sin CORS. En prebuild los 302 GLB se comprimen con Draco desde la fuente (61,4 -> 27,2 MB); el manifiesto sha256 sigue describiendo la fuente sin comprimir.

Por qué no Git LFS: la subida disponible (conector GitHub de Muse)
solo admite snapshots UTF-8 de hasta 16 MiB, sin binarios, sin LFS y
sin releases, y no hay credenciales git/LFS en el entorno. El base64
troceado es la vía durable que sí se puede subir y desplegar hoy;
infla el repo ~63 MB de texto. Si en el futuro hay push git directo,
migrar a LFS o a un CDN es borrar `assets-src/` y el `prebuild`.

## Reglas que no se rompen

- No regenerar ni reconvertir los GLB: varios llevan reparaciones
  horneadas (p. ej. `shiny/44.glb`, Kabuto opaco, Moltres con llamas).
- El registro por especie vive en `src/data/model-pipeline.json`
  (yaw de retrato 3/4, escala de presentación, reposo en placa).
- Carga diferida solo en ficha, con fallback a artwork oficial.
- Opacidad forzada en materiales del cuerpo; solo llama/gas conservan
  translucidez deliberada.
