# Notas parciales — medios «Misión Final: El Puerto de las Integrales»

Proveedor: Blablador. Clave leída localmente desde `~/.safari-vault/blablador.key` (no incorporada a scripts ni notas). Cada imagen se guarda y verifica antes de continuar con la siguiente.

Descubrimiento inicial: `GET /v1/models` lista `alias-flux2`, `alias-image`, `alias-video`, `999 - FLUX.2-dev` y `999 - Qwen-Image-2.1 on JUWELS Booster (generation + editing)`.

## portada_hero.png — 2026-12-08T03:04:21.868696+00:00
- Inicio UTC: 2026-12-08T03:03:45.801267+00:00
- Modelo: `alias-flux2`
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/images/generations`
- Size solicitado: `1536x1024`; dimensiones origen: `1536x1024`; dimensiones PNG: `1536x1024`
- Formato origen: `JPEG`; bytes PNG: `1498148`; SHA256: `7116aa90f9070a57634dab7f465d6037663e1891f743f42221de57d1f237406d`
- Resultado: OK, PNG decodificado y verificado con Pillow.
- Prompt: Cinematic digital painting of a container seaport at sunset, ultra wide landscape composition. Colossal gantry crane silhouettes are designed so their tall masts, angled crossbeams and hanging cables together clearly evoke one enormous mathematical integral symbol stretched gracefully above a container ship: a long elegant S-shaped curved line, with curved hook at top and opposite curved hook at bottom, integrated naturally into the harbor machinery. Stacked shipping containers in warm amber and cool aqua teal, ship on reflective water, dramatic orange dusk fading into deep navy sky, atmospheric haze, subtle rim lighting, rich depth, polished concept art, sophisticated geometric composition, no people, no close-up objects. Absolutely no words, no letters, no numbers, no typography, no logos, no watermarks, no flags with writing.
- QA visual del primer intento: composición cinematográfica válida y sin personas, pero se detectó una marca de agua con texto en la esquina inferior derecha. Se conserva como `attempts/portada_hero_attempt1.png` y se regenera una única vez con exclusión reforzada.

## portada_hero.png — 2026-12-08T03:12:45.010457+00:00
- Inicio UTC: 2026-12-08T03:12:09.180929+00:00
- Modelo: `alias-flux2`
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/images/generations`
- Size solicitado: `1536x1024`; dimensiones origen: `1536x1024`; dimensiones PNG: `1536x1024`
- Formato origen: `JPEG`; bytes PNG: `1398136`; SHA256: `c6832c5f947604f4b2c0e1510ec46583154b6a4e9ab1508f05010a865fb4f915`
- Resultado: OK, PNG decodificado y verificado con Pillow.
- Prompt: Clean cinematic digital matte painting, container harbor at golden sunset, wide 3:2 landscape. A single giant integral-sign silhouette dominates the sky above a container ship: build the integral from the gantry crane structures themselves, one continuous tall dark elegant S-curve made of masts and tension cables, upper tip curling right and lower tip curling left, unmistakable mathematical integral silhouette, no glowing ribbon needed. Natural industrial harbor architecture, stacked containers in amber orange and aqua cyan, cool deep navy shadows, atmospheric mist, reflections on calm water, dramatic sunset, sophisticated restrained concept art, no people. Completely blank sky and completely blank water in all four corners, especially the bottom-right corner: plain water only, no marks. No text, no letters, no numbers, no typography, no logos, no watermark, no signature, no captions, no labels, no graphic overlays.
- QA visual del segundo intento: buena composición general; Blablador volvió a superponer su firma automática en la esquina inferior derecha (Tesseract la ubicó en y=987..1003). Para cumplir «sin texto», se recortó la franja inferior hasta y=982 y se restauró el lienzo a 1536x1024 con Lanczos; no se alteró la zona de las grúas.

## emblem_m1_sustitucion.png — 2026-12-08T03:20:01.630490+00:00
- Inicio UTC: 2026-12-08T03:19:53.864468+00:00
- Modelo: `alias-flux2`
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/images/generations`
- Size solicitado: `512x514`; dimensiones origen: `512x512`; dimensiones PNG: `512x512`
- Formato origen: `JPEG`; bytes PNG: `170337`; SHA256: `745e04292c87b89895f53f6d40249218eb951661fcc6b370b4f20a862f2a0cf7`
- Resultado: OK, PNG decodificado y verificado con Pillow.
- Prompt: A single nautical heraldic shield emblem, digital-painted game achievement icon, on a solid very dark navy background hex 0b1220. Inside the shield: one amber shipping container shown in three-quarter view wrapping around and enclosing a smaller luminous aqua geometric core, an outer shell fitting snugly around an inner simplified nested form, visual metaphor for substitution, an elegant golden customs seal rosette embossed on a ribbon at the bottom. Symmetrical centered composition, bold readable silhouette, amber f59e0b and water-blue 38bdf8 highlights, subtle metallic rim, clean polished vector-like digital painting, no people, no hands, no photorealistic scene, no border text. No words, no letters, no numbers, no typography, no logos, no watermarks, no signature, no captions, no labels.
- QA y entrega: composición revisada con `view_image`; se retiró la franja de atribución automática del proveedor usando fondo limpio de la propia imagen (y=478..511). El API devolvió 512x512 aunque se solicitó 512x514; se añadió 1 px de fondo #0b1220 arriba y abajo. PNG final verificado: 512x514. Original en `attempts/emblem_m1_sustitucion_raw.png`.

## emblem_m2_partes.png — 2026-12-08T03:31:06.684102+00:00
- Inicio UTC: 2026-12-08T03:30:58.643781+00:00
- Modelo: `alias-flux2`
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/images/generations`
- Size solicitado: `512x514`; dimensiones origen: `512x512`; dimensiones PNG: `512x512`
- Formato origen: `JPEG`; bytes PNG: `237125`; SHA256: `d275bde22695af5f9f21915167d11bcda40da5f14e8fb3b2d786cf2b6bea6a74`
- Resultado: OK, PNG decodificado y verificado con Pillow.
- Prompt: Nautical heraldic shield game emblem, consistent polished digital painting, centered on solid very dark navy background hex 0b1220. Inside the shield: an open amber metal toolbox in three-quarter view, five distinct unlabeled tools fanned neatly out of it: combination wrench, screwdriver, gear-shaped spanner, caliper and small precision key, suggesting different techniques for different integrand families without any writing. Wisps of aqua workshop steam curl around the toolbox, tiny warm sparks, amber f59e0b and water-blue 38bdf8 highlights, dark gunmetal shadows, bold readable silhouette, symmetrical achievement badge, no people, no hands, no workshop room, no close-up anatomy. No words, no letters, no numbers, no typography, no logos, no watermarks, no signature, no captions, no labels.
## emblem_m2_partes.png — QA del primer intento
- La composición de herramientas y vapor era útil, pero el modelo dibujó un cofre con una placa que parecía contener caracteres, contraviniendo el requisito sin texto. Se conserva como `attempts/emblem_m2_partes_attempt1.png` y se regenera una única vez.

## emblem_m2_partes.png — 2026-12-08T03:33:20.336798+00:00
- Inicio UTC: 2026-12-08T03:33:12.079066+00:00
- Modelo: `alias-flux2`
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/images/generations`
- Size solicitado: `512x514`; dimensiones origen: `512x512`; dimensiones PNG: `512x512`
- Formato origen: `JPEG`; bytes PNG: `243740`; SHA256: `f219472a6818018e0b42cb687920f15e4214fc25af3d372c1d169ecefa029bfa`
- Resultado: OK, PNG decodificado y verificado con Pillow.
- Prompt: Single nautical shield achievement icon, clean polished digital game art on plain very dark navy hex 0b1220. A clearly industrial OPEN METAL TOOLBOX, rectangular simple steel box with a hinged lid and a single handle, NOT a treasure chest, NOT wood, NO front plaque, NO buckle, NO markings. Five plain unmarked workshop tools rise in a tidy fan from inside: open-end wrench, adjustable spanner, screwdriver, gear wrench and caliper. Aqua cyan workshop steam swirling softly, warm amber metal edges, amber f59e0b plus water-blue 38bdf8 palette, gunmetal shield rim, centered bold silhouette, no people, no hands, no room. All surfaces completely blank and unmarked. No text anywhere, no letters, no numbers, no typography, no logos, no watermarks, no signature, no captions, no labels, no plaques, no symbols resembling writing.
- QA y entrega: composición revisada con `view_image`; se retiró la franja de atribución automática del proveedor usando fondo limpio de la propia imagen (y=478..511). El API devolvió 512x512 aunque se solicitó 512x514; se añadió 1 px de fondo #0b1220 arriba y abajo. PNG final verificado: 512x514. Original en `attempts/emblem_m2_partes_raw.png`.

## emblem_m3_tfc.png — 2026-12-08T03:36:16.813579+00:00
- Inicio UTC: 2026-12-08T03:36:08.776578+00:00
- Modelo: `alias-flux2`
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/images/generations`
- Size solicitado: `512x514`; dimensiones origen: `512x512`; dimensiones PNG: `512x512`
- Formato origen: `JPEG`; bytes PNG: `197802`; SHA256: `a922bd4bff315eafc387e248db18fae26cc138539f91b06a78ead3d12f5b6b47`
- Resultado: OK, PNG decodificado y verificado con Pillow.
- Prompt: Nautical heraldic shield game emblem, polished digital painting matching a series, centered on plain very dark navy hex 0b1220. Inside the shield: a compact harbor control tower overlooking a tiny night container yard, a large floating luminous inventory display made only of abstract glowing cyan grid cells, simple bars and blank geometric panels, absolutely no characters on the screen; the display links upward to a radiant amber beacon, visual metaphor for an accumulation function becoming a total inventory. Amber f59e0b and water-blue 38bdf8 highlights, dark gunmetal shield rim, dramatic but clean centered icon, readable silhouette, no people, no hands, no realistic clutter, no close-up anatomy. No words, no letters, no numbers, no typography, no logos, no watermarks, no signature, no captions, no labels, no text on interfaces.
## emblem_m3_tfc.png — QA del primer intento
- La pantalla abstracta y la paleta eran correctas, pero el modelo sustituyó la torre de control y el patio por un barco. No cumple el motivo solicitado. Se conserva como `attempts/emblem_m3_tfc_attempt1.png` y se regenera una única vez.

## emblem_m3_tfc.png — 2026-12-08T03:38:34.807297+00:00
- Inicio UTC: 2026-12-08T03:38:27.003045+00:00
- Modelo: `alias-flux2`
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/images/generations`
- Size solicitado: `512x514`; dimensiones origen: `512x512`; dimensiones PNG: `512x512`
- Formato origen: `JPEG`; bytes PNG: `201807`; SHA256: `15af2a2f37dffd3afa7d0440f548b67f6bd0f8fe75201d60c3d4b53b4ce86a9c`
- Resultado: OK, PNG decodificado y verificado con Pillow.
- Prompt: Single nautical shield achievement badge, polished digital game art on plain very dark navy hex 0b1220. LAND-BASED HARBOR CONTROL TOWER ONLY, a tall air-traffic-style operations tower standing over a miniature CONTAINER STORAGE YARD at night, stacked rectangular shipping containers below in orderly rows. Above the tower hovers one large luminous inventory screen with a blank abstract cyan grid of squares and bars, a radiant amber beacon on the tower roof. NO SHIP, NO BOAT, NO OCEAN, NO WAVES. Visual metaphor of inventory accumulating into a total. Amber f59e0b and water-blue 38bdf8 highlights, dark gunmetal shield border, centered achievement icon, no people, no hands. All screen panels blank. No words, no letters, no numbers, no typography, no logos, no watermarks, no signature, no captions, no labels, no text on interfaces.
- QA y entrega: composición revisada con `view_image`; se retiró la franja de atribución automática del proveedor usando fondo limpio de la propia imagen (y=478..511). El API devolvió 512x512 aunque se solicitó 512x514; se añadió 1 px de fondo #0b1220 arriba y abajo. PNG final verificado: 512x514. Original en `attempts/emblem_m3_tfc_raw.png`.

## emblem_m4_definida.png — 2026-12-08T03:41:34.573972+00:00
- Inicio UTC: 2026-12-08T03:41:26.556906+00:00
- Modelo: `alias-flux2`
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/images/generations`
- Size solicitado: `512x514`; dimensiones origen: `512x512`; dimensiones PNG: `512x512`
- Formato origen: `JPEG`; bytes PNG: `229232`; SHA256: `b20bc78e9290be406b0df1ba546a22875dda8e1c9d2cc9bd58d62b4aa74e173b`
- Resultado: OK, PNG decodificado y verificado con Pillow.
- Prompt: Nautical heraldic shield game emblem, polished digital painting matching a series, centered on plain very dark navy hex 0b1220. Inside the shield: exactly TWO navigation buoys, one warm amber and one cool aqua, marking the two endpoints of a straight canal segment through stylized dark water; between them a clearly bounded glowing cyan ribbon of water with fine amber boundary arcs and subtle measurement brackets, a compact measured interval, no other buoys. Miniature harbor waterway seen at a dramatic three-quarter angle, amber f59e0b and water-blue 38bdf8 highlights, dark gunmetal shield rim, bold centered achievement icon, no people, no hands, no lettering. No words, no letters, no numbers, no typography, no logos, no watermarks, no signature, no captions, no labels, no measurement numerals.
## emblem_m4_definida.png — QA del primer intento
- El modelo dibujó dos faros en vez de boyas y añadió marcas que parecían números en los anillos. No cumple el motivo ni la exclusión de texto. Se conserva como `attempts/emblem_m4_definida_attempt1.png` y se regenera una única vez.

## emblem_m4_definida.png — 2026-12-08T03:43:48.495425+00:00
- Inicio UTC: 2026-12-08T03:43:40.434513+00:00
- Modelo: `alias-flux2`
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/images/generations`
- Size solicitado: `512x514`; dimensiones origen: `512x512`; dimensiones PNG: `512x512`
- Formato origen: `JPEG`; bytes PNG: `232397`; SHA256: `28e6948e87548ed1e4e22bb78ac211e0792295262104a674b8754689d46d37be`
- Resultado: OK, PNG decodificado y verificado con Pillow.
- Prompt: Single nautical shield achievement badge, polished digital game art on plain very dark navy hex 0b1220. Exactly TWO SMALL FLOATING BUOYS, simple low floating marine buoy cylinders with short antenna poles, NOT lighthouses, NOT towers, NOT buildings. One amber buoy at left and one aqua buoy at right mark a short straight water-channel interval. Between them is a bounded glowing cyan strip of water, with two plain amber boundary arcs and a subtle glowing rectangular measured zone, no instruments and no tick marks. Top-down three-quarter stylized harbor water, dark gunmetal shield border, amber f59e0b and water-blue 38bdf8, centered bold icon, no people, no hands, no lettering. No words, no letters, no numbers, no typography, no logos, no watermarks, no signature, no captions, no labels, no measurement numerals, no dial markings.
- QA y entrega: composición revisada con `view_image`; se retiró la franja de atribución automática del proveedor usando fondo limpio de la propia imagen (y=478..511). El API devolvió 512x512 aunque se solicitó 512x514; se añadió 1 px de fondo #0b1220 arriba y abajo. PNG final verificado: 512x514. Original en `attempts/emblem_m4_definida_raw.png`.

## emblem_m5_areas.png — 2026-12-08T03:46:43.509430+00:00
- Inicio UTC: 2026-12-08T03:46:35.506322+00:00
- Modelo: `alias-flux2`
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/images/generations`
- Size solicitado: `512x514`; dimensiones origen: `512x512`; dimensiones PNG: `512x512`
- Formato origen: `JPEG`; bytes PNG: `231353`; SHA256: `e27cad6e3c23d2858f718e483fe21ff98b99f1d8b7a542fe386f9acf5dd40f86`
- Resultado: OK, PNG decodificado y verificado con Pillow.
- Prompt: Nautical heraldic shield game emblem, polished digital painting matching a series, centered on plain very dark navy hex 0b1220. Inside the shield: a compact dockside gantry crane with an amber hook suspending a straight measuring beam over a luminous water surface on the quay; exactly TWO flowing curved aqua bands cross the dock, one above one below, and the vertical strip BETWEEN the two curves glows in warm amber as a measured area, with a few subtle translucent vertical slices filling that strip. Clear visual metaphor for area between curves, stylized harbor geometry, no graph axes, no math notation. Amber f59e0b and water-blue 38bdf8 highlights, dark gunmetal shield rim, bold centered achievement icon, no people, no hands, no lettering. No words, no letters, no numbers, no typography, no logos, no watermarks, no signature, no captions, no labels, no measurement numerals.
## emblem_m5_areas.png — QA del primer intento
- La grúa y las curvas de agua eran adecuadas, pero la torre incluía una escala con números, incumpliendo la exclusión de texto. Se conserva como `attempts/emblem_m5_areas_attempt1.png` y se regenera una única vez.

## emblem_m5_areas.png — 2026-12-08T03:48:53.926431+00:00
- Inicio UTC: 2026-12-08T03:48:46.136437+00:00
- Modelo: `alias-flux2`
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/images/generations`
- Size solicitado: `512x514`; dimensiones origen: `512x512`; dimensiones PNG: `512x512`
- Formato origen: `JPEG`; bytes PNG: `179357`; SHA256: `a3a5b1a17c2ed9f00cf96cda9d2a0401b87a7d1b88403da979596a2d18dd8615`
- Resultado: OK, PNG decodificado y verificado con Pillow.
- Prompt: Single nautical shield achievement badge, polished digital game art on plain very dark navy hex 0b1220. A small classic dockside gantry crane: plain amber steel arch and horizontal boom with a simple hook, COMPLETELY UNMARKED METAL, no ruler, no measuring scale, no ticks, no gauge. Below the hook, exactly TWO graceful glowing CYAN WATER CURVES flow horizontally across a miniature quay, one upper curve and one lower curve. The region BETWEEN these curves is a broad solid AMBER strip divided into subtle translucent vertical slices, the measured area. No graph, no axes, no instruments, no numerals. Amber f59e0b and water-blue 38bdf8, dark gunmetal shield border, centered achievement icon, no people, no hands, no lettering. No words, no letters, no numbers, no typography, no logos, no watermarks, no signature, no captions, no labels, no measurement numerals, no dial markings.
- QA y entrega: composición revisada con `view_image`; se retiró la franja de atribución automática del proveedor usando fondo limpio de la propia imagen (y=478..511). El API devolvió 512x512 aunque se solicitó 512x514; se añadió 1 px de fondo #0b1220 arriba y abajo. PNG final verificado: 512x514. Original en `attempts/emblem_m5_areas_raw.png`.


## Exploración de video — 2026-12-08T04:01:04.782372+00:00
- `GET /openapi.json` expone únicamente `POST /v1/videos/sync` para video (no aparecen `/v1/videos` ni `/v1/video/generations`). `GET /v1/models` identifica `alias-video`, proveedor MiniMaxAI, entrada texto/imagen y salida video/audio.
- `/v1/videos`: HTTP 404: `{"detail":"Not Found"}`
- `/v1/video/generations`: HTTP 404: `{"detail":"Not Found"}`
- `/v1/videos/sync`: HTTP 400: `{"error":"Invalid request: missing 'model' in form data."}`
- Prompt usado en las solicitudes: A single continuous 6-second cinematic shot, very slow smooth camera dolly forward across a container seaport at amber sunset. Towering gantry crane masts and tension cables form one enormous elegant integral-sign curve above a container ship. Containers in amber and aqua, reflective calm water, atmospheric haze, subtle natural motion in water and clouds, no scene cuts, no people, no text, no letters, no logos, no captions, no graphic overlay.


## Video multipart — 2026-12-08T04:08:31.280649+00:00
- Tras el HTTP 400 JSON (`missing 'model' in form data`), se reintentó el endpoint real `POST /v1/videos/sync` como `multipart/form-data`, campos `model=alias-video`, `duration=6` y `prompt`.
- Resultado: OK: HTTP 200, video/mp4, 831788 bytes de video guardados en `video_intro.mp4`.
- Prompt: Single continuous 6-second cinematic shot, very slow smooth camera dolly forward across a container seaport at amber sunset. Towering gantry crane masts and tension cables form one enormous elegant integral-sign curve above a container ship. Containers in amber and aqua, reflective calm water, atmospheric haze, subtle natural motion in water and clouds, no scene cuts, no people, no text, no letters, no logos, no captions, no graphic overlay.


## Animación de portada — 2026-12-08T04:16:40.451508+00:00
- QA del video texto-a-video: MP4 real H.264/AAC de 1344x768 y 4,458 s, pero los fotogramas revisados parecen material documental, contienen marcas como SINGAPORE/EVERGREEN/EVER GIVEN y no conservan la grúa-∫. No se acepta como entrega final.
- Se intenta una única regeneración como imagen-a-video, subiendo `portada_hero.png` en el campo multipart `image` y pidiendo conservar exactamente la composición.
- Resultado: FALLO HTTP 400: `{"error": "Use one first_frame (or input_reference) and optionally one last_frame"}`
- Prompt: Animate the exact supplied fantasy digital painting; preserve its integral-shaped crane sculpture, its container ship, sunset palette and all composition. Single continuous six-second shot, extremely slow subtle cinematic camera push-in toward the giant integral-shaped crane. Only calm water reflections, faint atmospheric haze and clouds move naturally. Do not turn this into live-action footage. Do not replace the ship or cranes. No scene cuts, no people, no text, no letters, no brands, no logos, no captions, no watermark, no graphic overlay.


## Animación de portada — 2026-12-08T04:21:08.897113+00:00
- QA del video texto-a-video: MP4 real H.264/AAC de 1344x768 y 4,458 s, pero los fotogramas revisados parecen material documental, contienen marcas como SINGAPORE/EVERGREEN/EVER GIVEN y no conservan la grúa-∫. No se acepta como entrega final.
- Se intenta una única regeneración como imagen-a-video, subiendo `portada_hero.png` y pidiendo conservar exactamente la composición. El primer intento con campo `image` devolvió HTTP 400: `Use one first_frame (or input_reference) and optionally one last_frame`; se corrigió el nombre del campo a `first_frame` según ese mensaje del API.
- Resultado: OK HTTP 200, video/mp4, 537603 bytes; guardado en `attempts/video_intro_image_raw.mp4`.
- Prompt: Animate the exact supplied fantasy digital painting; preserve its integral-shaped crane sculpture, its container ship, sunset palette and all composition. Single continuous six-second shot, extremely slow subtle cinematic camera push-in toward the giant integral-shaped crane. Only calm water reflections, faint atmospheric haze and clouds move naturally. Do not turn this into live-action footage. Do not replace the ship or cranes. No scene cuts, no people, no text, no letters, no brands, no logos, no captions, no watermark, no graphic overlay.

## Entrega final video_intro.mp4
- Fuente: `attempts/video_intro_image_raw.mp4` (MP4 H.264/AAC real, 1152x768, 24 fps, 4,458333 s, 537603 bytes), recibida de `POST /v1/videos/sync` con `first_frame=portada_hero.png`.
- QA visual: fotogramas a 0,5 s, 2 s y 3,8 s abiertos con `view_image`; conserva puerto, barco y forma integral, sin personas ni texto. OCR de los tres fotogramas: vacío. El tramo final deforma progresivamente la curva, por lo que se seleccionaron solo los primeros 3 s.
- Ajuste local: FFmpeg `trim=duration=3`, `setpts=2*PTS`, audio `atempo=0.5`, H.264 CRF 18 + AAC 160 kb/s, faststart. Resultado en cámara lenta de 6 s, dentro del rango 5–10 s solicitado. No se afirma que el API haya devuelto directamente 6 s.

## Verificación final consolidada
- `file(1)` confirmó PNG 8-bit RGB real para las seis imágenes y MP4 ISO Media real para `video_intro.mp4`; Pillow verificó la decodificación de todos los PNG.
- Dimensiones: portada 1536x1024; los cinco emblemas 512x514. Video final: 1152x768, H.264 + AAC, 24 fps, exactamente 6,000000 s, 1025683 bytes.
- `view_image` revisó cada PNG final y fotogramas del video final a 0,5 y 5,5 s. No hay personas ni manos en primer plano; el puerto y la curva integral se mantienen. OCR final de los seis PNG: vacío.
- Modelo efectivo de todas las imágenes: `alias-flux2`; no fue necesario el fallback `alias-image`. El API añade atribución automática a las imágenes, retirada localmente para cumplir el brief sin texto, y devuelve 512x512 para los emblemas, ajustados a 512x514 con dos filas de fondo.
- Archivos finales: `portada_hero.png`, `emblem_m1_sustitucion.png`, `emblem_m2_partes.png`, `emblem_m3_tfc.png`, `emblem_m4_definida.png`, `emblem_m5_areas.png`, `video_intro.mp4`.
