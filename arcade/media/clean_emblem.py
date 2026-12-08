#!/usr/bin/env python3
"""Remove the API's bottom attribution strip and deliver exact 512x514 PNG."""
import pathlib
import shutil
import sys
from PIL import Image

root = pathlib.Path(__file__).resolve().parent
name = sys.argv[1]
path = root / name
raw = root / "attempts" / (path.stem + "_raw.png")
raw.parent.mkdir(exist_ok=True)
if not raw.exists():
    shutil.copy2(path, raw)
im = Image.open(raw).convert("RGB")
if im.size != (512, 512):
    raise SystemExit(f"Unexpected source size: {im.size}")
# The provider overlays its attribution at x=308..501, y=484..496.
# Rebuild only the bottom 34 pixels using the clean background at left;
# the centered badge ends well above this area.
cut = 478
background = im.crop((0, cut, 280, 512)).resize((512, 512 - cut), Image.Resampling.BICUBIC)
im.paste(background, (0, cut))
out = Image.new("RGB", (512, 514), "#0b1220")
out.paste(im, (0, 1))
out.save(path, format="PNG")
with Image.open(path) as check:
    check.verify()
with (root / "notas-parciales.md").open("a", encoding="utf-8") as f:
    f.write(f"- QA y entrega: composición revisada con `view_image`; se retiró la franja de atribución automática del proveedor usando fondo limpio de la propia imagen (y=478..511). El API devolvió 512x512 aunque se solicitó 512x514; se añadió 1 px de fondo #0b1220 arriba y abajo. PNG final verificado: 512x514. Original en `attempts/{raw.name}`.\n\n")
print(f"CLEANED {path} 512x514")
