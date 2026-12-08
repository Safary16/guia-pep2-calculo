# ⚓ PACK DE CONTENIDO — PEP 2 · CÁLCULO (USACH)

**Profesor:** Alejandro Añazco G. · **Examen:** miércoles 09-12-2026
**Temario confirmado:** integral indefinida (sustitución u) · integración por partes (LIATE) · integral definida · Teorema Fundamental del Cálculo (TFC 1 y 2) · áreas bajo curva y entre curvas.

**Fuentes reales usadas (citadas ejercicio por ejercicio):**
- **Guía S11–12** ("Guía 9 — Integral indefinida y métodos de integración"), prof. Alejandro Añazco G. → ítems 1, 2, 4, 5, 6, 7, 8.
- **Guía S13–15** ("Integrales definidas y aplicaciones"), prof. Alejandro Añazco G. → ítems 6, 7, 8, 10, 15, 16.
- **Pizarra real de la clase 11** (frames f0080 / f0083): la fórmula ∫u dv = uv − ∫v du y el mnemotécnico del profe **"un día vi una vaca vestida de uniforme"**.
- **Formulario del curso** (tabla de integrales, frame f0243).

**Cómo leer este pack.** Cada tema recorre el mismo circuito: (1) el problema físico del puerto que origina la matemática, (2) la lógica del método en palabras, (3) la matemática en Unicode, (4) **6 ejercicios graduados** — 🟢 fácil ×2, 🟡 nivel prueba ×2, 🔴 insidioso ×2 — con solución paso a paso y el *por qué* de cada paso, (5) el recuadro **"Así se escribe en la prueba"**, (6) las **trampas** que cuestan puntos.

**Verificación.** Todas las primitivas fueron derivadas con SymPy (comprobando d(F) = f) y todas las integrales definidas y áreas fueron contrastadas con `sympy.integrate`. Resultado: **49/49 comprobaciones correctas** (30 ejercicios del pack + 19 controles y variantes citadas en trampas).

---

## 🧰 Formulario mínimo (el que la PEP realmente usa)

Reglas de potencia y suma (n ≠ −1), tal como aparecen en el formulario del curso:

- ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C, con n ≠ −1
- ∫ x⁻¹ dx = ∫ dx/x = ln|x| + C
- ∫ eᵘ du = eᵘ + C ; ∫ aᵘ du = aᵘ/ln a + C
- ∫ sen u du = −cos u + C ; ∫ cos u du = sen u + C
- ∫ sec²u du = tan u + C ; ∫ csc²u du = −cot u + C
- ∫ secu·tan u du = secu + C ; ∫ cscu·cot u du = −csc u + C
- ∫ du/(a² + u²) = (1/a)·arctan(u/a) + C
- ∫ du/√(a² − u²) = arcsen(u/a) + C
- ∫ du/(u² − a²) = (1/2a)·ln|(u−a)/(u+a)| + C

Propiedad de linealidad (se usa en casi todo): ∫[αf(x) + βg(x)]dx = α∫f + β∫g + C.

---

# TEMA 1 · INTEGRAL INDEFINIDA Y SUSTITUCIÓN u

## 1.1 El puerto primero

En tu día en Customer Service de un terminal de contenedores convives con dos tipos de número: la **tasa** y el **acumulado**. La tasa es lo que el sistema te muestra en pantalla ahora: camiones/hora ingresando por la puerta, TEU/día descargados, toneladas/hora de una grúa. El acumulado es lo que la jefatura pregunta: *"¿cuánto llevamos a las 14:00?"*. La integral indefinida es exactamente el puente entre esos dos mundos: **dada la tasa r(x), encontrar todas las funciones R(x) cuya derivada es r(x)**.

La constante +C no es un adorno burocrático: es *el punto de partida*. Dos turnos con la misma curva de arribos r(t) tienen el mismo acumulado *incremento*, pero el stock inicial del patio puede ser distinto; por eso la respuesta es una **familia** de curvas, no una curva. Cuando el profe agrega una condición inicial ("el patio estaba en 0 a las 08:00"), esa condición fija C y la familia colapsa en una sola función. Eso es, literalmente, el ítem 4 de la Guía S11–12 (problemas de valor inicial) y el ítem 7 (hallar la curva que pasa por (9, 4) con pendiente 3√x, respuesta y = 2x^(3/2) − 50).

La **sustitución u** es el equivalente matemático de un *cambio de unidad de carga*: cuando el sistema reporta en paletas pero tú necesitas contenedores, multiplicas por el factor de conversión y todo se simplifica. Aquí el "factor de conversión" es du = g′(x)dx.

## 1.2 La lógica en palabras

**Primitivizar = "des-derivivar".** No memorizas fórmulas nuevas: reconoces hacia atrás las derivadas que ya dominas de la Control 1–2. ∫cos(3x)dx se parece a (sen 3x)′ — salvo el 3 — y ese "salvo" se arregla con un factor.

**Sustitución u, en cuatro frases:**
1. Busca una **sub-expresión que se repite** y cuya **derivada aparece (o casi) multiplicando afuera**. Esa sub-expresión es u.
2. Calcula du = g′(x)dx y **reemplaza completamente** el dx (no puede quedar ninguna x suelta).
3. Resuelve en u, que debe quedar de tabla.
4. **Vuelve a x** reemplazando u = g(x), y agrega +C.

Si al reemplazar te quedan x's mezcladas con u's, la u estaba mal elegida (o falta un ajuste constante).

## 1.3 Las matemáticas

Regla de sustitución: si F′ = f,

  ∫ f(g(x))·g′(x) dx = ∫ f(u) du, con u = g(x).

Ajuste constante (la clave en ∫cos(3x)dx): si falta un factor k, se introduce y se compensa:

  ∫ cos(3x)dx = (1/3)∫cos(3x)·3 dx = (1/3)·sen(3x) + C.

Caso "factor de conversión": du = k·dx ⇒ dx = du/k; el k **sale dividiendo** (o multiplicando si aparece a la inversa).

## 1.4 Ejercicios

### 🟢 E1 — Costo marginal de maniobra
*Fuente: Guía S11–12, ítem 1a (ejercicio real del profe).*
El costo marginal de maniobrar x contenedores por hora es C′(x) = x³ + 5x − 7 (USD/h). Halle la familia de funciones de costo.

**Solución.**
1. Primitiva término a término, por linealidad:
   ∫x³dx = x⁴/4, ∫5x dx = 5·x²/2 = (5/2)x², ∫(−7)dx = −7x.
   *Por qué:* regla de potencia, sumando 1 al exponente y dividiendo por el nuevo exponente; las constantes salen multiplicando.
2. Se suma una sola +C al final (no una por término).
   *Por qué:* (x⁴/4 + C₁ + (5/2)x² + C₂ − 7x + C₃) es la misma familia que una única constante.

**Respuesta:** C(x) = x⁴/4 + (5/2)x² − 7x + K, K ∈ ℝ.
✔ SymPy: d/dx[x⁴/4 + (5/2)x² − 7x + C] = x³ + 5x − 7.

### 🟢 E2 — Flujo de camiones con exponente fraccionario
*Fuente: Guía S11–12, ítem 1g (real): 7t + 8t^(2/5).*
La tasa de ingreso de camiones por la puerta es r(t) = 7t + 8t^(2/5) (camiones/h). Halle el acumulado.

**Solución.**
1. ∫7t dt = (7/2)t².
2. ∫8t^(2/5)dt = 8 · t^(7/5)/(7/5) = 8·(5/7)·t^(7/5) = (40/7)t^(7/5).
   *Por qué:* n = 2/5 ⇒ n+1 = 7/5. Dividir por 7/5 es multiplicar por 5/7. Es el paso donde más errores aritméticos hay: escribe "n+1" explícito antes de dividir.
3. R(t) = (7/2)t² + (40/7)t^(7/5) + C.

✔ SymPy: d/dR(t) = 7t + 8t^(2/5), con R(t) = (7/2)t² + (40/7)t^(7/5) + C.

### 🟡 E3 — Distribución de arribos: no todo es ln
*Fuente: Guía S11–12, ítem 2c (real): ∫dx/(x² + 9).*
El perfil de probabilidad de tiempos entre arribos de naves tiene la forma 1/(x² + 9). Halle la primitiva.

**Solución.**
1. Identifica la **plantilla** del formulario: ∫du/(a² + u²) = (1/a)arctan(u/a) + C.
   *Por qué no es ln:* no hay ninguna x multiplicando el numerador; ln aparece cuando el numerador es (aproximadamente) la derivada del denominador.
2. Aquí u = x y a = 3 (pues a² = 9):
   ∫dx/(x² + 9) = (1/3)·arctan(x/3) + C.
3. **Control rápido:** d/dx[(1/3)arctan(x/3)] = (1/3)·[1/(1 + x²/9)]·(1/3) = (1/9)·(9/(9 + x²)) = 1/(x²+9). ✔

✔ SymPy verificado: d/dx[(1/3)arctan(x/3) + C] = 1/(x² + 9).

### 🟡 E4 — Fatiga del equipo: sustitución u directa
*Fuente: Guía S11–12, ítem 5d (real): ∫9t²/√(1 − t³) dt, respuesta oficial −6√(1 − t³) + C.*
La productividad de un equipo de descarga cae a medida que se agota el turno: la tasa de toneladas es 9t²/√(1 − t³). Acumule.

**Solución.**
1. **Elegir u:** la sub-expresión "de adentro" cuya derivada casi aparece afuera: u = 1 − t³.
   *Por qué:* el afuera tiene t² y el adentro tiene t³; la relación derivada/potencia es la pista.
2. **du** = −3t²dt ⇒ 9t²dt = −3du.
   *Por qué:* el 9t² no es exactamente −3t², pero como es constante, se ajusta: 9t²dt = (9/(−3))·(−3t²dt) = −3du.
3. Reemplazo total: ∫9t²/√(1−t³)dt = ∫(−3)·u^(−1/2)du.
   *Por qué u^(−1/2):* 1/√u = u^(−1/2), y así la regla de potencia sí aplica (n = −1/2 ≠ −1).
4. ∫−3u^(−1/2)du = −3 · (u^(1/2)/(1/2)) = −6u^(1/2) = −6√(1 − t³) + C.

✔ SymPy: d/dt[−6√(1 − t³)] = 9t²/√(1 − t³). **Coincide con la respuesta oficial de la guía.**

### 🔴 E5 — La u está disfrazada (raíz + argumento compuesto)
*Fuente: Guía S11–12, ítem 5e (real): ∫√x·sen(x^(3/2) − 1)dx, respuesta oficial −(2/3)cos(x^(3/2) − 1) + C.*
La curva de eficiencia de una grúa en función del bulto x es √x·sen(x^(3/2) − 1). Halle el acumulado.

**Solución.**
1. La sub-expresión con "sentido" es el argumento del seno: u = x^(3/2) − 1.
2. du = (3/2)x^(1/2)dx ⇒ **√x dx = (2/3)du**.
   *Por qué este es el paso insidioso:* el factor que sobra (√x) no es la derivada exacta, pero al despejar dx = (2/3)du/(x^(1/2)) la raíz **se cancela exactamente**. Esa cancelación limpia es la confirmación de que la u es la correcta.
3. ∫√x·sen(u)dx = ∫sen(u)·(2/3)du = (2/3)∫sen u du = −(2/3)cos u + C.
4. Vuelta a x: −(2/3)cos(x^(3/2) − 1) + C.

✔ SymPy verificado; coincide con la respuesta oficial de la guía.

### 🔴 E6 — Trampa del "parecido con arctan"
*Fuente: Guía S11–12, ítem 2f (real): ∫dx/(x² − 4), respuesta oficial (1/4)ln|(x−2)/(x+2)|.*
La tasa de reportes de fallas de un equipo es 1/(x² − 4). Halle la primitiva.

**Solución.**
1. **Diagnóstico:** es x² − a², con a = 2, NO x² + a². Arctan es para la suma; la resta va a logaritmos.
   *Por qué:* integrar 1/(x²−4) "a lo arctan" es el error clásico; además f tiene asíntotas en x = ±2, y arctan no tiene asíntotas verticales, así que la respuesta no puede ser arctan.
2. Fracciones parciales: 1/[(x−2)(x+2)] = (1/4)·[1/(x−2) − 1/(x+2)].
   *Verificación del paso:* (1/4)[(x+2) − (x−2)]/[(x−2)(x+2)] = (1/4)(4)/(x²−4) = 1/(x²−4). ✔
3. ∫ = (1/4)ln|x−2| − (1/4)ln|x+2| + C = (1/4)·ln|(x−2)/(x+2)| + C.

✔ SymPy: d/dx[(1/4)ln|(x−2)/(x+2)|] = 1/(x² − 4). **Coincide con la respuesta oficial.**

## 1.5 ✍️ Así se escribe en la prueba

> **Formato que puntúa (ítem 3 de la Guía S11–12 es literalmente "¿es correcta o incorrecta esta fórmula?"):**
> 1. Declara la u y su du **en una línea separada**: "u = 1 − t³, du = −3t² dt".
> 2. Muestra la integral ya convertida en u, sin x's: "∫ −3u^(−1/2) du".
> 3. Entrega la primitiva en u, luego el reemplazo de vuelta a x.
> 4. **Termina SIEMPRE con "+ C"** en integrales indefinidas. Sin +C la respuesta es *incorrecta* (mismo criterio del ítem 3 de la guía).
> 5. Usa valor absoluto dentro del ln: ln|x − 2|, no ln(x − 2).
> 6. Deja un renglón de control: deriva tu resultado mentalmente y comprueba que recuperas el integrando. Es 20 segundos y salva el ítem completo.

## 1.6 ⚠️ Trampas que cuestan puntos

- **Olvidar +C.** En indefinidas, la constante es parte de la respuesta.
- **Aplicar la regla de potencia a n = −1.** ∫dx/x no es x⁰/0: es ln|x|. (La propia guía S13–15 dedica su ítem 9 a recordarlo: "Se define ∫dx/x = ln|x| + C".)
- **No simplificar la fracción del ajuste.** 8·(5/7) debe quedar 40/7; el corrector descuenta pasos sin simplificar.
- **Elegir u = la función completa** cuando el integrando es un polinomio o un producto distributivo: si puedes distribuir y quedar con puras potencias, distribuye (más barato y menos error). Ejemplo del banco del curso: x²(x³ + 2) se distribuye antes de integrar.
- **Usar sustitución cuando el argumento es lineal** (cos 3x, e^{−x}): basta multiplicar y dividir por la constante; una u formal es válida pero más lenta.
- **Cambiar de signo al despejar dx.** Si du = −3t²dt, entonces 9t²dt = −3du, no +3du. Escribe el despeje explícito.
- **Confundir x² + a² con x² − a²** (E6): la primera → arctan; la segunda → ln con parciales.

---

# TEMA 2 · INTEGRACIÓN POR PARTES (LIATE)

## 2.1 El puerto primero

En una grúa pórtico hay dos roles: el **operador** (decide, no se mueve) y el **spreader** (se mueve, ejecuta). La integración por partes es exactamente ese reparto de tareas dentro de un producto que no se deja multiplicar: una parte del integrando **se queda quieta y se disecciona** (u), la otra **se integra de inmediato** (dv). El teorema cobra la diferencia más tarde, en la integral ∫v du — igual que en el puerto: la maniobra rápida de hoy genera trabajo de re-manipulación que se paga después.

Cuándo aparece esto en tu mundo: curvas de aprendizaje logarítmicas (tiempo por contenedor ∝ ln x), crecimiento exponencial de flota amortizado por una cantidad lineal, oscilaciones amortiguadas de la fila de camiones ( Oleaje de llegada de naves), descomposición de un backlog con impulso inicial (3 − 2x)e^(−x). Ninguna de esas cae con sustitución: **no hay ninguna g′(x) multiplicando afuera**.

## 2.2 La lógica en palabras

**Idea madre:** la regla del producto, leída al revés.
(uv)′ = u′v + uv′ ⇒ u′v = (uv)′ − uv′ ⇒ ∫u dv = uv − ∫v du.

**La fórmula del profe y su frase mágica.** En la pizarra real de la clase 11 (frames f0080 y f0083) el profe Añazco escribió:

  **∫u dv = uv − ∫v du**

y debajo el mnemotécnico: **"un día vi una vaca vestida de uniforme"**. Tomando las iniciales:

> **u n  d í a  v i  u na  v a ca  v es t i da  d e  u ni f or me**
> **U — D V | U V | V — D U**  ⇒  **u dv = uv − v du** (con el ∫ y el "−∫" sobreentendidos)

Es decir, la frase codifica **la propia fórmula**, en el mismo orden en que se escribe. Úsala para no equivocar el orden en el pizarrón: primero u·dv, luego uv, luego v·du.

**LIATE — cómo elegir u** (no es caprichoso: se elige la factor que *empeora menos* al derivarse):
1. **L**ogarítmica (ln x)
2. **I**nversa trigonométrica (arcsen, arctan)
3. **A**lgebraica (polinomios, x, x²)
4. **T**rigonométrica (sen, cos)
5. **E**xponencial (eˣ, aˣ)

Prioridad alta = se deriva hacia algo *más simple* (ln x → 1/x). Prioridad baja = se integra sin complicarse (eˣ → eˣ). *La excepción que el profe también usa:* si el integrando es (polinomio)×(eˣ o sen/cos), se elige u = polinomio y se repite partes hasta que el polinomio se extinga.

## 2.3 Las matemáticas

Fórmula: ∫u dv = u·v − ∫v du, con du = u′dx y v = ∫dv.

Método doble-parts (productos x^n·e^{ax} o x^n·sen/cos): aplicar partes n veces; el exponente del polinomio baja en uno cada pasada.

Método **cíclico/boomerang** (e^{ax}·sen x o e^{ax}·cos x): aplicar partes dos veces, sin cambiar el orden de LIATE; la integral original reaparece y se despeja como una ecuación algebraica: I = (algo) − I ⇒ 2I = (algo) ⇒ I = (algo)/2.

## 2.4 Ejercicios — los SEIS ítems reales del ítem 6 de la Guía S11–12

### 🟢 E1 — Curva de aprendizaje (solo logaritmo)
*Fuente: Guía S11–12, ítem 6b (real): ∫ln x dx. Respuesta oficial: x ln x − x + C.*
El tiempo promedio por contenedor decrece logarítmicamente. Acumule ∫ln x dx.

**Solución.**
1. No hay producto visible, pero se puede **inventar**: dv = dx (entonces v = x).
2. LIATE (no hay L compitiendo, pero ln es la máxima prioridad): **u = ln x, dv = dx**.
3. du = dx/x, v = x.
4. ∫ln x dx = x·ln x − ∫x·(dx/x) = x ln x − ∫dx = **x ln x − x + C**.
   *Por qué funciona:* el logaritmo desaparece al derivarse; el precio es integrar una constante.

✔ SymPy: d/dx[x ln x − x] = ln x. **Coincide con la respuesta oficial.**

### 🟢 E2 — Backlog con decremento controlado
*Fuente: Guía S11–12, ítem 6a (real): ∫(1 − x)eˣ dx. Respuesta oficial: −xeˣ + 2eˣ + C.*
La tasa de resolución de casos es (1 − x)eˣ. Acumule.

**Solución.**
1. LIATE: no hay L ni I; **u = 1 − x** (A, algebraica), **dv = eˣdx** (E).
2. du = −dx, v = eˣ.
3. ∫(1−x)eˣdx = (1−x)eˣ − ∫eˣ·(−dx) = (1−x)eˣ + ∫eˣdx.
4. = (1−x)eˣ + eˣ + C = (2 − x)eˣ + C, es decir **−xeˣ + 2eˣ + C**.

✔ SymPy verificado. **Coincide literalmente con la respuesta oficial de la guía.**

### 🟡 E3 — Costo de almacenamiento con saturación logarítmica
*Fuente: Guía S11–12, ítem 6c (real): ∫x² ln x dx. Respuesta oficial: (1/3)x³ln x − x³/9 + C.*

**Solución.**
1. LIATE: **L** vence a **A** ⇒ **u = ln x**, **dv = x²dx**.
   *Por qué no u = x²:* derivar x² lo simplifica, pero entonces tendrías que integrar ln x (la E1, factible pero más larga); la prioridad LIATE evita ese rodeo. Inténtalo al revés como contraejemplo: x³lnx/3 − ∫x³/(3x)dx = mismo resultado — funciona aquí, pero en general elegir mal duplica el trabajo.
2. du = dx/x, v = x³/3.
3. ∫x²ln x dx = (x³/3)ln x − ∫(x³/3)(dx/x) = (x³/3)ln x − (1/3)∫x²dx.
4. = (x³/3)ln x − (1/3)(x³/3) + C = **(1/3)x³ln x − x³/9 + C**.

✔ SymPy verificado. **Coincide con la respuesta oficial.**

### 🟡 E4 — Crecimiento de flota amortizado
*Fuente: Guía S11–12, ítem 6e (real): ∫2xe^{3x}dx. Respuesta oficial: (2/9)(3xe^{3x} − e^{3x}) + C.*

**Solución.**
1. u = 2x (A), dv = e^{3x}dx (E).
2. du = 2dx, v = e^{3x}/3.
   *Por qué v = e^{3x}/3:* ∫e^{3x}dx = (1/3)e^{3x}; el 3 del argumento divide. Es el error más frecuente de este ítem.
3. ∫2xe^{3x}dx = (2x/3)e^{3x} − ∫(e^{3x}/3)(2dx) = (2x/3)e^{3x} − (2/3)∫e^{3x}dx.
4. = (2x/3)e^{3x} − (2/3)(1/3)e^{3x} + C = (2x/3)e^{3x} − (2/9)e^{3x} + C = **(2/9)(3xe^{3x} − e^{3x}) + C**.

✔ SymPy verificado. **Coincide con la respuesta oficial.**

### 🔴 E5 — La v negativa: los signos se cobran puntos
*Fuente: Guía S11–12, ítem 6d (real): ∫(3 − 2x)e^{−x}dx. Respuesta oficial: (2x − 1)e^{−x} + C.*

**Solución.**
1. u = 3 − 2x, dv = e^{−x}dx.
2. du = −2dx, **v = −e^{−x}** (¡signo negativo!). *Por qué:* ∫e^{−x}dx = −e^{−x}.
3. Aplicación cuidadosa:
   ∫u dv = uv − ∫v du = (3−2x)(−e^{−x}) − ∫(−e^{−x})(−2dx)
          = −(3−2x)e^{−x} − ∫2e^{−x}dx
          = −(3−2x)e^{−x} + 2e^{−x} + C.
   *El doble negativo es el punto de falla:* en ∫v du, v = −e^{−x} y du = −2dx, y el producto de ambos negativos es **+**; pero hay un menos delante de ∫v du, que lo vuelve **−**. Escríbelo con paréntesis, no de memoria.
4. Simplificación: −(3−2x)e^{−x} + 2e^{−x} = (2x − 3 + 2)e^{−x} = **(2x − 1)e^{−x} + C**.

✔ SymPy verificado. **Coincide con la respuesta oficial.**

### 🔴 E6 — El bumerán: e^{−x}·sen x (método cíclico)
*Fuente: Guía S11–12, ítem 6f (real): ∫e^{−x}sen x dx. Respuesta oficial: −(1/2)e^{−x}(sen x + cos x) + C.*
La fila de camiones oscila amortiguada: la tasa es e^{−x}·sen x. Acumule.

**Solución.**
1. LIATE: no hay A; **T before E** ⇒ u = sen x, dv = e^{−x}dx.
   *Por qué no u = e^{−x}:* también funciona, pero altera sen↔cos en cada pasada y es fácil perder el rumbo; elige un criterio y **no lo cambies a mitad de camino**.
2. **Primera pasada:** du = cos x dx, v = −e^{−x}.
   I = −e^{−x}sen x − ∫(−e^{−x})cos x dx = −e^{−x}sen x + ∫e^{−x}cos x dx.
3. **Segunda pasada (mismo criterio):** u = cos x, dv = e^{−x}dx ⇒ du = −sen x dx, v = −e^{−x}.
   ∫e^{−x}cos x dx = −e^{−x}cos x − ∫(−e^{−x})(−sen x)dx = −e^{−x}cos x − ∫e^{−x}sen x dx = −e^{−x}cos x − I.
4. **La integral regresa.** Sustituye:
   I = −e^{−x}sen x + [−e^{−x}cos x − I]
   ⇒ 2I = −e^{−x}(sen x + cos x)
   ⇒ **I = −(1/2)e^{−x}(sen x + cos x) + C**.
   *Por qué + C vuelve a aparecer:* al despejar 2I, la ecuación elimina la constante; hay que reponerla.

✔ SymPy: d/dx[−½e^{−x}(sen x + cos x)] = e^{−x}sen x. **Coincide con la respuesta oficial.**

## 2.5 ✍️ Así se escribe en la prueba

> **Tabla de dos columnas** (el formato que el corrector puede seguir sin esfuerzo):
>
> | u = … | dv = … |
> |---|---|
> | du = … | v = ∫dv = … |
>
> Luego una sola línea: ∫u dv = uv − ∫v du = … y el desarrollo.
> **Reglas de formato:** (a) escribe v completa con su signo; (b) no cambies la elección de u entre pasadas; (c) en el método cíclico, NOMBRA la integral (I) en la primera línea, para poder despejarla; (d) cierra con + C; (e) deriva tu resultado como control.
>
> **Modelo de respuesta corta (E5):** *Por LIATE, u = 3−2x, dv = e^{−x}dx; du = −2dx, v = −e^{−x}. Entonces ∫(3−2x)e^{−x}dx = −(3−2x)e^{−x} − ∫2e^{−x}dx = −(3−2x)e^{−x} + 2e^{−x} + C = (2x−1)e^{−x} + C.*

## 2.6 ⚠️ Trampas que cuestan puntos

- **Usar partes cuando la sustitución basta.** Diagnóstico previo obligatorio: si ves una sub-expresión cuya derivada multiplica afuera (x·e^{x²}, sen t·e^{cos t}, x√(x²+4) — ítems 5g, 5h, 5i de la Guía S11–12), es **sustitución**, no partes. Partes es el plan B cuando no hay g′(x) afuera.
- **Signo de v.** Con dv = e^{−x}dx, v = −e^{−x}. Con dv = cos x dx, v = sen x (no −sen x).
- **Doble negativo en ∫v du.** Con v negativa y du negativa, la nueva integral va restando.
- **Cambiar de criterio en la segunda pasada** del método cíclico: la integral nunca vuelve a aparecer.
- **Olvidar reponer +C** tras despejar 2I.
- **No simplificar** (2 − x)eˣ: dejarlo como (1−x)eˣ + eˣ pierde el punto de "respuesta final".
- **Elegir u = eˣ con un polinomio presente.** El polinomio crece al integrarse y el problema se agrava; u debe ser el polinomio.
- **Aplicar partes a ∫ln x dx "porque no hay producto":** inventa dv = dx. Es un ejercicio real de la guía y cae en la PEP.

---

# TEMA 3 · INTEGRAL DEFINIDA

## 3.1 El puerto primero

La integral indefinida te da una familia de curvas; la **definida te da un número**, y ese número es exactamente lo que un Customer Service reporta: *"entre las 08:00 y las 12:00 ingresaron 214 camiones"*. Los límites de integración a y b son la **ventana del reporte**, y el valor de la integral es el **neto acumulado** dentro de esa ventana.

Con tu experiencia previa en operaciones de tráfico en tiempo real ya conoces este objeto: el sistema no suma "instantes", suma **rebanadas** de un flujo continuo. Las sumas de Riemann (Σf(c_k)Δx_k) son el análogo operativo de contar en intervalos de 5 minutos; la integral es lo que obtienes cuando el intervalo de muestreo tiende a cero.

Una precisión operativa que importa: **la integral definida es un saldo con signo**, no un área. Si la tasa es negativa (retiros de contenedores del patio), la integral los resta. El área (Tema 5) es otra pregunta, con otra respuesta.

## 3.2 La lógica en palabras

1. Primitiva f como en el Tema 1 (tabla, u-sustitución o partes).
2. Evalúa F en el límite superior y en el inferior y resta: **F(b) − F(a)**. Solo el *salto* importa: la +C se cancela.
3. Si el integrando tiene un quiebre (valor absoluto, cambio de signo) o una **discontinuidad dentro del intervalo**, no puedes aplicar F(b)−F(a) globalmente: **parte el intervalo** en el punto de quiebre, o declara que la integral no existe.
4. Antes de calcular **cualquier** cosa, mira el intervalo: si es simétrico [−a, a] y el integrando es impar, la respuesta es 0 gratis.

## 3.3 Las matemáticas

Definición: ∫ₐᵇ f(x)dx = lím_{‖P‖→0} Σ f(c_k)Δx_k.

Propiedades operativas:
- ∫ₐᵇ [αf + βg]dx = α∫ₐᵇf + β∫ₐᵇg
- ∫ₐᵇ = −∫ᵇₐ ; ∫ₐᵃ = 0 ; ∫ₐᵇ = ∫ₐᶜ + ∫_cᵇ
- Simetría: f impar en [−a,a] ⇒ ∫ = 0 ; f par en [−a,a] ⇒ ∫ = 2∫₀ᵃ
- Sustitución con límites: u = g(x) ⇒ los límites también cambian, u(a) y u(b), y **no se vuelve a x**.
- Acotación (sección (b) del Primer TFC, ítem 8 de la Guía S13–15): si m ≤ f ≤ M en [a,b], entonces **m(b−a) ≤ ∫ₐᵇf ≤ M(b−a)**.

## 3.4 Ejercicios — reales de la Guía S13–15, ítems 6 y 7

### 🟢 E1 — Turno de 1 hora con raíz
*Fuente: Guía S13–15, ítem 6b (real): ∫₀¹ x(1 − √x)² dx.*

**Solución.**
1. No hay sustitución obvia: **expande primero**. (1−√x)² = 1 − 2√x + x.
2. x(1−√x)² = x − 2x^(3/2) + x².
   *Por qué:* √x = x^(1/2), y x·x^(1/2) = x^(3/2). Convertir toda raíz a potencia fraccionaria antes de integrar evita errores.
3. ∫₀¹(x − 2x^(3/2) + x²)dx = [x²/2 − 2·(2/5)x^(5/2) + x³/3]₀¹.
4. = 1/2 − 4/5 + 1/3 = (15 − 24 + 10)/30 = **1/30**.

✔ SymPy: integrate = 1/30.

### 🟢 E2 — Ciclo de un semiorbit de 4 horas
*Fuente: Guía S13–15, ítem 6d (real): ∫₀^{2π} sen(s/2) ds.*

**Solución.**
1. Argumento lineal: ∫sen(s/2)ds = −2cos(s/2).
   *Por qué el 2:* ∫sen(ks)ds = −cos(ks)/k con k = 1/2 ⇒ factor 1/k = 2.
2. Evaluación: [−2cos(s/2)]₀^{2π} = −2cos(π) − (−2cos 0) = −2(−1) + 2(1) = 2 + 2 = **4**.

✔ SymPy: integrate = 4.

### 🟡 E3 — Ventana con sustitución (u-lineal) en definida
*Fuente: Guía S13–15, ítem 6e (real): ∫₃^{11} √(2x + 3) dx.*

**Solución.**
1. u = 2x + 3 ⇒ du = 2dx ⇒ dx = du/2.
2. **Cambio de límites:** x = 3 ⇒ u = 9 ; x = 11 ⇒ u = 25.
3. ∫₉^{25} √u · (du/2) = (1/2)·[ (2/3)u^(3/2) ]₉^{25} = (1/3)[u^(3/2)]₉^{25}.
4. = (1/3)(25^{3/2} − 9^{3/2}) = (1/3)(125 − 27) = (1/3)(98) = **98/3** ≈ 32.67.
   *Por qué 25^{3/2} = 125:* (25^{1/2})³ = 5³. Calcula siempre la raíz primero.

✔ SymPy: integrate = 98/3.

### 🟡 E4 — El resultado puede ser NEGATIVO (y eso está bien)
*Fuente: Guía S13–15, ítem 6a (real): ∫₁⁴ (1 − u)√u du.*

**Solución.**
1. Expande: (1−u)√u = u^(1/2) − u^(3/2).
2. F(u) = (2/3)u^(3/2) − (2/5)u^(5/2).
3. F(4) = (2/3)(8) − (2/5)(32) = 16/3 − 64/5 = (80 − 192)/15 = −112/15.
4. F(1) = 2/3 − 2/5 = 4/15.
5. ∫ = F(4) − F(1) = −112/15 − 4/15 = **−116/15** ≈ −7.73.
   *Por qué es legítimo:* en [1,4] el factor (1−u) es negativo y √u positivo, así que el integrando es negativo. **No es un error de cálculo.** Si la pregunta fuera "área", habría que partir en u = 1 y tomar valores absolutos.

✔ SymPy: integrate = −116/15.

### 🔴 E5 — La cara feroz que colapsa a cero (simetría)
*Fuente: Guía S13–15, ítem 7d (real): ∫_{−π/2}^{π/2} [x²·sen x/(1 + x²)] dx. ("Evalúe la integral definida, si existe.")*

**Solución.**
1. **Diagnóstico previo, antes de cualquier cálculo:** el intervalo [−π/2, π/2] es simétrico respecto de 0.
2. Paridad: f(−x) = (−x)²·sen(−x)/(1+(−x)²) = x²·(−sen x)/(1+x²) = −f(x). **Impar.**
   *Por qué:* x² y 1+x² son pares; sen x es impar; par × impar = impar.
3. Por lo tanto ∫ = **0**, sin integrar.
4. **Verificación de existencia:** el denominador 1 + x² ≥ 1 nunca se anula; sen x y el polinomio son continuos ⇒ la integral existe y el uso del teorema es legítimo.

✔ SymPy: paridad confirmada; valor numérico 0 (error < 10⁻¹²).

### 🔴 E6 — Límite con parámetro: no "simplificar" mal la potencia
*Fuente: Guía S13–15, ítem 7f (real): ∫₀^a x√(x² + a²) dx, con a > 0.*

**Solución.**
1. Sustitución u = x² + a² ⇒ du = 2x dx ⇒ x dx = du/2.
2. Límites: x = 0 ⇒ u = a² ; x = a ⇒ u = 2a².
3. (1/2)∫_{a²}^{2a²} √u du = (1/2)·(2/3)[u^(3/2)]_{a²}^{2a²} = (1/3)[(2a²)^{3/2} − (a²)^{3/2}].
4. Simplificación cuidadosa — **aquí está la insidia**:
   - (a²)^{3/2} = a³ (válido porque a > 0).
   - (2a²)^{3/2} = (2a²)^{1/2}·(2a²) = √2·|a|·2a² = 2√2·a³.
   *Por qué el |a|:* la regla u^{3/2} = (√u)³ necesita u ≥ 0, lo que se garantiza con a > 0. Repartir la potencia 3/2 como "2³·a^{2·(3/2)} = 8a³" es **el error**; (ab)^n ≠ a^n b^n cuando n no es entero y las bases pueden ser negativas.
5. ∫ = (1/3)(2√2 a³ − a³) = **a³(2√2 − 1)/3** (equivalente a (a³/3)(2√2 − 1)).

✔ SymPy: integrate = √2a³/3·… = a³(2√2−1)/3, confirmado.

## 3.5 ✍️ Así se escribe en la prueba

> **Secuencia que puntúa:**
> 1. Si usas sustitución, **cambia los límites en una línea visible**: "x = 3 ⇒ u = 9 ; x = 11 ⇒ u = 25".
> 2. Escribe la primitiva entre corchetes con los límites: [ (1/3)u^(3/2) ]₉^{25}.
> 3. Evalúa F(b) − F(a) mostrando ambos valores: "F(4) = −112/15, F(1) = 4/15".
> 4. Déjalo como fracción exacta (98/3, −116/15); el decimal es solo un comentario.
> 5. **No escribas +C** en una integral definida: se cancela y su presencia revela inseguridad.
> 6. Si la respuesta es negativa, agrega una frase: *"el integrando es negativo en el intervalo, por lo tanto el valor (con signo) es −116/15"*. Eso demuestra que no fue un error aritmético.

## 3.6 ⚠️ Trampas que cuestan puntos

- **No cambiar los límites al sustituir** (o cambiarlos y aun así volver a x): si mantienes límites en x, debes volver a x antes de evaluar. Elige una de las dos rutas y sé consistente.
- **Poner +C en una definida.**
- **Asustarse con un valor negativo** y "corregirlo" inventando un signo (E4). La integral es un saldo; el área no.
- **Ignorar la simetría** en intervalos simétricos (E5) y quemar 15 minutos en una integral imposible.
- **Usar simetría donde no hay simetría:** ∫₋₁³ x⁵dx NO es 0 (intervalo no simétrico) — es 364/3 (ítem 10a de la Guía S13–15, lo retoma el Tema 4).
- **Aplicar F(b) − F(a) con discontinuidad dentro del intervalo.** La propia guía lo advierte: *"Evalúe la integral definida, **si existe**"*. Ejemplo tipo: ∫₀³ dx/(x−1) no existe (el integrando tiende a ±∞ en x = 1, interior al intervalo). También ∫ csc(πt)cot(πt)dt requiere revisar dónde se anula csc.
- **Desarrollar (2a²)^{3/2} como 8a³** (E6): la regla de exponentes con fracciones exige base positiva.
- **Confundir radianes con grados** al evaluar sen/cos en los límites. Todo en radianes.
- **Olvidar el factor de ajuste del argumento lineal** (E2: el 2 de sen(s/2)).

---

# TEMA 4 · TEOREMA FUNDAMENTAL DEL CÁLCULO (TFC 1 y TFC 2)

## 4.1 El puerto primero

Piensa en el **contador de la grúa** y el **indicador instantáneo de la TGS/LMS**.

- **TFC 1 (evaluación):** el acumulado de un turno es el *contador al cierre* menos el *contador a la apertura*. F(b) − F(a). La lectura de apertura es irrelevante si solo te importa el incremento: por eso la +C desaparece.
- **TFC 2 (acumulación/medidor):** construye la función "acumulado desde la apertura hasta la hora x", F(x) = ∫ₐˣ f(t)dt. Su derivada **es la tasa actual**: F′(x) = f(x). Es literalmente el indicador en pantalla: cualquier sistema de operación que muestre un flujo instantáneo está derivando un acumulado.
- **Sección (b) del TFC 1 (teorema de acotación), ítem 8 de la Guía S13–15:** cuando el sistema no entrega la función completa sino cotas ("hoy el flujo estuvo entre 20 y 35 camiones/h"), igual puedes **cotar el acumulado del turno**. Esto es lo que hace un Customer Service cuando el dato fino no está disponible: informa un rango defendible.

Con tu formación en flujos de tráfico en tiempo real, el par **tasa ↔ acumulado** ya lo operabas a diario; el TFC es la formalización de ese par.

## 4.2 La lógica en palabras

**TFC 1 (dos partes, como las nombra el profe):**
- **(a) Evaluación:** si f es continua en [a,b] y F es cualquier primitiva de f, entonces ∫ₐᵇ f = F(b) − F(a). Convierte un problema de áreas en un problema de derivar hacia atrás.
- **(b) Acotación:** si m = mín f y M = máx f en [a,b], entonces m(b−a) ≤ ∫ₐᵇf ≤ M(b−a). Permite **estimar sin integrar** (el ítem 8 de la guía prohíbe expresamente integrar por neperiano: te obliga a usar esta parte).

**TFC 2 (acumulación):** si f es continua y F(x) = ∫ₐˣ f(t)dt, entonces F′(x) = f(x). Es decir: **derivar una integral con límite superior x = "quitar el sombrero y devolver el integrando con t→x"**. No hay que integrar nada. (Esto es lo que la guía S13–15 llama "Segundo Teorema Fundamental del Cálculo", ítem 10.)

**Conexión con PVI (ítem 4 de la Guía S11–12):** y′ = f(x), y(x₀) = y₀ ⇒ y(x) = ∫f + C, y C se determina con el dato. El ítem 8 de esa guía es el caso físico puro: v = ds/dt = 6sen(2t), s(0) = 0 ⇒ s(t) = −3cos(2t) + C, C = 3 ⇒ s(π/2) = −3cos(π) + 3 = 6 metros. **El TFC 1 aplicado a la tasa = desplazamiento neto.**

## 4.3 Las matemáticas

TFC1: ∫ₐᵇ f(x)dx = F(b) − F(a)
TFC1(b): m(b − a) ≤ ∫ₐᵇ f(x)dx ≤ M(b − a)
TFC2: d/dx ∫ₐˣ f(t)dt = f(x)
Variante con límite inferior variable: d/dx ∫_x^b f(t)dt = −f(x) (porque ∫_x^b = −∫_b^x)
Variante con cadena: d/dx ∫ₐ^{u(x)} f(t)dt = f(u(x))·u′(x)

## 4.4 Ejercicios — reales de la Guía S13–15, ítems 8 y 10 (+ Guía S11–12, ítems 4 y 8)

### 🟢 E1 — Cierre de turno
*Fuente: Guía S13–15, ítem 10b (real): ∫₀⁴ (1 + 3y − y²) dy, "por el Segundo TFC".*

**Solución.**
1. Primitiva: F(y) = y + (3/2)y² − y³/3.
2. F(4) = 4 + 24 − 64/3 = 28 − 64/3 = 20/3 ; F(0) = 0.
3. ∫ = F(4) − F(0) = **20/3**.

✔ SymPy: integrate = 20/3.

### 🟢 E2 — Valor absoluto: el quiebre dentro del intervalo
*Fuente: Guía S13–15, ítem 10h (real): ∫₀² |x − 1| dx.*

**Solución.**
1. |x − 1| cambia de forma en x = 1, que está **dentro** de [0,2].
   *Por qué hay que partir:* la función valor absoluto no tiene una sola expresión algebraica en el intervalo; aplicarle una primitiva única es ilegal.
2. En [0,1]: x − 1 ≤ 0 ⇒ |x−1| = 1 − x. En [1,2]: |x−1| = x − 1.
3. ∫₀¹(1−x)dx + ∫₁²(x−1)dx = [x − x²/2]₀¹ + [x²/2 − x]₁² = (1 − 1/2) + [(2 − 2) − (1/2 − 1)] = 1/2 + 1/2 = **1**.

✔ SymPy: integrate(Abs(x−1), (x,0,2)) = 1.

### 🟡 E3 — Simetría que NO aplica
*Fuente: Guía S13–15, ítem 10a (real): ∫₋₁³ x⁵ dx.*

**Solución.**
1. **Chequeo previo:** el integrando es impar, PERO el intervalo [−1,3] no es simétrico. La regla no aplica. (Este es exactamente el tipo de distracción que la PEP siembra.)
2. F(x) = x⁶/6.
3. F(3) = 729/6 ; F(−1) = 1/6 (la potencia par makes (−1)⁶ = 1).
4. ∫ = 729/6 − 1/6 = 728/6 = **364/3** ≈ 121.33.

✔ SymPy: integrate = 364/3.

### 🟡 E4 — El medidor instantáneo (TFC 2 puro)
*Fuente: adaptado del ítem 10c de la Guía S13–15 (∫√x dx).*

Sea F(x) = ∫₀ˣ cos(√t)dt. Calcule F′(x) y F′(1).

**Solución.**
1. Reconoce el patrón: derivada de una integral con **límite superior = x**.
2. **No intentes encontrar la primitiva** — cos(√t) no tiene primitiva elemental. El punto del TFC 2 es que no la necesitas.
3. F′(x) = cos(√x) (se reemplaza t por x en el integrando).
4. F′(1) = cos(1) ≈ **0.5403**.

✔ SymPy: diff(integrate(cos(sqrt(t)),(t,0,x)), x) − cos(√x) = 0; F′(1) = cos 1 ≈ 0.540302.

### 🔴 E5 — Acotación sin integrar (Sección (b) del TFC 1)
*Fuente: Guía S13–15, ítem 8a (real): ∫₁² (1/x) dx, con la instrucción expresa "NO integre por neperiano".*

**Solución.**
1. f(x) = 1/x es continua y **decreciente** en [1,2].
2. Mínimo y máximo en el intervalo (en una función monótona están en los extremos): m = f(2) = 1/2 ; M = f(1) = 1.
3. b − a = 2 − 1 = 1.
4. Teorema de acotación: m(b−a) ≤ ∫ ≤ M(b−a) ⇒ **1/2 ≤ ∫₁² dx/x ≤ 1**.
5. **Control (fuera de la respuesta, para tu tranquilidad):** el valor exacto es ln 2 − ln 1 = ln 2 ≈ 0.6931, y efectivamente 0.5 ≤ 0.6931 ≤ 1. ✔

✔ SymPy: 1/2 ≤ ln 2 ≤ 1 confirma.

> **Cómo se cotiza en general:** (i) verifica continuidad en [a,b]; (ii) halla m y M (derivando o usando monotonía); (iii) escribe la desigualdad con (b−a) multiplicando en los tres miembros. *Nota:* si además f es creciente, m = f(a), M = f(b).

### 🔴 E6 — TFC 2 con límite inferior variable y con cadena
*Fuente: tipo ítem 10 de la Guía S13–15 (ítems del banco del curso gem-T03-2).*

Calcule: **(a)** d/dx ∫_x³ dt/(1 + t⁴) ; **(b)** d/dx ∫₀^{x²} e^{−t²}dt.

**Solución (a).**
1. El límite **variable es el inferior**, y es x. Convierte: ∫_x³ = −∫₃ˣ.
   *Por qué:* ∫ₐᵇ = −∫ᵇₐ.
2. d/dx[−∫₃ˣ f(t)dt] = −f(x) = **−1/(1 + x⁴)**.
   *Trampa:* olvidar el signo menos es EL error de este formato.

**Solución (b).**
1. El límite superior no es x sino u(x) = x² ⇒ **regla de la cadena**.
2. d/dx ∫₀^{u} e^{−t²}dt = e^{−u²}·u′(x) = e^{−(x²)²}·(2x) = **2x·e^{−x⁴}**.
   *Por qué:* el integrando se evalúa en el límite superior, y luego se multiplica por la derivada del límite superior. La función e^{−t²} no se toca.
3. **Control:** en x = 1, la derivada vale 2/e ≈ 0.7358, un número positivo pequeño: coherente con que e^{−t²} es una "campana" que en t=1 ya decayó.

✔ SymPy: ambas derivadas verificadas exactamente.

## 4.5 ✍️ Así se escribe en la prueba

> **TFC 1(a):** "Como f es continua en [a,b], por el TFC 1 con F(x) = …, ∫ₐᵇ f dx = F(b) − F(a) = …". Menciona la continuidad: es hipótesis del teorema y muchos correctores la exigen.
>
> **TFC 1(b) — acotación:** escribe las tres líneas: m = …, M = …, b−a = …; luego "m(b−a) ≤ ∫ ≤ M(b−a)" y sustituye. **Nunca** respondas con el valor exacto si el enunciado pide estimación por acotación (el ítem 8 de la guía lo prohíbe).
>
> **TFC 2:** NO desarrolles la integral. Escribe: "Por el TFC 2, d/dx∫ₐˣ f(t)dt = f(x); el límite inferior constante a no afecta." Si el límite es función: "…= f(u(x))·u′(x) por la regla de la cadena."
>
> **PVI:** integra, escribe "+ C", y en una línea aparte impone la condición: "y(2) = 0 ⇒ … ⇒ C = …". Ejemplo real (Guía S11–12, 4a): y′ = 2x − 7, y(2) = 0 ⇒ y = x² − 7x + C; 0 = 4 − 14 + C ⇒ C = 10 ⇒ **y = x² − 7x + 10**.

## 4.6 ⚠️ Trampas que cuestan puntos

- **Integrar cuando piden derivar (y viceversa).** Antes de tocar el lápiz, subraya en el enunciado si dice "d/dx ∫…" (TFC 2, no se integra) o solo "∫…" (TFC 1, se integra).
- **Olvidar el signo −** cuando el límite variable es el inferior (E6a).
- **Olvidar u′(x)** cuando el límite superior es una función (E6b).
- **Conservar la variable t en la respuesta.** La respuesta debe estar en x.
- **Usar la acotación con m o M mal elegidos** por no analizar la monotonía de f en [a,b].
- **Aplicar TFC 1 a un integrando discontinuo** en el intervalo (csc, cot, 1/(x−1) con el polo adentro): primero pregunta "¿existe?".
- **Responder 0 por simetría sin verificar que el intervalo sea simétrico** (E3).
- **En PVI, olvidar la +C** o no sustituir el dato inicial: la guía repite este formato en los ítems 4 y 8 de S11–12, así que es casi seguro que aparezca.

---

# TEMA 5 · ÁREAS BAJO CURVA Y ENTRE CURVAS

## 5.1 El puerto primero

El patio de tránsito se planifica con **perfiles de ocupación**: una curva que dice cuántas posiciones (en filas) ocupa el stack a cada distancia x del muelle. Si el planificador pregunta *"¿cuántos m² de patio consume esta ola de naves entre x = 0 y x = 40?"*, la respuesta es un **área bajo una curva**. Si pregunta *"¿cuánto espacio libre hay entre el perfil del stack y el perfil de la zona de tránsito restringida?"*, es un **área entre curvas**. Y cuando la manzana de contenedores es curva (así se apilan las pilas estabilizadas) o hay una vía de giro circular, el área es la de una región limitada por circunferencias — exactamente los ítems 15g y 15h de la Guía S13–15.

La diferencia con el Tema 3 es de **signo y de objetivo**: la integral definida es un saldo con signo; el **área es siempre positiva**, por lo que hay que partir donde el integrando cambia de signo y sumar valores absolutos.

## 5.2 La lógica en palabras

**Receta universal (4 pasos):**
1. **Dibuja** o imagina la región; identifica las curvas que la limitan.
2. **Encuentra los cortes** (intersecciones entre curvas, o cortes con el eje). Ellos definen los límites de integración. *Si el enunciado ya da límites (y = −1, y = 3), úsalos.*
3. **Decide quién va arriba** (si integras en x) o **quién va a la derecha** (si integras en y). Verifica con **un punto de prueba** en el interior, no "a ojo".
4. **Integra arriba − abajo** (o derecha − izquierda). Si el signo cambia dentro del intervalo, **parte** en cada corte y suma valores absolutos.

**Cuándo integrar respecto de y:** si las curvas se dan como x = g(y) (ítems 15b, 15d, 16c, 16d de la guía) o si al despejar y obtienes dos ramas (+√ y −√) — integrar en x te obligaría a dos integrales con raíces; en y sale en una sola.

## 5.3 Las matemáticas

- Área bajo f ≥ 0 sobre el eje x, entre cortes a y b: A = ∫ₐᵇ f(x)dx.
- Área entre curvas en x: A = ∫ₐᵇ [f_arriba(x) − g_abajo(x)]dx.
- Curva que cruza el eje en c ∈ (a,b): A = |∫ₐᶜ f dx| + |∫_cᵇ f dx|.
- Región descrita en y (curvas x = φ(y) a la derecha, x = ψ(y) a la izquierda): A = ∫_c^d [φ(y) − ψ(y)]dy.
- Curva simétrica respecto del eje x dada por y = ±h(x): A = 2∫ₐᵇ h(x)dx.
- Círculo: circunferencia x² + y² = R² ⇒ y = ±√(R² − x²) ⇒ semicírculo superior es y = √(R² − x²), cuya primitiva es (x/2)√(R² − x²) + (R²/2)·arcsen(x/R).

## 5.4 Ejercicios — reales de los ítems 15 y 16 de la Guía S13–15

### 🟢 E1 — Huella de un stack parabólico
*Fuente: Guía S13–15, ítem 15a (real): la parábola y = 4x − x² y el eje x.*

**Solución.**
1. Cortes con el eje: 4x − x² = x(4 − x) = 0 ⇒ x = 0, x = 4.
2. Signo entre los cortes: en x = 1, y = 4 − 1 = 3 > 0 ⇒ la parábola está sobre el eje en todo (0,4). No hay que partir.
3. A = ∫₀⁴(4x − x²)dx = [2x² − x³/3]₀⁴ = 32 − 64/3 = (96 − 64)/3 = **32/3** ≈ 10.67.

✔ SymPy: integrate = 32/3.

### 🟢 E2 — Región descrita en y (primera vez)
*Fuente: Guía S13–15, ítem 15b (real): entre x(y) = 8 + 2y − y², el eje y y las rectas y = −1, y = 3.*

**Solución.**
1. La curva es x en función de y y los límites ya están dados en y ⇒ **integra respecto de y**.
2. Posición del eje y (x = 0) frente a la parábola: 8 + 2y − y² = −(y² − 2y − 8) = −(y−4)(y+2); en [−1,3] es positiva. La curva está a la derecha del eje.
3. A = ∫₋₁³(8 + 2y − y²)dy = [8y + y² − y³/3]₋₁³.
4. En y = 3: 24 + 9 − 9 = 24. En y = −1: −8 + 1 + 1/3 = −20/3.
5. A = 24 − (−20/3) = 24 + 20/3 = (72 + 20)/3 = **92/3** ≈ 30.67.

✔ SymPy: integrate = 92/3.

### 🟡 E3 — La curva que cruza el eje (aquí se pierden más puntos)
*Fuente: Guía S13–15, ítem 15c (real): y = x³ − 6x² + 8x y el eje x.*

**Solución.**
1. Ceros: x³ − 6x² + 8x = x(x² − 6x + 8) = x(x − 2)(x − 4) ⇒ x = 0, 2, 4.
2. Signo: en (0,2) positivo (x=1: 1−6+8=3>0); en (2,4) negativo (x=3: 27−54+24=−3<0).
3. **Hay que partir en x = 2.**
4. ∫₀²(x³−6x²+8x)dx = [x⁴/4 − 2x³ + 4x²]₀² = 4 − 16 + 16 = 4.
5. ∫₂⁴(x³−6x²+8x)dx = [x⁴/4 − 2x³ + 4x²]₂⁴ = (64 − 128 + 64) − 4 = 0 − 4 = −4.
6. A = |4| + |−4| = **8**.
   *Por qué no es 0:* ∫₀⁴ daría 4 + (−4) = 0, que es el **saldo neto**, no el área. Devolver 0 aquí es la respuesta trampa que el ítem está diseñado para cazar.

✔ SymPy: 4 − (−4) = 8.

### 🟡 E4 — Dos parábolas enfrentadas
*Fuente: Guía S13–15, ítem 15e (real): y = 6x − x² y y = x² − 2x.*

**Solución.**
1. Intersecciones: 6x − x² = x² − 2x ⇒ 8x − 2x² = 0 ⇒ 2x(4 − x) = 0 ⇒ x = 0, x = 4.
2. Punto de prueba en (0,4): x = 1 ⇒ 6(1) − 1 = 5 y 1 − 2 = −1. La parábola 6x − x² va **arriba**.
3. A = ∫₀⁴[(6x − x²) − (x² − 2x)]dx = ∫₀⁴(8x − 2x²)dx = [4x² − (2/3)x³]₀⁴ = 64 − 128/3 = (192−128)/3 = **64/3** ≈ 21.33.

✔ SymPy: integrate = 64/3.

### 🔴 E5 — Recta y circunferencia: función implícita y simetría
*Fuente: Guía S13–15, ítem 15g (real): la recta x = 3 y el círculo x² + y² = 25.*

**Solución.**
1. Región: interior del círculo a la derecha de x = 3 (x de 3 a 5).
2. **Simetría respecto del eje x** ⇒ A = 2∫₃⁵ y_superior dx.
   *Por qué duplica:* el círculo es simétrico; arriba y abajo tienen la misma área. Integrar solo la rama superior y olvidar el 2 es el error típico.
3. y_superior = √(25 − x²), cuya primitiva (de tabla, con R = 5) es
   F(x) = (x/2)√(25 − x²) + (25/2)·arcsen(x/5).
4. F(5) = (5/2)(0) + (25/2)(π/2) = 25π/4.
   F(3) = (3/2)(4) + (25/2)·arcsen(3/5) = 6 + (25/2)arcsen(3/5).
5. A = 2[25π/4 − 6 − (25/2)arcsen(3/5)] = **25π/2 − 12 − 25·arcsen(3/5) ≈ 11.18**.
   *Nota de escritura:* no "despejes" arcsen(3/5) a un decimal sin mostrar la forma exacta; el corrector quiere la forma cerrada.

✔ SymPy: 2∫₃⁵√(25−x²)dx = 25π/2 − 12 − 25·asin(3/5); valor numérico 11.1824.

### 🔴 E6 — Integrar en y aunque "podrías" en x
*Fuente: Guía S13–15, ítem 16d (real): x = y² − 4y y x = 2y − y².*

**Solución.**
1. Ambas curvas son x en función de y ⇒ **integra en y**. Despejar y para integrar en x daría dos ramas de parábola y dos integrales: posible pero caro y propenso a error.
2. Intersecciones: y² − 4y = 2y − y² ⇒ 2y² − 6y = 0 ⇒ 2y(y − 3) = 0 ⇒ y = 0, y = 3.
3. **Quién está a la derecha** — punto de prueba y = 1:
   y² − 4y = 1 − 4 = −3 ; 2y − y² = 2 − 1 = 1. ⇒ La curva x = 2y − y² queda a la **derecha**.
   *Por qué "derecha" y no "arriba":* al integrar en y, la resta es (derecha − izquierda), análoga a (arriba − abajo) en x.
4. A = ∫₀³[(2y − y²) − (y² − 4y)]dy = ∫₀³(6y − 2y²)dy = [3y² − (2/3)y³]₀³ = 27 − 18 = **9**.

✔ SymPy: integrate = 9.

## 5.5 ✍️ Así se escribe en la prueba

> **Esqueleto que puntúa (cópialo en los 4 pasos):**
> 1. *"Intersecciones: [ecuación] ⇒ x = …, x = … (límites de integración)."*
> 2. *"Punto de prueba x₀ = … : f(x₀) = …, g(x₀) = … ⇒ f va arriba en (a,b)."*
> 3. *"A = ∫ₐᵇ [f(x) − g(x)]dx = ∫ₐᵇ (…)dx = [F(x)]ₐᵇ = …"*
> 4. *"A = … (unidades²)"* — con la forma exacta primero y el decimal entre paréntesis.
>
> Si la región se integra en y, **decláralo**: *"Como las curvas están dadas como x = φ(y), integramos respecto de y entre y = … e y = …"*. Si hay simetría, declárala también: *"Por simetría respecto del eje x, A = 2∫…"*. Si hay cruce con el eje: *"La curva cambia de signo en x = c; partimos: A = |∫ₐᶜ| + |∫_cᵇ|."*

## 5.6 ⚠️ Trampas que cuestan puntos

- **No partir donde el integrando cambia de signo** (E3): la respuesta "0" o el valor neto en lugar del área. Es la trampa #1 de la PEP.
- **Integrar (abajo − arriba)** por no verificar con punto de prueba: el resultado sale negativo y se anula el ítem.
- **Usar los cortes como límites cuando el enunciado ya da límites** (E2): si dan y = −1 e y = 3, esos son los límites, no los cortes con el eje.
- **Olvidar el factor 2 de simetría** en circunferencias o curvas y = ±h(x) (E5).
- **Elegir la variable equivocada.** Regla práctica: si el enunciado da x = …(y), integra en y. / Si al despejar aparecen ±√, integra en la otra variable.
- **Duplicar área por partir mal:** si partes en cada corte, no vuelvas a sumar el tramo dos veces.
- **Dejar el área con signo negativo** "porque el gráfico está abajo": área = |∫|, siempre ≥ 0.
- **Errores de primitiva en la raíz circular:** (x/2)√(R²−x²) + (R²/2)arcsen(x/R). Verifica derivando antes de evaluar.

---

## 🧾 VARIANTES REALES ADICIONALES (de la misma guía, para autoevaluación rápida)

Estas también fueron verificadas con SymPy y sirven como banco extra:

| Fuente | Ejercicio | Respuesta |
|---|---|---|
| S13–15, 15d | x(y) = 4 − y² y el eje y | 32/3 |
| S13–15, 15f | y² = x² − x⁴ | 4/3 |
| S13–15, 15h | x²+y² = 4 y x²+y² = 4x | 8π/3 − 2√3 ≈ 4.914 |
| S13–15, 15i | y = eˣ y y = e⁻ˣ entre x = 0 y x = 1 | e + 1/e − 2 ≈ 1.0862 |
| S13–15, 16a | y = 5x − x² e y = x | 32/3 |
| S13–15, 16c | x = y² − 2, x = e^y, y = ±1 | e − 1/e + 10/3 ≈ 5.684 |
| S13–15, 7a | ∫₀¹ x²(1+2x³)⁵dx | 182/9 |
| S13–15, 7b | ∫₀^√π x·cos(x²)dx | 0 |
| S13–15, 7c | ∫_{1/6}^{1/2} csc(πt)cot(πt)dt | 1/π |
| S13–15, 7e | ∫₀^{π/2} cos x·sen(sen x)dx | 1 − cos(1) ≈ 0.4597 |
| S11–12, 5a | ∫2(2x+4)⁵dx | (1/6)(2x+4)⁶ + C |
| S11–12, 7 | curva por (9,4) con y′ = 3√x | y = 2x^(3/2) − 50 |
| S11–12, 8 | v = 6sen(2t), s(0)=0, s(π/2) | 6 m |

---

## 📋 PLAN DE ESTUDIO SUGERIDO (hasta el miércoles)

1. **Lunes por la noche:** Temas 1 y 2 completos. Meta: resolver los 12 ejercicios en ≤ 60 min con el pack cerrado; repasar solo los 🔴.
2. **Martes en la mañana:** Temas 3 y 4. Meta: 40 min. Enfatiza E5 (simetría) y E6 (parámetro) del Tema 3, y E5–E6 (TFC 2) del Tema 4.
3. **Martes por la tarde:** Tema 5 completo + la tabla de variantes. Meta: 60 min. La receta de 4 pasos debe salir automática.
4. **Martes noche:** simulacro: 12 ítems mezclados (2 por tema) en 60 min, sin apuntes. Los ítems 🔴 son el nivel PEP.
5. **Miércoles previo al examen:** solo el formulario mínimo, el formulario de primitivas circulares y la lista de trampas. Nada nuevo.

**Regla de oro transversal:** antes de responder, clasifica el ítem en 5 segundos — *¿tabla directa? ¿hay g′(x) afuera (u)? ¿producto sin g′ afuera (partes/LIATE)? ¿piden un número (definida/área) o una función (indefinida)? ¿dicen "d/dx ∫" (TFC 2, no integrar)?* Esa clasificación es, en la práctica, el 60 % del puntaje de la PEP.
