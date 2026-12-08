# PRÓLOGO DE SAFARI — Por qué el cálculo no le teme a nadie

> Lo primero que lees de esta guía. Léelo entero: son 4 minutos y reemplaza 20 páginas de terror.

## El puerto entero se explica con dos instrumentos

Mira el patio de contenedores desde el muelle y piensa como lo que eres: alguien que hace
que las cosas lleguen. Todo lo que pasa ahí se reduce a dos preguntas:

1. **¿A qué velocidad cambia esto AHORA?** — cuánta grúa se mueve por segundo, cuánto cae el
   inventario por hora, cuánto marea el canal por minuto.
2. **¿Cuánto se acumuló de esto EN TOTAL?** — cuántos TEUs entraron hoy, cuántas horas voló la
   grúa, cuánta agua pasó por el canal desde la mañana.

Eso es todo el cálculo.

- La pregunta 1 es una **derivada**. La derivada es un **velocímetro**: se clava en un instante
  y mide la tasa. f′(x) = "cuánto cambia f por cada paso que doy en x, justo aquí".
- La pregunta 2 es una **integral**. La integral es un **contador**: se planta desde un punto y
  va sumando lo que pasa por debajo de la curva. ∫(a→b) f(x) dx = "todo lo que se acumuló entre
  a y b".

## Y la joya: son la MISMA cosa mirada de frente y de espalda

El Teorema Fundamental del Cálculo no es un teorema más del temario: es la **declaración de que
el velocímetro y el contador son inversos**. Si acumulas un flujo y después mides su velocidad
instantánea, recuperas el flujo original — la derivada del acumulado A(x) = ∫(a→x) f(t) dt es
f(x). Y al revés: para saber cuánto se acumuló entre a y b, NO hay que sumar infinitos rectángulos
como animales — se encuentra una primitiva F (una función cuya derivada es f) y se leen los
extremos: F(b) − F(a). Eso es el TFC.

> Traducción laboral: **la integral solo cuenta lo que ya pasó.** Por eso el examen de este
> miércoles es básicamente una prueba de inventario y despacho: contar bien, descontar bien,
> y firmar bien el recuadro.

## El resto del temario es contabilidad (y 3 trucos de aduana)

- **Integral indefinida** = "¿quién era el flujo original?" (la primitiva + C, porque toda la
  familia de curvas desplazadas comparte el mismo velocímetro).
- **Sustitución u** = envolver la subexpresión incómoda en un contenedor nuevo y cambiar de
  moneda: x por u (y NO olvidar el sello de despacho — transformar dx también).
- **Integración por partes** = cuando hay DOS familias multiplicadas (polinomio × exponencial,
  polinomio × trigonométrica…), pagar la deuda con la fórmula de la pizarra del profe:
  **∫ u dv = uv − ∫ v du**. El verso de la vaca no es una gracia: es LIATE eligiendo quién es u.
- **Áreas** = ∫ (superior − inferior). Las firmas debajo del eje RESTAN: área firmada ≠ área
  pintada. Ahí se van los puntajes buenos.

## Cómo se usa esta guía (orden de torre, cortito)

1. **Misiones 1→5**: contexto → lógica → matemática → ejercicios con motor que diagnostica TU error.
2. **🛃 El Aduanero**: clasifica antes de calcular. Es lo que decide la prueba.
3. **🔍 Inspector**: caza errores plantados. Es lo que te hace de bronce contra las trampas.
4. **🗼 La Torre**: dictamen honesto de si estás apto. Te va a doler o te va a aliviar, pero
   no te va a mentir.
5. **🛫 Vuelo de Repaso** la mañana del mié. Y cierra 45 min antes de entrar. El sueño gana.

Eso. Sin varitas, sin talento místico, sin "es que no soy de ciencias": dos instrumentos, un
teorema que los une y tres trucos de aduana. Tú ya haces esto todos los días con barcos de
verdad — ahora con letras.

*— Safari 🦖, 04:00 AM de un martes, para el que me dio nombre.*
