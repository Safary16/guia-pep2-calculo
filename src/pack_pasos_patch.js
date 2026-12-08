window.PACK_PASOS = {
 "sust-01": {
  "pasos": [
   "Aplica linealidad: ∫x³dx = x⁴/4 …por qué: Linealidad permite separar sumas y constantes afuera",
   "∫5x dx = 5x²/2 …por qué: Potencia n=1 sube a 2 y divide por 2",
   "∫−7 dx = −7x …por qué: Integral de constante es constante por x",
   "Suma con +C única: x⁴/4 + 5x²/2 −7x + C …por qué: Una sola constante agrupa toda la familia"
  ]
 },
 "sust-02": {
  "pasos": [
   "∫7t dt = 7t²/2 …por qué: Potencia n=1: suma 1 al exponente y divide",
   "∫8t^(2/5)dt = 8·t^(7/5)/(7/5)=40/7 t^(7/5) …por qué: n=2/5 pasa a 7/5; dividir por fracción multiplica invertido",
   "Suma: 7t²/2 + 40/7 t^(7/5)+C …por qué: Junta primitivas y deja una sola constante al final",
   "Verifica derivando …por qué: Derivar el resultado debe devolver el integrando original"
  ]
 },
 "sust-03": {
  "pasos": [
   "Plantilla ∫du/(a²+u²)= (1/a)arctan(u/a)+C …por qué: Tabla directa cuando denominador es suma de cuadrados",
   "Aquí a=3 → (1/3)arctan(x/3)+C …por qué: a cuadrado es 9, entonces a vale 3",
   "Control: deriva (1/3)arctan(x/3) → 1/(x²+9) …por qué: Derivar confirma que volviste al integrando inicial",
   "No es ln: no hay x en numerador …por qué: Sin x arriba falta la derivada del denominador"
  ]
 },
 "sust-04": {
  "pasos": [
   "u=1−t³, du=−3t²dt → 9t²dt=−3du …por qué: Elegiste adentro cubico porque su derivada aparece afuera",
   "Integral → ∫−3·u^(−1/2) du …por qué: Reemplazo total elimina toda t suelta",
   "Integra: −3·u^(1/2)/(1/2)=−6√u …por qué: Potencia n=−1/2 sube a 1/2 y divide por 1/2",
   "Vuelve: −6√(1−t³)+C …por qué: Reemplaza u y agrega la constante de la familia"
  ]
 },
 "sust-05": {
  "pasos": [
   "u=x^(3/2)−1, du=3/2√x dx → √x dx=2/3 du …por qué: Argumento del seno es la u; despeja la raiz",
   "Reemplaza: ∫sen u·2/3 du …por qué: Toda x desaparece, queda integral sencilla en u",
   "Integra: −2/3 cos u + C …por qué: Integral de seno es menos coseno",
   "Vuelve: −2/3 cos(x^(3/2)−1)+C …por qué: Devuelve a x y cierra con constante"
  ]
 },
 "sust-06": {
  "pasos": [
   "Diagnóstico: x²−a² no es x²+a² → no es arctan …por qué: Signo menos cambia la plantilla a logaritmos",
   "Parciales: 1/((x−2)(x+2))=1/4[1/(x−2)−1/(x+2)] …por qué: Factoriza diferencia de cuadrados y separa fracciones",
   "Integra: 1/4 ln|x−2| −1/4 ln|x+2| …por qué: Cada fraccion simple integra a logaritmo con valor absoluto",
   "=1/4 ln|(x−2)/(x+2)|+C …por qué: Resta de logs se junta como cociente"
  ]
 },
 "part-01": {
  "pasos": [
   "Inventa dv=dx → v=x …por qué: Falta producto: creas dv para aplicar la formula",
   "LIATE: u=ln x (L) …por qué: Logaritmo tiene prioridad maxima y se simplifica al derivar",
   "du=dx/x, v=x …por qué: Deriva u e integra dv por separado",
   "∫ln x dx = x ln x −∫dx = x ln x −x +C …por qué: Aplicas uv menos integral de v du"
  ]
 },
 "part-02": {
  "pasos": [
   "u=1−x (A), dv=eˣdx (E) …por qué: Algebraica sobre exponencial según LIATE",
   "du=−dx, v=eˣ …por qué: Deriva el polinomio e integra la exponencial",
   "(1−x)eˣ −∫eˣ(−dx)= (1−x)eˣ+∫eˣdx …por qué: Aplicas uv menos integral; doble signo se vuelve suma",
   "=(2−x)eˣ+C …por qué: Integras la exponencial restante y simplificas"
  ]
 },
 "part-03": {
  "pasos": [
   "LIATE: L>A → u=ln x, dv=x²dx …por qué: Logaritmo vence a algebraica: se deriva y desaparece",
   "du=dx/x, v=x³/3 …por qué: Deriva logaritmo e integra potencia",
   "(x³/3)ln x −∫(x³/3)(dx/x) …por qué: Aplicas formula y simplifica x cubica entre x",
   "=(1/3)x³ln x −x³/9 +C …por qué: Integra x cuadrada restante y ordena resultado"
  ]
 },
 "part-04": {
  "pasos": [
   "u=2x, dv=e^(3x)dx …por qué: Polinomio va a u según LIATE",
   "du=2dx, v=e^(3x)/3 …por qué: Deriva 2x e integra exponencial con factor 1/3",
   "(2x/3)e^(3x) −∫(e^(3x)/3)2dx …por qué: Armas uv menos integral de v por du",
   "=(2/9)(3x e^(3x)−e^(3x))+C …por qué: Integras exponencial y factorizas 2/9"
  ]
 },
 "part-05": {
  "pasos": [
   "u=3−2x, dv=e^(−x)dx …por qué: Polinomio a u, exponencial a dv por LIATE",
   "du=−2dx, v=−e^(−x) …por qué: Integral de e menos x lleva signo menos",
   "(3−2x)(−e^(−x))−∫(−e^(−x))(−2dx) …por qué: Aplicas uv menos integral; ojo doble negativo",
   "=−(3−2x)e^(−x)−∫2e^(−x)dx → (2x−1)e^(−x)+C …por qué: Resuelves integral y simplifica a forma compacta"
  ]
 },
 "part-06": {
  "pasos": [
   "LIATE T>E → u=sen x, dv=e^(−x)dx → v=−e^(−x) …por qué: Trigonometrica antes que exponencial; v lleva signo menos",
   "I=−e^(−x)sen x+∫e^(−x)cos x dx …por qué: Primera pasada deja integral similar con coseno",
   "Segunda pasada u=cos x → ∫e^(−x)cos x dx=−e^(−x)cos x −I …por qué: Mismo criterio LIATE; la integral original reaparece",
   "Despeja 2I=−e^(−x)(sen x+cos x) → I=−1/2 e^(−x)(sen x+cos x)+C …por qué: Agrupas I y divides por 2, reponiendo constante"
  ]
 },
 "tfc-01": {
  "pasos": [
   "Reconoce TFC2: d/dx∫ₐˣ f(t)dt = f(x) …por qué: Derivar acumulado quita el sombrero sin integrar",
   "No integres: F′(x)=cos(√x) …por qué: Reemplaza t por x directamente en el integrando",
   "Evalúa F′(1)=cos(1)≈0.5403 …por qué: Sustituye x igual 1 en la tasa",
   "Límite inferior constante no afecta …por qué: Solo el limite variable aporta derivada"
  ]
 },
 "tfc-02": {
  "pasos": [
   "f=1/x decrece en [1,2] …por qué: Monotona decreciente: maximo en izquierda, minimo en derecha",
   "m=1/2, M=1, b−a=1 …por qué: Evalua f en extremos para hallar cotas",
   "m(b−a)≤∫≤M(b−a) → 1/2 ≤∫≤1 …por qué: Acotacion multiplica cotas por ancho del intervalo",
   "Exacto ln2≈0.693 está dentro …por qué: Verifica que el valor real cae dentro del rango"
  ]
 },
 "tfc-03": {
  "pasos": [
   "Límite inferior variable: ∫ₓ³ = −∫₃ˣ …por qué: Invertir limites cambia signo de la integral",
   "d/dx[−∫₃ˣ f]= −f(x) …por qué: TFC2 con signo menos por limite inferior",
   "= −1/(1+x⁴) …por qué: Evalua integrando en x con signo",
   "Error típico: olvidar signo − …por qué: Sin ese menos la derivada queda invertida"
  ]
 },
 "tfc-04": {
  "pasos": [
   "Límite superior u(x)=x² → cadena …por qué: Limite es funcion compuesta, aplica regla de cadena",
   "f(u)·u′ = e^(−(x²)²)·2x …por qué: Evalua f en u y multiplica por derivada de u",
   "=2x e^(−x⁴) …por qué: Simplifica exponente (x cuadrado al cuadrado)",
   "No toques e^(−t²), solo evalúa y multiplica por u′ …por qué: TFC2 no integra, solo sustituye y deriva limite"
  ]
 },
 "tfc-05": {
  "pasos": [
   "No es simétrico [−1,3] aunque x⁵ impar …por qué: Simetria exige intervalo centrado en cero",
   "F=x⁶/6 →729/6−1/6=364/3 …por qué: Primitiva unica valida porque no hay polo interior",
   "Trampa diseñada para cazar simetría mal usada …por qué: La PEP pone impar en intervalo no simetrico a proposito"
  ]
 },
 "tfc-06": {
  "pasos": [
   "Parte en x=1: [0,1] 1−x, [1,2] x−1 …por qué: Valor absoluto cambia formula en x igual 1",
   "∫₀¹(1−x)=1/2 ∫₁²(x−1)=1/2 …por qué: Cada tramo integra lineal simple",
   "Total 1 …por qué: Suma ambos tramos; area positiva siempre"
  ]
 },
 "ocr-01": {
  "pasos": [
   "u=2x+4 du=2dx → ∫u⁵du=u⁶/6+C …por qué: Argumento lineal: derivada constante sale como factor",
   "=(2x+4)⁶/6+C …por qué: Vuelve a x y conserva divisor 6",
   "Verifica derivando …por qué: Deriva y recupera 2 por cadena mas potencia"
  ]
 },
 "ocr-02": {
  "pasos": [
   "u=x²+5 du=2xdx → ∫u^(−4)du=−1/(3u³) …por qué: Exponente polinomico adentro; derivada 2x ya está afuera",
   "=−1/(3(x²+5)³)+C …por qué: Potencia menos 4 sube a menos 3 y divide",
   "No olvides transformar dx …por qué: Sin ajustar dx queda x suelta, error E-U"
  ]
 },
 "ocr-03": {
  "pasos": [
   "u=5x+8 dx=du/5 →1/5∫u^(−1/2)du …por qué: Lineal adentro: factor 1/5 compensa la derivada 5",
   "=2/5√u+C=2/5√(5x+8)+C …por qué: Integral de raiz inversa da 2 raiz",
   "Ajuste constante 1/5 …por qué: Derivada 5 sale dividiendo, no multiplicando"
  ]
 },
 "ocr-04": {
  "pasos": [
   "u=x² du=2xdx →1/2∫e^u du …por qué: Derivada de x cuadrado es 2x, falta factor 1/2",
   "=1/2 e^(x²)+C …por qué: Exponencial se integra igual",
   "Deja +C …por qué: Indefinida siempre cierra con constante"
  ]
 },
 "ocr-05": {
  "pasos": [
   "u=cos t du=−sen t dt →−∫e^u du …por qué: Derivada de coseno es menos seno",
   "=−e^(cos t)+C …por qué: Exponencial de u integra directo",
   "Signo − por du …por qué: Menos de du sale multiplicando toda la integral"
  ]
 },
 "ocr-06": {
  "pasos": [
   "u=x²+4 du=2xdx →1/2∫√u du …por qué: x afuera es mitad de la derivada de x cuadrado",
   "=1/3 u^(3/2)+C=(x²+4)^(3/2)/3+C …por qué: Raiz es potencia 1/2 que sube a 3/2",
   "Ajuste 1/2 …por qué: Factor 1/2 corrige el 2 faltante"
  ]
 },
 "ocr-18": {
  "pasos": [
   "F=y+3y²/2−y³/3 …por qué: Integra termino a termino por linealidad",
   "F(4)=20/3 F(0)=0 →20/3 …por qué: Evalua primitiva en bordes y resta",
   "TFC evaluación …por qué: F(b) menos F(a) da el neto acumulado"
  ]
 },
 "ocr-19": {
  "pasos": [
   "En [0,1] 1−x, en [1,2] x−1 …por qué: Valor absoluto obliga partir donde se anula",
   "∫₀¹(1−x)=1/2 ∫₁²(x−1)=1/2 …por qué: Integra cada tramo lineal por separado",
   "Total 1 …por qué: Suma valores positivos; area nunca negativa"
  ]
 },
 "def-01": {
  "pasos": [
   "Expande: (1−√x)²=1−2√x+x → x−2x^(3/2)+x² …por qué: Distribuir evita sustitucion innecesaria y deja potencias simples",
   "Primitiva [x²/2 −4/5 x^(5/2)+x³/3]₀¹ …por qué: Potencia 3/2 sube a 5/2 dividiendo por 5/2",
   "=1/2−4/5+1/3=1/30 …por qué: Suma fracciones con comun denominador 30",
   "Sin +C …por qué: En definida la constante se cancela al restar"
  ]
 },
 "def-02": {
  "pasos": [
   "∫sen(s/2)ds=−2cos(s/2) …por qué: Argumento lineal s/2 aporta factor 1/k igual 2",
   "Evalúa [−2cos(s/2)]₀^{2π}=−2cosπ+2cos0 …por qué: Resta valor superior menos inferior con cuidado de signos",
   "=2+2=4 …por qué: cos pi es menos 1, cos cero es 1",
   "Factor 1/k con k=1/2 …por qué: Derivada interna 1/2 sale dividiendo al integrar"
  ]
 },
 "def-03": {
  "pasos": [
   "u=2x+3→du=2dx, x=3→9 x=11→25 …por qué: Cambia variable y tambien los limites visibles",
   "∫₉^{25}√u du/2=(1/3)[u^(3/2)]₉^{25} …por qué: Integral en u con factor 1/2; potencia 1/2 pasa a 3/2",
   "=(125−27)/3=98/3 …por qué: Raiz cubica de cuadrado: raiz primero, luego cubo",
   "Cambia límites visible …por qué: Escribir x→u evita volver a x innecesariamente"
  ]
 },
 "def-04": {
  "pasos": [
   "Expande u^(1/2)−u^(3/2) …por qué: Producto por raiz se vuelve diferencia de potencias",
   "F=2/3 u^(3/2)−2/5 u^(5/2) …por qué: Aplica potencia fraccionaria termino a termino",
   "F(4)=16/3−64/5=−112/15 F(1)=4/15 …por qué: Evalua en 4 y 1 con potencias fraccionarias",
   "F(4)−F(1)=−116/15 (negativo legítimo) …por qué: Integrando negativo en [1,4] da saldo negativo correcto"
  ]
 },
 "def-05": {
  "pasos": [
   "Intervalo simétrico [−π/2,π/2] …por qué: Limites opuestos permiten usar paridad",
   "f(−x)=−f(x) → impar …por qué: Cu cuadrado par, seno impar y denominador par dan impar",
   "∫=0 sin integrar …por qué: Impar en simetrico se anula por cancelacion",
   "Denominador nunca 0 → existe …por qué: Verifica continuidad para aplicar el teorema"
  ]
 },
 "def-06": {
  "pasos": [
   "u=x²+a²→du=2xdx límites a²→2a² …por qué: Sustitucion lineal cuadratica cambia tambien el intervalo",
   "1/2∫√u du=(1/3)[u^(3/2)] …por qué: Factor 1/2 y potencia 1/2 a 3/2",
   "(2a²)^(3/2)=2√2 a³, (a²)^(3/2)=a³ …por qué: No repartas exponente fraccionario como entero; a positivo simplifica",
   "=a³(2√2−1)/3 …por qué: Resta evaluaciones y factoriza a cubica"
  ]
 },
 "area-01": {
  "pasos": [
   "Cortes x(4−x)=0→0,4 …por qué: Corta con eje x para hallar limites de area",
   "Signo x=1→3>0 sobre eje, no partir …por qué: Prueba interior confirma que curva queda arriba del eje",
   "A=∫₀⁴(4x−x²)dx=[2x²−x³/3]₀⁴=32/3 …por qué: Integra diferencia arriba menos abajo (eje es cero)",
   "Área positiva …por qué: Area siempre se reporta sin signo negativo"
  ]
 },
 "area-02": {
  "pasos": [
   "Integra en y (curva x(y) y límites en y) …por qué: Expresion dada como x en funcion de y",
   "Ancho 8+2y−y² positivo en [−1,3] …por qué: Verifica que curva queda a derecha del eje y",
   "A=∫_{−1}³(8+2y−y²)dy=[8y+y²−y³/3] …por qué: Primitiva termino a termino en variable y",
   "=92/3 …por qué: Evalua en 3 y menos 1, suma fracciones exactas"
  ]
 },
 "area-03": {
  "pasos": [
   "Ceros x=0,2,4 → signo (0,2)+ (2,4)− …por qué: Factoriza x(x-2)(x-4) y prueba signo por tramo",
   "Partir en x=2: ∫₀²f=4 ∫₂⁴f=−4 …por qué: Cruza el eje: integra tramos separados",
   "Área=|4|+|−4|=8 …por qué: Suma valores absolutos, no saldo neto",
   "Si das 0 es saldo no área …por qué: Cancelar positivo con negativo mide flujo, no superficie"
  ]
 },
 "area-04": {
  "pasos": [
   "Intersecciones 6x−x²=x²−2x→x=0,4 …por qué: Iguala curvas para hallar limites comunes",
   "Prueba x=1:5>−1 →arriba 6x−x² …por qué: Punto interior decide cual va arriba",
   "A=∫₀⁴(8x−2x²)dx=64/3 …por qué: Resta arriba menos abajo e integra",
   "Arriba−abajo …por qué: Orden correcto evita signo invertido"
  ]
 },
 "area-05": {
  "pasos": [
   "Región 3≤x≤5 altura 2√(25−x²) …por qué: Corte recta x=3 con circulo radio 5; simetria duplica altura",
   "Simetría ×2 …por qué: Arriba y abajo del eje suman el doble",
   "F=(x/2)√(25−x²)+25/2 arcsen(x/5) …por qué: Primitiva tabular de raiz circular con arcseno",
   "A=25π/2−12−25 arcsen(3/5)≈11.18 …por qué: Evalua F en 5 y 3; deja forma exacta y decimal testigo"
  ]
 },
 "area-06": {
  "pasos": [
   "Ambas x(y)→integra en y …por qué: Dos expresiones x en funcion de y piden integrar en y",
   "Cortes y=0,3 prueba y=1:1>−3 derecha 2y−y² …por qué: Iguala x(y) y prueba valor interior para derecha",
   "A=∫₀³(6y−2y²)dy=[3y²−2/3 y³]₀³=9 …por qué: Resta derecha menos izquierda e integra",
   "Derecha−izquierda …por qué: En y el orden es horizontal, no vertical"
  ]
 },
 "ocr-07": {
  "pasos": [
   "u=1+2x³ du=6x²dx →1/6∫₁³ u⁵du …por qué: Derivada 6x cuadrado aparece; cambia limites a u",
   "=[u⁶/36]₁³=(729−1)/36=182/9 …por qué: Integral de u quinta es u sexta sobre 6; factor 1/6 ajusta",
   "Cambia límites …por qué: En definida no vuelvas a x si ya cambiaste bordes"
  ]
 },
 "ocr-08": {
  "pasos": [
   "u=x² du=2xdx →1/2∫₀^{π} cos u du …por qué: Sustitucion cuadratica cambia limite raiz de pi a pi",
   "=1/2[sen u]₀^{π}=0 …por qué: Integral de coseno entre 0 y pi se anula",
   "Senos en extremos …por qué: Seno de pi y seno de cero valen cero"
  ]
 },
 "ocr-09": {
  "pasos": [
   "Primitiva −1/π csc(πt) …por qué: Derivada de cosecante es menos pi por csc por cot; invierte",
   "Evalúa [−1/π csc] 1/6→1/2 =−1/π(1−2)=1/π …por qué: Csc pi medios es 1, csc pi sextos es 2",
   "Cuida factor 1/π …por qué: Cadena pi dentro de csc deja 1/pi al integrar"
  ]
 },
 "ocr-10": {
  "pasos": [
   "u=sen x du=cos x dx límites 0→1 …por qué: Coseno afuera es derivada de seno adentro",
   "∫₀¹ sen u du=[−cos u]₀¹=1−cos1≈0.4597 …por qué: Integral de seno es menos coseno entre 0 y 1",
   "Usa sustitución …por qué: Convierte todo a u y no dejes x suelta"
  ]
 },
 "ocr-11": {
  "pasos": [
   "Primitiva sen δ …por qué: Coseno integra a seno",
   "sen2π−senπ=0 …por qué: Ambos senos valen cero en multiplos de pi",
   "Cero por periodicidad …por qué: Area neta de coseno en vuelta completa se cancela"
  ]
 },
 "ocr-12": {
  "pasos": [
   "∫aˣ = aˣ/ln a → 10ˣ/ln10 …por qué: Tabla exponencial base a lleva division por ln a",
   "Evalúa [10ˣ/ln10]₀¹=9/ln10 …por qué: 10 a la 1 menos 10 a la 0 sobre ln 10",
   "No olvides ln10 …por qué: Sin ese divisor la primitiva derivada no calza"
  ]
 },
 "ocr-13": {
  "pasos": [
   "Cortes y=±2 integra en y …por qué: Parabola x igual 4 menos y cuadrada corta eje y ahi",
   "A=∫_{−2}²(4−y²)dy=[4y−y³/3] …por qué: Primitiva directa en y",
   "=32/3 …por qué: Evalua simetria y duplica mitad si quieres"
  ]
 },
 "ocr-14": {
  "pasos": [
   "Dominio |x|≤1 simetría ×4 …por qué: Curva y cuadrada exige x entre menos 1 y 1; usa cuatro cuadrantes",
   "A=4∫₀¹ x√(1−x²)dx …por qué: Simetria par en ambos ejes reduce a primer cuadrante por 4",
   "=4/3 …por qué: Sustitucion u igual 1 menos x cuadrada; area compacta"
  ]
 },
 "ocr-15": {
  "pasos": [
   "Centros (0,0) r2 y (2,0) r2 cortes x=1 y=±√3 …por qué: Dos circulos radio 2 separados 2; interseccion en x igual 1",
   "Integra en y ancho 2√(4−y²)−2 …por qué: Ancho horizontal es derecha del primer circulo menos izquierda del segundo",
   "=8π/3−2√3≈4.914 …por qué: Primitiva circular con arcseno da area exacta"
  ]
 },
 "ocr-16": {
  "pasos": [
   "Cortes 5x−x²=x→x=0,4 …por qué: Iguala parabola con recta para limites",
   "Dif 4x−x² → ∫₀⁴(4x−x²)dx=32/3 …por qué: Resta arriba menos abajo deja parabola simple",
   "Arriba 5x−x² …por qué: Punto intermedio confirma cual curva domina"
  ]
 },
 "ocr-17": {
  "pasos": [
   "Ancho e^y−y²+2 integra en y [−1,1] …por qué: Resta x derecha (exponencial) menos x izquierda (parabola)",
   "Primitiva e^y−y³/3+2y …por qué: Integra termino a termino en y",
   "=e−1/e+10/3≈5.684 …por qué: Evalua exponencial en bordes y suma fraccion"
  ]
 },
 "ocr-20": {
  "pasos": [
   "Intervalo no simétrico aunque integrando impar …por qué: Impar solo sirve en intervalos centrados en cero",
   "F=x⁶/6 →729/6−1/6=364/3 …por qué: Primitiva potencia y evaluacion directa",
   "No uses 0 …por qué: Cero solo vale en simetria; aqui el neto es grande"
  ]
 },
 "D01": {
  "pasos": [
   "Hay algo DENTRO del seno: G(x) = x² (composición, no producto). …por qué: Puerto: seno mira el carro x cuadrado, no x sola",
   "Derivo afuera: (sen u)′ = cos u ⇒ cos(x²), dejando x² intacto. …por qué: Cadena: deriva seno y deja adentro igual",
   "G′(x) = 2x: multiplico por la derivada de lo de adentro. …por qué: Sin G prima la grua queda coja, falta factor",
   "f′(x) = 2x·cos(x²). …por qué: Junta coseno de adentro por derivada de adentro"
  ]
 },
 "D02": {
  "pasos": [
   "G(x) = 3x. …por qué: Lineal dentro del seno, facil de ver",
   "Afuera: cos(3x). …por qué: Deriva seno a coseno dejando 3x intacto",
   "G′(x) = 3 (factor constante que sale multiplicando). …por qué: Derivada de 3x es 3 costante",
   "f′(x) = 3·cos(3x). …por qué: Olvidas el 3 y la respuesta queda chica"
  ]
 },
 "D03": {
  "pasos": [
   "G(x) = ln(x²+1); dominio ℝ (x²+1 > 0). …por qué: Logaritmo existe siempre porque x cuadrada mas 1 positiva",
   "Afuera: cos(ln(x²+1)). …por qué: Cadena externa: seno a coseno con log dentro",
   "G′ = (ln u)′ = u′/u con u = x²+1 ⇒ 2x/(x²+1). …por qué: Derivada de ln es derivada adentro sobre adentro",
   "f′(x) = (2x/(x²+1))·cos(ln(x²+1)). …por qué: Multiplica coseno externo por G prima fraccionaria"
  ]
 },
 "D04": {
  "pasos": [
   "G(x) = e^(2x). …por qué: Exponencial compuesta con 2x lineal",
   "Afuera: cos(e^(2x)). …por qué: Seno a coseno dejando exponencial intacta",
   "G′ = e^(2x)·2 = 2e^(2x). …por qué: Exponencial por derivada del exponente 2",
   "f′(x) = 2·e^(2x)·cos(e^(2x)). …por qué: Sin el 2 perderias la cadena interna"
  ]
 },
 "D05": {
  "pasos": [
   "G(x) = cos(3x). …por qué: Seno de un coseno: cadena doble evidente",
   "Afuera: (sen u)′ = cos u ⇒ cos(cos(3x)). …por qué: Primera capa: seno a coseno",
   "G′ = (cos u)′ = −sen(u)·u′ con u = 3x ⇒ −3·sen(3x) (¡el menos!). …por qué: Segunda capa trae menos del coseno y 3 de 3x",
   "f′(x) = −3·sen(3x)·cos(cos(3x)). …por qué: Junta menos, 3, seno y coseno externo"
  ]
 },
 "D06": {
  "pasos": [
   "G(x) = arctan x. …por qué: Arco tangente dentro del seno",
   "Afuera: cos(arctan x). …por qué: Seno a coseno dejando arctan intacto",
   "G′ = 1/(1+x²). …por qué: Derivada tabular de arctan",
   "f′(x) = cos(arctan x)/(1+x²)  (= 1/(1+x²)^(3/2)). …por qué: Divide coseno por 1 mas x cuadrada; forma simplificada equivale"
  ]
 },
 "E01": {
  "pasos": [
   "Dominio ℝ. …por qué: Polinomio sin restricciones",
   "f′(x) = 2x − 4. …por qué: Deriva termino a termino por potencia",
   "Crítico: x = 2. …por qué: Anula derivada para hallar punto plano",
   "f″(x) = 2 > 0 ⇒ mínimo local. …por qué: Concavidad hacia arriba indica valle",
   "f(2) = −1 ⇒ (2, −1). …por qué: Evalua funcion en critico para coordenada y"
  ]
 },
 "E02": {
  "pasos": [
   "f′(x) = 3(x−1)(x+1). …por qué: Deriva cubica y factoriza para leer cortes",
   "Críticos: x = −1, 1. …por qué: Ceros de derivada son candidatos a extremo",
   "Tabla: f′(−2)=9>0 · f′(0)=−3<0 · f′(2)=9>0. …por qué: Prueba signo de derivada en cada tramo",
   "x=−1: +→− ⇒ máximo local (−1, 2). …por qué: Sube y luego baja: cumbre",
   "x=1: −→+ ⇒ mínimo local (1, −2). …por qué: Baja y luego sube: valle"
  ]
 },
 "E03": {
  "pasos": [
   "f′(x) = 6x² − 6x − 36 = 6(x−3)(x+2). …por qué: Deriva cubica con coeficiente 2 y factoriza por 6",
   "Críticos: x = −2, 3. …por qué: Anula f prima para hallar planos",
   "Tabla: f′(−3)=36>0 · f′(0)=−36<0 · f′(4)=36>0. …por qué: Signo en cada intervalo define sube o baja",
   "x=−2: +→− ⇒ máx local (−2, 44); x=3: −→+ ⇒ mín local (3, −81). …por qué: Cambio de signo clasifica cumbre y valle",
   "f″=12x−6: f″(−2)=−30<0 ✓, f″(3)=30>0 ✓. …por qué: Segunda derivada confirma concavidad y valida clasificacion"
  ]
 },
 "E04": {
  "pasos": [
   "f′(3) = 0 (crítico). …por qué: Punto plano ya confirmado",
   "f″(x) = 12x − 6 ⇒ f″(3) = 30. …por qué: Deriva dos veces y evalua en critico",
   "30 > 0 ⇒ mínimo local en (3, −81). …por qué: Concava hacia arriba indica minimo"
  ]
 },
 "E05": {
  "pasos": [
   "f′(x) = 4x³; crítico x = 0. …por qué: Deriva x cuarta y anula",
   "f″(0) = 0: el criterio de 2.ª NO decide. …por qué: Segunda nula obliga volver a tabla de f prima",
   "Tabla: f′(−1) = −4 < 0; f′(1) = 4 > 0. …por qué: Signo a ambos lados del critico",
   "− → + en 0 ⇒ mínimo local en (0, 0). …por qué: Cruza de negativo a positivo: valle aunque f doble cero"
  ]
 },
 "E06": {
  "pasos": [
   "Críticos dentro de (−2,2): x = −1, 1. …por qué: Solo criticos interiores cuentan para candidatos",
   "Candidatos: −2, −1, 1, 2 (críticos dentro + bordes). …por qué: Regla de aduana: criticos mas extremos del intervalo",
   "f(−2)=−2 · f(−1)=2 · f(1)=−2 · f(2)=2. …por qué: Evalua f en cada candidato",
   "Mayor = 2, menor = −2. …por qué: Compara valores para hallar extremos globales",
   "máx abs = 2 (en x=−1 y x=2); mín abs = −2 (en x=−2 y x=1). …por qué: Empate en ambas puntas: reporta ambos x"
  ]
 }
};
