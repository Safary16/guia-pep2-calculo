#!/usr/bin/env python3
"""Sintetiza los MP3 del arcade con Drama3, con un reintento máximo por audio."""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import pathlib
import re
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent
TRANSCRIPTS = ROOT / "transcripciones"
ATTEMPTS = ROOT / "attempts"
NOTES = ROOT / "notas-parciales.md"
KEY_PATH = pathlib.Path.home() / ".safari-vault" / "blablador.key"
BASE = "https://api.blablador.fz-juelich.de/v1"
ENDPOINT = "/audio/speech"
MODEL = "alias-voice-drama3"
VOICE = "default"

NAMES = [
    "repaso_micro_1_sustitucion",
    "repaso_micro_2_por_partes",
    "repaso_micro_3_tfc",
    "repaso_micro_4_definida",
    "repaso_micro_5_areas",
    "mision_1_briefing",
    "mision_2_briefing",
    "mision_3_briefing",
    "mision_4_briefing",
    "mision_5_briefing",
    "liate",
]


def stamp() -> str:
    return dt.datetime.now(dt.timezone.utc).isoformat()


def note(text: str) -> None:
    with NOTES.open("a", encoding="utf-8") as f:
        f.write(text.rstrip() + "\n")


def run(*args: str) -> str:
    return subprocess.run(args, check=True, text=True, capture_output=True).stdout.strip()


def file_description(path: pathlib.Path) -> str:
    return run("file", "-b", str(path))


def probe(path: pathlib.Path) -> dict:
    data = json.loads(run(
        "ffprobe", "-v", "error", "-show_entries",
        "stream=codec_name,codec_type,sample_rate,channels:format=duration,size,bit_rate",
        "-of", "json", str(path),
    ))
    audio = next(s for s in data["streams"] if s.get("codec_type") == "audio")
    data["duration"] = float(data["format"]["duration"])
    data["codec"] = audio["codec_name"]
    data["sample_rate"] = int(audio["sample_rate"])
    data["channels"] = int(audio["channels"])
    return data


def valid_existing(path: pathlib.Path) -> bool:
    if not path.is_file() or path.stat().st_size < 1000:
        return False
    try:
        p = probe(path)
        description = file_description(path).lower()
        return p["codec"] == "mp3" and 30 <= p["duration"] <= 150 and (
            "mpeg" in description or "mp3" in description
        )
    except Exception:
        return False


def extract_text(path: pathlib.Path) -> str:
    marker = "## Texto para síntesis\n"
    raw = path.read_text(encoding="utf-8")
    if marker not in raw:
        raise ValueError(f"Falta marcador de texto en {path}")
    return raw.split(marker, 1)[1].strip()


def word_count(text: str) -> int:
    return len(re.findall(r"\b[\wáéíóúüñÁÉÍÓÚÜÑ]+\b", text, flags=re.UNICODE))


def request_speech(text: str, key: str, output: pathlib.Path, speed: float | None = None) -> str:
    payload = {
        "model": MODEL,
        "voice": VOICE,
        "input": text,
        "response_format": "mp3",
    }
    if speed is not None:
        payload["speed"] = round(speed, 4)
    req = urllib.request.Request(
        BASE + ENDPOINT,
        data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
        headers={
            "Authorization": "Bearer " + key,
            "Content-Type": "application/json",
            "Accept": "audio/mpeg",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=600) as response:
        raw = response.read()
        content_type = response.headers.get("Content-Type", "desconocido")
    if len(raw) < 1000:
        raise ValueError(f"Respuesta demasiado pequeña ({len(raw)} bytes): {raw[:500]!r}")
    output.write_bytes(raw)
    return f"{content_type}; {len(raw)} bytes"


def ensure_mp3(source: pathlib.Path) -> tuple[pathlib.Path, str]:
    """Conserva la salida si ya es MP3; si no, la convierte sin otra llamada al API."""
    p = probe(source)
    original = file_description(source)
    if p["codec"] == "mp3":
        return source, original
    converted = source.with_suffix(".converted.mp3")
    subprocess.run([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(source),
        "-vn", "-codec:a", "libmp3lame", "-q:a", "2", str(converted),
    ], check=True)
    p2 = probe(converted)
    if p2["codec"] != "mp3":
        raise ValueError("La conversión no produjo un stream MP3")
    return converted, original + " -> convertido con ffmpeg/libmp3lame"


def synthesize(name: str, key: str) -> bool:
    final = ROOT / f"{name}.mp3"
    if valid_existing(final):
        p = probe(final)
        print(f"SKIP {name}: MP3 válido, {p['duration']:.3f} s", flush=True)
        return True

    transcript = TRANSCRIPTS / f"{name}.md"
    text = extract_text(transcript)
    words = word_count(text)
    if name.startswith("repaso_micro_") and not 90 <= words <= 150:
        raise ValueError(f"{name}: {words} palabras; el repaso exige 90–150")

    started = stamp()
    errors: list[str] = []
    attempts: list[str] = []
    # Calibración medida con el primer repaso: 131 palabras a velocidad base
    # duraron ~23 s; speed=0.5793 produjo 40 s. Los briefings, más cortos,
    # necesitan más pausa para superar 30 s sin estiramiento posterior.
    if name.startswith("repaso_micro_"):
        speed = 0.55
    elif name.startswith("mision_"):
        speed = 0.30
    elif name == "liate":
        speed = 0.25
    else:
        speed = None
    for attempt in range(1, 3):
        raw_path = ATTEMPTS / f"{name}_attempt{attempt}.audio"
        print(f"POST {name} intento={attempt} palabras={words} speed={speed or 'predeterminada'}", flush=True)
        try:
            response_info = request_speech(text, key, raw_path, speed=speed)
            mp3_path, conversion_info = ensure_mp3(raw_path)
            p = probe(mp3_path)
            duration = p["duration"]
            description = file_description(mp3_path)
            if not ("mpeg" in description.lower() or "mp3" in description.lower()):
                raise ValueError(f"file(1) no reconoce MP3: {description}")
            attempts.append(
                f"intento {attempt}: {response_info}; {conversion_info}; "
                f"duración={duration:.3f} s; códec={p['codec']}; file={description}"
            )
            if not 30 <= duration <= 150:
                if attempt == 1:
                    target = 40.0 if duration < 30 else 135.0
                    # OpenAI: speed<1 alarga; speed>1 acorta.
                    speed = max(0.25, min(4.0, duration / target))
                    errors.append(f"Intento 1 fuera de rango: {duration:.3f} s; reintento con speed={speed:.4f}")
                    continue
                raise ValueError(f"Duración final fuera de 30–150 s: {duration:.3f}")

            if final.exists():
                backup = ATTEMPTS / f"{name}_previous.mp3"
                shutil.copy2(final, backup)
            shutil.copy2(mp3_path, final)
            checked = probe(final)
            digest = hashlib.sha256(final.read_bytes()).hexdigest()
            note(f"""## {name}.mp3 — {stamp()}
- Inicio UTC: {started}
- Estado: **OK** en intento {attempt}/2.
- Voz: `{VOICE}`; modelo: `{MODEL}`.
- Endpoint: `POST {BASE}{ENDPOINT}`; `response_format=mp3`; speed: `{speed if speed is not None else 'predeterminada'}`.
- Transcripción: `transcripciones/{name}.md`; palabras del guion: {words}.
- Duración: **{checked['duration']:.3f} s**; códec: `{checked['codec']}`; muestreo: {checked['sample_rate']} Hz; canales: {checked['channels']}.
- `file(1)`: {file_description(final)}.
- Bytes: {final.stat().st_size}; SHA256: `{digest}`.
- Respuesta/conversión: {' | '.join(attempts)}.
- Observaciones: {' | '.join(errors) if errors else 'sin errores'}.
""")
            print(f"OK {name}: {checked['duration']:.3f} s, {final.stat().st_size} bytes", flush=True)
            return True
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", "replace")[:1200]
            errors.append(f"Intento {attempt}: HTTP {e.code}: {body}")
            print(errors[-1], file=sys.stderr, flush=True)
            # Credenciales/cuota: un reintento idéntico no arregla el proveedor.
            if e.code in (401, 402, 403):
                break
        except Exception as e:
            errors.append(f"Intento {attempt}: {type(e).__name__}: {e}")
            print(errors[-1], file=sys.stderr, flush=True)
        if attempt == 1:
            time.sleep(2)

    note(f"""## {name}.mp3 — ERROR {stamp()}
- Inicio UTC: {started}
- Voz: `{VOICE}`; modelo: `{MODEL}`; endpoint: `POST {BASE}{ENDPOINT}`.
- Transcripción: `transcripciones/{name}.md`; palabras: {words}.
- Estado: **FALLÓ**; no se afirma generación. Máximo dos intentos respetado.
- Detalles: {' | '.join(attempts + errors)}.
""")
    return False


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("names", nargs="*", choices=NAMES, help="Por omisión: todos")
    args = parser.parse_args()
    selected = args.names or NAMES
    ATTEMPTS.mkdir(parents=True, exist_ok=True)
    key = KEY_PATH.read_text(encoding="utf-8").strip()
    failures = []
    for name in selected:
        if not synthesize(name, key):
            failures.append(name)
    print("RESUMEN " + json.dumps({"solicitados": selected, "fallidos": failures}, ensure_ascii=False), flush=True)
    return 1 if failures else 0


if __name__ == "__main__":
    raise SystemExit(main())
