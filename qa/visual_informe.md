# QA Visual — Informe final
**Sitio:** https://safary16.github.io/guia-pep2-calculo/ (LIVE, no file://)
**Fecha:** 2026-12-08 06:3x GMT-3 · **Revisor:** subagente multimodal (vista Qwen4-35B)
**Método:** Playwright (Chromium) + inspección visual captura-a-captura con view_image.
**Viewports:** móvil 390×844 (dsf 2) y escritorio 1440×900. **30 capturas** en `qa/` (`*.png`), scripts `recon*.py`, `capturas*.py`, `aduanero_probe.py`.

## Estado técnico de partida (recon DOM)
- 0 errores JS en consola en ambos viewports (carga + interacción).
- Sin overflow horizontal en móvil (scrollWidth 390 = innerWidth 390).
- Medios: portada_hero.png OK (1536px), 5/5 emblemas M1–M5 OK, video_intro.mp4 presente, 11 audios (preload=none), 2 sliders del lab, 90 details, 3 canvas.

## Descripción por vista (lo que se VE)

### Portada + Prólogo
- **Móvil:** hero con imagen real (grúa portuaria al atardecer con la ∫ gigante) nítido y bien recortado; eyebrow ámbar legible; H1 blanco fuerte; lema muted legible; nav de chips scrolleable (M4 cortado en el borde = comportamiento esperado del carrusel); barra "Progreso 0%" fija abajo. **OK.**
- **Escritorio:** hero centrado (max 960), nav completo visible (Campaña…Taller), sin espacio desperdiciado anómalo. **OK.**

### Campaña
Checklist numerado de ~15 ítems con checkbox + hora bold + detalle muted. Legible, jerarquía clara en ambos viewports. **OK** (salvo tap-targets, ver tabla).

### Misión 1 completa (emblema + briefing + concepto + ejemplo)
- Título + emblema dorado (escudo) arriba a la derecha; briefing narrativo legible; details "🧠 Recuperación a ciegas"; bloque Matemática con fórmula Unicode inline correcta; 12+ tarjetas de ejercicio con input + botones Verificar/Ver pasos (tap targets ~48px, bien); "🔍 Inspector de contenedores" con pasos numerados en chips; recuadro ámbar "Así se escribe en la prueba"; 4 tarjetas trampa con borde rosa; "① Ejemplo completo comentado" expandido con 5 pasos. Jerarquía y coherencia ámbar/agua correctas. **OK** (con P2s de la tabla).

### Taller (1 details abierto)
Solución paso a paso visible y legible; lista de details colapsados con referencia de guía/ítem. **OK** (P2 notación cruda).

### El Aduanero (juego)
- **Estado inicial: la carta muestra solo "—" en un panel grande y vacío, sin botón "empezar" visible.** El juego arranca recién al tocar una de las 3 clasificaciones. Funciona, pero a primera vista parece roto/vacío. **P1 (feo grave en elemento clave).**
- Tras el primer click: timer "⏱ 86s · 🎯 0 · 🔥 x0 · 1/15", integral ∫dx/√(5x+8) renderizada, botón elegido resaltado en agua, veredicto "❌ era ninguna. arctan directo". Mecánica visible y operativa. **OK post-start.**

### Lab de Sensores (sliders)
Los dos sliders (Grúa acumuladora, Canal del contador) visibles con thumb ámbar grande; canvas del canal renderiza curva cian + área sombreada + marcador ámbar punteado "f(x)=3,00 / x=1,57"; readout gigante "4,14 TEU" en agua; tarjetas A(x)/a(x). **Excelente, la mejor vista.**

### El Jefe
"🔥 EL JEFE — ∫x·cos x dx" + descripción + botón "⚔️ Enfrentar al Jefe"; debajo "🛫 Vuelo de Repaso" + "Despegar (12 ítems mezclados)". Legible, botones bien. **OK.**

### La Torre (veredicto)
Veredicto "SIN DATOS DE VUELO" en caja roja/rosa (estado vacío correcto pre-examen), "Errores últimas 24 h: 0", orden de la torre + botón Ficha de aptitud. **OK.**

### Flashcards
Tarjeta "∫ xⁿ dx (n≠−1)" + botón Voltear; al voltear muestra respuesta + Mal/Dudoso/Bien (3 botones). Contador "Repaso del día: 75 tarjetas". **OK** (P2 notación cruda de la respuesta).

### Audios (dock)
- **Móvil:** 11 reproductores nativos con labels 🎙️, apilados, usables. **OK.**
- **Escritorio:** columna angosta a la izquierda (~280px de player) con gran vacío a la derecha. **P2 cosmético.**

## Tabla de defectos

| # | Defecto (lo que se ve) | Severidad | Fix propuesto |
|---|---|---|---|
| 1 | El Aduanero en estado inicial muestra la carta con solo "—" y ningún affordance de inicio; el panel vacío grande parece roto hasta que el alumno toca una clasificación | **P1** | Carta inicial con texto "▶ Toca una clasificación para empezar el escáner (90s)" o botón Empezar explícito |
| 2 | Placeholder del input de respuesta cortado: "tu respuesta (Unicode, ej: 1/2," se trunca a mitad en móvil y escritorio (input ~200px) | P2 | Acortar placeholder a "tu respuesta (ej: 1/2)" o ensanchar el input / fuente 15px |
| 3 | Notación matemática cruda inconsistente: respuestas y flashcards usan `x^4/4 + 5*x^2/2` / `x^(n+1)/(n+1)+C` (caret+asterisco) mientras el resto de la guía usa Unicode (∫, ², ⁿ). Entendible que la "Respuesta" sea copy-pasteable, pero la respuesta de flashcards podría ir en Unicode + la cruda como aria/copy | P2 | Doble render: línea grande en Unicode + línea pequeña monoespaciada con la forma cruda |
| 4 | ~15 `<summary>` de details con alto 26px (<44px mínimo táctil) — son los summaries de las lecciones extendidas (M6/M7 etc.), no los .detalles principales (esos sí tienen min-height 48px) | P2 | Aplicar `min-height:44px; display:flex; align-items:center` a todos los summary del sitio |
| 5 | Veredicto del Aduanero en minúsculas y sin estilo: "❌ era ninguna. arctan directo" | P2 | Capitalizar + usar clase .veredicto.nivelN ya existente |
| 6 | Audios en escritorio: players nativos de ~280px alineados a la izquierda con mucho vacío; en móvil ocupa ~11 pantallas de scroll | P2 | Grilla 2 columnas en escritorio; colapsar el dock en `<details>` "🎧 Audios (11)" |
| 7 | Duplicación de títulos: sección "🗼 CONTROL DE APTITUD — La Torre" y más abajo un h2 "Torre de control" justo antes de Flashcards | P2 | Renombrar el h2 o moverlo |

**P0: 0 · P1: 1 · P2: 6**

## Lo que está bien (para no tocarlo)
- Paleta ámbar/agua coherente en las 10 vistas; contraste global bueno en tema oscuro (texto #e8eef7 sobre #0b1220, muted #9db0c8 legible).
- Sin overflow horizontal móvil, sin errores JS, nav sticky funcional, barra de progreso persistente.
- Lab de Sensores: canvas + sliders + readout = vista impecable.
- Emblemas y hero cargan reales (no placeholders rotos).

## Veredicto: **¿Listo para examen? SÍ** ✅
Sin P0. La única P1 (estado inicial del Aduanero) es de percepción/arranque, no bloquea el estudio: el juego funciona al primer toque. Recomendable corregir #1 y #2 antes del examen (5 min de trabajo); el resto puede esperar.
