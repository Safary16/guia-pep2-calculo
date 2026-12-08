#!/usr/bin/env python3
"""Generate a short MP4 using the discovered multipart /v1/videos/sync API."""
import base64
import datetime as dt
import json
import pathlib
import urllib.error
import urllib.request
import uuid

ROOT = pathlib.Path(__file__).resolve().parent
URL = "https://api.blablador.fz-juelich.de/v1/videos/sync"
key = (pathlib.Path.home() / ".safari-vault" / "blablador.key").read_text().strip()
prompt = (
    "Single continuous 6-second cinematic shot, very slow smooth camera dolly forward "
    "across a container seaport at amber sunset. Towering gantry crane masts and tension "
    "cables form one enormous elegant integral-sign curve above a container ship. "
    "Containers in amber and aqua, reflective calm water, atmospheric haze, subtle natural "
    "motion in water and clouds, no scene cuts, no people, no text, no letters, no logos, "
    "no captions, no graphic overlay."
)
fields = {"model": "alias-video", "prompt": prompt, "duration": "6"}
boundary = "----OpenClaw" + uuid.uuid4().hex
chunks = []
for name, value in fields.items():
    chunks.extend([
        f"--{boundary}\r\n".encode(),
        f'Content-Disposition: form-data; name="{name}"\r\n\r\n'.encode(),
        value.encode(), b"\r\n",
    ])
chunks.append(f"--{boundary}--\r\n".encode())
body = b"".join(chunks)
req = urllib.request.Request(
    URL, data=body, method="POST",
    headers={
        "Authorization": "Bearer " + key,
        "Content-Type": "multipart/form-data; boundary=" + boundary,
        "Accept": "video/mp4, application/json",
    },
)
result = ""
try:
    print("POST /v1/videos/sync multipart model=alias-video duration=6", flush=True)
    with urllib.request.urlopen(req, timeout=1200) as response:
        raw = response.read()
        status = response.status
        ctype = response.headers.get("Content-Type", "")
        headers = dict(response.headers.items())
    print("RESPONSE", status, ctype, len(raw), flush=True)
    if b"ftyp" in raw[:32] or "video/" in ctype:
        out = ROOT / "video_intro.mp4"
        out.write_bytes(raw)
        result = f"OK: HTTP {status}, {ctype}, {len(raw)} bytes de video guardados en `video_intro.mp4`."
    else:
        text = raw.decode("utf-8", "replace")
        result = f"HTTP {status}, {ctype}, {len(raw)} bytes; cuerpo no binario: `{text[:4000]}`."
        # Handle a JSON-wrapped base64 or URL response if supplied.
        try:
            data = json.loads(text)
            candidates = [data]
            if isinstance(data, dict) and isinstance(data.get("data"), list) and data["data"]:
                candidates.insert(0, data["data"][0])
            video = None
            for item in candidates:
                if not isinstance(item, dict):
                    continue
                for field in ("video", "video_base64", "b64_json", "b64_mp4"):
                    if isinstance(item.get(field), str):
                        try:
                            candidate = base64.b64decode(item[field])
                            if b"ftyp" in candidate[:32]:
                                video = candidate
                        except Exception:
                            pass
                if video is None and isinstance(item.get("url"), str):
                    get = urllib.request.Request(item["url"], headers={"Authorization": "Bearer " + key})
                    with urllib.request.urlopen(get, timeout=300) as r:
                        candidate = r.read()
                    if b"ftyp" in candidate[:32]:
                        video = candidate
            if video:
                (ROOT / "video_intro.mp4").write_bytes(video)
                result += f" MP4 extraído de JSON: {len(video)} bytes guardados en `video_intro.mp4`."
        except Exception as parse_error:
            result += f" No se pudo extraer MP4 de JSON: {type(parse_error).__name__}: {parse_error}."
except urllib.error.HTTPError as e:
    error_body = e.read().decode("utf-8", "replace")[:4000]
    result = f"FALLO: HTTP {e.code}, Content-Type {e.headers.get('Content-Type')}: `{error_body}`."
    print(result, flush=True)
except Exception as e:
    result = f"FALLO: {type(e).__name__}: `{str(e)[:4000]}`."
    print(result, flush=True)

with (ROOT / "notas-parciales.md").open("a", encoding="utf-8") as f:
    f.write(f"\n## Video multipart — {dt.datetime.now(dt.timezone.utc).isoformat()}\n")
    f.write("- Tras el HTTP 400 JSON (`missing 'model' in form data`), se reintentó el endpoint real `POST /v1/videos/sync` como `multipart/form-data`, campos `model=alias-video`, `duration=6` y `prompt`.\n")
    f.write("- Resultado: " + result + "\n")
    f.write("- Prompt: " + prompt + "\n\n")
print("DONE", flush=True)
