#!/usr/bin/env bash
# DEPLOY — v2 raíz, v1 al archivo. Rollback: git.
# Uso: bash deploy.sh   (desde Proyectos/guia-pep2-calculo/)
set -euo pipefail
cd "$(dirname "$0")"

echo "== 1 · Ensamble v2 =="
(cd arcade && python3 ensamblar.py)

echo "== 2 · v1 → v1.html (una sola vez, preservar lo publicado) =="
if [ ! -f v1.html ]; then
  git show HEAD:index.html > v1.html
  echo "   v1.html creado desde git HEAD"
else
  echo "   v1.html ya existe, se respeta"
fi

echo "== 3 · v2 → raíz =="
cp arcade/index.html index.html
rm -rf src media
cp -r arcade/src src
cp -r arcade/media media
# garbage de build/media que no debe publicarse
rm -rf media/attempts media/notas-parciales.md media/audio/attempts 2>/dev/null || true

echo "== 4 · Verificación de huella =="
for f in index.html v1.html src/pack_data.js src/engine_core.js src/modulos_safari.js media/portada_hero.png; do
  [ -f "$f" ] && echo "   ✓ $f" || { echo "   ✗ FALTA $f"; exit 1; }
done
grep -q "v1.html" index.html && echo "   ✓ enlace a archivo v1 presente"

echo "== 5 · git =="
git add -A
git commit -m "v2: Misión Final — El Puerto de las Integrales (motor de diagnóstico, aduanero, lab, media Blablador)" || echo "   (nada que commitear)"
git push origin HEAD
git push origin HEAD:main   # Pages sirve desde main
echo "== LISTO: publica en ~1-3 min en safary16.github.io/guia-pep2-calculo =="
