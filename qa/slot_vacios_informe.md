# 🔍 Cazador de Slots Vacíos — Informe FINAL EN VIVO

**Web**: https://safary16.github.io/guia-pep2-calculo/ (EN VIVO)
**Fecha**: 2026-12-08 ~16:0x (GMT-3) · **Método**: Playwright chromium móvil 390×844 (dsf 2, is_mobile, taps reales), recorrido de las 21 pantallas del mapa vía botón leyenda + nodo SVG + hash profundo, captura full-page de cada una + DOM probe (cajas visibles vacías con fondo/borde, texto `undefined/NaN/[object/null`, imgs rotas, canvas) + `view_image` de cada captura + verificación con tap real y deep-link.
**Scripts**: `qa/slot_capture.py` (recorrido+capturas+probe), `qa/slot_diag.py` (cadena de ancestros), resultados crudos en `qa/slot_probe_results.json`.

## VEREDICTO

**El reporte del dueño es TRUE Y ES SISTEMÁTICO.** 10 de 21 pantallas del mapa salen **EN BLANCO** al tocarlas (solo cabecera + nav + vacío + footer). No es contenido faltante: **los datos existen en el DOM** (Taller tiene 44.355 caracteres ocultos) — es un bug de presentación en `src/modo_puerto.js`. Además, la sección Prueba Blanca **se filtra debajo del footer** en todas las pantallas hasta que se visita una vez. **Conteo: 10× P0 + 1× P1 + 1× P2. Todo reparável con ~2 líneas.** Las demás 11 pantallas están limpias (los subrayados de La Prueba Blanca y los campos Nombre/Curso/Fecha son diseño intencional de ficha de examen — NO defectos).

## 🔴 P0 — 10 pantallas EN BLANCO (mismo root cause)

| # | Pantalla del mapa | Elemento | Contenido en DOM | rect | Captura |
|---|---|---|---|---|---|
| 1 | 📖 Prólogo | section#slot-prologo | 800 chars | 0×0 | `qa/slot_03_prologo.png` |
| 2 | 🗓️ Campaña | div#slot-protocolo | 2.801 chars | 0×0 | `qa/slot_04_campana.png` |
| 3 | M6 ⛓️ Cadena | section#mision-6 | 5.803 chars | 0×0 | `qa/slot_10_mision6.png` |
| 4 | M7 ⛰️ Extremos | section#mision-7 | 6.996 chars | 0×0 | `qa/slot_11_mision7.png` |
| 5 | 🎯 Minijefe | div#slot-minijefe | 676 chars | 0×0 | `qa/slot_14_minijefe.png` |
| 6 | 🔥 JEFE | div#slot-jefe | 192 chars | 0×0 | `qa/slot_15_jefe.png` |
| 7 | 📚 Taller | div#slot-taller | **44.355 chars** | 0×0 | `qa/slot_17_taller.png` |
| 8 | 🃏 Flashcards | div#slot-flashcards | 146 chars | 0×0 | `qa/slot_19_flashcards.png` |
| 9 | 🪪 Ficha XP (botón "0 XP" del HUD) | section#slot-ficha | 208 chars | 0×0 | `qa/slot_20_ficha.png` |
| 10 | ✈️ Vuelo (registro de vuelo) | section#slot-vuelo | 155 chars | 0×0 | `qa/slot_21_vuelo.png` |

**Prueba irrefutable**: las 10 capturas son **idénticas byte a byte (526.344 B)** — la misma página vacía. Verificada también con **tap real** (`qa/slot_tap_jefe_real.png`: toca "🎯 Minijefe/JEFE" desde el mapa → blanco) y **deep-link** (`qa/slot_hash_taller.png`: `#slot-taller` directo → blanco). Los 3 caminos de navegación (botón leyenda, nodo SVG del mapa, URL con hash) caen en el mismo agujero.

### Root cause (diagnóstico DOM en vivo — `qa/slot_diag.py`)
Las 10 pantallas rotas están **anidadas dentro de `<section class="bloque">` hijo de `<main>`**. En `src/modo_puerto.js`:

```css
body.modo-puerto > main > section { display:none; }   /* ← oculta el section.bloque PADRE */
body.modo-puerto .pantalla.activa { display:block; }  /* ← solo des-oculta el HIJO activo */
```

`G.Modo.ver(id)` pone `.activa` en el hijo (él mismo queda `display:block`), pero el **padre `section.bloque` nunca recibe `.activa` y queda `display:none`** → todo el subtree invisible. Las 11 pantallas que sí funcionan son hijas directas de `<main>` (mision-1..5, aduanero, torre, lab — reciben `.activa` sobre el propio elemento que matchea la regla) o de `<body>` (audios, prueba).

### Fix sugerido (1 línea en modo_puerto.js, tras la regla existente)
```css
body.modo-puerto > main > section:has(.pantalla.activa) { display:block; }
```
`:has()` está soportado en todo móvil moderno. Alternativa sin `:has()`: en `G.Modo.boot`, además de `.pantalla` al hijo, mostrar el ancestro: `el.closest('main > section')?.style.setProperty('display','block')` gestionado en `ver()`.

## 🟠 P1 — Prueba Blanca SE FILTRA debajo del footer (en todas las pantallas)

`src/prueba_blanca.js` crea `#slot-prueba` con `document.body.appendChild(el)` y **nunca le agrega la clase `.pantalla` al crearla** (boot de modo_puerto ya pasó; el botón solo existe 450 ms después). Resultado medido en carga fresca desde el MAPA: `cls:''`, `display:block`, `top:1447px`, `height:1.999px`, `docH:3554px` — **el 56% del documento es la hoja de examen colando tras el footer**, visible al scrollear en CUALQUIER pantalla (mapa, M1…) hasta que el usuario visita Prueba Blanca una vez (recién entonces `ver()` le agrega `.pantalla` y la esconde).

- **Captura**: `qa/slot_fuga_prueba_mapa.png` (estando en el Mapa, scroll abajo: los 8 ítems del simulacro salen debajo del footer) y `qa/slot_fuga_prueba_m1.png` (igual tras tap M1).
- **Fix sugerido (1 línea)**: en `G.Prueba.render`, al crear el elemento: `el.className = 'pantalla';` (queda oculto como las demás hasta que `ver('slot-prueba')` lo active).

## 🟡 P2 — cosméticos

| Pantalla | Detalle | Captura |
|---|---|---|
| 🗼 Torre | "Errores últimas 24 h: 0 · **—**" — el trailing "· —" parece placeholder huérfano; es el estado "sin datos" (funcional, pero confunde) | `qa/slot_16_torre.png` |

## ✅ Pantallas limpias (revisadas una a una con view_image)

| Pantalla | Estado |
|---|---|
| 🗺️ Mapa | Limpia: SVG del puerto + 17 botones leyenda + Prueba Blanca. (`qa/slot_01_mapa.png`) |
| 🖨️ Prueba Blanca (visitada) | Limpia. Los campos "Nombre: ____ Fecha: ____ Curso:" y las rayas `____`/guiones dashed son **diseño intencional de ficha de examen en papel** (se imprime y se llena a lápiz) — NO defecto. Reloj 74:54 corre, pauta con 8 detalles. (`qa/slot_02_prueba_blanca.png`) |
| M1 | Limpia completa (6 segmentos revisados): emblema carga, briefing, recuperación, concepto, 11 ejercicios con método+respuesta+pistas+solución, inspector, recuadro ámbar, 4 trampas, clase 5 min. (`qa/slot_05_mision1.png`, `qa/m1_seg1..6.png`) |
| M2, M3, M4, M5 | Limpias (top+bot revisados + probe DOM idéntico a M1: sin cajas vacías salvo inputs de respuesta intencionales). (`qa/slot_06..09_*.png`, `qa/m2_top/bot.png`…`m5_top/bot.png`) |
| 🏗️ Lab | Limpia: ambos canvas PINTAN (gauge de la grúa 0.0 m/s + curva del canal dibujada), sliders y veredictos con valores. (`qa/slot_12_lab.png`) |
| 🛃 Aduanero | Limpia: intro + "▶ Toca una clasificación…" + 3 botones (Sustitución/Por partes/Ninguna). Pantalla corta = estado inicial por diseño. (`qa/slot_13_aduanero.png`) |
| 🗼 Torre | Funciona (ver P2 arriba). (`qa/slot_16_torre.png`) |
| 🎧 Audios | Limpia: 12 reproductores + tráiler con controles; todos los media responden 200 (liate.mp3, mision_1_briefing.mp3, video_intro.mp4, portada_hero.png verificados). (`qa/slot_18_audios.png`) |

## Barridos y sin hallazgos
- Texto `undefined` / `NaN` / `[object Object]` / `null`: **0 en las 21 pantallas**.
- Imágenes rotas: **0** (emblemas M1-M5 y hero cargan).
- Errores de consola JS / pageerror: **0**.
- Slots `:empty` del CSS original: **0** (el CSS ya los ocultaba y ninguno quedó a la vista).
- Carruseles en blanco: no aplica (flashcards vive en la pantalla rota #8).

## Resumen ejecutivo
**11 huecos reales: 10 P0 (pantallas enteras en blanco por CSS de modo_puerto) + 1 P1 (Prueba Blanca colando bajo el footer). 1 P2 cosmético.** El contenido nunca se perdió — un arreglo de ~2 líneas (una en `modo_puerto.js`, una en `prueba_blanca.js`) restaura las 10 pantallas y elimina la fuga. Sugerencia de QA post-fix: re-correr `qa/slot_capture.py` y verificar que ninguna captura repita los 526.344 B del blanco.
