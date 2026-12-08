#!/usr/bin/env python3
"""Probe documented/discovered Blablador video routes and save actual MP4 bytes."""
import base64
import datetime as dt
import json
import pathlib
import urllib.error
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent
BASE = "https://api.blablador.fz-juelich.de"
key = (pathlib.Path.home() / ".safari-vault" / "blablador.key").read_text().strip()
prompt = (
    "A single continuous 6-second cinematic shot, very slow smooth camera dolly forward "
    "across a container seaport at amber sunset. Towering gantry crane masts and tension "
    "cables form one enormous elegant integral-sign curve above a container ship. "
    "Containers in amber and aqua, reflective calm water, atmospheric haze, subtle natural "
    "motion in water and clouds, no scene cuts, no people, no text, no letters, no logos, "
    "no captions, no graphic overlay."
)
payload = {"model": "alias-video", "prompt": prompt}
results = []
for path in ["/v1/videos", "/v1/video/generations", "/v1/videos/sync"]:
    req = urllib.request.Request(
        BASE + path,
        data=json.dumps(payload).encode(),
        headers={"Authorization": "Bearer " + key, "Content-Type": "application/json"},
        method="POST",
    )
    try:
        print("POST", path, flush=True)
        with urllib.request.urlopen(req, timeout=900) as response:
            body = response.read()
            ctype = response.headers.get("Content-Type", "")
            status = response.status
        print("STATUS", status, ctype, len(body), flush=True)
        if status == 200 and (body.startswith(b"\x00\x00") and b"ftyp" in body[:32] or "video/" in ctype):
            out = ROOT / "video_intro.mp4"
            out.write_bytes(body)
            results.append(f"- `{path}`: HTTP {status}, {ctype}, {len(body)} bytes; MP4 guardado como `video_intro.mp4`.")
            break
        # Some gateways wrap the bytes in JSON even on the synchronous route.
        if status == 200 and "json" in ctype:
            data = json.loads(body)
            raw = None
            if isinstance(data, dict):
                candidates = [data]
                if isinstance(data.get("data"), list) and data["data"]:
                    candidates.insert(0, data["data"][0])
                for item in candidates:
                    if not isinstance(item, dict):
                        continue
                    for field in ("video", "video_base64", "b64_json", "b64_mp4"):
                        if isinstance(item.get(field), str):
                            try:
                                raw = base64.b64decode(item[field])
                            except Exception:
                                pass
                    if raw is None and isinstance(item.get("url"), str):
                        url_req = urllib.request.Request(item["url"], headers={"Authorization": "Bearer " + key})
                        with urllib.request.urlopen(url_req, timeout=300) as r:
                            raw = r.read()
            if raw and b"ftyp" in raw[:32]:
                out = ROOT / "video_intro.mp4"
                out.write_bytes(raw)
                results.append(f"- `{path}`: HTTP {status}, JSON con MP4 ({len(raw)} bytes); guardado como `video_intro.mp4`.")
                break
            results.append(f"- `{path}`: HTTP {status}, JSON sin bytes MP4 reconocibles: `{str(data)[:1000]}`.")
            break
        results.append(f"- `{path}`: HTTP {status}, {ctype}; respuesta no MP4: `{body[:500]!r}`.")
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")[:2000]
        print("HTTP", e.code, body, flush=True)
        results.append(f"- `{path}`: HTTP {e.code}: `{body}`")
        if path == "/v1/videos/sync":
            break
    except Exception as e:
        print(type(e).__name__, str(e), flush=True)
        results.append(f"- `{path}`: {type(e).__name__}: `{str(e)[:1000]}`")
        if path == "/v1/videos/sync":
            break

with (ROOT / "notas-parciales.md").open("a", encoding="utf-8") as f:
    f.write(f"\n## Exploración de video — {dt.datetime.now(dt.timezone.utc).isoformat()}\n")
    f.write("- `GET /openapi.json` expone únicamente `POST /v1/videos/sync` para video (no aparecen `/v1/videos` ni `/v1/video/generations`). `GET /v1/models` identifica `alias-video`, proveedor MiniMaxAI, entrada texto/imagen y salida video/audio.\n")
    f.write("\n".join(results))
    f.write(f"\n- Prompt usado en las solicitudes: {prompt}\n\n")
print("DONE", flush=True)
