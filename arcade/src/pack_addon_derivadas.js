/* ============================================================
   PACK_ADDON_DERIVADAS — M6 ⛓️ La Cadena + M7 ⛰️ Extremos
   PEP 2 Cálculo USACH mié 09-12-2026 (derivadas confirmadas por transcripción).
   Contrato: window.PACK_ADDON (JSON puro, Unicode, SIN LaTeX). Se mergea sobre window.PACK.
   Verificado con sympy 08-12-2026 (diff de cada derivada; solve+eval de tablas y absolutos).
   ============================================================ */
window.PACK_ADDON = {
 "misiones": [
  {
   "tema": "cadena",
   "titulo": "M6 · ⛓️ La Cadena — sen(G(x))",
   "briefing": "La grúa del muelle no lee el ángulo del cable directo: lee la posición del carro y desde ahí calcula el ángulo. Hay una función DENTRO de otra (composición f(G(x))). Tu misión: dominar la regla de la cadena sobre las 10 variantes clásicas de la pauta, sin olvidar NUNCA el G′.",
   "recuperacion": [
    "Sin mirar: escribe la regla de la cadena para f(x) = sen(G(x)).",
    "Deriva de memoria sen(3x) y explica de dónde sale el 3."
   ],
   "concepto": "<div class='concept-grid'><div class='concept-block'><strong>1 · El fenómeno</strong><p>El carro está en x²; el cable forma un ángulo que depende del carro. La lectura final (el seno) depende de la posición: sen(x²).</p></div><div class='concept-block'><strong>2 · La lógica</strong><p>Deriva la de AFUERA dejando lo de adentro intacto y multiplica por la derivada de lo de adentro: (sen G)′ = cos(G)·G′.</p></div><div class='concept-block'><strong>3 · La matemática (Unicode)</strong><p>f(x) = sen(G(x)) ⇒ f′(x) = cos(G(x))·G′(x). También: (cos G)′ = −sen(G)·G′ · (ln G)′ = G′/G · (e^G)′ = e^G·G′ · (√G)′ = G′/(2√G) · (arctan G)′ = G′/(1+G²).</p></div></div>",
   "recuadro": "«Sea f(x) = sen(G(x)). Entonces f′(x) = cos(G(x))·G′(x).» Escribe SIEMPRE los dos factores: cos(G) y G′. Sin G′ la respuesta está mal aunque se vea parecida.",
   "trampas": [
    "E-CAD: olvidar G′(x) y dejar solo cos(G) — el error más caro de la P1.",
    "Cadena doble: en sen(cos(3x)) el − de (cos u)′ se pierde seguido.",
    "Cadena vs producto: sen(x²) es cadena; x²·sen(x) es producto (K18).",
    "Dominio: ln(G) exige G > 0; la raíz, G ≥ 0."
   ],
   "rango": "De Grumete de Cadena a Maestre de la Grúa",
   "cierre": "Al completar: repasa K17 (Grúa de cadena) en la Escuela y practica con el motor."
  },
  {
   "tema": "extremos",
   "titulo": "M7 · ⛰️ Extremos — tabla de signos, 2.ª derivada y absolutos en [a,b]",
   "briefing": "La vigía de la marea busca dónde la curva se aplana (f′ = 0): los puntos críticos. Alrededor de ellos f′ cambia de signo (+→− cumbre, −→+ valle). La 2.ª derivada da la concavidad (f″>0 ∪ mínimo, f″<0 ∩ máximo, f″=0 no decide). Y en un intervalo cerrado [a,b] la regla de aduana manda: evalúa f en los críticos DENTRO del intervalo y en a y b; el mayor es el máximo absoluto.",
   "recuperacion": [
    "Sin mirar: enumera los 6 pasos del método de la 1.ª derivada (cm1).",
    "¿Qué puntos evalúas para el extremo ABSOLUTO en [a,b]?"
   ],
   "concepto": "<div class='concept-grid'><div class='concept-block'><strong>1 · El fenómeno</strong><p>La marea sube y baja: la vigía anota dónde f′ = 0 y qué signo tiene f′ a cada lado.</p></div><div class='concept-block'><strong>2 · La lógica</strong><p>Método 6 pasos: dominio → f′ → críticos → tabla de signos → clasificación (+→− máx, −→+ mín) → evaluar f. Con f″: f″(c)>0 mín, <0 máx, =0 indecidido. Absoluto en [a,b]: candidatos = críticos dentro de (a,b) + a + b; evalúa y compara.</p></div><div class='concept-block'><strong>3 · La matemática (Unicode)</strong><p>f′(c) = 0 ⇒ crítico. Tabla de signos con un punto de prueba por tramo. f″(c) > 0 ⇒ mínimo local; f″(c) < 0 ⇒ máximo local. En [a,b]: máx abs = max{ f(c), f(a), f(b) }, mín abs = min{… }.</p></div></div>",
   "recuadro": "«f′(x) = … = 0 ⇒ x = c (crítico). Tabla: f′(prueba) = … En c, f′ pasa de + a − ⇒ máximo local (c, f(c)); f″(c) = … < 0 ✓.» Para [a,b]: «Candidatos: críticos dentro de [a,b] y a, b. f(a)=…, f(b)=…, f(c)=… ⇒ máx abs = … en x = …, mín abs = … en x = …»",
   "trampas": [
    "E-EXT: declarar extremo sin tabla ni f″ — en la prueba hay que justificar.",
    "Olvidar a y b en [a,b]: el absoluto puede estar en el BORDE (caso x²−4x+5 en [0,3]: máx en x=0).",
    "f″(c) = 0 no es «no hay extremo»: es «no decide» (caso x⁴); volver a la tabla de f′.",
    "Crítico fuera de [a,b] se ignora para el absoluto.",
    "Punto de prueba mal puesto invierte la clasificación (E-ALG)."
   ],
   "rango": "De Vigía de la Marea a Almirante de la Marea",
   "cierre": "Al completar: repasa K19/K20 en la Escuela y practica la tabla de signos con puntaje por paso."
  }
 ],
 "ejemplos_fase": [
  {
   "tema": "cadena",
   "F1": [
    "Derive f(x) = sen(x³).",
    "① Hay algo dentro del seno: G(x) = x³.",
    "② Derivo afuera: (sen u)′ = cos u ⇒ cos(x³), dejando x³ intacto.",
    "③ G′(x) = 3x².",
    "④ f′(x) = 3x²·cos(x³)."
   ],
   "F2": [
    "Derive f(x) = sen(x²+1).",
    "① G(x) = x²+1.",
    "② Afuera: cos(x²+1).",
    "③ G′(x) = ____ (rellena).",
    "④ f′(x) = ____·cos(x²+1)."
   ],
   "F3": "Derive f(x) = sen(√(x²+2)).  (Solución: f′ = (x/√(x²+2))·cos(√(x²+2)).)"
  },
  {
   "tema": "extremos",
   "F1": [
    "Extremos de f(x) = x³ − 3x (método 6 pasos).",
    "① f′(x) = 3x² − 3 = 3(x−1)(x+1).",
    "② Críticos: x = −1, x = 1.",
    "③ Tabla: f′(−2) = 9 > 0 · f′(0) = −3 < 0 · f′(2) = 9 > 0.",
    "④ x = −1: +→− ⇒ máximo local (−1, 2).  x = 1: −→+ ⇒ mínimo local (1, −2).",
    "⑤ Verificación f″ = 6x: f″(−1) = −6 < 0 ✓, f″(1) = 6 > 0 ✓."
   ],
   "F2": [
    "Extremos de f(x) = x² − 4x + 3.",
    "① f′(x) = 2x − 4 = 0 ⇒ x = ____.",
    "② f″(x) = ____ ⇒ f″(2) = ____ > 0 ⇒ ____ local.",
    "③ f(2) = ____ ⇒ punto (2, ____)."
   ],
   "F3": "Máximo y mínimo absoluto de f(x) = x² − 4x + 5 en [0, 3].  (Solución: candidatos {0, 2, 3} → f(0)=5, f(2)=1, f(3)=2 ⇒ máx abs 5 en x = 0, mín abs 1 en x = 2.)"
  }
 ]
,
  "ejercicios": [
 {
  "id": "D01",
  "tema": "cadena",
  "nivel": 1,
  "enunciado": "Derive f(x) = sen(x²).",
  "pasos": [
   "Hay algo DENTRO del seno: G(x) = x² (composición, no producto).",
   "Derivo afuera: (sen u)′ = cos u ⇒ cos(x²), dejando x² intacto.",
   "G′(x) = 2x: multiplico por la derivada de lo de adentro.",
   "f′(x) = 2x·cos(x²)."
  ],
  "resp": "2x·cos(x²)",
  "resp_alt": [
   "2x*cos(x^2)",
   "cos(x²)·2x"
  ],
  "err": "E-CAD",
  "fuente": "Pauta P1 · K17 · sympy ✓"
 },
 {
  "id": "D02",
  "tema": "cadena",
  "nivel": 1,
  "enunciado": "Derive f(x) = sen(3x).",
  "pasos": [
   "G(x) = 3x.",
   "Afuera: cos(3x).",
   "G′(x) = 3 (factor constante que sale multiplicando).",
   "f′(x) = 3·cos(3x)."
  ],
  "resp": "3·cos(3x)",
  "resp_alt": [
   "3*cos(3x)"
  ],
  "err": "E-CAD",
  "fuente": "K17 · sympy ✓"
 },
 {
  "id": "D03",
  "tema": "cadena",
  "nivel": 2,
  "enunciado": "Derive f(x) = sen(ln(x²+1)).",
  "pasos": [
   "G(x) = ln(x²+1); dominio ℝ (x²+1 > 0).",
   "Afuera: cos(ln(x²+1)).",
   "G′ = (ln u)′ = u′/u con u = x²+1 ⇒ 2x/(x²+1).",
   "f′(x) = (2x/(x²+1))·cos(ln(x²+1))."
  ],
  "resp": "(2x/(x²+1))·cos(ln(x²+1))",
  "resp_alt": [
   "2x·cos(ln(x²+1))/(x²+1)"
  ],
  "err": "E-CAD",
  "fuente": "Pauta P1 (G2) · sympy ✓"
 },
 {
  "id": "D04",
  "tema": "cadena",
  "nivel": 2,
  "enunciado": "Derive f(x) = sen(e^(2x)).",
  "pasos": [
   "G(x) = e^(2x).",
   "Afuera: cos(e^(2x)).",
   "G′ = e^(2x)·2 = 2e^(2x).",
   "f′(x) = 2·e^(2x)·cos(e^(2x))."
  ],
  "resp": "2·e^(2x)·cos(e^(2x))",
  "resp_alt": [
   "2e^(2x)·cos(e^(2x))"
  ],
  "err": "E-CAD",
  "fuente": "Pauta P1 (G3 sin el +2) · sympy ✓"
 },
 {
  "id": "D05",
  "tema": "cadena",
  "nivel": 3,
  "enunciado": "Derive f(x) = sen(cos(3x)) (cadena doble).",
  "pasos": [
   "G(x) = cos(3x).",
   "Afuera: (sen u)′ = cos u ⇒ cos(cos(3x)).",
   "G′ = (cos u)′ = −sen(u)·u′ con u = 3x ⇒ −3·sen(3x) (¡el menos!).",
   "f′(x) = −3·sen(3x)·cos(cos(3x))."
  ],
  "resp": "−3·sen(3x)·cos(cos(3x))",
  "resp_alt": [
   "-3·sin(3x)·cos(cos(3x))"
  ],
  "err": "E-CAD",
  "fuente": "Pauta P1 (G5) · sympy ✓"
 },
 {
  "id": "D06",
  "tema": "cadena",
  "nivel": 3,
  "enunciado": "Derive f(x) = sen(arctan x).",
  "pasos": [
   "G(x) = arctan x.",
   "Afuera: cos(arctan x).",
   "G′ = 1/(1+x²).",
   "f′(x) = cos(arctan x)/(1+x²)  (= 1/(1+x²)^(3/2))."
  ],
  "resp": "cos(arctan x)/(1+x²)",
  "resp_alt": [
   "1/(1+x²)^(3/2)",
   "(1+x²)^(-3/2)"
  ],
  "err": "E-CAD",
  "fuente": "Pauta P1 (G7) · sympy ✓"
 },
 {
  "id": "E01",
  "tema": "extremos",
  "nivel": 1,
  "enunciado": "Extremos locales de f(x) = x² − 4x + 3 con el criterio de la 2.ª derivada.",
  "pasos": [
   "Dominio ℝ.",
   "f′(x) = 2x − 4.",
   "Crítico: x = 2.",
   "f″(x) = 2 > 0 ⇒ mínimo local.",
   "f(2) = −1 ⇒ (2, −1)."
  ],
  "resp": "mínimo local en (2, −1)",
  "resp_alt": [
   "mínimo en (2,-1)",
   "min (2, -1)"
  ],
  "err": "E-EXT",
  "fuente": "cm2 · sympy ✓"
 },
 {
  "id": "E02",
  "tema": "extremos",
  "nivel": 1,
  "enunciado": "Clasifique los extremos de f(x) = x³ − 3x con la tabla de signos de f′.",
  "pasos": [
   "f′(x) = 3(x−1)(x+1).",
   "Críticos: x = −1, 1.",
   "Tabla: f′(−2)=9>0 · f′(0)=−3<0 · f′(2)=9>0.",
   "x=−1: +→− ⇒ máximo local (−1, 2).",
   "x=1: −→+ ⇒ mínimo local (1, −2)."
  ],
  "resp": "máx local (−1, 2); mín local (1, −2)",
  "resp_alt": [
   "máximo en (-1,2), mínimo en (1,-2)"
  ],
  "err": "E-EXT",
  "fuente": "cm1 · sympy ✓"
 },
 {
  "id": "E03",
  "tema": "extremos",
  "nivel": 2,
  "enunciado": "Halle los extremos locales de f(x) = 2x³ − 3x² − 36x (pauta P2, 6 pasos).",
  "pasos": [
   "f′(x) = 6x² − 6x − 36 = 6(x−3)(x+2).",
   "Críticos: x = −2, 3.",
   "Tabla: f′(−3)=36>0 · f′(0)=−36<0 · f′(4)=36>0.",
   "x=−2: +→− ⇒ máx local (−2, 44); x=3: −→+ ⇒ mín local (3, −81).",
   "f″=12x−6: f″(−2)=−30<0 ✓, f″(3)=30>0 ✓."
  ],
  "resp": "máx local (−2, 44); mín local (3, −81)",
  "resp_alt": [
   "máximo (-2,44), mínimo (3,-81)"
  ],
  "err": "E-EXT",
  "fuente": "Pauta P2 · cm1 · sympy ✓"
 },
 {
  "id": "E04",
  "tema": "extremos",
  "nivel": 2,
  "enunciado": "Clasifique con f″ el punto x = 3 de f(x) = 2x³ − 3x² − 36x.",
  "pasos": [
   "f′(3) = 0 (crítico).",
   "f″(x) = 12x − 6 ⇒ f″(3) = 30.",
   "30 > 0 ⇒ mínimo local en (3, −81)."
  ],
  "resp": "mínimo local en (3, −81)",
  "resp_alt": [
   "mínimo en x=3, f(3)=-81"
  ],
  "err": "E-EXT",
  "fuente": "cm2 · sympy ✓"
 },
 {
  "id": "E05",
  "tema": "extremos",
  "nivel": 3,
  "enunciado": "f(x) = x⁴: ¿hay extremo en x = 0? (f″(0) = 0 — use la tabla de f′).",
  "pasos": [
   "f′(x) = 4x³; crítico x = 0.",
   "f″(0) = 0: el criterio de 2.ª NO decide.",
   "Tabla: f′(−1) = −4 < 0; f′(1) = 4 > 0.",
   "− → + en 0 ⇒ mínimo local en (0, 0)."
  ],
  "resp": "mínimo local en (0, 0) (f″=0, decide la tabla de f′)",
  "resp_alt": [
   "mínimo en (0,0)"
  ],
  "err": "E-EXT",
  "fuente": "cm2 variante x⁴ · sympy ✓"
 },
 {
  "id": "E06",
  "tema": "extremos",
  "nivel": 3,
  "enunciado": "Máx y mín ABSOLUTO de f(x) = x³ − 3x en [−2, 2].",
  "pasos": [
   "Críticos dentro de (−2,2): x = −1, 1.",
   "Candidatos: −2, −1, 1, 2 (críticos dentro + bordes).",
   "f(−2)=−2 · f(−1)=2 · f(1)=−2 · f(2)=2.",
   "Mayor = 2, menor = −2.",
   "máx abs = 2 (en x=−1 y x=2); mín abs = −2 (en x=−2 y x=1)."
  ],
  "resp": "máx abs 2 (x=−1 y x=2); mín abs −2 (x=−2 y x=1)",
  "resp_alt": [
   "máximo absoluto 2, mínimo absoluto -2"
  ],
  "err": "E-EXT",
  "fuente": "H2 · sympy ✓"
 }
],
  "plantados": [
 {
  "tema": "cadena",
  "solucion": [
   "f(x) = sen(x²).",
   "G(x) = x².",
   "Afuera: (sen u)′ = cos u ⇒ cos(x²).",
   "f′(x) = cos(x²).  ← ¡este paso tiene el defecto!",
   "Verificación: derivo cos(x²) y no vuelve a sen(x²)."
  ],
  "error_code": "E-CAD",
  "paso_error_idx": 3,
  "pista": "Solución ya hecha de d/dx sen(x²). Un paso tiene un defecto: le falta algo. Tócalo.",
  "corregido": [
   "f(x) = sen(x²) con G(x) = x².",
   "f′(x) = cos(x²)·G′(x) = cos(x²)·2x.",
   "f′(x) = 2x·cos(x²).",
   "Verificación: d/dx [2x·cos(x²)] = 2cos(x²) − 4x²·sen(x²) … la primitiva de 2x·cos(x²) es sen(x²): vuelve ✓ (sympy: diff(sen(x²)) = 2x·cos(x²))."
  ]
 },
 {
  "tema": "extremos",
  "solucion": [
   "f(x) = x³ − 3x en [−2, 2].",
   "f′(x) = 3(x−1)(x+1); críticos −1 y 1, ambos dentro de [−2,2].",
   "Candidatos: −1, 1 (se olvida incluir los bordes).",
   "f(−1) = 2, f(1) = −2.",
   "Conclusión: máximo absoluto 2 en x = −1, mínimo −2 en x = 1.  ← ¡defecto en el paso 2!"
  ],
  "error_code": "E-EXT",
  "paso_error_idx": 2,
  "pista": "Solución ya hecha del absoluto de x³−3x en [−2,2]. Un paso falta algo de la regla de aduana. Tócalo.",
  "corregido": [
   "f(x) = x³ − 3x en [−2,2]; f′ = 3(x−1)(x+1), críticos −1 y 1.",
   "Regla: candidatos = críticos DENTRO del intervalo + los bordes a y b ⇒ {−2, −1, 1, 2}.",
   "f(−2) = −2 · f(−1) = 2 · f(1) = −2 · f(2) = 2.",
   "máx abs = 2 (en x = −1 y x = 2); mín abs = −2 (en x = −2 y x = 1)."
  ]
 },
 {
  "tema": "cadena",
  "solucion": [
   "f(x) = sen(cos(3x)).",
   "G(x) = cos(3x).",
   "f′(x) = cos(cos(3x))·3·sen(3x).  ← ¡sin el menos!",
   "f′(x) = 3·sen(3x)·cos(cos(3x))."
  ],
  "error_code": "E-ALG",
  "paso_error_idx": 2,
  "pista": "Solución ya hecha de d/dx sen(cos(3x)). Revisa el signo del paso marcado.",
  "corregido": [
   "G(x) = cos(3x); (sen u)′ = cos u ⇒ cos(cos(3x)).",
   "G′ = (cos u)′ = −sen(u)·u′ = −3·sen(3x) (el menos viene de derivar el cos).",
   "f′(x) = −3·sen(3x)·cos(cos(3x)).",
   "sympy: diff(sen(cos(3x))) = −3·sen(3x)·cos(cos(3x)) ✓"
  ]
 },
 {
  "tema": "extremos",
  "solucion": [
   "f(x) = x⁴.",
   "f′(x) = 4x³ = 0 ⇒ x = 0.",
   "f″(x) = 12x² ⇒ f″(0) = 0.",
   "Conclusión: en x = 0 NO hay extremo.  ← ¡defecto!"
  ],
  "error_code": "E-EXT",
  "paso_error_idx": 3,
  "pista": "Un alumno concluyó que x⁴ no tiene extremo en 0 porque f″(0) = 0. ¿Está bien?",
  "corregido": [
   "f′ = 4x³; crítico x = 0.",
   "f″(0) = 0 ⇒ el criterio de 2.ª derivada NO decide (no dice «no hay extremo»).",
   "Tabla de f′: f′(−1) = −4 < 0, f′(1) = 4 > 0 ⇒ −→+ en 0.",
   "Hay mínimo local en (0, 0). sympy: f′ cambia −→+ ✓"
  ]
 }
],
  "micro": [
 {
  "err": "E-CAD",
  "enunciado": "Completa: d/dx sen(x⁵) = ____·cos(x⁵).",
  "resp": "5x⁴",
  "solucion_corta": "(sen G)′ = cos(G)·G′ con G = x⁵, G′ = 5x⁴ ⇒ 5x⁴·cos(x⁵)."
 },
 {
  "err": "E-EXT",
  "enunciado": "f(x) = x² − 4x + 5 en [0,3]: ¿en qué punto está el MÁXIMO absoluto?",
  "resp": "x = 0 (f(0) = 5)",
  "solucion_corta": "Candidatos {0, 2, 3}: f(0)=5, f(2)=1, f(3)=2 ⇒ máx abs = 5 en x = 0 (el borde)."
 },
 {
  "err": "E-ALG",
  "enunciado": "f′(x) = 6(x−3)(x+2). Signo de f′ en x = 0: ¿+ o −?",
  "resp": "− (f′(0) = −36)",
  "solucion_corta": "6·(−3)·(2) = −36 < 0."
 },
 {
  "err": "E-PRIM",
  "enunciado": "Deriva tu «respuesta» 3x²·cos(x³) y comprueba si al integrar vuelve sen(x³): ¿qué primitiva de cos(x³)·3x² es sen(x³)?",
  "resp": "∫3x²·cos(x³)dx = sen(x³) + C",
  "solucion_corta": "u = x³, du = 3x²dx ⇒ ∫cos u du = sen u = sen(x³) + C. Verificación barata: derivar el resultado."
 }
],
  "flashcards": [
 {
  "frente": "Regla de la cadena sobre sen(G(x))",
  "dorso": "f′(x) = cos(G(x))·G′(x) — siempre los DOS factores.",
  "tema": "cadena",
  "err": "E-CAD"
 },
 {
  "frente": "d/dx sen(3x)",
  "dorso": "3·cos(3x) (el 3 es el G′).",
  "tema": "cadena",
  "err": "E-CAD"
 },
 {
  "frente": "d/dx ln(G(x))",
  "dorso": "G′(x)/G(x) — nunca 1/G sin el G′.",
  "tema": "cadena",
  "err": "E-CAD"
 },
 {
  "frente": "d/dx arctan(G(x))",
  "dorso": "G′(x)/(1 + G(x)²).",
  "tema": "cadena",
  "err": "E-CAD"
 },
 {
  "frente": "d/dx e^(G(x))",
  "dorso": "e^(G(x))·G′(x).",
  "tema": "cadena",
  "err": "E-CAD"
 },
 {
  "frente": "d/dx √(G(x))",
  "dorso": "G′(x)/(2·√(G(x))).",
  "tema": "cadena",
  "err": "E-CAD"
 },
 {
  "frente": "d/dx sen(cos(3x))",
  "dorso": "−3·sen(3x)·cos(cos(3x)) (el − viene de (cos u)′).",
  "tema": "cadena",
  "err": "E-ALG"
 },
 {
  "frente": "¿sen(x²) es cadena o producto?",
  "dorso": "CADENA: la x² está DENTRO del seno. Producto sería x²·sen(x).",
  "tema": "cadena",
  "err": "E-CAD"
 },
 {
  "frente": "Dominio de sen(ln(x²+1))",
  "dorso": "Todo ℝ: x²+1 > 0 siempre.",
  "tema": "cadena",
  "err": "E-CAD"
 },
 {
  "frente": "¿Qué es un punto crítico?",
  "dorso": "Donde f′ = 0 (o f′ no existe y el punto está en el dominio).",
  "tema": "extremos",
  "err": "E-EXT"
 },
 {
  "frente": "f′ pasa + → − en c: ¿qué hay?",
  "dorso": "Máximo local en (c, f(c)).",
  "tema": "extremos",
  "err": "E-EXT"
 },
 {
  "frente": "f′ pasa − → + en c: ¿qué hay?",
  "dorso": "Mínimo local en (c, f(c)).",
  "tema": "extremos",
  "err": "E-EXT"
 },
 {
  "frente": "Criterio de la 2.ª derivada",
  "dorso": "f″(c) > 0 ⇒ mín · f″(c) < 0 ⇒ máx · f″(c) = 0 ⇒ no decide (tabla de f′).",
  "tema": "extremos",
  "err": "E-EXT"
 },
 {
  "frente": "f = x⁴ en x = 0: ¿extremo?",
  "dorso": "Sí: mínimo local (0,0). f″(0)=0 no decide; la tabla de f′ (−→+) sí.",
  "tema": "extremos",
  "err": "E-EXT"
 },
 {
  "frente": "Regla del absoluto en [a,b]",
  "dorso": "Evalúa f en los críticos DENTRO de (a,b) y en a y b; el mayor es el máx abs, el menor el mín abs. ¡Nunca olvides los bordes!",
  "tema": "extremos",
  "err": "E-EXT"
 }
]
};
