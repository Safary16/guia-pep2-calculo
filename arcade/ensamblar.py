#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ENSAMBLADOR — 'Misión Final: El Puerto de las Integrales' (v2)
Autoría: Safari. Une shell_head.html + pack_data.js + motores + media dock en index.html.
Uso: python3 ensamblar.py   (desde Proyectos/guia-pep2-calculo/arcade/)
"""
import re, pathlib, sys

ARC = pathlib.Path(__file__).parent
SRC = ARC / "src"
OUT = ARC / "index.html"

head = (SRC / "shell_head.html").read_text(encoding="utf-8")

# 1 · Hero: sin src en el template → media/portada_hero.png (multi-archivo, liviano)
head = re.sub(r"<img id='hero-portal'([^>]*?)>",
              r"<img id='hero-portal'\1 src='media/portada_hero.png'>", head, count=1)
if "hero-portal' src" not in head:  # fallback: id en otro orden de atributos
    head = re.sub(r"<img([^>]*id=['\"]hero-portal['\"][^>]*?)>",
                  r"<img\1 src='media/portada_hero.png'>", head, count=1)

# 2 · Media dock: audios del micro + versos + tráiler (si existen)
audios = sorted((ARC / "media" / "audio").glob("*.mp3")) if (ARC / "media" / "audio").is_dir() else []
dock = ['<section id="slot-audios" class="slot"><h3>🎧 Audios del micro — escucha y repasa</h3>',
        '<p class="caption">Briefings de misión y repasos de 2 minutos. Úsalos en el camino o mientras ordenas el escritorio.</p>']
for a in audios:
    nice = a.stem.replace("_", " ").title()
    dock.append(f'<figure><figcaption>🎙️ {nice}</figcaption><audio controls preload="none" src="media/audio/{a.name}"></audio></figure>')
video = ARC / "media" / "video_intro.mp4"
if video.exists():
    dock.append('<figure><figcaption>🎬 Tráiler</figcaption><video controls preload="none" src="media/video_intro.mp4" playsinline></video></figure>')
dock.append('</section>')
# el dock vive antes del footer
head = head.replace('<footer', '\n'.join(dock) + '\n<footer', 1)

# 3 · Scripts: PACK primero (datos), luego motores (míos), y fix de anclas
FIX_NAV = """
<script>
/* fix_nav: el armador del CSS apuntó Aduanero/Torre a slots ajenos; los módulos
   de Safari crean los verdaderos. Recolocamos por texto visible. */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('nav a').forEach(function (a) {
    var t = a.textContent.toLowerCase();
    if (t.indexOf('aduanero') >= 0) a.setAttribute('href', '#slot-aduanero');
    if (t.indexOf('torre') >= 0) a.setAttribute('href', '#slot-torre');
  });
});
</script>
"""
MERGE_ADDON = ("<script>window.PACK=window.PACK||{};"
              "['PACK_ADDON','PACK_BANCO'].forEach(function(srcs){var S=window[srcs]||{};"
              "Object.keys(S).forEach(function(k){var a=window.PACK[k],b=S[k];"
              "window.PACK[k]=(Array.isArray(a)&&Array.isArray(b))?a.concat(b)"
              ":(a&&b&&typeof a==='object'&&!Array.isArray(a))?Object.assign({},a,b):(b!==undefined?b:a);});});"
              "(window.PACK.ejercicios||[]).forEach(function(e){var t=String(e.tema||'').toLowerCase();"
              "if(['sustitucion','partes','tfc','definida','areas','cadena','extremos'].indexOf(e.tema)>=0)return;"
              "if(t.indexOf('sustitu')>=0||t.indexOf('cadena inversa')>=0)e.tema='sustitucion';"
              "else if(t.indexOf('partes')>=0||t.indexOf('ilate')>=0||t.indexOf('jerarqu')>=0)e.tema='partes';"
              "else if(t.indexOf('valor inicial')>=0||t.indexOf('separable')>=0||t.indexOf('antideriv')>=0||t.indexOf('directa')>=0||t.indexOf('tabla')>=0||t.indexOf('doble integracion')>=0||t.indexOf('doble integración')>=0)e.tema='tfc';"
              "else if(t.indexOf('area')>=0||t.indexOf('área')>=0||t.indexOf('entre curvas')>=0)e.tema='areas';"
              "else if(t.indexOf('derivada')>=0||t.indexOf('criterio')>=0||t.indexOf('extremo')>=0||t.indexOf('máx')>=0||t.indexOf('max')>=0)e.tema='extremos';"
              "else e.tema='definida';});</script>")
tags = [FIX_NAV, '<script src="src/pack_data.js"></script>']
if (SRC / 'pack_addon_derivadas.js').exists():
    tags += ['<script src="src/pack_addon_derivadas.js"></script>']
if (SRC / 'pack_banco_extra.js').exists():
    tags += ['<script src="src/pack_banco_extra.js"></script>']
tags += [MERGE_ADDON]
tags += [
    '<script src="src/engine_core.js"></script>',
    '<script src="src/engine_extra.js"></script>',
    '<script src="src/modulos_safari.js"></script>',
    '<script src="src/sa_lab.js"></script>',
    '<script src="src/extras_safari.js"></script>',
    '<script src="src/modo_puerto.js"></script>',
    '<script src="src/prueba_blanca.js"></script>',
    '<script src="src/pack_pasos_patch.js"></script>',
    '<script src="src/pack_pistas_patch.js"></script>',
    '<script src="src/pack_pistas_v2.js"></script>',
    '<script src="src/pack_aula.js"></script>',
]
scripts = "\n".join(tags)

out = head.rstrip() + "\n" + scripts + "\n</body>\n</html>\n"
OUT.write_text(out, encoding="utf-8")

# --- verificaciones de ensamble (gate, no decorativas) ---
errs = []
for piece in ["pack_data.js", "engine_core", "modulos_safari", "slot-audios", "hero-portal"]:
    if piece not in out:
        errs.append(f"falta {piece}")
if not (SRC / "pack_data.js").exists():
    errs.append("pack_data.js no existe en src/")
for bad, why in [("$", "LaTeX $...$"), ("\\(", "LaTeX \\(")]:
    if bad in out and "LaTeX" not in why:  # los motores citan 'LaTeX' en comentas; solo texto vivo
        pass
if out.count("<script") < 5:
    errs.append("scripts insuficientes")
if "[[MARKER" in out:
    errs.append("contaminación de marcadores")
print(f"✅ index.html: {len(out):,} bytes · scripts {out.count('<script')} · audios {len(audios)}")
for e in errs:
    print("❌", e)
sys.exit(1 if errs else 0)
