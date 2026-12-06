# v13 · Lecciones CÓMO: criterios máx/mín y lectura gráfica de t′ (06-12-2026)

**El vacío detectado:** la Escuela (v12) tenía lecciones por KC, pero no tenía las lecciones «CÓMO…» de los **criterios de máx/mín** ni de la **lectura gráfica de la derivada**. Esos son exactamente los **Problemas 2 y 3** de la pauta del Control 2 (02-12, prof. Añazco).

**Cómo se cubrió:** con 3 lecciones nuevas en el mismo formato que las páginas «CÓMO…» de los Temas 1-4:
- 🧭 la sección CÓMO;
- 📐 teoría compacta;
- 🧮 ejemplo maestro de la pauta resuelto completo;
- 🧪 variantes resueltas;
- ⚠️ errores comunes;
- ✍️ práctica guiada (`chkN`);
- 🎯 quiz (`opt`).

El cambio es **aditivo**: no se modificó ninguna lección, modo ni motor existente.

## Las 3 lecciones

### L1 · `#cm1` — 📈 CÓMO ENCONTRAR MÁX/MÍN: criterio de la primera derivada
- **Método en 6 pasos:** dominio → f′ factorizada → f′ = 0 → tabla de signos con valor de prueba → clasificar por el cambio de signo → evaluar f.
- **Ejemplo maestro: la P2 completa.** f(x) = 2x³ − 3x² − 36x:
  - Dom = ℝ, porque es polinómica: no tiene denominadores, raíces pares ni logaritmos.
  - f′ = 6(x − 3)(x + 2), con puntos críticos en −2 y 3.
  - Tabla de signos: + | − | +, es decir crece / decrece / crece.
  - **Máximo local en (−2, 44) y mínimo local en (3, −81).**
  - Incluye el recuadro «✍️ Así se escribe en la prueba».
- **4 variantes resueltas:**
  1. x³ − 12x + 1, el gemelo de la pauta.
  2. −x³ + 3x² + 9x, con coeficiente líder negativo: la fila −3 invierte la tabla.
  3. **3x⁴ − 4x³**, donde x = 0 es punto crítico **pero NO extremo**, porque 12x² no cambia de signo.
  4. x + 4/x, donde el dominio importa: 0 ∉ Dom, pero entra a la tabla como corte.
- 5 ejercicios de práctica y 6 preguntas de quiz.

### L2 · `#cm2` — ⚡ CRITERIO DE LA SEGUNDA DERIVADA (el atajo)
- **La regla:** f″(c) < 0 significa ∩, máximo; f″(c) > 0 significa ∪, mínimo; f″(c) = 0 no concluye y hay que volver a la 1.ª derivada. Incluye un SVG de ∪ y ∩.
- **Pauta:** f″ = 12x − 6, con f″(−2) = −30 (máximo) y f″(3) = 30 (mínimo).
- **5 variantes:**
  1. x³ − 12x + 1.
  2. x⁴ − 2x², con 3 puntos críticos.
  3. **x⁴, −x⁴ y x³ en x = 0:** en las tres f″(0) = 0, y el resultado es mínimo, máximo y nada, respectivamente.
  4. x·e⁻ˣ, con máximo en (1, 1/e).
  5. x + 4/x.
- **Tabla «¿Cuándo conviene cada criterio?»:** la 1.ª derivada nunca falla y entrega los intervalos de crecimiento; la 2.ª es un atajo si f″ es fácil. Regla para la PEP: tabla de signos y luego verificar con f″.
- 5 ejercicios de práctica y 6 preguntas de quiz.

### L3 · `#cm3` — 👁️ CÓMO LEER EL GRÁFICO DE LA DERIVADA
- **Método en 5 pasos:** ceros → lado del eje → tabla → cambio de signo → integrar y comparar.
- **Tabla «lo que VES ↔ lo que SIGNIFICA»:** incluye la raíz doble y la cumbre de t′, que es inflexión de t y no extremo (M16).
- **Gráfico SVG interactivo** de t′(x) = x³ − 7x − 6, con ceros A = −2, B = −1, C = 3 y el punto (0, −6):
  - **Interruptores de capas:** sombreado t′ > 0 en verde, sombreado t′ < 0 en rojo, ⭐ marcas de extremos de t, gráfico de **t(x) abajo** (con C = 0) y 🔍 **zoom vertical**. El zoom sirve para ver el lomo positivo entre A y B, que solo llega a ≈ 1,13.
  - **Cursor, dedo o deslizador:** muestra en vivo «x · t′(x) · ⇒ t crece/decrece». Cerca de un cero hay imán: «tangente horizontal ⇒ crítico ⇒ MÍN/MÁX (y absoluto)».
  - En el gráfico de t se dibuja la **recta tangente**, cuya pendiente es t′(x).
- **Complemento de la pauta:**
  - Reconstrucción t′ = a(x + 2)(x + 1)(x − 3); de t′(0) = −6 sale a = 1.
  - Integrando: t = x⁴/4 − 7x²/2 − 6x + C.
  - Valores: t(−2) = 2 + C, t(−1) = 11/4 + C, t(3) = −117/4 + C.
  - t(3) − t(−2) = −125/4 < 0, y t → +∞ en ±∞, así que **x = 3 es el mínimo absoluto**.
  - Recuadro **«¿Por qué la constante C se cancela?»**: es el mismo C para toda x, al restar desaparece, y la diferencia es el TFC ∫₋₂³ t′ dx.
- **3 variantes, cada una con su propio SVG interactivo:**
  1. Ceros −3, 1, 2 (el espejo de la pauta): mínimo absoluto en x = −3.
  2. −(x + 1)(x − 2)(x − 4), con líder negativo: t → −∞, así que hay **máximo** absoluto, en x = −1.
  3. (x + 2)²(x − 1), raíz doble: x = −2 no es extremo y el mínimo absoluto está en x = 1.
- 6 ejercicios de práctica y 6 preguntas de quiz.

## Integración (navegación)
- **Índice de la Escuela:** tarjeta «🧭 Lecciones «CÓMO…» de la pauta P2 y P3» con las 3 lecciones, ubicada bajo el encabezado y antes de «siguiente lección sugerida». Muestra el contador «n/3 leídas».
- **Dentro de cada lección:**
  - arriba: barra «← Escuela · Lección CÓMO n de 3 · ⭐ pauta»;
  - abajo: ← anterior / ✓ Marcar como leída (`localStorage pep2_criticos_v1`) / Índice / Siguiente →.
  - La L3 termina en «🎯 Practicar (K20)».
- **Otros accesos:** las lecciones K19 y K20 de la Escuela tienen enlaces a L1/L2 y L3, salvo en la ventana flotante durante un turno, para no perderlo. La página del Tema 6 también tiene un enlace.
- **Enlace profundo:** `#cm1`, `#cm2`, `#cm3`. La pestaña 🎓 Escuela queda resaltada mientras estás en una de estas lecciones.
- **Versión:** v13 en la cabecera y en el pie: «🧭 + criterios máx/mín y lectura gráfica de t′».

## Verificación
- **sympy:** `python3 tools/criticos_build.py` → **174/174 comprobaciones OK**, 0 fallas. Si alguna falla, no inyecta nada.
  - **Qué se comprueba:** cada derivada (`diff`), factorización (`expand`), conjunto de puntos críticos (`solve`), valor f(c), f″(c), primitiva, t(c), ∫ entre críticos, límites en ±∞, la inflexión ±√(7/3), las respuestas de quiz que dependen de un cálculo y las 16 respuestas `chkN`. El resto de las preguntas del quiz son conceptuales.
  - **Tablas de signos generadas:** se calculan evaluando cada factor en un valor de prueba por intervalo. Además se comprueba que el producto de los signos de los factores coincida con el signo de f′.
  - **Lo que sympy pescó:** un número interno mal calculado por mí (t(4) − t(−1) en la variante 2: −253/12 → **−125/12**). Era una comprobación interna, no un texto visible, y se corrigió antes de publicar.
- **Build idempotente:** correrlo dos veces da el mismo archivo. Volver a correr `escuela_build.py` conserva los bloques nuevos (probado).
- **`node --check`:** OK en los 3 bloques `<script>`.
- **playwright** (Chromium; script y capturas en `~/Proyectos/guia-pep2-calculo-qa-v13/`, resultados en `final.json`):
  - **Navegación:** 3/3 lecciones se abren desde el índice y con «Siguiente»; la pestaña Escuela queda activa y el hash cambia.
  - **Contenido:** sin `undefined`, `NaN`, LaTeX ni llaves crudas; 5 tablas en la L1.
  - **Práctica:** respuestas correctas marcadas en verde (se probó `1/e`, `3/4`, `−32`…) y la respuesta incorrecta en rojo.
  - **Quiz:** el correcto y el incorrecto dan el feedback esperado.
  - **SVG, al pasar el mouse:**

    | x | Lectura |
    |---|---|
    | 0 | t′ = −6, «DECRECE» |
    | 3,5 | t′ = 12,37, «CRECE» |
    | −1,5 | t′ = 1,12, «CRECE» |
    | 3 | «MÍNIMO … absoluto» |
    | −1 | «MÁXIMO local» |

  - **SVG, controles:**
    - los interruptores cambian las clases (sombreado y extremos) y el zoom funciona;
    - el deslizador da x = −2,5 → t′ = −4,13;
    - mostrar/ocultar t(x) funciona;
    - la recta tangente aparece;
    - las variantes muestran «mín ABSOLUTO» y «máx ABSOLUTO» donde corresponde, y en la raíz doble «no es extremo».
  - **Integración:** los enlaces de K19 (2) y K20 (1) funcionan, K20 lleva a cm3, «← Escuela» vuelve al índice, y el enlace del Tema 6 lleva a cm1.
  - **Regresión:**
    - las 16 secciones existentes navegan (`home` y `mapa` siguen redirigiendo a la Pizarra, como antes);
    - la lección K17 muestra sus 53 pasos;
    - «Practicar K19» arma un turno de 6 ítems;
    - el quiz existente del Tema 6 sigue funcionando;
    - las 20 tarjetas del índice de la Escuela siguen intactas.
  - **Móvil 390 px:**
    - el enlace profundo `#cm3` funciona;
    - `scrollWidth` = 390 en las 3 lecciones, sin desborde (las tablas anchas tienen su propio scroll horizontal);
    - tocar el gráfico funciona («MÍNIMO … absoluto»).
  - **Errores de consola: 0.**
  - **Capturas revisadas:** índice, cm1, cm2, gráfico normal, zoom, gráfico en móvil e índice en móvil.

## Archivos
- `index.html`: los bloques generados son `CRITICOS-SEC:BEGIN/END` (las 3 secciones) y `CRITICOS:BEGIN/END` (CSS + JS); además cambian la versión de la cabecera y del pie.
- `tools/criticos_build.py`: contenido + comprobaciones sympy + inyección. `tools/criticos.js` y `tools/criticos.css`.
- Para editar: modifica `criticos_build.py` y corre `python3 tools/criticos_build.py`.

## Límites honestos
- La práctica `chkN` y el quiz suman al radar del Tema 6 (igual que la página t6), pero **no** al BKT por KC. Para el BKT está el botón «🎯 Practicar» de K19/K20.
- La tarjeta del índice de la Escuela se agrega por JS (wrapper de `escRenderIndice`): el texto «20 lecciones» del encabezado de la Escuela no se cambió.
- Detalles visuales menores en el SVG con zoom: algunas etiquetas quedan cerca de la curva.
