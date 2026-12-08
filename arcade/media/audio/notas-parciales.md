# Notas parciales — audios «Misión Final: El Puerto de las Integrales»

> **ESTADO FINAL: ENTREGA PARCIAL BLOQUEADA (2 listos / 9 con contenido incompleto).** Los `OK` cronológicamente anteriores certificaban solo contenedor y duración; fueron invalidados cuando se añadió control Whisper del guion. El resumen autoritativo es `verificacion.json`. No dar por bueno un archivo con estado `BLOQUEADO_DRAMA3_CONTENIDO_INCOMPLETO`. No reanudar `generar_segmentado.py`: esa estrategia se detuvo por incumplir la unidad de reintento solicitada.

Proveedor: Blablador. Clave leída localmente desde `~/.safari-vault/blablador.key`; no se incorpora a scripts, notas ni transcripciones. Cada audio se solicita, guarda y verifica por separado antes de continuar con el siguiente.

## Descubrimiento del servicio — 2026-12-08

- `GET https://api.blablador.fz-juelich.de/v1/models`: HTTP 200; confirma `alias-voice-drama3`.
- `GET https://api.blablador.fz-juelich.de/v1/audio/voices` con cuerpo JSON `{"model":"alias-voice-drama3"}`: HTTP 200; respuesta `{"voices":["default"],"uploaded_voices":[]}`. **Voz seleccionada: `default`**.
- `GET /v1/audio/voices` sin ese cuerpo: HTTP 400, `missing 'model' in request body`; `POST /v1/audio/voices`: HTTP 405.
- `GET /v1/audio/speech`: HTTP 405, por lo que la operación de síntesis es `POST /v1/audio/speech`.
- `GET /v1/audio/transcriptions` y `/v1/audio/translations`: HTTP 405; existen como rutas POST. `GET /v1/audio/models`: HTTP 404.
- Esquema público `GET https://api.blablador.fz-juelich.de/openapi.json`: enumera `/v1/audio/speech`, `/v1/audio/voices`, `/v1/audio/transcriptions` y `/v1/audio/translations`, sin detallar campos adicionales.
- Criterio de aceptación por audio: `file(1)` reconoce MPEG/MP3, `ffprobe` informa códec `mp3` y duración entre 30 y 150 s. Máximo un reintento. Los intentos crudos se conservan en `attempts/`.
## repaso_micro_1_sustitucion.mp3 — 2026-12-08T05:06:48.690339+00:00
- Inicio UTC: 2026-12-08T05:05:16.954059+00:00
- Estado: **OK** en intento 2/2.
- Voz: `default`; modelo: `alias-voice-drama3`.
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; `response_format=mp3`; speed: `0.579337875`.
- Transcripción: `transcripciones/repaso_micro_1_sustitucion.md`; palabras del guion: 131.
- Duración: **40.003 s**; códec: `mp3`; muestreo: 44100 Hz; canales: 1.
- `file(1)`: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Bytes: 326274; SHA256: `3dd24afa404dab3932fc60978d560c726a98bf779ffde98e2fdb1cafea6d2a88`.
- Respuesta/conversión: intento 1: audio/mpeg; 216187 bytes; MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; duración=23.174 s; códec=mp3; file=MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural | intento 2: audio/mpeg; 326274 bytes; MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; duración=40.003 s; códec=mp3; file=MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Observaciones: Intento 1 fuera de rango: 23.174 s; reintento con speed=0.5793.
## repaso_micro_2_por_partes.mp3 — 2026-12-08T05:11:55.282245+00:00
- Inicio UTC: 2026-12-08T05:11:09.490070+00:00
- Estado: **OK** en intento 1/2.
- Voz: `default`; modelo: `alias-voice-drama3`.
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; `response_format=mp3`; speed: `0.55`.
- Transcripción: `transcripciones/repaso_micro_2_por_partes.md`; palabras del guion: 130.
- Duración: **42.134 s**; códec: `mp3`; muestreo: 44100 Hz; canales: 1.
- `file(1)`: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Bytes: 210047; SHA256: `18ae320a5f7cde201f32ed3a37cf46ba8b6a765c27d4f4ab4dc664850fdeaf25`.
- Respuesta/conversión: intento 1: audio/mpeg; 210047 bytes; MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; duración=42.134 s; códec=mp3; file=MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Observaciones: sin errores.
## repaso_micro_3_tfc.mp3 — 2026-12-08T05:12:42.837834+00:00
- Inicio UTC: 2026-12-08T05:11:55.288164+00:00
- Estado: **OK** en intento 1/2.
- Voz: `default`; modelo: `alias-voice-drama3`.
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; `response_format=mp3`; speed: `0.55`.
- Transcripción: `transcripciones/repaso_micro_3_tfc.md`; palabras del guion: 131.
- Duración: **42.134 s**; códec: `mp3`; muestreo: 44100 Hz; canales: 1.
- `file(1)`: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Bytes: 397552; SHA256: `64ae2656b74726fa488a9f06bb5aa5ed73a4b1471f899543f247655ff05fb19c`.
- Respuesta/conversión: intento 1: audio/mpeg; 397552 bytes; MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; duración=42.134 s; códec=mp3; file=MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Observaciones: sin errores.
## repaso_micro_4_definida.mp3 — 2026-12-08T05:13:31.182092+00:00
- Inicio UTC: 2026-12-08T05:12:42.844161+00:00
- Estado: **OK** en intento 1/2.
- Voz: `default`; modelo: `alias-voice-drama3`.
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; `response_format=mp3`; speed: `0.55`.
- Transcripción: `transcripciones/repaso_micro_4_definida.md`; palabras del guion: 130.
- Duración: **42.134 s**; códec: `mp3`; muestreo: 44100 Hz; canales: 1.
- `file(1)`: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Bytes: 403127; SHA256: `a65a60a6a93b8635d94288dcf353904293d1738289c26b8c2a7db4fc5738aee7`.
- Respuesta/conversión: intento 1: audio/mpeg; 403127 bytes; MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; duración=42.134 s; códec=mp3; file=MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Observaciones: sin errores.
## repaso_micro_5_areas.mp3 — 2026-12-08T05:14:18.368973+00:00
- Inicio UTC: 2026-12-08T05:13:31.188425+00:00
- Estado: **OK** en intento 1/2.
- Voz: `default`; modelo: `alias-voice-drama3`.
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; `response_format=mp3`; speed: `0.55`.
- Transcripción: `transcripciones/repaso_micro_5_areas.md`; palabras del guion: 134.
- Duración: **42.134 s**; códec: `mp3`; muestreo: 44100 Hz; canales: 1.
- `file(1)`: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Bytes: 386722; SHA256: `3dcc6cff8b3886b405a03b543f26c111b0ce13f2680cb8c208e3c8500755141a`.
- Respuesta/conversión: intento 1: audio/mpeg; 386722 bytes; MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; duración=42.134 s; códec=mp3; file=MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Observaciones: sin errores.
## mision_1_briefing.mp3 — 2026-12-08T05:15:07.219715+00:00
- Inicio UTC: 2026-12-08T05:14:18.375216+00:00
- Estado: **OK** en intento 1/2.
- Voz: `default`; modelo: `alias-voice-drama3`.
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; `response_format=mp3`; speed: `0.3`.
- Transcripción: `transcripciones/mision_1_briefing.md`; palabras del guion: 68.
- Duración: **77.245 s**; códec: `mp3`; muestreo: 44100 Hz; canales: 1.
- `file(1)`: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Bytes: 714878; SHA256: `951b4d3e27b18a139b8d8cd0394d9f4b01052e46ff0fc53e96e9b9e495156b0a`.
- Respuesta/conversión: intento 1: audio/mpeg; 714878 bytes; MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; duración=77.245 s; códec=mp3; file=MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Observaciones: sin errores.
## mision_2_briefing.mp3 — 2026-12-08T05:15:55.733723+00:00
- Inicio UTC: 2026-12-08T05:15:07.227213+00:00
- Estado: **OK** en intento 1/2.
- Voz: `default`; modelo: `alias-voice-drama3`.
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; `response_format=mp3`; speed: `0.3`.
- Transcripción: `transcripciones/mision_2_briefing.md`; palabras del guion: 74.
- Duración: **77.245 s**; códec: `mp3`; muestreo: 44100 Hz; canales: 1.
- `file(1)`: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Bytes: 560265; SHA256: `12766ad718705d83c9be5e8115ba0828caca50bba74e9724234574ee48dab178`.
- Respuesta/conversión: intento 1: audio/mpeg; 560265 bytes; MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; duración=77.245 s; códec=mp3; file=MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Observaciones: sin errores.
## mision_3_briefing.mp3 — 2026-12-08T05:16:44.298900+00:00
- Inicio UTC: 2026-12-08T05:15:55.740537+00:00
- Estado: **OK** en intento 1/2.
- Voz: `default`; modelo: `alias-voice-drama3`.
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; `response_format=mp3`; speed: `0.3`.
- Transcripción: `transcripciones/mision_3_briefing.md`; palabras del guion: 65.
- Duración: **77.245 s**; códec: `mp3`; muestreo: 44100 Hz; canales: 1.
- `file(1)`: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Bytes: 669317; SHA256: `48e30e5f4253aaf46fa11c8c63e7944ba56eca5e66693bf0e6ba800b85c532bd`.
- Respuesta/conversión: intento 1: audio/mpeg; 669317 bytes; MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; duración=77.245 s; códec=mp3; file=MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Observaciones: sin errores.
## mision_4_briefing.mp3 — 2026-12-08T05:17:31.547148+00:00
- Inicio UTC: 2026-12-08T05:16:44.306018+00:00
- Estado: **OK** en intento 1/2.
- Voz: `default`; modelo: `alias-voice-drama3`.
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; `response_format=mp3`; speed: `0.3`.
- Transcripción: `transcripciones/mision_4_briefing.md`; palabras del guion: 58.
- Duración: **77.245 s**; códec: `mp3`; muestreo: 44100 Hz; canales: 1.
- `file(1)`: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Bytes: 430037; SHA256: `9831e291a87ece47a76969f301d8c9a0f70eb65e38e82326b848e15df02cd0df`.
- Respuesta/conversión: intento 1: audio/mpeg; 430037 bytes; MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; duración=77.245 s; códec=mp3; file=MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Observaciones: sin errores.
## mision_5_briefing.mp3 — 2026-12-08T05:18:20.559909+00:00
- Inicio UTC: 2026-12-08T05:17:31.553719+00:00
- Estado: **OK** en intento 1/2.
- Voz: `default`; modelo: `alias-voice-drama3`.
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; `response_format=mp3`; speed: `0.3`.
- Transcripción: `transcripciones/mision_5_briefing.md`; palabras del guion: 70.
- Duración: **77.245 s**; códec: `mp3`; muestreo: 44100 Hz; canales: 1.
- `file(1)`: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Bytes: 617323; SHA256: `a99013465763bc0515ee855180dd6d32bc194832cf1e09d3ecbfc2a69a923a48`.
- Respuesta/conversión: intento 1: audio/mpeg; 617323 bytes; MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; duración=77.245 s; códec=mp3; file=MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Observaciones: sin errores.
## liate.mp3 — 2026-12-08T05:19:08.906187+00:00
- Inicio UTC: 2026-12-08T05:18:20.567070+00:00
- Estado: **OK** en intento 1/2.
- Voz: `default`; modelo: `alias-voice-drama3`.
- Endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; `response_format=mp3`; speed: `0.25`.
- Transcripción: `transcripciones/liate.md`; palabras del guion: 50.
- Duración: **92.694 s**; códec: `mp3`; muestreo: 44100 Hz; canales: 1.
- `file(1)`: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Bytes: 633699; SHA256: `9cf5218297b6d44051a6abf2035823126be120df6807a9cdb39fda5e6ab80d72`.
- Respuesta/conversión: intento 1: audio/mpeg; 633699 bytes; MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; duración=92.694 s; códec=mp3; file=MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural.
- Observaciones: sin errores.
### Segmento ERROR liate/01 — 2026-12-08T06:02:26.240916+00:00
- Velocidad predeterminada; no se aceptó el fragmento. intento 1: ValueError: Contenido incompleto/incoherente (score=0.000) | intento 2: ValueError: Contenido incompleto/incoherente (score=0.273)
- Texto: Du-ba, du-ba… du-bá.
## repaso_micro_2_por_partes.mp3 — SEGUNDO INTENTO BASE BLOQUEADO CONTENIDO 2026-12-08T06:11:21.918942+00:00
- Voz `default`; endpoint `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; modelo `alias-voice-drama3`; velocidad API predeterminada.
- Este fue el segundo y último intento completo del audio. No hubo segmentación ni tercera generación.
- FFmpeg: recorte de silencios de borde y, solo si era necesario, `atempo` para el rango de duración.
- Duración: **39.968 s**; códec `mp3`; file: Audio file with ID3 version 2.4.0, contains: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; bytes 455549; SHA256 `2c077048c2892b17d4f86e7bc5c5afe50b97f608ae822bf540090e1a773cc79c`.
- QA Whisper: score=0.495; proporción de longitud=0.338; contenido completo=False.
- Whisper: Sube al micro. Dos grúas comparten una carga incómoda y ninguna quiere quedarse con toda la factura. Integrar por partes es repartir el producto. Eliges una parte U para derivarla y otra de V para integrarla. La nueva integral debería quedar masiva.
## repaso_micro_3_tfc.mp3 — SEGUNDO INTENTO BASE BLOQUEADO CONTENIDO 2026-12-08T06:12:11.253633+00:00
- Voz `default`; endpoint `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; modelo `alias-voice-drama3`; velocidad API predeterminada.
- Este fue el segundo y último intento completo del audio. No hubo segmentación ni tercera generación.
- FFmpeg: recorte de silencios de borde y, solo si era necesario, `atempo` para el rango de duración.
- Duración: **39.970 s**; códec `mp3`; file: Audio file with ID3 version 2.4.0, contains: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; bytes 512703; SHA256 `1c1220780a3719226dafa45a3d68ea548adaab69138f65278b4e03385747d9ea`.
- QA Whisper: score=0.557; proporción de longitud=0.444; contenido completo=False.
- Whisper: Sube al micro. El sensor del patio registra contenedores acumulados y también puede decirte qué tan rápido están entrando ahora. El teorema fundamental del cálculo conecta esas dos lecturas. Si una función acumulada es la integral desde a hasta x de f de t de t, su derivada es simplemente esta. ¡Gracias por ver el video!
## repaso_micro_4_definida.mp3 — SEGUNDO INTENTO BASE BLOQUEADO CONTENIDO 2026-12-08T06:13:01.891260+00:00
- Voz `default`; endpoint `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; modelo `alias-voice-drama3`; velocidad API predeterminada.
- Este fue el segundo y último intento completo del audio. No hubo segmentación ni tercera generación.
- FFmpeg: recorte de silencios de borde y, solo si era necesario, `atempo` para el rango de duración.
- Duración: **39.983 s**; códec `mp3`; file: Audio file with ID3 version 2.4.0, contains: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; bytes 563240; SHA256 `5a42915c3b7bd8f39a0c0531a998864f799931c8384e120c33d01a7348b556f3`.
- QA Whisper: score=0.582; proporción de longitud=0.501; contenido completo=False.
- Whisper: Sube al micro, aduana solo revisa lo ocurrido entre la apertura y el cierre del turno. La integral definida hace ese corte. Encuentras una primitiva F mayúscula, la evalúas en el límite superior y le restas su valor en el inferior. Dicho naturalmente, integral desde A hasta B de F' de X de X, igual a F mayúscula de B menos F mayúscula de A. El resultado es un saldo.
## repaso_micro_5_areas.mp3 — SEGUNDO INTENTO BASE BLOQUEADO CONTENIDO 2026-12-08T06:13:51.654773+00:00
- Voz `default`; endpoint `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; modelo `alias-voice-drama3`; velocidad API predeterminada.
- Este fue el segundo y último intento completo del audio. No hubo segmentación ni tercera generación.
- FFmpeg: recorte de silencios de borde y, solo si era necesario, `atempo` para el rango de duración.
- Duración: **39.960 s**; códec `mp3`; file: Audio file with ID3 version 2.4.0, contains: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; bytes 520319; SHA256 `4b628cc25a5af202795f197712baa548b8e84e5aa2944c3e2b0f7269d6c1c2a3`.
- QA Whisper: score=0.578; proporción de longitud=0.433; contenido completo=False.
- Whisper: Sube al micro, el patio no se mide según el entusiasmo de la jefatura, sino por sus fronteras. Para un área entre curvas, localiza intersecciones, decide qué función está arriba y calcula la integral de arriba menos abajo entre esos cortes. Si trabajas con I, cambia. Si cambia la lógica, derecha menos izquierda, el área siempre es posible.
## mision_1_briefing.mp3 — SEGUNDO INTENTO BASE OK CONTENIDO 2026-12-08T06:14:41.139422+00:00
- Voz `default`; endpoint `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; modelo `alias-voice-drama3`; velocidad API predeterminada.
- Este fue el segundo y último intento completo del audio. No hubo segmentación ni tercera generación.
- FFmpeg: recorte de silencios de borde y, solo si era necesario, `atempo` para el rango de duración.
- Duración: **39.978 s**; códec `mp3`; file: Audio file with ID3 version 2.4.0, contains: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; bytes 478318; SHA256 `deeea0d6721f484cf892960db2305e8a324e6de661ce9b966e2eab58f789aefa`.
- QA Whisper: score=0.962; proporción de longitud=0.947; contenido completo=True.
- Whisper: El ETA del barco es cuando termine el papeleo, así que a aduanas exige una identificación menos incómoda. Elige U, cambia también de U y no dejes variables antiguas escondidas bajo la lona. En el patio, una grúa insiste en levantar el contenedor completo. Torre de control recuerda, con la calma de quien ya vio tres colisiones administrativas, que la maniobra es cambiar de variable.
## mision_2_briefing.mp3 — SEGUNDO INTENTO BASE OK CONTENIDO 2026-12-08T06:15:30.869403+00:00
- Voz `default`; endpoint `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; modelo `alias-voice-drama3`; velocidad API predeterminada.
- Este fue el segundo y último intento completo del audio. No hubo segmentación ni tercera generación.
- FFmpeg: recorte de silencios de borde y, solo si era necesario, `atempo` para el rango de duración.
- Duración: **39.978 s**; códec `mp3`; file: Audio file with ID3 version 2.4.0, contains: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; bytes 497762; SHA256 `8efe9468281da9d72b850294a07cf8d32160c8cd14e3ec526d7db0730711ebe4`.
- QA Whisper: score=0.950; proporción de longitud=0.910; contenido completo=True.
- Whisper: Hay dos grúas, un presupuesto y una reunión que debió ser un correo. Una pieza se deriva, la otra se integra y la factura final incluye el producto intermedio que todos intentaron omitir. El inspector de contenedores buscará el error plantado de siempre, elegir U y D, V por simpatía personal, mientras torre de control ordena despejar la vía antes de que la integral de V
## mision_3_briefing.mp3 — SEGUNDO INTENTO BASE BLOQUEADO CONTENIDO 2026-12-08T06:16:19.709825+00:00
- Voz `default`; endpoint `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; modelo `alias-voice-drama3`; velocidad API predeterminada.
- Este fue el segundo y último intento completo del audio. No hubo segmentación ni tercera generación.
- FFmpeg: recorte de silencios de borde y, solo si era necesario, `atempo` para el rango de duración.
- Duración: **39.979 s**; códec `mp3`; file: Audio file with ID3 version 2.4.0, contains: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; bytes 482622; SHA256 `8cd1ff8c446f2a5fc5bfe8dc33bb6156fe39368b701666620099d3bef28ff9f9`.
- QA Whisper: score=0.657; proporción de longitud=0.501; contenido completo=False.
- Whisper: El sensor TFC hace el inventario del patio, registra lo que se acumula y, cuando le preguntan por el movimiento instantáneo, señala la entrada sin levantar una sola ceja corporativa. Música
## mision_4_briefing.mp3 — SEGUNDO INTENTO BASE BLOQUEADO CONTENIDO 2026-12-08T06:17:08.213171+00:00
- Voz `default`; endpoint `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; modelo `alias-voice-drama3`; velocidad API predeterminada.
- Este fue el segundo y último intento completo del audio. No hubo segmentación ni tercera generación.
- FFmpeg: recorte de silencios de borde y, solo si era necesario, `atempo` para el rango de duración.
- Duración: **39.856 s**; códec `mp3`; file: Audio file with ID3 version 2.4.0, contains: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; bytes 694981; SHA256 `f143854e6d778a9c375e37838cea7067a449abb5b41073628aab274405121401`.
- QA Whisper: score=0.029; proporción de longitud=0.015; contenido completo=False.
- Whisper: Adiós.
## mision_5_briefing.mp3 — SEGUNDO INTENTO BASE BLOQUEADO CONTENIDO 2026-12-08T06:17:56.684831+00:00
- Voz `default`; endpoint `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; modelo `alias-voice-drama3`; velocidad API predeterminada.
- Este fue el segundo y último intento completo del audio. No hubo segmentación ni tercera generación.
- FFmpeg: recorte de silencios de borde y, solo si era necesario, `atempo` para el rango de duración.
- Duración: **39.924 s**; códec `mp3`; file: Audio file with ID3 version 2.4.0, contains: MPEG ADTS, layer III, v1, variable bitrate, 44.1 kHz, Monaural; bytes 592171; SHA256 `8d8b6d1217bb8879fa017d862d620c7e2c0bcc2926d7eb42e7089c8fc580c64f`.
- QA Whisper: score=0.352; proporción de longitud=0.222; contenido completo=False.
- Whisper: El patio de contenedores tiene curar sección de fatura que sugiere mera superior inferior que no.

## repaso_micro_1_sustitucion.mp3 — CIERRE BLOQUEADO
- Voz: `default`; endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; modelo: `alias-voice-drama3`.
- Duración final: **40.003 s**; MP3 real verificado con `file(1)` y `ffprobe`.
- Se revisaron el intento crudo inicial y el segundo: ambos truncan el guion. No se hizo una tercera generación completa.
- QA Whisper final: score=0.284; proporción de longitud=0.257; estado **BLOQUEADO_DRAMA3_CONTENIDO_INCOMPLETO**.

## liate.mp3 — CIERRE BLOQUEADO
- Voz: `default`; endpoint: `POST https://api.blablador.fz-juelich.de/v1/audio/speech`; modelo: `alias-voice-drama3`.
- El intento almacenado en `attempts/liate_attempt1.audio` midió 92.694 s y Whisper solo reconoció «¡Pum!», no el mnemotécnico.
- Sin otra síntesis, se aplicó FFmpeg `atempo=2.0,atempo=1.1586757` y se obtuvo **40.011 s**. `file(1)` y `ffprobe` confirman MP3 real, 44.1 kHz, mono.
- El ajuste de tiempo no corrige el texto. Estado **BLOQUEADO_DRAMA3_CONTENIDO_INCOMPLETO**, score=0.020. La prueba segmentada quedó detenida y sus fragmentos no se incorporaron al archivo.

## Resumen final de aceptación
- **LISTOS con contenido completo verificado:** `mision_1_briefing.mp3` (39.978 s, score 0.962) y `mision_2_briefing.mp3` (39.978 s, score 0.950).
- **BLOQUEADOS por contenido:** los cinco repasos, los briefings 3–5 y `liate.mp3`. Todos tienen envoltorio MP3 y duración válida, pero eso no se presenta como éxito del encargo.
- Inventario completo con duraciones, hashes, salida `file(1)`, transcripciones Whisper y estados: `verificacion.json`.
