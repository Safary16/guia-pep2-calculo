# ⛓️⛰️ PACK DE DERIVADAS — M6 La Cadena + M7 Extremos
**Ampliación del arcade "Misión Final: El Puerto de las Integrales" (v2) · PEP 2 mié 09-12-2026**

**Por qué existe este pack:** la transcripción de la clase confirma que la PEP 2 INCLUYE derivadas. La auditoría (AUDITORIA_FINAL_0612.md) verificó con sympy las 10 variantes de la cadena de la pauta (P1) y los métodos de extremos (P2: 6 pasos de cm1 + criterio de 2.ª derivada de cm2); el hueco H2 era justo «extremos absolutos en [a,b]», que aquí se cierra con 2 casos explícitos en M7.

**Reglas de este pack:** primero el fenómeno portuario, después la lógica en palabras, recién ahí la matemática en **Unicode puro** (PROHIBIDO LaTeX, cero $...$). Cada misión: contexto puerto → lógica → matemáticas → 6 ejercicios graduados (🟢🟢🟡🟡🔴🔴) con solución paso a paso y el *por qué* de cada paso → recuadro «✍️ Así se escribe en la prueba» → trampas → 3 ejemplos con desvanecimiento (F1 completo / F2 con hueco / F3 solo enunciado).

**Verificación:** toda derivada de este pack fue comprobada con `sympy.diff` y toda tabla de signos / extremo absoluto con `sympy.solve` + evaluación en los candidatos. Resultados al final del archivo.

---

# MISIÓN 6 · ⛓️ LA CADENA — regla de la cadena para sen(G(x))

## 6.1 El puerto primero (contexto)

En el terminal, la grúa no lee el ángulo del cable directamente: lee **la posición del carro** y a partir de ella calcula el ángulo. Hay una función dentro de otra: el ángulo depende del carro, y el seno depende del ángulo. Eso es una **composición** f(G(x)).

La regla de la cadena es el protocolo de la grúa: **deriva la función de AFUERA quedándote con lo de adentro igual, y multiplica por la derivada de lo de adentro.**

  (sen G(x))′ = cos(G(x)) · G′(x)

Nunca es (sen G)′ = cos(G) solo: si falta G′, la grúa se quedó quieta y el dato sale mal. Ese es el error dominante de la prueba (E-CAD).

## 6.2 La lógica en palabras

1. Mira si hay algo **dentro** de sen/cos/ln/e^.../raíz: eso es G(x).
2. Deriva la de afuera (sen→cos, ln→1/u, e^u→e^u, √u→1/(2√u)) **dejando G intacta**.
3. Multiplica por G′(x), la derivada de lo de adentro.
4. Si G′ tiene un factor constante (G = 3x ⇒ G′ = 3), ese factor sale multiplicando: 3·cos(3x).
5. Revisa el dominio: ln necesita argumento > 0; la raíz, argumento ≥ 0.

## 6.3 Las matemáticas (Unicode)

- f(x) = sen(G(x))  ⇒  f′(x) = cos(G(x)) · G′(x)
- f(x) = cos(G(x))  ⇒  f′(x) = −sen(G(x)) · G′(x)
- f(x) = ln(G(x))   ⇒  f′(x) = G′(x)/G(x)
- f(x) = e^(G(x))   ⇒  f′(x) = e^(G(x)) · G′(x)
- f(x) = √(G(x))    ⇒  f′(x) = G′(x)/(2·√(G(x)))
- f(x) = arctan(G(x)) ⇒ f′(x) = G′(x)/(1 + G(x)²)
- Cadena doble: sen(cos(3x)) ⇒ −sen(cos(3x)) · (−sen(3x)·3) = −3·sen(3x)·cos(cos(3x)). Se aplica la regla dos veces, de afuera hacia adentro.

**Las 10 G verificadas de la pauta (P1):** x⁷−5x · ln(x²+1) · e^(2x)+2 · √(x²+2) · cos(3x) · x/(x+1) · arctan x · x²·eˣ · ln(x²) · cos(x²). Todas con f = sen(G(x)) y f′ = cos(G)·G′.

## 6.4 Ejercicios (6, graduados)

### 🟢 D01 — El carro cuadrado
Derive f(x) = sen(x²).
**Solución paso a paso.**
1. Hay algo dentro del seno: G(x) = x². *Por qué:* sen no está aplicado a x sola, sino a x²: es composición.
2. Derivo afuera: (sen u)′ = cos u, con u = x² queda cos(x²). *Por qué:* la de afuera se deriva como siempre, dejando lo de adentro intacto.
3. Multiplico por G′(x) = 2x. *Por qué:* la cadena exige la derivada de lo de adentro; sin ella la cuenta está incompleta (E-CAD).
4. f′(x) = 2x·cos(x²). *Verificación barata:* en x = 1, f′ = 2·cos(1) ≈ 1,08 (sympy confirma 2x·cos(x²)).

### 🟢 D02 — El cable triple
Derive f(x) = sen(3x).
1. G(x) = 3x (hay algo dentro del seno).
2. Afuera: cos(3x), dejando el 3x intacto.
3. G′(x) = 3: factor constante que sale multiplicando.
4. f′(x) = 3·cos(3x). *Por qué del 3:* si derivo sen(3x) como si fuera sen(x) pierdo el G′ y la respuesta queda chica exactamente en factor 3 (trampa clásica).

### 🟡 D03 — El registro del carro (log dentro)
Derive f(x) = sen(ln(x²+1)). Dominio: todo ℝ, porque x²+1 > 0 siempre.
1. G(x) = ln(x²+1): lo de adentro del seno es un ln.
2. Afuera: cos(ln(x²+1)).
3. G′(x): cadena sobre el ln: (ln u)′ = u′/u con u = x²+1, u′ = 2x ⇒ G′ = 2x/(x²+1).
4. f′(x) = (2x/(x²+1))·cos(ln(x²+1)). *Por qué:* faltaba el 2x del numerador es el error M08 (derivar ln sin su u′).

### 🟡 D04 — El cable exponencial
Derive f(x) = sen(e^(2x)).
1. G(x) = e^(2x).
2. Afuera: cos(e^(2x)).
3. G′ = (e^u)′ = e^u·u′ con u = 2x ⇒ G′ = 2·e^(2x).
4. f′(x) = 2·e^(2x)·cos(e^(2x)). *Trampa:* olvidar el 2 de la exponencial (quedaría e^(2x)·cos(e^(2x))).

### 🔴 D05 — Doble cadena (sen de cos)
Derive f(x) = sen(cos(3x)).
1. Afuera sen, adentro cos(3x): G(x) = cos(3x).
2. (sen u)′ = cos u ⇒ cos(cos(3x)).
3. G′ = (cos u)′ = −sen(u)·u′ con u = 3x ⇒ G′ = −3·sen(3x). *Aquí está el menos:* es el signo que se pierde.
4. f′(x) = −3·sen(3x)·cos(cos(3x)). *Por qué:* dos capas, dos multiplicaciones; el menos viene de derivar el cos de adentro.

### 🔴 D06 — El ángulo del teodolito
Derive f(x) = sen(arctan x).
1. G(x) = arctan x; afuera: cos(arctan x).
2. (arctan u)′ = u′/(1+u²) ⇒ G′ = 1/(1+x²).
3. f′(x) = cos(arctan x)/(1+x²). Equivalente simplificada: como cos(arctan x) = 1/√(1+x²), también f′ = 1/(1+x²)^(3/2). *Ambas valen.*
4. *Por qué:* arctan es la inversa de tan; su derivada es 1/(1+x²), no 1/x.

## 6.5 ✍️ Así se escribe en la prueba (M6)
> «Sea f(x) = sen(G(x)). Entonces f′(x) = cos(G(x))·G′(x).» Escribe SIEMPRE los dos factores: el cos(G) y el G′. Si tu respuesta tiene cos(G) pero no G′, está mal aunque «se vea parecida».

## 6.6 ⚠️ Trampas (M6)
- **E-CAD:** olvidar G′(x) (quedar solo cos(G)). Es el error más caro de la P1.
- **Signo en cadena doble:** en sen(cos(3x)) el − de (cos u)′ se pierde con frecuencia.
- **Confundir cadena con producto:** x²·sen(x) NO es cadena (es producto, K18); sen(x²) SÍ es cadena. La diferencia: ¿la x² está DENTRO del paréntesis del seno?
- **Dominio:** ln(G) exige G > 0; si el dominio restringe x, hay que decirlo (paso 4 de la pauta).
- **arctan:** derivada 1/(1+x²), no 1/x; ln: u′/u, no 1/u sin u′.

## 6.7 Ejemplos con desvanecimiento (M6)
- **F1 (completo):** Derive sen(x³). ① G = x³. ② afuera: cos(x³). ③ G′ = 3x². ④ f′ = 3x²·cos(x³).
- **F2 (hueco):** Derive sen(x²+1). ① G = x²+1. ② afuera: cos(x²+1). ③ G′ = ____ (rellena). ④ f′ = ____·cos(x²+1). → G′ = 2x; f′ = 2x·cos(x²+1).
- **F3 (solo enunciado):** Derive f(x) = sen(√(x²+2)). (Solución: f′ = (x/√(x²+2))·cos(√(x²+2)).)

---

# MISIÓN 7 · ⛰️ EXTREMOS — criterios de 1.ª y 2.ª derivada + absolutos en [a,b]

## 7.1 El puerto primero (contexto)

La **vigía de la marea** (cm1) mira la curva de f y busca dónde se aplana: esos son los **puntos críticos**, donde f′ = 0 (o no existe). Alrededor de un crítico, f′ cambia de signo: de + a − es una **cumbre (máximo local)**; de − a + es un **valle (mínimo local)**. Eso es la **tabla de signos**.

El **velocímetro** (cm2) da la segunda derivada: f″ mide la concavidad. Si en el crítico f″ > 0, la curva es ∪ y hay **mínimo**; si f″ < 0, es ∩ y hay **máximo**; si f″ = 0, el criterio no decide y hay que volver a la tabla de signos de f′.

Y cuando el profe pide el **máximo/mínimo ABSOLUTO en un intervalo cerrado [a,b]**, la regla es de aduana: **evalúa f en los críticos que caen DENTRO del intervalo y en los extremos a y b; el mayor valor es el máximo absoluto y el menor el mínimo absoluto.** Nunca mires ±∞ si te dieron [a,b].

## 7.2 La lógica en palabras

**Método de 6 pasos (cm1, criterio de la 1.ª derivada):**
1. Dominio de f.
2. f′(x) y factorización.
3. Puntos críticos: f′ = 0 (y donde f′ no existe, dentro del dominio).
4. Tabla de signos de f′ entre los críticos (elige un punto de prueba en cada tramo).
5. Clasificación: + → − = máximo local; − → + = mínimo local; sin cambio = no hay extremo.
6. Evalúa f en los extremos (coordenadas (x, f(x))).

**Criterio de la 2.ª derivada (cm2):** en un crítico c, calcula f″(c). f″(c) > 0 ⇒ mínimo local; f″(c) < 0 ⇒ máximo local; f″(c) = 0 ⇒ no decide, usa la tabla de f′.

**Absolutos en [a,b] (cierre del hueco H2):** candidatos = {críticos de f dentro de (a,b)} ∪ {a, b}; evalúa f en todos; el mayor es el máximo absoluto, el menor el mínimo absoluto.

## 7.3 Las matemáticas (Unicode)

- f′(x) = 0 ⇒ x = c es crítico.
- Tabla de signos: elijo x₀ en cada tramo y miro el signo de f′(x₀).
- 1.ª derivada: f′ pasa + → − en c ⇒ máximo local en (c, f(c)); − → + ⇒ mínimo local.
- 2.ª derivada: f″(c) > 0 ⇒ mínimo; f″(c) < 0 ⇒ máximo; f″(c) = 0 ⇒ indecidido (ej: f = x⁴ en 0).
- Absoluto en [a,b]: máx = max{ f(c) : c crítico en (a,b) } ∪ { f(a), f(b) }; mín análogo con min.

## 7.4 Ejercicios (6, graduados)

### 🟢 E01 — La parábola del patio
Halle los extremos locales de f(x) = x² − 4x + 3 con el criterio de la 2.ª derivada.
1. Dominio: todo ℝ. *Por qué:* es un polinomio, no hay restricciones.
2. f′(x) = 2x − 4. *Por qué:* regla de la potencia término a término.
3. Crítico: 2x − 4 = 0 ⇒ x = 2.
4. f″(x) = 2; f″(2) = 2 > 0. *Por qué:* la segunda derivada de una cuadrática es la constante 2·(coef de x²).
5. ⇒ **mínimo local en (2, −1)**, porque f(2) = 4 − 8 + 3 = −1.

### 🟢 E02 — Tabla de signos de la cúbica simple
Clasifique los extremos de f(x) = x³ − 3x con la tabla de signos de f′.
1. f′(x) = 3x² − 3 = 3(x−1)(x+1). *Por qué:* factorizo para leer los cortes directo.
2. Críticos: x = −1 y x = 1.
3. Puntos de prueba: x = −2 ⇒ f′ = 9 > 0; x = 0 ⇒ f′ = −3 < 0; x = 2 ⇒ f′ = 9 > 0. *(sympy: 9, −3, 9.)*
4. En x = −1: + → − ⇒ **máximo local** en (−1, f(−1)) = (−1, 2).
5. En x = 1: − → + ⇒ **mínimo local** en (1, f(1)) = (1, −2).
6. f″ = 6x confirma: f″(−1) = −6 < 0 (máx) y f″(1) = 6 > 0 (mín).

### 🟡 E03 — La pauta P2 completa (método de 6 pasos)
Halle los extremos locales de f(x) = 2x³ − 3x² − 36x.
1. Dominio: ℝ.
2. f′(x) = 6x² − 6x − 36 = 6(x−3)(x+2). *(sympy: 6(x−3)(x+2).)*
3. Críticos: x = −2 y x = 3.
4. Tabla: x = −3 ⇒ f′ = 36 > 0; x = 0 ⇒ f′ = −36 < 0; x = 4 ⇒ f′ = 36 > 0.
5. x = −2: + → − ⇒ **máximo local (−2, 44)**; x = 3: − → + ⇒ **mínimo local (3, −81)**. *(f(−2) = 44, f(3) = −81, sympy.)*
6. Verificación con f″ = 12x − 6: f″(−2) = −30 < 0 (máx) ✓; f″(3) = 30 > 0 (mín) ✓.

### 🟡 E04 — Criterio de 2.ª derivada directo
Clasifique el punto crítico de f(x) = 2x³ − 3x² − 36x en x = 3 solo con f″.
1. f′(3) = 0 (ya es crítico).
2. f″(x) = 12x − 6 ⇒ f″(3) = 30.
3. 30 > 0 ⇒ **mínimo local** en (3, −81). *Por qué:* ∪ ⇒ valle.

### 🔴 E05 — El caso indecidido (f″ = 0)
f(x) = x⁴. ¿Hay extremo en x = 0? Use la tabla de signos porque f″(0) = 0.
1. f′(x) = 4x³; crítico x = 0. f″(x) = 12x² ⇒ f″(0) = 0: **el criterio de 2.ª derivada NO decide.**
2. Tabla de f′: x = −1 ⇒ f′ = −4 < 0; x = 1 ⇒ f′ = 4 > 0.
3. − → + en x = 0 ⇒ **mínimo local en (0, 0)**. *Por qué:* aunque f″ = 0, la 1.ª derivada sí cambia de signo.

### 🔴 E06 — Absoluto en [a,b] (regla de aduana)
Halle el máximo y mínimo ABSOLUTO de f(x) = x³ − 3x en [−2, 2].
1. Críticos dentro de (−2, 2): x = −1 y x = 1 (ambos caen dentro).
2. Candidatos: −2, −1, 1, 2 (críticos dentro + extremos del intervalo).
3. Evalúo: f(−2) = −2; f(−1) = 2; f(1) = −2; f(2) = 2. *(sympy confirma {-2:−2, -1:2, 1:−2, 2:2}.)*
4. El mayor es 2 y el menor −2 ⇒ **máximo absoluto 2 (en x = −1 y x = 2); mínimo absoluto −2 (en x = −2 y x = 1).**
5. *Por qué no ±∞:* con intervalo cerrado solo importan los candidatos; mirar el comportamiento en infinito es para dominio abierto.

## 7.5 Dos casos EXPLÍCITOS de extremo absoluto en [a,b]

### Caso A — f(x) = x³ − 3x en [−2, 2] (resuelto arriba como E06)
Candidatos {−2, −1, 1, 2} → f = {−2, 2, −2, 2} ⇒ **máx abs = 2, mín abs = −2.** Nota didáctica: el máximo local (−1, 2) y el valor en el borde (2, 2) empatan; en intervalo cerrado el empate se declara en ambos puntos.

### Caso B — f(x) = x² − 4x + 5 en [0, 3]
1. f′(x) = 2x − 4 = 0 ⇒ x = 2, que cae dentro de (0, 3). Candidatos: {0, 2, 3}.
2. f(0) = 5; f(2) = 4 − 8 + 5 = 1; f(3) = 9 − 12 + 5 = 2. *(sympy: {0:5, 2:1, 3:2}.)*
3. ⇒ **máximo absoluto 5 en x = 0 (¡en el BORDE, no en un crítico!)** y **mínimo absoluto 1 en x = 2 (el crítico, que además es mínimo local por f″ = 2 > 0).**
4. *Por qué este caso enseña:* el máximo absoluto cayó en el extremo del intervalo, no en un punto crítico — por eso la regla SIEMPRE incluye a y b.

## 7.6 ✍️ Así se escribe en la prueba (M7)
> «f′(x) = … = 0 ⇒ x = c₁, c₂ (críticos). Tabla de signos: … En c₁, f′ pasa de + a − ⇒ máximo local (c₁, f(c₁)). Verificación: f″(c₁) < 0 ✓.»
> Para absoluto en [a,b]: «Los candidatos son los críticos dentro de [a,b] y los extremos a, b. Evalúo f en cada uno: f(…)=…, f(…)=…, f(a)=…, f(b)=… ⇒ máximo absoluto = … en x = …, mínimo absoluto = … en x = …»

## 7.7 ⚠️ Trampas (M7)
- **E-EXT:** declarar extremo sin tabla de signos ni f″ — en la prueba hay que justificar.
- **Olvidar los bordes en [a,b]:** el absoluto puede estar en a o b (Caso B: máx en x = 0). No evaluar los extremos del intervalo es el error más común del hueco H2.
- **f″(c) = 0 no es «no hay extremo»:** es «no decide» (caso x⁴); hay que volver a la tabla de f′.
- **Crítico fuera del intervalo:** en [a,b] solo cuentan los críticos DENTRO; un crítico fuera se ignora para el absoluto (pero no para el local en ℝ).
- **f′ no existe también es crítico** (ej: |x| en 0), si está en el dominio.
- **Signos de la tabla:** un solo punto de prueba mal puesto invierte la clasificación (E-ALG).

## 7.8 Ejemplos con desvanecimiento (M7)
- **F1 (completo):** Extremos de f(x) = x³ − 3x. ① f′ = 3(x−1)(x+1). ② críticos −1, 1. ③ tabla: f′(−2) = 9 > 0, f′(0) = −3 < 0, f′(2) = 9 > 0. ④ −1: +→− ⇒ máx local (−1, 2); 1: −→+ ⇒ mín local (1, −2). ⑤ f″ = 6x: −6 < 0 y 6 > 0 ✓.
- **F2 (hueco):** Extremos de f(x) = x² − 4x + 3. ① f′ = 2x − 4 = 0 ⇒ x = ____. ② f″(2) = ____ > 0 ⇒ ____ local en (2, ____). → x = 2; f″ = 2; mínimo; f(2) = −1.
- **F3 (solo enunciado):** Máximo y mínimo absoluto de f(x) = x² − 4x + 5 en [0, 3]. (Solución: Caso B de 7.5 → máx abs 5 en x = 0; mín abs 1 en x = 2.)

---

## Verificación sympy de este pack (08-12-2026)
- **Cadena (diff):** sen(x²)→2x·cos(x²) ✓ · sen(3x)→3·cos(3x) ✓ · sen(ln(x²+1))→(2x/(x²+1))·cos(ln(x²+1)) ✓ · sen(e^(2x))→2e^(2x)·cos(e^(2x)) ✓ · sen(cos(3x))→−3·sen(3x)·cos(cos(3x)) ✓ · sen(arctan x)→cos(arctan x)/(1+x²) = (1+x²)^(−3/2) ✓ · las 10 G de la pauta: 10/10 ✓ (x⁷−5x, ln(x²+1), e^(2x)+2, √(x²+2), cos(3x), x/(x+1), arctan x, x²eˣ, ln(x²), cos(x²)).
- **Extremos (solve + eval):** f = x³−3x: f′ = 3(x−1)(x+1), f′(−2)=9, f′(0)=−3, f′(2)=9; f(−1)=2 (máx, f″=−6), f(1)=−2 (mín, f″=6) ✓ · P2: f′ = 6(x−3)(x+2), f′(−3)=36, f′(0)=−36, f′(4)=36; f(−2)=44 (máx, f″=−30), f(3)=−81 (mín, f″=30) ✓ · x⁴: f″(0)=0 indecidido, tabla −→+ ⇒ mín (0,0) ✓ · x²−4x+3: mín (2,−1), f″=2 ✓.
- **Absolutos en [a,b]:** x³−3x en [−2,2]: {−2:−2, −1:2, 1:−2, 2:2} ⇒ máx 2, mín −2 ✓ · x²−4x+5 en [0,3]: {0:5, 2:1, 3:2} ⇒ máx 5 en x=0, mín 1 en x=2 ✓.
