#!/usr/bin/env python3
"""Animate the generated cover through alias-video's image+text multipart input."""
import datetime as dt
import mimetypes
import pathlib
import urllib.error
import urllib.request
import uuid

ROOT = pathlib.Path(__file__).resolve().parent
URL = "https://api.blablador.fz-juelich.de/v1/videos/sync"
key = (pathlib.Path.home() / ".safari-vault" / "blablador.key").read_text().strip()
image_path = ROOT / "portada_hero.png"
prompt = (
    "Animate the exact supplied fantasy digital painting; preserve its integral-shaped "
    "crane sculpture, its container ship, sunset palette and all composition. Single "
    "continuous six-second shot, extremely slow subtle cinematic camera push-in toward "
    "the giant integral-shaped crane. Only calm water reflections, faint atmospheric haze "
    "and clouds move naturally. Do not turn this into live-action footage. Do not replace "
    "the ship or cranes. No scene cuts, no people, no text, no letters, no brands, no "
    "logos, no captions, no watermark, no graphic overlay."
)
fields = {"model": "alias-video", "prompt": prompt, "duration": "6"}
boundary = "----OpenClaw" + uuid.uuid4().hex
chunks = []
for name, value in fields.items():
    chunks += [
        f"--{boundary}\r\n".encode(),
        f'Content-Disposition: form-data; name="{name}"\r\n\r\n'.encode(),
        value.encode(), b"\r\n",
    ]
chunks += [
    f"--{boundary}\r\n".encode(),
    b'Content-Disposition: form-data; name="first_frame"; filename="portada_hero.png"\r\n',
    b"Content-Type: image/png\r\n\r\n",
    image_path.read_bytes(), b"\r\n",
    f"--{boundary}--\r\n".encode(),
]
req = urllib.request.Request(
    URL, data=b"".join(chunks), method="POST",
    headers={
        "Authorization": "Bearer " + key,
        "Content-Type": "multipart/form-data; boundary=" + boundary,
        "Accept": "video/mp4, application/json",
    },
)
try:
    print("POST /v1/videos/sync multipart image+text", flush=True)
    with urllib.request.urlopen(req, timeout=1200) as response:
        raw = response.read()
        status = response.status
        ctype = response.headers.get("Content-Type", "")
    print("RESPONSE", status, ctype, len(raw), flush=True)
    if b"ftyp" not in raw[:32]:
        result = f"HTTP {status}, {ctype}: cuerpo no MP4 `{raw[:2000]!r}`"
    else:
        out = ROOT / "attempts" / "video_intro_image_raw.mp4"
        out.write_bytes(raw)
        result = f"OK HTTP {status}, {ctype}, {len(raw)} bytes; guardado en `attempts/video_intro_image_raw.mp4`."
except urllib.error.HTTPError as e:
    result = f"FALLO HTTP {e.code}: `{e.read().decode('utf-8','replace')[:2000]}`"
    print(result, flush=True)
except Exception as e:
    result = f"FALLO {type(e).__name__}: `{str(e)[:2000]}`"
    print(result, flush=True)
with (ROOT / "notas-parciales.md").open("a", encoding="utf-8") as f:
    f.write(f"\n## Animación de portada — {dt.datetime.now(dt.timezone.utc).isoformat()}\n")
    f.write("- QA del video texto-a-video: MP4 real H.264/AAC de 1344x768 y 4,458 s, pero los fotogramas revisados parecen material documental, contienen marcas como SINGAPORE/EVERGREEN/EVER GIVEN y no conservan la grúa-∫. No se acepta como entrega final.\n")
    f.write("- Se intenta una única regeneración como imagen-a-video, subiendo `portada_hero.png` y pidiendo conservar exactamente la composición. El primer intento con campo `image` devolvió HTTP 400: `Use one first_frame (or input_reference) and optionally one last_frame`; se corrigió el nombre del campo a `first_frame` según ese mensaje del API.\n")
    f.write("- Resultado: " + result + "\n- Prompt: " + prompt + "\n\n")
print("DONE", flush=True)
