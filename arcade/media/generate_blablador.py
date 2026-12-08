#!/usr/bin/env python3
"""Generate one verified PNG through Blablador's OpenAI-compatible image API."""
import argparse
import base64
import datetime as dt
import hashlib
import io
import json
import pathlib
import sys
import time
import urllib.error
import urllib.request

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent
KEY_PATH = pathlib.Path.home() / ".safari-vault" / "blablador.key"
BASE = "https://api.blablador.fz-juelich.de/v1"


def request_json(path, payload, key, timeout=600):
    req = urllib.request.Request(
        BASE + path,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": "Bearer " + key,
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=timeout) as response:
        return response.status, json.load(response)


def note(text):
    with (ROOT / "notas-parciales.md").open("a", encoding="utf-8") as f:
        f.write(text.rstrip() + "\n")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("output")
    p.add_argument("size")
    p.add_argument("prompt")
    p.add_argument("--model", default="alias-flux2")
    args = p.parse_args()
    key = KEY_PATH.read_text(encoding="utf-8").strip()
    output = ROOT / args.output
    started = dt.datetime.now(dt.timezone.utc).isoformat()
    models = [args.model] + ([] if args.model == "alias-image" else ["alias-image"])
    errors = []
    for model in models:
        payload = {
            "model": model,
            "prompt": args.prompt,
            "size": args.size,
            "n": 1,
            "response_format": "b64_json",
        }
        try:
            print(f"POST /images/generations model={model} size={args.size}", flush=True)
            status, data = request_json("/images/generations", payload, key)
            item = data["data"][0]
            if item.get("b64_json"):
                raw = base64.b64decode(item["b64_json"])
            elif item.get("url"):
                req = urllib.request.Request(
                    item["url"], headers={"Authorization": "Bearer " + key}
                )
                with urllib.request.urlopen(req, timeout=180) as response:
                    raw = response.read()
            else:
                raise ValueError("Response has neither b64_json nor url: " + str(data)[:500])
            image = Image.open(io.BytesIO(raw))
            image.load()
            source_format = image.format
            source_size = image.size
            if image.mode not in ("RGB", "RGBA"):
                image = image.convert("RGB")
            # Always write an actual PNG, regardless of source encoding.
            image.save(output, format="PNG")
            with Image.open(output) as check:
                check.verify()
            with Image.open(output) as check:
                final_size = check.size
            digest = hashlib.sha256(output.read_bytes()).hexdigest()
            stamp = dt.datetime.now(dt.timezone.utc).isoformat()
            note(f"""## {args.output} — {stamp}
- Inicio UTC: {started}
- Modelo: `{model}`
- Endpoint: `POST {BASE}/images/generations`
- Size solicitado: `{args.size}`; dimensiones origen: `{source_size[0]}x{source_size[1]}`; dimensiones PNG: `{final_size[0]}x{final_size[1]}`
- Formato origen: `{source_format}`; bytes PNG: `{output.stat().st_size}`; SHA256: `{digest}`
- Resultado: OK, PNG decodificado y verificado con Pillow.
- Prompt: {args.prompt}
""")
            print(f"SAVED {output} {final_size[0]}x{final_size[1]} {output.stat().st_size} bytes", flush=True)
            return 0
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", "replace")[:1200]
            errors.append(f"{model}: HTTP {e.code}: {body}")
            print(errors[-1], file=sys.stderr, flush=True)
        except Exception as e:
            errors.append(f"{model}: {type(e).__name__}: {e}")
            print(errors[-1], file=sys.stderr, flush=True)
    note(f"""## {args.output} — ERROR {dt.datetime.now(dt.timezone.utc).isoformat()}
- Endpoint: `POST {BASE}/images/generations`
- Size solicitado: `{args.size}`
- Resultado: FALLÓ; no se afirma generación.
- Errores: {chr(10).join(errors)}
- Prompt: {args.prompt}
""")
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
