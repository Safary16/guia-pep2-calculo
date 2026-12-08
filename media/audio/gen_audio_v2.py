#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""gen_audio_v2.py — audios HUMANOS: limpia metadata+glifos, pausas 450ms, loudnorm.
Autoría: Safari. Curación del 'dubá': los guiones .md se leían CRUDOS (¡incluida la
metadata 'Fuente… barra…'!) y 'du dv' se hablaba hueco. Aquí: CLEAN → TTS → aire.
Reconstruye los 9 audios regenerables (respeta mision_1/mision_2_briefing).
"""
import json, os, re, shutil, subprocess, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

BASE = "/home/shonores/Proyectos/guia-pep2-calculo/arcade/media/audio"
KEY = open(os.path.expanduser("~/.safari-vault/blablador.key")).read().strip()
URL = "https://api.blablador.fz-juelich.de/v1/audio/speech"
BUENOS = {"mision_1_briefing", "mision_2_briefing"}

MATH2VOZ = [
    (r"∫\s*\(\s*a\s*→\s*b\s*\)\s*", "la integral desde a hasta b de "),
    (r"∫\s*\(\s*([^)]*?)→([^)]*?)\)\s*", r"la integral desde \1 hasta \2 de "),
    (r"∫", "la integral de "),
    (r"\bd\s*x\b", "diferencial de x"), (r"\bd\s*t\b", "diferencial de t"),
    (r"\bd\s*u\b", "diferencial de u"), (r"\bd\s*v\b", "diferencial de v"),
    (r"\bu\s+diferencial de v\b", "u diferencial de v"),
    (r"\bg′|g'", "g prima"), (r"\bf′|f'", "f prima"), (r"\bA′|A'", "a de x prima"),
    (r"√", "raíz de "), (r"≤", " menor o igual que "), (r"≥", " mayor o igual que "),
    (r"±", " mas o menos "), (r"→", " tiende a "), (r"∞", " infinito"),
    (r"½", "un medio"), (r"¼", "un cuarto"), (r"¾", "tres cuartos"),
    (r"π", "pi"), (r"Δ", "delta "), (r"₂", " dos"), (r"ⁿ⁺¹", " a la n más uno"),
    (r"²", " al cuadrado"), (r"³", " al cubo"),
    (r"\bF\(b\)\s*[−-]\s*F\(a\)", "F de b menos F de a"),
    (r"\bu\s*[·x*]\s*v\b", "u por v"), (r"\buv\b", "u por v"), (r"\bdu\b", "diferencial de u"),
    (r"\bdv\b", "diferencial de v"),
    (r"f\(x\)", "f de x"), (r"A\(x\)", "a de x"), (r"[()\[\]{}]", " "),
    (r"\s*[−–]\s*", " menos "),
    (r"\s+", " "),
]

def a_voz(texto):
    t = texto
    for pat, rep in MATH2VOZ: t = re.sub(pat, rep, t)
    return re.sub(r"\s+", " ", t).strip()

def limpiar_md(texto):
    lineas = []
    for ln in texto.splitlines():
        s = ln.strip()
        # basura de metadatos que Drama3 se comió vivo: '- Fuente', '- Archivo', '- Interpretación'…
        if re.match(r"^[-#>*\s]*\*?\*?(Fuente|fuente|Archivo|Interpretaci[oó]n|Tema \d|Guion|Borrador|Texto para s[ií]ntesis|T[ií]tulo|Nota)", s): continue
        if "`" in s or re.search(r"\.(md|mp3|py)\b", s): continue     # rutas y filenames jamás se hablan
        s = re.sub(r"[*#_>`]", "", s)                                  # markdown ruidoso
        s = re.sub(r"^[-•]\s*", "", s)                                 # bullets → habla corrida
        if s: lineas.append(s)
    resp = a_voz(" ".join(lineas))
    ors = re.split(r"(?<=[.!?])\s+", resp)
    out, prev = [], None
    for o in ors:
        if o and o != prev: out.append(o); prev = o
    return " ".join(out)

def tts(texto, path):
    if os.path.exists(path) and os.path.getsize(path) > 2000: return True
    body = json.dumps({"model": "alias-voice-drama3", "voice": "default",
                       "input": texto, "response_format": "mp3"}).encode()
    req = urllib.request.Request(URL, data=body, headers={
        "Authorization": "Bearer " + KEY, "Content-Type": "application/json"})
    for _ in (1, 2):
        try:
            with urllib.request.urlopen(req, timeout=120) as r: data = r.read()
            if len(data) > 2000: open(path, "wb").write(data); return True
        except Exception: time.sleep(1)
    return False

def trozos(texto, maxc=120):
    oraciones = [s.strip() for s in re.split(r"(?<=[.!?…])\s+", texto) if s.strip()]
    out, cur = [], ""
    for o in oraciones:
        while len(o) > maxc:
            c = o.rfind(" ", 0, maxc) or maxc; out.append(o[:c].strip()); o = o[c:].strip()
        if len(cur) + len(o) + 1 <= maxc: cur = (cur + " " + o).strip()
        else:
            if cur: out.append(cur)
            cur = o
    if cur: out.append(cur)
    return out

def duracion(p):
    out = subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p],
                         capture_output=True, text=True).stdout.strip()
    try: return float(out)
    except Exception: return 0.0

# 0 · aire (silencios) + limpieza de previos
aire = f"{BASE}/attempts/_aire_450ms.mp3"
subprocess.run(["ffmpeg","-y","-f","lavfi","-i","anullsrc=r=44100:cl=mono","-t","0.45","-q:a","9",aire], capture_output=True)

ok, malos = 0, []
FILTRO = set(sys.argv[1:])
for md in sorted(os.listdir(f"{BASE}/transcripciones")):
    stem = md[:-3]
    if stem in BUENOS: continue
    if FILTRO and stem not in FILTRO: continue
    texto = limpiar_md(open(f"{BASE}/transcripciones/{md}", encoding="utf-8").read())
    ts = trozos(texto)
    tmp = f"{BASE}/attempts/{stem}"; shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
    with ThreadPoolExecutor(max_workers=4) as ex:
        list(ex.map(lambda i_t: tts(i_t[1], f"{tmp}/p{i_t[0]:02d}.mp3"), list(enumerate(ts))))
    parts = [f"{tmp}/p{i:02d}.mp3" for i in range(len(ts))]
    if not all(os.path.exists(p) and os.path.getsize(p) > 2000 for p in parts):
        malos.append(stem); print(f"❌ {stem}: fragmentos incompletos"); continue
    # lista con AIRE 450 ms entre trozos
    lst = f"{tmp}/lista.txt"
    with open(lst, "w") as fh:
        for i, p in enumerate(parts):
            fh.write(f"file '{p}'\n")
            if i < len(parts) - 1: fh.write(f"file '{aire}'\n")
    crudo = f"{tmp}/crudo.mp3"
    subprocess.run(["ffmpeg","-y","-f","concat","-safe","0","-i",lst,"-c","copy",crudo], capture_output=True)
    final = f"{BASE}/{stem}.mp3"
    # loudnorm: volumen parejo entre audios (quita el 'cambia la voz al cambiar de trozo')
    subprocess.run(["ffmpeg","-y","-i",crudo,"-af","loudnorm=I=-16:TP=-1.5:LRA=11","-ar","44100",final], capture_output=True)
    d = duracion(final)
    if d >= 12: ok += 1; print(f"✅ {stem}: {len(ts)} trozos + aire → {d:.1f}s NORMALIZADO")
    else: malos.append(stem); print(f"❌ {stem}: {d:.1f}s")

print(f"\n== AUDIO V2: {ok}/9 reconstruidos ==")
sys.exit(0 if not malos else 1)
