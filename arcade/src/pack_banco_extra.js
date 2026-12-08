// PACK_BANCO_EXTRA — minado clase 11 (PEP2). Generado 2026-12-08, verificado con sympy.
window.PACK_BANCO = {
 "ejercicios": [
{
  "id": "PZ.01",
  "tema": "Integración directa (tabla/formulario)",
  "nivel": "fácil",
  "enunciado": "Calcule la integral indefinida: ∫ cos(x) dx",
  "pasos": [
    {
      "hizo": "Pensó la integral como la operación inversa de la derivada: se pregunta '¿qué función tiene derivada cos(x)?'",
      "porque": "La clase parte de que integral y derivada son inversas (clase 11, 06:16–06:29)"
    },
    {
      "hizo": "Identificó que d(sen(x))/dx = cos(x), por el formulario de derivadas (ítem 7)",
      "porque": "Conocer las derivadas permite ir 'con la máquina inversa' (07:18–07:25)"
    },
    {
      "hizo": "Agregó la constante de integración: sen(x) + C",
      "porque": "Todas las funciones que cumplen la condición forman una familia que difiere en una constante (07:31–07:38)"
    }
  ],
  "resp": "sen(x) + C",
  "resp_alt": "sin(x) + C (misma respuesta, notación)",
  "err": "Responder −sen(x) + C (signo invertido) u olvidar la constante C",
  "fuente": "Clase 11 semana 12, 07:00–07:39 (chunk_001); analisis.md sección C"
},
{
  "id": "PZ.02",
  "tema": "Integración por sustitución (regla de la cadena inversa)",
  "nivel": "medio",
  "enunciado": "Calcule ∫ (3x² + 2x − 2) / (x³ + x² − 2x + 1) dx",
  "pasos": [
    {
      "hizo": "Eligió u = x³ + x² − 2x + 1 (la función del denominador)",
      "porque": "El método de sustitución sirve cuando aparece una función junto a su derivada (08:04–08:47)"
    },
    {
      "hizo": "Calculó du = (3x² + 2x − 2) dx, que es exactamente el numerador",
      "porque": "Así la integral se transforma en ∫ du/u (08:47–08:51)"
    },
    {
      "hizo": "Aplicó la fórmula 4 del formulario: ∫ du/u = ln u + C, y volvió a la variable x",
      "porque": "La sustitución es la inversa de la regla de la cadena (11:40–11:53)"
    }
  ],
  "resp": "ln|x³ + x² − 2x + 1| + C",
  "resp_alt": "ln(x³ + x² − 2x + 1) + C cuando el argumento es positivo",
  "err": "Olvidar que el numerador debe ser la derivada del denominador; o dejar la respuesta en u sin volver a x",
  "fuente": "Clase 11 semana 12, 08:10–08:51 (chunk_002); analisis.md sección C (el ASR transcribe el ejemplo como función + su derivada)"
},
{
  "id": "PZ.03",
  "tema": "Deducción de la fórmula de integración por partes",
  "nivel": "medio",
  "enunciado": "Partiendo de la regla del producto d(uv)/dx = u′v + uv′, deduzca la fórmula de integración por partes ∫ u dv = ?",
  "pasos": [
    {
      "hizo": "Escribió la regla del producto en forma diferencial: d(uv) = v du + u dv",
      "porque": "La forma diferencial es la que permite 'aplicar la integral a cada lado' (13:19–14:12)"
    },
    {
      "hizo": "Integró ambos lados: ∫ d(uv) = ∫ v du + ∫ u dv",
      "porque": "Se aplica la integral a cada expresión de la igualdad (14:37–15:14)"
    },
    {
      "hizo": "Usó que ∫ d(uv) = uv (derivar e integrar son inversas, como √ de x²) y despejó: ∫ u dv = uv − ∫ v du",
      "porque": "Al despejar el término ∫ v du pasa con signo menos (16:00–16:56)"
    }
  ],
  "resp": "∫ u dv = u·v − ∫ v du",
  "resp_alt": "\"Un día vi una vaca sin cola vestida de uniforme\" (mnemotecnia del profe, 18:13)",
  "err": "Quedarse con el signo + en el segundo término; o no justificar por qué ∫ d(uv) = uv",
  "fuente": "Clase 11 semana 12, 12:26–17:22 (chunks 003–004); analisis.md sección B1"
},
{
  "id": "PZ.04",
  "tema": "Integración por partes — ejemplo 1 (ILATE)",
  "nivel": "medio",
  "enunciado": "Calcule ∫ x·cos(x) dx eligiendo u y dv con la jerarquía ILATE",
  "pasos": [
    {
      "hizo": "Verificó que son dos funciones que se multiplican (x y cos x), condición para aplicar partes",
      "porque": "El método aplica a productos (19:14–19:42, 26:40–26:54)"
    },
    {
      "hizo": "Clasificó: x es Algebraica (A) y cos x es Trigonométrica (T); en ILATE la A va antes que la T, entonces u = x y dv = cos(x) dx",
      "porque": "La jerarquía ILATE dice cuál elegir como u (24:00–26:11, 27:47–28:14)"
    },
    {
      "hizo": "Calculó du = dx y v = ∫ cos(x) dx = sen(x) (buscando en el formulario qué derivada da coseno)",
      "porque": "De u se pasa a du derivando; de dv se pasa a v integrando (21:36–22:42, 29:26–29:38)"
    },
    {
      "hizo": "Aplicó la vaca: ∫ x cos(x) dx = x·sen(x) − ∫ sen(x) dx",
      "porque": "∫ u dv = u·v − ∫ v du (29:49–30:31)"
    },
    {
      "hizo": "Resolvió la segunda integral, más simple que la primera: ∫ sen(x) dx = −cos(x), y sumó C",
      "porque": "La idea de partes es que la segunda integral sea más fácil; la derivada de −cos x es sen x (30:47–31:53)"
    }
  ],
  "resp": "x·sen(x) + cos(x) + C",
  "resp_alt": "x·sin(x) + cos(x) + C",
  "err": "Elegir u = cos(x) (al revés en ILATE); u = x·sen(x) − sen(x) + C (signo mal en la segunda integral)",
  "fuente": "Clase 11 semana 12, 26:20–31:55 (chunks 006–007); analisis.md sección B2"
},
{
  "id": "PZ.05",
  "tema": "Integración por partes — logaritmo con potencia (ILATE: L antes que A)",
  "nivel": "medio",
  "enunciado": "Calcule ∫ x³·ln(x) dx",
  "pasos": [
    {
      "hizo": "Clasificó las funciones: x³ es Algebraica y ln(x) es Logarítmica; en ILATE la L va antes que la A (al revés que en PZ.04)",
      "porque": "La logarítmica tiene prioridad sobre la algebraica (34:34–35:11)"
    },
    {
      "hizo": "Eligió u = ln(x) y dv = x³ dx",
      "porque": "La jerarquía ILATE determina el u (35:05–35:19)"
    },
    {
      "hizo": "Calculó du = (1/x) dx y v = x⁴/4 (potencia: x^(n+1)/(n+1) con n=3)",
      "porque": "du sale de derivar (fórmula 5 del formulario derivadas) y v de integrar la potencia (36:00–36:09)"
    },
    {
      "hizo": "Aplicó la vaca: ∫ x³ ln(x) dx = ln(x)·x⁴/4 − ∫ (x⁴/4)·(1/x) dx",
      "porque": "∫ u dv = u·v − ∫ v du (36:11–36:54)"
    },
    {
      "hizo": "Simplificó la segunda integral: x⁴/4 · 1/x = x³/4; sacó la constante 1/4 afuera: −(1/4)∫ x³ dx",
      "porque": "x⁴/x = x³ y la constante puede salir de la integral (37:00–37:39)"
    },
    {
      "hizo": "Resolvió ∫ x³ dx = x⁴/4, obtuvo −x⁴/16, y agregó C",
      "porque": "La segunda integral quedó de potencia pura, más simple que la original (37:41–38:42)"
    }
  ],
  "resp": "(x⁴/4)·ln(x) − x⁴/16 + C",
  "resp_alt": "x⁴·(4·ln(x) − 1)/16 + C (forma compacta, igual a la de sympy)",
  "err": "Elegir u = x³ (invierte ILATE); olvidar el 1/4 al sacar la constante; olvidar C",
  "fuente": "Clase 11 semana 12, 32:24–38:42 (chunks 008–009); analisis.md sección C"
},
{
  "id": "PZ.06",
  "tema": "Integración por partes — tarea individual (A antes que E)",
  "nivel": "medio",
  "enunciado": "Calcule ∫ x·eˣ dx",
  "pasos": [
    {
      "hizo": "Clasificó: x es Algebraica (A), eˣ es Exponencial (E); en ILATE la A va antes que la E",
      "porque": "El profe lo confirma al resolver: 'el A está antes que el E' (54:06–54:34)"
    },
    {
      "hizo": "Eligió u = x y dv = eˣ dx; calculó du = dx y v = eˣ",
      "porque": "v = ∫ eˣ dx = eˣ es directa (fórmula 5 de integrales; 54:34–55:03)"
    },
    {
      "hizo": "Aplicó la vaca: ∫ x eˣ dx = x·eˣ − ∫ eˣ dx",
      "porque": "∫ u dv = u·v − ∫ v du (55:03–55:32)"
    },
    {
      "hizo": "La segunda integral es sencillísima: ∫ eˣ dx = eˣ, y agregó C",
      "porque": "La segunda integral siempre debe quedar más simple (55:32)"
    }
  ],
  "resp": "x·eˣ − eˣ + C = (x−1)·eˣ + C",
  "resp_alt": "(x − 1)eˣ + C (forma factorizada, igual a la de sympy)",
  "err": "Elegir u = eˣ (invierte ILATE, la integral no mejora); resultado x·eˣ + eˣ + C (signo mal)",
  "fuente": "Clase 11 semana 12, 40:35 (tarea, chunk_010) y 54:06–55:32 (resolución, chunk_013); analisis.md sección C"
},
{
  "id": "PZ.07",
  "tema": "Integración por partes — tarea individual (L antes que A)",
  "nivel": "medio",
  "enunciado": "Calcule ∫ x²·ln(x) dx",
  "pasos": [
    {
      "hizo": "Clasificó: ln(x) es Logarítmica (L) y x² es Algebraica (A); la L va antes, entonces u = ln(x), dv = x² dx",
      "porque": "'Aquí el u sería logaritmo natural, porque está logarítmico antes que algebraico en ILATE' (55:43–55:48)"
    },
    {
      "hizo": "Calculó du = (1/x) dx y v = x³/3",
      "porque": "Derivar ln x da 1/x (formulario derivadas ítem 5); integrar x² da x³/3 (56:00)"
    },
    {
      "hizo": "Aplicó la vaca: ∫ x² ln(x) dx = ln(x)·x³/3 − ∫ (x³/3)·(1/x) dx = ln(x)·x³/3 − (1/3)∫ x² dx",
      "porque": "Se simplifica x³/x = x² y la constante 1/3 sale afuera (56:12–56:48)"
    },
    {
      "hizo": "Resolvió ∫ x² dx = x³/3, obtuvo −x³/9, y agregó C",
      "porque": "La segunda integral es de potencia pura (57:06–57:20)"
    }
  ],
  "resp": "(x³/3)·ln(x) − x³/9 + C",
  "resp_alt": "x³·(3·ln(x) − 1)/9 + C (forma compacta, igual a la de sympy)",
  "err": "Elegir u = x²; resultado con −x³/3 en vez de −x³/9 (no dividir por 3 la segunda integral)",
  "fuente": "Clase 11 semana 12, 55:32–57:20 (chunk_014); analisis.md sección C"
},
{
  "id": "PZ.08",
  "tema": "Integración por partes — ln(x) solo (truco 1·ln x) + fórmula 21 del formulario",
  "nivel": "medio",
  "enunciado": "Calcule ∫ ln(x) dx",
  "pasos": [
    {
      "hizo": "Reescribió ln(x) como 1·ln(x), usando que 1 es una función algebraica",
      "porque": "El profe da ese tip en la tarea: 'el 1 lo puede considerar como una función' (41:11–41:24)"
    },
    {
      "hizo": "Eligió u = ln(x) (L antes que A) y dv = 1·dx; calculó du = (1/x) dx y v = x",
      "porque": "'Qué derivada da 1: x' (57:55–58:27)"
    },
    {
      "hizo": "Aplicó la vaca: ∫ ln(x) dx = ln(x)·x − ∫ x·(1/x) dx = x·ln(x) − ∫ 1 dx",
      "porque": "Se cancela x·(1/x) = 1 (58:27)"
    },
    {
      "hizo": "Resolvió ∫ 1 dx = x y agregó C",
      "porque": "∫ 1 dx = x (potencia n=0) (58:55)"
    },
    {
      "hizo": "Conectó el resultado con la FÓRMULA 21 del formulario oficial: ∫ ln u du = u·ln u − u + C",
      "porque": "El profe lo destacó: 'al final aparece la fórmula 21 y es la misma que hicimos' (59:30–59:52, 60:41–60:48)"
    }
  ],
  "resp": "x·ln(x) − x + C",
  "resp_alt": "x(ln x − 1) + C; coincide con la fórmula 21 del formulario de la prueba",
  "err": "No saber cómo atacar ln(x) sola; resultado x·ln(x) + C (olvidar la segunda integral)",
  "fuente": "Clase 11 semana 12, 41:04 (tarea, chunk_010) y 57:55–59:32 (resolución, chunk_014); analisis.md secciones A5 y C"
},
{
  "id": "PZ.09",
  "tema": "Aplicación física — problema de valor inicial (globo, doble integración)",
  "nivel": "alto",
  "enunciado": "Un globo de aire caliente asciende a 12 m/s y está a 80 m de altura cuando se suelta. Con aceleración y″(t) = −10 m/s² (gravedad aproximada), halle la función posición y(t) y cuánto tarda en llegar al suelo. Datos: v(0) = 12, y(0) = 80.",
  "pasos": [
    {
      "hizo": "Planteó y″(t) = −g = −10 (segunda derivada de la posición; el signo menos porque cae)",
      "porque": "La aceleración es la segunda derivada de la posición (69:00–70:24)"
    },
    {
      "hizo": "Integró: v(t) = y′(t) = ∫ −10 dt = −10t + C₁",
      "porque": "Integral de la segunda derivada devuelve la primera derivada (72:00–72:14)"
    },
    {
      "hizo": "Usó v(0) = 12: 12 = −10·0 + C₁ → C₁ = 12, entonces v(t) = −10t + 12",
      "porque": "El dato 'asciende a 12 m/s' es la condición inicial de velocidad (72:40–73:43)"
    },
    {
      "hizo": "Integró de nuevo: y(t) = ∫ (−10t + 12) dt = −5t² + 12t + C₂",
      "porque": "∫ −10t dt = −10·t²/2 = −5t² (74:00–75:07)"
    },
    {
      "hizo": "Usó y(0) = 80: 80 = 0 + 0 + C₂ → C₂ = 80, entonces y(t) = −5t² + 12t + 80",
      "porque": "'Está a 80 m sobre el suelo' fija la segunda constante (75:09–75:58)"
    },
    {
      "hizo": "Para el tiempo al suelo resolvió y(t) = 0: −5t² + 12t + 80 = 0 → t = (6 ± √109)/5; la raíz positiva es t = (6 + √109)/5 ≈ 5,38 s (la otra, (6 − √109)/5 ≈ −2,98 s, se descarta)",
      "porque": "Llegar al suelo es y = 0; de las dos raíces solo la positiva tiene sentido físico (67:37–76:03)"
    }
  ],
  "resp": "y(t) = −5t² + 12t + 80 (m); llega al suelo en t = (6 + √109)/5 ≈ 5,38 s",
  "resp_alt": "t = 6/5 + 2√109/5 ≈ 5,376 s (que es exactamente (6 + √109)/5, la misma raíz positiva que da sympy)",
  "err": "Olvidar alguna condición inicial; usar g = +10 (signo); tomar la raíz negativa del tiempo",
  "fuente": "Clase 11 semana 12, 67:38–76:03 (chunks 016–018); analisis.md sección C. NOTA del profe (76:13–76:27): en la prueba es más probable el ejercicio directo que el físico"
},
{
  "id": "PZ.10",
  "tema": "Problema de valor inicial polinomial (antiderivada + constante)",
  "nivel": "medio",
  "enunciado": "Determine f(x) si f′(x) = 2x² + 6x − 4 y f(0) = 4.",
  "pasos": [
    {
      "hizo": "Escribió df/dx = 2x² + 6x − 4 y separó variables: df = (2x² + 6x − 4) dx",
      "porque": "Separar variables pone la misma variable de cada lado (79:36–79:59)"
    },
    {
      "hizo": "Integró ambos lados: f(x) = ∫ (2x² + 6x − 4) dx = (2/3)x³ + 3x² − 4x + C",
      "porque": "∫ d(f) cancela con la derivada y queda la función; cada término es potencia (80:08–80:56). Nota: el profe escribió 12x³/3 y 6x²/2 sin simplificar; da lo mismo"
    },
    {
      "hizo": "Usó f(0) = 4: 4 = 0 + 0 − 0 + C → C = 4",
      "porque": "La condición inicial determina la constante de integración (81:01–81:35)"
    },
    {
      "hizo": "Obtuvo f(x) = (2/3)x³ + 3x² − 4x + 4",
      "porque": "Es la única función de la familia con esa condición (81:53)"
    }
  ],
  "resp": "f(x) = (2/3)x³ + 3x² − 4x + 4",
  "resp_alt": "f(x) = 2x³/3 + 3x² − 4x + 4 (igual)",
  "err": "Plantear con segunda derivada (el profe se corrigió: 'vamos a lo más simple', 78:10–78:38); olvidar C o evaluar mal f(0)",
  "fuente": "Clase 11 semana 12, 77:13–82:14 (chunks 019–020); analisis.md sección C"
},
{
  "id": "PZ.11",
  "tema": "Ecuación diferencial separable con valor inicial",
  "nivel": "alto",
  "enunciado": "Resuelva el problema de valor inicial: y′ = x/y, con y(0) = 3.",
  "pasos": [
    {
      "hizo": "Separó variables: y·dy = x·dx (la y pasa abajo a la izquierda, la x a la derecha)",
      "porque": "En una ecuación diferencial separable hay que dejar cada variable de un lado (85:34–85:58)"
    },
    {
      "hizo": "Integró ambos lados: ∫ y dy = ∫ x dx → y²/2 = x²/2 + C",
      "porque": "Son dos integrales de potencia directas (86:11–86:58)"
    },
    {
      "hizo": "Usó y(0) = 3: 3²/2 = 0 + C → C = 9/2",
      "porque": "El dato inicial fija la constante (87:04–87:29)"
    },
    {
      "hizo": "Obtuvo y²/2 = x²/2 + 9/2, es decir, y² = x² + 9",
      "porque": "Multiplicó por 2 para ordenar (87:31–87:48)"
    },
    {
      "hizo": "Despejó: y = ±√(x² + 9); con y(0)=3 > 0 la rama solución es y = √(x² + 9)",
      "porque": "El profe verbalizó y = ±√(x²+9) y la condición inicial elige la rama positiva (88:13–88:23)"
    }
  ],
  "resp": "y² = x² + 9, o equivalentemente y = √(x² + 9) (rama positiva, y(0) = 3)",
  "resp_alt": "y = ±√(x² + 9) como familia implícita; la solución del PVI es la rama +",
  "err": "No separar bien (dejar x/y sin multiplicar); olvidar la constante; no verificar que y(0)=3 cumple",
  "fuente": "Clase 11 semana 12, 84:17–88:31 (chunks 021–022); analisis.md sección C"
},
{
  "id": "PZ.12",
  "tema": "Jerarquía ILATE — resumen operativa (I-L-A-T-E)",
  "nivel": "fácil",
  "enunciado": "Dado un producto de dos funciones para integrar por partes, ¿cómo decide cuál es u y cuál es dv según ILATE?",
  "pasos": [
    {
      "hizo": "Escribió la jerarquía ILATE: I (inversas trig: arcsen, arctan…), L (logarítmicas: ln x), A (algebraicas: x², 1/x, 2…), T (trigonométricas: sen, cos, tan…), E (exponenciales: eˣ, 2ˣ)",
      "porque": "ILATE son las iniciales de los tipos de función en orden de prioridad (24:00–26:11)"
    },
    {
      "hizo": "La letra que aparezca ANTES en ILATE se elige como u; la otra es dv",
      "porque": "Se deriva u (debe quedar más simple) y se integra dv (debe ser integrable directo) (21:36–23:34)"
    },
    {
      "hizo": "Verificó con los ejemplos de la clase: x·cos x → u=x (A antes que T); x³·ln x → u=ln x (L antes que A); x·eˣ → u=x (A antes que E); ln x sola → u=ln x con dv=1·dx",
      "porque": "Los 4 casos de la pizarra confirman la regla (PZ.04–PZ.08)"
    }
  ],
  "resp": "u = la función que aparece antes en ILATE; dv = la otra. Fórmula: ∫ u dv = u·v − ∫ v du",
  "resp_alt": "Mnemotecnia de la vaca: 'un día vi una vaca sin cola vestida de uniforme'",
  "err": "Elegir u al revés (la segunda integral queda más difícil); ILATE no está en el formulario impreso: hay que saberlo (60:19–60:27)",
  "fuente": "Clase 11 semana 12, 24:00–26:11 (chunk_006) y 60:19–60:27 (chunk_015); analisis.md secciones B1 y D"
}],
 "flashcards": [
{
  "id": "FC.01",
  "formula": "d(c)/dx = 0 (c constante)",
  "nota": "Derivar una constante da cero",
  "item_formulario": "1",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 1"
},
{
  "id": "FC.02",
  "formula": "d(x)/dx = 1",
  "nota": "La derivada de x es 1",
  "item_formulario": "2",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 2"
},
{
  "id": "FC.03",
  "formula": "d(xⁿ)/dx = n·xⁿ⁻¹",
  "nota": "Bajar el exponente y restar 1: d(x⁵)/dx = 5x⁴",
  "item_formulario": "3",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 3"
},
{
  "id": "FC.04",
  "formula": "d(√x)/dx = 1/(2√x)",
  "nota": "La raíz es x^(1/2), aplica potencia",
  "item_formulario": "4",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 4"
},
{
  "id": "FC.05",
  "formula": "d(ln x)/dx = 1/x",
  "nota": "Derivada del logaritmo natural",
  "item_formulario": "5",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 5"
},
{
  "id": "FC.06",
  "formula": "d(cos x)/dx = −sin x",
  "nota": "Ojo el signo menos",
  "item_formulario": "6",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 6"
},
{
  "id": "FC.07",
  "formula": "d(sin x)/dx = cos x",
  "nota": "Derivada del seno",
  "item_formulario": "7",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 7"
},
{
  "id": "FC.08",
  "formula": "d(tan x)/dx = sec² x",
  "nota": "La tangente da secante al cuadrado",
  "item_formulario": "8",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 8"
},
{
  "id": "FC.09",
  "formula": "d(sec x)/dx = sec x·tan x",
  "nota": "Producto sec·tan",
  "item_formulario": "9",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 9"
},
{
  "id": "FC.10",
  "formula": "d(csc x)/dx = −csc x·cot x",
  "nota": "Ojo el signo menos",
  "item_formulario": "10",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 10"
},
{
  "id": "FC.11",
  "formula": "d(cot x)/dx = −csc² x",
  "nota": "Ojo el signo menos",
  "item_formulario": "11",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 11"
},
{
  "id": "FC.12",
  "formula": "d(arccos x)/dx = −1/√(1−x²)",
  "nota": "Inversa del coseno, signo menos",
  "item_formulario": "12",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 12"
},
{
  "id": "FC.13",
  "formula": "d(arcsin x)/dx = 1/√(1−x²)",
  "nota": "Inversa del seno",
  "item_formulario": "13",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 13"
},
{
  "id": "FC.14",
  "formula": "d(arctan x)/dx = 1/(1+x²)",
  "nota": "Inversa de la tangente, sin raíz",
  "item_formulario": "14",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 14"
},
{
  "id": "FC.15",
  "formula": "d(eˣ)/dx = eˣ",
  "nota": "La exponencial natural es fija",
  "item_formulario": "15",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 15"
},
{
  "id": "FC.16",
  "formula": "d(aˣ)/dx = aˣ·ln a",
  "nota": "Base cualquiera lleva ln a",
  "item_formulario": "16",
  "fuente": "Formulario curso derivada.pdf (USACH), sección I, ítem 16"
}
 ]
};
