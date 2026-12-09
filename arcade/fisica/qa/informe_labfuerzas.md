# Informe QA — 🧪 Laboratorio de Fuerzas (Misión Apolo)
**Fecha:** 09-12-2026 · **Módulo:** `js/fisica_fuerzas.js` (75,3 KB) · **Integrado en:** `shell_head_fisica.html` (md5 final `eda12bda…` + parches de hook posteriores) · **Skill leyenda:** `fisica-dcl` (leída COMPLETA antes de diseñar, con `references/juegos-dcl.md` e `historia-fisica-dcl.md`).

## 1. Bloques portados (de `~/guias_estudio/Guia_Fisica_I_S2_2026_V4.html`, 700 KB)
- **DCL QUEST — Cazador de Fuerzas** (sección `#sec-dclq`, script 662203–697889): 12 niveles originales + motor completo (vidas=3, score con racha, fase 1 selección de fuerzas con distractores de concepciones alternativas, fase 2 ecuación por MULTICONJUNTO ordenado, pantalla final con revisión de errores, Clement 1983 citado). IDs renombrados `dclq-*` → `apole-q-*` (129 ocurrencias, 0 restantes).
- **DCL BUILDER** (card `#dcl-builder`, script 340741–358744): mecánica de CONSTRUCCIÓN (paleta → clic en canvas), multiconjunto con feedback por NOMBRE («Faltan: Tensión T₂, Peso (mg)» verificado en test), botón único de doble rol `clickVerif()`/`dataset.mode` (NUNCA dos handlers), historial con DCL real del profe. IDs `dclb-*`/`dclbA*`/`dclBuilder` → `apole-b-*`/`apolebA*`/`apoleBuilder` (0 restantes).
- Envoltura: IIFE autocontenido `window.ApoloFuerzas` que monta en `#slot-fuerzas` (lo crea anclado tras `#slot-lab` si falta). CSS inyectado con prefijo `apole-` (0 colisión: verificado shell∩módulo = ∅).

## 2. Problemas: 14 niveles QUEST + 8 problemas BUILDER
- **Reales del profe SIN alterar física (6, builder):** caja F=60N/30° (N=166, f=52), saco nudo 325N, plano inclinado (N=84,9 ⊥, T=49 ∥ hacia arriba, W vertical), viga cable 53°, escalera 60° pared lisa (Np=f=43,3, Ns=150), dos bloques (N₂=39,2, f₂=11,8). Escena SVG previa por problema conservada.
- **Corrección de redacción verificada con sympy (1):** el saco del nudo decía «60° y 25° con la vertical» pero sus valores auditados del profe (T₁=295,7 / T₂=163,1) solo se reproducen con ángulos desde la **HORIZONTAL** (con vertical darían 137,9/282,5). Se corrigió el enunciado y `dcl_desc`; los NÚMEROS del profe no se tocaron.
- **Escenarios Apolo EXTRA (2, validados con sympy ANTES de escribir):**
  · **Llano lunar:** módulo 2500 kg en reposo. W_L = m·g_L = 2500×1,62 = **4050 N** vertical ↓; N = 4050 N ↑; ΣFy=0 → solve ['N','−W_L']. Distractores: peso con g=9,8 (×6,05 inflado), empuje de motores apagados, reacción 3ª-ley sobre la Luna.
  · **Cabina orbital — TRAMPA DE ORO:** herramienta en reposo relativo, banda restraint suelta. sympy: N_contacto = m·(g_h − a_c) con a_c = g_h (caída libre orbital) → **N = 0**; T=0 (banda sin estirar); sin contacto → **DCL correcto = VACÍO** en el marco de la cabina. La gravedad NO es cero (≈8,69 m/s² a 400 km — la trampa «gravedad cero» también se descarta con feedback). Sin fase de ecuación (no hay nada que equilibrar): el test exige verificar sin marcar nada.
- Total: **14 niveles QUEST** (12 profe/guía + 2 Apolo) y **8 problemas BUILDER** (6 profe + 2 Apolo).

## 3. Integración (escritura segura)
- Backups previos: `shell_head_fisica.html.bak-2026-12-09-lab-fuerzas` y `pack_fisica_data.js.bak-2026-12-09-lab-fuerzas` (md5 verificados pre-edición: shell `a008a658…`, pack `3f0e95cc…`).
- Módulo escrito en **5 appends python con checkpoint por append** (sizes 10760→11543→53273→75121→75285; md5 incremental registrado).
- Shell editado con 3 reemplazos ancla únicos + checkpoint por cambio; verificaciones: balance div 66→67/67 (sección nueva con slot interno), **svg 0/0→0/0 (NINGÚN svg tocado** — el shell no trae svg estáticos; los svg de juego viven en strings JS y se portaron sin regex sobre ellos), scripts 8→9, `slot-fuerzas` único, módulo antes de `</body>`, nav «Lab. Fuerzas» → `#slot-fuerzas`.
- Rollback automático probado con éxito durante el desarrollo (2 aserciones de mi propio script fallaron primero → archivo restaurado del estado previo, aserciones corregidas, re-ejecución limpia).

## 4. Verificación Playwright (CERO reportes sin evidencia)
**Standalone** (`~/tmp/apolo_fuerzas/qa_standalone.py`, 22 checks): módulo montado · QUEST nivel 1 jugado COMPLETO (marcadas SOLO las 2 correctas W,N → «¡DCL correcto!» → fase ecuación → chips '+ N' y '− W' → verificar → avanzó a nivel 2, score 140, vidas ♥♥♥ intactas) · HUD 14 niveles · BUILDER P1 real del profe (4 fuerzas vía paleta+canvas → «¡DCL correcto!» → botón avanzó a P2/8) · P2 incompleto → feedback por NOMBRE «Faltan: Tensión T₂, Peso (mg)» · **0 consoleErrors**.

**Dentro de la guía completa** (`qa_guia.py`, 16 checks): 7 misiones intactas · JEFE vivo (≥5 botones) · lab alunizaje vivo · flashcards vivas · KaTeX 13 renders · nav «Lab. Fuerzas» navega al slot visible · QUEST jugable dentro de la guía (nivel 1→2) · BUILDER P1 verificado · re-navegación M1–M7 completa · **0 consoleErrors/0 pageErrors**.

**Smoke de regresión:** los 3 JS existentes + módulo pasan `node --check`.

## 5. Auditoría VISUAL qwen3.6-35b (checklist SI/NO cerrado)
- Renders: 3 escenas QUEST (n1 piso, n13 luna, n14 cabina) + 8 escenas builder → hoja de contacto 11 celdas (`~/tmp/apolo_fuerzas/audit_png2/contact_sheet.png`, screenshots tight por-svg, device_scale 3).
- **Ronda 1** (individuales): el auditor vio 4/11 y declaró NO PUEBO VER las otras 7 (regla de la skill: declarado, no inventado). Sus 4 vistas: sin defectos.
- **Ronda 2** (contact sheet defectuosa con celdas mal escaladas): reportó «todo recortado / cuerdas faltantes» — **falsos positivos del render, NO del SVG**: verificado contra coordenadas origen (`extract_coords.py`): P2 SÍ tiene sus 2 cuerdas naranjas al nudo (líneas (100,30)→(40,8) y (100,30)→(165,10)), P4 su cable a 53° (215,70)→(170,18). Regeneré renders tight por-svg.
- **Ronda 3 (final, 11/11 celdas):** a) colocación coherente **SI en las 11**; b) conexiones SI donde hay cuerdas (P1–P6); los b=NO restantes son notas del propio auditor («no hay cuerda que conectar» en P8/Q1/Q13/Q14 — escenas sin cuerdas por diseño, confirmado en coordenadas origen); c) etiquetas legibles SI en las 11; d) **retícula de fondo NO en las 11** (fondo limpio, regla 12-oct); e) **cortes de bordes NO en las 11**.
- Correcciones post-auditoría aplicadas y re-verificadas: hook `gotoQuestLevel` blindado contra DOM ausente (`if (fin)`) + re-ejecuté AMBOS QA completos tras el parche → TODO VERDE, 0 errores.

## 6. Física recomputada con python/sympy (paso 6 de la skill)
`~/tmp/apolo_fuerzas/verify_apolo.py` — TODO VERDE: lunar 4050 N y trampa ×6,05; cabina N=0 con a_c=g_h; spot-check de los 6 problemas del profe reproduce los valores de la guía (caja 166/52 con f_max=74,7>52; plano 84,9/49; escalera 43,3/150/43,3; bloques 39,2/11,76≈11,8; nudo 295,7/163,1 con ángulos desde la horizontal).

## Veredicto
**AUDITORÍA DCL OK** —QUEST+BUILDER portados, 14+8 problemas (física del profe intacta + 2 escenarios Apolo validados con sympy), 11 escenas auditadas visualmente por qwen3.6-35b con checklist cerrado, hallazgos verificados contra coordenadas SVG origen antes de cada edición, 0 consoleErrors standalone y en la guía completa.
