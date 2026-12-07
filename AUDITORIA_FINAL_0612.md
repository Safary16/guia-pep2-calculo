# AUDITORÍA FINAL · Guía PEP 2 Cálculo v13 (06-12-2026, 18:40–19:30)

**Objeto:** https://safary16.github.io/guia-pep2-calculo/ (commit `1c65a25`).
- El archivo publicado y el `index.html` local son idénticos: md5 `1db0f5aa…`, 845 657 bytes.
- El encargo era auditar sin hacer cambios. **No se modificó ningún archivo del producto.**

**Cómo se auditó:**
- Leí el texto de las 3 lecciones CÓMO y de las 20 lecciones por KC (los datos de `escuela_lecciones.py`), además del código JS de la Escuela, de las lecciones CÓMO, del «¿Por qué?» y de la tabla de signos.
- Repetí con sympy, por mi cuenta, las cuentas de la pauta.
- Hice 5 pasadas de playwright **sobre el sitio en vivo**: móvil 390×844 con toque (una de ellas con la CPU ralentizada ×4) y escritorio 1366.
- Scripts, capturas y JSON quedaron en `~/Proyectos/guia-pep2-calculo-qa-auditoria/`.

---

## VEREDICTO

**🟢 LISTA PARA LOS 3 DÍAS, con riesgo aceptable.**
- **Técnico:** nada impide usarla. Hubo 0 errores de consola en todas las pasadas, el motor está sano y la guía funciona en el teléfono.
- **P1, P2 y P3:** se pueden estudiar de cero hasta el nivel de examen usando solo la guía.

Los riesgos reales que quedan **no son bugs**:
1. **No está confirmado de qué es la PEP.** El calendario oficial dice «integral definida, TFC, áreas», y todo el trabajo de hoy fue sobre derivadas.
2. **Las lecciones de áreas son las más delgadas de la Escuela, y no tienen ni un dibujo.**
3. **El «¿Por qué?» enseña de verdad en 2 de cada 3 ítems.** En el tercio restante solo corrige, y ese tercio cae justo en integrales.

---

## 1 · Cobertura real contra la pauta (Control 2, 02-12)

| Pauta | Dónde vive | ¿Método completo? | ¿Verificado? |
|---|---|---|---|
| **P1:** cadena sen(Gₖ(x)), 10 variantes | Escuela K17: 3 calentamientos + las 10 variantes en 4 pasos, con la tabla de derivadas. También el Tema 5. | ✅ Las 10 G están: x⁷−5x, ln(x²+1), e²ˣ+2, √(x²+2), cos(3x), x/(x+1), arctan x, x²eˣ, ln(x²), cos(x²). Incluye restricciones de dominio (paso 4). | ✅ Las 10 repetidas por mí en sympy: 10/10. |
| **P2:** máx/mín de 2x³−3x²−36x, 1.ª derivada | **cm1:** método de 6 pasos, P2 completa con tabla de valores de prueba, recuadro «✍️ Así se escribe en la prueba» y 4 variantes (líder negativo, crítico que no es extremo, el dominio importa). Práctica de 5 ejercicios y quiz de 6. | ✅ Método completo, no una mención. | ✅ f′ = 6(x−3)(x+2), f(−2) = 44, f(3) = −81. |
| **P2:** 2.ª derivada | **cm2:** regla, SVG de ∪/∩, P2 con f″ = 12x−6 (−30 y +30) y 5 variantes, entre ellas x⁴, −x⁴ y x³ con f″(0) = 0. Tabla «¿cuándo conviene cada criterio?». | ✅ | ✅ |
| **P3:** gráfico de t′ → ceros, signos y extremos | **cm3:** método de 5 pasos, tabla «lo que VES ↔ lo que SIGNIFICA», SVG interactivo con capas, zoom, deslizador y recta tangente, tabla reconstruida y recuadro «Así se escribe». | ✅ | ✅ La cumbre de t′ en −√(7/3) ≈ −1,53 con t′ ≈ 1,13 está bien. |
| **P3:** integrar → mínimo absoluto | **cm3:** reconstrucción a(x+2)(x+1)(x−3) con a = 1 → t = x⁴/4 − 7x²/2 − 6x + C → t(−2) = 2+C, t(−1) = 11/4+C, t(3) = −117/4+C → la C se cancela y se relaciona con el TFC. Trae 3 variantes con su propio SVG: espejo, líder negativo (máximo absoluto) y raíz doble. | ✅ | ✅ Repetí a mano las variantes 2 y 3: 61/12, −16/3 y −11/4 son correctos. |

**¿Se puede ir de cero a examen solo con la guía en P2 y P3?** **Sí.**
- **Orden recomendado para P2 y P3:**
  1. cm1 → cm2 → cm3, que enseñan el método.
  2. K19 y K20 → 🎯 Practicar: 6 ítems con tabla de signos interactiva y puntaje por paso.
  3. El Simulacro, en papel.
- **Pre-requisitos:** lo que las lecciones CÓMO dan por sabido sí se enseña en otro lado:
  - la tabla de derivadas (K17), el producto (K18), las potencias e integrar polinomios (K01) y el TFC (K04);
  - factorizar trinomios y armar la cúbica a partir de sus ceros, explicado dentro de la propia lección.

**Huecos de cobertura (ninguno bloquea):**
- **H1 · El temario de la PEP no está confirmado. Es el riesgo más grande de todo el informe.**
  - El calendario oficial de la memoria dice PEP 2 = «Integral definida, TFC, áreas».
  - Las derivadas entraron a la guía porque *se dedujo* de la pauta del Control 2 que la PEP las acumula. Esa deducción es razonable, pero nadie la confirmó.
  - Al mismo tiempo, la guía marca **integración por partes** como «fuera de la PEP» (`fuera_pep:true`), y por calendario partes era la materia del Control 2. Esto es incoherente: si la PEP acumula derivadas (materia de la PEP 1), no hay ninguna razón para dar por hecho que partes queda fuera.
  - **Acción:** preguntar hoy al curso o al profe dos cosas: (a) ¿entran derivadas?, (b) ¿entra partes? Son 5 minutos.
- **H2 · No hay lección de «extremos absolutos en un intervalo cerrado [a, b]»** (candidatos + extremos del intervalo). Una búsqueda de «intervalo cerrado» da 0 resultados.
  - La pauta resuelve el absoluto por el comportamiento en ±∞, y eso sí está cubierto.
  - Pero «máx/mín absoluto de f en [a, b]» es la variante más natural que un profe puede preguntar sobre la P2.
  - **Opcional:** 20 minutos en papel con la regla «evalúa f en los críticos que caen dentro de [a, b] y en a y b; el mayor es el máximo».
- **H3:** cm1 dice «si f′ no existe en un punto del dominio, también es crítico», pero no trae ningún ejemplo de eso (por ejemplo, |x| o x^(2/3)). Es menor; la pauta no lo necesita.

---

## 2 · Coherencia pedagógica

### 2.1 ¿Escuela → Práctica → Simulacro funciona como sistema? **Sí.**
- **Probado en vivo:**
  - cada lección tiene su CTA, que arma un turno de 6 ítems del KC;
  - el primer ítem es un taller con andamio y los siguientes son ítems reales que cuentan para el BKT (después de fallar, K04 quedó con `n_obs` = 1);
  - el Simulacro y el Jefe siguen **puros**: después de responder no aparece el «¿Por qué?» (0 botones; verificado);
  - un turno normal de Sesión mezcla 12 KCs, integrales y derivadas.
- **Fricción menor:** la práctica dentro de las lecciones CÓMO (`chkN`) alimenta el **radar antiguo** (`ST.m6`) y no el BKT, así que hay dos medidores de progreso. La lección lo dice al pie («Para practicar con el motor… K19/K20 → Practicar»), así que es aceptable.
- **Pista que regala la respuesta:** en la práctica guiada (`chkN`), el primer error ya muestra la respuesta completa («Casi — f(2) = 8 − 24 + 1 = −15»). Reintentar se reduce a copiar.
  - **Consejo de uso:** escribir en papel ANTES de tocar «Verificar».

### 2.2 ¿El «¿Por qué?» enseña o solo corrige? **Enseña en el 69% de los ítems; en el 31% solo corrige.**
Medido sobre los 187 ítems del pool, generando la mini-clase de cada uno:
- **129 ítems (69%):** muestran «② el método aplicado a ESTE problema» con sus propios pasos, cada uno con el nombre de su KC y el «por qué» de ese KC. Esto **sí enseña**.
  - Lo probé en vivo con un ítem de tabla de signos de K19 fallado en todos los pasos: la mini-clase sale completa y nombra el error **M15** (criterio invertido).
- **58 ítems (31%, todos «gemelos»):** reciben la receta genérica del KC («Encuentra una primitiva F… Resta F(b) − F(a)») y la respuesta. Esto **corrige, no enseña**.
  - Se concentran en **integrales**: K01 (12), K09 (12), K04 (10), K12 (8), K05 (4), K13 (4), K02 (4), K03 (2) y K06 (2).
  - Es decir, justo en el núcleo del temario oficial.
- **Redundancia:** la mini-clase se pone ENCIMA de las tarjetas de feedback que ya existían, y estas repiten casi lo mismo:
  - el método sale 2 veces, el error con nombre sale 2 veces y la respuesta 2 veces;
  - en el teléfono, un error genera 2 o 3 pantallas de texto.
- **No se enfoca en el paso fallado:** la tabla de signos ya sabe en qué paso fallaste (`ceros ✗ · signos ✓ · extremos ✗`), pero la mini-clase repite el método entero en vez de ir directo a ese paso.
- **Bug de texto (trivial):** en la mini-clase de un gemelo dice «resuelto con su ítem hermano «…» **(arriba, en «Cómo se hace»)**». La tarjeta «Mismo método, resuelto con un ítem hermano» está **abajo**. Está en `tools/escuela.js`, función `escHtmlPorQue`: hay que cambiar «arriba» por «abajo».

### 2.3 ¿Las lecciones son homogéneas? **Hay un desnivel, pero al revés de lo que se temía.**
- **Las 3 lecciones v13 NO están apuradas:** son las mejores de la guía.
  - Tienen SVG interactivo (8 en cm3), tablas con valores de prueba, el recuadro «Así se escribe en la prueba», variantes con trampas, práctica y quiz.
  - Las variantes se eligieron con criterio didáctico: líder negativo, raíz doble, dominio, el caso f″ = 0.
- **Las 20 lecciones v12 son parejas en su formato** (intuición → lógica → regla → método → ejemplos → errores → CTA), pero **las de áreas son las más delgadas**:
  - K12, K13, K14 y K15 tienen 3 ejemplos cada una, con «lógica» de unos 120 caracteres;
  - **ninguna de las 20 lecciones tiene una figura**, y la página del Tema 4 tampoco (0 SVG, 0 canvas);
  - el Laboratorio sí tiene 4 canvas de áreas, pero **ninguna lección lo enlaza**;
  - el contraste es fuerte: la P3 recibió 8 gráficos interactivos y las áreas (núcleo del temario oficial), cero.
- **Mezcla de metáforas para la misma idea:** K19 usa «caminar sobre el cerro», cm1 «la vigía de la marea», K20 «el velocímetro» y cm3 «el radar de la marea». Cada una funciona por separado; juntas cuestan un poco.
- **Numeración del método poco consistente:**
  - cm1 y K19 hablan de 6 pasos, y eso es coherente;
  - el Tema 6 lista 7 pasos (la verificación con f″ aparte);
  - el enlace del Tema 6 a la Escuela dice «P2 resuelta en **9 pasos**».
  - Para quien memoriza «el método», es mejor una sola cifra.
- **La P2 está resuelta 4 veces** (Tema 6, K19, cm1 y cm2). No hace daño, pero da una sensación de «¿cuál leo?».
  - **Respuesta:** lee **cm1** y usa el resto como repaso.

---

## 3 · Bugs y riesgos técnicos (QA en vivo)

| Chequeo | Resultado |
|---|---|
| Errores de consola, errores JS y requests fallidos | **0** en las 5 pasadas: móvil 390, móvil con CPU ×4, escritorio 1366, flujo «¿Por qué?» y regresión. |
| Recursos externos | Ninguno: es 100% single-file y sirve offline después de la primera carga. |
| Peso y rendimiento | 845 KB en disco que viajan como **224 KB gzip**. Con CPU ×4: DOMContentLoaded en 1,15 s, 10 MB de heap y 4 768 nodos. Abrir la pestaña Escuela tarda 0,7 s. **Sigue ágil en un teléfono.** |
| 20 lecciones por KC | 20/20 se abren y tienen CTA, sin `undefined`/`NaN`/LaTeX, con scrollWidth = 390. |
| Lecciones CÓMO cm1/cm2/cm3 | Se navegan con «Siguiente» y la pestaña Escuela queda marcada. Las respuestas correctas dan verde (se aceptan `0,37`, `3/4` y `−32`) y las incorrectas rojo. El quiz y «Marcar como leída» persisten. |
| SVG de cm3 | Tocar el gráfico da `x = 0 → DECRECE`, `x = 3 → MÍNIMO… absoluto`, `−1 → MÁXIMO local`, `−1,5 → 1,13 CRECE`. Las 5 capas cambian, el deslizador en 3 da el mínimo absoluto y las variantes 1, 2 y 3 rotulan «mín ABSOLUTO», «máx ABSOLUTO» y «no extremo». |
| ⚠️ El imán de los ceros en móvil | La tolerancia es de 0,06 unidades, que equivale a **±2,5 px** en 390 px. Un toque a 4 px del cero ya marca «x = 3,1 · CRECE». Con el dedo cuesta caer justo en un cero; el **deslizador** sí llega exacto. Es un problema de uso (P2), no un error. |
| «¿Por qué?» | Aparece en el error de respuesta abierta (K04) y de tabla de signos (K19). El modal «Abrir la lección completa» abre, Enter y → quedan bloqueados y Esc cierra. |
| Enlaces profundos | `#cm3` y `#escuela/K17` funcionan en una carga nueva. |
| Estado | Las claves `pep2v2_state`, `pep2_escuela_v1`, `pep2_criticos_v1` y `pep2v6_extra` siguen intactas tras recargar. No hay ids duplicados en el HTML. |
| Regresión | Sesión normal con 18 ítems, Simulacro en ensayo libre y Jefe en modo 5 min sin errores. Biblioteca, T1, T4, Lab, Arcade, Paseo y «Por qué funciona» navegan bien. |
| No probado | Safari de iOS real (solo emulé Chromium) y la voz del Modo Paseo. |

---

## 4 · Diagnóstico en 3 niveles

### ✅ LISTO
- La cobertura completa de P1, P2 y P3, con su método, verificada con sympy por mí.
- El motor (BKT y cajas), la práctica por KC, el Simulacro y el Jefe puros, el «¿Por qué?» en sesión y en tabla de signos.
- Móvil sin desborde, carga rápida, 0 errores y funciona offline.
- Las 3 lecciones CÓMO de la v13 son de la mejor calidad de toda la guía.

### 🟡 RIESGO ACEPTABLE (se puede estudiar igual)
1. **Áreas sin dibujos** (K12 a K15 y el Tema 4).
   - **Compensación en el estudio:** dibujar a mano cada región antes de integrar y usar el **Laboratorio** (pestaña Biblioteca → Lab), que sí tiene los canvas de áreas.
   - **Si queda tiempo de desarrollo:** un enlace «🔬 Ver en el Laboratorio» en K12 a K15 (10 min).
2. **El «¿Por qué?» de los 58 gemelos** muestra una receta genérica.
   - **Compensación:** al fallar un gemelo, abrir «📖 Abrir la lección completa» y rehacer en papel el ejemplo parecido.
3. **Feedback redundante y largo en el teléfono.** Leer primero la mini-clase y saltarse las tarjetas de abajo.
4. **El imán de los ceros en el SVG móvil** es estrecho: usar el deslizador.
   - **Arreglo (1 línea en `tools/criticos.js`, función `cmGraf`):** subir la tolerancia de `setX` de `0.06` a `0.15` y la de `leer` de `0.03` a `0.08`. Después hay que correr `python3 tools/criticos_build.py`; NO editar el index.html a mano, porque el build lo sobrescribe.
5. **La práctica guiada regala la respuesta al primer error.** Responder en papel antes de verificar.
6. **«9 pasos» en el enlace del Tema 6** contra los 6 de cm1, y metáforas mezcladas. Es cosmético.
7. **Falta la variante «absoluto en [a, b]» y el ejemplo de «f′ no existe».** Ver H2 y H3.
8. **Bug de texto «arriba» → «abajo»** en la mini-clase de los gemelos. Ver 2.2.

### 🔴 DEBE ARREGLARSE ANTES DEL EXAMEN
- **En el código: nada.** No encontré ningún bug que bloquee ni que dé un resultado matemático incorrecto.
- **Fuera del código, una cosa:** **confirmar el temario (H1)**. ¿Entran derivadas? ¿Entra integración por partes?
  - Si **no entran derivadas:** el tiempo de lunes y martes va a integrales y áreas (Temas 1 a 4) y a los Simulacros.
  - Si **entra partes:** hace falta un repaso de LIATE y u·dv. La guía no lo enseña, así que hay que ir a la Guía 9 del profe; no conviene construirlo a estas alturas.

---

## 5 · Plan recomendado

- **HOY (dom 06, noche):**
  - No más funcionalidades: la guía está cerrada.
  - Mandar la pregunta del temario (H1).
  - Estudiar cm1 → cm2 → cm3 copiando a mano los recuadros «✍️ Así se escribe en la prueba» de P2 y P3.
  - Después, K19 → Practicar y K20 → Practicar (la tabla de signos con puntaje por paso).
- **LUNES 07:**
  - **Simulacro Forma A** en papel (50 min) y repaso de errores con el «¿Por qué?».
  - Escuela K12 a K15 (áreas) **dibujando cada región**, más el Laboratorio.
  - Si lo piden, desarrollo opcional de 30 min o menos, en este orden: (1) «arriba» → «abajo», (2) imán del SVG a 0,15, (3) enlace al Lab desde K12 a K15. Cada uno con su build y un QA rápido.
- **MARTES 08:**
  - **Forma B**, modo víspera y repaso solo de los KCs en rojo del BKT.
  - 15 min de «absoluto en [a, b]» en papel (H2).
  - Nada de contenido nuevo después de las 20:00.

---

*Evidencia:* `~/Proyectos/guia-pep2-calculo-qa-auditoria/`
- `live1.json` (móvil: lecciones, cm y SVG), `live2.json` (pool del «¿Por qué?», regresión y escritorio), `porque.json`, `tabla.json`;
- capturas `m01`–`m07`, `d01`–`d03`, `p_K04_*`, `t_K19_*`;
- scripts `qa_live*.py`, `qa_porque.py`, `qa_tabla.py`, `qa_reg.py`.
