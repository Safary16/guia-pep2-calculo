#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""resume_audio.py — paralelo ×4 + resumable; completa lo que faltó del tapón 40s."""
import json, os, re, subprocess, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

BASE = "/home/shonores/Proyectos/guia-pep2-calculo/arcade/media/audio"
KEY = open(os.path.expanduser("~/.safari-vault/blablador.key")).read().strip()
URL = "https://api.blablador.fz-juelich.de/v1/audio/speech"
BUENOS = {"mision_1_briefing", "mision_2_briefing"}

def tts(text, path):
    if os.path.exists(path) and os.path.getsize(path) > 2000: return True   # resumible
    body = json.dumps({"model": "alias-voice-drama3", "voice": "default",
                       "input": text, "response_format": "mp3"}).encode()
    req = urllib.request.Request(URL, data=body, headers={
        "Authorization": "Bearer " + KEY, "Content-Type": "application/json"})
    for _ in range(2):
        try:
            with urllib.request.urlopen(req, timeout=120) as r: data = r.read()
            if len(data) > 2000: open(path, "wb").write(data); return True
        except Exception: time.sleep(1)
    return False

def trozar(texto, maxc=120):
    oraciones = [s.strip() for s in re.split(r"(?<=[.!?…])\s+", texto) if s.strip()]
    trozos, actual = [], ""
    for o in oraciones:
        while len(o) > maxc:
            corte = o.rfind(" ", 0, maxc) or maxc
            trozos.append(o[:corte].strip()); o = o[corte:].strip()
        if len(actual) + len(o) + 1 <= maxc: actual = (actual + " " + o).strip()
        else:
            if actual: trozos.append(actual)
            actual = o
    if actual: trozos.append(actual)
    return trozos

def duracion(p):
    out = subprocess.run(["ffprobe","-v","error","-show_entries","format=duration",
                          "-of","csv=p=0",p], capture_output=True, text=True).stdout.strip()
    try: return float(out)
    except Exception: return 0.0

jobs = []   # (texto, path)
stems = {}
for md in sorted(os.listdir(f"{BASE}/transcripciones")):
    stem = md[:-3]
    if stem in BUENOS: continue
    texto = re.sub(r"^#.*$", "", open(f"{BASE}/transcripciones/{md}", encoding="utf-8").read(), flags=re.M).strip()
    tmp = f"{BASE}/attempts/{stem}"; os.makedirs(tmp, exist_ok=True)
    trozos = trozar(texto or open(f"{BASE}/transcripciones/{md}", encoding="utf-8").read())
    stems[stem] = (tmp, trozos)
    for i, t in enumerate(trozos):
        jobs.append((t, f"{tmp}/p{i:02d}.mp3"))

print(f"fragmentos por sintetizar/saltar-resumir: {len(jobs)}")
with ThreadPoolExecutor(max_workers=4) as ex:
    results = list(ex.map(lambda j: tts(*j), jobs))

ok, malos = 0, []
for stem, (tmp, trozos) in stems.items():
    parts = [f"{tmp}/p{i:02d}.mp3" for i in range(len(trozos))]
    if not all(os.path.exists(p) and os.path.getsize(p) > 2000 for p in parts):
        malos.append(stem); print(f"❌ {stem}: fragmentos incompletos"); continue
    lst = f"{tmp}/lista.txt"
    open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
    final = f"{BASE}/{stem}.mp3"
    subprocess.run(["ffmpeg","-y","-f","concat","-safe","0","-i",lst,"-c","copy",final], capture_output=True)
    d = duracion(final)
    if d >= 12 and os.path.getsize(final) > 8000: ok += 1; print(f"✅ {stem}: {len(trozos)} trozos → {d:.1f}s")
    else: malos.append(stem); print(f"❌ {stem}: {d:.1f}s insuficiente")
print(f"\n== RESUMEN FINAL: {ok}/{len(stems)} reconstruidos ==")
print("audios totales buenos:", ok + len(BUENOS), "/ 11")
sys.exit(0 if not malos else 1)
