# Ppts minados — clases tempranas (Clase 1, 2, 3, 4)

**Fuentes:** `materiales_usach/calculo_clases_0712/Clase1_presentacion_ramo.pptx`,
`scan_Clase 2 Axiomas de orden 2026.pptx`, `scan_Clase 3 Funciones variable Real 2025.pptx`,
`scan_Clase 4 Funciones Trascendentes 2026.pptx`. Texto vía python-pptx + OCR tesseract (spa+eng)
sobre las imágenes de cada slide, 2026-12-08. Solo se incluyen ejemplos numéricos resueltos o
definiciones duras útiles para PEP2 (derivadas/integrales anteceden de Control 2).

## Clase 1 — Presentación del ramo (álgebra previa)
- Ecuación lineal resuelta paso a paso (slide 15): `5x + 3 = −3x + 8` → se suma 3x y se resta 3:
  `8x = 8` → `x = 1`. Patrón: despeje ordenado, misma operación a ambos lados.
- Ecuación de 2º grado (slide 16): forma general `ax² + bx + c = 0` (a ≠ 0), fórmula
  `x = (−b ± √(b²−4ac)) / 2a`; discriminante Δ = b²−4ac: Δ>0 dos raíces reales distintas,
  Δ=0 una raíz doble, Δ<0 sin solución en ℝ.
- Ejemplo slide 17: `x² + 5x + 6 = 0` → factoriza (x+2)(x+3)=0 → x = −2 o x = −3.
- Productos notables (slide 13): (a+b)(a−b)=a²−b²; (a±b)²=a²±2ab+b²; diferencia de cubos
  a³−b³=(a−b)(a²+ab+b²); suma de cubos a³+b³=(a+b)(a²−ab+b²).

## Clase 2 — Axiomas de orden, desigualdades, valor absoluto
- Leyes de cancelación (slide 7): a+c < b+c ⇔ a < b; si a·c < b·c con c>0 ⇒ a < b; con c<0 ⇒ a > b.
- Ejemplo resuelto (slides 7–8): `3x − 9 > 15` → 3x > 24 → x > 8.
- Inecuaciones resueltas en clase (slides 9–11):
  - `3x < 2` → x < 2/3.
  - `(x+1)/(1−x) < 1` (slide 10).
  - `x² − 2x − 8 > 0` (slide 11) → (x−4)(x+2) > 0 → x < −2 o x > 4 (signos por intervalos).
- Valor absoluto: \|a\| = a si a ≥ 0, −a si a < 0; \|−4\| = 4. Definición como distancia.
- Inecuaciones con valor absoluto (slides 14–16):
  - \|2x − 1\| < 3 → −3 < 2x−1 < 3 → −1 < x < 2.
  - \|5x + 1\| > 3 → 5x+1 > 3 o 5x+1 < −3 → x > 2/5 o x < −4/5.
  - \|2x+1\| > \|x−5\| (slide 16, elevando al cuadrado o por casos).
- Tarea semana 2 (slide 18): a) (2x+1)/2 ≤ 0; b) (1−3x)/2 > 0; c) 3x+4 ≤ 0 (ojo signos).

## Clase 3 — Funciones de variable real
- Definición de función como relación entre conjuntos con regla ingreso→resultado; dominio = todos
  los ingresos posibles (slides 5–7).
- Funciones comunes (slides 10–14): constante f(x)=c; lineal f(x)=mx+b (m = pendiente, b =
  intercepto con eje Y); cuadrática f(x)=ax²+bx+c (a = concavidad); raíz f(x)=√x; valor absoluto
  f(x)=\|x\|; potencia f(x)=xⁿ; definida por partes.
- **Función definida por partes (slide 15, ejemplo verificable):**
  f(x) = −x si x < 0;  4x si 0 ≤ x < 1;  1 si x ≥ 1.
  Dominio: todo ℝ. Evaluaciones: f(−2)=2, f(0)=0, f(1/2)=2, f(3)=1.
- Traslaciones (slides 16–19): f(x)+b vertical; f(x−h) horizontal (h>0 desplaza a la derecha);
  −f(x) reflexión eje X; f(−x) reflexión eje Y.
- Características (slides 20–24): dominio/recorrido; crecimiento; signos y ceros (f(x)=0);
  extremos (máx/mín, locales o globales) ← **antecedente directo de máximos y mínimos del Control 2**;
  paridad: par f(−x)=f(x), impar f(−x)=−f(x).

## Clase 4 — Funciones trascendentes (trigonometría, exponencial, logaritmo)
- Sistemas de ángulos (slide 6): 180° = π rad, 90° = π/2 rad. **Cuidado con la calculadora.**
- Valores de referencia (slides 7–11, tabla resumen slide 11):

  | ángulo | 0 | 30° (π/6) | 45° (π/4) | 60° (π/3) | 90° (π/2) | 180° (π) | 360° (2π) |
  |---|---|---|---|---|---|---|---|
  | sen | 0 | 1/2 | √2/2 | √3/2 | 1 | 0 | 0 |
  | cos | 1 | √3/2 | √2/2 | 1/2 | 0 | −1 | 1 |
  | tan | 0 | √3/3 | 1 | √3 | no existe | 0 | 0 |

- Signos por cuadrante (slides 12–13): QI todo +; QII sen +, cos −, tan −; QIII tan +, sen −, cos −;
  QIV cos +, sen −, tan −.
- Ejemplos numéricos (slides 12–13): calcular valor exacto de sin(27π/3) = sin(9π) = 0
  (reducción por periodicidad 2π); sin(97π/4) = sin(97π/4 − 24π) = sin(π/4) = √2/2.
  **Patrón: reducir el ángulo con la periodicidad 2π antes de evaluar.**
- Periodicidad (slide 14): f(x+P)=f(x); sen y cos tienen período 2π.
- Identidades (slide 16): sen²x + cos²x = 1; 1 + tan²x = sec²x; 1 + cot²x = csc²x.
- Exponencial natural (slide 18): e = lim (1 + 1/n)ⁿ ≈ 2,718281828…; f(x) = eˣ pasa por (0,1).
- Logaritmo (slides 19–21): logₐ(x)=y ⇔ aʸ=x; ln = log base e; ln(e)=1, log₁₀(10)=1, logₐ(1)=0,
  logₐ(a)=1; log(100)=2 (base 10), log(1000)=3… Propiedades: log(m·n)=log m + log n;
  log(m/n)=log m − log n; log(mⁿ)=n·log m. Ejemplos: log(30)=log 3 + log 10; log(100/…)=…
  (slide 21: log(30) = log(3)+log(10), log(100⁷)=7·2=… etc.)

## Lectura para PEP2
Los PPTs tempranos NO contienen integral definida, Riemann, TFC ni áreas (esas son de la
clase siguiente, semana 13–15, fuera de estas 4 clases). Lo que aportan a PEP2 es:
derivadas de funciones comunes (antecedente del formulario de derivadas), tabla de valores
trigonométricos de referencia (útil para integrales trigonométricas), reducción de ángulos por
periodicidad, y propiedades de logaritmos (clave para integración por partes con ln).
