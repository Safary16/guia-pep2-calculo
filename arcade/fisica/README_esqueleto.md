# MISIÓN APOLO — Manual de Vuelo (shell astroespacial + KaTeX offline)

Guía de Física PEP USACH. **Examen real confirmado por la cátedra: mié 17-dic-2026 19:30 —
Control 2 Supervisado Remoto, un solo intento.** Temario: todo desde la clase 6 (MRUA),
movimiento en 2 dimensiones, dinámica, trabajo, energía y colisiones (sin derivadas ni integrales).
Variante de `../arcade/` (cálculo, "El Puerto"),
con tipografía real **KaTeX 0.16.21 incluida offline** y estética Apolo
(navy-negro `#020710` · blanco estelar `#f2f7ff` · naranja cohete `#ff6a3d` · azul-globo `#4fc3f7`).
CERO vocabulario náutico en la cara visible.

## Estructura
```
fisica/
├── shell_head_fisica.html      ← documento COMPLETO y autocontenido (ábrelo directo)
├── katex/                      ← KaTeX 0.16.21 offline (jsdelivr dist, css parcheada a woff2-only)
│   ├── katex.min.css  katex.min.js
│   ├── contrib/auto-render.min.js
│   └── fonts/*.woff2 (20)
├── js/
│   ├── fisica_engine_core.js   ← motor: diagnóstico 12 error-codes, XP Apollo, Inspector, KaTeX+fallback
│   ├── fisica_modulos.js       ← Control de Misión (5 leyes) · Ficha · Flashcards SM-2 · JEFE · Campaña · 🌗 Simulador de alunizaje
│   ├── fisica_extras.js        ← Prólogo · Taller · Prueba Blanca (hoja física con g arriba)
│   └── fisica_fuerzas.js       ← 🧪 Laboratorio de Fuerzas: DCL QUEST (14 niveles) + DCL BUILDER (8 problemas), ids apole-*
├── qa/
│   ├── smoke_fisica.py         ← smoke Playwright (KaTeX en vivo + 0 consoleErrors + capturas)
│   ├── apolo_desktop.png  apolo_mobile.png
└── README_esqueleto.md
```
Depende de (fuera de `fisica/`): `../src/pack_fisica_data.js` (PACK_FISICA, verificado con
sympy por `../src/verify_fisica.py`) y `../src/pack_fisica_latexpatch.js`.

## ORDEN DE SCRIPTS al ensamblar (contrato — no alterar)
1. `../src/pack_fisica_data.js`        → `window.PACK_FISICA` (datos; 30 ejercicios, 30 casos, 20 flashcards)
2. `../src/pack_fisica_latexpatch.js`  → `window.PACK_FISICA_LATEX` (34 claves: 7 mision.formal.* + 7 ejemplo_base.* + 20 flashcard.N; incluye W=F·d·cosθ, Eₖ, Eₚ, Σp_antes=Σp_después, E_mec cte, coef. restitución e)
3. `katex/katex.min.js`                → `window.katex`
4. `katex/contrib/auto-render.min.js`  → `<script defer>` · `window.renderMathInElement`
5. `js/fisica_engine_core.js`          → `window.G` (motor; render de misiones al DOMContentLoaded)
6. `js/fisica_modulos.js`              → `window.SA` (juegos + lab; monta slots si faltan)
7. `js/fisica_extras.js`               → prólogo/taller/PruebaBlanca (timeout 300 ms tras carga)
8. `js/fisica_fuerzas.js`              → `window.ApoloFuerzas` (Lab. de Fuerzas; autocontenido, monta en `#slot-fuerzas`)

CSS: `<link rel=stylesheet href=katex/katex.min.css>` en `<head>` (rutas relativas a `fisica/`).

## 🧪 Laboratorio de Fuerzas (fisica_fuerzas.js — portado de la Guía Física V4, 09-dic-2026)
Dos juegos de DCL portados autocontenidos (ids prefijados `apole-*`: cero colisión), integrados en la
sección `#bloque-fuerzas` / contenedor `#slot-fuerzas` (nav «Lab. Fuerzas»), ANTES de `</body>`.
- **DCL QUEST — Cazador de Fuerzas** (14 niveles): marcar SOLO las fuerzas reales sobre el cuerpo
  aislado (distractores por concepciones alternativas — Clement 1983) y armar la ecuación verificada
  por multiconjunto. Niveles 13–14, originales Apolo:
  · **Llano lunar**: módulo 2500 kg en reposo, W_L = m·g_L = 2500×1,62 = **4050 N** (trampa: NO usar g=9,8).
  · **Cabina orbital (trampa de oro)**: herramienta en reposo relativo, banda restraint suelta →
    **DCL VACÍO** en el marco de la cabina (caída libre orbital; gravedad ≈8,7 m/s² a 400 km NO es cero).
- **DCL BUILDER** (8 problemas): mecánica de CONSTRUCCIÓN (paleta → clic en canvas), 6 problemas reales
  del profe SIN alterar física (caja F=60N/30°, saco nudo 325N, plano inclinado, viga cable, escalera,
  dos bloques) + 2 escenarios Apolo. Feedback por NOMBRE («Faltan: Roce (f)»), botón único de doble rol
  (dataset.mode), historial con DCL real del profe. Física re-verificada con sympy: caja N=166/f=52,
  plano N=84,9/T=49, escalera Np=f=43,3/Ns=150, bloques N₂=39,2/f₂=11,8, nudo T₁=295,7/T₂=163,1 —
  **corrección de redacción verificada**: en el saco del nudo los 60°/25° son desde la HORIZONTAL (el
  enunciado V4 decía «vertical»; los valores auditados del profe solo se reproducen con horizontal).
- QA (09-dic-2026): standalone + dentro de la guía, 0 consoleErrors, auditoría visual qwen3.6-35b
  11/11 escenas con checklist SI/NO cerrado. Informe: `qa/informe_labfuerzas.md`.

## Tipografía (pedido #1 del dueño)
- Fuentes PREFERENTES: `PACK_FISICA_LATEX` (latexpatch) → `G.texOrLimpio(latex, unicode)` /
  `G.texBlockOrLimpio`. Render con `katex.renderToString(..., {throwOnError:false, output:'htmlAndMathml'})`.
- **Fallback elegante**: si no hay `katex`, o el parseo sale con `katex-error`, el motor escupe
  `G.limpio(formula)` dentro de `<span class="mathfb">` (math-font-stack: STIX Two Math → Cambria Math →
  Latin Modern → Georgia). La guía NUNCA se rompe por una fórmula.
- `G.autoRender(root)` corre `renderMathInElement` con delimiters `$$…$$`, `\(…\)`, `$…$`
  (throwOnError:false) tras cada render dinámico.
- El latexpatch es JSON-estricto dentro del `.js`: validable con `json.loads` del bloque `{…}`.

## Contratos de datos (pack_fisica_data.js)
- `misiones[].tema` ∈ {mrua, parabolico, relativa, equilibrio, dcl_newton, **energia, colisiones**}
  → secciones `#mision-1..7` (nav: M1 Lanzamiento/Trayectoria · M2 Vuelo Parabólico ·
  M3 Acoplamientos · M4 Alunizaje/DCL · M5 Reentrada FuerzaG · M6 ⚡ Energía y Trabajo ·
  M7 💥 Colisiones). El shell ya trae los 7 contenedores; el engine pinta los que el pack
 -traiga (hoy 5; M6/M7 se llenan solos cuando el contenido llegue con esos temas).
- Error-codes físicos (campo `err`/`error_code`): **E-SIGNG, E-GRAV, E-UNID, E-CLASIF, E-PARA,
  E-ANG, E-REL, E-VMED, E-DCL, E-ESTAT, E-TORQ, E-NORM, E-ENERG, E-CONSERV, E-PERDIDA,
  E-CANTMOV** — 16 mini-clases en `G.mini()` del engine (las 4 nuevas pintan desde PACK
  cuando el contenido llegue).
- `aduanero[].clasif` (juego Control de Misión «¿Qué LEY aplican?», 5 botones):
  **cinematica | parabolico | relativa | equilibrio | newton2** (clasificación EXACTA).
- localStorage namespace: `apol_*` (independiente del namespace `sa_*` de cálculo).

## Laboratorio — simulador de alunizaje (física coherente)
Modelo: `a = −g_L + T/m` (g_L = 1,62 m/s²; empuje 10,5 m/s² encendido; quema 10 %/s),
h₀ = 100 m, v₀ = −18 m/s. Lecturas en vivo h(t)/v(t)/a/combustible + gráficas canvas.
Aterrizaje exitoso si |v_contacto| ≤ 2 m/s; si no, impacto + registro E-NORM.
Respetta `prefers-reduced-motion` (modo paso a paso).

## Verificación (correr tras cualquier cambio)
```bash
node --check js/fisica_engine_core.js js/fisica_modulos.js js/fisica_extras.js js/fisica_fuerzas.js ../src/pack_fisica_latexpatch.js
python3 -c "s=open('../src/pack_fisica_latexpatch.js').read(); import json; i=s.index('window.PACK_FISICA_LATEX = '); print(len(json.loads(s[s.index('{',i):s.rindex('}')+1])))"   # → 30
python3 qa/smoke_fisica.py   # KaTeX en vivo, 0 consoleErrors, capturas desktop+móvil
```
Último smoke registrado (09-12-2026, post alcance 7 misiones): 11 renders KaTeX (+1 al voltear
flashcard), 5/5 formales (las 2 nuevas de M6/M7 se activan cuando el pack traiga esos temas),
34 claves latexpatch, 7 contenedores de misión, campaña con countdown real a 17-dic 19:30,
fuente `KaTeX_Main` cargada, 30 ejercicios, 5 botones de ley, lab vivo, **0 consoleErrors**.
