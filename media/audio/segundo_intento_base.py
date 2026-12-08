#!/usr/bin/env python3
"""Segundo y último intento completo, sin speed; FFmpeg solo ajusta tiempos."""
import hashlib
import json
import pathlib
import shutil
import subprocess
import sys

import generar_audios as g
from generar_segmentado import transcribe, similarity, normalize, atempo_filter

NAMES = [
    "repaso_micro_2_por_partes", "repaso_micro_3_tfc",
    "repaso_micro_4_definida", "repaso_micro_5_areas",
    "mision_1_briefing", "mision_2_briefing", "mision_3_briefing",
    "mision_4_briefing", "mision_5_briefing",
]


def run_ffmpeg(source: pathlib.Path, dest: pathlib.Path, target: float | None = None):
    duration = g.probe(source)["duration"]
    filters = (
        "silenceremove=start_periods=1:start_duration=0:start_threshold=-50dB:start_silence=0.08,"
        "areverse,"
        "silenceremove=start_periods=1:start_duration=0.5:start_threshold=-50dB:start_silence=0.12,"
        "areverse"
    )
    trimmed = source.with_suffix(".trimmed.mp3")
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(source),
                    "-af", filters, "-ar", "44100", "-ac", "1", "-codec:a", "libmp3lame", "-q:a", "2", str(trimmed)], check=True)
    duration = g.probe(trimmed)["duration"]
    if name == "liate":
        target = None if 30 <= duration <= 45 else 40.0
    else:
        target = None if 30 <= duration <= 150 else (40.0 if duration < 30 else 135.0)
    if target:
        ratio = duration / target
        subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(trimmed),
                        "-af", atempo_filter(ratio), "-ar", "44100", "-ac", "1",
                        "-codec:a", "libmp3lame", "-q:a", "2", str(dest)], check=True)
    else:
        shutil.copy2(trimmed, dest)


key = g.KEY_PATH.read_text(encoding="utf-8").strip()
records = []
for name in NAMES:
    try:
        final = g.ROOT / f"{name}.mp3"
        raw = g.ATTEMPTS / f"{name}_attempt2.audio"
        if not raw.exists():
            print(f"POST {name} SEGUNDO intento speed=base", flush=True)
            text = g.extract_text(g.TRANSCRIPTS / f"{name}.md")
            g.request_speech(text, key, raw, speed=None)
        else:
            print(f"Reutilizando respuesta ya guardada: {raw.name}", flush=True)
        mp3, conversion = g.ensure_mp3(raw)
        adjusted = g.ATTEMPTS / f"{name}_attempt2_ffmpeg.mp3"
        run_ffmpeg(mp3, adjusted)
        if final.exists():
            shutil.copy2(final, g.ATTEMPTS / f"{name}_attempt1_final_invalido.mp3")
        shutil.copy2(adjusted, final)
        heard = transcribe(final, key)
        text = g.extract_text(g.TRANSCRIPTS / f"{name}.md")
        (g.ATTEMPTS / f"{name}_attempt2_control-transcripcion.txt").write_text(heard + "\n", encoding="utf-8")
        score = similarity(text, heard)
        length_ratio = len(normalize(heard)) / max(1, len(normalize(text)))
        complete = score >= 0.58 and length_ratio >= 0.65
        p = g.probe(final)
        record = {
            "archivo": final.name, "duracion": round(p["duration"], 3), "score": round(score, 4),
            "length_ratio": round(length_ratio, 4), "contenido_completo_qa": complete,
            "whisper": heard, "file": g.file_description(final), "bytes": final.stat().st_size,
            "sha256": hashlib.sha256(final.read_bytes()).hexdigest(), "intento": 2, "speed": "base",
        }
        records.append(record)
        g.note(f"""## {name}.mp3 — SEGUNDO INTENTO BASE {'OK CONTENIDO' if complete else 'BLOQUEADO CONTENIDO'} {g.stamp()}
- Voz `{g.VOICE}`; endpoint `POST {g.BASE}{g.ENDPOINT}`; modelo `{g.MODEL}`; velocidad API predeterminada.
- Este fue el segundo y último intento completo del audio. No hubo segmentación ni tercera generación.
- FFmpeg: recorte de silencios de borde y, solo si era necesario, `atempo` para el rango de duración.
- Duración: **{p['duration']:.3f} s**; códec `{p['codec']}`; file: {record['file']}; bytes {record['bytes']}; SHA256 `{record['sha256']}`.
- QA Whisper: score={score:.3f}; proporción de longitud={length_ratio:.3f}; contenido completo={complete}.
- Whisper: {heard}
""")
        print(f"{'OK' if complete else 'BLOQUEADO'} {name}: {p['duration']:.3f}s score={score:.3f} len={length_ratio:.3f}", flush=True)
    except Exception as e:
        records.append({"archivo": name, "error": f"{type(e).__name__}: {e}", "contenido_completo_qa": False})
        print(f"ERROR {name}: {e}", file=sys.stderr, flush=True)

(g.ROOT / "verificacion-segundos.json").write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print("RESUMEN " + json.dumps([{k: r.get(k) for k in ("archivo", "duracion", "score", "contenido_completo_qa", "error") if k in r} for r in records], ensure_ascii=False), flush=True)
