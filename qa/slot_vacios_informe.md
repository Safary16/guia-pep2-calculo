# 🔍 Cazador de Slots Vacíos — Informe EN VIVO

**Web**: https://safary16.github.io/guia-pep2-calculo/ (EN VIVO, verificado 2026-12-08 15:5x)
**Método**: Playwright chromium, móvil 390×844 (dsf 2), recorre las 21 pantallas del mapa con `G.Modo.ver()`, captura full-page + DOM probe (contenedores visibles vacíos, texto 'undefined/NaN/[object', imgs rotas, canvas) + view_image de cada captura.
**Estado**: EN CURSO — informe parcial 1/4 (2 capturas revisadas: mapa ✅, prólogo ❌ P0).

## 🔴 HALLAZGO P0 GLOBAL — 10 de 21 pantallas del mapa salen EN BLANCO

Al tocar en el mapa las pantallas **Prólogo, Campaña, M6, M7, Minijefe, JEFE, Torre(≠flashcards?), Taller, y los accesos Ficha/Vuelo**, la web muestra solo cabecera+nav+footer con **CUERPO TOTALMENTE VACÍO**. Esto es exactamente lo que reportó el dueño: *"hay varios slots donde no hay algo"*.

### Captura que lo prueba
- `qa/slot_03_prologo.png` (780×1688): toca "📖 Prólogo" → hero + nav + **vacío** + footer. MISMA imagen byte a byte (526.344 B) que slot_04_campana, slot_10_mision6, slot_11_mision7, slot_14_minijefe, slot_15_jefe, slot_17_taller, slot_19_flashcards, slot_20_ficha, slot_21_vuelo → 10 capturas idénticas = misma página vacía.

### Causa raíz (diagnóstico DOM en vivo, `qa/slot_diag.py`)
Las 10 pantallas rotas viven **anidadas dentro de `<section class="bloque">` dentro de `<main>`**. El CSS de `modo_puerto.js` hace:

```css
body.modo-puerto > main > section { display:none; }        /* oculta TODAS las secciones hijas de main */
body.modo-puerto .pantalla.activa { display:block; }        /* solo des-oculta el HIJO activo */
```

`G.Modo.ver('slot-prologo')` pone `.activa` en el hijo (que efectivamente queda `display:block` en sí mismo), pero su **padre `section.bloque` sigue `display:none`** → todo el subtree invisible → `getBoundingClientRect() = 0×0`. Las pantallas que SÍ funcionan (mision-1..5, aduanero, torre, lab = hijas directas de `<main>`; audios, prueba = hijas directas de `<body>`) nunca cruzan esa regla.

| Pantalla | Elemento | Padre (oculto) | rect | Veredicto |
|---|---|---|---|---|
| Prólogo 📖 | section#slot-prologo | section.bloque (display:none) | 0×0 | 🔴 P0 EN BLANCO |
| Campaña 🗓️ | div#slot-protocolo | section.bloque (display:none) | 0×0 | 🔴 P0 EN BLANCO |
| M6 ⛓️ Cadena | section#mision-6 | section.bloque (display:none) | 0×0 | 🔴 P0 EN BLANCO |
| M7 ⛰️ Extremos | section#mision-7 | section.bloque (display:none) | 0×0 | 🔴 P0 EN BLANCO |
| Minijefe 🎯 | div#slot-minijefe | section.bloque (display:none) | 0×0 | 🔴 P0 EN BLANCO |
| JEFE 🔥 | div#slot-jefe | section.bloque (display:none) | 0×0 | 🔴 P0 EN BLANCO |
| Taller 📚 | div#slot-taller | section.bloque (display:none) | 0×0 | 🔴 P0 EN BLANCO (texto en DOM: 44.355 chars!) |
| Flashcards | div#slot-flashcards | section.bloque (display:none) | 0×0 | 🔴 P0 EN BLANCO |
| Ficha (XP) | section#slot-ficha | section.bloque (display:none) | 0×0 | 🔴 P0 EN BLANCO (accesible desde HUD "0 XP") |
| Vuelo | section#slot-vuelo | section.bloque (display:none) | 0×0 | 🔴 P0 EN BLANCO |
| Mapa 🗺️ | section#mapa | — | 390×775 | ✅ limpia |
| Prueba Blanca 🖨️ | section#slot-prueba (hija body) | — | 390×2105 | (revisión visual pendiente) |
| M1–M5 | section#mision-N (hijas main) | — | 358×~12000 | (revisión visual pendiente) |
| Lab 🏗️ | section#slot-lab (hija main) | — | 358×2054 | (revisión visual pendiente) |
| Aduanero 🛃 | section#slot-aduanero (hija main) | — | 358×333 | ⚠️ pantalla pequeña, revisar contenido |
| Torre 🗼 | section#slot-torre (hija main) | — | 358×327 | ⚠️ pantalla pequeña, revisar contenido |
| Audios 🎧 | section#slot-audios (hija body) | — | 390×1440 | (revisión visual pendiente) |

**El contenido EXISTE en el DOM** (M6: 5.803 chars, Taller: 44.355 chars, Prólogo: 800) — es 100% problema de presentation CSS, no de datos faltantes.

### Fix sugerido (una línea en modo_puerto.js)
```css
body.modo-puerto > main > section:has(.pantalla.activa) { display:block; }
```
(o mover las 10 secciones a hijas directas de main / sacarlas del alcance del selector). Con `:has()` soportado en todos los navegadores móviles actuales es seguro.

## Tabla de defectos (se completa con revisión visual)

| Pantalla | Defecto | Severity | Captura |
|---|---|---|---|
| Prólogo, Campaña, M6, M7, Minijefe, JEFE, Taller, Flashcards, Ficha, Vuelo | Pantalla EN BLANCO al tocarla en el mapa (contenido del DOM oculto por ancestro display:none) | **P0** ×10 | qa/slot_03_prologo.png (=04,10,11,14,15,17,19,20,21) |

*Se continúa: revisión visual de prueba_blanca, misiones 1-5, lab, aduanero, torre, audios.*
