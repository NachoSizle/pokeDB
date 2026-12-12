#!/usr/bin/env bash
# Sube los binarios validados (302 GLB pipeline-20 + escena original)
# a la rama del PR vía Git LFS. Es el único paso que necesita tus
# credenciales de GitHub: el conector de Muse solo admite texto UTF-8.
#
# Uso, desde la raíz de tu clon de pokeDB en la rama del PR:
#   bash scripts/push-assets-lfs.sh /ruta/al/archivo/pokedb-assets-pipeline-20.tar.gz
# Sin argumento, usa los public/models y public/scene ya presentes.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
command -v git-lfs >/dev/null || { echo "Instala Git LFS: https://git-lfs.com"; exit 1; }
git lfs install
if [ "${1:-}" != "" ]; then tar -xzf "$1"; fi
node scripts/verify-assets.mjs
git add .gitattributes public/models public/scene
git commit -m "assets: 302 GLB GO pipeline-20 + escena original (Git LFS)"
git push origin HEAD
echo "OK: binarios en LFS. Vercel los servirá con caché inmutable (vercel.json)."
