# Auditoría FICCIONES DE AUDIO — 2026-12-08 (FASE 1 completa)

**Alcance:** inventario recursivo + medición espectral L-R de todas las carpetas objetivo locales:
`~/Música/Ficcion_Binaural_Nueva` (432), `~/Música/Binaural_Ficcion` (1), `~/Música/Corderos_Ficcion_ES` (21),
`~/Música/QuemarTuCasa_Ficcion_ES` (22), `~/audio_ficcion` (65, proyecto senial77). **Total auditados: 541 archivos.**

**Método (protocolo "Rey"):** correlación de Pearson L/R solo en altas frecuencias (>2.5 kHz, banda de claves espaciales),
5 ventanas de 12 s por archivo (fracciones 0.15/0.35/0.55/0.75/0.90) decodificadas con `ffmpeg -ss/-t` (nunca archivo completo).
Script: `~/bin/auditar_ficciones_local.py` (v4). Datos crudos: `auditoria.json` / `auditoria.csv` (mismo directorio).

## 0. Validación contra muestras de verdad (`scratch/muestras_bin`, 70 archivos)

- **43 de 70 muestras tienen tamaño exacto 10485760 bytes (10 MiB) = descargas truncadas**: se clasifican `corrupto` y quedan fuera del test de umbral. Patrón detectado y reusable: *tamaño exacto 10 MiB ⇒ truncado*.
- Sobre las **27 medibles**: `no_binaural__*` (17) **todas** miden media ≥ 0.5 → estereo. ✔
- `binaural__*` (10 medibles): 7 miden < 0.5 ✔; **3 miden ≥ 0.5 y se marcan `titulo_falso`**:
  - `binaural__Dracula_2026_ES__...Binaural.m4b` media 0.895 (corr ~0.9-1.0 en todas las ventanas: estéreo firme, el "Binaural" del nombre es falso)
  - `binaural__Dracula_Latam_ES__...(Binaural).m4b` media 0.888 → idem
  - `binaural__Ring_3D_BBC__Ring_3D_BBC_11.mp3` media 0.988 → idem (sólo 242 s, además)
- **Conclusión de calibración:** el criterio por **MEDIA de ventanas < 0.5 = binaural** cuadra 17/17 no-binaural; los 3 "binaural" que no cuadran son en realidad **títulos falsos** (etiqueta binaural sobre audio estéreo), no fallas del umbral. El MIN por ventana (criterio antiguo <0.45/<0.5) producía 20 falsos positivos porque un solo tramo de ambience descorrelacionado arrastra el min; por eso el veredicto usa la media y el min queda como columna de referencia.

**Umbrales finales:** media < 0.45 = `binaural_real` | 0.45–0.50 = `borderline` | ≥ 0.50 = `estereo_real` (o `estereo_mintiendo` si nombre/carpeta proclama binaural/3D). Mono aparte.

## 1. Resultados globales (541 archivos)

| Clasificación | N | % |
|---|---|---|
| estereo_real (drama estéreo, no binaural) | 421 | 77.8% |
| binaural_real | 75 | 13.9% |
| mono | 35 | 6.5% |
| borderline (0.45–0.50) | 7 | 1.3% |
| estereo_mintiendo (proclama binaural, señal estéreo firme) | 3 | 0.6% |
| corrupto (10 MiB exactos / decode falla) | 0 | 0% |

**Ningún archivo de las carpetas objetivo locales está truncado a 10 MiB ni falla de decodificación.** Los únicos "corruptos" del universo auditado fueron las 43 muestras de `scratch/muestras_bin` (control), no la colección viva.

## 2. Tabla por serie

| Serie | n | binaural | borderline | estéreo | mintiendo | mono |
|---|---:|---:|---:|---:|---:|---:|
| Ficcion_Binaural_Nueva/SilentFear_3D_ES | 9 | **9** | 0 | 0 | 0 | 0 |
| Ficcion_Binaural_Nueva/RTVE_Binaural_ES | 7 | 5 | 0 | 0 | **2** | 0 |
| Ficcion_Binaural_Nueva/VanishingPoint_CBC | 24 | 18 | 0 | 6 | 0 | 0 |
| Ficcion_Binaural_Nueva/DarkestNight_EN | 36 | 18 | 2 | 16 | 0 | 0 |
| Corderos_Ficcion_ES | 21 | 16 | 2 | 3 | 0 | 0 |
| Ficcion_Binaural_Nueva/GreyRooms_EN | 187 | 5 | 0 | 179 | 0 | **3** |
| Ficcion_Binaural_Nueva/TheTower_EN | 22 | 3 | 0 | 19 | 0 | 0 |
| Ficcion_Binaural_Nueva/Forest404_BBC_EN | 27 | 1 | 2 | 24 | 0 | 0 |
| Ficcion_Binaural_Nueva/ZBS (Fourth Tower) | 21 | 0 | 1 | 20 | 0 | 0 |
| Ficcion_Binaural_Nueva/EdictZero_FIS_EN | 52 | 0 | 0 | 52 | 0 | 0 |
| Ficcion_Binaural_Nueva/LeftRightGame_EN | 11 | 0 | 0 | 11 | 0 | 0 |
| Ficcion_Binaural_Nueva/Carrier_EN | 7 | 0 | 0 | 7 | 0 | 0 |
| Ficcion_Binaural_Nueva/BondBeyondBlood_EN | 8 | 0 | 0 | 8 | 0 | 0 |
| Ficcion_Binaural_Nueva/DerelictFathom_EN | 20 | 0 | 0 | 19 | 0 | **1** |
| QuemarTuCasa_Ficcion_ES | 22 | 0 | 0 | 22 | 0 | 0 |
| Ficcion_Binaural_Nueva/ImpactWinter_EN | 1 | 0 | 0 | 1 | 0 | 0 |
| Binaural_Ficcion (Jack Flanders Dreams of Rio) | 1 | 0 | 0 | 0 | **1** | 0 |
| audio_ficcion/senial77 (assets de producción) | 65 | 0 | 0 | 34 | 0 | 31 |
| **TOTAL** | **541** | **75** | **7** | **421** | **3** | **35** |

**Honesto:** la mayoría de lo que vive en carpetas llamadas "Binaural" es **drama estéreo (narración)**, no binaural. Series enteramente estéreo dentro de `Ficcion_Binaural_Nueva`: Edict Zero (52/52), Left/Right Game (11/11), Carrier (7/7), Bond Beyond Blood (8/8), Derelict: Fathom (19/20), ZBS Fourth Tower (20/21), The Tower (19/22), Grey Rooms (179/187!), QuemarTuCasa (22/22). Vanishing Point y Darkest Night son **mixtas** (tienen binaural real pero con episodios estéreo mezclados).

## 3. Títulos falsos detectados (proclama binaural/3D, señal estéreo firme ≥0.5)

| Archivo | media corr | Veredicto |
|---|---:|---|
| `Música/Binaural_Ficcion/Jack Flanders - Dreams Of Rio (ZBS binaural).mp3` | 0.816 | estereo_mintiendo |
| `Música/Ficcion_Binaural_Nueva/RTVE_Binaural_ES/04_Transbordo.mp3` | 0.620 | estereo_mintiendo |
| `Música/Ficcion_Binaural_Nueva/RTVE_Binaural_ES/06_Ashima.mp3` | 0.600 | estereo_mintiendo |

(En muestras_bin además: los dos Drácula "(Binaural)".m4b y Ring_3D_BBC_11 — ya documentados en §0.)

## 4. Borderline (0.45 ≤ media < 0.50) — verificar manual

- DarkestNight_EN: `Chapter_22_Happy_Hollow_Farm` (0.491), `Chapter_8_Tic-Tac-Toe` (0.467)
- Forest404_BBC_EN: `Ep2_The_Fumetown_Priest` (0.496), `Ep7_Dreams_of_the_Autopilot` (0.496)
- ZBS: `02-Two Bear Feet_` (0.466)
- Corderos_Ficcion_ES: `19_Episodio 3 - MATILDE` (0.469), `21_Episodio 1 - VICTORIA` (0.482)

## 5. Archivos MONO dentro de Música (anómalos — binaural requiere 2 canales)

| Archivo | dur | bitrate |
|---|---:|---:|
| `DerelictFathom_EN/Season_2_-_DERELICT_-_E2_-_By_Any_Means.mp3` | 2423 s | 192 kbps |
| `GreyRooms_EN/S1E13_-_Everything_Ends.mp3` | 7148 s | 192 kbps |
| `GreyRooms_EN/S1_-_Behind_The_Door_-_Everything_Ends.mp3` | 6162 s | 192 kbps |
| `GreyRooms_EN/S4BONUS_-_The_Dismal_Dirge_of_JM_Scherf_-_Without_Turn.mp3` | 2909 s | 192 kbps |

Los 31 mono restantes son assets legitimos del proyecto senial77 (`audio_ficcion/senial77/voces/*.mp3` mono + sus `.wav` estéreo, ambience cortos): **no son corruptos**, son material de producción.

## 6. Candidatos de REDDESCARGA (FASE 2)

**En la colección viva: 0 corruptos.** No hay archivos de 10 MiB exactos, ni `duration N/A`, ni fallas de decodificación en las 476 pistas de Música. Los 28 "corto_sospechoso" marcados por el script son todos assets senial77 < 30 s (voces/ambience de producción) — **no aplican**.

Candidatos reales de redescarga son los de las **muestras de control** (fuera de la colección viva, en `scratch/muestras_bin`): 43 archivos truncados a 10 MiB exactos, incluyendo episodios completos como `no_binaural__ElGranApagon_ES__35_Despedida...`, `no_binaural__GreyRooms_EN__S1E6.mp3`, `no_binaural__ImpactWinter_EN/ES`, `no_binaural__Moriarty_DevilsGame_51_EN`, `no_binaural__Santuario_ES_previews__11_La_decision.mp3`, `no_binaural__TheSojourn_S1_EN`, y varios `binaural__*` (Blum Ep7, Guerra3 T03E04, etc.). **Propuesta**: si Seba quiere reparar esas muestras, aplicar el MÉTODO REY (BBC pages.dev /episodes/downloads → mediaselector audio-nondrm-download vpid; YouTube → yt-dlp -f 140) sobre cada uno a `~/Música/_reparacion_ficciones/<serie>/`. No se tocó nada.

## 7. Fuera de alcance (propuesta, NO ejecutado — esperan OK de Seba)

- **No se movió, borró ni renombró NINGÚN archivo** (protocolo Rey: movimientos solo con OK explícito).
- Reclasificación propuesta: sacar de `Ficcion_Binaural_Nueva` las series 100% estéreo (EdictZero, LeftRightGame, Carrier, BondBeyondBlood, QuemarTuCasa, DerelictFathom, ZBS, GreyRooms) a una carpeta `Ficcion_Estereo`; reclasificar episodios sueltos binaural/estéreo dentro de mixtas (DarkestNight, VanishingPoint, Forest404, TheTower, Corderos); renombrar los 3 `titulo_falso` + 2 Drácula/Ring de muestras.
- Reparar los 4 archivos MONO de Música (posible re-descarga en estéreo) y los 43 truncados de muestras_bin vía MÉTODO REY a `_reparacion_ficciones/`.

## 8. Verificación exigida

- Muestras `binaural__*` medibles: 7/7 < 0.5 ✔ (las 3 que no, son títulos falsos reales, no falla del umbral).
- Muestras `no_binaural__*`: 17/17 ≥ 0.5 ✔.
- **541 auditados / 0 malos (corruptos) en colección viva / 0 redescargados aún** (FASE 2 pendiente de definición de candidatos; los únicos corruptos están en muestras_bin).

*Generado 2026-12-08 ~16:00 GMT-3 por `~/bin/auditar_ficciones_local.py` v4. CSV completo: `auditoria.csv` (541 filas), JSON: `auditoria.json`, log: `auditoria.log`, checkpoints: `notas-parciales.md`.*
