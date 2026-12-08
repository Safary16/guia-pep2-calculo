# Notas parciales — QA visual guía-pep2-calculo (LIVE)
Fecha: 2026-12-08 · Revisor: subagente multimodal (QA VISUAL)
Sitio: https://safary16.github.io/guia-pep2-calculo/ · Capturas en este directorio.
Viewport móvil 390×844 (dsf=2), escritorio 1440×900. Sin errores JS en consola (ambos viewports).
Recon DOM: 12 slots renderizados, 6/6 imágenes OK (portada + 5 emblemas), video_intro.mp4 presente, 11 audios, 2 sliders, 90 details, 3 canvas. Sin overflow horizontal en móvil (scrollW 390 = innerW).

## BLOQUE 1 — portada + prólogo + campaña (mobile) ✅ revisado
- **portada_prologo_mobile_1**: hero con imagen real (grúa portuaria al atardecer con la ∫ gigante) carga perfecto, borde redondeado, nitido. Eyebrow ámbar "TORRE DE CONTROL · PEP 2 · CÁLCULO USACH" legible. H1 blanco fuerte, lema muted legible. Nav de chips (Campaña/M1-M4…) scrolleable con M4 cortado en el borde derecho = comportamiento esperado de nav horizontal, aceptable. Barra "Progreso 0%" fija abajo visible. **Vista OK.**
- **portada_prologo_mobile_2**: prólogo "📖 Prólogo de Safari" — tipografía limpia, interlineado correcto, sin cortes. **OK.**
- **campana_mobile_1**: checklist de 13 ítems con checkboxes, texto bold + detalle muted, legible. Ítem 13 cortado a mitad de viewport = scroll normal. **Observación P2**: checkboxes nativos pequeños (~18-20px) — tap target <44px en móvil (confirmado por chequeo JS: 15 targets chicos por vista, la mayoría estos checkboxes + controles de audio nativos).
- Pendiente: verificar si los checkboxes tienen label clicable grande (el ítem completo puede ser el target).

## BLOQUE 2 — Misión 1 completa + Taller (mobile) ✅ revisado
- **mision1_mobile_s1**: título "M1 — El Contenedor Camuflado" + emblema (escudo dorado, carga), briefing narrativo legible, details "Recuperación a ciegas", bloque Matemática con fórmula Unicode inline. OK.
- **mision1_mobile_s2/s3/s4**: tarjetas de ejercicio con input "tu respuesta (Unicode, ej: 1/2…" + botones Verificar/Ver pasos (buenos tap targets ~48px). **P2**: placeholder del input cortado a la mitad ("ej: 1/2," truncado) — el input es angosto y el placeholder se corta; feo pero funcional.
- **mision1_mobile_s5**: "🔍 Inspector de contenedores" — pasos numerados en chips, se lee bien; layout levemente irregular (chips de distinto ancho) pero aceptable.
- **mision1_mobile_s6**: recuadro ámbar "Así se escribe en la prueba" + 4 tarjetas trampa (borde rosa) + details "① Ejemplo completo comentado". Jerarquía clara, colores coherentes. OK.
- **taller_mobile_s1**: details abierto muestra solución paso a paso. **P2**: la solución usa notación cruda `x^4/4 + 5*x^2/2 - 7*x + C` (asteriscos/caret) en vez de Unicode como el resto de la guía — inconsistencia cosmética; se lee bien.
- **Hallazgo UX (P2)**: El Aduanero en estado inicial muestra la carta con un simple "—" y NO hay botón visible de "empezar": el juego arranca recién al tocar una de las 3 clasificación. Un alumno puede creer que está roto/vacío. Fix: carta inicial con "Toca una clasificación para empezar" o botón ▶ Empezar.
- **aduanero tras click**: funciona — timer "⏱ 86s · 🎯 0 · 🔥 x0 · 1/15", integral ∫dx/√(5x+8) visible, botón elegido resaltado agua, veredicto "❌ era ninguna. arctan directo". OK (veredicto en minúsculas, P2 estilo).
- **torre_mobile**: veredicto "SIN DATOS DE VUELO" (estado vacío rojo/rosa), "Errores últimas 24 h: 0", orden de la torre + botón Ficha de aptitud. Legible, OK.
- **flashcards_mobile_volteada**: tarjeta volteada muestra respuesta cruda `x^(n+1)/(n+1)+C` + botones Mal/Dudoso/Bien. Funciona; mismo P2 de notación cruda. Layout Bien abajo centrado ancho completo: aceptable.

## BLOQUE 3 — desktop + cierre ✅
- Desktop M1/taller/aduanero/torre/flashcards/audios revisados: todo OK salvo P2s ya listados (placeholder cortado, notación cruda, audios columna angosta, summaries 26px).
- Chequeo tap-targets JS: los 15 targets <44px por vista son exclusivamente `<summary>` de 26px (lecciones extendidas). Inputs/botones principales ≥48px.
- DOM verificado: el texto de soluciones SÍ contiene ∫ real (los glifos "J/f" en capturas son artefacto de fuente del Chromium headless, NO defecto del sitio).
- Informe final escrito en visual_informe.md. Veredicto: LISTO PARA EXAMEN = SÍ (0 P0, 1 P1, 6 P2).
