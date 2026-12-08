window.PACK_PASOS = {
"sust-01": {
  "pasos": [
    {
      "hizo": "Aplica linealidad: ∫x³dx = x⁴/4",
      "porque": "Linealidad permite separar sumas y constantes afuera"
    },
    {
      "hizo": "∫5x dx = 5x²/2",
      "porque": "Potencia n=1 sube a 2 y divide por 2"
    },
    {
      "hizo": "∫−7 dx = −7x",
      "porque": "Integral de constante es constante por x"
    },
    {
      "hizo": "Suma con +C única: x⁴/4 + 5x²/2 −7x + C",
      "porque": "Una sola constante agrupa toda la familia"
    }
  ]
},
"sust-02": {
  "pasos": [
    {
      "hizo": "∫7t dt = 7t²/2",
      "porque": "Potencia n=1: suma 1 al exponente y divide"
    },
    {
      "hizo": "∫8t^(2/5)dt = 8·t^(7/5)/(7/5)=40/7 t^(7/5)",
      "porque": "n=2/5 pasa a 7/5; dividir por fracción multiplica invertido"
    },
    {
      "hizo": "Suma: 7t²/2 + 40/7 t^(7/5)+C",
      "porque": "Junta primitivas y deja una sola constante al final"
    },
    {
      "hizo": "Verifica derivando",
      "porque": "Derivar el resultado debe devolver el integrando original"
    }
  ]
},
"sust-03": {
  "pasos": [
    {
      "hizo": "Plantilla ∫du/(a²+u²)= (1/a)arctan(u/a)+C",
      "porque": "Tabla directa cuando denominador es suma de cuadrados"
    },
    {
      "hizo": "Aquí a=3 → (1/3)arctan(x/3)+C",
      "porque": "a cuadrado es 9, entonces a vale 3"
    },
    {
      "hizo": "Control: deriva (1/3)arctan(x/3) → 1/(x²+9)",
      "porque": "Derivar confirma que volviste al integrando inicial"
    },
    {
      "hizo": "No es ln: no hay x en numerador",
      "porque": "Sin x arriba falta la derivada del denominador"
    }
  ]
},
"sust-04": {
  "pasos": [
    {
      "hizo": "u=1−t³, du=−3t²dt → 9t²dt=−3du",
      "porque": "Elegiste adentro cubico porque su derivada aparece afuera"
    },
    {
      "hizo": "Integral → ∫−3·u^(−1/2) du",
      "porque": "Reemplazo total elimina toda t suelta"
    },
    {
      "hizo": "Integra: −3·u^(1/2)/(1/2)=−6√u",
      "porque": "Potencia n=−1/2 sube a 1/2 y divide por 1/2"
    },
    {
      "hizo": "Vuelve: −6√(1−t³)+C",
      "porque": "Reemplaza u y agrega la constante de la familia"
    }
  ]
},
"sust-05": {
  "pasos": [
    {
      "hizo": "u=x^(3/2)−1, du=3/2√x dx → √x dx=2/3 du",
      "porque": "Argumento del seno es la u; despeja la raiz"
    },
    {
      "hizo": "Reemplaza: ∫sen u·2/3 du",
      "porque": "Toda x desaparece, queda integral sencilla en u"
    },
    {
      "hizo": "Integra: −2/3 cos u + C",
      "porque": "Integral de seno es menos coseno"
    },
    {
      "hizo": "Vuelve: −2/3 cos(x^(3/2)−1)+C",
      "porque": "Devuelve a x y cierra con constante"
    }
  ]
},
"sust-06": {
  "pasos": [
    {
      "hizo": "Diagnóstico: x²−a² no es x²+a² → no es arctan",
      "porque": "Signo menos cambia la plantilla a logaritmos"
    },
    {
      "hizo": "Parciales: 1/((x−2)(x+2))=1/4[1/(x−2)−1/(x+2)]",
      "porque": "Factoriza diferencia de cuadrados y separa fracciones"
    },
    {
      "hizo": "Integra: 1/4 ln|x−2| −1/4 ln|x+2|",
      "porque": "Cada fraccion simple integra a logaritmo con valor absoluto"
    },
    {
      "hizo": "=1/4 ln|(x−2)/(x+2)|+C",
      "porque": "Resta de logs se junta como cociente"
    }
  ]
},
"part-01": {
  "pasos": [
    {
      "hizo": "Inventa dv=dx → v=x",
      "porque": "Falta producto: creas dv para aplicar la formula"
    },
    {
      "hizo": "LIATE: u=ln x (L)",
      "porque": "Logaritmo tiene prioridad maxima y se simplifica al derivar"
    },
    {
      "hizo": "du=dx/x, v=x",
      "porque": "Deriva u e integra dv por separado"
    },
    {
      "hizo": "∫ln x dx = x ln x −∫dx = x ln x −x +C",
      "porque": "Aplicas uv menos integral de v du"
    }
  ]
},
"part-02": {
  "pasos": [
    {
      "hizo": "u=1−x (A), dv=eˣdx (E)",
      "porque": "Algebraica sobre exponencial según LIATE"
    },
    {
      "hizo": "du=−dx, v=eˣ",
      "porque": "Deriva el polinomio e integra la exponencial"
    },
    {
      "hizo": "(1−x)eˣ −∫eˣ(−dx)= (1−x)eˣ+∫eˣdx",
      "porque": "Aplicas uv menos integral; doble signo se vuelve suma"
    },
    {
      "hizo": "=(2−x)eˣ+C",
      "porque": "Integras la exponencial restante y simplificas"
    }
  ]
},
"part-03": {
  "pasos": [
    {
      "hizo": "LIATE: L>A → u=ln x, dv=x²dx",
      "porque": "Logaritmo vence a algebraica: se deriva y desaparece"
    },
    {
      "hizo": "du=dx/x, v=x³/3",
      "porque": "Deriva logaritmo e integra potencia"
    },
    {
      "hizo": "(x³/3)ln x −∫(x³/3)(dx/x)",
      "porque": "Aplicas formula y simplifica x cubica entre x"
    },
    {
      "hizo": "=(1/3)x³ln x −x³/9 +C",
      "porque": "Integra x cuadrada restante y ordena resultado"
    }
  ]
},
"part-04": {
  "pasos": [
    {
      "hizo": "u=2x, dv=e^(3x)dx",
      "porque": "Polinomio va a u según LIATE"
    },
    {
      "hizo": "du=2dx, v=e^(3x)/3",
      "porque": "Deriva 2x e integra exponencial con factor 1/3"
    },
    {
      "hizo": "(2x/3)e^(3x) −∫(e^(3x)/3)2dx",
      "porque": "Armas uv menos integral de v por du"
    },
    {
      "hizo": "=(2/9)(3x e^(3x)−e^(3x))+C",
      "porque": "Integras exponencial y factorizas 2/9"
    }
  ]
},
"part-05": {
  "pasos": [
    {
      "hizo": "u=3−2x, dv=e^(−x)dx",
      "porque": "Polinomio a u, exponencial a dv por LIATE"
    },
    {
      "hizo": "du=−2dx, v=−e^(−x)",
      "porque": "Integral de e menos x lleva signo menos"
    },
    {
      "hizo": "(3−2x)(−e^(−x))−∫(−e^(−x))(−2dx)",
      "porque": "Aplicas uv menos integral; ojo doble negativo"
    },
    {
      "hizo": "=−(3−2x)e^(−x)−∫2e^(−x)dx → (2x−1)e^(−x)+C",
      "porque": "Resuelves integral y simplifica a forma compacta"
    }
  ]
},
"part-06": {
  "pasos": [
    {
      "hizo": "LIATE T>E → u=sen x, dv=e^(−x)dx → v=−e^(−x)",
      "porque": "Trigonometrica antes que exponencial; v lleva signo menos"
    },
    {
      "hizo": "I=−e^(−x)sen x+∫e^(−x)cos x dx",
      "porque": "Primera pasada deja integral similar con coseno"
    },
    {
      "hizo": "Segunda pasada u=cos x → ∫e^(−x)cos x dx=−e^(−x)cos x −I",
      "porque": "Mismo criterio LIATE; la integral original reaparece"
    },
    {
      "hizo": "Despeja 2I=−e^(−x)(sen x+cos x) → I=−1/2 e^(−x)(sen x+cos x)+C",
      "porque": "Agrupas I y divides por 2, reponiendo constante"
    }
  ]
},
"tfc-01": {
  "pasos": [
    {
      "hizo": "Reconoce TFC2: d/dx∫ₐˣ f(t)dt = f(x)",
      "porque": "Derivar acumulado quita el sombrero sin integrar"
    },
    {
      "hizo": "No integres: F′(x)=cos(√x)",
      "porque": "Reemplaza t por x directamente en el integrando"
    },
    {
      "hizo": "Evalúa F′(1)=cos(1)≈0.5403",
      "porque": "Sustituye x igual 1 en la tasa"
    },
    {
      "hizo": "Límite inferior constante no afecta",
      "porque": "Solo el limite variable aporta derivada"
    }
  ]
},
"tfc-02": {
  "pasos": [
    {
      "hizo": "f=1/x decrece en [1,2]",
      "porque": "Monotona decreciente: maximo en izquierda, minimo en derecha"
    },
    {
      "hizo": "m=1/2, M=1, b−a=1",
      "porque": "Evalua f en extremos para hallar cotas"
    },
    {
      "hizo": "m(b−a)≤∫≤M(b−a) → 1/2 ≤∫≤1",
      "porque": "Acotacion multiplica cotas por ancho del intervalo"
    },
    {
      "hizo": "Exacto ln2≈0.693 está dentro",
      "porque": "Verifica que el valor real cae dentro del rango"
    }
  ]
},
"tfc-03": {
  "pasos": [
    {
      "hizo": "Límite inferior variable: ∫ₓ³ = −∫₃ˣ",
      "porque": "Invertir limites cambia signo de la integral"
    },
    {
      "hizo": "d/dx[−∫₃ˣ f]= −f(x)",
      "porque": "TFC2 con signo menos por limite inferior"
    },
    {
      "hizo": "= −1/(1+x⁴)",
      "porque": "Evalua integrando en x con signo"
    },
    {
      "hizo": "Error típico: olvidar signo −",
      "porque": "Sin ese menos la derivada queda invertida"
    }
  ]
},
"tfc-04": {
  "pasos": [
    {
      "hizo": "Límite superior u(x)=x² → cadena",
      "porque": "Limite es funcion compuesta, aplica regla de cadena"
    },
    {
      "hizo": "f(u)·u′ = e^(−(x²)²)·2x",
      "porque": "Evalua f en u y multiplica por derivada de u"
    },
    {
      "hizo": "=2x e^(−x⁴)",
      "porque": "Simplifica exponente (x cuadrado al cuadrado)"
    },
    {
      "hizo": "No toques e^(−t²), solo evalúa y multiplica por u′",
      "porque": "TFC2 no integra, solo sustituye y deriva limite"
    }
  ]
},
"tfc-05": {
  "pasos": [
    {
      "hizo": "No es simétrico [−1,3] aunque x⁵ impar",
      "porque": "Simetria exige intervalo centrado en cero"
    },
    {
      "hizo": "F=x⁶/6 →729/6−1/6=364/3",
      "porque": "Primitiva unica valida porque no hay polo interior"
    },
    {
      "hizo": "Trampa diseñada para cazar simetría mal usada",
      "porque": "La PEP pone impar en intervalo no simetrico a proposito"
    }
  ]
},
"tfc-06": {
  "pasos": [
    {
      "hizo": "Parte en x=1: [0,1] 1−x, [1,2] x−1",
      "porque": "Valor absoluto cambia formula en x igual 1"
    },
    {
      "hizo": "∫₀¹(1−x)=1/2 ∫₁²(x−1)=1/2",
      "porque": "Cada tramo integra lineal simple"
    },
    {
      "hizo": "Total 1",
      "porque": "Suma ambos tramos; area positiva siempre"
    }
  ]
},
"ocr-01": {
  "pasos": [
    {
      "hizo": "u=2x+4 du=2dx → ∫u⁵du=u⁶/6+C",
      "porque": "Argumento lineal: derivada constante sale como factor"
    },
    {
      "hizo": "=(2x+4)⁶/6+C",
      "porque": "Vuelve a x y conserva divisor 6"
    },
    {
      "hizo": "Verifica derivando",
      "porque": "Deriva y recupera 2 por cadena mas potencia"
    }
  ]
},
"ocr-02": {
  "pasos": [
    {
      "hizo": "u=x²+5 du=2xdx → ∫u^(−4)du=−1/(3u³)",
      "porque": "Exponente polinomico adentro; derivada 2x ya está afuera"
    },
    {
      "hizo": "=−1/(3(x²+5)³)+C",
      "porque": "Potencia menos 4 sube a menos 3 y divide"
    },
    {
      "hizo": "No olvides transformar dx",
      "porque": "Sin ajustar dx queda x suelta, error E-U"
    }
  ]
},
"ocr-03": {
  "pasos": [
    {
      "hizo": "u=5x+8 dx=du/5 →1/5∫u^(−1/2)du",
      "porque": "Lineal adentro: factor 1/5 compensa la derivada 5"
    },
    {
      "hizo": "=2/5√u+C=2/5√(5x+8)+C",
      "porque": "Integral de raiz inversa da 2 raiz"
    },
    {
      "hizo": "Ajuste constante 1/5",
      "porque": "Derivada 5 sale dividiendo, no multiplicando"
    }
  ]
},

"ocr-04": {
  "pasos": [
    {
      "hizo": "u=x² du=2xdx →1/2∫e^u du",
      "porque": "Derivada de x cuadrado es 2x, falta factor 1/2"
    },
    {
      "hizo": "=1/2 e^(x²)+C",
      "porque": "Exponencial se integra igual"
    },
    {
      "hizo": "Deja +C",
      "porque": "Indefinida siempre cierra con constante"
    }
  ]
},
"ocr-05": {
  "pasos": [
    {
      "hizo": "u=cos t du=−sen t dt →−∫e^u du",
      "porque": "Derivada de coseno es menos seno"
    },
    {
      "hizo": "=−e^(cos t)+C",
      "porque": "Exponencial de u integra directo"
    },
    {
      "hizo": "Signo − por du",
      "porque": "Menos de du sale multiplicando toda la integral"
    }
  ]
},
"ocr-06": {
  "pasos": [
    {
      "hizo": "u=x²+4 du=2xdx →1/2∫√u du",
      "porque": "x afuera es mitad de la derivada de x cuadrado"
    },
    {
      "hizo": "=1/3 u^(3/2)+C=(x²+4)^(3/2)/3+C",
      "porque": "Raiz es potencia 1/2 que sube a 3/2"
    },
    {
      "hizo": "Ajuste 1/2",
      "porque": "Factor 1/2 corrige el 2 faltante"
    }
  ]
},
"ocr-18": {
  "pasos": [
    {
      "hizo": "F=y+3y²/2−y³/3",
      "porque": "Integra termino a termino por linealidad"
    },
    {
      "hizo": "F(4)=20/3 F(0)=0 →20/3",
      "porque": "Evalua primitiva en bordes y resta"
    },
    {
      "hizo": "TFC evaluación",
      "porque": "F(b) menos F(a) da el neto acumulado"
    }
  ]
},
"ocr-19": {
  "pasos": [
    {
      "hizo": "En [0,1] 1−x, en [1,2] x−1",
      "porque": "Valor absoluto obliga partir donde se anula"
    },
    {
      "hizo": "∫₀¹(1−x)=1/2 ∫₁²(x−1)=1/2",
      "porque": "Integra cada tramo lineal por separado"
    },
    {
      "hizo": "Total 1",
      "porque": "Suma valores positivos; area nunca negativa"
    }
  ]
},
"def-01": {
  "pasos": [
    {
      "hizo": "Expande: (1−√x)²=1−2√x+x → x−2x^(3/2)+x²",
      "porque": "Distribuir evita sustitucion innecesaria y deja potencias simples"
    },
    {
      "hizo": "Primitiva [x²/2 −4/5 x^(5/2)+x³/3]₀¹",
      "porque": "Potencia 3/2 sube a 5/2 dividiendo por 5/2"
    },
    {
      "hizo": "=1/2−4/5+1/3=1/30",
      "porque": "Suma fracciones con comun denominador 30"
    },
    {
      "hizo": "Sin +C",
      "porque": "En definida la constante se cancela al restar"
    }
  ]
},
"def-02": {
  "pasos": [
    {
      "hizo": "∫sen(s/2)ds=−2cos(s/2)",
      "porque": "Argumento lineal s/2 aporta factor 1/k igual 2"
    },
    {
      "hizo": "Evalúa [−2cos(s/2)]₀^{2π}=−2cosπ+2cos0",
      "porque": "Resta valor superior menos inferior con cuidado de signos"
    },
    {
      "hizo": "=2+2=4",
      "porque": "cos pi es menos 1, cos cero es 1"
    },
    {
      "hizo": "Factor 1/k con k=1/2",
      "porque": "Derivada interna 1/2 sale dividiendo al integrar"
    }
  ]
},
"def-03": {
  "pasos": [
    {
      "hizo": "u=2x+3→du=2dx, x=3→9 x=11→25",
      "porque": "Cambia variable y tambien los limites visibles"
    },
    {
      "hizo": "∫₉^{25}√u du/2=(1/3)[u^(3/2)]₉^{25}",
      "porque": "Integral en u con factor 1/2; potencia 1/2 pasa a 3/2"
    },
    {
      "hizo": "=(125−27)/3=98/3",
      "porque": "Raiz cubica de cuadrado: raiz primero, luego cubo"
    },
    {
      "hizo": "Cambia límites visible",
      "porque": "Escribir x→u evita volver a x innecesariamente"
    }
  ]
},
"def-04": {
  "pasos": [
    {
      "hizo": "Expande u^(1/2)−u^(3/2)",
      "porque": "Producto por raiz se vuelve diferencia de potencias"
    },
    {
      "hizo": "F=2/3 u^(3/2)−2/5 u^(5/2)",
      "porque": "Aplica potencia fraccionaria termino a termino"
    },
    {
      "hizo": "F(4)=16/3−64/5=−112/15 F(1)=4/15",
      "porque": "Evalua en 4 y 1 con potencias fraccionarias"
    },
    {
      "hizo": "F(4)−F(1)=−116/15 (negativo legítimo)",
      "porque": "Integrando negativo en [1,4] da saldo negativo correcto"
    }
  ]
},
"def-05": {
  "pasos": [
    {
      "hizo": "Intervalo simétrico [−π/2,π/2]",
      "porque": "Limites opuestos permiten usar paridad"
    },
    {
      "hizo": "f(−x)=−f(x) → impar",
      "porque": "Cu cuadrado par, seno impar y denominador par dan impar"
    },
    {
      "hizo": "∫=0 sin integrar",
      "porque": "Impar en simetrico se anula por cancelacion"
    },
    {
      "hizo": "Denominador nunca 0 → existe",
      "porque": "Verifica continuidad para aplicar el teorema"
    }
  ]
},
"def-06": {
  "pasos": [
    {
      "hizo": "u=x²+a²→du=2xdx límites a²→2a²",
      "porque": "Sustitucion lineal cuadratica cambia tambien el intervalo"
    },
    {
      "hizo": "1/2∫√u du=(1/3)[u^(3/2)]",
      "porque": "Factor 1/2 y potencia 1/2 a 3/2"
    },
    {
      "hizo": "(2a²)^(3/2)=2√2 a³, (a²)^(3/2)=a³",
      "porque": "No repartas exponente fraccionario como entero; a positivo simplifica"
    },
    {
      "hizo": "=a³(2√2−1)/3",
      "porque": "Resta evaluaciones y factoriza a cubica"
    }
  ]
},
"area-01": {
  "pasos": [
    {
      "hizo": "Cortes x(4−x)=0→0,4",
      "porque": "Corta con eje x para hallar limites de area"
    },
    {
      "hizo": "Signo x=1→3>0 sobre eje, no partir",
      "porque": "Prueba interior confirma que curva queda arriba del eje"
    },
    {
      "hizo": "A=∫₀⁴(4x−x²)dx=[2x²−x³/3]₀⁴=32/3",
      "porque": "Integra diferencia arriba menos abajo (eje es cero)"
    },
    {
      "hizo": "Área positiva",
      "porque": "Area siempre se reporta sin signo negativo"
    }
  ]
},
"area-02": {
  "pasos": [
    {
      "hizo": "Integra en y (curva x(y) y límites en y)",
      "porque": "Expresion dada como x en funcion de y"
    },
    {
      "hizo": "Ancho 8+2y−y² positivo en [−1,3]",
      "porque": "Verifica que curva queda a derecha del eje y"
    },
    {
      "hizo": "A=∫_{−1}³(8+2y−y²)dy=[8y+y²−y³/3]",
      "porque": "Primitiva termino a termino en variable y"
    },
    {
      "hizo": "=92/3",
      "porque": "Evalua en 3 y menos 1, suma fracciones exactas"
    }
  ]
},
"area-03": {
  "pasos": [
    {
      "hizo": "Ceros x=0,2,4 → signo (0,2)+ (2,4)−",
      "porque": "Factoriza x(x-2)(x-4) y prueba signo por tramo"
    },
    {
      "hizo": "Partir en x=2: ∫₀²f=4 ∫₂⁴f=−4",
      "porque": "Cruza el eje: integra tramos separados"
    },
    {
      "hizo": "Área=|4|+|−4|=8",
      "porque": "Suma valores absolutos, no saldo neto"
    },
    {
      "hizo": "Si das 0 es saldo no área",
      "porque": "Cancelar positivo con negativo mide flujo, no superficie"
    }
  ]
},
"area-04": {
  "pasos": [
    {
      "hizo": "Intersecciones 6x−x²=x²−2x→x=0,4",
      "porque": "Iguala curvas para hallar limites comunes"
    },
    {
      "hizo": "Prueba x=1:5>−1 →arriba 6x−x²",
      "porque": "Punto interior decide cual va arriba"
    },
    {
      "hizo": "A=∫₀⁴(8x−2x²)dx=64/3",
      "porque": "Resta arriba menos abajo e integra"
    },
    {
      "hizo": "Arriba−abajo",
      "porque": "Orden correcto evita signo invertido"
    }
  ]
},
"area-05": {
  "pasos": [
    {
      "hizo": "Región 3≤x≤5 altura 2√(25−x²)",
      "porque": "Corte recta x=3 con circulo radio 5; simetria duplica altura"
    },
    {
      "hizo": "Simetría ×2",
      "porque": "Arriba y abajo del eje suman el doble"
    },
    {
      "hizo": "F=(x/2)√(25−x²)+25/2 arcsen(x/5)",
      "porque": "Primitiva tabular de raiz circular con arcseno"
    },
    {
      "hizo": "A=25π/2−12−25 arcsen(3/5)≈11.18",
      "porque": "Evalua F en 5 y 3; deja forma exacta y decimal testigo"
    }
  ]
},
"area-06": {
  "pasos": [
    {
      "hizo": "Ambas x(y)→integra en y",
      "porque": "Dos expresiones x en funcion de y piden integrar en y"
    },
    {
      "hizo": "Cortes y=0,3 prueba y=1:1>−3 derecha 2y−y²",
      "porque": "Iguala x(y) y prueba valor interior para derecha"
    },
    {
      "hizo": "A=∫₀³(6y−2y²)dy=[3y²−2/3 y³]₀³=9",
      "porque": "Resta derecha menos izquierda e integra"
    },
    {
      "hizo": "Derecha−izquierda",
      "porque": "En y el orden es horizontal, no vertical"
    }
  ]
},
"ocr-07": {
  "pasos": [
    {
      "hizo": "u=1+2x³ du=6x²dx →1/6∫₁³ u⁵du",
      "porque": "Derivada 6x cuadrado aparece; cambia limites a u"
    },
    {
      "hizo": "=[u⁶/36]₁³=(729−1)/36=182/9",
      "porque": "Integral de u quinta es u sexta sobre 6; factor 1/6 ajusta"
    },
    {
      "hizo": "Cambia límites",
      "porque": "En definida no vuelvas a x si ya cambiaste bordes"
    }
  ]
},
"ocr-08": {
  "pasos": [
    {
      "hizo": "u=x² du=2xdx →1/2∫₀^{π} cos u du",
      "porque": "Sustitucion cuadratica cambia limite raiz de pi a pi"
    },
    {
      "hizo": "=1/2[sen u]₀^{π}=0",
      "porque": "Integral de coseno entre 0 y pi se anula"
    },
    {
      "hizo": "Senos en extremos",
      "porque": "Seno de pi y seno de cero valen cero"
    }
  ]
},
"ocr-09": {
  "pasos": [
    {
      "hizo": "Primitiva −1/π csc(πt)",
      "porque": "Derivada de cosecante es menos pi por csc por cot; invierte"
    },
    {
      "hizo": "Evalúa [−1/π csc] 1/6→1/2 =−1/π(1−2)=1/π",
      "porque": "Csc pi medios es 1, csc pi sextos es 2"
    },
    {
      "hizo": "Cuida factor 1/π",
      "porque": "Cadena pi dentro de csc deja 1/pi al integrar"
    }
  ]
},
"ocr-10": {
  "pasos": [
    {
      "hizo": "u=sen x du=cos x dx límites 0→1",
      "porque": "Coseno afuera es derivada de seno adentro"
    },
    {
      "hizo": "∫₀¹ sen u du=[−cos u]₀¹=1−cos1≈0.4597",
      "porque": "Integral de seno es menos coseno entre 0 y 1"
    },
    {
      "hizo": "Usa sustitución",
      "porque": "Convierte todo a u y no dejes x suelta"
    }
  ]
},

"ocr-11": {
  "pasos": [
    {
      "hizo": "Primitiva sen δ",
      "porque": "Coseno integra a seno"
    },
    {
      "hizo": "sen2π−senπ=0",
      "porque": "Ambos senos valen cero en multiplos de pi"
    },
    {
      "hizo": "Cero por periodicidad",
      "porque": "Area neta de coseno en vuelta completa se cancela"
    }
  ]
},
"ocr-12": {
  "pasos": [
    {
      "hizo": "∫aˣ = aˣ/ln a → 10ˣ/ln10",
      "porque": "Tabla exponencial base a lleva division por ln a"
    },
    {
      "hizo": "Evalúa [10ˣ/ln10]₀¹=9/ln10",
      "porque": "10 a la 1 menos 10 a la 0 sobre ln 10"
    },
    {
      "hizo": "No olvides ln10",
      "porque": "Sin ese divisor la primitiva derivada no calza"
    }
  ]
},
"ocr-13": {
  "pasos": [
    {
      "hizo": "Cortes y=±2 integra en y",
      "porque": "Parabola x igual 4 menos y cuadrada corta eje y ahi"
    },
    {
      "hizo": "A=∫_{−2}²(4−y²)dy=[4y−y³/3]",
      "porque": "Primitiva directa en y"
    },
    {
      "hizo": "=32/3",
      "porque": "Evalua simetria y duplica mitad si quieres"
    }
  ]
},
"ocr-14": {
  "pasos": [
    {
      "hizo": "Dominio |x|≤1 simetría ×4",
      "porque": "Curva y cuadrada exige x entre menos 1 y 1; usa cuatro cuadrantes"
    },
    {
      "hizo": "A=4∫₀¹ x√(1−x²)dx",
      "porque": "Simetria par en ambos ejes reduce a primer cuadrante por 4"
    },
    {
      "hizo": "=4/3",
      "porque": "Sustitucion u igual 1 menos x cuadrada; area compacta"
    }
  ]
},
"ocr-15": {
  "pasos": [
    {
      "hizo": "Centros (0,0) r2 y (2,0) r2 cortes x=1 y=±√3",
      "porque": "Dos circulos radio 2 separados 2; interseccion en x igual 1"
    },
    {
      "hizo": "Integra en y ancho 2√(4−y²)−2",
      "porque": "Ancho horizontal es derecha del primer circulo menos izquierda del segundo"
    },
    {
      "hizo": "=8π/3−2√3≈4.914",
      "porque": "Primitiva circular con arcseno da area exacta"
    }
  ]
},
"ocr-16": {
  "pasos": [
    {
      "hizo": "Cortes 5x−x²=x→x=0,4",
      "porque": "Iguala parabola con recta para limites"
    },
    {
      "hizo": "Dif 4x−x² → ∫₀⁴(4x−x²)dx=32/3",
      "porque": "Resta arriba menos abajo deja parabola simple"
    },
    {
      "hizo": "Arriba 5x−x²",
      "porque": "Punto intermedio confirma cual curva domina"
    }
  ]
},
"ocr-17": {
  "pasos": [
    {
      "hizo": "Ancho e^y−y²+2 integra en y [−1,1]",
      "porque": "Resta x derecha (exponencial) menos x izquierda (parabola)"
    },
    {
      "hizo": "Primitiva e^y−y³/3+2y",
      "porque": "Integra termino a termino en y"
    },
    {
      "hizo": "=e−1/e+10/3≈5.684",
      "porque": "Evalua exponencial en bordes y suma fraccion"
    }
  ]
},
"ocr-20": {
  "pasos": [
    {
      "hizo": "Intervalo no simétrico aunque integrando impar",
      "porque": "Impar solo sirve en intervalos centrados en cero"
    },
    {
      "hizo": "F=x⁶/6 →729/6−1/6=364/3",
      "porque": "Primitiva potencia y evaluacion directa"
    },
    {
      "hizo": "No uses 0",
      "porque": "Cero solo vale en simetria; aqui el neto es grande"
    }
  ]
},
"D01": {
  "pasos": [
    {
      "hizo": "Hay algo DENTRO del seno: G(x) = x² (composición, no producto).",
      "porque": "Puerto: seno mira el carro x cuadrado, no x sola"
    },
    {
      "hizo": "Derivo afuera: (sen u)′ = cos u ⇒ cos(x²), dejando x² intacto.",
      "porque": "Cadena: deriva seno y deja adentro igual"
    },
    {
      "hizo": "G′(x) = 2x: multiplico por la derivada de lo de adentro.",
      "porque": "Sin G prima la grua queda coja, falta factor"
    },
    {
      "hizo": "f′(x) = 2x·cos(x²).",
      "porque": "Junta coseno de adentro por derivada de adentro"
    }
  ]
},
"D02": {
  "pasos": [
    {
      "hizo": "G(x) = 3x.",
      "porque": "Lineal dentro del seno, facil de ver"
    },
    {
      "hizo": "Afuera: cos(3x).",
      "porque": "Deriva seno a coseno dejando 3x intacto"
    },
    {
      "hizo": "G′(x) = 3 (factor constante que sale multiplicando).",
      "porque": "Derivada de 3x es 3 costante"
    },
    {
      "hizo": "f′(x) = 3·cos(3x).",
      "porque": "Olvidas el 3 y la respuesta queda chica"
    }
  ]
},
"D03": {
  "pasos": [
    {
      "hizo": "G(x) = ln(x²+1); dominio ℝ (x²+1 > 0).",
      "porque": "Logaritmo existe siempre porque x cuadrada mas 1 positiva"
    },
    {
      "hizo": "Afuera: cos(ln(x²+1)).",
      "porque": "Cadena externa: seno a coseno con log dentro"
    },
    {
      "hizo": "G′ = (ln u)′ = u′/u con u = x²+1 ⇒ 2x/(x²+1).",
      "porque": "Derivada de ln es derivada adentro sobre adentro"
    },
    {
      "hizo": "f′(x) = (2x/(x²+1))·cos(ln(x²+1)).",
      "porque": "Multiplica coseno externo por G prima fraccionaria"
    }
  ]
},
"D04": {
  "pasos": [
    {
      "hizo": "G(x) = e^(2x).",
      "porque": "Exponencial compuesta con 2x lineal"
    },
    {
      "hizo": "Afuera: cos(e^(2x)).",
      "porque": "Seno a coseno dejando exponencial intacta"
    },
    {
      "hizo": "G′ = e^(2x)·2 = 2e^(2x).",
      "porque": "Exponencial por derivada del exponente 2"
    },
    {
      "hizo": "f′(x) = 2·e^(2x)·cos(e^(2x)).",
      "porque": "Sin el 2 perderias la cadena interna"
    }
  ]
},
"D05": {
  "pasos": [
    {
      "hizo": "G(x) = cos(3x).",
      "porque": "Seno de un coseno: cadena doble evidente"
    },
    {
      "hizo": "Afuera: (sen u)′ = cos u ⇒ cos(cos(3x)).",
      "porque": "Primera capa: seno a coseno"
    },
    {
      "hizo": "G′ = (cos u)′ = −sen(u)·u′ con u = 3x ⇒ −3·sen(3x) (¡el menos!).",
      "porque": "Segunda capa trae menos del coseno y 3 de 3x"
    },
    {
      "hizo": "f′(x) = −3·sen(3x)·cos(cos(3x)).",
      "porque": "Junta menos, 3, seno y coseno externo"
    }
  ]
},
"D06": {
  "pasos": [
    {
      "hizo": "G(x) = arctan x.",
      "porque": "Arco tangente dentro del seno"
    },
    {
      "hizo": "Afuera: cos(arctan x).",
      "porque": "Seno a coseno dejando arctan intacto"
    },
    {
      "hizo": "G′ = 1/(1+x²).",
      "porque": "Derivada tabular de arctan"
    },
    {
      "hizo": "f′(x) = cos(arctan x)/(1+x²)  (= 1/(1+x²)^(3/2)).",
      "porque": "Divide coseno por 1 mas x cuadrada; forma simplificada equivale"
    }
  ]
},
"E01": {
  "pasos": [
    {
      "hizo": "Dominio ℝ.",
      "porque": "Polinomio sin restricciones"
    },
    {
      "hizo": "f′(x) = 2x − 4.",
      "porque": "Deriva termino a termino por potencia"
    },
    {
      "hizo": "Crítico: x = 2.",
      "porque": "Anula derivada para hallar punto plano"
    },
    {
      "hizo": "f″(x) = 2 > 0 ⇒ mínimo local.",
      "porque": "Concavidad hacia arriba indica valle"
    },
    {
      "hizo": "f(2) = −1 ⇒ (2, −1).",
      "porque": "Evalua funcion en critico para coordenada y"
    }
  ]
},
"E02": {
  "pasos": [
    {
      "hizo": "f′(x) = 3(x−1)(x+1).",
      "porque": "Deriva cubica y factoriza para leer cortes"
    },
    {
      "hizo": "Críticos: x = −1, 1.",
      "porque": "Ceros de derivada son candidatos a extremo"
    },
    {
      "hizo": "Tabla: f′(−2)=9>0 · f′(0)=−3<0 · f′(2)=9>0.",
      "porque": "Prueba signo de derivada en cada tramo"
    },
    {
      "hizo": "x=−1: +→− ⇒ máximo local (−1, 2).",
      "porque": "Sube y luego baja: cumbre"
    },
    {
      "hizo": "x=1: −→+ ⇒ mínimo local (1, −2).",
      "porque": "Baja y luego sube: valle"
    }
  ]
},
"E03": {
  "pasos": [
    {
      "hizo": "f′(x) = 6x² − 6x − 36 = 6(x−3)(x+2).",
      "porque": "Deriva cubica con coeficiente 2 y factoriza por 6"
    },
    {
      "hizo": "Críticos: x = −2, 3.",
      "porque": "Anula f prima para hallar planos"
    },
    {
      "hizo": "Tabla: f′(−3)=36>0 · f′(0)=−36<0 · f′(4)=36>0.",
      "porque": "Signo en cada intervalo define sube o baja"
    },
    {
      "hizo": "x=−2: +→− ⇒ máx local (−2, 44); x=3: −→+ ⇒ mín local (3, −81).",
      "porque": "Cambio de signo clasifica cumbre y valle"
    },
    {
      "hizo": "f″=12x−6: f″(−2)=−30<0 ✓, f″(3)=30>0 ✓.",
      "porque": "Segunda derivada confirma concavidad y valida clasificacion"
    }
  ]
},
"E04": {
  "pasos": [
    {
      "hizo": "f′(3) = 0 (crítico).",
      "porque": "Punto plano ya confirmado"
    },
    {
      "hizo": "f″(x) = 12x − 6 ⇒ f″(3) = 30.",
      "porque": "Deriva dos veces y evalua en critico"
    },
    {
      "hizo": "30 > 0 ⇒ mínimo local en (3, −81).",
      "porque": "Concava hacia arriba indica minimo"
    }
  ]
},
"E05": {
  "pasos": [
    {
      "hizo": "f′(x) = 4x³; crítico x = 0.",
      "porque": "Deriva x cuarta y anula"
    },
    {
      "hizo": "f″(0) = 0: el criterio de 2.ª NO decide.",
      "porque": "Segunda nula obliga volver a tabla de f prima"
    },
    {
      "hizo": "Tabla: f′(−1) = −4 < 0; f′(1) = 4 > 0.",
      "porque": "Signo a ambos lados del critico"
    },
    {
      "hizo": "− → + en 0 ⇒ mínimo local en (0, 0).",
      "porque": "Cruza de negativo a positivo: valle aunque f doble cero"
    }
  ]
},
"E06": {
  "pasos": [
    {
      "hizo": "Críticos dentro de (−2,2): x = −1, 1.",
      "porque": "Solo criticos interiores cuentan para candidatos"
    },
    {
      "hizo": "Candidatos: −2, −1, 1, 2 (críticos dentro + bordes).",
      "porque": "Regla de aduana: criticos mas extremos del intervalo"
    },
    {
      "hizo": "f(−2)=−2 · f(−1)=2 · f(1)=−2 · f(2)=2.",
      "porque": "Evalua f en cada candidato"
    },
    {
      "hizo": "Mayor = 2, menor = −2.",
      "porque": "Compara valores para hallar extremos globales"
    },
    {
      "hizo": "máx abs = 2 (en x=−1 y x=2); mín abs = −2 (en x=−2 y x=1).",
      "porque": "Empate en ambas puntas: reporta ambos x"
    }
  ]
}
};
