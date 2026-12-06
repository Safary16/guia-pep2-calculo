# MODO ESCUELA 🎓 — v12 (06-12-2026)

La guía ya no solo evalúa: ahora **enseña**. El cambio es **aditivo**. El motor (BKT, cajas Leitner), el simulacro, el Modo Paseo, el arcade, el jefe, el laboratorio y el Refuerzo Express no se tocaron. La Escuela se engancha por wrappers, el mismo patrón que ya usaban v6 y v11.

> Nota: el encargo hablaba de la «v8», pero el repo estaba en **v11** (`547f198`). Se trabajó sobre la v11 y se publicó como **v12**.

## Qué se añadió

1. **Pestaña «🎓 Escuela»**, al mismo nivel que Pizarra, Sesión y Simulacro. Tiene un índice por Tema (1-6), muestra el progreso (leídas/practicadas, guardado en `localStorage` `pep2_escuela_v1`), el dominio BKT de cada KC y una «siguiente lección sugerida» ordenada según la pauta: Cadena → Máx/mín → Gráfico f′ → …
   - Hay accesos adicionales desde la Pizarra (botón «🎓 ESCUELA»), una tarjeta en la Biblioteca y enlaces en las páginas t5 (Cadena) y t6 (Crítica).
   - Enlace profundo: `#escuela` o `#escuela/K17`.
2. **20 lecciones, una por cada KC real del pool.** Se extrajeron los KCs de los 181 ítems de `DATOSV2.pool`, sin inventar ninguno. El build aborta si falta o sobra una lección.
   - Cada lección tiene: intuición → lógica → regla (con la tabla de derivadas en K17) → método → **ejemplos resueltos**. Cada paso indica la regla aplicada, el resultado intermedio y el «por qué».
   - Después vienen los errores comunes, enlazados con los códigos M01-M17, y la CTA.
   - **Modo tutorial**: «🙈 Tapar pasos y revelar de a uno».
3. **CTA «🎯 Practicar este KC».** Arma un turno de hasta 6 ítems del pool de ese KC y lo lanza con `empezarSesion` mediante un override temporal de `planSesion`, igual que `v11Refuerzo`.
   - Si el KC es procedimental, el primer ítem va como taller.
   - Cuenta para el BKT y las cajas como cualquier turno.
   - Al terminar aparece el botón «Volver a la lección».
4. **Enseñar al fallar.** En todo feedback de error (`v2FeedbackError`) aparece arriba el botón «🎓 ¿Por qué? — la mini-clase de este problema». La mini-clase incluye:
   - ① qué tipo de problema es y su principio, con la regla;
   - ② el método aplicado a **ese** ítem, con sus pasos del pool y el «por qué» de cada KC en cada transición. Si el ítem no tiene pasos propios, se muestra el método del KC aplicado a su enunciado, con la respuesta;
   - ③ el error con nombre, si fue detectado;
   - ④ el ejemplo de la lección más parecido al ítem y «Abrir la lección completa». Esta se abre en una ventana flotante y el turno no se pierde: las teclas del turno quedan bloqueadas mientras está abierta y Esc la cierra.

## Lecciones (KC → ejemplos)

| Tema | KC | Lección | Ej. |
|---|---|---|---|
| 1 | K01 | Potencias | 4 |
| 1 | K02 | ln\|x\| y arctan | 4 |
| 1 | K03 | Linealidad: separar/expandir | 4 |
| 1 | K04 | TFC-2: F(b) − F(a) | 5 |
| 1 | K05 | Simetría par/impar | 4 |
| 1 | K06 | Valor absoluto y cortes | 3 |
| 2 | K07 | TFC-1 | 5 |
| 2 | K08 | TFC-1 con cadena | 4 |
| 2 | K16 | Acotación m(b−a) ≤ ∫ ≤ M(b−a) | 4 |
| 3 | K09 | Sustitución (elegir u) | 5 |
| 3 | K10 | Límites al sustituir | 4 |
| 3 | K11 | Sustitución indefinida (+C) | 4 |
| 4 | K12 | Cortes = límites | 3 |
| 4 | K13 | Quién va arriba / partir | 3 |
| 4 | K14 | Integrar en y | 3 |
| 4 | K15 | Área ≠ integral neta | 3 |
| 5 | **K17** | **Regla de la cadena (P1)**: 3 calentamientos + **las 10 variantes sen(Gₖ(x)) de la pauta**, cada una en 4 pasos | **13** |
| 5 | K18 | Producto y cociente | 5 |
| 6 | **K19** | **Máx/mín (P2)**: la pauta 2x³ − 3x² − 36x completa (máx (−2, 44), mín (3, −81)), su gemelo, una cúbica, una cuártica, la trampa x³ y x·e⁻ˣ | **6** |
| 6 | **K20** | **Gráfico de f′ (P3)**: se arma t′ = x³ − 7x − 6 → t = x⁴/4 − 7x²/2 − 6x + C → mín. absoluto en x = 3, más el gemelo, crece/decrece y la trampa M16 | **4** |

**Total: 90 ejemplos y 361 pasos.** Se usa solo matemática Unicode: el build rechaza LaTeX y convierte `_{}`/`^{}` a sub/sup.

## Verificación matemática

- `tools/escuela_lecciones.py` contiene el texto y comprobaciones sympy por ejemplo: diff, integrate, primitiva, ∫ con límite variable (TFC-1), área con |f| exacta partiendo en ceros, acotación m/M numérica y aritmética intermedia de las tablas de signos.
- `python3 tools/escuela_build.py` da **118/118 comprobaciones OK** y 0 fallas. Si alguna falla, no inyecta nada.
- 89 de los 90 ejemplos traen la marca «✔ verificado sympy». El único sin cálculo verificable es la trampa conceptual M16 de K20, que no lleva la marca.
- Durante el desarrollo, sympy detectó dos fallas en el chequeo de área: eran de precisión numérica del verificador, no del contenido. Se corrigieron con un cálculo exacto por tramos.

## QA (playwright, Chromium, archivo local)

Scripts y capturas en `~/Proyectos/guia-pep2-calculo-qa-v12/`. Resultados en `final.json`.

- `node --check` sobre los 2 bloques `<script>` extraídos: OK.
- 20/20 lecciones abiertas: todas con pasos renderizados, sin `.esc-m` vacíos, sin LaTeX, sin `^{`/`_{` crudos, sin `undefined`/`NaN`, y con la CTA presente.
- Modo tutorial: tapa los pasos y luego los revela de a uno (1 → 2 de 4).
- «Practicar» K17 y K19: 6 ítems, todos del KC, 1 taller, foco activo y el acto «🎓 Práctica de la Escuela».
- Enseñar al fallar:
  - Error forzado en K19: aparecen el botón (arriba de las tarjetas) y la mini-clase, se abre el modal, las teclas Enter/→ quedan bloqueadas y Esc cierra.
  - **Error con clics reales** en K04 (respuesta abierta incorrecta → confianza): aparecen el botón y la mini-clase, «Siguiente» avanza y el BKT registra la observación.
  - Los 187 ítems del pool generan la mini-clase sin errores.
- Fin del turno: aparece el botón «Volver a la lección».
- Regresión: navegación por las 11 secciones existentes sin errores, Refuerzo Express (10 ítems) y `planSesion` normal (17 ítems) operativos.
- Móvil 390 px: el enlace profundo `#escuela/K20` funciona y no hay desborde horizontal.
- **Errores de consola: 0.**
- Capturas revisadas: índice, lección K17 (regla + tabla + ejemplos), tutorial, mini-clase, modal, móvil.

## Archivos

- `index.html` es el entregable de un solo archivo. Los bloques `ESCUELA:BEGIN/END` y `ESCUELA-SEC:BEGIN/END` son generados; además hay 5 enganches de navegación de una línea y la versión v12 en la cabecera y el pie.
- `tools/escuela_lecciones.py` contiene el contenido y los chequeos; `tools/escuela_build.py` verifica e inyecta de forma idempotente. También están `tools/escuela.js`, `tools/escuela.css` y `tools/escuela_section.html`.
- Para editar una lección: modifica `escuela_lecciones.py` y corre `python3 tools/escuela_build.py`.

## Límites honestos

- La mini-clase usa los pasos que ya trae cada ítem. Los gemelos sin pasos propios muestran el método genérico del KC más el ítem hermano; no se generan pasos nuevos por ítem.
- «Practicada» significa que respondiste al menos un ítem desde la CTA de la lección. No significa «dominada»: eso lo sigue midiendo el BKT.
- El «¿Por qué?» se agregó al feedback del motor de turnos (Sesión, Refuerzo y práctica por KC). El Jefe Final y el Simulacro conservan su propia autopsia sin cambios.
