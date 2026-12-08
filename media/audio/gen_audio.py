#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""gen_audio.py — Audios Drama3 por FRAGMENTOS (vence el tapón de ~40 s).
Autoría: Safari. Lee transcripciones/*.md, parte en trozos ≤120 car., TTS c/u,
concatena con ffmpeg y verifica duración. Salta los 2 audios ya buenos.
"""
import json, os, re, subprocess, sys, time, urllib.request

BASE = "/home/shonores/Proyectos/guia-pep2-calculo/arcade/media/audio"
KEY = open(os.path.expanduser("~/.safari-vault/blablador.key")).read().strip()
URL = "https://api.blablador.fz-juelich.de/v1/audio/speech"
BUENOS = {"mision_1_briefing", "mision_2_briefing"}   # no se tocan
MIN_S = 12   # duración mínima razonable por audio final

def tts(text, path):
    body = json.dumps({"model": "alias-voice-drama3", "voice": "default",
                       "input": text, "response_format": "mp3"}).encode()
    req = urllib.request.Request(URL, data=body, headers={
        "Authorization": "Bearer " + KEY, "Content-Type": "application/json"})
    for intento in (1, 2):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                data = r.read()
            if len(data) > 2000:                      # >2 KB = audio real, no error
                open(path, "wb").write(data)
                return True
        except Exception as e:
            print(f"   ! tts intento {intento}: {e}")
        time.sleep(2)
    return False

def trozar(texto, maxc=120):
    oraciones = [s.strip() for s in re.split(r"(?<=[.!?…])\s+", texto) if s.strip()]
    trozos, actual = [], ""
    for o in oraciones:
        while len(o) > maxc:                          # oración larga: corto por comas/espacios
            corte = o.rfind(" ", 0, maxc) or maxc
            trozos.append(o[:corte].strip()); o = o[corte:].strip()
        if len(actual) + len(o) + 1 <= maxc:
            actual = (actual + " " + o).strip()
        else:
            if actual: trozos.append(actual)
            actual = o
    if actual: trozos.append(actual)
    return trozos

def duracion(p):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "csv=p=0", p], capture_output=True, text=True).stdout.strip()
    try: return float(out)
    except Exception: return 0.0

ok, fallidos = 0, []
tareas = sorted(f for f in os.listdir(f"{BASE}/transcripciones") if f.endswith(".md"))
os.makedirs(f"{BASE}/attempts", exist_ok=True)
for md in tareas:
    stem = md[:-3]
    if stem in BUENOS:
        print(f"✅ {stem}: ya bueno, se respeta"); ok += 1; continue
    final = f"{BASE}/{stem}.mp3"
    if os.path.exists(final):                         # el diagnóstico malo → a attempts
        os.replace(final, f"{BASE}/attempts/{stem}_mal_previo.mp3")
    texto = open(f"{BASE}/transcripciones/{md}", encoding="utf-8").read().strip()
    texto = re.sub(r"^#.*$", "", texto, flags=re.M).strip() or texto
    trozos = trozar(texto)
    parts, tmp = [], f"{BASE}/attempts/{stem}"
    os.makedirs(tmp, exist_ok=True)
    buenos = True
    for i, t in enumerate(trozos):
        pp = f"{tmp}/p{i:02d}.mp3"
        if not tts(t, pp):
            buenos = False; break
        parts.append(pp)
    if not buenos:
        fallidos.append(stem); print(f"❌ {stem}: fragmento falló"); continue
    lst = f"{tmp}/lista.txt"
    with open(lst, "w") as fh:
        fh.write("".join(f"file '{p}'\n" for p in parts))
    subprocess.run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", lst,
                    "-c", "copy", final], capture_output=True)
    d = duracion(final)
    if d >= MIN_S and os.path.getsize(final) > 8000:
        ok += 1
        print(f"✅ {stem}: {len(trozos)} trozos → {d:.1f}s")
    else:
        fallidos.append(stem)
        print(f"❌ {stem}: {d:.1f}s / {os.path.getsize(final)}B (insuficiente)")

print(f"\n== RESULTADO: {ok}/{len(tareas)} audios OK ==")
if fallidos: print("fallidos:", fallidos)
sys.exit(0 if not fallidos else 1)
