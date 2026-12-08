# Checkpoint de transcripción — Clase 11 / Semana 12

- Duración total: **90:09,92** (5.409,92 s).
- Preparación: audio mono WAV 16 kHz; **23 chunks** de 240 s (último: 129,92 s).
- Fuente: el MP4 original no tenía pista de audio; se recuperó el audio español de la misma grabación Vimeo 1250391862, con duración concordante de 5.409,96 s.
- Motor: Blablador `faster-whisper-large-v3`; máximo 4 solicitudes paralelas; 1 reintento por chunk.
- Incidencia 01:34 GMT-3: tras completar 000–007, el servicio devolvió HTTP 400 `Unsupported model or no available clients`, HTTP 404 `No backend` y un 429. Se detuvo el lote y no se reprocesaron los ocho chunks terminados.
- Diagnóstico: `GET /v1/models` siguió listando únicamente `faster-whisper-large-v3`; `/v1/audio/transcriptions`, `/translations` y `/speech` admiten POST (OPTIONS/GET devuelven 405). Un probe externo de 1 s con silencio devolvió HTTP 200 a las 01:37, confirmando que el backend volvió. Se reanudó solo 008–022, secuencialmente para no volver a saturar el backend.

## Estado: 23/23 chunks completados

| Chunk | Intervalo | Caracteres | Segmentos | Intentos | Archivo |
|---:|:---:|---:|---:|---:|:---|
| 000 | 00:00–04:00 | 2892 | 83 | 1 | [chunk_000.md](chunks/chunk_000.md) |
| 001 | 04:00–08:00 | 2462 | 92 | 1 | [chunk_001.md](chunks/chunk_001.md) |
| 002 | 08:00–12:00 | 2508 | 54 | 1 | [chunk_002.md](chunks/chunk_002.md) |
| 003 | 12:00–16:00 | 2961 | 173 | 1 | [chunk_003.md](chunks/chunk_003.md) |
| 004 | 16:00–20:00 | 3124 | 21 | 1 | [chunk_004.md](chunks/chunk_004.md) |
| 005 | 20:00–24:00 | 2332 | 102 | 1 | [chunk_005.md](chunks/chunk_005.md) |
| 006 | 24:00–28:00 | 2225 | 27 | 1 | [chunk_006.md](chunks/chunk_006.md) |
| 007 | 28:00–32:00 | 2449 | 78 | 1 | [chunk_007.md](chunks/chunk_007.md) |
| 008 | 32:00–36:00 | 1135 | 54 | 1 | [chunk_008.md](chunks/chunk_008.md) |
| 009 | 36:00–40:00 | 1606 | 82 | 1 | [chunk_009.md](chunks/chunk_009.md) |
| 010 | 40:00–44:00 | 512 | 23 | 1 | [chunk_010.md](chunks/chunk_010.md) |
| 011 | 44:00–48:00 | 174 | 0 | 2 | [chunk_011.md](chunks/chunk_011.md) |
| 012 | 48:00–52:00 | 174 | 0 | 2 | [chunk_012.md](chunks/chunk_012.md) |
| 013 | 52:00–56:00 | 1292 | 9 | 1 | [chunk_013.md](chunks/chunk_013.md) |
| 014 | 56:00–60:00 | 2831 | 13 | 1 | [chunk_014.md](chunks/chunk_014.md) |
| 015 | 60:00–64:00 | 2989 | 116 | 1 | [chunk_015.md](chunks/chunk_015.md) |
| 016 | 64:00–68:00 | 3410 | 118 | 1 | [chunk_016.md](chunks/chunk_016.md) |
| 017 | 68:00–72:00 | 2377 | 350 | 1 | [chunk_017.md](chunks/chunk_017.md) |
| 018 | 72:00–76:00 | 1917 | 137 | 1 | [chunk_018.md](chunks/chunk_018.md) |
| 019 | 76:00–80:00 | 1545 | 88 | 1 | [chunk_019.md](chunks/chunk_019.md) |
| 020 | 80:00–84:00 | 1538 | 25 | 1 | [chunk_020.md](chunks/chunk_020.md) |
| 021 | 84:00–88:00 | 1918 | 26 | 1 | [chunk_021.md](chunks/chunk_021.md) |
| 022 | 88:00–90:09 | 1574 | 33 | 1 | [chunk_022.md](chunks/chunk_022.md) |

**Pendientes:** ninguno; transcripción completa.

**Último checkpoint (UTC):** 2026-12-08T04:50:07.196165+00:00

Cada resultado crudo está en `chunks/chunk_NNN.json`; su texto con tiempos globales está en `chunks/chunk_NNN.md`.
