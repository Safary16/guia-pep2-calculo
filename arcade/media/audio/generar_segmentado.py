#!/usr/bin/env python3
"""Recuperación QA: Drama3 por fragmentos, ASR de control y unión local en MP3."""
from __future__ import annotations

import difflib
import hashlib
import json
import pathlib
import re
import shutil
import subprocess
import sys
import time
import unicodedata
import urllib.request

import generar_audios as g

SEG_ROOT = g.ROOT / "segmentos"
SILENCE = SEG_ROOT / "silencio_025s.mp3"


def run(*args: str) -> str:
    return subprocess.run(args, check=True, text=True, capture_output=True).stdout.strip()


def normalize(text: str) -> str:
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    text = text.lower().replace("d v", "dv").replace("d u", "du").replace("d x", "dx").replace("d t", "dt")
    return " ".join(re.findall(r"[a-z0-9]+", text))


def similarity(expected: str, heard: str) -> float:
    return difflib.SequenceMatcher(None, normalize(expected), normalize(heard)).ratio()


def transcribe(path: pathlib.Path, key: str) -> str:
    boundary = "----OpenClawAudioQA7f3c91"
    model = b"faster-whisper-large-v3"
    language = b"es"
    body = bytearray()
    for name, value in (("model", model), ("language", language)):
        body.extend(f"--{boundary}\r\nContent-Disposition: form-data; name=\"{name}\"\r\n\r\n".encode())
        body.extend(value + b"\r\n")
    body.extend(f"--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"{path.name}\"\r\nContent-Type: audio/mpeg\r\n\r\n".encode())
    body.extend(path.read_bytes() + f"\r\n--{boundary}--\r\n".encode())
    req = urllib.request.Request(
        g.BASE + "/audio/transcriptions",
        data=bytes(body),
        headers={
            "Authorization": "Bearer " + key,
            "Content-Type": f"multipart/form-data; boundary={boundary}",
            "Accept": "application/json",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=600) as response:
        data = json.load(response)
    return data.get("text", "").strip()


def words(text: str) -> int:
    return g.word_count(text)


def clauses(text: str) -> list[str]:
    """Fragmentos de hasta ~36 palabras, preferentemente en signos de cierre."""
    sentences = [s.strip() for s in re.split(r"(?<=[.!?])\s+", text.strip()) if s.strip()]
    small: list[str] = []
    for sentence in sentences:
        if words(sentence) <= 36:
            small.append(sentence)
            continue
        pieces = [s.strip() for s in re.split(r"(?<=[:;,])\s+", sentence) if s.strip()]
        current = ""
        for piece in pieces:
            if current and words(current + " " + piece) > 36:
                small.append(current)
                current = piece
            else:
                current = (current + " " + piece).strip()
        if current:
            small.append(current)
    packed: list[str] = []
    current = ""
    for piece in small:
        if current and words(current + " " + piece) > 36:
            packed.append(current)
            current = piece
        else:
            current = (current + " " + piece).strip()
    if current:
        packed.append(current)
    # Una cláusula excepcionalmente larga se divide por palabras sin reescribirla.
    result: list[str] = []
    for piece in packed:
        toks = piece.split()
        while words(piece) > 40:
            result.append(" ".join(toks[:36]))
            toks = toks[36:]
            piece = " ".join(toks)
        if piece:
            result.append(piece)
    return result


def get_segments(name: str, text: str) -> list[str]:
    if name.startswith("mision_"):
        return [p.strip() for p in text.split("\n\n") if p.strip()]
    if name == "liate":
        return [
            "Du-ba, du-ba… du-bá.",
            "Un día vi una vaca vestida de uniforme… y funcionó: u, d v, es igual a u, v, menos la integral de v, d u.",
            "Du-ba, du-ba… La vaca deriva, la grúa integra… y la factura queda en su lugar.",
        ]
    return clauses(text)


def trim_segment(source: pathlib.Path, dest: pathlib.Path) -> None:
    # Recorta silencios de borde; no toca pausas internas de la interpretación.
    filt = (
        "silenceremove=start_periods=1:start_duration=0:start_threshold=-50dB:start_silence=0.08,"
        "areverse,"
        "silenceremove=start_periods=1:start_duration=0.35:start_threshold=-50dB:start_silence=0.12,"
        "areverse"
    )
    subprocess.run([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(source),
        "-af", filt, "-ar", "44100", "-ac", "1", "-codec:a", "libmp3lame", "-q:a", "2", str(dest),
    ], check=True)


def synth_segment(name: str, idx: int, text: str, key: str) -> dict:
    folder = SEG_ROOT / name
    folder.mkdir(parents=True, exist_ok=True)
    (folder / f"{idx:02d}.txt").write_text(text + "\n", encoding="utf-8")
    final = folder / f"{idx:02d}.mp3"
    heard_path = folder / f"{idx:02d}.whisper.txt"
    if final.exists() and heard_path.exists():
        heard = heard_path.read_text(encoding="utf-8").strip()
        score = similarity(text, heard)
        if score >= 0.58 and len(normalize(heard)) >= 0.50 * len(normalize(text)):
            print(f"SKIP segmento {name}/{idx:02d} score={score:.3f}", flush=True)
            return {"segmento": idx, "texto": text, "whisper": heard, "score": score, "intentos": "previo"}
    errors = []
    for attempt in range(1, 3):
        raw = folder / f"{idx:02d}_attempt{attempt}.audio"
        trimmed = folder / f"{idx:02d}_attempt{attempt}.trimmed.mp3"
        heard_attempt = folder / f"{idx:02d}_attempt{attempt}.whisper.txt"
        print(f"POST segmento {name}/{idx:02d} intento={attempt} palabras={words(text)} speed=base", flush=True)
        try:
            g.request_speech(text, key, raw, speed=None)
            trim_segment(raw, trimmed)
            heard = transcribe(trimmed, key)
            heard_attempt.write_text(heard + "\n", encoding="utf-8")
            score = similarity(text, heard)
            length_ok = len(normalize(heard)) >= 0.50 * len(normalize(text))
            print(f"ASR segmento {name}/{idx:02d} score={score:.3f}: {heard}", flush=True)
            if score < 0.58 or not length_ok:
                raise ValueError(f"Contenido incompleto/incoherente (score={score:.3f})")
            shutil.copy2(trimmed, final)
            heard_path.write_text(heard + "\n", encoding="utf-8")
            g.note(f"""### Segmento OK {name}/{idx:02d} — {g.stamp()}
- Voz `{g.VOICE}`, modelo `{g.MODEL}`, endpoint `POST {g.BASE}{g.ENDPOINT}`, velocidad predeterminada.
- Intento de segmento {attempt}/2; score ASR={score:.3f}; archivo `{final.relative_to(g.ROOT)}`.
- Texto: {text}
- Whisper: {heard}
""")
            return {"segmento": idx, "texto": text, "whisper": heard, "score": score, "intentos": attempt}
        except Exception as e:
            errors.append(f"intento {attempt}: {type(e).__name__}: {e}")
            print(errors[-1], file=sys.stderr, flush=True)
            if attempt == 1:
                time.sleep(2)
    g.note(f"""### Segmento ERROR {name}/{idx:02d} — {g.stamp()}
- Velocidad predeterminada; no se aceptó el fragmento. {' | '.join(errors)}
- Texto: {text}
""")
    raise RuntimeError(f"Segmento irrecuperable {name}/{idx:02d}: {' | '.join(errors)}")


def atempo_filter(ratio: float) -> str:
    vals = []
    while ratio < 0.5:
        vals.append(0.5)
        ratio /= 0.5
    while ratio > 2.0:
        vals.append(2.0)
        ratio /= 2.0
    vals.append(ratio)
    return ",".join(f"atempo={v:.8f}" for v in vals)


def join_segments(name: str, segments: list[str], full_text: str, key: str) -> dict:
    folder = SEG_ROOT / name
    concat = folder / "concat.txt"
    lines = []
    for idx in range(1, len(segments) + 1):
        lines.append(f"file '{(folder / f'{idx:02d}.mp3').as_posix()}'")
        if idx < len(segments):
            lines.append(f"file '{SILENCE.as_posix()}'")
    concat.write_text("\n".join(lines) + "\n", encoding="utf-8")
    joined = folder / "unido.mp3"
    subprocess.run([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0",
        "-i", str(concat), "-ar", "44100", "-ac", "1", "-codec:a", "libmp3lame", "-q:a", "2", str(joined),
    ], check=True)
    p = g.probe(joined)
    duration = p["duration"]
    target = None
    if name == "liate":
        if not 30 <= duration <= 45:
            target = 40.0
    elif duration < 30:
        target = 40.0
    elif duration > 150:
        target = 135.0
    adjusted = folder / "final.mp3"
    if target:
        ratio = duration / target
        print(f"ATEMPO {name}: {duration:.3f}s -> {target:.3f}s ({ratio:.4f})", flush=True)
        subprocess.run([
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(joined),
            "-af", atempo_filter(ratio), "-ar", "44100", "-ac", "1",
            "-codec:a", "libmp3lame", "-q:a", "2", str(adjusted),
        ], check=True)
    else:
        shutil.copy2(joined, adjusted)

    final = g.ROOT / f"{name}.mp3"
    if final.exists():
        shutil.copy2(final, g.ATTEMPTS / f"{name}_antes_recuperacion_segmentada.mp3")
    shutil.copy2(adjusted, final)
    p = g.probe(final)
    duration = p["duration"]
    description = g.file_description(final)
    if p["codec"] != "mp3" or not ("mpeg" in description.lower() or "mp3" in description.lower()):
        raise RuntimeError(f"{name}: salida final no es MP3 real")
    if name == "liate" and not 30 <= duration <= 45:
        raise RuntimeError(f"liate: duración especial inválida {duration}")
    if not 30 <= duration <= 150:
        raise RuntimeError(f"{name}: duración inválida {duration}")

    heard = transcribe(final, key)
    (folder / "final.whisper.txt").write_text(heard + "\n", encoding="utf-8")
    score = similarity(full_text, heard)
    # El ASR de fórmulas introduce variantes; el umbral detecta truncamientos, no exige identidad ortográfica.
    complete = score >= 0.58 and len(normalize(heard)) >= 0.55 * len(normalize(full_text))
    record = {
        "archivo": final.name,
        "duracion_segundos": round(duration, 3),
        "codec": p["codec"],
        "sample_rate": p["sample_rate"],
        "canales": p["channels"],
        "file": description,
        "bytes": final.stat().st_size,
        "sha256": hashlib.sha256(final.read_bytes()).hexdigest(),
        "segmentos": len(segments),
        "whisper_score": round(score, 4),
        "contenido_completo_qa": complete,
        "whisper": heard,
        "voz": g.VOICE,
        "modelo": g.MODEL,
        "endpoint": f"POST {g.BASE}{g.ENDPOINT}",
        "velocidad_api": "predeterminada",
        "ajuste_local": f"atempo a {target}s" if target else "ninguno",
    }
    (folder / "verificacion.json").write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    g.note(f"""## {name}.mp3 — RECUPERACIÓN SEGMENTADA {'OK' if complete else 'REVISAR'} {g.stamp()}
- Estado previo: invalidado por transcripción Whisper (texto truncado o incoherente); los `OK` anteriores solo certificaban envoltorio/duración.
- Voz: `{g.VOICE}`; modelo: `{g.MODEL}`; endpoint: `POST {g.BASE}{g.ENDPOINT}`; velocidad API predeterminada.
- Producción: {len(segments)} segmentos; cada segmento admitió un reintento; unión y ajuste local con FFmpeg. Ajuste final: {record['ajuste_local']}.
- Duración final: **{duration:.3f} s**; códec `{p['codec']}`; {p['sample_rate']} Hz; {p['channels']} canal(es).
- `file(1)`: {description}.
- Bytes: {final.stat().st_size}; SHA256: `{record['sha256']}`.
- QA de contenido: score global={score:.3f}; completo={complete}. Transcripción íntegra de control: `segmentos/{name}/final.whisper.txt`.
- Whisper final: {heard}
""")
    print(f"{'OK' if complete else 'REVISAR'} {name}: {duration:.3f}s score={score:.3f}", flush=True)
    return record


def main() -> int:
    SEG_ROOT.mkdir(parents=True, exist_ok=True)
    if not SILENCE.exists():
        subprocess.run([
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi",
            "-i", "anullsrc=r=44100:cl=mono", "-t", "0.25", "-codec:a", "libmp3lame", "-q:a", "2", str(SILENCE),
        ], check=True)
    key = g.KEY_PATH.read_text(encoding="utf-8").strip()
    selected = sys.argv[1:] or g.NAMES
    records = []
    failures = []
    for name in selected:
        try:
            full_text = g.extract_text(g.TRANSCRIPTS / f"{name}.md")
            segments = get_segments(name, full_text)
            print(f"== {name}: {len(segments)} segmentos ==", flush=True)
            segment_records = [synth_segment(name, i, text, key) for i, text in enumerate(segments, 1)]
            (SEG_ROOT / name / "segmentos-verificacion.json").write_text(
                json.dumps(segment_records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
            )
            records.append(join_segments(name, segments, full_text, key))
        except Exception as e:
            failures.append({"archivo": name, "error": f"{type(e).__name__}: {e}"})
            print(f"ERROR {name}: {failures[-1]['error']}", file=sys.stderr, flush=True)
    summary = {"audios": records, "fallos": failures}
    (g.ROOT / "verificacion.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("RESUMEN " + json.dumps({"ok": len(records), "fallos": failures}, ensure_ascii=False), flush=True)
    return 1 if failures or any(not r["contenido_completo_qa"] for r in records) else 0


if __name__ == "__main__":
    raise SystemExit(main())
